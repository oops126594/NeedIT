import fs from 'node:fs';

const targets = [
  'lamsa-deodorant.jpg', 'smart-home-door-sensor.jpg', 'smart-home-smart-remote.jpg', 'audio-optical-cable.jpg',
  'sawt-ear-tips.jpg', 'khutwa-lotion.jpg', 'coffee-filters.jpg', 'hooks.jpg',
  'outdoors-tent-stakes.jpg', 'perfume-tongs.jpg', 'rawda-pruner.jpg', 'udda-screwdriver.jpg',
  'nathafa-surface.jpg', 'khutwa-wipes.jpg', 'watches-cleaning-cloth.jpg', 'wipes.jpg',
  'eyewear-anti-fog-spray.jpg', 'khatwa-shoe-horns.jpg', 'hospitality-tissue-box-cover.jpg', 'diyafa-carafes-hot.jpg',
  'dar-cleaning-kit.jpg', 'dar-screen-protector.jpg', 'tech-phone-stand.jpg', 'home-storage-basket.jpg',
  'fann-palette.jpg', 'footwear-sneaker-crease.jpg', 'khatwa-cleaner.jpg', 'sawt-headphones.jpg',
  'gifts-photo-frame.jpg', 'party-napkins.jpg', 'home-laundry-basket.jpg', 'taib-burner.jpg',
  'wellness-bath-salts.jpg', 'khatwa-shoe-trees.jpg', 'kitchen-mixing-bowl.jpg', 'kitchen-measuring-cups.jpg',
  'matbakh-tongs.jpg', 'watches-watch-box.jpg', 'smart-home-cable-ties.jpg', 'stationery-paper-clips.jpg',
  'school-calculator.jpg', 'tech-webcam.jpg', 'rihla-bottles.jpg', 'travel-packing-cubes.jpg',
  'travel-shoe-bag.jpg', 'taib-amber-oil.jpg', 'taib-oud-wood.jpg', 'udda-tape-measure.jpg',
  'sweets-date-paste.jpg', 'sweets-chocolate-bites.jpg', 'sweets-khalas-dates.jpg'
];

const catContent = fs.readFileSync('src/lib/catalog.ts', 'utf8');
const results = [];

for (const file of targets) {
  const id = file.replace(/\.(jpg|png)$/, '');
  const lines = catContent.split('\n');
  const matchedLine = lines.find(l => l.includes(`"${id}"`) || l.includes(`'${id}'`));
  results.push({ file, id, line: matchedLine ? matchedLine.trim() : 'NOT_FOUND' });
}

console.log(JSON.stringify(results, null, 2));
