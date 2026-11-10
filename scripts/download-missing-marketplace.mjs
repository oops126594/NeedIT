import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PROD_IMG_DIR = path.join(ROOT_DIR, "public", "marketplace", "products");
const CAT_IMG_DIR = path.join(ROOT_DIR, "public", "marketplace", "categories");

const MISSING_MAP = {
  // Category Banner
  "cat:gaming": { id: "photo-1542751371-adc38448a05e", dest: path.join(CAT_IMG_DIR, "gaming.jpg") },

  // Products
  "prod-fp-01": { id: "photo-1601039641847-7857b994d704", dest: path.join(PROD_IMG_DIR, "prod-fp-01.jpg") },
  "prod-bv-02": { id: "photo-1560023907-5f339617ea30", dest: path.join(PROD_IMG_DIR, "prod-bv-02.jpg") },
  "prod-bv-03": { id: "photo-1527661591475-527312dd65f5", dest: path.join(PROD_IMG_DIR, "prod-bv-03.jpg") },
  "prod-sw-04": { id: "photo-1541781774459-bb2af2f05b55", dest: path.join(PROD_IMG_DIR, "prod-sw-04.jpg") },
  "prod-pc-03": { id: "photo-1507652313519-d4e9174996dd", dest: path.join(PROD_IMG_DIR, "prod-pc-03.jpg") },
  "prod-hk-03": { id: "photo-1590794056226-79ef3a8147e1", dest: path.join(PROD_IMG_DIR, "prod-hk-03.jpg") },
  "prod-tc-03": { id: "photo-1609091839311-d5365f9ff1c5", dest: path.join(PROD_IMG_DIR, "prod-tc-03.jpg") },
  "prod-gm-01": { id: "photo-1600080972464-8e5f35f63d08", dest: path.join(PROD_IMG_DIR, "prod-gm-01.jpg") },
  "prod-wl-02": { id: "photo-1584308666744-24d5c474f2ae", dest: path.join(PROD_IMG_DIR, "prod-wl-02.jpg") },
};

async function download(key, item) {
  const url = `https://images.unsplash.com/${item.id}?auto=format&fit=crop&w=600&q=80`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(item.dest, buf);
  console.log(`  ✓ Successfully downloaded ${key} -> ${path.basename(item.dest)} (${buf.length} bytes)`);
}

async function main() {
  console.log("=== Downloading Remaining Missing Marketplace Images ===");
  for (const [key, item] of Object.entries(MISSING_MAP)) {
    try {
      await download(key, item);
    } catch (err) {
      console.error(`  ✗ ${key}:`, err.message);
    }
  }
}

main().catch(console.error);
