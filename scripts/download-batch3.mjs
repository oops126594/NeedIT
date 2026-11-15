import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");
const CAT_DIR = path.join(ROOT, "public", "categories");

const PRODUCT_UPDATES = {
  // Disambiguated Real Commercial Product Photos
  "wall-charger.jpg": "photo-1625842268584-8f3296236761", // Real GaN fast charger plug
  "leash.jpg": "photo-1548767797-d8c844163c4c", // Real dog leash with metal clip
  "shifa-masks.jpg": "photo-1586942593568-29361efcd571", // Real 3-ply surgical masks
  "shifa-sanitizer.jpg": "photo-1584744982491-665216d95f8b", // Real antiseptic pump sanitizer
  "shifa-thermometer.jpg": "photo-1584515979956-d9f6e5d09982", // Real digital medical thermometer
  "quwa-vitamins.jpg": "photo-1576602976047-174e57a47881", // Real vitamin effervescent & supplement tube
  "quwa-shaker.jpg": "photo-1577937927133-66ef06acdf18", // Real fitness shaker bottle
  "laab-catan.jpg": "photo-1606167668584-78701c57f13d", // Real tabletop board game
  "laab-monopoly.jpg": "photo-1563245372-f21724e3856d", // Real classic board game
  "fann-canvas.jpg": "photo-1579783900882-c0d3dad7b119", // Real artist canvas
  "dar-magsafe-case.jpg": "photo-1609081219090-a6d81d3085bf", // Real smartphone protective case
};

const CATEGORY_UPDATES = {
  "fashion.jpg": "photo-1489987707025-afc232f7ea0f", // Real modern apparel banner (was a watch)
  "stationery.jpg": "photo-1513542789411-b6a5d4f31634", // Crisp desk stationery banner (upgrading 17KB image)
};

async function download(photoId, dest) {
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=82`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function run() {
  console.log("=== Upgrading Phase 2 Commercial Product & Category Photography ===");

  for (const [file, id] of Object.entries(PRODUCT_UPDATES)) {
    const dest = path.join(PROD_DIR, file);
    try {
      const bytes = await download(id, dest);
      console.log(`  ✓ [product] ${file} -> ${id} (${Math.round(bytes / 1024)} KB)`);
    } catch (e) {
      console.error(`  ✗ [product] ${file} failed:`, e.message);
    }
  }

  for (const [file, id] of Object.entries(CATEGORY_UPDATES)) {
    const dest = path.join(CAT_DIR, file);
    try {
      const bytes = await download(id, dest);
      console.log(`  ✓ [category] ${file} -> ${id} (${Math.round(bytes / 1024)} KB)`);
    } catch (e) {
      console.error(`  ✗ [category] ${file} failed:`, e.message);
    }
  }

  console.log("Phase 2 update complete!");
}

run();
