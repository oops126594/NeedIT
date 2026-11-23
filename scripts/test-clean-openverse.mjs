import fs from 'node:fs';

const TARGET_ITEMS = [
  { file: "lamsa-deodorant.jpg", query: "deodorant stick" },
  { file: "smart-home-door-sensor.jpg", query: "magnetic door sensor" },
  { file: "smart-home-smart-remote.jpg", query: "universal remote control" },
  { file: "audio-optical-cable.jpg", query: "optical audio cable" },
  { file: "sawt-ear-tips.jpg", query: "silicone ear tips earbuds" },
  { file: "khutwa-lotion.jpg", query: "baby lotion bottle" },
  { file: "coffee-filters.jpg", query: "coffee filter paper" },
  { file: "hooks.jpg", query: "wall hooks" },
  { file: "outdoors-tent-stakes.jpg", query: "tent stakes pegs" },
  { file: "perfume-tongs.jpg", query: "charcoal tongs" },
  { file: "rawda-pruner.jpg", query: "pruning shears" },
  { file: "udda-screwdriver.jpg", query: "screwdriver tool" },
  { file: "nathafa-surface.jpg", query: "surface cleaner spray" },
  { file: "khutwa-wipes.jpg", query: "baby wet wipes" },
  { file: "watches-cleaning-cloth.jpg", query: "microfiber cleaning cloth" },
  { file: "wipes.jpg", query: "cleaning wipes canister" },
  { file: "eyewear-anti-fog-spray.jpg", query: "lens cleaner spray" },
  { file: "khatwa-shoe-horns.jpg", query: "shoe horn" },
  { file: "hospitality-tissue-box-cover.jpg", query: "tissue box cover" },
  { file: "diyafa-carafes-hot.jpg", query: "vacuum carafe flask" },
  { file: "dar-cleaning-kit.jpg", query: "screen cleaner kit" },
  { file: "dar-screen-protector.jpg", query: "tempered glass screen protector" },
  { file: "tech-phone-stand.jpg", query: "phone stand holder" },
  { file: "home-storage-basket.jpg", query: "storage basket woven" },
  { file: "fann-palette.jpg", query: "wooden artist palette" },
  { file: "footwear-sneaker-crease.jpg", query: "sneaker shoe shield crease" },
  { file: "khatwa-cleaner.jpg", query: "shoe cleaner brush kit" },
  { file: "sawt-headphones.jpg", query: "studio monitor headphones" },
  { file: "gifts-photo-frame.jpg", query: "wooden photo frame" },
  { file: "party-napkins.jpg", query: "paper party napkins" },
  { file: "home-laundry-basket.jpg", query: "laundry hamper basket" },
  { file: "taib-burner.jpg", query: "incense burner ceramic" },
  { file: "wellness-bath-salts.jpg", query: "bath soaking salts jar" },
  { file: "khatwa-shoe-trees.jpg", query: "wooden shoe trees" },
  { file: "kitchen-mixing-bowl.jpg", query: "stainless mixing bowl" },
  { file: "kitchen-measuring-cups.jpg", query: "measuring cups set" },
  { file: "matbakh-tongs.jpg", query: "kitchen tongs silicone" },
  { file: "watches-watch-box.jpg", query: "watch box case organizer" },
  { file: "smart-home-cable-ties.jpg", query: "cable ties straps" },
  { file: "stationery-paper-clips.jpg", query: "paper clips colored" },
  { file: "school-calculator.jpg", query: "electronic desk calculator" },
  { file: "tech-webcam.jpg", query: "usb webcam camera" },
  { file: "rihla-bottles.jpg", query: "silicone travel bottles" },
  { file: "travel-packing-cubes.jpg", query: "travel packing cubes luggage" },
  { file: "travel-shoe-bag.jpg", query: "travel shoe pouch bag" },
  { file: "taib-amber-oil.jpg", query: "perfume oil bottle amber" },
  { file: "taib-oud-wood.jpg", query: "agarwood oud chips" },
  { file: "udda-tape-measure.jpg", query: "retractable tape measure" },
  { file: "sweets-date-paste.jpg", query: "dates paste pack" },
  { file: "sweets-chocolate-bites.jpg", query: "dark chocolate pralines truffles" },
  { file: "sweets-khalas-dates.jpg", query: "saudi khalas dates" }
];

const BANNED_TERMS = [
  'scan', 'sketch', 'catalogue', 'catalog', 'drawing', 'painting', 'illustration', 
  'engraving', 'vintage', 'antique', '189', '190', '191', '192', '193', '194', 'museum', 'archive', 'manuscript'
];

async function searchOpenverse(query) {
  try {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=8&license=cc0,pdm,by`;
    const res = await fetch(url, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
    if (!res.ok) return [];
    const data = await res.json();
    const results = (data.results || []).filter(item => {
      const title = (item.title || '').toLowerCase();
      const desc = (item.description || '').toLowerCase();
      for (const banned of BANNED_TERMS) {
        if (title.includes(banned) || desc.includes(banned)) return false;
      }
      return item.url && item.url.startsWith('http');
    });
    return results;
  } catch (err) {
    return [];
  }
}

async function run() {
  const matched = {};
  const unmatched = [];
  const usedUrls = new Set();

  for (const item of TARGET_ITEMS) {
    const candidates = await searchOpenverse(item.query);
    const valid = candidates.find(c => !usedUrls.has(c.url));
    if (valid) {
      usedUrls.add(valid.url);
      matched[item.file] = {
        query: item.query,
        url: valid.url,
        title: valid.title,
        provider: valid.provider
      };
      console.log(`[OK] ${item.file} -> ${valid.provider}: ${valid.title}`);
    } else {
      unmatched.push(item);
      console.log(`[MISS] ${item.file}`);
    }
  }

  console.log(`\nMatched: ${Object.keys(matched).length} / ${TARGET_ITEMS.length}`);
  fs.writeFileSync('scripts/openverse-results.json', JSON.stringify({ matched, unmatched }, null, 2));
}

run();
