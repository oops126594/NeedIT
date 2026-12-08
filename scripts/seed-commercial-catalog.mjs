import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

// Read the commercial marketplace catalog
const catalogPath = path.join(ROOT_DIR, 'src', 'lib', 'commercial-marketplace-catalog.ts');
const catalogTs = fs.readFileSync(catalogPath, 'utf8');

// Read existing needit.json
const needitJsonPath = path.join(ROOT_DIR, 'data', 'needit.json');
const needitData = JSON.parse(fs.readFileSync(needitJsonPath, 'utf8'));

// Extract products from TypeScript file using regex
const productMatches = [];
const prodRegex = /{\s*id:\s*"(prod-[^"]+)",\s*name_en:\s*"([^"]+)",\s*name_ar:\s*"([^"]+)",\s*category:\s*"([^"]+)",\s*subCategory:\s*"([^"]+)",\s*tier:\s*"([^"]+)",\s*price:\s*([\d.]+),\s*currency:\s*"SAR",\s*unit:\s*"([^"]+)",\s*inStock:\s*(true|false),\s*image:\s*"([^"]+)",\s*rating:\s*([\d.]+),\s*deliveryTime:\s*"([^"]+)",?\s*}/g;

let match;
while ((match = prodRegex.exec(catalogTs)) !== null) {
  productMatches.push({
    id: match[1],
    name_en: match[2],
    name_ar: match[3],
    category: match[4],
    subCategory: match[5],
    tier: match[6],
    price: parseFloat(match[7]),
    unit: match[8],
    inStock: match[9] === 'true',
    image: match[10],
    rating: parseFloat(match[11]),
    deliveryTime: match[12],
  });
}

console.log(`Found ${productMatches.length} commercial products to seed.`);
if (productMatches.length !== 100) {
  console.error(`Warning: expected 100 products, found ${productMatches.length}`);
}

// 1. Ensure 'needit-express' store exists in needitData.stores
const EXPRESS_STORE_ID = 'needit-express';
let expressStore = needitData.stores.find((s) => s.id === EXPRESS_STORE_ID);

if (!expressStore) {
  expressStore = {
    id: EXPRESS_STORE_ID,
    name: {
      en: 'NEEDIT Express Instant Mart',
      ar: 'نييد ات إكسبريس - التوصيل الفوري',
    },
    description: {
      en: 'High-speed dark store delivering fresh groceries, tech essentials, dairy, and household items in 10-15 minutes all over Saudi Arabia.',
      ar: 'متجر سحابي فائق السرعة يوصل المقاضي الطازجة والأجهزة والإلكترونيات في 10-15 دقيقة في جميع أنحاء السعودية.',
    },
    location: {
      lat: 21.5433,
      lng: 39.1728,
      district: 'Jeddah & All Over Saudi Arabia',
    },
    isOpen: true,
    openingHours: '24/7',
    deliveryMinMinutes: 10,
    deliveryMaxMinutes: 15,
    minHalalas: 0,
    deliveryFeeHalalas: 900,
    freeDeliveryThresholdHalalas: 6000,
    rating: 4.9,
    reviewCount: 3840,
    tags: ['express', 'instant', 'groceries', 'tech', 'snacks', 'fresh'],
  };
  needitData.stores.unshift(expressStore);
  console.log("Added 'needit-express' store.");
} else {
  expressStore.isOpen = true;
  expressStore.deliveryMinMinutes = 10;
  expressStore.deliveryMaxMinutes = 15;
  console.log("Updated 'needit-express' store.");
}

// 2. Map commercial products to needit.json Product format
// Product format:
// {
//   id: string,
//   storeId: string,
//   name: { en, ar },
//   description: { en, ar },
//   categoryId: string,
//   brand: { en, ar },
//   priceHalalas: number,
//   stock: "IN_STOCK" | "OUT_OF_STOCK",
//   keywords: string[],
//   inventoryUpdatedAt: string,
//   image?: string
// }

const existingProductMap = new Map(needitData.products.map((p) => [p.id, p]));
let addedCount = 0;
let updatedCount = 0;

for (const p of productMatches) {
  const keywords = Array.from(
    new Set([
      ...p.name_en.toLowerCase().split(/\s+/),
      ...p.name_ar.split(/\s+/),
      ...p.subCategory.toLowerCase().split(/\s+/),
      p.category,
      p.id,
      p.tier.toLowerCase(),
      'express',
      'instant',
    ])
  ).filter((k) => k.length > 1);

  const priceHalalas = Math.round(p.price * 100);

  const productObj = {
    id: p.id,
    storeId: EXPRESS_STORE_ID,
    name: {
      en: p.name_en,
      ar: p.name_ar,
    },
    description: {
      en: `${p.unit} · ${p.subCategory} (${p.tier === 'Plus' ? 'Premium Plus Selection' : 'Everyday Value'})`,
      ar: `${p.unit} · ${p.subCategory} (${p.tier === 'Plus' ? 'مختارات بلس الفاخرة' : 'قيمة يومية ممتازة'})`,
    },
    categoryId: p.category,
    brand: {
      en: p.tier === 'Plus' ? 'NEEDIT Select' : 'NEEDIT Mart',
      ar: p.tier === 'Plus' ? 'نييد ات سيليكت' : 'نييد ات مارت',
    },
    priceHalalas,
    stock: p.inStock ? 'IN_STOCK' : 'OUT_OF_STOCK',
    keywords,
    image: p.image,
    inventoryUpdatedAt: new Date().toISOString(),
  };

  if (existingProductMap.has(p.id)) {
    const idx = needitData.products.findIndex((item) => item.id === p.id);
    needitData.products[idx] = productObj;
    updatedCount++;
  } else {
    needitData.products.push(productObj);
    addedCount++;
  }
}

fs.writeFileSync(needitJsonPath, JSON.stringify(needitData, null, 2), 'utf8');
console.log(`Seeding complete: ${addedCount} products added, ${updatedCount} updated.`);
console.log(`Total products in needit.json: ${needitData.products.length}`);
