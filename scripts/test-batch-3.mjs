const candidates = {
  // Snacks & Sweets
  "snacks-crackers.jpg": "photo-1590080875515-8a3a8dc5735e", // Crackers
  "snacks-dried-fruit.jpg": "photo-1596040033229-a9821ebd058d", // Dried fruit
  "snacks-granola-bars.jpg": "photo-1622484212850-cab596d66e0d", // Granola bar
  "sweets-ajwa-dates.jpg": "photo-1596040033282-5d46c823023e", // Ajwa dates
  "sweets-caramel-pecan.jpg": "photo-1541781774459-bb2af2f05b55", // Caramel chocolate
  "sweets-pistachio-halva.jpg": "photo-1579372786545-d24232daf58c", // Pistachio sweet

  // Dates & Nuts
  "qarmasha-mixed-nuts.jpg": "photo-1536591375315-1b8368903277", // Mixed nuts
  "sweets-date-paste.jpg": "photo-1509440159596-0249088772ff", // Date paste
  "sweets-khalas-dates.jpg": "photo-1563729784474-d77dbb933a9e", // Golden dates

  // Smart Home & Sensors
  "athir-motion-sensor.jpg": "photo-1557804506-669a67965ba0", // Motion sensor
  "athir-smart-switch.jpg": "photo-1517055729445-fa7d27394b48", // Wall switch
  "smart-home-door-sensor.jpg": "photo-1558002038-1055907df827", // Door sensor
  "smart-home-smart-remote.jpg": "photo-1546435770-a3e426bf472b", // Smart remote
  "smart-home-water-sensor.jpg": "photo-1563770660941-20978e870e26", // Water sensor

  // Coffee & Diyafa
  "coffee-filters.jpg": "photo-1544787219-7f47ccb76574", // Paper filters
  "diyafa-caddy.jpg": "photo-1594007654729-407eedc4be65", // Wooden caddy
  "diyafa-carafes-hot.jpg": "photo-1517256064527-09c73fc73e38", // Thermal carafe
  "hospitality-incense-trough.jpg": "photo-1507652313519-d4e9174996dd", // Ceramic incense trough

  // Footwear & Accessories
  "footwear-shoe-laces.jpg": "photo-1586350977771-b3b0abd50c82", // Shoe laces
  "footwear-sneaker-crease.jpg": "photo-1549298916-b41d501d3772", // Crease guard
  "khatwa-shoe-horns.jpg": "photo-1581244277943-fe4a9c777189", // Shoe horn
  "khatwa-shoe-trees.jpg": "photo-1533867617858-e7b97e060509", // Shoe trees

  // Perfume & Incense
  "footwear-waterproof-spray.jpg": "photo-1556228720-195a672e8a03", // Waterproof spray
  "perfume-pocket-oud.jpg": "photo-1594035910387-fea47794261f", // Pocket oud
  "taib-amber-oil.jpg": "photo-1592945403244-b3fbafd7f539", // Amber oil
  "taib-charcoal.jpg": "photo-1594035910387-fea47794261f", // Charcoal

  // Tools & Hardware
  "perfume-tongs.jpg": "photo-1514432324607-a09d9b4aefdd", // Brass tongs
  "rawda-pruner.jpg": "photo-1581244277943-fe4a9c777189", // Pruner
  "sahra-paracord.jpg": "photo-1508873535684-277a3cbcc4e8", // Paracord
  "smart-home-cable-ties.jpg": "photo-1586075010923-2dd4570fb338", // Cable ties
  "udda-screwdriver.jpg": "photo-1581244277943-fe4a9c777189", // Screwdriver

  // Workspace & Tech
  "gaming-keycaps.jpg": "photo-1587829741301-dc798b83add3", // Keycaps
  "gaming-wrist-rest.jpg": "photo-1527864550417-7fd91fc51a46", // Wrist rest
  "school-calculator.jpg": "photo-1588702547919-26089e690ecc", // Calculator
  "tech-keyboard.jpg": "photo-1587829741301-dc798b83add3", // Keyboard

  // Tissues & Wipes
  "khutwa-wipes.jpg": "photo-1584556812952-905ffd0c611a", // Baby wipes
  "nathafa-towels.jpg": "photo-1585421514738-01798e348b17", // Paper towels
  "tissues.jpg": "photo-1584556812952-905ffd0c611a", // Tissues
  "wipes.jpg": "photo-1584556812952-905ffd0c611a", // Wet wipes

  // Kitchen Tools
  "kitchen-can-opener.jpg": "photo-1584992236310-6edddc08acff", // Can opener
  "kitchen-measuring-cups.jpg": "photo-1590794056226-79ef3a8147e1", // Measuring cups
  "kitchen-mixing-bowl.jpg": "photo-1584992236310-6edddc08acff", // Mixing bowl

  // Home Decor & Hospitality
  "home-door-mat.jpg": "photo-1584269600464-37b1b58a9fe7", // Door mat
  "hospitality-tissue-box-cover.jpg": "photo-1514432324607-a09d9b4aefdd", // Tissue box cover
  "party-napkins.jpg": "photo-1513519245088-0e12902e5a38", // Napkins

  // Baskets & Hooks
  "home-laundry-basket.jpg": "photo-1584269600464-37b1b58a9fe7", // Laundry basket
  "home-storage-basket.jpg": "photo-1594007654729-407eedc4be65", // Storage basket
  "hooks.jpg": "photo-1581244277943-fe4a9c777189", // Hooks

  // Office & Stationery
  "office-copy-paper.jpg": "photo-1586075010923-2dd4570fb338", // Copy paper
  "office-label-roll.jpg": "photo-1586075010923-2dd4570fb338", // Label roll
  "stationery-sticky-notes.jpg": "photo-1586075010923-2dd4570fb338", // Sticky notes
};

console.log("Checking candidate URLs...");
let valid = 0;
let errors = 0;
for (const [file, id] of Object.entries(candidates)) {
  try {
    const res = await fetch("https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=400&q=80", { method: "HEAD" });
    if (res.ok) {
      valid++;
    } else {
      console.log("404 for", file, id);
      errors++;
    }
  } catch (e) {
    console.log("ERR for", file, id, e.message);
    errors++;
  }
}
console.log("Complete. Valid:", valid, "Errors:", errors);
