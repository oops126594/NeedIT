import fs from 'node:fs';
import path from 'node:path';

const filePath = path.resolve(process.cwd(), 'src/lib/commercial-marketplace-catalog.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Categories:
// bannerImage: "https://images.unsplash.com/..."
// -> bannerImage: "/marketplace/categories/{id}.jpg"
let catMatches = 0;
content = content.replace(/(id:\s*"([a-z0-9-]+)"[\s\S]*?bannerImage:\s*)"https:\/\/images\.unsplash\.com\/[^"]+"/g, (match, prefix, id) => {
  catMatches++;
  return `${prefix}"/marketplace/categories/${id}.jpg"`;
});

// Products:
// id: "prod-..."
// ...
// image: "https://images.unsplash.com/..."
// -> image: "/marketplace/products/{id}.jpg"
let prodMatches = 0;
content = content.replace(/(id:\s*"(prod-[a-z0-9-]+)"[\s\S]*?image:\s*)"https:\/\/images\.unsplash\.com\/[^"]+"/g, (match, prefix, id) => {
  prodMatches++;
  return `${prefix}"/marketplace/products/${id}.jpg"`;
});

console.log(`Updated categories: ${catMatches}`);
console.log(`Updated products: ${prodMatches}`);

if (catMatches === 20 && prodMatches === 100) {
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully wrote updated catalog with local image paths!');
} else {
  console.error(`Mismatch! Expected 20 categories and 100 products. Found ${catMatches} cats and ${prodMatches} prods.`);
  process.exit(1);
}
