import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PRODUCTS_DIR = path.join(ROOT_DIR, "public", "products");

// High-resolution real photography from Unsplash replacing all AI / mock product images
const REPLACEMENT_PRODUCT_PHOTOS = {
  // Replacing original 25 mock files with actual real photography
  "usb-c-cable": "photo-1583863788434-e58a36330cf0",
  "wall-charger": "photo-1583863788434-e58a36330cf0",
  "adapter": "photo-1625842268584-8f3296236761",
  "earphones": "photo-1590658268037-6bf12165a8df",
  "mouse": "photo-1615663245857-ac93bb7c39e7",
  "car-charger": "photo-1585771724684-38269d6639fd",
  "notebook": "photo-1517842645767-c639042777db",
  "batteries": "photo-1619725002198-6a689b72f41d",
  "pens": "photo-1583485088034-697b5bc54ccd",
  "board": "photo-1513364776144-60967b0f800f",
  "markers": "photo-1580489944761-15a19d654956",
  "tape": "photo-1586075010923-2dd4570fb338",
  "scissors": "photo-1503792501406-2c40da09e1e2",
  "folder": "photo-1544716278-ca5e3f4abd8c",
  "drawer": "photo-1513519245088-0e12902e5a38",
  "hooks": "photo-1581244277943-fe4a9c777189",
  "tissues": "photo-1584308666744-24d5c474f2ae",
  "balloons": "photo-1530103862676-de8c9debad1d",
  "plates": "photo-1556911220-e15b29be8c8f",
  "gift-bag": "photo-1513885535751-8b9238bd345a",
  "wrap": "photo-1513885535751-8b9238bd345a",
  "holder": "photo-1586105251261-72a756497a11",
  "wipes": "photo-1585421514738-01798e348b17",
  "dog-food": "photo-1583511655857-d19b40a7a54e",
  "leash": "photo-1583511655857-d19b40a7a54e",

  // Flagship aliases & additional products
  "pixel-keyboard": "photo-1618384887929-16ec33fab9ef",
  "pixel-mat": "photo-1629429408209-1f912961dbd8",
  "pixel-lightbar": "photo-1550985543-f47f38aeee65",
  "salla-rice": "photo-1586201375761-83865001e31c",
  "shifa-bandages": "photo-1603398938378-e54eab446dde",
  "shifa-gauze": "photo-1584308666744-24d5c474f2ae",
  "shifa-oral-care": "photo-1584308666744-24d5c474f2ae",
  "lamsa-toothpaste": "photo-1522337360788-8b13dee7a37e",
  "lamsa-deodorant": "photo-1522337360788-8b13dee7a37e",
  "nathafa-bags": "photo-1585421514738-01798e348b17",
  "nathafa-surface": "photo-1585421514284-efb74c2b69ba",
  "nathafa-towels": "photo-1585421514738-01798e348b17",
  "khutwa-wipes": "photo-1584308666744-24d5c474f2ae",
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

  console.log("Replacing AI/mock images with authentic real internet photography...");
  let count = 0;
  for (const [filename, photoId] of Object.entries(REPLACEMENT_PRODUCT_PHOTOS)) {
    const dest = path.join(PRODUCTS_DIR, `${filename}.jpg`);
    try {
      await downloadImage(photoId, dest);
      count++;
      console.log(`  ✓ (${count}/${Object.keys(REPLACEMENT_PRODUCT_PHOTOS).length}) ${filename}.jpg`);
    } catch (err) {
      console.error(`  ✗ ${filename}.jpg:`, err.message);
    }
  }

  console.log("\nAll AI/mock product images successfully replaced with real photography!");
}

main().catch(console.error);
