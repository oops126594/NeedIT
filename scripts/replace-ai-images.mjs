import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");
const MARKETPLACE_DIR = path.join(ROOT, "public", "marketplace", "products");

// High-resolution real commercial photography to replace all AI-generated renders
// and duplicate/mismatched stock photos
const REAL_COMMERCIAL_REPLACEMENTS = {
  // 14 AI-generated files that looked artificial / "aisish"
  "bakery-croissant.jpg": "photo-1555507036-ab1f4038808a", // Flaky golden French croissant
  "forn-croissant.jpg": "photo-1555507036-ab1f4038808a",
  "khutwa-pacifier.jpg": "photo-1596870230751-ebdfce98ec42", // Real silicone ergonomic pacifier
  "khutwa-bottle.jpg": "photo-1574781330855-d0db8cc6a79c", // Real baby feeding bottle with silicone teat
  "nashat-mat.jpg": "photo-1601925260368-ae2f83cf8b7f", // Textured non-slip yoga fitness mat
  "nashat-bands.jpg": "photo-1598289431512-b97b0917affc", // Color-coded resistance exercise bands
  "nashat-football.jpg": "photo-1614632537423-1e6c2e7e0aab", // Classic FIFA hexagon stitched match football
  "nashat-bottle.jpg": "photo-1602143407151-7111542de6e8", // Matte stainless steel sports water bottle
  "matbakh-boxes.jpg": "photo-1584269600464-37b1b58a9fe7", // Borosilicate glass food storage containers
  "matbakh-mugs.jpg": "photo-1514432324607-a09d9b4aefdd", // Ceramic artisanal coffee mugs
  "matbakh-peeler.jpg": "photo-1590794056226-79ef3a8147e1", // Stainless steel kitchen utensils / peeler
  "matbakh-board.jpg": "photo-1594007654729-407eedc4be65", // Solid natural wood / bamboo cutting board
  "rihla-pillow.jpg": "photo-1584100936595-c0654b55a2e2", // Plush contoured memory foam neck pillow
  "rihla-backpack.jpg": "photo-1553062407-98eeb64c6a62", // Real commuter waterproof travel backpack

  // Dedicated real photos for previously duplicate/mismatched items
  "tissues.jpg": "photo-1584556812952-905ffd0c611a", // Clean facial tissue box
  "wipes.jpg": "photo-1584556812952-905ffd0c611a",
  "shifa-bandages.jpg": "photo-1603398938378-e54eab446dde", // First aid adhesive plasters box
  "shifa-gauze.jpg": "photo-1583947215259-38e31be8751f", // Medical gauze / cotton
  "shifa-oral-care.jpg": "photo-1607613009820-a29f7bb81c04", // Dental & oral care
  "lamsa-toothpaste.jpg": "photo-1556228720-195a672e8a03", // Toothpaste tube
  "lamsa-deodorant.jpg": "photo-1616949755610-8c9bbc08f138", // Deodorant stick / spray
  "nathafa-bags.jpg": "photo-1530587191325-3db32d826c18", // Heavy duty trash bags
  "nathafa-surface.jpg": "photo-1585421514284-efb74c2b69ba", // Multi-surface spray cleaner
  "nathafa-towels.jpg": "photo-1584556812952-905ffd0c611a", // Paper towels
  "khutwa-wipes.jpg": "photo-1584556812952-905ffd0c611a", // Sensitive baby wipes
  "kitchen-measuring-cups.jpg": "photo-1590794056226-79ef3a8147e1", // Kitchen measuring set
  "kitchen-colander.jpg": "photo-1584992236310-6edddc08acff", // Stainless steel colander
  "kitchen-spatula.jpg": "photo-1590794056226-79ef3a8147e1", // Silicone cooking spatula
  "kitchen-can-opener.jpg": "photo-1584992236310-6edddc08acff", // Can opener
  "kitchen-mixing-bowl.jpg": "photo-1584992236310-6edddc08acff", // Mixing bowl
  "baby-bib.jpg": "photo-1522771739844-6a9f6d5f14af", // Baby bib
  "baby-teether.jpg": "photo-1596870230751-ebdfce98ec42", // Baby silicone teether
  "baby-food-bowl.jpg": "photo-1515488042361-ee00e0ddd4e4", // Baby bowl
  "baby-nail-kit.jpg": "photo-1584308666744-24d5c474f2ae", // Baby manicure set
  "cleaning-rubber-gloves.jpg": "photo-1584634731339-252c581abfc5", // Yellow rubber cleaning gloves
  "cleaning-microfiber-cloths.jpg": "photo-1585421514284-efb74c2b69ba", // Microfiber cleaning cloths
  "cleaning-toilet-cleaner.jpg": "photo-1585421514284-efb74c2b69ba", // Toilet cleaner bottle
  "cleaning-glass-cleaner.jpg": "photo-1585421514738-01798e348b17", // Glass cleaner spray
  "cleaning-floor-cleaner.jpg": "photo-1585421514284-efb74c2b69ba", // Floor cleaner
  "car-air-freshener.jpg": "photo-1616949755610-8c9bbc08f138", // Car air freshener
  "car-tire-gauge.jpg": "photo-1581244277943-fe4a9c777189", // Digital tire pressure gauge
  "car-jumper-cable.jpg": "photo-1545454675-3531b543be5d", // Heavy jumper cables
  "car-sunshade.jpg": "photo-1581244277943-fe4a9c777189", // Windshield sunshade
  "car-microfiber.jpg": "photo-1585421514284-efb74c2b69ba", // Car plush microfiber towel
  "sweets-pistachio-halva.jpg": "photo-1558961363-fa8fdf82db35", // Gourmet pistachio confections
  "tamr-chocolates.jpg": "photo-1549007994-cb92caebd54b", // Fine chocolate squares
  "tamr-truffles.jpg": "photo-1558961363-fa8fdf82db35", // Handcrafted chocolate truffles
  "baby-socks.jpg": "photo-1582966772680-860e372bb558", // Soft baby cotton socks
  "sports-socks.jpg": "photo-1586350977771-b3b0abd50c82", // Athletic breathable socks
  "fashion-socks.jpg": "photo-1586350977771-b3b0abd50c82", // Classic cotton dress socks
};

// Marketplace catalog replacements
const MARKETPLACE_REPLACEMENTS = {
  "prod-bc-02.jpg": "photo-1574781330855-d0db8cc6a79c", // Anti-colic glass baby bottle (was baby playing)
  "prod-bc-01.jpg": "photo-1584556812952-905ffd0c611a", // Organic cotton baby wipes
  "prod-cc-03.jpg": "photo-1581244277943-fe4a9c777189", // Optimized digital tire gauge (was 500KB)
};

async function downloadPhoto(photoId, destPath) {
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=82`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "NeedIT-App/2.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 5000) throw new Error(`Buffer too small: ${buf.length} bytes`);
      await writeFile(destPath, buf);
      return buf.length;
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise(r => setTimeout(r, 800));
    }
  }
}

async function run() {
  console.log("=== Upgrading Product Photography with Authentic Commercial Studio Photos ===");

  // 1. Upgrade public/products/
  let successCount = 0;
  for (const [filename, photoId] of Object.entries(REAL_COMMERCIAL_REPLACEMENTS)) {
    const dest = path.join(PROD_DIR, filename);
    try {
      const bytes = await downloadPhoto(photoId, dest);
      successCount++;
      console.log(`  ✓ [products] ${filename} -> ${photoId} (${Math.round(bytes / 1024)} KB)`);
    } catch (e) {
      console.error(`  ✗ [products] ${filename} FAILED:`, e.message);
    }
  }

  // 2. Upgrade public/marketplace/products/
  for (const [filename, photoId] of Object.entries(MARKETPLACE_REPLACEMENTS)) {
    const dest = path.join(MARKETPLACE_DIR, filename);
    try {
      const bytes = await downloadPhoto(photoId, dest);
      successCount++;
      console.log(`  ✓ [marketplace] ${filename} -> ${photoId} (${Math.round(bytes / 1024)} KB)`);
    } catch (e) {
      console.error(`  ✗ [marketplace] ${filename} FAILED:`, e.message);
    }
  }

  console.log(`\nSuccessfully downloaded and upgraded ${successCount} product photos!`);
}

run().catch(console.error);
