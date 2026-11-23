import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const DIRS = [
  { name: 'Store Products', dir: 'public/products', expectedMin: 430 },
  { name: 'Store Categories', dir: 'public/categories', expectedMin: 35 },
  { name: 'Marketplace Products', dir: 'public/marketplace/products', expectedMin: 90 },
  { name: 'Marketplace Categories', dir: 'public/marketplace/categories', expectedMin: 15 }
];

async function audit() {
  console.log('====================================================');
  console.log('    FULL STORE VISUAL & TECHNICAL AUDIT             ');
  console.log('====================================================\n');

  let totalImages = 0;
  let totalNonSquare = 0;
  let totalNon600 = 0;
  let totalCorrupted = 0;
  let totalDupes = 0;

  for (const item of DIRS) {
    const fullPath = path.join(process.cwd(), item.dir);
    if (!fs.existsSync(fullPath)) {
      console.error(`Directory missing: ${item.dir}`);
      continue;
    }

    const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.jpg') || f.endsWith('.png'));
    totalImages += files.length;

    console.log(`Auditing ${item.name} (${item.dir}): ${files.length} images...`);

    const hashes = new Map();
    let dirNonSquare = 0;
    let dirNon600 = 0;
    let dirCorrupted = 0;

    for (const file of files) {
      const filePath = path.join(fullPath, file);
      const buf = fs.readFileSync(filePath);

      if (buf.length === 0) {
        console.error(`  ❌ Zero byte file: ${file}`);
        dirCorrupted++;
        totalCorrupted++;
        continue;
      }

      // Check MD5 hash
      const hash = crypto.createHash('md5').update(buf).digest('hex');
      if (!hashes.has(hash)) {
        hashes.set(hash, []);
      }
      hashes.get(hash).push(file);

      // Check Sharp metadata
      try {
        const meta = await sharp(buf).metadata();
        if (meta.width !== 600 || meta.height !== 600) {
          dirNon600++;
          totalNon600++;
          if (meta.width !== meta.height) {
            dirNonSquare++;
            totalNonSquare++;
            console.warn(`  ⚠️ Non-square: ${file} (${meta.width}x${meta.height})`);
          }
        }
      } catch (err) {
        console.error(`  ❌ Corrupted image: ${file} - ${err.message}`);
        dirCorrupted++;
        totalCorrupted++;
      }
    }

    const dupes = [...hashes.entries()].filter(([h, list]) => list.length > 1);
    totalDupes += dupes.length;

    console.log(`  -> Duplicates: ${dupes.length} clusters`);
    if (dupes.length > 0) {
      for (const [h, list] of dupes) {
        console.log(`     Cluster (${list.length}): ${list.join(', ')}`);
      }
    }
    console.log(`  -> Non-600x600: ${dirNon600}`);
    console.log(`  -> Non-square (aspect != 1:1): ${dirNonSquare}`);
    console.log(`  -> Corrupted / Zero-byte: ${dirCorrupted}\n`);
  }

  console.log('====================================================');
  console.log(`TOTAL IMAGES AUDITED: ${totalImages}`);
  console.log(`TOTAL DUPLICATES:     ${totalDupes}`);
  console.log(`TOTAL NON-600x600:    ${totalNon600}`);
  console.log(`TOTAL NON-SQUARE:     ${totalNonSquare}`);
  console.log(`TOTAL CORRUPTED:      ${totalCorrupted}`);
  console.log('====================================================');
}

audit();
