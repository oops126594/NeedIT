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
const needNewPhoto = [];

for (const [hash, list] of dupes) {
  for (let i = 1; i < list.length; i++) {
    needNewPhoto.push({ file: list[i], duplicateOf: list[0] });
  }
}

console.log('Total files that need a new unique photo to eliminate ALL duplicates:', needNewPhoto.length);
console.log(JSON.stringify(needNewPhoto, null, 2));
