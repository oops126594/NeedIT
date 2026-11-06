import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PRODUCTS_DIR = path.join(ROOT_DIR, "public", "products");

const BATCH_4_PHOTOS = {
  // Smart Home
  "athir-motion-sensor": "photo-1558002038-1055907df827",
  "athir-led-strip": "photo-1550985543-f47f38aeee65",
  "athir-smart-switch": "photo-1558002038-1055907df827",

  // Art
  "fann-palette": "photo-1513364776144-60967b0f800f",
  "fann-watercolors": "photo-1513364776144-60967b0f800f",
  "fann-sketch-pencils": "photo-1583485088034-697b5bc54ccd",
  "fann-easel": "photo-1513364776144-60967b0f800f",

  // Perfume
  "taib-amber-oil": "photo-1594035910387-fea47794261f",
  "taib-oud-wood": "photo-1547887537-6158d64c35b3",
  "taib-charcoal": "photo-1547887537-6158d64c35b3",

  // Watches
  "miqyas-strap-leather": "photo-1522335789203-aabd1fc54bc9",
  "miqyas-strap-metal": "photo-1524805444758-089113d48a6d",
  "miqyas-travel-roll": "photo-1523275335684-37898b6baf30",

  // Audio
  "sawt-aux-cable": "photo-1545454675-3531b543be5d",
  "sawt-ear-tips": "photo-1590658268037-6bf12165a8df",
  "sawt-aluminum-stand": "photo-1505740420928-5e560c06d30e",

  // Board Games
  "laab-playing-cards": "photo-1511193311914-0346f16efe90",
  "laab-dominoes": "photo-1563245372-f21724e3856d",
  "laab-jenga": "photo-1610890716171-6b1bb98ffd09",
  "laab-backgammon": "photo-1529699211952-734e80c4d42b",

  // Eyewear
  "basar-lens-wipes": "photo-1584308666744-24d5c474f2ae",
  "basar-glasses-strap": "photo-1511499767150-a48a237f0083",
  "basar-repair-kit": "photo-1581244277943-fe4a9c777189",

  // Footwear
  "khatwa-insoles": "photo-1549298916-b41d501d3772",
  "khatwa-shoe-trees": "photo-1533867617858-e7b97e060509",
  "khatwa-shoe-horns": "photo-1585421514738-01798e348b17",

  // Hospitality
  "diyafa-tea-pot": "photo-1576092768241-dec231879fc3",
  "diyafa-coasters": "photo-1513519245088-0e12902e5a38",
  "diyafa-carafes-hot": "photo-1579783900882-c0d3dad7b119",

  // Outdoors
  "sahra-paracord": "photo-1510312305653-8ed496efae75",
  "sahra-headlamp": "photo-1517824806704-9040b037703b",
};

async function downloadImage(photoId, destPath) {
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to download ${photoId}: ${res.status}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  await writeFile(destPath, buffer);
}

async function main() {
  await mkdir(PRODUCTS_DIR, { recursive: true });
  console.log("=== Downloading Commercial Studio Photography (Batch 4) ===");
  let successCount = 0;
  for (const [filename, photoId] of Object.entries(BATCH_4_PHOTOS)) {
    const dest = path.join(PRODUCTS_DIR, `${filename}.jpg`);
    try {
      await downloadImage(photoId, dest);
      successCount++;
      console.log(`  ✓ (${successCount}/${Object.keys(BATCH_4_PHOTOS).length}) ${filename}.jpg`);
    } catch (err) {
      console.error(`  ✗ ${filename}.jpg:`, err.message);
    }
  }
  console.log(`\nSuccessfully saved ${successCount} new commercial product photographs!`);
}

main().catch(console.error);
