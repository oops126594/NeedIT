import { buildCatalogExpansion } from "../src/lib/catalog-expansion.ts";
import { PRODUCTS } from "../src/lib/catalog.ts";
import { productImage, CATEGORY_IMAGE } from "../src/lib/photos.ts";

const allProducts = PRODUCTS;
console.log("Total products in catalog:", allProducts.length);

let dedicated = 0;
let fallback = 0;
const coveredByCat = {};
const missingByCat = {};

for (const p of allProducts) {
  const img = productImage(p.id, p.categoryId);
  if (img.startsWith("/products/")) {
    dedicated++;
    coveredByCat[p.categoryId] = (coveredByCat[p.categoryId] || 0) + 1;
  } else {
    fallback++;
    missingByCat[p.categoryId] = (missingByCat[p.categoryId] || 0) + 1;
  }
}

console.log("Dedicated product photographs:", dedicated);
console.log("Category fallback photographs:", fallback);
console.log("Dedicated coverage: " + ((dedicated / allProducts.length) * 100).toFixed(1) + "%");
console.log("\nDedicated count by category:");
console.table(coveredByCat);
console.log("\nMissing count by category:");
console.table(missingByCat);
