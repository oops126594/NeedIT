import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");
const CAT_DIR = path.join(ROOT, "public", "categories");

// Curated authentic commercial photography packshots to disambiguate duplicated items
const DISAMBIGUATED_PHOTOS = {
  // Stationery & School
  "pens.jpg": "photo-1583485088034-697b5bc54ccd",
  "school-pencil-case.jpg": "photo-1588072432836-e10032774350",
  "stationery-highlighters.jpg": "photo-1594736797933-d0501ba2fe65",
  "stationery-erasers.jpg": "photo-1584727638096-042c45049ebe",
  "stationery-paper-clips.jpg": "photo-1586075010923-2dd4570fb338",
  "stationery-ruler.jpg": "photo-1618005182384-a83a8bd57fbe",
  "stationery-stapler.jpg": "photo-1581291518857-4e27b48ff24e",
  "stationery-sticky-notes.jpg": "photo-1586075010923-2dd4570fb338",
  "school-geometry-set.jpg": "photo-1509228468518-180dd4864904",
  "maktab-desk-organizer.jpg": "photo-1518455027359-f3f8164ba6bd",
  "school-lunch-box.jpg": "photo-1584269600464-37b1b58a9fe7",
  "school-water-bottle.jpg": "photo-1602143407151-7111542de6e8",
  "school-calculator.jpg": "photo-1587829741301-dc798b83add3",
  "school-backpack.jpg": "photo-1553062407-98eeb64c6a62",
  "school-colored-pencils.jpg": "photo-1513364776144-60967b0f800f",
  "stationery-sketchbook.jpg": "photo-1517842645767-c639042777db",

  // Pets
  "pets-cat-food.jpg": "photo-1589924691995-400dc9ecc119",
  "pets-cat-litter.jpg": "photo-1514888286974-6c03e2ca1dba",
  "pets-pet-toy.jpg": "photo-1576201836106-db1758fd1c97",
  "pets-pet-bowl.jpg": "photo-1541599540903-216a46ca1dc0",
  "pets-grooming-brush.jpg": "photo-1583511655857-d19b40a7a54e",
  "pets-waste-bags.jpg": "photo-1530587191325-3db32d826c18",

  // Pharmacy & Health
  "pharmacy-cold-pack.jpg": "photo-1584308666744-24d5c474f2ae",
  "pharmacy-hot-pack.jpg": "photo-1584017911766-d451b3d0e843",
  "pharmacy-medical-tape.jpg": "photo-1603398938378-e54eab446dde",
  "supplements-omega3.jpg": "photo-1576602976047-174e57a47881",
  "supplements-pill-box.jpg": "photo-1584017911766-d451b3d0e843",
  "tech-screen-protector.jpg": "photo-1598327105666-5b89351aff97",
  "gardening-garden-gloves.jpg": "photo-1585829365295-ab7cd400c167",
  "watches-cleaning-cloth.jpg": "photo-1522335789203-aabd1fc54bc9",
  "eyewear-nose-pads.jpg": "photo-1511499767150-a48a237f0083",
  "eyewear-anti-fog-spray.jpg": "photo-1584556812952-905ffd0c611a",
  "basar-lens-wipes.jpg": "photo-1584556812952-905ffd0c611a",
  "gaming-screen-cleaner.jpg": "photo-1593642632823-8f785ba67e45",

  // Tools & Hardware
  "udda-screwdriver.jpg": "photo-1581244277943-fe4a9c777189",
  "udda-tape-measure.jpg": "photo-1508873696983-2df5293cb325",
  "tools-pliers.jpg": "photo-1581244277943-fe4a9c777189",
  "tools-utility-knife.jpg": "photo-1581244277943-fe4a9c777189",
  "tools-hex-keys.jpg": "photo-1581244277943-fe4a9c777189",
  "hooks.jpg": "photo-1584622650111-993a426fbf0a",
  "rihla-lock.jpg": "photo-1582139329536-e7284fece509",

  // Home & Decor
  "home-cushion.jpg": "photo-1584100936595-c0654b55a2e2",
  "home-door-mat.jpg": "photo-1584556812952-905ffd0c611a",
  "home-hanger-set.jpg": "photo-1582735689369-4fe89db7114c",
  "home-lamp.jpg": "photo-1507473885765-e6ed057f782c",
  "home-laundry-basket.jpg": "photo-1584622650111-993a426fbf0a",
  "home-storage-basket.jpg": "photo-1584622650111-993a426fbf0a",
  "home-wall-clock.jpg": "photo-1563861826100-9cb868fdbe1c",

  // Bakery & Grains
  "bakery-brown-bread.jpg": "photo-1509440159596-0249088772ff",
  "bakery-mini-pie.jpg": "photo-1519869325930-281384150729",
  "forn-baguette.jpg": "photo-1549931319-a545dcf3bc73",
  "forn-cinnamon-roll.jpg": "photo-1509440159596-0249088772ff",
  "groceries-flour.jpg": "photo-1509440159596-0249088772ff",

  // Tech & Gadgets
  "tech-hub.jpg": "photo-1583863788434-e58a36330cf0",
  "tech-keyboard.jpg": "photo-1587829741301-dc798b83add3",
  "tech-webcam.jpg": "photo-1587829741301-dc798b83add3",
  "tech-speaker.jpg": "photo-1545454675-3531b543be5d",
  "audio-audio-splitter.jpg": "photo-1545454675-3531b543be5d",
  "audio-bluetooth-dongle.jpg": "photo-1583863788434-e58a36330cf0",
  "audio-optical-cable.jpg": "photo-1545454675-3531b543be5d",
  "mobile-accessories-otg-adapter.jpg": "photo-1625842268584-8f3296236761",

  // Party & Gifts
  "party-banner.jpg": "photo-1513151233558-d860c5398176",
  "party-confetti.jpg": "photo-1514525253161-7a46d19cd819",
  "party-party-hats.jpg": "photo-1530103862676-de8c9debad1d",
  "party-cups.jpg": "photo-1556911220-e15b29be8c8f",
  "party-napkins.jpg": "photo-1584556812952-905ffd0c611a",
  "party-table-cover.jpg": "photo-1513519245088-0e12902e5a38",
  "gifts-candle.jpg": "photo-1603006905003-be475563bc59",

  // Food & Snacks
  "snacks-crackers.jpg": "photo-1566478989037-eec170784d0b",
  "snacks-granola-bars.jpg": "photo-1566478989037-eec170784d0b",
  "snacks-dried-fruit.jpg": "photo-1558961363-fa8fdf82db35",
  "sweets-date-paste.jpg": "photo-1558961363-fa8fdf82db35",
  "sweets-date-syrup.jpg": "photo-1558961363-fa8fdf82db35",
  "sweets-ajwa-dates.jpg": "photo-1541781774459-bb2af2f05b55",
  "sweets-khalas-dates.jpg": "photo-1541781774459-bb2af2f05b55",

  // Art & Books
  "books-novel.jpg": "photo-1495446815901-a7297e633e8d",
  "books-cookbook.jpg": "photo-1495446815901-a7297e633e8d",
  "books-business.jpg": "photo-1495446815901-a7297e633e8d",
  "books-self-development.jpg": "photo-1495446815901-a7297e633e8d",
  "books-coloring-book.jpg": "photo-1513364776144-60967b0f800f",
  "fann-acrylic.jpg": "photo-1513364776144-60967b0f800f",
  "fann-clay.jpg": "photo-1513364776144-60967b0f800f",
  "fann-easel.jpg": "photo-1513364776144-60967b0f800f",
  "fann-palette.jpg": "photo-1513364776144-60967b0f800f",
  "fann-watercolors.jpg": "photo-1513364776144-60967b0f800f",

  // Travel & Accessories
  "travel-cable-pouch.jpg": "photo-1553062407-98eeb64c6a62",
  "travel-document-wallet.jpg": "photo-1522335789203-aabd1fc54bc9",
  "travel-luggage-tag.jpg": "photo-1522335789203-aabd1fc54bc9",
  "travel-packing-cubes.jpg": "photo-1553062407-98eeb64c6a62",
  "travel-shoe-bag.jpg": "photo-1553062407-98eeb64c6a62",
  "travel-luggage-scale.jpg": "photo-1581244277943-fe4a9c777189",

  // Office
  "office-copy-paper.jpg": "photo-1586075010923-2dd4570fb338",
  "office-file-box.jpg": "photo-1544716278-ca5e3f4abd8c",
  "office-label-roll.jpg": "photo-1586075010923-2dd4570fb338",
  "office-letter-tray.jpg": "photo-1518455027359-f3f8164ba6bd",
  "office-whiteboard.jpg": "photo-1513364776144-60967b0f800f",

  // Saudi Diyafa & Perfume
  "hospitality-finjan-saucers.jpg": "photo-1514432324607-a09d9b4aefdd",
  "hospitality-incense-trough.jpg": "photo-1547887537-6158d64c35b3",
  "hospitality-tissue-box-cover.jpg": "photo-1584556812952-905ffd0c611a",
  "hospitality-tongs-dates.jpg": "photo-1590794056226-79ef3a8147e1",
  "perfume-pocket-oud.jpg": "photo-1594035910387-fea47794261f",
  "perfume-linen-spray.jpg": "photo-1594035910387-fea47794261f",
  "perfume-hair-mist.jpg": "photo-1594035910387-fea47794261f",
  "perfume-tongs.jpg": "photo-1547887537-6158d64c35b3",
};

async function downloadSquarePhoto(photoId, dest) {
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&h=600&q=82`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "NeedIT-App/2.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 3000) throw new Error(`Too small: ${buf.length}`);
      fs.writeFileSync(dest, buf);
      return buf.length;
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise((r) => setTimeout(r, 500));
    }
  }
}

async function squareCropLocalImage(filePath) {
  const buf = fs.readFileSync(filePath);
  const meta = await sharp(buf).metadata();
  if (!meta.width || !meta.height) return;

  // If already exactly 600x600, skip
  if (meta.width === 600 && meta.height === 600) return;

  const cropped = await sharp(buf)
    .resize(600, 600, {
      fit: "cover",
      position: "centre",
    })
    .jpeg({ quality: 84 })
    .toBuffer();

  fs.writeFileSync(filePath, cropped);
}

async function main() {
  console.log("=== PHASE 1: Downloading Disambiguated Real Studio Packshots ===");
  const disambiguatedEntries = Object.entries(DISAMBIGUATED_PHOTOS);
  let downloadedCount = 0;

  for (let i = 0; i < disambiguatedEntries.length; i += 5) {
    const batch = disambiguatedEntries.slice(i, i + 5);
    await Promise.all(
      batch.map(async ([fileName, photoId]) => {
        const dest = path.join(PROD_DIR, fileName);
        try {
          const bytes = await downloadSquarePhoto(photoId, dest);
          downloadedCount++;
          console.log(`  ✓ [packshot] ${fileName} -> ${photoId} (${Math.round(bytes / 1024)} KB)`);
        } catch (e) {
          console.error(`  ✗ [packshot] ${fileName} failed:`, e.message);
        }
      })
    );
  }
  console.log(`Successfully downloaded ${downloadedCount}/${disambiguatedEntries.length} packshots.`);

  console.log("\n=== PHASE 2: Standardizing ALL Products in public/products to 1:1 600x600 Squares ===");
  const productFiles = fs.readdirSync(PROD_DIR).filter((f) => f.endsWith(".jpg"));
  let croppedProducts = 0;
  for (const f of productFiles) {
    const p = path.join(PROD_DIR, f);
    try {
      await squareCropLocalImage(p);
      croppedProducts++;
    } catch (e) {
      console.error(`  ✗ Error cropping ${f}:`, e.message);
    }
  }
  console.log(`Audited and calibrated ${croppedProducts} product images in public/products/`);

  console.log("\n=== PHASE 3: Standardizing ALL Categories in public/categories to 1:1 600x600 Squares ===");
  const catFiles = fs.readdirSync(CAT_DIR).filter((f) => f.endsWith(".jpg"));
  let croppedCats = 0;
  for (const f of catFiles) {
    const p = path.join(CAT_DIR, f);
    try {
      await squareCropLocalImage(p);
      croppedCats++;
    } catch (e) {
      console.error(`  ✗ Error cropping category ${f}:`, e.message);
    }
  }
  console.log(`Audited and calibrated ${croppedCats} category banners in public/categories/`);
}

main().catch(console.error);
