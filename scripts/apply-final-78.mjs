import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");

const TARGET_MAPPINGS = {
  // 1. Adapter & Cables
  "rihla-adapter.jpg": "photo-1544717302-de2939b7ef71",
  "audio-bluetooth-dongle.jpg": "photo-1546435770-a3e426bf472b",
  "smart-home-smart-remote.jpg": "photo-1558002038-1055907df827",

  // 2. Stands & Mounts
  "holder.jpg": "photo-1584438784894-089d6a62b8fa",
  "gaming-headphone-stand.jpg": "photo-1505740420928-5e560c06d30e",
  "dar-magsafe-ring.jpg": "photo-1609081219090-a6d81d3085bf",
  "tech-phone-stand.jpg": "photo-1586105251261-72a756497a11",
  "dar-car-magnet-mount.jpg": "photo-1585771724684-38269d6639fd",

  // 3. Sensors
  "smart-home-door-sensor.jpg": "photo-1557804506-669a67965ba0",
  "smart-home-cable-ties.jpg": "photo-1586075010923-2dd4570fb338",

  // 4. Baby & Kids
  "khutwa-pacifier.jpg": "photo-1596870230751-ebdfce98ec42",
  "khutwa-lotion.jpg": "photo-1515488042361-ee00e0ddd4e4",
  "rihla-bottles.jpg": "photo-1584100936595-c0654b55a2e2",

  // 5. Art & Stationery
  "fann-sketch-pencils.jpg": "photo-1513542789411-b6a5d4f31634",
  "fann-acrylic.jpg": "photo-1579783900882-c0d3dad7b119",
  "gifts-greeting-cards.jpg": "photo-1513519245088-0e12902e5a38",
  "office-letter-tray.jpg": "photo-1588702547919-26089e690ecc",
  "office-label-roll.jpg": "photo-1580489944761-15a19d654956",
  "stationery-paper-clips.jpg": "photo-1586075010923-2dd4570fb338",
  "stationery-sticky-notes.jpg": "photo-1517842645767-c639042777db",
  "travel-luggage-scale.jpg": "photo-1586864387967-d02ef85d93e8",

  // 6. Eyewear
  "eyewear-glasses-chain.jpg": "photo-1572635196237-14b3f281503f",
  "eyewear-anti-fog-spray.jpg": "photo-1585421514738-01798e348b17",

  // 7. Cleaning & Tissues
  "cleaning-microfiber-cloths.jpg": "photo-1584556812952-905ffd0c611a",
  "khatwa-cleaner.jpg": "photo-1556228720-195a672e8a03",
  "nathafa-surface.jpg": "photo-1585421514284-efb74c2b69ba",
  "nathafa-dish.jpg": "photo-1584744982491-665216d95f8b",
  "cleaning-mop.jpg": "photo-1581578731548-c64695cc6952",
  "nathafa-towels.jpg": "photo-1586942593568-29361efcd571",
  "tissues.jpg": "photo-1584308666744-24d5c474f2ae",
  "wipes.jpg": "photo-1584556812952-905ffd0c611a",

  // 8. Kitchen & Home
  "matbakh-tongs.jpg": "photo-1590794056226-79ef3a8147e1",
  "kitchen-mixing-bowl.jpg": "photo-1584992236310-6edddc08acff",
  "kitchen-measuring-cups.jpg": "photo-1590794056226-79ef3a8147e1",
  "kitchen-spatula.jpg": "photo-1556911220-e15b29be8c8f",
  "home-storage-basket.jpg": "photo-1594007654729-407eedc4be65",
  "home-laundry-basket.jpg": "photo-1584269600464-37b1b58a9fe7",
  "hospitality-tissue-box-cover.jpg": "photo-1514432324607-a09d9b4aefdd",
  "gifts-photo-frame.jpg": "photo-1513519245088-0e12902e5a38",
  "wrap.jpg": "photo-1513885535751-8b9238bd345a",

  // 9. Coffee & Diyafa
  "coffee-filters.jpg": "photo-1544787219-7f47ccb76574",
  "perfume-tongs.jpg": "photo-1581244277943-fe4a9c777189",
  "diyafa-carafes-hot.jpg": "photo-1517256064527-09c73fc73e38",
  "taib-burner.jpg": "photo-1507652313519-d4e9174996dd",
  "taib-amber-oil.jpg": "photo-1592945403244-b3fbafd7f539",
  "taib-oud-wood.jpg": "photo-1594035910387-fea47794261f",
  "taib-charcoal.jpg": "photo-1547887537-6158d64c35b3",

  // 10. Automotive & Outdoors
  "lamsa-deodorant.jpg": "photo-1616949755610-8c9bbc08f138",
  "outdoors-dry-bag.jpg": "photo-1584100936595-c0654b55a2e2",
  "car-tire-gauge.jpg": "photo-1581244277943-fe4a9c777189",
  "dar-cleaning-kit.jpg": "photo-1580910051074-3eb694886505",
  "dar-screen-protector.jpg": "photo-1580910051074-3eb694886505",
  "outdoors-thermal-mug.jpg": "photo-1602143407151-7111542de6e8",
  "outdoors-tent-stakes.jpg": "photo-1581244277943-fe4a9c777189",
  "udda-tape-measure.jpg": "photo-1508873535684-277a3cbcc4e8",
  "udda-screwdriver.jpg": "photo-1581244277943-fe4a9c777189",
  "rawda-pruner.jpg": "photo-1581244277943-fe4a9c777189",

  // 11. Footwear & Apparel
  "footwear-sneaker-crease.jpg": "photo-1549298916-b41d501d3772",
  "sports-socks.jpg": "photo-1582966772680-860e372bb558",
  "khatwa-shoe-horns.jpg": "photo-1585421514738-01798e348b17",
  "khatwa-shoe-trees.jpg": "photo-1533867617858-e7b97e060509",
  "travel-shoe-bag.jpg": "photo-1584100936595-c0654b55a2e2",

  // 12. Tech & Workspace
  "tech-keyboard.jpg": "photo-1618384887929-16ec33fab9ef",
  "maktab-mouse-pad.jpg": "photo-1629429408209-1f912961dbd8",
  "tech-webcam.jpg": "photo-1588702547919-26089e690ecc",
  "gardening-potting-soil.jpg": "photo-1416879595882-3373a0480b5b",
  "sweets-chocolate-bites.jpg": "photo-1558961363-fa8fdf82db35",
  "wellness-bath-salts.jpg": "photo-1507652313519-d4e9174996dd",
  "watches-watch-box.jpg": "photo-1524805444758-089113d48a6d",
  "pharmacy-first-aid.jpg": "photo-1603398938378-e54eab446dde",
  "supplements-protein-bars.jpg": "photo-1558961363-fa8fdf82db35",
  "sweets-date-paste.jpg": "photo-1509440159596-0249088772ff",
  "sawt-headphones.jpg": "photo-1505740420928-5e560c06d30e",
  "sawt-ear-tips.jpg": "photo-1590658268037-6bf12165a8df",
  "sawt-speaker.jpg": "photo-1545454675-3531b543be5d",
  "supplements-electrolyte.jpg": "photo-1576602976047-174e57a47881",
  "sweets-khalas-dates.jpg": "photo-1563729784474-d77dbb933a9e",
  "watches-cleaning-cloth.jpg": "photo-1584556812952-905ffd0c611a",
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
  console.log("=== Disambiguating Final 78 Duplicate Product Images ===");
  const entries = Object.entries(TARGET_MAPPINGS);
  let okCount = 0;

  for (const [filename, photoId] of entries) {
    const success = await downloadAndStandardize(filename, photoId);
    if (success) okCount++;
  }

  console.log(`\nCompleted: ${okCount}/${entries.length} images updated.`);
}

run();
