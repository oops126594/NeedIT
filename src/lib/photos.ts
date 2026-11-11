import type { CategoryId } from "@/lib/types";

/** Photographs in /public/products and /public/categories. Unsplash & Wikimedia Commons, CC0 / Commercial Free. */
const PRODUCT_IMAGE: Record<string, string> = {
  // Flagship tech
  "watar-usbc": "/products/usb-c-cable.jpg",
  "noor-usbc": "/products/usb-c-cable.jpg",
  "nakheel-usbc": "/products/usb-c-cable.jpg",
  "watar-charger": "/products/wall-charger.jpg",
  "noor-charger": "/products/wall-charger.jpg",
  "watar-adapter": "/products/adapter.jpg",
  "watar-headphones": "/products/earphones.jpg",
  "noor-mouse": "/products/mouse.jpg",
  "noor-car-charger": "/products/car-charger.jpg",
  "nakheel-notebook": "/products/notebook.jpg",
  "nakheel-batteries": "/products/batteries.jpg",

  // Stationery & School
  "qalam-notebook": "/products/notebook.jpg",
  "qalam-pens": "/products/pens.jpg",
  "qalam-board": "/products/board.jpg",
  "qalam-markers": "/products/markers.jpg",
  "qalam-tape": "/products/tape.jpg",
  "qalam-scissors": "/products/scissors.jpg",
  "qalam-folder": "/products/folder.jpg",

  // Home
  "bayt-organizer": "/products/drawer.jpg",
  "bayt-hooks": "/products/hooks.jpg",
  "bayt-tissues": "/products/tissues.jpg",

  // Party & Gifts
  "farah-balloons": "/products/balloons.jpg",
  "farah-plates": "/products/plates.jpg",
  "farah-bag": "/products/gift-bag.jpg",
  "farah-wrap": "/products/wrap.jpg",

  // Car
  "sayyara-holder": "/products/holder.jpg",
  "sayyara-wipes": "/products/wipes.jpg",

  // Pets
  "rafiq-food": "/products/dog-food.jpg",
  "rafiq-leash": "/products/leash.jpg",

  // Gaming (Pixel Arena)
  "pixel-keyboard": "/products/pixel-keyboard.jpg",
  "pixel-mech-keyboard": "/products/pixel-mech-keyboard.jpg",
  "pixel-mouse": "/products/pixel-mouse.jpg",
  "pixel-headset": "/products/pixel-headset.jpg",
  "pixel-mat": "/products/pixel-mat.jpg",
  "pixel-mousepad": "/products/pixel-mousepad.jpg",
  "pixel-controller": "/products/pixel-controller.jpg",
  "pixel-lightbar": "/products/pixel-lightbar.jpg",

  // Specialty Coffee (Bun Roastery)
  "bun-ethiopian": "/products/bun-ethiopian.jpg",
  "bun-colombian": "/products/bun-colombian.jpg",
  "bun-v60": "/products/bun-v60.jpg",
  "bun-grinder": "/products/bun-grinder.jpg",
  "bun-kettle": "/products/bun-kettle.jpg",
  "bun-scale": "/products/bun-scale.jpg",

  // Wellness & Self Care (Rayhan Wellness)
  "rayhan-diffuser": "/products/rayhan-diffuser.jpg",
  "rayhan-oils": "/products/rayhan-oils.jpg",
  "rayhan-massage": "/products/rayhan-massage.jpg",
  "rayhan-matcha": "/products/rayhan-matcha.jpg",
  "rayhan-sleep-mask": "/products/rayhan-sleep-mask.jpg",

  // Outdoors & Camping (Sahra Outdoors)
  "sahra-chair": "/products/sahra-chair.jpg",
  "sahra-stove": "/products/sahra-stove.jpg",
  "sahra-cooler": "/products/sahra-cooler.jpg",
  "sahra-lantern": "/products/sahra-lantern.jpg",
  "sahra-dallah": "/products/sahra-dallah.jpg",

  // Smart Home (Athir Smart Living)
  "athir-plug": "/products/athir-plug.jpg",
  "athir-bulb": "/products/athir-bulb.jpg",
  "athir-tag": "/products/athir-tag.jpg",
  "athir-stand": "/products/athir-stand.jpg",
  "athir-sensor": "/products/athir-sensor.jpg",

  // Art & Creativity (Fann Studio)
  "fann-acrylic": "/products/fann-acrylic.jpg",
  "fann-canvas": "/products/fann-canvas.jpg",
  "fann-brushes": "/products/fann-brushes.jpg",
  "fann-calligraphy": "/products/fann-calligraphy.jpg",
  "fann-clay": "/products/fann-clay.jpg",

  // Groceries (Salla Market)
  "salla-milk": "/products/salla-milk.jpg",
  "salla-bread": "/products/salla-bread.jpg",
  "salla-eggs": "/products/salla-eggs.jpg",
  "salla-water": "/products/salla-water.jpg",
  "salla-rice": "/products/salla-rice.jpg",
  "salla-bananas": "/products/salla-bananas.jpg",

  // Pharmacy (Shifa Pharmacy)
  "shifa-bandages": "/products/shifa-bandages.jpg",
  "shifa-sanitizer": "/products/shifa-sanitizer.jpg",
  "shifa-masks": "/products/shifa-masks.jpg",
  "shifa-thermometer": "/products/shifa-thermometer.jpg",
  "shifa-gauze": "/products/shifa-gauze.jpg",
  "shifa-oral-care": "/products/shifa-oral-care.jpg",

  // Beauty & Skincare (Lamsa Beauty)
  "lamsa-shampoo": "/products/lamsa-shampoo.jpg",
  "lamsa-soap": "/products/lamsa-soap.jpg",
  "lamsa-toothpaste": "/products/lamsa-toothpaste.jpg",
  "lamsa-deodorant": "/products/lamsa-deodorant.jpg",
  "lamsa-moisturizer": "/products/lamsa-moisturizer.jpg",
  "lamsa-sunscreen": "/products/lamsa-sunscreen.jpg",

  // Cleaning & Home Care (Nathafa)
  "nathafa-dish": "/products/nathafa-dish.jpg",
  "nathafa-laundry": "/products/nathafa-laundry.jpg",
  "nathafa-bags": "/products/nathafa-bags.jpg",
  "nathafa-sponges": "/products/nathafa-sponges.jpg",
  "nathafa-surface": "/products/nathafa-surface.jpg",
  "nathafa-towels": "/products/nathafa-towels.jpg",

  // Baby (Khutwa Baby)
  "khutwa-diapers": "/products/khutwa-diapers.jpg",
  "khutwa-wipes": "/products/khutwa-wipes.jpg",
  "khutwa-bottle": "/products/khutwa-bottle.jpg",
  "khutwa-pacifier": "/products/khutwa-pacifier.jpg",
  "khutwa-shampoo": "/products/khutwa-shampoo.jpg",
  "khutwa-lotion": "/products/khutwa-lotion.jpg",

  // Sports & Fitness (Nashat Sports)
  "nashat-mat": "/products/nashat-mat.jpg",
  "nashat-bands": "/products/nashat-bands.jpg",
  "nashat-football": "/products/nashat-football.jpg",
  "nashat-bottle": "/products/nashat-bottle.jpg",
  "nashat-rope": "/products/nashat-rope.jpg",
  "nashat-towel": "/products/nashat-towel.jpg",

  // Kitchen Essentials (Matbakh Al Bayt)
  "matbakh-boxes": "/products/matbakh-boxes.jpg",
  "matbakh-mugs": "/products/matbakh-mugs.jpg",
  "matbakh-peeler": "/products/matbakh-peeler.jpg",
  "matbakh-board": "/products/matbakh-board.jpg",
  "matbakh-foil": "/products/matbakh-foil.jpg",
  "matbakh-tongs": "/products/matbakh-tongs.jpg",

  // Travel (Rihla Travel)
  "rihla-pillow": "/products/rihla-pillow.jpg",
  "rihla-backpack": "/products/rihla-backpack.jpg",
  "rihla-lock": "/products/rihla-lock.jpg",
  "rihla-adapter": "/products/rihla-adapter.jpg",
  "rihla-bottles": "/products/rihla-bottles.jpg",
  "rihla-mask": "/products/rihla-mask.jpg",
  "rihla-passport": "/products/travel-document-wallet.jpg",

  // Perfume & Oud (Taib Al Oud)
  "taib-royal-oud": "/products/taib-royal-oud.jpg",
  "taib-musk": "/products/taib-musk.jpg",
  "taib-bakhoor": "/products/taib-bakhoor.jpg",
  "taib-burner": "/products/taib-burner.jpg",
  "taib-spray": "/products/taib-spray.jpg",

  // Watches (Miqyas Horology)
  "miqyas-chronograph": "/products/miqyas-chronograph.jpg",
  "miqyas-leather": "/products/miqyas-leather.jpg",
  "miqyas-diver": "/products/miqyas-diver.jpg",
  "miqyas-smartband": "/products/miqyas-smartband.jpg",
  "miqyas-winder": "/products/miqyas-winder.jpg",

  // Audio (Sawt Acoustics)
  "sawt-speaker": "/products/sawt-speaker.jpg",
  "sawt-soundbar": "/products/sawt-soundbar.jpg",
  "sawt-anc-earbuds": "/products/sawt-anc-earbuds.jpg",
  "sawt-mic": "/products/sawt-mic.jpg",
  "sawt-headphones": "/products/sawt-headphones.jpg",

  // Sweets & Dates (Tamr & Hala)
  "tamr-sukari": "/products/tamr-sukari.jpg",
  "tamr-chocolates": "/products/tamr-chocolates.jpg",
  "tamr-maamoul": "/products/tamr-maamoul.jpg",
  "tamr-truffles": "/products/tamr-truffles.jpg",
  "tamr-baklava": "/products/tamr-baklava.jpg",

  // Supplements (Quwa Nutrition)
  "quwa-whey": "/products/quwa-whey.jpg",
  "quwa-creatine": "/products/quwa-creatine.jpg",
  "quwa-preworkout": "/products/quwa-preworkout.jpg",
  "quwa-vitamins": "/products/quwa-vitamins.jpg",
  "quwa-shaker": "/products/quwa-shaker.jpg",

  // Board Games (Nadi Al Alab)
  "laab-catan": "/products/laab-catan.jpg",
  "laab-monopoly": "/products/laab-monopoly.jpg",
  "laab-carrom": "/products/laab-carrom.jpg",
  "laab-cards": "/products/laab-cards.jpg",
  "laab-chess": "/products/laab-chess.jpg",

  // Eyewear (Basar Optics)
  "basar-aviator": "/products/basar-aviator.jpg",
  "basar-wayfarer": "/products/basar-wayfarer.jpg",
  "basar-bluelight": "/products/basar-bluelight.jpg",
  "basar-sports": "/products/basar-sports.jpg",
  "basar-case": "/products/basar-case.jpg",

  // Footwear (Khatwa Footwear)
  "khatwa-sandals": "/products/khatwa-sandals.jpg",
  "khatwa-running": "/products/khatwa-running.jpg",
  "khatwa-loafers": "/products/khatwa-loafers.jpg",
  "khatwa-slides": "/products/khatwa-slides.jpg",
  "khatwa-cleaner": "/products/khatwa-cleaner.jpg",

  // Hospitality (Majlis Al Diyafa)
  "diyafa-dallah": "/products/diyafa-dallah.jpg",
  "diyafa-finjan": "/products/diyafa-finjan.jpg",
  "diyafa-istikan": "/products/diyafa-istikan.jpg",
  "diyafa-tray": "/products/diyafa-tray.jpg",
  "diyafa-caddy": "/products/diyafa-caddy.jpg",

  // Mobile Accessories (Dar Al Jawal)
  "dar-magsafe-case": "/products/dar-magsafe-case.jpg",
  "dar-powerbank": "/products/dar-powerbank.jpg",
  "dar-screen-protector": "/products/dar-screen-protector.jpg",
  "dar-car-charger": "/products/dar-car-charger.jpg",
  "dar-stand": "/products/dar-stand.jpg",

  // Bakery (Forn Al Baraka)
  "forn-croissant": "/products/forn-croissant.jpg",
  "forn-baguette": "/products/forn-baguette.jpg",
  "forn-cinnamon-roll": "/products/forn-cinnamon-roll.jpg",
  "forn-muffin": "/products/forn-muffin.jpg",
  "forn-donut": "/products/forn-donut.jpg",

  // Beverages (Rawa)
  "rawa-cold-brew": "/products/rawa-cold-brew.jpg",
  "rawa-orange-juice": "/products/rawa-orange-juice.jpg",
  "rawa-sparkling-water": "/products/rawa-sparkling-water.jpg",
  "rawa-iced-tea": "/products/rawa-iced-tea.jpg",

  // Snacks (Qarmasha)
  "qarmasha-chips": "/products/qarmasha-chips.jpg",
  "qarmasha-mixed-nuts": "/products/qarmasha-mixed-nuts.jpg",
  "qarmasha-cookies": "/products/qarmasha-cookies.jpg",
  "qarmasha-popcorn": "/products/qarmasha-popcorn.jpg",

  // Fashion (Anaqa)
  "anaqa-tshirt": "/products/anaqa-tshirt.jpg",
  "anaqa-cap": "/products/anaqa-cap.jpg",
  "anaqa-tote": "/products/anaqa-tote.jpg",
  "anaqa-belt": "/products/anaqa-belt.jpg",

  // Gardening (Rawda)
  "rawda-watering-can": "/products/rawda-watering-can.jpg",
  "rawda-plant-pot": "/products/rawda-plant-pot.jpg",
  "rawda-pruner": "/products/rawda-pruner.jpg",

  // Tools (Udda)
  "udda-screwdriver": "/products/udda-screwdriver.jpg",
  "udda-hammer": "/products/udda-hammer.jpg",
  "udda-flashlight": "/products/udda-flashlight.jpg",
  "udda-tape-measure": "/products/udda-tape-measure.jpg",

  // Office (Maktab)
  "maktab-desk-organizer": "/products/maktab-desk-organizer.jpg",
  "maktab-mouse-pad": "/products/maktab-mouse-pad.jpg",
};

/** High-priority matching for catalog expansion slugs */
const EXPANSION_SLUG_IMAGE: Record<string, string> = {
  // Bakery
  "bakery-croissant": "/products/forn-croissant.jpg",
  "bakery-baguette": "/products/forn-baguette.jpg",
  "bakery-cinnamon-roll": "/products/forn-cinnamon-roll.jpg",
  "bakery-muffin": "/products/forn-muffin.jpg",
  "bakery-donut": "/products/forn-donut.jpg",

  // Beverages
  "beverages-coffee": "/products/rawa-cold-brew.jpg",
  "beverages-orange-juice": "/products/rawa-orange-juice.jpg",
  "beverages-sparkling-water": "/products/rawa-sparkling-water.jpg",
  "beverages-iced-tea": "/products/rawa-iced-tea.jpg",

  // Snacks
  "snacks-potato-chips": "/products/qarmasha-chips.jpg",
  "snacks-mixed-nuts": "/products/qarmasha-mixed-nuts.jpg",
  "snacks-cookies": "/products/qarmasha-cookies.jpg",
  "snacks-popcorn": "/products/qarmasha-popcorn.jpg",

  // Fashion
  "fashion-tshirt": "/products/anaqa-tshirt.jpg",
  "fashion-cap": "/products/anaqa-cap.jpg",
  "fashion-tote": "/products/anaqa-tote.jpg",
  "fashion-belt": "/products/anaqa-belt.jpg",

  // Gardening
  "gardening-watering-can": "/products/rawda-watering-can.jpg",
  "gardening-plant-pot": "/products/rawda-plant-pot.jpg",
  "gardening-pruner": "/products/rawda-pruner.jpg",

  // Tools
  "tools-screwdriver": "/products/udda-screwdriver.jpg",
  "tools-hammer": "/products/udda-hammer.jpg",
  "tools-flashlight": "/products/udda-flashlight.jpg",
  "tools-tape-measure": "/products/udda-tape-measure.jpg",

  // Office
  "office-desk-organizer": "/products/maktab-desk-organizer.jpg",
  "office-mouse-pad": "/products/maktab-mouse-pad.jpg",

  // Books (Safha Bookstore)
  "books-novel": "/products/books-novel.jpg",
  "books-cookbook": "/products/books-cookbook.jpg",
  "books-business": "/products/books-business.jpg",
  "books-self-development": "/products/books-self-development.jpg",

  // Gaming (Pixel Arena)
  "gaming-keycaps": "/products/gaming-keycaps.jpg",
  "gaming-wrist-rest": "/products/gaming-wrist-rest.jpg",
  "gaming-headphone-stand": "/products/gaming-headphone-stand.jpg",

  // Coffee (Bun Roastery)
  "coffee-coffee-filters": "/products/coffee-filters.jpg",
  "coffee-filters": "/products/coffee-filters.jpg",
  "coffee-coffee-canister": "/products/coffee-canister.jpg",
  "coffee-canister": "/products/coffee-canister.jpg",
  "coffee-milk-frother": "/products/coffee-milk-frother.jpg",
  "coffee-espresso-tamper": "/products/coffee-espresso-tamper.jpg",

  // Sweets (Tamr & Hala)
  "sweets-khalas-dates": "/products/sweets-khalas-dates.jpg",
  "sweets-ajwa-dates": "/products/sweets-ajwa-dates.jpg",
  "sweets-pistachio-halva": "/products/sweets-pistachio-halva.jpg",
  "sweets-caramel-pecan": "/products/sweets-caramel-pecan.jpg",

  // Supplements (Quwa Nutrition)
  "supplements-omega3": "/products/supplements-omega3.jpg",
  "supplements-protein-bars": "/products/supplements-protein-bars.jpg",
  "supplements-collagen": "/products/supplements-collagen.jpg",
  "supplements-pill-box": "/products/supplements-pill-box.jpg",

  // Mobile Accessories (Dar Al Jawal)
  "mobile-accessories-magsafe-ring": "/products/dar-magsafe-ring.jpg",
  "mobile-accessories-usb-c-braided": "/products/dar-usb-c-braided.jpg",
  "mobile-accessories-camera-protector": "/products/dar-camera-protector.jpg",
  "mobile-accessories-car-magnet-mount": "/products/dar-car-magnet-mount.jpg",
  "mobile-accessories-cleaning-kit-phone": "/products/dar-cleaning-kit.jpg",
  "mobile-accessories-cable-organizer": "/products/dar-cable-organizer.jpg",

  // Smart Home (Athir Smart Living)
  "smart-home-motion-sensor": "/products/athir-motion-sensor.jpg",
  "smart-home-led-strip": "/products/athir-led-strip.jpg",
  "smart-home-smart-switch": "/products/athir-smart-switch.jpg",

  // Art (Fann Studio)
  "art-palette": "/products/fann-palette.jpg",
  "art-watercolors": "/products/fann-watercolors.jpg",
  "art-sketch-pencils": "/products/fann-sketch-pencils.jpg",
  "art-easel": "/products/fann-easel.jpg",

  // Perfume & Oud (Taib Al Oud)
  "perfume-amber-oil": "/products/taib-amber-oil.jpg",
  "perfume-oud-wood": "/products/taib-oud-wood.jpg",
  "perfume-charcoal": "/products/taib-charcoal.jpg",

  // Watches (Miqyas Horology)
  "watches-strap-leather": "/products/miqyas-strap-leather.jpg",
  "watches-strap-metal": "/products/miqyas-strap-metal.jpg",
  "watches-travel-roll": "/products/miqyas-travel-roll.jpg",

  // Audio (Sawt Acoustics)
  "audio-aux-cable": "/products/sawt-aux-cable.jpg",
  "audio-ear-tips": "/products/sawt-ear-tips.jpg",
  "audio-headphone-stand": "/products/sawt-aluminum-stand.jpg",

  // Board Games (Nadi Al Alab)
  "boardgames-playing-cards": "/products/laab-playing-cards.jpg",
  "boardgames-dominoes": "/products/laab-dominoes.jpg",
  "boardgames-jenga": "/products/laab-jenga.jpg",
  "boardgames-backgammon": "/products/laab-backgammon.jpg",

  // Eyewear (Basar Optics)
  "eyewear-lens-wipes": "/products/basar-lens-wipes.jpg",
  "eyewear-glasses-strap": "/products/basar-glasses-strap.jpg",
  "eyewear-repair-kit": "/products/basar-repair-kit.jpg",

  // Footwear (Khatwa Footwear)
  "footwear-insoles": "/products/khatwa-insoles.jpg",
  "footwear-shoe-trees": "/products/khatwa-shoe-trees.jpg",
  "footwear-shoe-horns": "/products/khatwa-shoe-horns.jpg",

  // Hospitality (Majlis Al Diyafa)
  "hospitality-tea-pot": "/products/diyafa-tea-pot.jpg",
  "hospitality-coasters": "/products/diyafa-coasters.jpg",
  "hospitality-carafes-hot": "/products/diyafa-carafes-hot.jpg",

  // Outdoors (Sahra Outdoors)
  "outdoors-paracord": "/products/sahra-paracord.jpg",
  "outdoors-headlamp": "/products/sahra-headlamp.jpg",

  // Groceries (Salla Market)
  "groceries-apples": "/products/groceries-apples.jpg",
  "groceries-tomatoes": "/products/groceries-tomatoes.jpg",
  "groceries-chicken": "/products/groceries-chicken.jpg",
  "groceries-pasta": "/products/groceries-pasta.jpg",
  "groceries-cooking-oil": "/products/groceries-cooking-oil.jpg",
  "groceries-sugar": "/products/groceries-sugar.jpg",
  "groceries-flour": "/products/groceries-flour.jpg",

  // Pharmacy (Shifa Pharmacy)
  "pharmacy-first-aid": "/products/pharmacy-first-aid.jpg",
  "pharmacy-cold-pack": "/products/pharmacy-cold-pack.jpg",
  "pharmacy-cotton": "/products/pharmacy-cotton.jpg",
  "pharmacy-saline": "/products/pharmacy-saline.jpg",
  "pharmacy-pill-box": "/products/pharmacy-pill-box.jpg",
  "pharmacy-hot-pack": "/products/pharmacy-hot-pack.jpg",
  "pharmacy-medical-tape": "/products/pharmacy-medical-tape.jpg",

  // Beauty & Skincare (Lamsa Beauty)
  "beauty-conditioner": "/products/beauty-conditioner.jpg",
  "beauty-face-wash": "/products/beauty-face-wash.jpg",
  "beauty-lip-balm": "/products/beauty-lip-balm.jpg",
  "beauty-hand-cream": "/products/beauty-hand-cream.jpg",
  "beauty-hair-brush": "/products/beauty-hair-brush.jpg",
  "beauty-body-lotion": "/products/beauty-body-lotion.jpg",
  "beauty-face-mask": "/products/beauty-face-mask.jpg",

  // Cleaning & Home Care (Nathafa)
  "cleaning-glass-cleaner": "/products/cleaning-glass-cleaner.jpg",
  "cleaning-floor-cleaner": "/products/cleaning-floor-cleaner.jpg",
  "cleaning-rubber-gloves": "/products/cleaning-rubber-gloves.jpg",
  "cleaning-microfiber-cloths": "/products/cleaning-microfiber-cloths.jpg",
  "cleaning-toilet-cleaner": "/products/cleaning-toilet-cleaner.jpg",
  "cleaning-broom": "/products/cleaning-broom.jpg",
  "cleaning-mop": "/products/cleaning-mop.jpg",

  // Baby (Khutwa Baby)
  "baby-bib": "/products/baby-bib.jpg",
  "baby-blanket": "/products/baby-blanket.jpg",
  "baby-teether": "/products/baby-teether.jpg",
  "baby-bath-towel": "/products/baby-bath-towel.jpg",
  "baby-food-bowl": "/products/baby-food-bowl.jpg",
  "baby-socks": "/products/baby-socks.jpg",
  "baby-nail-kit": "/products/baby-nail-kit.jpg",

  // Sports & Fitness (Nashat Sports)
  "sports-dumbbells": "/products/sports-dumbbells.jpg",
  "sports-cap": "/products/sports-cap.jpg",
  "sports-socks": "/products/sports-socks.jpg",
  "sports-gloves": "/products/sports-gloves.jpg",
  "sports-foam-roller": "/products/sports-foam-roller.jpg",
  "sports-tennis-balls": "/products/sports-tennis-balls.jpg",
  "sports-shaker": "/products/sports-shaker.jpg",

  // Kitchen Essentials (Matbakh Al Bayt)
  "kitchen-knife": "/products/kitchen-knife.jpg",
  "kitchen-measuring-cups": "/products/kitchen-measuring-cups.jpg",
  "kitchen-colander": "/products/kitchen-colander.jpg",
  "kitchen-spatula": "/products/kitchen-spatula.jpg",
  "kitchen-can-opener": "/products/kitchen-can-opener.jpg",
  "kitchen-mixing-bowl": "/products/kitchen-mixing-bowl.jpg",
  "kitchen-oven-gloves": "/products/kitchen-oven-gloves.jpg",

  // Travel (Rihla Travel)
  "travel-packing-cubes": "/products/travel-packing-cubes.jpg",
  "travel-luggage-scale": "/products/travel-luggage-scale.jpg",
  "travel-document-wallet": "/products/travel-document-wallet.jpg",
  "travel-shoe-bag": "/products/travel-shoe-bag.jpg",
  "travel-umbrella": "/products/travel-umbrella.jpg",
  "travel-cable-pouch": "/products/travel-cable-pouch.jpg",
  "travel-luggage-tag": "/products/travel-luggage-tag.jpg",

  // Wellness & Relaxation (Rayhan Wellness)
  "wellness-bath-salts": "/products/wellness-bath-salts.jpg",
  "wellness-body-oil": "/products/wellness-body-oil.jpg",
  "wellness-scented-sachet": "/products/wellness-scented-sachet.jpg",
  "wellness-meditation-cushion": "/products/wellness-meditation-cushion.jpg",
  "wellness-jade-roller": "/products/wellness-jade-roller.jpg",
  "wellness-herbal-balm": "/products/wellness-herbal-balm.jpg",
  "wellness-incense-sticks": "/products/wellness-incense-sticks.jpg",

  // School (Qalam)
  "school-backpack": "/products/school-backpack.jpg",
  "school-lunch-box": "/products/school-lunch-box.jpg",
  "school-pencil-case": "/products/school-pencil-case.jpg",
  "school-geometry-set": "/products/school-geometry-set.jpg",
  "school-water-bottle": "/products/school-water-bottle.jpg",
  "school-calculator": "/products/school-calculator.jpg",
  "school-colored-pencils": "/products/school-colored-pencils.jpg",

  // Home (Bayt)
  "home-cushion": "/products/home-cushion.jpg",
  "home-storage-basket": "/products/home-storage-basket.jpg",
  "home-lamp": "/products/home-lamp.jpg",
  "home-hanger-set": "/products/home-hanger-set.jpg",
  "home-door-mat": "/products/home-door-mat.jpg",
  "home-laundry-basket": "/products/home-laundry-basket.jpg",
  "home-wall-clock": "/products/home-wall-clock.jpg",

  // Tech (Watar Tech)
  "tech-power-bank": "/products/tech-power-bank.jpg",
  "tech-phone-stand": "/products/tech-phone-stand.jpg",
  "tech-keyboard": "/products/tech-keyboard.jpg",
  "tech-webcam": "/products/tech-webcam.jpg",
  "tech-hub": "/products/tech-hub.jpg",
  "tech-speaker": "/products/tech-speaker.jpg",
  "tech-screen-protector": "/products/tech-screen-protector.jpg",

  // Car (Noor Electronics)
  "car-air-freshener": "/products/car-air-freshener.jpg",
  "car-phone-mount": "/products/car-phone-mount.jpg",
  "car-tire-gauge": "/products/car-tire-gauge.jpg",
  "car-jumper-cable": "/products/car-jumper-cable.jpg",
  "car-seat-organizer": "/products/car-seat-organizer.jpg",
  "car-sunshade": "/products/car-sunshade.jpg",
  "car-microfiber": "/products/car-microfiber.jpg",

  // Gifts (Farah)
  "gifts-candle": "/products/gifts-candle.jpg",
  "gifts-photo-frame": "/products/gifts-photo-frame.jpg",
  "gifts-mug": "/products/gifts-mug.jpg",
  "gifts-chocolate-box": "/products/gifts-chocolate-box.jpg",
  "gifts-flower-box": "/products/gifts-flower-box.jpg",
  "gifts-keychain": "/products/gifts-keychain.jpg",
  "gifts-greeting-cards": "/products/gifts-greeting-cards.jpg",

  // Party (Farah)
  "party-banner": "/products/party-banner.jpg",
  "party-cups": "/products/party-cups.jpg",
  "party-napkins": "/products/party-napkins.jpg",
  "party-candles": "/products/party-candles.jpg",
  "party-confetti": "/products/party-confetti.jpg",
  "party-table-cover": "/products/party-table-cover.jpg",
  "party-party-hats": "/products/party-party-hats.jpg",

  // Pets (Rafiq)
  "pets-cat-food": "/products/pets-cat-food.jpg",
  "pets-pet-bowl": "/products/pets-pet-bowl.jpg",
  "pets-cat-litter": "/products/pets-cat-litter.jpg",
  "pets-pet-toy": "/products/pets-pet-toy.jpg",
  "pets-grooming-brush": "/products/pets-grooming-brush.jpg",
  "pets-waste-bags": "/products/pets-waste-bags.jpg",
  "pets-pet-shampoo": "/products/pets-pet-shampoo.jpg",

  // Stationery (Qalam)
  "stationery-highlighters": "/products/stationery-highlighters.jpg",
  "stationery-sticky-notes": "/products/stationery-sticky-notes.jpg",
  "stationery-stapler": "/products/stationery-stapler.jpg",
  "stationery-paper-clips": "/products/stationery-paper-clips.jpg",
  "stationery-erasers": "/products/stationery-erasers.jpg",
  "stationery-ruler": "/products/stationery-ruler.jpg",
  "stationery-sketchbook": "/products/stationery-sketchbook.jpg",

  // Bakery Extras
  "bakery-brown-bread": "/products/bakery-brown-bread.jpg",
  "bakery-mini-pie": "/products/bakery-mini-pie.jpg",

  // Beverages Extras
  "beverages-apple-juice": "/products/beverages-apple-juice.jpg",
  "beverages-energy-drink": "/products/beverages-energy-drink.jpg",
  "beverages-lemonade": "/products/beverages-lemonade.jpg",

  // Snacks Extras
  "snacks-granola-bars": "/products/snacks-granola-bars.jpg",
  "snacks-crackers": "/products/snacks-crackers.jpg",
  "snacks-dried-fruit": "/products/snacks-dried-fruit.jpg",

  // Fashion Extras
  "fashion-socks": "/products/fashion-socks.jpg",
  "fashion-scarf": "/products/fashion-scarf.jpg",
  "fashion-slippers": "/products/fashion-slippers.jpg",

  // Books Extras
  "books-kids-stories": "/products/books-kids-stories.jpg",
  "books-coloring-book": "/products/books-coloring-book.jpg",
  "books-travel-guide": "/products/books-travel-guide.jpg",

  // Gardening Extras
  "gardening-potting-soil": "/products/gardening-potting-soil.jpg",
  "gardening-garden-gloves": "/products/gardening-garden-gloves.jpg",
  "gardening-seed-pack": "/products/gardening-seed-pack.jpg",
  "gardening-plant-food": "/products/gardening-plant-food.jpg",

  // Tools Extras
  "tools-pliers": "/products/tools-pliers.jpg",
  "tools-hex-keys": "/products/tools-hex-keys.jpg",
  "tools-utility-knife": "/products/tools-utility-knife.jpg",

  // Office Extras
  "office-copy-paper": "/products/office-copy-paper.jpg",
  "office-file-box": "/products/office-file-box.jpg",
  "office-whiteboard": "/products/office-whiteboard.jpg",
  "office-letter-tray": "/products/office-letter-tray.jpg",
  "office-label-roll": "/products/office-label-roll.jpg",

  // Gaming Extras
  "gaming-mouse-bungee": "/products/gaming-mouse-bungee.jpg",
  "gaming-cable-clips": "/products/gaming-cable-clips.jpg",
  "gaming-joystick-caps": "/products/gaming-joystick-caps.jpg",
  "gaming-screen-cleaner": "/products/gaming-screen-cleaner.jpg",

  // Coffee Extras
  "coffee-cappuccino-cups": "/products/coffee-cappuccino-cups.jpg",
  "coffee-coffee-syrup": "/products/coffee-coffee-syrup.jpg",
  "coffee-cleaning-brush": "/products/coffee-cleaning-brush.jpg",

  // Outdoors Extras
  "outdoors-tent-stakes": "/products/outdoors-tent-stakes.jpg",
  "outdoors-fire-starter": "/products/outdoors-fire-starter.jpg",
  "outdoors-thermal-mug": "/products/outdoors-thermal-mug.jpg",
  "outdoors-first-aid-pouch": "/products/outdoors-first-aid-pouch.jpg",
  "outdoors-dry-bag": "/products/outdoors-dry-bag.jpg",

  // Smart Home Extras
  "smart-home-water-sensor": "/products/smart-home-water-sensor.jpg",
  "smart-home-door-sensor": "/products/smart-home-door-sensor.jpg",
  "smart-home-smart-remote": "/products/smart-home-smart-remote.jpg",
  "smart-home-cable-ties": "/products/smart-home-cable-ties.jpg",

  // Art Extras
  "art-palette-knives": "/products/art-palette-knives.jpg",
  "art-fixative-spray": "/products/art-fixative-spray.jpg",
  "art-masking-tape": "/products/art-masking-tape.jpg",

  // Perfume Extras
  "perfume-hair-mist": "/products/perfume-hair-mist.jpg",
  "perfume-tongs": "/products/perfume-tongs.jpg",
  "perfume-pocket-oud": "/products/perfume-pocket-oud.jpg",
  "perfume-linen-spray": "/products/perfume-linen-spray.jpg",

  // Watches Extras
  "watches-spring-bar-tool": "/products/watches-spring-bar-tool.jpg",
  "watches-cleaning-cloth": "/products/watches-cleaning-cloth.jpg",
  "watches-bezel-protector": "/products/watches-bezel-protector.jpg",
  "watches-watch-box": "/products/watches-watch-box.jpg",

  // Audio Extras
  "audio-audio-splitter": "/products/audio-audio-splitter.jpg",
  "audio-optical-cable": "/products/audio-optical-cable.jpg",
  "audio-bluetooth-dongle": "/products/audio-bluetooth-dongle.jpg",
  "audio-case-earbuds": "/products/audio-case-earbuds.jpg",

  // Sweets Extras
  "sweets-date-paste": "/products/sweets-date-paste.jpg",
  "sweets-chocolate-bites": "/products/sweets-chocolate-bites.jpg",
  "sweets-date-syrup": "/products/sweets-date-syrup.jpg",

  // Supplements Extras
  "supplements-bcaa": "/products/supplements-bcaa.jpg",
  "supplements-glutamine": "/products/supplements-glutamine.jpg",
  "supplements-electrolyte": "/products/supplements-electrolyte.jpg",

  // Board Games Extras
  "boardgames-scrabble": "/products/boardgames-scrabble.jpg",
  "boardgames-dice-set": "/products/boardgames-dice-set.jpg",
  "boardgames-card-sleeves": "/products/boardgames-card-sleeves.jpg",

  // Eyewear Extras
  "eyewear-anti-fog-spray": "/products/eyewear-anti-fog-spray.jpg",
  "eyewear-nose-pads": "/products/eyewear-nose-pads.jpg",
  "eyewear-clip-on-polar": "/products/eyewear-clip-on-polar.jpg",
  "eyewear-glasses-chain": "/products/eyewear-glasses-chain.jpg",

  // Footwear Extras
  "footwear-waterproof-spray": "/products/footwear-waterproof-spray.jpg",
  "footwear-sneaker-crease": "/products/footwear-sneaker-crease.jpg",
  "footwear-shoe-laces": "/products/footwear-shoe-laces.jpg",
  "footwear-deodorizer": "/products/footwear-deodorizer.jpg",

  // Hospitality Extras
  "hospitality-tongs-dates": "/products/hospitality-tongs-dates.jpg",
  "hospitality-tissue-box-cover": "/products/hospitality-tissue-box-cover.jpg",
  "hospitality-finjan-saucers": "/products/hospitality-finjan-saucers.jpg",
  "hospitality-incense-trough": "/products/hospitality-incense-trough.jpg",

  // Mobile Accessories Extras
  "mobile-accessories-otg-adapter": "/products/mobile-accessories-otg-adapter.jpg",
};

export const CATEGORY_IMAGE: Record<CategoryId, string> = {
  gaming: "/categories/gaming.jpg",
  coffee: "/categories/coffee.jpg",
  wellness: "/categories/wellness.jpg",
  outdoors: "/categories/outdoors.jpg",
  "smart-home": "/categories/smart-home.jpg",
  art: "/categories/art.jpg",
  groceries: "/categories/groceries.jpg",
  bakery: "/categories/bakery.jpg",
  beverages: "/categories/beverages.jpg",
  snacks: "/categories/snacks.jpg",
  pharmacy: "/categories/pharmacy.jpg",
  beauty: "/categories/beauty.jpg",
  cleaning: "/categories/cleaning.jpg",
  baby: "/categories/baby.jpg",
  sports: "/categories/sports.jpg",
  kitchen: "/categories/kitchen.jpg",
  travel: "/categories/travel.jpg",
  fashion: "/categories/fashion.jpg",
  books: "/categories/books.jpg",
  gardening: "/categories/gardening.jpg",
  tools: "/categories/tools.jpg",
  office: "/categories/office.jpg",
  school: "/categories/school.jpg",
  home: "/categories/home.jpg",
  car: "/categories/car.jpg",
  gifts: "/categories/gifts.jpg",
  party: "/categories/party.jpg",
  pets: "/categories/pets.jpg",
  stationery: "/categories/stationery.jpg",
  tech: "/categories/tech.jpg",
  perfume: "/categories/perfume.jpg",
  watches: "/categories/watches.jpg",
  audio: "/categories/audio.jpg",
  sweets: "/categories/sweets.jpg",
  supplements: "/categories/supplements.jpg",
  boardgames: "/categories/boardgames.jpg",
  eyewear: "/categories/eyewear.jpg",
  footwear: "/categories/footwear.jpg",
  hospitality: "/categories/hospitality.jpg",
  "mobile-accessories": "/categories/mobile-accessories.jpg",
};

export function productImage(id: string, categoryId?: CategoryId): string {
  if (PRODUCT_IMAGE[id]) return PRODUCT_IMAGE[id];

  // Commercial Marketplace isolated photos
  if (id.startsWith("prod-")) {
    return `/marketplace/products/${id}.jpg`;
  }

  // Expansion seed items format: "more-{categoryId}-{slug}-{tier}"
  if (id.startsWith("more-")) {
    const parts = id.split("-");
    let category: CategoryId;
    if (id.startsWith("more-smart-home-")) {
      category = "smart-home";
    } else if (id.startsWith("more-mobile-accessories-")) {
      category = "mobile-accessories";
    } else {
      category = parts[1] as CategoryId;
    }
    const slugKey = parts.slice(1, -1).join("-");
    if (EXPANSION_SLUG_IMAGE[slugKey]) return EXPANSION_SLUG_IMAGE[slugKey];
    return category && CATEGORY_IMAGE[category] ? CATEGORY_IMAGE[category] : "/mark.png";
  }

  // Store prefix smart fallbacks
  if (id.startsWith("pixel-")) return CATEGORY_IMAGE.gaming;
  if (id.startsWith("bun-")) return CATEGORY_IMAGE.coffee;
  if (id.startsWith("rayhan-")) return CATEGORY_IMAGE.wellness;
  if (id.startsWith("sahra-")) return CATEGORY_IMAGE.outdoors;
  if (id.startsWith("athir-")) return CATEGORY_IMAGE["smart-home"];
  if (id.startsWith("fann-")) return CATEGORY_IMAGE.art;
  if (id.startsWith("taib-")) return CATEGORY_IMAGE.perfume;
  if (id.startsWith("miqyas-")) return CATEGORY_IMAGE.watches;
  if (id.startsWith("sawt-")) return CATEGORY_IMAGE.audio;
  if (id.startsWith("tamr-")) return CATEGORY_IMAGE.sweets;
  if (id.startsWith("quwa-")) return CATEGORY_IMAGE.supplements;
  if (id.startsWith("laab-")) return CATEGORY_IMAGE.boardgames;
  if (id.startsWith("basar-")) return CATEGORY_IMAGE.eyewear;
  if (id.startsWith("khatwa-")) return CATEGORY_IMAGE.footwear;
  if (id.startsWith("diyafa-")) return CATEGORY_IMAGE.hospitality;
  if (id.startsWith("dar-")) return CATEGORY_IMAGE["mobile-accessories"];
  if (id.startsWith("salla-")) return CATEGORY_IMAGE.groceries;
  if (id.startsWith("shifa-")) return CATEGORY_IMAGE.pharmacy;
  if (id.startsWith("lamsa-")) return CATEGORY_IMAGE.beauty;
  if (id.startsWith("nathafa-")) return CATEGORY_IMAGE.cleaning;
  if (id.startsWith("khutwa-")) return CATEGORY_IMAGE.baby;
  if (id.startsWith("nashat-")) return CATEGORY_IMAGE.sports;
  if (id.startsWith("matbakh-")) return CATEGORY_IMAGE.kitchen;
  if (id.startsWith("rihla-")) return CATEGORY_IMAGE.travel;
  if (id.startsWith("forn-")) return CATEGORY_IMAGE.bakery;
  if (id.startsWith("rawa-")) return CATEGORY_IMAGE.beverages;
  if (id.startsWith("qarmasha-")) return CATEGORY_IMAGE.snacks;
  if (id.startsWith("anaqa-")) return CATEGORY_IMAGE.fashion;
  if (id.startsWith("safha-")) return CATEGORY_IMAGE.books;
  if (id.startsWith("rawda-")) return CATEGORY_IMAGE.gardening;
  if (id.startsWith("udda-")) return CATEGORY_IMAGE.tools;
  if (id.startsWith("maktab-")) return CATEGORY_IMAGE.office;

  return categoryId && CATEGORY_IMAGE[categoryId] ? CATEGORY_IMAGE[categoryId] : "/mark.png";
}

export function categoryImage(id: CategoryId): string {
  return CATEGORY_IMAGE[id] ?? "/mark.png";
}

const PHOTO_CREDIT: Record<string, { en: string; ar: string }> = {
  "bayt-hooks": {
    en: "Photo: Richard Masoner / Cyclelicious, CC BY-SA",
    ar: "الصورة: Richard Masoner / Cyclelicious، CC BY-SA",
  },
  "sayyara-holder": {
    en: "Photo: tonyr30, CC BY",
    ar: "الصورة: tonyr30، CC BY",
  },
};

export function photoCredit(id: string, locale: "ar" | "en"): string | null {
  return PHOTO_CREDIT[id]?.[locale] ?? null;
}
