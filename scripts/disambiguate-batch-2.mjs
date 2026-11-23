import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");

const UNIQUE_MAPPINGS = {
  // Bags & Headwear
  "anaqa-cap.jpg": "photo-1588850561407-ed78c282e89b", // Classic cotton baseball cap
  "sports-cap.jpg": "photo-1575428652377-a2d80e2277fc", // Quick-dry runner athletic cap
  "anaqa-tote.jpg": "photo-1544816155-12df9643f363", // Canvas eco-friendly shopper tote bag
  "books-travel-guide.jpg": "photo-1488646953014-85cb44e25828", // Detailed travel guidebook

  // Bakery & Breakfast
  "forn-croissant.jpg": "photo-1530610476181-d83430b64dcd", // Pain au chocolat / chocolate croissant
  "salla-bread.jpg": "photo-1509440159596-0249088772ff", // Golden crust bakery bread loaf

  // Art & Calligraphy
  "fann-calligraphy.jpg": "photo-1583485088034-697b5bc54ccd", // Handcrafted calligraphy dip pen & ink
  "art-fixative-spray.jpg": "photo-1616949755610-8c9bbc08f138", // Fine art protective fixative spray

  // Personal Care & Wellness
  "beauty-conditioner.jpg": "photo-1535585209827-a15fcdbc4c2d", // Hydrating salon hair conditioner bottle
  "pets-pet-shampoo.jpg": "photo-1583511655857-d19b40a7a54e", // Soothing oatmeal pet shampoo
  "lamsa-moisturizer.jpg": "photo-1570172619644-dfd03ed5d881", // Luxury glass jar facial moisturizer cream
  "wellness-herbal-balm.jpg": "photo-1608248543803-ba4f8c70ae0b", // Natural organic herbal healing balm tin
  "beauty-hair-brush.jpg": "photo-1522337360788-8b13dee7a37e", // Natural wooden bristle hair brush
  "wellness-bath-salts.jpg": "photo-1507652313519-d4e9174996dd", // Calming lavender mineral bath salts

  // Board Games
  "boardgames-dice-set.jpg": "photo-1570303345338-e1f0eddf4946", // Precision polyhedral gaming dice set
  "laab-dominoes.jpg": "photo-1596461404969-9ae70f2830c1", // Classic resin domino game tiles

  // Coffee & Specialty Diyafa
  "bun-grinder.jpg": "photo-1589396575653-c09c794ff6a6", // Precision stainless manual coffee burr grinder
  "coffee-espresso-tamper.jpg": "photo-1517256064527-09c73fc73e38", // Heavy stainless flat base espresso tamper
  "bun-v60.jpg": "photo-1495474472287-4d71bcdd2085", // Ceramic pour over coffee V60 dripper
  "coffee-coffee-syrup.jpg": "photo-1551024709-8f23befc6f87", // Artisan caramel coffee flavor syrup

  // Footwear & Leather Care
  "khatwa-insoles.jpg": "photo-1595950653106-6c9ebd614d3a", // Gel athletic orthopedic shoe insoles
  "khatwa-loafers.jpg": "photo-1533867617858-e7b97e060509", // Polished brown leather penny loafers

  // Desk, Gaming & Electronics
  "maktab-mouse-pad.jpg": "photo-1527864550417-7fd91fc51a46", // Executive vegan leather wide desk pad
  "gardening-seed-pack.jpg": "photo-1523348837708-15d4a09cfac2", // Seed germination packet

  // Watches & Accessories
  "miqyas-chronograph.jpg": "photo-1522335789203-aabd1fc54bc9", // Luxury chronograph sports watch
  "miqyas-leather.jpg": "photo-1524805444758-089113d48a6d", // Minimalist dress watch with leather band
};

async function downloadAndStandardize(filename, photoId) {
  const dest = path.join(PROD_DIR, filename);
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=82`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "NeedIT-App/2.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawBuf = Buffer.from(await res.arrayBuffer());

      const squareBuf = await sharp(rawBuf)
        .resize(600, 600, {
          fit: "cover",
          position: "center",
        })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();

      await writeFile(dest, squareBuf);
      console.log(`  ✓ ${filename} (${squareBuf.length} bytes, 600x600)`);
      return true;
    } catch (e) {
      if (attempt === 3) {
        console.error(`  ✗ Failed ${filename}: ${e.message}`);
        return false;
      }
      await new Promise(r => setTimeout(r, 600));
    }
  }
}

async function run() {
  console.log("=== Upgrading Batch 2 Products into Unique 600x600 Packshots ===");
  const entries = Object.entries(UNIQUE_MAPPINGS);
  let okCount = 0;

  for (const [filename, photoId] of entries) {
    const success = await downloadAndStandardize(filename, photoId);
    if (success) okCount++;
  }

  console.log(`\nCompleted: ${okCount}/${entries.length} images updated.`);
}

run();
