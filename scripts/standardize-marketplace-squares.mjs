import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "marketplace", "products");

// Extract original photo IDs from commit 9be7007
const rawCatalog = execSync("git show 9be7007:src/lib/commercial-marketplace-catalog.ts", {
  cwd: ROOT,
  encoding: "utf8",
  maxBuffer: 10 * 1024 * 1024,
});

const regex = /id:\s*"(prod-[^"]+)"[\s\S]*?name_en:\s*"([^"]+)"[\s\S]*?image:\s*"([^"]+)"/g;
let m;
const prods = {};
while ((m = regex.exec(rawCatalog)) !== null) {
  const match = m[3].match(/photo-([0-9a-zA-Z-]+)/);
  if (match) {
    prods[m[1]] = { id: m[1], name: m[2], photoId: match[0] };
  }
}

// Override with curated authentic improvements
prods["prod-bc-02"] = { id: "prod-bc-02", name: "Anti-Colic Glass Baby Bottle", photoId: "photo-1574781330855-d0db8cc6a79c" };
prods["prod-bc-01"] = { id: "prod-bc-01", name: "Pure Organic Cotton Baby Wipes", photoId: "photo-1584556812952-905ffd0c611a" };
prods["prod-cc-03"] = { id: "prod-cc-03", name: "Portable Digital Tire Pressure Gauge", photoId: "photo-1581244277943-fe4a9c777189" };
prods["prod-ps-04"] = { id: "prod-ps-04", name: "Interactive Cat Toy", photoId: "photo-1535930891776-0c2dfb7fda1a" };

console.log(`Found ${Object.keys(prods).length} marketplace products to standardize to 1:1 square packshots (600x600).`);

async function downloadSquare(item) {
  const url = `https://images.unsplash.com/${item.photoId}?auto=format&fit=crop&w=600&h=600&q=82`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "NeedIT-App/2.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 3000) throw new Error(`Too small: ${buf.length}`);
      const dest = path.join(PROD_DIR, `${item.id}.jpg`);
      fs.writeFileSync(dest, buf);
      return buf.length;
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise(r => setTimeout(r, 600));
    }
  }
}

async function run() {
  const items = Object.values(prods);
  let done = 0;
  // Run with batch concurrency of 5
  for (let i = 0; i < items.length; i += 5) {
    const chunk = items.slice(i, i + 5);
    await Promise.all(chunk.map(async item => {
      try {
        const size = await downloadSquare(item);
        done++;
        process.stdout.write(`  [${done}/100] ✓ ${item.id}: ${item.name} (${Math.round(size/1024)} KB)\n`);
      } catch (err) {
        console.error(`  ✗ ${item.id} FAILED:`, err.message);
      }
    }));
  }
  console.log(`\nSuccessfully standardized ${done} marketplace products to 1:1 square studio photography!`);
}

run().catch(console.error);
