import { mkdir, writeFile, stat } from "node:fs/promises";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const MARKETPLACE_DIR = path.join(ROOT_DIR, "public", "marketplace");
const PROD_IMG_DIR = path.join(MARKETPLACE_DIR, "products");
const CAT_IMG_DIR = path.join(MARKETPLACE_DIR, "categories");

async function fileExistsAndNotEmpty(filePath) {
  try {
    const s = await stat(filePath);
    return s.size > 1000;
  } catch {
    return false;
  }
}

async function downloadWithRetry(url, destPath, retries = 2) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "NeedIT-Bot/1.0" } });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      if (buffer.length < 500) {
        throw new Error(`Buffer too small: ${buffer.length} bytes`);
      }
      await writeFile(destPath, buffer);
      return true;
    } catch (err) {
      if (attempt === retries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 600));
    }
  }
}

async function run() {
  await mkdir(PROD_IMG_DIR, { recursive: true });
  await mkdir(CAT_IMG_DIR, { recursive: true });

  const catalogTsPath = path.join(ROOT_DIR, "src", "lib", "commercial-marketplace-catalog.ts");
  const content = readFileSync(catalogTsPath, "utf8");

  console.log("=== Downloading Isolated Commercial Photography for 20 Categories & 100 Products ===");

  // 1. Download Category Banners
  const catRegex = /id:\s*"([^"]+)",[\s\S]*?bannerImage:\s*"([^"]+)"/g;
  let catMatch;
  let catSuccess = 0;
  const categoriesToDownload = [];
  while ((catMatch = catRegex.exec(content)) !== null) {
    categoriesToDownload.push({ id: catMatch[1], url: catMatch[2] });
  }

  console.log(`\nFound ${categoriesToDownload.length} Category Banners to verify/download...`);
  for (const cat of categoriesToDownload) {
    const dest = path.join(CAT_IMG_DIR, `${cat.id}.jpg`);
    if (await fileExistsAndNotEmpty(dest)) {
      catSuccess++;
      console.log(`  ✓ [Cached] category: ${cat.id}.jpg`);
      continue;
    }
    try {
      await downloadWithRetry(cat.url, dest);
      catSuccess++;
      console.log(`  ✓ [Downloaded] (${catSuccess}/${categoriesToDownload.length}) category: ${cat.id}.jpg`);
    } catch (err) {
      console.error(`  ✗ category: ${cat.id}.jpg failed:`, err.message);
    }
  }

  // 2. Download Product Images
  const prodRegex = /id:\s*"([^"]+)",[\s\S]*?image:\s*"([^"]+)"/g;
  let prodMatch;
  let prodSuccess = 0;
  const prodsToDownload = [];
  while ((prodMatch = prodRegex.exec(content)) !== null) {
    // Only capture prod-* IDs
    if (prodMatch[1].startsWith("prod-")) {
      prodsToDownload.push({ id: prodMatch[1], url: prodMatch[2] });
    }
  }

  console.log(`\nFound ${prodsToDownload.length} Product Photos to verify/download...`);
  for (const prod of prodsToDownload) {
    const dest = path.join(PROD_IMG_DIR, `${prod.id}.jpg`);
    if (await fileExistsAndNotEmpty(dest)) {
      prodSuccess++;
      console.log(`  ✓ [Cached] product: ${prod.id}.jpg`);
      continue;
    }
    try {
      await downloadWithRetry(prod.url, dest);
      prodSuccess++;
      console.log(`  ✓ [Downloaded] (${prodSuccess}/${prodsToDownload.length}) product: ${prod.id}.jpg`);
    } catch (err) {
      console.error(`  ✗ product: ${prod.id}.jpg failed:`, err.message);
    }
  }

  console.log(`\n=== Verification Complete: ${catSuccess}/${categoriesToDownload.length} Categories, ${prodSuccess}/${prodsToDownload.length} Products ===`);
}

run().catch(console.error);
