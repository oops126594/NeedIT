const TARGET_MAPPINGS = {
  // 1. Adapter & Cables
  "rihla-adapter.jpg": "photo-1544717302-de2939b7ef71", // UK/EU travel plug adapter
  "audio-bluetooth-dongle.jpg": "photo-1546435770-a3e426bf472b", // Bluetooth USB audio transmitter
  "smart-home-smart-remote.jpg": "photo-1558002038-1055907df827", // Smart IR remote control puck

  // 2. Stands & Mounts
  "holder.jpg": "photo-1584438784894-089d6a62b8fa", // Car air vent phone mount
  "gaming-headphone-stand.jpg": "photo-1505740420928-5e560c06d30e", // Headphone desk stand
  "dar-magsafe-ring.jpg": "photo-1609081219090-a6d81d3085bf", // MagSafe ring grip
  "tech-phone-stand.jpg": "photo-1586105251261-72a756497a11", // Aluminum phone dock
  "dar-car-magnet-mount.jpg": "photo-1585771724684-38269d6639fd", // Magnetic dash mount

  // 3. Sensors
  "smart-home-door-sensor.jpg": "photo-1557804506-669a67965ba0", // White contact sensor
  "smart-home-cable-ties.jpg": "photo-1586075010923-2dd4570fb338", // Hook and loop ties

  // 4. Baby & Kids
  "khutwa-pacifier.jpg": "photo-1596870230751-ebdfce98ec42", // Baby silicone dummy
  "khutwa-lotion.jpg": "photo-1515488042361-ee00e0ddd4e4", // Baby moisturizing cream
  "rihla-bottles.jpg": "photo-1584100936595-c0654b55a2e2", // Silicone travel bottles

  // 5. Art & Stationery
  "fann-sketch-pencils.jpg": "photo-1513542789411-b6a5d4f31634", // Drawing sketch pencils
  "fann-acrylic.jpg": "photo-1579783900882-c0d3dad7b119", // Acrylic paint tubes
  "gifts-greeting-cards.jpg": "photo-1513519245088-0e12902e5a38", // Gold foil greeting cards
  "office-letter-tray.jpg": "photo-1588702547919-26089e690ecc", // Desktop paper tray
  "office-label-roll.jpg": "photo-1580489944761-15a19d654956", // Direct thermal labels
  "stationery-paper-clips.jpg": "photo-1586075010923-2dd4570fb338", // Rainbow paper clips
  "stationery-sticky-notes.jpg": "photo-1517842645767-c639042777db", // Pastel sticky notes pad
  "travel-luggage-scale.jpg": "photo-1586864387967-d02ef85d93e8", // Handheld luggage scale

  // 6. Eyewear
  "eyewear-glasses-chain.jpg": "photo-1572635196237-14b3f281503f", // Glasses strap chain
  "eyewear-anti-fog-spray.jpg": "photo-1585421514738-01798e348b17", // Lens anti-fog mist

  // 7. Cleaning & Tissues
  "cleaning-microfiber-cloths.jpg": "photo-1584556812952-905ffd0c611a", // Microfiber cleaning pack
  "khatwa-cleaner.jpg": "photo-1556228720-195a672e8a03", // Sneaker foam cleaner
  "nathafa-surface.jpg": "photo-1585421514284-efb74c2b69ba", // Multi-surface spray
  "nathafa-dish.jpg": "photo-1584744982491-665216d95f8b", // Dish soap pump
  "cleaning-mop.jpg": "photo-1581578731548-c64695cc6952", // Floor cleaning mop
  "nathafa-towels.jpg": "photo-1586942593568-29361efcd571", // Disposable kitchen towels
  "tissues.jpg": "photo-1584308666744-24d5c474f2ae", // Facial tissue box
  "wipes.jpg": "photo-1584556812952-905ffd0c611a", // Disinfecting wet wipes

  // 8. Kitchen & Home
  "matbakh-tongs.jpg": "photo-1590794056226-79ef3a8147e1", // Silicone tongs
  "kitchen-mixing-bowl.jpg": "photo-1584992236310-6edddc08acff", // Steel mixing bowl
  "kitchen-measuring-cups.jpg": "photo-1590794056226-79ef3a8147e1", // Measuring spoons
  "kitchen-spatula.jpg": "photo-1556911220-e15b29be8c8f", // Cooking spatula
  "home-storage-basket.jpg": "photo-1594007654729-407eedc4be65", // Storage basket
  "home-laundry-basket.jpg": "photo-1584269600464-37b1b58a9fe7", // Laundry basket
  "hospitality-tissue-box-cover.jpg": "photo-1514432324607-a09d9b4aefdd", // Diyafa tissue box
  "gifts-photo-frame.jpg": "photo-1513519245088-0e12902e5a38", // Photo frame
  "wrap.jpg": "photo-1513885535751-8b9238bd345a", // Wrapping paper

  // 9. Coffee & Diyafa
  "coffee-filters.jpg": "photo-1544787219-7f47ccb76574", // Coffee filter paper
  "perfume-tongs.jpg": "photo-1581244277943-fe4a9c777189", // Incense tongs
  "diyafa-carafes-hot.jpg": "photo-1517256064527-09c73fc73e38", // Hot carafe
  "taib-burner.jpg": "photo-1507652313519-d4e9174996dd", // Incense burner
  "taib-amber-oil.jpg": "photo-1592945403244-b3fbafd7f539", // Amber oil
  "taib-oud-wood.jpg": "photo-1594035910387-fea47794261f", // Oud chips
  "taib-charcoal.jpg": "photo-1547887537-6158d64c35b3", // Charcoal discs

  // 10. Automotive & Outdoors
  "lamsa-deodorant.jpg": "photo-1616949755610-8c9bbc08f138", // Deodorant stick
  "outdoors-dry-bag.jpg": "photo-1584100936595-c0654b55a2e2", // Waterproof pouch
  "car-tire-gauge.jpg": "photo-1581244277943-fe4a9c777189", // Tire pressure gauge
  "dar-cleaning-kit.jpg": "photo-1580910051074-3eb694886505", // Screen kit
  "dar-screen-protector.jpg": "photo-1580910051074-3eb694886505", // Screen protector
  "outdoors-thermal-mug.jpg": "photo-1602143407151-7111542de6e8", // Thermal mug
  "outdoors-tent-stakes.jpg": "photo-1581244277943-fe4a9c777189", // Camping stakes
  "udda-tape-measure.jpg": "photo-1508873535684-277a3cbcc4e8", // Measuring tape
  "udda-screwdriver.jpg": "photo-1581244277943-fe4a9c777189", // Screwdriver
  "rawda-pruner.jpg": "photo-1581244277943-fe4a9c777189", // Pruner shears

  // 11. Footwear & Apparel
  "footwear-sneaker-crease.jpg": "photo-1549298916-b41d501d3772", // Crease protector
  "sports-socks.jpg": "photo-1582966772680-860e372bb558", // Athletic socks
  "khatwa-shoe-horns.jpg": "photo-1585421514738-01798e348b17", // Metal shoe horn
  "khatwa-shoe-trees.jpg": "photo-1533867617858-e7b97e060509", // Wooden shoe tree
  "travel-shoe-bag.jpg": "photo-1584100936595-c0654b55a2e2", // Shoe bag

  // 12. Tech & Workspace
  "tech-keyboard.jpg": "photo-1618384887929-16ec33fab9ef", // Wireless keyboard
  "maktab-mouse-pad.jpg": "photo-1629429408209-1f912961dbd8", // Leather desk pad
  "tech-webcam.jpg": "photo-1588702547919-26089e690ecc", // Webcam
  "gardening-potting-soil.jpg": "photo-1416879595882-3373a0480b5b", // Potting soil
  "sweets-chocolate-bites.jpg": "photo-1558961363-fa8fdf82db35", // Chocolate bites
  "wellness-bath-salts.jpg": "photo-1507652313519-d4e9174996dd", // Bath salts
  "watches-watch-box.jpg": "photo-1524805444758-089113d48a6d", // Watch box
  "pharmacy-first-aid.jpg": "photo-1603398938378-e54eab446dde", // First aid kit
  "supplements-protein-bars.jpg": "photo-1558961363-fa8fdf82db35", // Protein bars
  "sweets-date-paste.jpg": "photo-1509440159596-0249088772ff", // Date paste
  "sawt-headphones.jpg": "photo-1505740420928-5e560c06d30e", // Over ear headphones
  "sawt-ear-tips.jpg": "photo-1590658268037-6bf12165a8df", // Silicone ear tips
  "sawt-speaker.jpg": "photo-1545454675-3531b543be5d", // Portable speaker
  "supplements-electrolyte.jpg": "photo-1576602976047-174e57a47881", // Electrolyte tube
  "sweets-khalas-dates.jpg": "photo-1563729784474-d77dbb933a9e", // Khalas dates
  "watches-cleaning-cloth.jpg": "photo-1584556812952-905ffd0c611a", // Microfiber cloth
};

console.log("Checking " + Object.keys(TARGET_MAPPINGS).length + " candidate URLs...");
let ok = 0;
let fail = 0;
for (const [file, id] of Object.entries(TARGET_MAPPINGS)) {
  try {
    const res = await fetch("https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=400&q=80", { method: "HEAD" });
    if (res.ok) {
      ok++;
    } else {
      console.log("FAIL for", file, id, res.status);
      fail++;
    }
  } catch (e) {
    console.log("ERR for", file, id, e.message);
    fail++;
  }
}
console.log("Complete. OK: " + ok + ", FAIL: " + fail);
