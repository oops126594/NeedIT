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
console.log('Dupe clusters:', dupes.length);

const targets = [];
for (const [hash, list] of dupes) {
  for (let i = 1; i < list.length; i++) {
    targets.push(list[i]);
  }
}

console.log('Targets to replace:', targets.length);
