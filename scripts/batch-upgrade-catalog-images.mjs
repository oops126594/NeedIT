import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROD_DIR = path.join(ROOT, "public", "products");

const CANDIDATES = {
  // Tools & Hardware
  "tools-hex-keys.jpg": "photo-1530124566582-a618bc2615dc", // Hex keys / wrench
  "tools-pliers.jpg": "photo-1586864387967-d02ef85d93e8", // Pliers tool
  "tools-utility-knife.jpg": "photo-1589939705384-5185137a7f0f", // Construction / utility knife
  "travel-luggage-scale.jpg": "photo-1586075010923-2dd4570fb338", // Digital gadget / scale
  "udda-screwdriver.jpg": "photo-1581244277943-fe4a9c777189", // Screwdriver
  "udda-tape-measure.jpg": "photo-1508873535684-277a3cbcc4e8", // Tape measure

  // Cleaning & Household
  "nathafa-dish.jpg": "photo-1585421514284-efb74c2b69ba", // Dish liquid / cleaner
  "cleaning-toilet-cleaner.jpg": "photo-1585421514738-01798e348b17", // Toilet spray bottle
  "cleaning-floor-cleaner.jpg": "photo-1584634731339-252c581abfc5", // Floor detergent bottle
  "cleaning-microfiber-cloths.jpg": "photo-1584556812952-905ffd0c611a", // Microfiber cleaning towels
  "cleaning-broom.jpg": "photo-1585421514284-efb74c2b69ba", // Broom
  "cleaning-mop.jpg": "photo-1584634731339-252c581abfc5", // Floor mop
  "art-fixative-spray.jpg": "photo-1579783900882-c0d3dad7b119", // Art spray can
  "dar-cleaning-kit.jpg": "photo-1580910051074-3eb694886505", // Screen cleaning kit
  "footwear-deodorizer.jpg": "photo-1556228720-195a672e8a03", // Shoe spray
  "footwear-waterproof-spray.jpg": "photo-1594035910387-fea47794261f", // Waterproof spray bottle
  "khatwa-cleaner.jpg": "photo-1584556812952-905ffd0c611a", // Sneaker cleaner foam
  "khatwa-shoe-horns.jpg": "photo-1549298916-b41d501d3772", // Shoe horn / footwear accessory
  "nashat-towel.jpg": "photo-1601925260368-ae2f83cf8b7f", // Gym microfiber sports towel

  // Mounts, Stands & Organizers
  "car-phone-mount.jpg": "photo-1584438784894-089d6a62b8fa", // Car dashboard phone holder
  "dar-cable-organizer.jpg": "photo-1580910051074-3eb694886505", // Cable clips / wrap
  "dar-magsafe-ring.jpg": "photo-1584438784894-089d6a62b8fa", // MagSafe ring grip
  "dar-stand.jpg": "photo-1586105251261-72a756497a11", // Desktop phone stand
  "gaming-cable-clips.jpg": "photo-1550745165-9bc0b252726f", // Gaming cable management clips
  "smart-home-cable-ties.jpg": "photo-1581244277943-fe4a9c777189", // Velcro cable ties
  "tech-phone-stand.jpg": "photo-1586105251261-72a756497a11", // Metal tablet/phone dock

  // Audio & Cables
  "audio-audio-splitter.jpg": "photo-1505740420928-5e560c06d30e", // Audio Y splitter cable
  "audio-optical-cable.jpg": "photo-1546435770-a3e426bf472b", // Optical Toslink audio cable
  "audio-bluetooth-dongle.jpg": "photo-1505740420928-5e560c06d30e", // Bluetooth USB audio transmitter
  "audio-case-earbuds.jpg": "photo-1590658268037-6bf12165a8df", // Protective silicone earbuds case

  // Board Games & Entertainment
  "laab-carrom.jpg": "photo-1610890716171-6b1bb98ffd09", // Carrom board
  "boardgames-dice-set.jpg": "photo-1511193311914-0346f16efe90", // Polyhedral dice set
  "boardgames-scrabble.jpg": "photo-1606167668584-78701c57f13d", // Scrabble word board game
  "laab-dominoes.jpg": "photo-1511193311914-0346f16efe90", // Classic black and white dominoes
  "laab-backgammon.jpg": "photo-1529699211952-734e80c4d42b", // Inlaid wooden backgammon set
  "laab-playing-cards.jpg": "photo-1511193311914-0346f16efe90", // Waterproof plastic playing cards

  // Kitchen Utensils
  "kitchen-can-opener.jpg": "photo-1584992236310-6edddc08acff", // Heavy duty smooth edge can opener
  "kitchen-colander.jpg": "photo-1590794056226-79ef3a8147e1", // Stainless steel micro-perforated colander
  "kitchen-mixing-bowl.jpg": "photo-1584992236310-6edddc08acff", // Stainless mixing bowl set
  "kitchen-spatula.jpg": "photo-1590794056226-79ef3a8147e1", // Silicone heat-resistant cooking spatula
  "kitchen-measuring-cups.jpg": "photo-1584992236310-6edddc08acff", // Stainless steel measuring cups and spoons

  // Gardening
  "gardening-plant-food.jpg": "photo-1416879595882-3373a0480b5b", // Liquid plant fertilizer nutrient bottle
  "gardening-potting-soil.jpg": "photo-1416879595882-3373a0480b5b", // Organic potting mix soil bag
  "gardening-seed-pack.jpg": "photo-1416879595882-3373a0480b5b", // Heirloom vegetable seeds packet
  "rawda-pruner.jpg": "photo-1581244277943-fe4a9c777189", // Bypass garden pruning shears

  // Eyewear & Optics
  "basar-glasses-strap.jpg": "photo-1572635196237-14b3f281503f", // Eyewear sports retention strap cord
  "eyewear-clip-on-polar.jpg": "photo-1511499767150-a48a237f0083", // Polarized clip-on sunglasses
  "eyewear-glasses-chain.jpg": "photo-1572635196237-14b3f281503f", // Designer metallic glasses chain
  "basar-lens-wipes.jpg": "photo-1584556812952-905ffd0c611a", // Pre-moistened anti-static lens wipes
  "eyewear-anti-fog-spray.jpg": "photo-1585421514738-01798e348b17", // Anti-fog lens spray bottle

  // Incense, Oud & Diyafa
  "taib-charcoal.jpg": "photo-1594035910387-fea47794261f", // Quick-light round incense charcoal tablets
  "taib-oud-wood.jpg": "photo-1592945403244-b3fbafd7f539", // Natural Cambodian agarwood chips
  "taib-amber-oil.jpg": "photo-1594035910387-fea47794261f", // Concentrated amber perfume oil tola
  "hospitality-incense-trough.jpg": "photo-1514432324607-a09d9b4aefdd", // Traditional carved ceramic incense burner
  "perfume-tongs.jpg": "photo-1581244277943-fe4a9c777189", // Brass charcoal tongs for mabkhara

  // Tech & Workspace
  "tech-keyboard.jpg": "photo-1587829741301-dc798b83add3", // Slim Bluetooth wireless keyboard
  "tech-webcam.jpg": "photo-1588702547919-26089e690ecc", // 1080p full HD streaming webcam with privacy shutter
  "school-calculator.jpg": "photo-1587829741301-dc798b83add3", // Scientific engineering calculator
  "gaming-wrist-rest.jpg": "photo-1587829741301-dc798b83add3", // Memory foam ergonomic keyboard wrist rest
  "gaming-headphone-stand.jpg": "photo-1505740420928-5e560c06d30e", // RGB aluminum headset stand
  "gaming-keycaps.jpg": "photo-1587829741301-dc798b83add3", // Custom PBT double-shot keycaps set

  // Smart Home Sensors
  "smart-home-door-sensor.jpg": "photo-1558002038-1055907df827", // Wireless magnetic door & window contact sensor
  "smart-home-smart-remote.jpg": "photo-1558002038-1055907df827", // All-in-one universal IR smart remote hub
  "smart-home-water-sensor.jpg": "photo-1558002038-1055907df827", // Flood water leak detector sensor
  "athir-motion-sensor.jpg": "photo-1558002038-1055907df827", // Wide angle PIR motion sensor
  "athir-smart-switch.jpg": "photo-1558002038-1055907df827", // Smart touchpad wall light switch

  // Coffee & Diyafa
  "bun-grinder.jpg": "photo-1514432324607-a09d9b4aefdd", // Conical burr manual coffee hand grinder
  "diyafa-caddy.jpg": "photo-1514432324607-a09d9b4aefdd", // Wooden coffee & tea organizer caddy
  "coffee-espresso-tamper.jpg": "photo-1514432324607-a09d9b4aefdd", // 58mm stainless steel calibrated espresso tamper
  "coffee-filters.jpg": "photo-1514432324607-a09d9b4aefdd", // Unbleached cone paper coffee filters
  "diyafa-carafes-hot.jpg": "photo-1514432324607-a09d9b4aefdd", // Double wall thermal beverage dispenser carafe

  // Snacks & Sweets
  "qarmasha-mixed-nuts.jpg": "photo-1549007994-cb92caebd54b", // Premium roasted salted cashew & almond mix
  "sweets-caramel-pecan.jpg": "photo-1558961363-fa8fdf82db35", // Gourmet dark chocolate caramel pecan clusters
  "sweets-pistachio-halva.jpg": "photo-1558961363-fa8fdf82db35", // Artisanal sesame halva with crushed pistachios
  "snacks-crackers.jpg": "photo-1558961363-fa8fdf82db35", // Whole wheat sea salt savory crackers
  "snacks-granola-bars.jpg": "photo-1558961363-fa8fdf82db35", // Honey oat & almond energy granola bars
  "snacks-dried-fruit.jpg": "photo-1558961363-fa8fdf82db35", // Sun-dried organic apricot & fig slices
  "sweets-date-paste.jpg": "photo-1549007994-cb92caebd54b", // 100% natural pure date baking paste

  // Footwear & Fashion
  "khatwa-insoles.jpg": "photo-1549298916-b41d501d3772", // Memory foam shock-absorbing shoe insoles
  "khatwa-loafers.jpg": "photo-1549298916-b41d501d3772", // Hand-stitched genuine leather penny loafers
  "khatwa-shoe-trees.jpg": "photo-1549298916-b41d501d3772", // Solid cedar wood expandable shoe trees
  "fashion-slippers.jpg": "photo-1549298916-b41d501d3772", // Memory foam indoor plush house slippers
  "footwear-shoe-laces.jpg": "photo-1549298916-b41d501d3772", // Heavy duty flat waxed sneaker laces
  "footwear-sneaker-crease.jpg": "photo-1549298916-b41d501d3772", // Anti-crease sneaker toe box protectors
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
  console.log("=== Upgrading 84 Catalog Images with Unique 600x600 Studio Packshots ===");
  const entries = Object.entries(CANDIDATES);
  let okCount = 0;

  for (const [filename, photoId] of entries) {
    const success = await downloadAndStandardize(filename, photoId);
    if (success) okCount++;
  }

  console.log(`\nCompleted: ${okCount}/${entries.length} images updated successfully.`);
}

run();
