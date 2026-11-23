import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MARKET_DIR = path.join(ROOT, "public", "marketplace", "products");

const MARKET_REPLACEMENTS = {
  "prod-cl-05.jpg": "photo-1584556812952-905ffd0c611a", // Bamboo Bathroom Tissue Rolls
  "prod-hk-02.jpg": "photo-1602143407151-7111542de6e8", // Double-Wall Insulated Steel Tumbler
  "prod-gm-05.jpg": "photo-1550745165-9bc0b252726f", // Analog Thumbstick Silicone Grips Set
  "prod-sw-02.jpg": "photo-1558961363-fa8fdf82db35", // Almond-Stuffed Medjool Dates in Cocoa
  "prod-wl-02.jpg": "photo-1584308666744-24d5c474f2ae", // Pure Wild Alaskan Omega-3 Fish Oil
};

async function run() {
  console.log("=== Upgrading Marketplace Product Images to Disambiguated 600x600 Squares ===");
  for (const [filename, photoId] of Object.entries(MARKET_REPLACEMENTS)) {
    const dest = path.join(MARKET_DIR, filename);
    const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=82`;
    const res = await fetch(url, { headers: { "User-Agent": "NeedIT-App/2.0" } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${filename}`);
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
  }
  console.log("Completed marketplace product disambiguation!");
}

run();
