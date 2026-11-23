import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const PROD_DIR = path.join(process.cwd(), 'public', 'products');

const TARGETS = [
  { file: "lamsa-deodorant.jpg", query: "deodorant bottle" },
  { file: "smart-home-door-sensor.jpg", query: "smart door sensor" },
  { file: "smart-home-smart-remote.jpg", query: "smart remote control hub" },
  { file: "audio-optical-cable.jpg", query: "audio cable toslink" },
  { file: "sawt-ear-tips.jpg", query: "earbud tips silicone" },
  { file: "khutwa-lotion.jpg", query: "baby lotion bottle" },
  { file: "coffee-filters.jpg", query: "coffee filter drip paper" },
  { file: "hooks.jpg", query: "wall hooks adhesive" },
  { file: "outdoors-tent-stakes.jpg", query: "tent pegs stakes camping" },
  { file: "perfume-tongs.jpg", query: "charcoal tongs metal" },
  { file: "rawda-pruner.jpg", query: "gardening pruning shears" },
  { file: "udda-screwdriver.jpg", query: "screwdriver tool isolated" },
  { file: "nathafa-surface.jpg", query: "surface cleaner spray bottle" },
  { file: "khutwa-wipes.jpg", query: "baby wipes pack" },
  { file: "watches-cleaning-cloth.jpg", query: "microfiber polishing cloth" },
  { file: "wipes.jpg", query: "cleaning wipes canister" },
  { file: "eyewear-anti-fog-spray.jpg", query: "lens cleaner spray" },
  { file: "khatwa-shoe-horns.jpg", query: "shoe horn metal wood" },
  { file: "hospitality-tissue-box-cover.jpg", query: "tissue box cover luxury" },
  { file: "diyafa-carafes-hot.jpg", query: "thermal beverage carafe flask" },
  { file: "dar-cleaning-kit.jpg", query: "screen cleaning spray brush kit" },
  { file: "dar-screen-protector.jpg", query: "tempered glass screen protector" },
  { file: "tech-phone-stand.jpg", query: "aluminum desktop phone stand" },
  { file: "home-storage-basket.jpg", query: "woven rope storage basket" },
  { file: "fann-palette.jpg", query: "artist wooden paint palette" },
  { file: "footwear-sneaker-crease.jpg", query: "sneaker shoe crease protector" },
  { file: "khatwa-cleaner.jpg", query: "sneaker shoe cleaner brush" },
  { file: "sawt-headphones.jpg", query: "over ear studio monitor headphones" },
  { file: "gifts-photo-frame.jpg", query: "wooden picture frame minimalist" },
  { file: "party-napkins.jpg", query: "cocktail paper dinner napkins" },
  { file: "home-laundry-basket.jpg", query: "laundry hamper basket fabric" },
  { file: "taib-burner.jpg", query: "ceramic incense burner mabkhara" },
  { file: "wellness-bath-salts.jpg", query: "bath soaking salts jar" },
  { file: "khatwa-shoe-trees.jpg", query: "cedar wooden shoe trees" },
  { file: "kitchen-mixing-bowl.jpg", query: "stainless steel mixing bowl" },
  { file: "kitchen-measuring-cups.jpg", query: "stainless measuring cups spoons" },
  { file: "matbakh-tongs.jpg", query: "silicone kitchen cooking tongs" },
  { file: "watches-watch-box.jpg", query: "leather watch display box organizer" },
  { file: "smart-home-cable-ties.jpg", query: "velcro cable ties wraps" },
  { file: "stationery-paper-clips.jpg", query: "colored paper clips metallic" },
  { file: "school-calculator.jpg", query: "scientific desk calculator" },
  { file: "tech-webcam.jpg", query: "usb desktop webcam camera" },
  { file: "rihla-bottles.jpg", query: "silicone travel toiletry bottles" },
  { file: "travel-packing-cubes.jpg", query: "travel luggage packing cubes" },
  { file: "travel-shoe-bag.jpg", query: "travel shoe pouch bag" },
  { file: "taib-amber-oil.jpg", query: "perfume attar oil bottle amber" },
  { file: "taib-oud-wood.jpg", query: "agarwood oud chips incense" },
  { file: "udda-tape-measure.jpg", query: "retractable steel tape measure" },
  { file: "sweets-date-paste.jpg", query: "date paste block organic" },
  { file: "sweets-chocolate-bites.jpg", query: "dark chocolate truffles pralines" },
  { file: "sweets-khalas-dates.jpg", query: "khalas golden dates box" }
];

// Collect all used photo IDs from scripts
const usedPhotoIds = new Set();
try {
  const loaded = JSON.parse(fs.readFileSync('scripts/used-photo-ids.json', 'utf8'));
  for (const id of loaded) usedPhotoIds.add(id);
} catch {}

async function searchUnsplash(query) {
  try {
    const url = `https://unsplash.com/s/photos/${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
      }
    });
    if (!res.ok) return [];
    const html = await res.text();
    const matches = [...html.matchAll(/https:\/\/(images|plus)\.unsplash\.com\/(photo|premium_photo)-[a-zA-Z0-9_-]+/g)].map(m => m[0]);
    return [...new Set(matches)];
  } catch (err) {
    console.error(`Search error for "${query}":`, err.message);
    return [];
  }
}

async function resolve() {
  console.log(`=== Resolving Final ${TARGETS.length} Products to 100% Unique Packshots ===`);
  let successCount = 0;

  for (let i = 0; i < TARGETS.length; i++) {
    const target = TARGETS[i];
    console.log(`\n[${i + 1}/${TARGETS.length}] Processing: ${target.file} (Query: "${target.query}")`);

    const candidateUrls = await searchUnsplash(target.query);
    let chosenUrl = null;
    let chosenId = null;

    for (const rawUrl of candidateUrls) {
      const match = rawUrl.match(/(photo|premium_photo)-[a-zA-Z0-9_-]+/);
      if (!match) continue;
      const photoId = match[0];
      if (usedPhotoIds.has(photoId)) continue;

      // Clean URL for downloading
      const downloadUrl = `${rawUrl}?auto=format&fit=crop&w=800&q=82`;
      try {
        const testRes = await fetch(downloadUrl, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
        if (testRes.ok) {
          chosenUrl = downloadUrl;
          chosenId = photoId;
          break;
        }
      } catch {}
    }

    if (!chosenUrl) {
      console.error(`  ❌ No unique photo found for ${target.file}`);
      continue;
    }

    usedPhotoIds.add(chosenId);

    try {
      const res = await fetch(chosenUrl, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
      const rawBuf = Buffer.from(await res.arrayBuffer());
      const squareBuf = await sharp(rawBuf)
        .resize(600, 600, {
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 86, mozjpeg: true })
        .toBuffer();

      const destPath = path.join(PROD_DIR, target.file);
      fs.writeFileSync(destPath, squareBuf);
      console.log(`  ✓ Saved ${target.file} (${squareBuf.length} bytes, 600x600, ID: ${chosenId})`);
      successCount++;
    } catch (err) {
      console.error(`  ❌ Failed to save ${target.file}:`, err.message);
    }
  }

  console.log(`\n=== Finished processing: ${successCount} / ${TARGETS.length} succeeded ===`);

  // Verify duplicates across public/products
  const files = fs.readdirSync(PROD_DIR).filter(f => f.endsWith('.jpg') || f.endsWith('.png'));
  const map = new Map();
  for (const f of files) {
    const content = fs.readFileSync(path.join(PROD_DIR, f));
    const hash = crypto.createHash('md5').update(content).digest('hex');
    if (!map.has(hash)) map.set(hash, []);
    map.get(hash).push(f);
  }
  const remainingClusters = [...map.entries()].filter(([h, list]) => list.length > 1);
  console.log(`\nRemaining duplicate clusters in public/products: ${remainingClusters.length}`);
  for (const [hash, list] of remainingClusters) {
    console.log(` - Cluster (${list.length}): ${list.join(', ')}`);
  }
}

resolve();
