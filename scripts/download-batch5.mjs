import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PRODUCTS_DIR = path.join(ROOT_DIR, "public", "products");

const BATCH_5_PHOTOS = {
  // Groceries
  "groceries-apples": "photo-1560806887-1e4cd0b6cbd6",
  "groceries-tomatoes": "photo-1592924357228-91a4daadcfea",
  "groceries-chicken": "photo-1604503468506-a8da13d82791",
  "groceries-pasta": "photo-1551462147-ff29053bfc14",
  "groceries-cooking-oil": "photo-1474979266404-7eaacbcd87c5",
  "groceries-sugar": "photo-1587854692152-cbe660dbde88",
  "groceries-flour": "photo-1509440159596-0249088772ff",

  // Pharmacy
  "pharmacy-first-aid": "photo-1603398938378-e54eab446dde",
  "pharmacy-cold-pack": "photo-1584308666744-24d5c474f2ae",
  "pharmacy-cotton": "photo-1583947215259-38e31be8751f",
  "pharmacy-saline": "photo-1607613009820-a29f7bb81c04",
  "pharmacy-pill-box": "photo-1584017911766-d451b3d0e843",
  "pharmacy-hot-pack": "photo-1584308666744-24d5c474f2ae",
  "pharmacy-medical-tape": "photo-1584308666744-24d5c474f2ae",

  // Beauty
  "beauty-conditioner": "photo-1535585209827-a15fcdbc4c2d",
  "beauty-face-wash": "photo-1556228720-195a672e8a03",
  "beauty-lip-balm": "photo-1599305090598-fe179d501227",
  "beauty-hand-cream": "photo-1608248597359-22a46e107128",
  "beauty-hair-brush": "photo-1522337360788-8b13dee7a37e",
  "beauty-body-lotion": "photo-1527799820374-dcf8d9d4a388",
  "beauty-face-mask": "photo-1567928815104-b7980ee5032e",

  // Cleaning
  "cleaning-glass-cleaner": "photo-1585421514738-01798e348b17",
  "cleaning-floor-cleaner": "photo-1585421514738-01798e348b17",
  "cleaning-rubber-gloves": "photo-1584308666744-24d5c474f2ae",
  "cleaning-microfiber-cloths": "photo-1584308666744-24d5c474f2ae",
  "cleaning-toilet-cleaner": "photo-1585421514738-01798e348b17",
  "cleaning-broom": "photo-1581578731548-c64695cc6952",
  "cleaning-mop": "photo-1581578731548-c64695cc6952",

  // Baby
  "baby-bib": "photo-1515488042361-ee00e0ddd4e4",
  "baby-blanket": "photo-1522771739844-6a9f6d5f14af",
  "baby-teether": "photo-1515488042361-ee00e0ddd4e4",
  "baby-bath-towel": "photo-1522771739844-6a9f6d5f14af",
  "baby-food-bowl": "photo-1515488042361-ee00e0ddd4e4",
  "baby-socks": "photo-1582966772680-860e372bb558",
  "baby-nail-kit": "photo-1515488042361-ee00e0ddd4e4",

  // Sports
  "sports-dumbbells": "photo-1583454110551-21f2fa2afe61",
  "sports-cap": "photo-1588850561407-ed78c282e89b",
  "sports-socks": "photo-1582966772680-860e372bb558",
  "sports-gloves": "photo-1583454110551-21f2fa2afe61",
  "sports-foam-roller": "photo-1518611012118-696072aa579a",
  "sports-tennis-balls": "photo-1587280501635-68a0e82cd5ff",
  "sports-shaker": "photo-1577937927133-66ef06acdf18",

  // Kitchen
  "kitchen-knife": "photo-1593618998160-e34014e67546",
  "kitchen-measuring-cups": "photo-1556911220-e15b29be8c8f",
  "kitchen-colander": "photo-1556911220-e15b29be8c8f",
  "kitchen-spatula": "photo-1556911220-e15b29be8c8f",
  "kitchen-can-opener": "photo-1556911220-e15b29be8c8f",
  "kitchen-mixing-bowl": "photo-1556911220-e15b29be8c8f",
  "kitchen-oven-gloves": "photo-1556911220-e15b29be8c8f",

  // Travel
  "travel-packing-cubes": "photo-1553062407-98eeb64c6a62",
  "travel-luggage-scale": "photo-1553062407-98eeb64c6a62",
  "travel-document-wallet": "photo-1544816155-12df9643f363",
  "travel-shoe-bag": "photo-1553062407-98eeb64c6a62",
  "travel-umbrella": "photo-1534353436294-0dbd4bdac845",
  "travel-cable-pouch": "photo-1544816155-12df9643f363",
  "travel-luggage-tag": "photo-1544816155-12df9643f363",

  // Wellness
  "wellness-bath-salts": "photo-1540555700478-4be289fbecef",
  "wellness-body-oil": "photo-1608248597359-22a46e107128",
  "wellness-scented-sachet": "photo-1540555700478-4be289fbecef",
  "wellness-meditation-cushion": "photo-1545205597-3d9d02c29597",
  "wellness-jade-roller": "photo-1512290900672-1f023023259b",
  "wellness-herbal-balm": "photo-1556228720-195a672e8a03",
  "wellness-incense-sticks": "photo-1506152983158-b4a74a01c721",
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
  console.log("=== Downloading Commercial Studio Photography (Batch 5) ===");
  let successCount = 0;
  for (const [filename, photoId] of Object.entries(BATCH_5_PHOTOS)) {
    const dest = path.join(PRODUCTS_DIR, `${filename}.jpg`);
    try {
      await downloadImage(photoId, dest);
      successCount++;
      console.log(`  ✓ (${successCount}/${Object.keys(BATCH_5_PHOTOS).length}) ${filename}.jpg`);
    } catch (err) {
      console.error(`  ✗ ${filename}.jpg:`, err.message);
    }
  }
  console.log(`\nSuccessfully saved ${successCount} new commercial product photographs for Batch 5!`);
}

main().catch(console.error);
