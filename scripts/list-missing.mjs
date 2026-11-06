import { PRODUCTS } from "../src/lib/catalog.ts";
import { productImage } from "../src/lib/photos.ts";

const missing = {};
for (const p of PRODUCTS) {
  const img = productImage(p.id, p.categoryId);
  if (!img.startsWith("/products/")) {
    if (!missing[p.categoryId]) missing[p.categoryId] = [];
    missing[p.categoryId].push(p.id);
  }
}

console.log("Missing product IDs by category:");
for (const [cat, ids] of Object.entries(missing)) {
  console.log(`\n=== ${cat} (${ids.length}) ===`);
  console.log(ids.join(", "));
}
