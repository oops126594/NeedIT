import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const CATEGORIES_DIR = path.join(ROOT_DIR, "public", "categories");
const PRODUCTS_DIR = path.join(ROOT_DIR, "public", "products");

// 40 Categories total
const CATEGORY_PHOTOS = {
  gaming: "photo-1542751371-adc38448a05e",
  coffee: "photo-1495474472287-4d71bcdd2085",
  wellness: "photo-1506126613408-eca07ce68773",
  outdoors: "photo-1510312305653-8ed496efae75",
  "smart-home": "photo-1558002038-1055907df827",
  art: "photo-1513364776144-60967b0f800f",
  groceries: "photo-1542838132-92c53300491e",
  bakery: "photo-1509440159596-0249088772ff",
  beverages: "photo-1513558161293-cdaf765ed2fd",
  snacks: "photo-1566478989037-eec170784d0b",
  pharmacy: "photo-1584308666744-24d5c474f2ae",
  beauty: "photo-1522337360788-8b13dee7a37e",
  cleaning: "photo-1585421514738-01798e348b17",
  baby: "photo-1519689680058-324335c77eba",
  sports: "photo-1517838277536-f5f99be501cd",
  kitchen: "photo-1556911220-e15b29be8c8f",
  travel: "photo-1488646953014-85cb44e25828",
  fashion: "photo-1523275335684-37898b6baf30",
  books: "photo-1495446815901-a7297e633e8d",
  gardening: "photo-1416879595882-3373a0480b5b",
  tools: "photo-1581244277943-fe4a9c777189",
  office: "photo-1497215728101-856f4ea42174",
  school: "photo-1503676260728-1c00da094a0b",
  home: "photo-1513519245088-0e12902e5a38",
  car: "photo-1503376780353-7e6692767b70",
  gifts: "photo-1513885535751-8b9238bd345a",
  party: "photo-1530103862676-de8c9debad1d",
  pets: "photo-1583511655857-d19b40a7a54e",
  stationery: "photo-1583485088034-697b5bc54ccd",
  tech: "photo-1519389950473-47ba0277781c",

  // 10 New High-Demand Categories
  perfume: "photo-1547887537-6158d64c35b3",
  watches: "photo-1523275335684-37898b6baf30",
  audio: "photo-1545454675-3531b543be5d",
  sweets: "photo-1541781774459-bb2af2f05b55",
  supplements: "photo-1593095948071-474c5cc2989d",
  boardgames: "photo-1610890716171-6b1bb98ffd09",
  eyewear: "photo-1511499767150-a48a237f0083",
  footwear: "photo-1549298916-b41d501d3772",
  hospitality: "photo-1579783900882-c0d3dad7b119",
  "mobile-accessories": "photo-1586105251261-72a756497a11",
};

const PRODUCT_PHOTOS = {
  // Gaming
  "pixel-mech-keyboard": "photo-1618384887929-16ec33fab9ef",
  "pixel-mouse": "photo-1615663245857-ac93bb7c39e7",
  "pixel-headset": "photo-1546435770-a3e426bf472b",
  "pixel-mousepad": "photo-1629429408209-1f912961dbd8",
  "pixel-controller": "photo-1600080972464-8e5f35f63d08",

  // Coffee
  "bun-ethiopian": "photo-1587734195503-904fca47e0e9",
  "bun-colombian": "photo-1559056199-641a0ac8b55e",
  "bun-v60": "photo-1514432324607-a09d9b4aefdd",
  "bun-grinder": "photo-1589396575653-c09c794ff6a6",
  "bun-kettle": "photo-1570968915860-54d5c301fa9f",
  "bun-scale": "photo-1517668808822-9ebb02f2a0e6",

  // Wellness
  "rayhan-diffuser": "photo-1608571423902-eed4a5ad8108",
  "rayhan-oils": "photo-1608571424266-edeb9bbefdec",
  "rayhan-massage": "photo-1544367567-0f2fcb009e0b",
  "rayhan-matcha": "photo-1536256263959-770b48d82b0a",
  "rayhan-sleep-mask": "photo-1506126613408-eca07ce68773",

  // Outdoors
  "sahra-chair": "photo-1506543730435-e2c1d4553a84",
  "sahra-stove": "photo-1523987355523-c7b5b0dd90a7",
  "sahra-cooler": "photo-1578632767115-351597cf2477",
  "sahra-lantern": "photo-1517824806704-9040b037703b",
  "sahra-dallah": "photo-1510312305653-8ed496efae75",

  // Smart Home
  "athir-plug": "photo-1558002038-1055907df827",
  "athir-bulb": "photo-1550985543-f47f38aeee65",
  "athir-tag": "photo-1563245372-f21724e3856d",
  "athir-stand": "photo-1586105251261-72a756497a11",
  "athir-sensor": "photo-1558002038-1055907df827",

  // Art
  "fann-acrylic": "photo-1513364776144-60967b0f800f",
  "fann-canvas": "photo-1513364776144-60967b0f800f",
  "fann-brushes": "photo-1580489944761-15a19d654956",
  "fann-calligraphy": "photo-1583485088034-697b5bc54ccd",
  "fann-clay": "photo-1513364776144-60967b0f800f",

  // Groceries
  "salla-milk": "photo-1563636619-e9143da7973b",
  "salla-bread": "photo-1509440159596-0249088772ff",
  "salla-eggs": "photo-1582722872445-44dc5f7e3c8f",
  "salla-water": "photo-1559839734-2b71ea197ec2",
  "salla-bananas": "photo-1571771894821-ce9b6c11b08e",

  // Pharmacy
  "shifa-sanitizer": "photo-1584744982491-665216d95f8b",
  "shifa-masks": "photo-1586942593568-29361efcd571",
  "shifa-thermometer": "photo-1584308666744-24d5c474f2ae",

  // Beauty
  "lamsa-shampoo": "photo-1535585209827-a15fcdbc4c2d",
  "lamsa-soap": "photo-1600857544200-b2f666a9a2ec",
  "lamsa-moisturizer": "photo-1556228720-195a672e8a03",
  "lamsa-sunscreen": "photo-1598440947619-2c35fc9aa908",

  // Cleaning
  "nathafa-dish": "photo-1585421514738-01798e348b17",
  "nathafa-laundry": "photo-1610557892470-55d9e80c0bce",
  "nathafa-sponges": "photo-1583947215259-38e31be8751f",

  // Baby
  "khutwa-diapers": "photo-1519689680058-324335c77eba",

  // Perfume & Oud (Taib)
  "taib-royal-oud": "photo-1594035910387-fea47794261f",
  "taib-musk": "photo-1616949755610-8c9bbc08f138",
  "taib-bakhoor": "photo-1547887537-6158d64c35b3",
  "taib-burner": "photo-1608571423902-eed4a5ad8108",
  "taib-spray": "photo-1592945403244-b3fbafd7f539",

  // Watches (Miqyas)
  "miqyas-chronograph": "photo-1524805444758-089113d48a6d",
  "miqyas-leather": "photo-1522335789203-aabd1fc54bc9",
  "miqyas-diver": "photo-1533139502658-0198f920d8e8",
  "miqyas-smartband": "photo-1575311373937-040b8e1fd5b6",
  "miqyas-winder": "photo-1523275335684-37898b6baf30",

  // Audio (Sawt)
  "sawt-speaker": "photo-1545454675-3531b543be5d",
  "sawt-soundbar": "photo-1545454675-3531b543be5d",
  "sawt-anc-earbuds": "photo-1590658268037-6bf12165a8df",
  "sawt-mic": "photo-1590602847861-f357a9332bbc",
  "sawt-headphones": "photo-1505740420928-5e560c06d30e",

  // Sweets & Dates (Tamr)
  "tamr-sukari": "photo-1541781774459-bb2af2f05b55",
  "tamr-chocolates": "photo-1549007994-cb92caebd54b",
  "tamr-maamoul": "photo-1509440159596-0249088772ff",
  "tamr-truffles": "photo-1549007994-cb92caebd54b",
  "tamr-baklava": "photo-1519869325930-281384150729",

  // Supplements (Quwa)
  "quwa-whey": "photo-1593095948071-474c5cc2989d",
  "quwa-creatine": "photo-1579722821273-0f6c7d44362f",
  "quwa-preworkout": "photo-1517838277536-f5f99be501cd",
  "quwa-vitamins": "photo-1584308666744-24d5c474f2ae",
  "quwa-shaker": "photo-1517838277536-f5f99be501cd",

  // Board Games (Laab)
  "laab-catan": "photo-1610890716171-6b1bb98ffd09",
  "laab-monopoly": "photo-1610890716171-6b1bb98ffd09",
  "laab-carrom": "photo-1563245372-f21724e3856d",
  "laab-cards": "photo-1511193311914-0346f16efe90",
  "laab-chess": "photo-1529699211952-734e80c4d42b",

  // Eyewear (Basar)
  "basar-aviator": "photo-1511499767150-a48a237f0083",
  "basar-wayfarer": "photo-1572635196237-14b3f281503f",
  "basar-bluelight": "photo-1591076482161-42ce6da69f67",
  "basar-sports": "photo-1508296695146-257a814070b4",
  "basar-case": "photo-1583485088034-697b5bc54ccd",

  // Footwear (Khatwa)
  "khatwa-sandals": "photo-1549298916-b41d501d3772",
  "khatwa-running": "photo-1542291026-7eec264c27ff",
  "khatwa-loafers": "photo-1533867617858-e7b97e060509",
  "khatwa-slides": "photo-1603808033192-082d6919d3e1",
  "khatwa-cleaner": "photo-1585421514738-01798e348b17",

  // Hospitality (Diyafa)
  "diyafa-dallah": "photo-1579783900882-c0d3dad7b119",
  "diyafa-finjan": "photo-1514432324607-a09d9b4aefdd",
  "diyafa-istikan": "photo-1576092768241-dec231879fc3",
  "diyafa-tray": "photo-1513519245088-0e12902e5a38",
  "diyafa-caddy": "photo-1589396575653-c09c794ff6a6",

  // Mobile Accessories (Dar)
  "dar-magsafe-case": "photo-1586105251261-72a756497a11",
  "dar-powerbank": "photo-1609081219090-a6d81d3085bf",
  "dar-screen-protector": "photo-1563245372-f21724e3856d",
  "dar-car-charger": "photo-1585771724684-38269d6639fd",
  "dar-stand": "photo-1586105251261-72a756497a11",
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
  await mkdir(CATEGORIES_DIR, { recursive: true });
  await mkdir(PRODUCTS_DIR, { recursive: true });

  console.log("Checking and downloading category photos...");
  for (const [cat, photoId] of Object.entries(CATEGORY_PHOTOS)) {
    const dest = path.join(CATEGORIES_DIR, `${cat}.jpg`);
    try {
      await downloadImage(photoId, dest);
      console.log(`  ✓ category: ${cat}`);
    } catch (err) {
      console.error(`  ✗ category ${cat}:`, err.message);
    }
  }

  console.log("\nChecking and downloading product photos...");
  for (const [prodId, photoId] of Object.entries(PRODUCT_PHOTOS)) {
    const dest = path.join(PRODUCTS_DIR, `${prodId}.jpg`);
    try {
      await downloadImage(photoId, dest);
      console.log(`  ✓ product: ${prodId}`);
    } catch (err) {
      console.error(`  ✗ product ${prodId}:`, err.message);
    }
  }

  console.log("\nAll images processed successfully!");
}

main().catch(console.error);
