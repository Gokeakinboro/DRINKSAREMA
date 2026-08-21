/*
 * seed-catalogue.js
 * Loads the real DrinksArena catalogue (from scripts/catalogue-data.json) into the DB.
 * - Ensures the category tree (incl. new subcategories) exists.
 * - Replaces the sample products: removes carts/wishlists/reviews, deletes products
 *   that have no order history, deactivates any that do.
 * - Upserts every catalogue product. Products with no price are loaded with
 *   stockQuantity 0 so the storefront shows them as "Out of Stock".
 *
 * Run:  node prisma/seed-catalogue.js
 * Idempotent — safe to re-run (upserts by slug).
 */
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const path = require('path');

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/drinks_arena';
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const catalogue = require(path.join(__dirname, '..', 'scripts', 'catalogue-data.json'));

const topCategories = [
  { name: 'Beer & Ciders', slug: 'beer-ciders', sortOrder: 1 },
  { name: 'Wines', slug: 'wines', sortOrder: 2 },
  { name: 'Spirits', slug: 'spirits', sortOrder: 3 },
  { name: 'Champagne & Prosecco', slug: 'champagne-prosecco', sortOrder: 4 },
  { name: 'Aperitifs & Liqueurs', slug: 'aperitifs-liqueurs', sortOrder: 5 },
  { name: 'Ready-to-Drink', slug: 'ready-to-drink', sortOrder: 6 },
  { name: 'Non-Alcoholic', slug: 'non-alcoholic', sortOrder: 7 },
  { name: 'Snacks & Mixers', slug: 'snacks-mixers', sortOrder: 8 },
  { name: 'Gift Sets & Hampers', slug: 'gift-sets-hampers', sortOrder: 9 },
  { name: 'Party Supplies', slug: 'party-supplies', sortOrder: 10 },
];

// parent slug -> child subcategories (superset of original seed + new ones the catalogue needs)
const subTree = {
  'beer-ciders': [['Lager', 'lager'], ['Stout', 'stout'], ['Ciders', 'ciders']],
  'wines': [['Red Wine', 'red-wine'], ['White Wine', 'white-wine'], ['Rosé', 'rose'], ['Sparkling', 'sparkling'], ['Port', 'port']],
  'spirits': [['Whiskey', 'whiskey'], ['Vodka', 'vodka'], ['Gin', 'gin'], ['Rum', 'rum'], ['Brandy', 'brandy'], ['Cognac', 'cognac'], ['Tequila', 'tequila'], ['Liqueurs', 'liqueurs']],
  'champagne-prosecco': [['Champagne', 'champagne'], ['Prosecco', 'prosecco'], ['Cava', 'cava']],
  'aperitifs-liqueurs': [['Aperitifs', 'aperitifs'], ['Bitters', 'bitters']],
  'ready-to-drink': [['Cocktails', 'cocktails'], ['Seltzers', 'seltzers']],
  'non-alcoholic': [['Juices', 'juices'], ['Water', 'water'], ['Sodas', 'sodas'], ['Energy Drinks', 'energy-drinks'], ['Malt', 'malt'], ['Yoghurt & Dairy', 'yoghurt-dairy'], ['Alcohol-Free Wine', 'alcohol-free-wine']],
  'snacks-mixers': [['Mixers', 'mixers'], ['Snacks', 'snacks']],
  'party-supplies': [['Glasses', 'glasses'], ['Accessories', 'accessories'], ['Decorations', 'decorations']],
};

async function main() {
  console.log('Seeding real catalogue...');

  // 1. Top categories
  for (const c of topCategories) {
    await prisma.category.upsert({ where: { slug: c.slug }, update: { name: c.name, sortOrder: c.sortOrder }, create: c });
  }
  // 2. Subcategories
  for (const [parentSlug, kids] of Object.entries(subTree)) {
    const parent = await prisma.category.findUnique({ where: { slug: parentSlug } });
    let order = 1;
    for (const [name, slug] of kids) {
      await prisma.category.upsert({
        where: { slug },
        update: { name, parentId: parent.id, sortOrder: order },
        create: { name, slug, parentId: parent.id, sortOrder: order },
      });
      order++;
    }
  }
  console.log('Categories ready');

  // map slug -> id
  const allCats = await prisma.category.findMany();
  const catId = {};
  allCats.forEach(c => { catId[c.slug] = c.id; });

  // 3. Replace existing sample products safely
  await prisma.cartItem.deleteMany({});
  await prisma.wishlistItem.deleteMany({});
  await prisma.review.deleteMany({});
  const orderedIds = new Set((await prisma.orderItem.findMany({ select: { productId: true } })).map(o => o.productId));
  const existing = await prisma.product.findMany({ select: { id: true, slug: true } });
  const keepSlugs = new Set(catalogue.map(p => p.slug));
  let deleted = 0, deactivated = 0;
  for (const p of existing) {
    if (keepSlugs.has(p.slug)) continue;          // will be upserted/updated below
    if (orderedIds.has(p.id)) {
      await prisma.product.update({ where: { id: p.id }, data: { isActive: false } });
      deactivated++;
    } else {
      await prisma.product.delete({ where: { id: p.id } });
      deleted++;
    }
  }
  console.log(`Old products: deleted ${deleted}, deactivated (had orders) ${deactivated}`);

  // 4. Upsert catalogue products
  let featured = 0;
  let created = 0, updated = 0;
  for (const p of catalogue) {
    const categoryId = catId[p.categorySlug] || catId['sodas'];
    const isFeatured = p.inStock && p.unitPrice >= 15000 && featured < 12;
    if (isFeatured) featured++;
    const tags = [];
    if (p.unitPrice >= 20000) tags.push('premium');

    const data = {
      name: p.name,
      brand: p.brand,
      categoryId,
      sku: p.sku,
      unitPrice: p.unitPrice,
      stockQuantity: p.stockQuantity,
      volumeMl: p.volumeMl || null,
      images: p.images || [],
      tags,
      isActive: true,
      isFeatured,
      countryOfOrigin: null,
    };
    const res = await prisma.product.upsert({
      where: { slug: p.slug },
      update: data,
      create: { slug: p.slug, ...data },
    });
    if (res.createdAt.getTime() === res.updatedAt.getTime()) created++; else updated++;
  }

  const total = await prisma.product.count({ where: { isActive: true } });
  const oos = await prisma.product.count({ where: { isActive: true, stockQuantity: 0 } });
  console.log(`\n✓ Catalogue seeded. created=${created}, updated=${updated}`);
  console.log(`  active products: ${total}, out of stock: ${oos}, featured: ${featured}`);
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
