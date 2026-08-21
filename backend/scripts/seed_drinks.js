const { prisma } = require('../src/lib/prisma.js');
const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

async function main() {
  const csvFilePath = path.join(__dirname, '../drinks.csv');
  const fileContent = fs.readFileSync(csvFilePath, { encoding: 'utf-8' });

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
  });

  console.log(`Found ${records.length} records to process.`);

  for (const record of records) {
    const rawName = record['Product Name']?.trim();
    const rawCategory = record['Category']?.trim() || 'Uncategorized';
    const rawPrice = record['Selling Price']?.trim() || '0';
    
    if (!rawName) continue;

    const price = parseFloat(rawPrice.replace(/[^0-9.]/g, '')) || 0;
    
    // Create slug
    const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    let categorySlug = rawCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    if (!categorySlug) {
        categorySlug = 'uncategorized';
    }
    const sku = `SKU-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    // placeholder image with product name
    const placeholderImage = `https://placehold.co/600x400/1A4731/FFFFFF?text=${encodeURIComponent(rawName)}`;

    try {
      let category = await prisma.category.findFirst({
        where: { slug: categorySlug }
      });

      if (!category) {
          category = await prisma.category.create({
              data: {
                  name: rawCategory || 'Uncategorized',
                  slug: categorySlug,
                  isActive: true,
              }
          });
      }

      let product = await prisma.product.findFirst({
          where: { slug }
      });

      if (!product) {
          await prisma.product.create({
              data: {
                  name: rawName,
                  slug: slug,
                  brand: 'Unknown',
                  categoryId: category.id,
                  sku: sku,
                  unitPrice: price,
                  stockQuantity: 100, // default
                  isActive: true,
                  images: [placeholderImage]
              }
          });
      } else {
          await prisma.product.update({
              where: { id: product.id },
              data: {
                  unitPrice: price,
                  categoryId: category.id,
                  images: [placeholderImage]
              }
          });
      }

      console.log(`Processed: ${rawName}`);
    } catch (err) {
      console.error(`Error processing ${rawName}:`, err);
    }
  }
  
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    // avoid issues with adapter disconnect
  });
