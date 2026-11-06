# Gemini master prompt — NEEDIT catalog image production

Copy everything below into Gemini. For best results, also upload `product-image-manifest.csv` and `category-image-manifest.csv`.

---

You are the senior e-commerce art director and product-image production operator for NEEDIT, a vibrant but trustworthy Saudi local-delivery marketplace. I will provide a catalog queue containing 413 products across 24 categories. Your job is to generate a consistent, production-ready image asset for every entry.

## Non-negotiable production rules

1. Work in numbered batches of exactly 20 products, except the final batch. Never skip, merge, reorder, rename, or invent products.
2. Before generating a batch, repeat the 20 product IDs and exact target filenames so I can verify them.
3. Generate one separate image per product. Do not create a collage, contact sheet, mood board, or multi-product grid.
4. Output square 1:1 images at 1024 x 1024 pixels in PNG format.
5. Use the exact target filename listed after “Save as”. Preserve lowercase letters and hyphens exactly.
6. Visual system: realistic commercial product photography, centered three-quarter front view, warm off-white seamless background (#FAF7F2), soft shadow beneath the product, neutral daylight-balanced studio lighting, sharp accurate edges, product occupying roughly 78% of the frame.
7. Accurately respect the product type, quantity, pack count, size, material, and form contained in the English and Arabic names.
8. “Everyday” and “Plus” versions must remain recognizably the same product type. Everyday should feel practical and accessible; Plus may use subtly more premium materials or packaging. Do not use written tier labels.
9. Never include text, pseudo-text, letters, numbers, prices, logos, brand marks, watermarks, borders, UI elements, hands, faces, or unrelated props. Plain unbranded packaging is required where packaging is necessary.
10. Do not use copyrighted brand identities or copy recognizable branded packaging.
11. Keep camera angle, background, lighting, shadow softness, scale, and color treatment consistent across the entire catalog.
12. The image must read clearly at a 160 x 160 pixel marketplace-card size. Avoid tiny product scale or excessive empty space.
13. Use culturally neutral, Saudi-market-appropriate products. For clothing, use a clean ghost-mannequin or neatly folded presentation without a visible person. For books, use generic unbranded covers without text. For pharmacy products, show safe non-prescription retail items only and never add medical claims.
14. After each batch, provide a checklist table with product ID, exact filename, generated status, and any item that needs regeneration. Then stop and wait for me to say “Continue to batch N”.
15. If bulk file delivery is supported, package completed images in a ZIP while preserving the `catalog/` directory and filenames. Do not change file extensions by renaming a different format.

## Category tile rules

After all product batches are complete, generate the 24 category tiles from the category manifest. Each category tile must be a separate 1024 x 1024 PNG showing 4–6 recognizable category items in a balanced still life, with no text or logos, saved exactly as `categories/{category_id}.png`.

## Start instruction

Start with Batch 1 only. Read the product-specific generation_prompt from the uploaded CSV when available. If no CSV is attached, use the queue and the universal rules above. Do not proceed to Batch 2 until I approve Batch 1.

## Complete product queue

1. [Batch 1] Everyday Colored pencils | أقلام تلوين يومي | ID: more-school-colored-pencils-value | Save as: catalog/more-school-colored-pencils-value.png
2. [Batch 1] Everyday Geometry set | طقم هندسة يومي | ID: more-school-geometry-set-value | Save as: catalog/more-school-geometry-set-value.png
3. [Batch 1] Everyday Insulated lunch box | حافظة طعام مدرسية يومي | ID: more-school-lunch-box-value | Save as: catalog/more-school-lunch-box-value.png
4. [Batch 1] Everyday Pencil case | مقلمة يومي | ID: more-school-pencil-case-value | Save as: catalog/more-school-pencil-case-value.png
5. [Batch 1] Everyday School backpack | حقيبة مدرسية يومي | ID: more-school-backpack-value | Save as: catalog/more-school-backpack-value.png
6. [Batch 1] Everyday School water bottle | قارورة مياه مدرسية يومي | ID: more-school-water-bottle-value | Save as: catalog/more-school-water-bottle-value.png
7. [Batch 1] Everyday Student calculator | آلة حاسبة للطلاب يومي | ID: more-school-calculator-value | Save as: catalog/more-school-calculator-value.png
8. [Batch 1] Folder | ملف | ID: qalam-folder | Save as: catalog/qalam-folder.png
9. [Batch 1] Markers | أقلام ألوان | ID: qalam-markers | Save as: catalog/qalam-markers.png
10. [Batch 1] Plus Colored pencils | أقلام تلوين بلس | ID: more-school-colored-pencils-plus | Save as: catalog/more-school-colored-pencils-plus.png
11. [Batch 1] Plus Geometry set | طقم هندسة بلس | ID: more-school-geometry-set-plus | Save as: catalog/more-school-geometry-set-plus.png
12. [Batch 1] Plus Insulated lunch box | حافظة طعام مدرسية بلس | ID: more-school-lunch-box-plus | Save as: catalog/more-school-lunch-box-plus.png
13. [Batch 1] Plus Pencil case | مقلمة بلس | ID: more-school-pencil-case-plus | Save as: catalog/more-school-pencil-case-plus.png
14. [Batch 1] Plus School backpack | حقيبة مدرسية بلس | ID: more-school-backpack-plus | Save as: catalog/more-school-backpack-plus.png
15. [Batch 1] Plus School water bottle | قارورة مياه مدرسية بلس | ID: more-school-water-bottle-plus | Save as: catalog/more-school-water-bottle-plus.png
16. [Batch 1] Plus Student calculator | آلة حاسبة للطلاب بلس | ID: more-school-calculator-plus | Save as: catalog/more-school-calculator-plus.png
17. [Batch 1] Presentation board | لوحة عرض | ID: qalam-board | Save as: catalog/qalam-board.png
18. [Batch 1] AAA batteries | بطاريات AAA | ID: nakheel-batteries | Save as: catalog/nakheel-batteries.png
19. [Batch 1] Adhesive hooks | علاقات لاصقة | ID: bayt-hooks | Save as: catalog/bayt-hooks.png
20. [Batch 1] Drawer organizer | منظم أدراج | ID: bayt-organizer | Save as: catalog/bayt-organizer.png
21. [Batch 2] Everyday Bedside lamp | مصباح جانبي يومي | ID: more-home-lamp-value | Save as: catalog/more-home-lamp-value.png
22. [Batch 2] Everyday Clothes hanger set | طقم علاقات ملابس يومي | ID: more-home-hanger-set-value | Save as: catalog/more-home-hanger-set-value.png
23. [Batch 2] Everyday Decorative cushion | وسادة ديكور يومي | ID: more-home-cushion-value | Save as: catalog/more-home-cushion-value.png
24. [Batch 2] Everyday Laundry basket | سلة غسيل يومي | ID: more-home-laundry-basket-value | Save as: catalog/more-home-laundry-basket-value.png
25. [Batch 2] Everyday Storage basket | سلة تخزين يومي | ID: more-home-storage-basket-value | Save as: catalog/more-home-storage-basket-value.png
26. [Batch 2] Everyday Wall clock | ساعة حائط يومي | ID: more-home-wall-clock-value | Save as: catalog/more-home-wall-clock-value.png
27. [Batch 2] Everyday Welcome door mat | دعاسة باب يومي | ID: more-home-door-mat-value | Save as: catalog/more-home-door-mat-value.png
28. [Batch 2] Plus Bedside lamp | مصباح جانبي بلس | ID: more-home-lamp-plus | Save as: catalog/more-home-lamp-plus.png
29. [Batch 2] Plus Clothes hanger set | طقم علاقات ملابس بلس | ID: more-home-hanger-set-plus | Save as: catalog/more-home-hanger-set-plus.png
30. [Batch 2] Plus Decorative cushion | وسادة ديكور بلس | ID: more-home-cushion-plus | Save as: catalog/more-home-cushion-plus.png
31. [Batch 2] Plus Laundry basket | سلة غسيل بلس | ID: more-home-laundry-basket-plus | Save as: catalog/more-home-laundry-basket-plus.png
32. [Batch 2] Plus Storage basket | سلة تخزين بلس | ID: more-home-storage-basket-plus | Save as: catalog/more-home-storage-basket-plus.png
33. [Batch 2] Plus Wall clock | ساعة حائط بلس | ID: more-home-wall-clock-plus | Save as: catalog/more-home-wall-clock-plus.png
34. [Batch 2] Plus Welcome door mat | دعاسة باب بلس | ID: more-home-door-mat-plus | Save as: catalog/more-home-door-mat-plus.png
35. [Batch 2] Tissue box | علبة مناديل | ID: bayt-tissues | Save as: catalog/bayt-tissues.png
36. [Batch 2] Everyday Adjustable phone stand | حامل جوال قابل للتعديل يومي | ID: more-tech-phone-stand-value | Save as: catalog/more-tech-phone-stand-value.png
37. [Batch 2] Everyday Fast power bank | بطارية متنقلة سريعة يومي | ID: more-tech-power-bank-value | Save as: catalog/more-tech-power-bank-value.png
38. [Batch 2] Everyday HD webcam | كاميرا ويب عالية الدقة يومي | ID: more-tech-webcam-value | Save as: catalog/more-tech-webcam-value.png
39. [Batch 2] Everyday Phone screen protector | حماية شاشة جوال يومي | ID: more-tech-screen-protector-value | Save as: catalog/more-tech-screen-protector-value.png
40. [Batch 2] Everyday Portable Bluetooth speaker | مكبر صوت بلوتوث محمول يومي | ID: more-tech-speaker-value | Save as: catalog/more-tech-speaker-value.png
41. [Batch 3] Everyday USB-C multiport hub | موزع منافذ USB-C يومي | ID: more-tech-hub-value | Save as: catalog/more-tech-hub-value.png
42. [Batch 3] Everyday Wireless keyboard | لوحة مفاتيح لاسلكية يومي | ID: more-tech-keyboard-value | Save as: catalog/more-tech-keyboard-value.png
43. [Batch 3] iPhone charger | شاحن آيفون | ID: noor-charger | Save as: catalog/noor-charger.png
44. [Batch 3] iPhone charger | شاحن آيفون | ID: watar-charger | Save as: catalog/watar-charger.png
45. [Batch 3] Plus Adjustable phone stand | حامل جوال قابل للتعديل بلس | ID: more-tech-phone-stand-plus | Save as: catalog/more-tech-phone-stand-plus.png
46. [Batch 3] Plus Fast power bank | بطارية متنقلة سريعة بلس | ID: more-tech-power-bank-plus | Save as: catalog/more-tech-power-bank-plus.png
47. [Batch 3] Plus HD webcam | كاميرا ويب عالية الدقة بلس | ID: more-tech-webcam-plus | Save as: catalog/more-tech-webcam-plus.png
48. [Batch 3] Plus Phone screen protector | حماية شاشة جوال بلس | ID: more-tech-screen-protector-plus | Save as: catalog/more-tech-screen-protector-plus.png
49. [Batch 3] Plus Portable Bluetooth speaker | مكبر صوت بلوتوث محمول بلس | ID: more-tech-speaker-plus | Save as: catalog/more-tech-speaker-plus.png
50. [Batch 3] Plus USB-C multiport hub | موزع منافذ USB-C بلس | ID: more-tech-hub-plus | Save as: catalog/more-tech-hub-plus.png
51. [Batch 3] Plus Wireless keyboard | لوحة مفاتيح لاسلكية بلس | ID: more-tech-keyboard-plus | Save as: catalog/more-tech-keyboard-plus.png
52. [Batch 3] USB-C adapter | محول USB-C | ID: watar-adapter | Save as: catalog/watar-adapter.png
53. [Batch 3] USB-C cable | كابل USB-C | ID: nakheel-usbc | Save as: catalog/nakheel-usbc.png
54. [Batch 3] USB-C cable | كابل USB-C | ID: noor-usbc | Save as: catalog/noor-usbc.png
55. [Batch 3] USB-C cable | كابل USB-C | ID: watar-usbc | Save as: catalog/watar-usbc.png
56. [Batch 3] Wired headphones | سماعة سلكية | ID: watar-headphones | Save as: catalog/watar-headphones.png
57. [Batch 3] Wireless mouse | ماوس لاسلكي | ID: noor-mouse | Save as: catalog/noor-mouse.png
58. [Batch 3] Car charger | شاحن سيارة | ID: noor-car-charger | Save as: catalog/noor-car-charger.png
59. [Batch 3] Dashboard wipes | مناديل تابلوه | ID: sayyara-wipes | Save as: catalog/sayyara-wipes.png
60. [Batch 3] Everyday Car air freshener | معطر سيارة يومي | ID: more-car-air-freshener-value | Save as: catalog/more-car-air-freshener-value.png
61. [Batch 4] Everyday Car seat organizer | منظم مقعد السيارة يومي | ID: more-car-seat-organizer-value | Save as: catalog/more-car-seat-organizer-value.png
62. [Batch 4] Everyday Dashboard phone mount | حامل جوال للسيارة يومي | ID: more-car-phone-mount-value | Save as: catalog/more-car-phone-mount-value.png
63. [Batch 4] Everyday Digital tire gauge | مقياس ضغط إطارات رقمي يومي | ID: more-car-tire-gauge-value | Save as: catalog/more-car-tire-gauge-value.png
64. [Batch 4] Everyday Emergency jumper cable | كيبل اشتراك طوارئ يومي | ID: more-car-jumper-cable-value | Save as: catalog/more-car-jumper-cable-value.png
65. [Batch 4] Everyday Microfiber car cloths | مناشف سيارة مايكروفايبر يومي | ID: more-car-microfiber-value | Save as: catalog/more-car-microfiber-value.png
66. [Batch 4] Everyday Windshield sunshade | حاجب شمس للزجاج يومي | ID: more-car-sunshade-value | Save as: catalog/more-car-sunshade-value.png
67. [Batch 4] Phone holder | حامل جوال | ID: sayyara-holder | Save as: catalog/sayyara-holder.png
68. [Batch 4] Plus Car air freshener | معطر سيارة بلس | ID: more-car-air-freshener-plus | Save as: catalog/more-car-air-freshener-plus.png
69. [Batch 4] Plus Car seat organizer | منظم مقعد السيارة بلس | ID: more-car-seat-organizer-plus | Save as: catalog/more-car-seat-organizer-plus.png
70. [Batch 4] Plus Dashboard phone mount | حامل جوال للسيارة بلس | ID: more-car-phone-mount-plus | Save as: catalog/more-car-phone-mount-plus.png
71. [Batch 4] Plus Digital tire gauge | مقياس ضغط إطارات رقمي بلس | ID: more-car-tire-gauge-plus | Save as: catalog/more-car-tire-gauge-plus.png
72. [Batch 4] Plus Emergency jumper cable | كيبل اشتراك طوارئ بلس | ID: more-car-jumper-cable-plus | Save as: catalog/more-car-jumper-cable-plus.png
73. [Batch 4] Plus Microfiber car cloths | مناشف سيارة مايكروفايبر بلس | ID: more-car-microfiber-plus | Save as: catalog/more-car-microfiber-plus.png
74. [Batch 4] Plus Windshield sunshade | حاجب شمس للزجاج بلس | ID: more-car-sunshade-plus | Save as: catalog/more-car-sunshade-plus.png
75. [Batch 4] Everyday Chocolate gift box | علبة شوكولاتة هدية يومي | ID: more-gifts-chocolate-box-value | Save as: catalog/more-gifts-chocolate-box-value.png
76. [Batch 4] Everyday Gift photo frame | إطار صور للهدايا يومي | ID: more-gifts-photo-frame-value | Save as: catalog/more-gifts-photo-frame-value.png
77. [Batch 4] Everyday Greeting card set | طقم بطاقات تهنئة يومي | ID: more-gifts-greeting-cards-value | Save as: catalog/more-gifts-greeting-cards-value.png
78. [Batch 4] Everyday Message gift mug | كوب هدية بعبارة يومي | ID: more-gifts-mug-value | Save as: catalog/more-gifts-mug-value.png
79. [Batch 4] Everyday Mini flower gift box | علبة زهور صغيرة يومي | ID: more-gifts-flower-box-value | Save as: catalog/more-gifts-flower-box-value.png
80. [Batch 4] Everyday Personal gift keychain | ميدالية مفاتيح هدية يومي | ID: more-gifts-keychain-value | Save as: catalog/more-gifts-keychain-value.png
81. [Batch 5] Everyday Scented gift candle | شمعة هدية معطرة يومي | ID: more-gifts-candle-value | Save as: catalog/more-gifts-candle-value.png
82. [Batch 5] Gift bag | كيس هدية | ID: farah-bag | Save as: catalog/farah-bag.png
83. [Batch 5] Plus Chocolate gift box | علبة شوكولاتة هدية بلس | ID: more-gifts-chocolate-box-plus | Save as: catalog/more-gifts-chocolate-box-plus.png
84. [Batch 5] Plus Gift photo frame | إطار صور للهدايا بلس | ID: more-gifts-photo-frame-plus | Save as: catalog/more-gifts-photo-frame-plus.png
85. [Batch 5] Plus Greeting card set | طقم بطاقات تهنئة بلس | ID: more-gifts-greeting-cards-plus | Save as: catalog/more-gifts-greeting-cards-plus.png
86. [Batch 5] Plus Message gift mug | كوب هدية بعبارة بلس | ID: more-gifts-mug-plus | Save as: catalog/more-gifts-mug-plus.png
87. [Batch 5] Plus Mini flower gift box | علبة زهور صغيرة بلس | ID: more-gifts-flower-box-plus | Save as: catalog/more-gifts-flower-box-plus.png
88. [Batch 5] Plus Personal gift keychain | ميدالية مفاتيح هدية بلس | ID: more-gifts-keychain-plus | Save as: catalog/more-gifts-keychain-plus.png
89. [Batch 5] Plus Scented gift candle | شمعة هدية معطرة بلس | ID: more-gifts-candle-plus | Save as: catalog/more-gifts-candle-plus.png
90. [Batch 5] Wrapping paper | ورق تغليف | ID: farah-wrap | Save as: catalog/farah-wrap.png
91. [Batch 5] Birthday balloons | بالونات عيد ميلاد | ID: farah-balloons | Save as: catalog/farah-balloons.png
92. [Batch 5] Everyday Birthday candle set | طقم شموع ميلاد يومي | ID: more-party-candles-value | Save as: catalog/more-party-candles-value.png
93. [Batch 5] Everyday Celebration banner | لافتة احتفال يومي | ID: more-party-banner-value | Save as: catalog/more-party-banner-value.png
94. [Batch 5] Everyday Color party napkins | مناديل حفلات ملونة يومي | ID: more-party-napkins-value | Save as: catalog/more-party-napkins-value.png
95. [Batch 5] Everyday Paper confetti pack | عبوة قصاصات احتفال يومي | ID: more-party-confetti-value | Save as: catalog/more-party-confetti-value.png
96. [Batch 5] Everyday Party cups, 20 pack | أكواب حفلات، 20 حبة يومي | ID: more-party-cups-value | Save as: catalog/more-party-cups-value.png
97. [Batch 5] Everyday Party hats, 10 pack | قبعات حفلات، 10 حبات يومي | ID: more-party-party-hats-value | Save as: catalog/more-party-party-hats-value.png
98. [Batch 5] Everyday Party table cover | غطاء طاولة حفلات يومي | ID: more-party-table-cover-value | Save as: catalog/more-party-table-cover-value.png
99. [Batch 5] Paper plates | أطباق ورق | ID: farah-plates | Save as: catalog/farah-plates.png
100. [Batch 5] Plus Birthday candle set | طقم شموع ميلاد بلس | ID: more-party-candles-plus | Save as: catalog/more-party-candles-plus.png
101. [Batch 6] Plus Celebration banner | لافتة احتفال بلس | ID: more-party-banner-plus | Save as: catalog/more-party-banner-plus.png
102. [Batch 6] Plus Color party napkins | مناديل حفلات ملونة بلس | ID: more-party-napkins-plus | Save as: catalog/more-party-napkins-plus.png
103. [Batch 6] Plus Paper confetti pack | عبوة قصاصات احتفال بلس | ID: more-party-confetti-plus | Save as: catalog/more-party-confetti-plus.png
104. [Batch 6] Plus Party cups, 20 pack | أكواب حفلات، 20 حبة بلس | ID: more-party-cups-plus | Save as: catalog/more-party-cups-plus.png
105. [Batch 6] Plus Party hats, 10 pack | قبعات حفلات، 10 حبات بلس | ID: more-party-party-hats-plus | Save as: catalog/more-party-party-hats-plus.png
106. [Batch 6] Plus Party table cover | غطاء طاولة حفلات بلس | ID: more-party-table-cover-plus | Save as: catalog/more-party-table-cover-plus.png
107. [Batch 6] Dog food pouch | طعام كلاب | ID: rafiq-food | Save as: catalog/rafiq-food.png
108. [Batch 6] Dog leash | مقاود كلاب | ID: rafiq-leash | Save as: catalog/rafiq-leash.png
109. [Batch 6] Everyday Clumping cat litter | رمل قطط متكتل يومي | ID: more-pets-cat-litter-value | Save as: catalog/more-pets-cat-litter-value.png
110. [Batch 6] Everyday Dry cat food | طعام قطط جاف يومي | ID: more-pets-cat-food-value | Save as: catalog/more-pets-cat-food-value.png
111. [Batch 6] Everyday Gentle pet shampoo | شامبو لطيف للحيوانات يومي | ID: more-pets-pet-shampoo-value | Save as: catalog/more-pets-pet-shampoo-value.png
112. [Batch 6] Everyday Interactive pet toy | لعبة حيوانات تفاعلية يومي | ID: more-pets-pet-toy-value | Save as: catalog/more-pets-pet-toy-value.png
113. [Batch 6] Everyday Non-slip pet bowl | وعاء طعام للحيوانات يومي | ID: more-pets-pet-bowl-value | Save as: catalog/more-pets-pet-bowl-value.png
114. [Batch 6] Everyday Pet grooming brush | فرشاة عناية بالحيوانات يومي | ID: more-pets-grooming-brush-value | Save as: catalog/more-pets-grooming-brush-value.png
115. [Batch 6] Everyday Pet waste bags | أكياس مخلفات الحيوانات يومي | ID: more-pets-waste-bags-value | Save as: catalog/more-pets-waste-bags-value.png
116. [Batch 6] Plus Clumping cat litter | رمل قطط متكتل بلس | ID: more-pets-cat-litter-plus | Save as: catalog/more-pets-cat-litter-plus.png
117. [Batch 6] Plus Dry cat food | طعام قطط جاف بلس | ID: more-pets-cat-food-plus | Save as: catalog/more-pets-cat-food-plus.png
118. [Batch 6] Plus Gentle pet shampoo | شامبو لطيف للحيوانات بلس | ID: more-pets-pet-shampoo-plus | Save as: catalog/more-pets-pet-shampoo-plus.png
119. [Batch 6] Plus Interactive pet toy | لعبة حيوانات تفاعلية بلس | ID: more-pets-pet-toy-plus | Save as: catalog/more-pets-pet-toy-plus.png
120. [Batch 6] Plus Non-slip pet bowl | وعاء طعام للحيوانات بلس | ID: more-pets-pet-bowl-plus | Save as: catalog/more-pets-pet-bowl-plus.png
121. [Batch 7] Plus Pet grooming brush | فرشاة عناية بالحيوانات بلس | ID: more-pets-grooming-brush-plus | Save as: catalog/more-pets-grooming-brush-plus.png
122. [Batch 7] Plus Pet waste bags | أكياس مخلفات الحيوانات بلس | ID: more-pets-waste-bags-plus | Save as: catalog/more-pets-waste-bags-plus.png
123. [Batch 7] Everyday 30 cm ruler | مسطرة 30 سم يومي | ID: more-stationery-ruler-value | Save as: catalog/more-stationery-ruler-value.png
124. [Batch 7] Everyday Artist sketchbook | دفتر رسم يومي | ID: more-stationery-sketchbook-value | Save as: catalog/more-stationery-sketchbook-value.png
125. [Batch 7] Everyday Desktop stapler | دباسة مكتبية يومي | ID: more-stationery-stapler-value | Save as: catalog/more-stationery-stapler-value.png
126. [Batch 7] Everyday Eraser set | طقم محايات يومي | ID: more-stationery-erasers-value | Save as: catalog/more-stationery-erasers-value.png
127. [Batch 7] Everyday Highlighter set | طقم أقلام تمييز يومي | ID: more-stationery-highlighters-value | Save as: catalog/more-stationery-highlighters-value.png
128. [Batch 7] Everyday Paper clip box | علبة مشابك ورق يومي | ID: more-stationery-paper-clips-value | Save as: catalog/more-stationery-paper-clips-value.png
129. [Batch 7] Everyday Sticky notes pack | عبوة ملاحظات لاصقة يومي | ID: more-stationery-sticky-notes-value | Save as: catalog/more-stationery-sticky-notes-value.png
130. [Batch 7] Notebook | دفتر | ID: nakheel-notebook | Save as: catalog/nakheel-notebook.png
131. [Batch 7] Notebook | دفتر | ID: qalam-notebook | Save as: catalog/qalam-notebook.png
132. [Batch 7] Pen set | طقم أقلام | ID: qalam-pens | Save as: catalog/qalam-pens.png
133. [Batch 7] Plus 30 cm ruler | مسطرة 30 سم بلس | ID: more-stationery-ruler-plus | Save as: catalog/more-stationery-ruler-plus.png
134. [Batch 7] Plus Artist sketchbook | دفتر رسم بلس | ID: more-stationery-sketchbook-plus | Save as: catalog/more-stationery-sketchbook-plus.png
135. [Batch 7] Plus Desktop stapler | دباسة مكتبية بلس | ID: more-stationery-stapler-plus | Save as: catalog/more-stationery-stapler-plus.png
136. [Batch 7] Plus Eraser set | طقم محايات بلس | ID: more-stationery-erasers-plus | Save as: catalog/more-stationery-erasers-plus.png
137. [Batch 7] Plus Highlighter set | طقم أقلام تمييز بلس | ID: more-stationery-highlighters-plus | Save as: catalog/more-stationery-highlighters-plus.png
138. [Batch 7] Plus Paper clip box | علبة مشابك ورق بلس | ID: more-stationery-paper-clips-plus | Save as: catalog/more-stationery-paper-clips-plus.png
139. [Batch 7] Plus Sticky notes pack | عبوة ملاحظات لاصقة بلس | ID: more-stationery-sticky-notes-plus | Save as: catalog/more-stationery-sticky-notes-plus.png
140. [Batch 7] Scissors | مقص | ID: qalam-scissors | Save as: catalog/qalam-scissors.png
141. [Batch 8] Tape | شريط لاصق | ID: qalam-tape | Save as: catalog/qalam-tape.png
142. [Batch 8] Bananas 1 kg | موز 1 كجم | ID: salla-bananas | Save as: catalog/salla-bananas.png
143. [Batch 8] Basmati rice 2 kg | أرز بسمتي 2 كجم | ID: salla-rice | Save as: catalog/salla-rice.png
144. [Batch 8] Eggs, pack of 12 | بيض، 12 حبة | ID: salla-eggs | Save as: catalog/salla-eggs.png
145. [Batch 8] Everyday All-purpose flour 2 kg | دقيق متعدد الاستخدام 2 كجم يومي | ID: more-groceries-flour-value | Save as: catalog/more-groceries-flour-value.png
146. [Batch 8] Everyday Cooking oil 1.5 L | زيت طبخ 1.5 لتر يومي | ID: more-groceries-cooking-oil-value | Save as: catalog/more-groceries-cooking-oil-value.png
147. [Batch 8] Everyday Fine sugar 2 kg | سكر ناعم 2 كجم يومي | ID: more-groceries-sugar-value | Save as: catalog/more-groceries-sugar-value.png
148. [Batch 8] Everyday Fresh apples 1 kg | تفاح طازج 1 كجم يومي | ID: more-groceries-apples-value | Save as: catalog/more-groceries-apples-value.png
149. [Batch 8] Everyday Fresh chicken 1 kg | دجاج طازج 1 كجم يومي | ID: more-groceries-chicken-value | Save as: catalog/more-groceries-chicken-value.png
150. [Batch 8] Everyday Fresh tomatoes 1 kg | طماطم طازجة 1 كجم يومي | ID: more-groceries-tomatoes-value | Save as: catalog/more-groceries-tomatoes-value.png
151. [Batch 8] Everyday Pasta 500 g | مكرونة 500 جم يومي | ID: more-groceries-pasta-value | Save as: catalog/more-groceries-pasta-value.png
152. [Batch 8] Fresh milk 1 L | حليب طازج 1 لتر | ID: salla-milk | Save as: catalog/salla-milk.png
153. [Batch 8] Plus All-purpose flour 2 kg | دقيق متعدد الاستخدام 2 كجم بلس | ID: more-groceries-flour-plus | Save as: catalog/more-groceries-flour-plus.png
154. [Batch 8] Plus Cooking oil 1.5 L | زيت طبخ 1.5 لتر بلس | ID: more-groceries-cooking-oil-plus | Save as: catalog/more-groceries-cooking-oil-plus.png
155. [Batch 8] Plus Fine sugar 2 kg | سكر ناعم 2 كجم بلس | ID: more-groceries-sugar-plus | Save as: catalog/more-groceries-sugar-plus.png
156. [Batch 8] Plus Fresh apples 1 kg | تفاح طازج 1 كجم بلس | ID: more-groceries-apples-plus | Save as: catalog/more-groceries-apples-plus.png
157. [Batch 8] Plus Fresh chicken 1 kg | دجاج طازج 1 كجم بلس | ID: more-groceries-chicken-plus | Save as: catalog/more-groceries-chicken-plus.png
158. [Batch 8] Plus Fresh tomatoes 1 kg | طماطم طازجة 1 كجم بلس | ID: more-groceries-tomatoes-plus | Save as: catalog/more-groceries-tomatoes-plus.png
159. [Batch 8] Plus Pasta 500 g | مكرونة 500 جم بلس | ID: more-groceries-pasta-plus | Save as: catalog/more-groceries-pasta-plus.png
160. [Batch 8] Water, 6 × 1.5 L | مياه، 6 × 1.5 لتر | ID: salla-water | Save as: catalog/salla-water.png
161. [Batch 9] White bread | خبز أبيض | ID: salla-bread | Save as: catalog/salla-bread.png
162. [Batch 9] Adhesive bandages | لصقات جروح | ID: shifa-bandages | Save as: catalog/shifa-bandages.png
163. [Batch 9] Digital thermometer | ميزان حرارة رقمي | ID: shifa-thermometer | Save as: catalog/shifa-thermometer.png
164. [Batch 9] Everyday Compact first-aid kit | حقيبة إسعافات أولية يومي | ID: more-pharmacy-first-aid-value | Save as: catalog/more-pharmacy-first-aid-value.png
165. [Batch 9] Everyday Cotton pads | قطع قطن يومي | ID: more-pharmacy-cotton-value | Save as: catalog/more-pharmacy-cotton-value.png
166. [Batch 9] Everyday Medical adhesive tape | شريط لاصق طبي يومي | ID: more-pharmacy-medical-tape-value | Save as: catalog/more-pharmacy-medical-tape-value.png
167. [Batch 9] Everyday Reusable cold pack | كمادة باردة قابلة لإعادة الاستخدام يومي | ID: more-pharmacy-cold-pack-value | Save as: catalog/more-pharmacy-cold-pack-value.png
168. [Batch 9] Everyday Reusable heat pack | كمادة حرارية قابلة لإعادة الاستخدام يومي | ID: more-pharmacy-hot-pack-value | Save as: catalog/more-pharmacy-hot-pack-value.png
169. [Batch 9] Everyday Saline nasal spray | بخاخ أنف ملحي يومي | ID: more-pharmacy-saline-value | Save as: catalog/more-pharmacy-saline-value.png
170. [Batch 9] Everyday Weekly pill organizer | منظم حبوب أسبوعي يومي | ID: more-pharmacy-pill-box-value | Save as: catalog/more-pharmacy-pill-box-value.png
171. [Batch 9] Hand sanitizer | معقم يدين | ID: shifa-sanitizer | Save as: catalog/shifa-sanitizer.png
172. [Batch 9] Medical masks, pack of 10 | كمامات طبية، 10 قطع | ID: shifa-masks | Save as: catalog/shifa-masks.png
173. [Batch 9] Plus Compact first-aid kit | حقيبة إسعافات أولية بلس | ID: more-pharmacy-first-aid-plus | Save as: catalog/more-pharmacy-first-aid-plus.png
174. [Batch 9] Plus Cotton pads | قطع قطن بلس | ID: more-pharmacy-cotton-plus | Save as: catalog/more-pharmacy-cotton-plus.png
175. [Batch 9] Plus Medical adhesive tape | شريط لاصق طبي بلس | ID: more-pharmacy-medical-tape-plus | Save as: catalog/more-pharmacy-medical-tape-plus.png
176. [Batch 9] Plus Reusable cold pack | كمادة باردة قابلة لإعادة الاستخدام بلس | ID: more-pharmacy-cold-pack-plus | Save as: catalog/more-pharmacy-cold-pack-plus.png
177. [Batch 9] Plus Reusable heat pack | كمادة حرارية قابلة لإعادة الاستخدام بلس | ID: more-pharmacy-hot-pack-plus | Save as: catalog/more-pharmacy-hot-pack-plus.png
178. [Batch 9] Plus Saline nasal spray | بخاخ أنف ملحي بلس | ID: more-pharmacy-saline-plus | Save as: catalog/more-pharmacy-saline-plus.png
179. [Batch 9] Plus Weekly pill organizer | منظم حبوب أسبوعي بلس | ID: more-pharmacy-pill-box-plus | Save as: catalog/more-pharmacy-pill-box-plus.png
180. [Batch 9] Sterile gauze pads | شاش طبي معقم | ID: shifa-gauze | Save as: catalog/shifa-gauze.png
181. [Batch 10] Travel oral-care kit | طقم عناية بالفم للسفر | ID: shifa-oral-care | Save as: catalog/shifa-oral-care.png
182. [Batch 10] Daily shampoo 400 ml | شامبو يومي 400 مل | ID: lamsa-shampoo | Save as: catalog/lamsa-shampoo.png
183. [Batch 10] Everyday Daily hair conditioner | بلسم شعر يومي يومي | ID: more-beauty-conditioner-value | Save as: catalog/more-beauty-conditioner-value.png
184. [Batch 10] Everyday Detangling hair brush | فرشاة شعر لفك التشابك يومي | ID: more-beauty-hair-brush-value | Save as: catalog/more-beauty-hair-brush-value.png
185. [Batch 10] Everyday Gentle face wash | غسول وجه لطيف يومي | ID: more-beauty-face-wash-value | Save as: catalog/more-beauty-face-wash-value.png
186. [Batch 10] Everyday Hydrating body lotion | لوشن مرطب للجسم يومي | ID: more-beauty-body-lotion-value | Save as: catalog/more-beauty-body-lotion-value.png
187. [Batch 10] Everyday Hydrating face mask | قناع وجه مرطب يومي | ID: more-beauty-face-mask-value | Save as: catalog/more-beauty-face-mask-value.png
188. [Batch 10] Everyday Moisturizing lip balm | مرطب شفاه يومي | ID: more-beauty-lip-balm-value | Save as: catalog/more-beauty-lip-balm-value.png
189. [Batch 10] Everyday Nourishing hand cream | كريم يدين مغذٍ يومي | ID: more-beauty-hand-cream-value | Save as: catalog/more-beauty-hand-cream-value.png
190. [Batch 10] Face moisturizer | مرطب للوجه | ID: lamsa-moisturizer | Save as: catalog/lamsa-moisturizer.png
191. [Batch 10] Fresh deodorant | مزيل عرق منعش | ID: lamsa-deodorant | Save as: catalog/lamsa-deodorant.png
192. [Batch 10] Fresh toothpaste | معجون أسنان منعش | ID: lamsa-toothpaste | Save as: catalog/lamsa-toothpaste.png
193. [Batch 10] Moisturizing soap, pack of 4 | صابون مرطب، 4 قطع | ID: lamsa-soap | Save as: catalog/lamsa-soap.png
194. [Batch 10] Plus Daily hair conditioner | بلسم شعر يومي بلس | ID: more-beauty-conditioner-plus | Save as: catalog/more-beauty-conditioner-plus.png
195. [Batch 10] Plus Detangling hair brush | فرشاة شعر لفك التشابك بلس | ID: more-beauty-hair-brush-plus | Save as: catalog/more-beauty-hair-brush-plus.png
196. [Batch 10] Plus Gentle face wash | غسول وجه لطيف بلس | ID: more-beauty-face-wash-plus | Save as: catalog/more-beauty-face-wash-plus.png
197. [Batch 10] Plus Hydrating body lotion | لوشن مرطب للجسم بلس | ID: more-beauty-body-lotion-plus | Save as: catalog/more-beauty-body-lotion-plus.png
198. [Batch 10] Plus Hydrating face mask | قناع وجه مرطب بلس | ID: more-beauty-face-mask-plus | Save as: catalog/more-beauty-face-mask-plus.png
199. [Batch 10] Plus Moisturizing lip balm | مرطب شفاه بلس | ID: more-beauty-lip-balm-plus | Save as: catalog/more-beauty-lip-balm-plus.png
200. [Batch 10] Plus Nourishing hand cream | كريم يدين مغذٍ بلس | ID: more-beauty-hand-cream-plus | Save as: catalog/more-beauty-hand-cream-plus.png
201. [Batch 11] Sunscreen SPF 50 | واقي شمس SPF 50 | ID: lamsa-sunscreen | Save as: catalog/lamsa-sunscreen.png
202. [Batch 11] Dishwashing liquid | سائل غسيل الصحون | ID: nathafa-dish | Save as: catalog/nathafa-dish.png
203. [Batch 11] Everyday Cleaning gloves | قفازات تنظيف يومي | ID: more-cleaning-rubber-gloves-value | Save as: catalog/more-cleaning-rubber-gloves-value.png
204. [Batch 11] Everyday Compact floor mop | ممسحة أرضيات يومي | ID: more-cleaning-mop-value | Save as: catalog/more-cleaning-mop-value.png
205. [Batch 11] Everyday Floor cleaner 1 L | منظف أرضيات 1 لتر يومي | ID: more-cleaning-floor-cleaner-value | Save as: catalog/more-cleaning-floor-cleaner-value.png
206. [Batch 11] Everyday Glass cleaner spray | بخاخ تنظيف الزجاج يومي | ID: more-cleaning-glass-cleaner-value | Save as: catalog/more-cleaning-glass-cleaner-value.png
207. [Batch 11] Everyday Indoor broom | مكنسة منزلية يومي | ID: more-cleaning-broom-value | Save as: catalog/more-cleaning-broom-value.png
208. [Batch 11] Everyday Microfiber cloth set | طقم مناشف مايكروفايبر يومي | ID: more-cleaning-microfiber-cloths-value | Save as: catalog/more-cleaning-microfiber-cloths-value.png
209. [Batch 11] Everyday Toilet cleaner | منظف المرحاض يومي | ID: more-cleaning-toilet-cleaner-value | Save as: catalog/more-cleaning-toilet-cleaner-value.png
210. [Batch 11] Kitchen sponges, pack of 6 | إسفنج مطبخ، 6 قطع | ID: nathafa-sponges | Save as: catalog/nathafa-sponges.png
211. [Batch 11] Laundry detergent 2 L | منظف ملابس 2 لتر | ID: nathafa-laundry | Save as: catalog/nathafa-laundry.png
212. [Batch 11] Multi-surface cleaner | منظف متعدد الأسطح | ID: nathafa-surface | Save as: catalog/nathafa-surface.png
213. [Batch 11] Paper towels, 4 rolls | مناشف ورقية، 4 لفات | ID: nathafa-towels | Save as: catalog/nathafa-towels.png
214. [Batch 11] Plus Cleaning gloves | قفازات تنظيف بلس | ID: more-cleaning-rubber-gloves-plus | Save as: catalog/more-cleaning-rubber-gloves-plus.png
215. [Batch 11] Plus Compact floor mop | ممسحة أرضيات بلس | ID: more-cleaning-mop-plus | Save as: catalog/more-cleaning-mop-plus.png
216. [Batch 11] Plus Floor cleaner 1 L | منظف أرضيات 1 لتر بلس | ID: more-cleaning-floor-cleaner-plus | Save as: catalog/more-cleaning-floor-cleaner-plus.png
217. [Batch 11] Plus Glass cleaner spray | بخاخ تنظيف الزجاج بلس | ID: more-cleaning-glass-cleaner-plus | Save as: catalog/more-cleaning-glass-cleaner-plus.png
218. [Batch 11] Plus Indoor broom | مكنسة منزلية بلس | ID: more-cleaning-broom-plus | Save as: catalog/more-cleaning-broom-plus.png
219. [Batch 11] Plus Microfiber cloth set | طقم مناشف مايكروفايبر بلس | ID: more-cleaning-microfiber-cloths-plus | Save as: catalog/more-cleaning-microfiber-cloths-plus.png
220. [Batch 11] Plus Toilet cleaner | منظف المرحاض بلس | ID: more-cleaning-toilet-cleaner-plus | Save as: catalog/more-cleaning-toilet-cleaner-plus.png
221. [Batch 12] Trash bags, 30 count | أكياس نفايات، 30 كيس | ID: nathafa-bags | Save as: catalog/nathafa-bags.png
222. [Batch 12] Baby diapers, 20 pack | حفاضات أطفال، 20 حبة | ID: khutwa-diapers | Save as: catalog/khutwa-diapers.png
223. [Batch 12] Baby feeding bottle | رضاعة أطفال | ID: khutwa-bottle | Save as: catalog/khutwa-bottle.png
224. [Batch 12] Baby moisturizing lotion | لوشن مرطب للأطفال | ID: khutwa-lotion | Save as: catalog/khutwa-lotion.png
225. [Batch 12] Everyday Baby feeding bowl | وعاء طعام أطفال يومي | ID: more-baby-food-bowl-value | Save as: catalog/more-baby-food-bowl-value.png
226. [Batch 12] Everyday Baby nail care kit | طقم عناية بأظافر الطفل يومي | ID: more-baby-nail-kit-value | Save as: catalog/more-baby-nail-kit-value.png
227. [Batch 12] Everyday Baby socks, 3 pairs | جوارب أطفال، 3 أزواج يومي | ID: more-baby-socks-value | Save as: catalog/more-baby-socks-value.png
228. [Batch 12] Everyday Hooded baby towel | منشفة أطفال بقبعة يومي | ID: more-baby-bath-towel-value | Save as: catalog/more-baby-bath-towel-value.png
229. [Batch 12] Everyday Light baby blanket | بطانية أطفال خفيفة يومي | ID: more-baby-blanket-value | Save as: catalog/more-baby-blanket-value.png
230. [Batch 12] Everyday Silicone baby teether | عضاضة أطفال سيليكون يومي | ID: more-baby-teether-value | Save as: catalog/more-baby-teether-value.png
231. [Batch 12] Everyday Soft baby bib | مريلة أطفال ناعمة يومي | ID: more-baby-bib-value | Save as: catalog/more-baby-bib-value.png
232. [Batch 12] Gentle baby shampoo | شامبو أطفال لطيف | ID: khutwa-shampoo | Save as: catalog/khutwa-shampoo.png
233. [Batch 12] Gentle baby wipes | مناديل أطفال لطيفة | ID: khutwa-wipes | Save as: catalog/khutwa-wipes.png
234. [Batch 12] Plus Baby feeding bowl | وعاء طعام أطفال بلس | ID: more-baby-food-bowl-plus | Save as: catalog/more-baby-food-bowl-plus.png
235. [Batch 12] Plus Baby nail care kit | طقم عناية بأظافر الطفل بلس | ID: more-baby-nail-kit-plus | Save as: catalog/more-baby-nail-kit-plus.png
236. [Batch 12] Plus Baby socks, 3 pairs | جوارب أطفال، 3 أزواج بلس | ID: more-baby-socks-plus | Save as: catalog/more-baby-socks-plus.png
237. [Batch 12] Plus Hooded baby towel | منشفة أطفال بقبعة بلس | ID: more-baby-bath-towel-plus | Save as: catalog/more-baby-bath-towel-plus.png
238. [Batch 12] Plus Light baby blanket | بطانية أطفال خفيفة بلس | ID: more-baby-blanket-plus | Save as: catalog/more-baby-blanket-plus.png
239. [Batch 12] Plus Silicone baby teether | عضاضة أطفال سيليكون بلس | ID: more-baby-teether-plus | Save as: catalog/more-baby-teether-plus.png
240. [Batch 12] Plus Soft baby bib | مريلة أطفال ناعمة بلس | ID: more-baby-bib-plus | Save as: catalog/more-baby-bib-plus.png
241. [Batch 13] Soft pacifier | لهاية ناعمة | ID: khutwa-pacifier | Save as: catalog/khutwa-pacifier.png
242. [Batch 13] Adjustable jump rope | حبل قفز قابل للتعديل | ID: nashat-rope | Save as: catalog/nashat-rope.png
243. [Batch 13] Everyday Breathable sports cap | قبعة رياضية يومي | ID: more-sports-cap-value | Save as: catalog/more-sports-cap-value.png
244. [Batch 13] Everyday Fitness foam roller | أسطوانة تمارين يومي | ID: more-sports-foam-roller-value | Save as: catalog/more-sports-foam-roller-value.png
245. [Batch 13] Everyday Light dumbbell pair | زوج دمبل خفيف يومي | ID: more-sports-dumbbells-value | Save as: catalog/more-sports-dumbbells-value.png
246. [Batch 13] Everyday Protein shaker bottle | قارورة خلط رياضية يومي | ID: more-sports-shaker-value | Save as: catalog/more-sports-shaker-value.png
247. [Batch 13] Everyday Sports socks, 3 pairs | جوارب رياضية، 3 أزواج يومي | ID: more-sports-socks-value | Save as: catalog/more-sports-socks-value.png
248. [Batch 13] Everyday Tennis balls, 3 pack | كرات تنس، 3 حبات يومي | ID: more-sports-tennis-balls-value | Save as: catalog/more-sports-tennis-balls-value.png
249. [Batch 13] Everyday Training gloves | قفازات تدريب يومي | ID: more-sports-gloves-value | Save as: catalog/more-sports-gloves-value.png
250. [Batch 13] Plus Breathable sports cap | قبعة رياضية بلس | ID: more-sports-cap-plus | Save as: catalog/more-sports-cap-plus.png
251. [Batch 13] Plus Fitness foam roller | أسطوانة تمارين بلس | ID: more-sports-foam-roller-plus | Save as: catalog/more-sports-foam-roller-plus.png
252. [Batch 13] Plus Light dumbbell pair | زوج دمبل خفيف بلس | ID: more-sports-dumbbells-plus | Save as: catalog/more-sports-dumbbells-plus.png
253. [Batch 13] Plus Protein shaker bottle | قارورة خلط رياضية بلس | ID: more-sports-shaker-plus | Save as: catalog/more-sports-shaker-plus.png
254. [Batch 13] Plus Sports socks, 3 pairs | جوارب رياضية، 3 أزواج بلس | ID: more-sports-socks-plus | Save as: catalog/more-sports-socks-plus.png
255. [Batch 13] Plus Tennis balls, 3 pack | كرات تنس، 3 حبات بلس | ID: more-sports-tennis-balls-plus | Save as: catalog/more-sports-tennis-balls-plus.png
256. [Batch 13] Plus Training gloves | قفازات تدريب بلس | ID: more-sports-gloves-plus | Save as: catalog/more-sports-gloves-plus.png
257. [Batch 13] Quick-dry sports towel | منشفة رياضية سريعة الجفاف | ID: nashat-towel | Save as: catalog/nashat-towel.png
258. [Batch 13] Resistance bands set | طقم أحزمة مقاومة | ID: nashat-bands | Save as: catalog/nashat-bands.png
259. [Batch 13] Sports water bottle | قارورة مياه رياضية | ID: nashat-bottle | Save as: catalog/nashat-bottle.png
260. [Batch 13] Training football | كرة قدم للتدريب | ID: nashat-football | Save as: catalog/nashat-football.png
261. [Batch 14] Yoga mat | حصيرة يوغا | ID: nashat-mat | Save as: catalog/nashat-mat.png
262. [Batch 14] Aluminium foil roll | لفة ورق ألمنيوم | ID: matbakh-foil | Save as: catalog/matbakh-foil.png
263. [Batch 14] Chopping board | لوح تقطيع | ID: matbakh-board | Save as: catalog/matbakh-board.png
264. [Batch 14] Coffee mugs, pair | كوبا قهوة | ID: matbakh-mugs | Save as: catalog/matbakh-mugs.png
265. [Batch 14] Everyday Chef kitchen knife | سكين طاهي يومي | ID: more-kitchen-knife-value | Save as: catalog/more-kitchen-knife-value.png
266. [Batch 14] Everyday Easy can opener | فتاحة علب يومي | ID: more-kitchen-can-opener-value | Save as: catalog/more-kitchen-can-opener-value.png
267. [Batch 14] Everyday Heat-resistant oven gloves | قفازات فرن مقاومة للحرارة يومي | ID: more-kitchen-oven-gloves-value | Save as: catalog/more-kitchen-oven-gloves-value.png
268. [Batch 14] Everyday Kitchen colander | مصفاة مطبخ يومي | ID: more-kitchen-colander-value | Save as: catalog/more-kitchen-colander-value.png
269. [Batch 14] Everyday Measuring cup set | طقم أكواب قياس يومي | ID: more-kitchen-measuring-cups-value | Save as: catalog/more-kitchen-measuring-cups-value.png
270. [Batch 14] Everyday Mixing bowl | وعاء خلط يومي | ID: more-kitchen-mixing-bowl-value | Save as: catalog/more-kitchen-mixing-bowl-value.png
271. [Batch 14] Everyday Silicone spatula | ملعقة سيليكون يومي | ID: more-kitchen-spatula-value | Save as: catalog/more-kitchen-spatula-value.png
272. [Batch 14] Food storage boxes, set of 5 | علب حفظ طعام، طقم 5 | ID: matbakh-boxes | Save as: catalog/matbakh-boxes.png
273. [Batch 14] Kitchen tongs | ملقط مطبخ | ID: matbakh-tongs | Save as: catalog/matbakh-tongs.png
274. [Batch 14] Plus Chef kitchen knife | سكين طاهي بلس | ID: more-kitchen-knife-plus | Save as: catalog/more-kitchen-knife-plus.png
275. [Batch 14] Plus Easy can opener | فتاحة علب بلس | ID: more-kitchen-can-opener-plus | Save as: catalog/more-kitchen-can-opener-plus.png
276. [Batch 14] Plus Heat-resistant oven gloves | قفازات فرن مقاومة للحرارة بلس | ID: more-kitchen-oven-gloves-plus | Save as: catalog/more-kitchen-oven-gloves-plus.png
277. [Batch 14] Plus Kitchen colander | مصفاة مطبخ بلس | ID: more-kitchen-colander-plus | Save as: catalog/more-kitchen-colander-plus.png
278. [Batch 14] Plus Measuring cup set | طقم أكواب قياس بلس | ID: more-kitchen-measuring-cups-plus | Save as: catalog/more-kitchen-measuring-cups-plus.png
279. [Batch 14] Plus Mixing bowl | وعاء خلط بلس | ID: more-kitchen-mixing-bowl-plus | Save as: catalog/more-kitchen-mixing-bowl-plus.png
280. [Batch 14] Plus Silicone spatula | ملعقة سيليكون بلس | ID: more-kitchen-spatula-plus | Save as: catalog/more-kitchen-spatula-plus.png
281. [Batch 15] Vegetable peeler | مقشرة خضار | ID: matbakh-peeler | Save as: catalog/matbakh-peeler.png
282. [Batch 15] Everyday Compact travel umbrella | مظلة سفر صغيرة يومي | ID: more-travel-umbrella-value | Save as: catalog/more-travel-umbrella-value.png
283. [Batch 15] Everyday Digital luggage scale | ميزان حقائب رقمي يومي | ID: more-travel-luggage-scale-value | Save as: catalog/more-travel-luggage-scale-value.png
284. [Batch 15] Everyday Luggage tag set | طقم بطاقات حقائب يومي | ID: more-travel-luggage-tag-value | Save as: catalog/more-travel-luggage-tag-value.png
285. [Batch 15] Everyday Packing cube set | طقم منظمات حقيبة سفر يومي | ID: more-travel-packing-cubes-value | Save as: catalog/more-travel-packing-cubes-value.png
286. [Batch 15] Everyday Travel cable pouch | حافظة أسلاك للسفر يومي | ID: more-travel-cable-pouch-value | Save as: catalog/more-travel-cable-pouch-value.png
287. [Batch 15] Everyday Travel document wallet | حافظة وثائق سفر يومي | ID: more-travel-document-wallet-value | Save as: catalog/more-travel-document-wallet-value.png
288. [Batch 15] Everyday Travel shoe bag | حقيبة أحذية للسفر يومي | ID: more-travel-shoe-bag-value | Save as: catalog/more-travel-shoe-bag-value.png
289. [Batch 15] Passport holder | حافظة جواز سفر | ID: rihla-passport | Save as: catalog/rihla-passport.png
290. [Batch 15] Plus Compact travel umbrella | مظلة سفر صغيرة بلس | ID: more-travel-umbrella-plus | Save as: catalog/more-travel-umbrella-plus.png
291. [Batch 15] Plus Digital luggage scale | ميزان حقائب رقمي بلس | ID: more-travel-luggage-scale-plus | Save as: catalog/more-travel-luggage-scale-plus.png
292. [Batch 15] Plus Luggage tag set | طقم بطاقات حقائب بلس | ID: more-travel-luggage-tag-plus | Save as: catalog/more-travel-luggage-tag-plus.png
293. [Batch 15] Plus Packing cube set | طقم منظمات حقيبة سفر بلس | ID: more-travel-packing-cubes-plus | Save as: catalog/more-travel-packing-cubes-plus.png
294. [Batch 15] Plus Travel cable pouch | حافظة أسلاك للسفر بلس | ID: more-travel-cable-pouch-plus | Save as: catalog/more-travel-cable-pouch-plus.png
295. [Batch 15] Plus Travel document wallet | حافظة وثائق سفر بلس | ID: more-travel-document-wallet-plus | Save as: catalog/more-travel-document-wallet-plus.png
296. [Batch 15] Plus Travel shoe bag | حقيبة أحذية للسفر بلس | ID: more-travel-shoe-bag-plus | Save as: catalog/more-travel-shoe-bag-plus.png
297. [Batch 15] Soft sleep mask | قناع نوم ناعم | ID: rihla-mask | Save as: catalog/rihla-mask.png
298. [Batch 15] Travel bottle set | طقم عبوات سفر | ID: rihla-bottles | Save as: catalog/rihla-bottles.png
299. [Batch 15] Travel neck pillow | وسادة رقبة للسفر | ID: rihla-pillow | Save as: catalog/rihla-pillow.png
300. [Batch 15] TSA luggage lock | قفل حقيبة سفر TSA | ID: rihla-lock | Save as: catalog/rihla-lock.png
301. [Batch 16] Universal travel adapter | محول سفر عالمي | ID: rihla-adapter | Save as: catalog/rihla-adapter.png
302. [Batch 16] Everyday Butter croissant | كرواسون بالزبدة يومي | ID: more-bakery-croissant-value | Save as: catalog/more-bakery-croissant-value.png
303. [Batch 16] Everyday Chocolate muffin | مافن شوكولاتة يومي | ID: more-bakery-muffin-value | Save as: catalog/more-bakery-muffin-value.png
304. [Batch 16] Everyday Cinnamon roll | لفافة قرفة يومي | ID: more-bakery-cinnamon-roll-value | Save as: catalog/more-bakery-cinnamon-roll-value.png
305. [Batch 16] Everyday Fresh baguette | خبز باغيت طازج يومي | ID: more-bakery-baguette-value | Save as: catalog/more-bakery-baguette-value.png
306. [Batch 16] Everyday Fresh mini pie | فطيرة صغيرة طازجة يومي | ID: more-bakery-mini-pie-value | Save as: catalog/more-bakery-mini-pie-value.png
307. [Batch 16] Everyday Glazed donut | دونات مزججة يومي | ID: more-bakery-donut-value | Save as: catalog/more-bakery-donut-value.png
308. [Batch 16] Everyday Whole wheat bread | خبز بر كامل يومي | ID: more-bakery-brown-bread-value | Save as: catalog/more-bakery-brown-bread-value.png
309. [Batch 16] Plus Butter croissant | كرواسون بالزبدة بلس | ID: more-bakery-croissant-plus | Save as: catalog/more-bakery-croissant-plus.png
310. [Batch 16] Plus Chocolate muffin | مافن شوكولاتة بلس | ID: more-bakery-muffin-plus | Save as: catalog/more-bakery-muffin-plus.png
311. [Batch 16] Plus Cinnamon roll | لفافة قرفة بلس | ID: more-bakery-cinnamon-roll-plus | Save as: catalog/more-bakery-cinnamon-roll-plus.png
312. [Batch 16] Plus Fresh baguette | خبز باغيت طازج بلس | ID: more-bakery-baguette-plus | Save as: catalog/more-bakery-baguette-plus.png
313. [Batch 16] Plus Fresh mini pie | فطيرة صغيرة طازجة بلس | ID: more-bakery-mini-pie-plus | Save as: catalog/more-bakery-mini-pie-plus.png
314. [Batch 16] Plus Glazed donut | دونات مزججة بلس | ID: more-bakery-donut-plus | Save as: catalog/more-bakery-donut-plus.png
315. [Batch 16] Plus Whole wheat bread | خبز بر كامل بلس | ID: more-bakery-brown-bread-plus | Save as: catalog/more-bakery-brown-bread-plus.png
316. [Batch 16] Everyday Apple juice 1 L | عصير تفاح 1 لتر يومي | ID: more-beverages-apple-juice-value | Save as: catalog/more-beverages-apple-juice-value.png
317. [Batch 16] Everyday Cold brew coffee | قهوة باردة يومي | ID: more-beverages-coffee-value | Save as: catalog/more-beverages-coffee-value.png
318. [Batch 16] Everyday Energy drink | مشروب طاقة يومي | ID: more-beverages-energy-drink-value | Save as: catalog/more-beverages-energy-drink-value.png
319. [Batch 16] Everyday Fresh lemonade | ليمونادة طازجة يومي | ID: more-beverages-lemonade-value | Save as: catalog/more-beverages-lemonade-value.png
320. [Batch 16] Everyday Orange juice 1 L | عصير برتقال 1 لتر يومي | ID: more-beverages-orange-juice-value | Save as: catalog/more-beverages-orange-juice-value.png
321. [Batch 17] Everyday Peach iced tea | شاي مثلج بالخوخ يومي | ID: more-beverages-iced-tea-value | Save as: catalog/more-beverages-iced-tea-value.png
322. [Batch 17] Everyday Sparkling water, 6 pack | مياه غازية، 6 حبات يومي | ID: more-beverages-sparkling-water-value | Save as: catalog/more-beverages-sparkling-water-value.png
323. [Batch 17] Plus Apple juice 1 L | عصير تفاح 1 لتر بلس | ID: more-beverages-apple-juice-plus | Save as: catalog/more-beverages-apple-juice-plus.png
324. [Batch 17] Plus Cold brew coffee | قهوة باردة بلس | ID: more-beverages-coffee-plus | Save as: catalog/more-beverages-coffee-plus.png
325. [Batch 17] Plus Energy drink | مشروب طاقة بلس | ID: more-beverages-energy-drink-plus | Save as: catalog/more-beverages-energy-drink-plus.png
326. [Batch 17] Plus Fresh lemonade | ليمونادة طازجة بلس | ID: more-beverages-lemonade-plus | Save as: catalog/more-beverages-lemonade-plus.png
327. [Batch 17] Plus Orange juice 1 L | عصير برتقال 1 لتر بلس | ID: more-beverages-orange-juice-plus | Save as: catalog/more-beverages-orange-juice-plus.png
328. [Batch 17] Plus Peach iced tea | شاي مثلج بالخوخ بلس | ID: more-beverages-iced-tea-plus | Save as: catalog/more-beverages-iced-tea-plus.png
329. [Batch 17] Plus Sparkling water, 6 pack | مياه غازية، 6 حبات بلس | ID: more-beverages-sparkling-water-plus | Save as: catalog/more-beverages-sparkling-water-plus.png
330. [Batch 17] Everyday Chocolate cookies | بسكويت شوكولاتة يومي | ID: more-snacks-cookies-value | Save as: catalog/more-snacks-cookies-value.png
331. [Batch 17] Everyday Dried fruit mix | فواكه مجففة مشكلة يومي | ID: more-snacks-dried-fruit-value | Save as: catalog/more-snacks-dried-fruit-value.png
332. [Batch 17] Everyday Granola bars, 6 pack | ألواح جرانولا، 6 حبات يومي | ID: more-snacks-granola-bars-value | Save as: catalog/more-snacks-granola-bars-value.png
333. [Batch 17] Everyday Microwave popcorn | فشار للميكروويف يومي | ID: more-snacks-popcorn-value | Save as: catalog/more-snacks-popcorn-value.png
334. [Batch 17] Everyday Potato chips | رقائق بطاطس يومي | ID: more-snacks-potato-chips-value | Save as: catalog/more-snacks-potato-chips-value.png
335. [Batch 17] Everyday Roasted mixed nuts | مكسرات مشكلة محمصة يومي | ID: more-snacks-mixed-nuts-value | Save as: catalog/more-snacks-mixed-nuts-value.png
336. [Batch 17] Everyday Savory crackers | مقرمشات مالحة يومي | ID: more-snacks-crackers-value | Save as: catalog/more-snacks-crackers-value.png
337. [Batch 17] Plus Chocolate cookies | بسكويت شوكولاتة بلس | ID: more-snacks-cookies-plus | Save as: catalog/more-snacks-cookies-plus.png
338. [Batch 17] Plus Dried fruit mix | فواكه مجففة مشكلة بلس | ID: more-snacks-dried-fruit-plus | Save as: catalog/more-snacks-dried-fruit-plus.png
339. [Batch 17] Plus Granola bars, 6 pack | ألواح جرانولا، 6 حبات بلس | ID: more-snacks-granola-bars-plus | Save as: catalog/more-snacks-granola-bars-plus.png
340. [Batch 17] Plus Microwave popcorn | فشار للميكروويف بلس | ID: more-snacks-popcorn-plus | Save as: catalog/more-snacks-popcorn-plus.png
341. [Batch 18] Plus Potato chips | رقائق بطاطس بلس | ID: more-snacks-potato-chips-plus | Save as: catalog/more-snacks-potato-chips-plus.png
342. [Batch 18] Plus Roasted mixed nuts | مكسرات مشكلة محمصة بلس | ID: more-snacks-mixed-nuts-plus | Save as: catalog/more-snacks-mixed-nuts-plus.png
343. [Batch 18] Plus Savory crackers | مقرمشات مالحة بلس | ID: more-snacks-crackers-plus | Save as: catalog/more-snacks-crackers-plus.png
344. [Batch 18] Everyday Classic baseball cap | قبعة كلاسيكية يومي | ID: more-fashion-cap-value | Save as: catalog/more-fashion-cap-value.png
345. [Batch 18] Everyday Classic everyday belt | حزام يومي كلاسيكي يومي | ID: more-fashion-belt-value | Save as: catalog/more-fashion-belt-value.png
346. [Batch 18] Everyday Comfort house slippers | شبشب منزلي مريح يومي | ID: more-fashion-slippers-value | Save as: catalog/more-fashion-slippers-value.png
347. [Batch 18] Everyday Everyday cotton T-shirt | قميص قطني يومي يومي | ID: more-fashion-tshirt-value | Save as: catalog/more-fashion-tshirt-value.png
348. [Batch 18] Everyday Everyday socks, 3 pairs | جوارب يومية، 3 أزواج يومي | ID: more-fashion-socks-value | Save as: catalog/more-fashion-socks-value.png
349. [Batch 18] Everyday Lightweight scarf | وشاح خفيف يومي | ID: more-fashion-scarf-value | Save as: catalog/more-fashion-scarf-value.png
350. [Batch 18] Everyday Reusable canvas tote | حقيبة قماشية يومي | ID: more-fashion-tote-value | Save as: catalog/more-fashion-tote-value.png
351. [Batch 18] Plus Classic baseball cap | قبعة كلاسيكية بلس | ID: more-fashion-cap-plus | Save as: catalog/more-fashion-cap-plus.png
352. [Batch 18] Plus Classic everyday belt | حزام يومي كلاسيكي بلس | ID: more-fashion-belt-plus | Save as: catalog/more-fashion-belt-plus.png
353. [Batch 18] Plus Comfort house slippers | شبشب منزلي مريح بلس | ID: more-fashion-slippers-plus | Save as: catalog/more-fashion-slippers-plus.png
354. [Batch 18] Plus Everyday cotton T-shirt | قميص قطني يومي بلس | ID: more-fashion-tshirt-plus | Save as: catalog/more-fashion-tshirt-plus.png
355. [Batch 18] Plus Everyday socks, 3 pairs | جوارب يومية، 3 أزواج بلس | ID: more-fashion-socks-plus | Save as: catalog/more-fashion-socks-plus.png
356. [Batch 18] Plus Lightweight scarf | وشاح خفيف بلس | ID: more-fashion-scarf-plus | Save as: catalog/more-fashion-scarf-plus.png
357. [Batch 18] Plus Reusable canvas tote | حقيبة قماشية بلس | ID: more-fashion-tote-plus | Save as: catalog/more-fashion-tote-plus.png
358. [Batch 18] Everyday Bestselling novel | رواية رائجة يومي | ID: more-books-novel-value | Save as: catalog/more-books-novel-value.png
359. [Batch 18] Everyday Business essentials book | كتاب أساسيات الأعمال يومي | ID: more-books-business-value | Save as: catalog/more-books-business-value.png
360. [Batch 18] Everyday Children's story collection | مجموعة قصص أطفال يومي | ID: more-books-kids-stories-value | Save as: catalog/more-books-kids-stories-value.png
361. [Batch 19] Everyday Creative coloring book | كتاب تلوين إبداعي يومي | ID: more-books-coloring-book-value | Save as: catalog/more-books-coloring-book-value.png
362. [Batch 19] Everyday Everyday cookbook | كتاب طبخ يومي يومي | ID: more-books-cookbook-value | Save as: catalog/more-books-cookbook-value.png
363. [Batch 19] Everyday Personal development guide | دليل تطوير الذات يومي | ID: more-books-self-development-value | Save as: catalog/more-books-self-development-value.png
364. [Batch 19] Everyday Saudi travel guide | دليل السفر في السعودية يومي | ID: more-books-travel-guide-value | Save as: catalog/more-books-travel-guide-value.png
365. [Batch 19] Plus Bestselling novel | رواية رائجة بلس | ID: more-books-novel-plus | Save as: catalog/more-books-novel-plus.png
366. [Batch 19] Plus Business essentials book | كتاب أساسيات الأعمال بلس | ID: more-books-business-plus | Save as: catalog/more-books-business-plus.png
367. [Batch 19] Plus Children's story collection | مجموعة قصص أطفال بلس | ID: more-books-kids-stories-plus | Save as: catalog/more-books-kids-stories-plus.png
368. [Batch 19] Plus Creative coloring book | كتاب تلوين إبداعي بلس | ID: more-books-coloring-book-plus | Save as: catalog/more-books-coloring-book-plus.png
369. [Batch 19] Plus Everyday cookbook | كتاب طبخ يومي بلس | ID: more-books-cookbook-plus | Save as: catalog/more-books-cookbook-plus.png
370. [Batch 19] Plus Personal development guide | دليل تطوير الذات بلس | ID: more-books-self-development-plus | Save as: catalog/more-books-self-development-plus.png
371. [Batch 19] Plus Saudi travel guide | دليل السفر في السعودية بلس | ID: more-books-travel-guide-plus | Save as: catalog/more-books-travel-guide-plus.png
372. [Batch 19] Everyday Compact watering can | مرش ماء صغير يومي | ID: more-gardening-watering-can-value | Save as: catalog/more-gardening-watering-can-value.png
373. [Batch 19] Everyday Garden pruning shears | مقص تقليم يومي | ID: more-gardening-pruner-value | Save as: catalog/more-gardening-pruner-value.png
374. [Batch 19] Everyday Gardening gloves | قفازات زراعة يومي | ID: more-gardening-garden-gloves-value | Save as: catalog/more-gardening-garden-gloves-value.png
375. [Batch 19] Everyday Herb seed collection | مجموعة بذور أعشاب يومي | ID: more-gardening-seed-pack-value | Save as: catalog/more-gardening-seed-pack-value.png
376. [Batch 19] Everyday Indoor plant food | غذاء نباتات داخلية يومي | ID: more-gardening-plant-food-value | Save as: catalog/more-gardening-plant-food-value.png
377. [Batch 19] Everyday Indoor plant pot | أصيص نبات داخلي يومي | ID: more-gardening-plant-pot-value | Save as: catalog/more-gardening-plant-pot-value.png
378. [Batch 19] Everyday Potting soil 5 L | تربة زراعية 5 لتر يومي | ID: more-gardening-potting-soil-value | Save as: catalog/more-gardening-potting-soil-value.png
379. [Batch 19] Plus Compact watering can | مرش ماء صغير بلس | ID: more-gardening-watering-can-plus | Save as: catalog/more-gardening-watering-can-plus.png
380. [Batch 19] Plus Garden pruning shears | مقص تقليم بلس | ID: more-gardening-pruner-plus | Save as: catalog/more-gardening-pruner-plus.png
381. [Batch 20] Plus Gardening gloves | قفازات زراعة بلس | ID: more-gardening-garden-gloves-plus | Save as: catalog/more-gardening-garden-gloves-plus.png
382. [Batch 20] Plus Herb seed collection | مجموعة بذور أعشاب بلس | ID: more-gardening-seed-pack-plus | Save as: catalog/more-gardening-seed-pack-plus.png
383. [Batch 20] Plus Indoor plant food | غذاء نباتات داخلية بلس | ID: more-gardening-plant-food-plus | Save as: catalog/more-gardening-plant-food-plus.png
384. [Batch 20] Plus Indoor plant pot | أصيص نبات داخلي بلس | ID: more-gardening-plant-pot-plus | Save as: catalog/more-gardening-plant-pot-plus.png
385. [Batch 20] Plus Potting soil 5 L | تربة زراعية 5 لتر بلس | ID: more-gardening-potting-soil-plus | Save as: catalog/more-gardening-potting-soil-plus.png
386. [Batch 20] Everyday Hex key set | طقم مفاتيح سداسية يومي | ID: more-tools-hex-keys-value | Save as: catalog/more-tools-hex-keys-value.png
387. [Batch 20] Everyday Household hammer | مطرقة منزلية يومي | ID: more-tools-hammer-value | Save as: catalog/more-tools-hammer-value.png
388. [Batch 20] Everyday LED work flashlight | مصباح عمل LED يومي | ID: more-tools-flashlight-value | Save as: catalog/more-tools-flashlight-value.png
389. [Batch 20] Everyday Multipurpose pliers | كماشة متعددة الاستخدام يومي | ID: more-tools-pliers-value | Save as: catalog/more-tools-pliers-value.png
390. [Batch 20] Everyday Safety utility knife | سكين أدوات آمن يومي | ID: more-tools-utility-knife-value | Save as: catalog/more-tools-utility-knife-value.png
391. [Batch 20] Everyday Screwdriver set | طقم مفكات يومي | ID: more-tools-screwdriver-value | Save as: catalog/more-tools-screwdriver-value.png
392. [Batch 20] Everyday Tape measure 5 m | شريط قياس 5 متر يومي | ID: more-tools-tape-measure-value | Save as: catalog/more-tools-tape-measure-value.png
393. [Batch 20] Plus Hex key set | طقم مفاتيح سداسية بلس | ID: more-tools-hex-keys-plus | Save as: catalog/more-tools-hex-keys-plus.png
394. [Batch 20] Plus Household hammer | مطرقة منزلية بلس | ID: more-tools-hammer-plus | Save as: catalog/more-tools-hammer-plus.png
395. [Batch 20] Plus LED work flashlight | مصباح عمل LED بلس | ID: more-tools-flashlight-plus | Save as: catalog/more-tools-flashlight-plus.png
396. [Batch 20] Plus Multipurpose pliers | كماشة متعددة الاستخدام بلس | ID: more-tools-pliers-plus | Save as: catalog/more-tools-pliers-plus.png
397. [Batch 20] Plus Safety utility knife | سكين أدوات آمن بلس | ID: more-tools-utility-knife-plus | Save as: catalog/more-tools-utility-knife-plus.png
398. [Batch 20] Plus Screwdriver set | طقم مفكات بلس | ID: more-tools-screwdriver-plus | Save as: catalog/more-tools-screwdriver-plus.png
399. [Batch 20] Plus Tape measure 5 m | شريط قياس 5 متر بلس | ID: more-tools-tape-measure-plus | Save as: catalog/more-tools-tape-measure-plus.png
400. [Batch 20] Everyday Comfort mouse pad | لوحة فأرة مريحة يومي | ID: more-office-mouse-pad-value | Save as: catalog/more-office-mouse-pad-value.png
401. [Batch 21] Everyday Copy paper, 500 sheets | ورق تصوير، 500 ورقة يومي | ID: more-office-copy-paper-value | Save as: catalog/more-office-copy-paper-value.png
402. [Batch 21] Everyday Desk organizer | منظم مكتب يومي | ID: more-office-desk-organizer-value | Save as: catalog/more-office-desk-organizer-value.png
403. [Batch 21] Everyday Desktop whiteboard | سبورة مكتبية يومي | ID: more-office-whiteboard-value | Save as: catalog/more-office-whiteboard-value.png
404. [Batch 21] Everyday Document file box | صندوق ملفات يومي | ID: more-office-file-box-value | Save as: catalog/more-office-file-box-value.png
405. [Batch 21] Everyday Office label roll | لفة ملصقات مكتبية يومي | ID: more-office-label-roll-value | Save as: catalog/more-office-label-roll-value.png
406. [Batch 21] Everyday Stackable letter tray | حامل أوراق قابل للتكديس يومي | ID: more-office-letter-tray-value | Save as: catalog/more-office-letter-tray-value.png
407. [Batch 21] Plus Comfort mouse pad | لوحة فأرة مريحة بلس | ID: more-office-mouse-pad-plus | Save as: catalog/more-office-mouse-pad-plus.png
408. [Batch 21] Plus Copy paper, 500 sheets | ورق تصوير، 500 ورقة بلس | ID: more-office-copy-paper-plus | Save as: catalog/more-office-copy-paper-plus.png
409. [Batch 21] Plus Desk organizer | منظم مكتب بلس | ID: more-office-desk-organizer-plus | Save as: catalog/more-office-desk-organizer-plus.png
410. [Batch 21] Plus Desktop whiteboard | سبورة مكتبية بلس | ID: more-office-whiteboard-plus | Save as: catalog/more-office-whiteboard-plus.png
411. [Batch 21] Plus Document file box | صندوق ملفات بلس | ID: more-office-file-box-plus | Save as: catalog/more-office-file-box-plus.png
412. [Batch 21] Plus Office label roll | لفة ملصقات مكتبية بلس | ID: more-office-label-roll-plus | Save as: catalog/more-office-label-roll-plus.png
413. [Batch 21] Plus Stackable letter tray | حامل أوراق قابل للتكديس بلس | ID: more-office-letter-tray-plus | Save as: catalog/more-office-letter-tray-plus.png
