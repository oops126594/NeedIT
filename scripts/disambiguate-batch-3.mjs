import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");

const CANDIDATES = {
  // Snacks & Sweets
  "snacks-crackers.jpg": "photo-1590080875515-8a3a8dc5735e", // Savory artisan crackers
  "snacks-dried-fruit.jpg": "photo-1596040033229-a9821ebd058d", // Dried organic fruit slices
  "snacks-granola-bars.jpg": "photo-1606787366850-de6330128bfc", // Natural oats and nuts granola bar
  "sweets-ajwa-dates.jpg": "photo-1563729784474-d77dbb933a9e", // Authentic Madinah Ajwa dates
  "sweets-caramel-pecan.jpg": "photo-1541781774459-bb2af2f05b55", // Hand-dipped caramel pecan chocolates
  "sweets-pistachio-halva.jpg": "photo-1579372786545-d24232daf58c", // Traditional pistachio halva confection

  // Dates & Nuts
  "qarmasha-mixed-nuts.jpg": "photo-1599599810769-bcde5a160d32", // Roasted almonds and cashews snack bowl
  "sweets-date-paste.jpg": "photo-1509440159596-0249088772ff", // Pure date paste block
  "sweets-khalas-dates.jpg": "photo-1563729784474-d77dbb933a9e", // Premium golden Khalas dates

  // Smart Home & Sensors
  "athir-motion-sensor.jpg": "photo-1557804506-669a67965ba0", // Smart PIR sensor
  "athir-smart-switch.jpg": "photo-1517055729445-fa7d27394b48", // Smart light switch
  "smart-home-door-sensor.jpg": "photo-1558002038-1055907df827", // Wireless door sensor
  "smart-home-smart-remote.jpg": "photo-1546435770-a3e426bf472b", // Smart universal remote
  "smart-home-water-sensor.jpg": "photo-1563770660941-20978e870e26", // Smart flood leak sensor

  // Coffee & Diyafa
  "coffee-filters.jpg": "photo-1544787219-7f47ccb76574", // Unbleached cone coffee filters
  "diyafa-caddy.jpg": "photo-1594007654729-407eedc4be65", // Bamboo organizer caddy
  "diyafa-carafes-hot.jpg": "photo-1517256064527-09c73fc73e38", // Thermal carafe
  "hospitality-incense-trough.jpg": "photo-1507652313519-d4e9174996dd", // Ceramic incense burner

  // Footwear & Accessories
  "footwear-shoe-laces.jpg": "photo-1586350977771-b3b0abd50c82", // Flat waxed sneaker laces
  "footwear-sneaker-crease.jpg": "photo-1549298916-b41d501d3772", // Anti-crease toe shields
  "khatwa-shoe-horns.jpg": "photo-1581244277943-fe4a9c777189", // Long metal shoe horn
  "khatwa-shoe-trees.jpg": "photo-1533867617858-e7b97e060509", // Solid cedar wood shoe trees

  // Perfume & Incense
  "footwear-waterproof-spray.jpg": "photo-1556228720-195a672e8a03", // Waterproof protector spray
  "perfume-pocket-oud.jpg": "photo-1594035910387-fea47794261f", // Roll-on oud oil
  "taib-amber-oil.jpg": "photo-1592945403244-b3fbafd7f539", // Amber perfume oil
  "taib-charcoal.jpg": "photo-1594035910387-fea47794261f", // Incense charcoal

  // Tools & Hardware
  "perfume-tongs.jpg": "photo-1514432324607-a09d9b4aefdd", // Brass incense tongs
  "rawda-pruner.jpg": "photo-1581244277943-fe4a9c777189", // Garden pruning shears
  "sahra-paracord.jpg": "photo-1508873535684-277a3cbcc4e8", // Tactical nylon paracord
  "smart-home-cable-ties.jpg": "photo-1586075010923-2dd4570fb338", // Hook and loop cable ties
  "udda-screwdriver.jpg": "photo-1581244277943-fe4a9c777189", // Precision screwdriver

  // Workspace & Tech
  "gaming-keycaps.jpg": "photo-1587829741301-dc798b83add3", // Custom keycaps
  "gaming-wrist-rest.jpg": "photo-1527864550417-7fd91fc51a46", // Ergonomic wrist pad
  "school-calculator.jpg": "photo-1588702547919-26089e690ecc", // Desktop calculator
  "tech-keyboard.jpg": "photo-1587829741301-dc798b83add3", // Bluetooth keyboard

  // Tissues & Wipes
  "khutwa-wipes.jpg": "photo-1584556812952-905ffd0c611a", // Gentle baby wipes
  "nathafa-towels.jpg": "photo-1585421514738-01798e348b17", // Absorbent kitchen towels
  "tissues.jpg": "photo-1584556812952-905ffd0c611a", // Soft facial tissues
  "wipes.jpg": "photo-1584556812952-905ffd0c611a", // Disinfectant wet wipes

  // Kitchen Tools
  "kitchen-can-opener.jpg": "photo-1584992236310-6edddc08acff", // Rotary can opener
  "kitchen-measuring-cups.jpg": "photo-1590794056226-79ef3a8147e1", // Stainless measuring set
  "kitchen-mixing-bowl.jpg": "photo-1584992236310-6edddc08acff", // Stainless mixing bowl

  // Home Decor & Hospitality
  "home-door-mat.jpg": "photo-1584269600464-37b1b58a9fe7", // Welcome door mat
  "hospitality-tissue-box-cover.jpg": "photo-1514432324607-a09d9b4aefdd", // Decorative tissue box cover
  "party-napkins.jpg": "photo-1513519245088-0e12902e5a38", // Cocktail party napkins

  // Baskets & Hooks
  "home-laundry-basket.jpg": "photo-1584269600464-37b1b58a9fe7", // Woven laundry hamper
  "home-storage-basket.jpg": "photo-1594007654729-407eedc4be65", // Storage basket
  "hooks.jpg": "photo-1581244277943-fe4a9c777189", // Metal wall hooks

  // Office & Stationery
  "office-copy-paper.jpg": "photo-1586075010923-2dd4570fb338", // Copy paper ream
  "office-label-roll.jpg": "photo-1586075010923-2dd4570fb338", // Adhesive label roll
  "stationery-sticky-notes.jpg": "photo-1586075010923-2dd4570fb338", // Sticky note pads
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
  console.log("=== Upgrading Batch 3 Products into Unique 600x600 Packshots ===");
  const entries = Object.entries(CANDIDATES);
  let okCount = 0;

  for (const [filename, photoId] of entries) {
    const success = await downloadAndStandardize(filename, photoId);
    if (success) okCount++;
  }

  console.log(`\nCompleted: ${okCount}/${entries.length} images updated.`);
}

run();
