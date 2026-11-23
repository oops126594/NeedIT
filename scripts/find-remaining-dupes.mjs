import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const dir = path.join(process.cwd(), 'public', 'products');
const files = fs.readdirSync(dir);
const map = new Map();

for (const file of files) {
  if (!file.endsWith('.jpg') && !file.endsWith('.png')) continue;
  const content = fs.readFileSync(path.join(dir, file));
  const hash = crypto.createHash('md5').update(content).digest('hex');
  if (!map.has(hash)) {
    map.set(hash, []);
  }
  map.get(hash).push(file);
}

const dupes = [...map.entries()].filter(([h, list]) => list.length > 1);
console.log('Remaining duplicate clusters in public/products:', dupes.length);
let totalFiles = 0;
for (const [hash, list] of dupes) {
  totalFiles += list.length;
  console.log(' - Cluster (' + list.length + '):', list.join(', '));
}
console.log('Total files involved in duplicates:', totalFiles);
