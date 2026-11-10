import fs from 'node:fs';
import path from 'node:path';

const previewPath = 'C:\\Users\\Huzaifa\\.gemini\\antigravity\\brain\\2eeb94e3-1a30-4d15-ba8b-3e40ea7ec6de\\preview.html';
let content = fs.readFileSync(previewPath, 'utf8');

// Categories in preview.html
let catCount = 0;
content = content.replace(/(id:\s*"([a-z0-9-]+)"[\s\S]*?bannerImage:\s*)"https:\/\/images\.unsplash\.com\/[^"]+"/g, (match, prefix, id) => {
  catCount++;
  return `${prefix}"/marketplace/categories/${id}.jpg"`;
});

// Products in preview.html
let prodCount = 0;
content = content.replace(/(id:\s*"(prod-[a-z0-9-]+)"[\s\S]*?image:\s*)"https:\/\/images\.unsplash\.com\/[^"]+"/g, (match, prefix, id) => {
  prodCount++;
  return `${prefix}"/marketplace/products/${id}.jpg"`;
});

console.log(`preview.html categories updated: ${catCount}`);
console.log(`preview.html products updated: ${prodCount}`);

if (catCount === 20 && prodCount === 100) {
  fs.writeFileSync(previewPath, content, 'utf8');
  console.log('Successfully updated preview.html with local marketplace assets!');
} else {
  console.warn(`Counts: cat=${catCount}, prod=${prodCount}`);
}
