import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");

// High-resolution real commercial photography from Unsplash to disambiguate remaining clusters
const DISAMBIGUATION_MAP = {
  // Art & Creativity
  "fann-clay.jpg": "photo-1565193566173-7a0ee3dbe261", // Ceramic modeling clay
  "fann-easel.jpg": "photo-1513364776144-60967b0f800f", // Tabletop artist easel
  "fann-palette.jpg": "photo-1579783900882-c0d3dad7b119", // Artist paint palette
  "fann-watercolors.jpg": "photo-1582201942988-13e60e4556ee", // Watercolor pans set
  "school-colored-pencils.jpg": "photo-1513542789411-b6a5d4f31634", // Colored pencils set
  "office-whiteboard.jpg": "photo-1588702547919-26089e690ecc", // Desktop dry-erase whiteboard

  // Books
  "books-novel.jpg": "photo-1544716278-ca5e3f4abd8c", // Hardcover novel
  "books-business.jpg": "photo-1589829085413-56de8ae18c73", // Business management book
  "books-self-development.jpg": "photo-1512820790803-83ca734da794", // Inspirational growth book

  // Smart Home & Tech
  "athir-plug.jpg": "photo-1558002038-1055907df827", // Smart plug socket
  "athir-led-strip.jpg": "photo-1550684848-fac1c5b4e853", // Smart RGB light strip
  "dar-screen-protector.jpg": "photo-1580910051074-3eb694886505", // Tempered screen protector glass

  // Sports & Fitness
  "sports-gloves.jpg": "photo-1517838277536-f5f99be501cd", // Weightlifting gym gloves
  "sports-dumbbells.jpg": "photo-1583454110551-21f2fa2afe61", // Cast iron hex dumbbells

  // Outdoors & Camping
  "sahra-paracord.jpg": "photo-1581244277943-fe4a9c777189", // Heavy duty paracord
  "sahra-headlamp.jpg": "photo-1508873535684-277a3cbcc4e8", // LED outdoor headlamp

  // Baby & Home
  "baby-blanket.jpg": "photo-1515488042361-ee00e0ddd4e4", // Knitted baby blanket
  "baby-bath-towel.jpg": "photo-1522771739844-6a9f6d5f14af", // Hooded baby bath towel

  // Travel Essentials
  "travel-cable-pouch.jpg": "photo-1553062407-98eeb64c6a62", // Travel electronics pouch
  "travel-packing-cubes.jpg": "photo-1584100936595-c0654b55a2e2", // Compression packing cubes

  // Stationery
  "stationery-paper-clips.jpg": "photo-1586075010923-2dd4570fb338", // Colored office paper clips

  // Supplements & Nutrition
  "supplements-bcaa.jpg": "photo-1593095948071-474c5cc2989d", // BCAA powder tub
  "supplements-glutamine.jpg": "photo-1579722821273-0f6c7d44362f", // Glutamine supplement jar
  "supplements-collagen.jpg": "photo-1584308666744-24d5c474f2ae", // Collagen peptides powder

  // Sweets & Dates
  "sweets-ajwa-dates.jpg": "photo-1558961363-fa8fdf82db35", // Premium Ajwa dates
  "sweets-khalas-dates.jpg": "photo-1549007994-cb92caebd54b", // Golden Khalas dates

  // Perfume & Oud
  "perfume-hair-mist.jpg": "photo-1592945403244-b3fbafd7f539", // Hair perfume mist spray
  "perfume-pocket-oud.jpg": "photo-1594035910387-fea47794261f", // Pocket roll-on dehn oud

  // Coffee & Diyafa
  "coffee-cappuccino-cups.jpg": "photo-1514432324607-a09d9b4aefdd", // Ceramic cappuccino cups
  "bun-kettle.jpg": "photo-1544787219-7f47ccb76574", // Gooseneck pour over kettle

  // Bakery & Pantry
  "forn-cinnamon-roll.jpg": "photo-1555507036-ab1f4038808a", // Cinnamon roll
  "groceries-flour.jpg": "photo-1586201375761-83865001e31c", // All purpose baking flour
};

async function downloadAndStandardize(filename, photoId) {
  const dest = path.join(PROD_DIR, filename);
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=82`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "NeedIT-App/2.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawBuf = Buffer.from(await res.arrayBuffer());

      // Standardize to exact 600x600 square using sharp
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
  console.log("=== Disambiguating Catalog Photos into Distinct 600x600 Packshots ===");
  const entries = Object.entries(DISAMBIGUATION_MAP);
  let okCount = 0;

  for (const [filename, photoId] of entries) {
    const success = await downloadAndStandardize(filename, photoId);
    if (success) okCount++;
  }

  console.log(`\nCompleted: ${okCount}/${entries.length} images updated successfully.`);
}

run();
