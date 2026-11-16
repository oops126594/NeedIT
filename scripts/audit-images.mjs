import fs from 'node:fs';
import path from 'node:path';

const root = 'C:/Users/Huzaifa/Documents/GitHub/NeedIT';

// 1. Read photos.ts
const photosCode = fs.readFileSync(path.join(root, 'src/lib/photos.ts'), 'utf8');
const photoMatches = [...photosCode.matchAll(/["'](\/(?:products|categories|marketplace)[^"']+)["']/g)].map(m => m[1]);

// 2. Read commercial-marketplace-catalog.ts
const marketCode = fs.readFileSync(path.join(root, 'src/lib/commercial-marketplace-catalog.ts'), 'utf8');
const marketMatches = [...marketCode.matchAll(/["'](\/(?:products|categories|marketplace)[^"']+)["']/g)].map(m => m[1]);

// 3. Read catalog.ts
const catalogCode = fs.readFileSync(path.join(root, 'src/lib/catalog.ts'), 'utf8');
const catMatches = [...catalogCode.matchAll(/["'](\/(?:products|categories|marketplace)[^"']+)["']/g)].map(m => m[1]);

const allReferenced = new Set([...photoMatches, ...marketMatches, ...catMatches]);
console.log('Total unique referenced images in codebase:', allReferenced.size);

let missing = 0;
for (const rel of allReferenced) {
  const full = path.join(root, 'public', rel.replace(/^\//, ''));
  if (!fs.existsSync(full)) {
    console.error('MISSING FILE:', rel, '->', full);
    missing++;
  } else {
    const stats = fs.statSync(full);
    if (stats.size === 0) {
      console.error('ZERO-BYTE FILE:', rel);
      missing++;
    }
  }
}

if (missing === 0) {
  console.log('PERFECT! All ' + allReferenced.size + ' referenced images exist on disk and are non-empty.');
} else {
  console.log('Found ' + missing + ' missing or empty images.');
}
