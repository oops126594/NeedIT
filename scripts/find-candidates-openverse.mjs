import fs from 'node:fs';

const targets = [
  { file: "lamsa-deodorant.jpg", query: "deodorant bottle" },
  { file: "smart-home-door-sensor.jpg", query: "wireless door contact sensor" },
  { file: "smart-home-smart-remote.jpg", query: "infrared remote control puck" },
  { file: "audio-optical-cable.jpg", query: "toslink optical audio cable" },
  { file: "sawt-ear-tips.jpg", query: "silicone earbud tips" },
  { file: "khutwa-lotion.jpg", query: "baby lotion bottle" },
  { file: "coffee-filters.jpg", query: "paper coffee filters cone" },
  { file: "hooks.jpg", query: "adhesive wall hooks metal" },
  { file: "outdoors-tent-stakes.jpg", query: "camping tent pegs stakes" },
  { file: "perfume-tongs.jpg", query: "charcoal tongs metal" },
  { file: "rawda-pruner.jpg", query: "gardening bypass pruning shears" },
  { file: "udda-screwdriver.jpg", query: "screwdriver isolated tool" },
  { file: "nathafa-surface.jpg", query: "multi surface cleaner spray bottle" },
  { file: "khutwa-wipes.jpg", query: "baby wet wipes pack" },
  { file: "watches-cleaning-cloth.jpg", query: "microfiber polishing cloth" },
  { file: "wipes.jpg", query: "cleaning wet wipes canister" },
  { file: "eyewear-anti-fog-spray.jpg", query: "eyeglass lens cleaner spray" },
  { file: "khatwa-shoe-horns.jpg", query: "shoe horn metal wood" },
  { file: "hospitality-tissue-box-cover.jpg", query: "decorative tissue box cover" },
  { file: "diyafa-carafes-hot.jpg", query: "thermal beverage carafe flask" },
  { file: "dar-cleaning-kit.jpg", query: "screen cleaning spray brush kit" },
  { file: "dar-screen-protector.jpg", query: "tempered glass phone screen protector" },
  { file: "tech-phone-stand.jpg", query: "aluminum desktop phone stand" },
  { file: "home-storage-basket.jpg", query: "woven rope storage basket" },
  { file: "fann-palette.jpg", query: "artist wooden paint palette" },
  { file: "footwear-sneaker-crease.jpg", query: "sneaker shoe crease protector" },
  { file: "khatwa-cleaner.jpg", query: "sneaker shoe cleaner foam brush" },
  { file: "sawt-headphones.jpg", query: "over ear studio monitor headphones" },
  { file: "gifts-photo-frame.jpg", query: "wooden picture frame" },
  { file: "party-napkins.jpg", query: "cocktail paper dinner napkins" },
  { file: "home-laundry-basket.jpg", query: "laundry hamper basket fabric" },
  { file: "taib-burner.jpg", query: "ceramic incense burner mabkhara" },
  { file: "wellness-bath-salts.jpg", query: "bath soaking salts jar" },
  { file: "khatwa-shoe-trees.jpg", query: "cedar wooden shoe trees" },
  { file: "kitchen-mixing-bowl.jpg", query: "stainless steel mixing bowl" },
  { file: "kitchen-measuring-cups.jpg", query: "stainless measuring cups spoons" },
  { file: "matbakh-tongs.jpg", query: "silicone kitchen cooking tongs" },
  { file: "watches-watch-box.jpg", query: "leather watch display box organizer" },
  { file: "smart-home-cable-ties.jpg", query: "velcro cable ties wraps" },
  { file: "stationery-paper-clips.jpg", query: "metallic paper clips" },
  { file: "school-calculator.jpg", query: "scientific desk calculator" },
  { file: "tech-webcam.jpg", query: "desktop hd usb webcam" },
  { file: "rihla-bottles.jpg", query: "silicone travel toiletry bottles" },
  { file: "travel-packing-cubes.jpg", query: "travel luggage packing cubes" },
  { file: "travel-shoe-bag.jpg", query: "travel shoe pouch bag" },
  { file: "taib-amber-oil.jpg", query: "perfume attar oil bottle glass wand" },
  { file: "taib-oud-wood.jpg", query: "agarwood oud chips incense" },
  { file: "udda-tape-measure.jpg", query: "retractable steel tape measure" },
  { file: "sweets-date-paste.jpg", query: "date paste block filling" },
  { file: "sweets-chocolate-bites.jpg", query: "dark chocolate truffles pralines" },
  { file: "sweets-khalas-dates.jpg", query: "khalas golden dates box" }
];

async function searchCandidate(query) {
  // Try Openverse first
  try {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=3&license=cc0,pdm,by`;
    const res = await fetch(url, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
    if (res.ok) {
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        return { source: 'openverse', url: data.results[0].url, title: data.results[0].title };
      }
    }
  } catch {}

  // Fallback to Wikimedia Commons
  try {
    const cUrl = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query + ' filetype:bitmap')}&gsrlimit=3&prop=imageinfo&iiprop=url|mime`;
    const cRes = await fetch(cUrl, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
    if (cRes.ok) {
      const data = await cRes.json();
      if (data.query && data.query.pages) {
        const pages = Object.values(data.query.pages);
        for (const p of pages) {
          const info = p.imageinfo && p.imageinfo[0];
          if (info && (info.mime === 'image/jpeg' || info.mime === 'image/png')) {
            return { source: 'wikimedia', url: info.url, title: p.title };
          }
        }
      }
    }
  } catch {}

  return null;
}

async function run() {
  const resolved = [];
  const unresolved = [];

  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    const cand = await searchCandidate(t.query);
    if (cand) {
      resolved.push({ file: t.file, ...cand });
      console.log(`[${i+1}/${targets.length}] OK: ${t.file} -> ${cand.source} (${cand.title})`);
    } else {
      unresolved.push(t);
      console.log(`[${i+1}/${targets.length}] MISSED: ${t.file} (query: "${t.query}")`);
    }
  }

  console.log(`\nSummary: Resolved ${resolved.length}, Missed ${unresolved.length}`);
  fs.writeFileSync('scripts/openverse-resolved.json', JSON.stringify({ resolved, unresolved }, null, 2));
}

run();
