import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

const prisma = new PrismaClient();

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
    const categorySlug = rawCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const sku = `SKU-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    // Upsert Category
    const category = await prisma.category.upsert({
      where: { slug: categorySlug },
      update: {},
      create: {
        name: rawCategory,
        slug: categorySlug,
        isActive: true,
      }
    });

    // Upsert Product
    await prisma.product.upsert({
      where: { slug },
      update: {
        unitPrice: price,
        categoryId: category.id,
      },
      create: {
        name: rawName,
        slug: slug,
        brand: 'Various',
        categoryId: category.id,
        sku: sku,
        unitPrice: price,
        stockQuantity: 100, // default
        isActive: true,
      }
    });

    console.log(`Processed: ${rawName}`);
  }
  
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
