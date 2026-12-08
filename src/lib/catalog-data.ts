import type { Product, Store } from "@/lib/types";

export const VERIFIED_STORES: Store[] = [
  {
    "id": "bun",
    "name": {
      "en": "Camel Step Roasters",
      "ar": "محمصة خطوة جمل"
    },
    "area": {
      "en": "Al Olaya, All Over Saudi Arabia",
      "ar": "العليا، جميع أنحاء السعودية"
    },
    "rating": 4.9,
    "reviewCount": 412,
    "distanceKm": 1.8,
    "deliveryMinMinutes": 20,
    "deliveryMaxMinutes": 35,
    "categories": [
      "coffee"
    ],
    "isOpen": true,
    "reliability": 0.98,
    "retailerDomain": "camelstep.com",
    "websiteUrl": "https://camelstep.com",
    "isVerifiedStore": true
  },
  {
    "id": "tamr",
    "name": {
      "en": "Al-Emtyaz Dates",
      "ar": "تمور الامتياز"
    },
    "area": {
      "en": "Al Muruj, All Over Saudi Arabia",
      "ar": "المروج، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 286,
    "distanceKm": 2.1,
    "deliveryMinMinutes": 20,
    "deliveryMaxMinutes": 35,
    "categories": [
      "sweets",
      "groceries"
    ],
    "isOpen": true,
    "reliability": 0.96,
    "retailerDomain": "alemtyaz.com.sa",
    "websiteUrl": "https://alemtyaz.com.sa",
    "isVerifiedStore": true
  },
  {
    "id": "nakheel",
    "name": {
      "en": "Mazare Farms",
      "ar": "مزارع"
    },
    "area": {
      "en": "Al Malqa, All Over Saudi Arabia",
      "ar": "الملقا، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 194,
    "distanceKm": 3.4,
    "deliveryMinMinutes": 25,
    "deliveryMaxMinutes": 40,
    "categories": [
      "sweets"
    ],
    "isOpen": true,
    "reliability": 0.95,
    "retailerDomain": "mazare.sa",
    "websiteUrl": "https://www.mazare.sa",
    "isVerifiedStore": true
  },
  {
    "id": "salla",
    "name": {
      "en": "Oil & Honey",
      "ar": "زيت وعسل"
    },
    "area": {
      "en": "Al Sahafa, All Over Saudi Arabia",
      "ar": "الصحافة، جميع أنحاء السعودية"
    },
    "rating": 4.7,
    "reviewCount": 238,
    "distanceKm": 2.7,
    "deliveryMinMinutes": 22,
    "deliveryMaxMinutes": 38,
    "categories": [
      "groceries"
    ],
    "isOpen": true,
    "reliability": 0.94,
    "retailerDomain": "oil-and-honey.com",
    "websiteUrl": "https://oil-and-honey.com",
    "isVerifiedStore": true
  },
  {
    "id": "farah",
    "name": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "area": {
      "en": "Al Tahlia, Jeddah & All Over Saudi Arabia",
      "ar": "التحلية، جدة وجميع أنحاء السعودية"
    },
    "rating": 4.9,
    "reviewCount": 355,
    "distanceKm": 1.9,
    "deliveryMinMinutes": 18,
    "deliveryMaxMinutes": 32,
    "categories": [
      "sweets",
      "gifts"
    ],
    "isOpen": true,
    "reliability": 0.98,
    "retailerDomain": "hala-leonidas.com",
    "websiteUrl": "https://hala-leonidas.com",
    "isVerifiedStore": true
  },
  {
    "id": "watar",
    "name": {
      "en": "Lines Store",
      "ar": "متجر لاينز"
    },
    "area": {
      "en": "Al Sulimaniyah, All Over Saudi Arabia",
      "ar": "السليمانية، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 318,
    "distanceKm": 2.3,
    "deliveryMinMinutes": 20,
    "deliveryMaxMinutes": 35,
    "categories": [
      "mobile-accessories",
      "audio",
      "car"
    ],
    "isOpen": true,
    "reliability": 0.96,
    "retailerDomain": "linesstoresa.com",
    "websiteUrl": "https://linesstoresa.com",
    "isVerifiedStore": true
  },
  {
    "id": "noor",
    "name": {
      "en": "Mirsal Telecom",
      "ar": "مرسال للاتصالات"
    },
    "area": {
      "en": "Al Rawdah, Jeddah & All Over Saudi Arabia",
      "ar": "الروضة، جدة وجميع أنحاء السعودية"
    },
    "rating": 4.7,
    "reviewCount": 274,
    "distanceKm": 2.9,
    "deliveryMinMinutes": 22,
    "deliveryMaxMinutes": 38,
    "categories": [
      "mobile-accessories",
      "audio",
      "tech",
      "watches"
    ],
    "isOpen": true,
    "reliability": 0.95,
    "retailerDomain": "mirsal2200.com",
    "websiteUrl": "https://mirsal2200.com",
    "isVerifiedStore": true
  },
  {
    "id": "pixel",
    "name": {
      "en": "InfiniArc Saudi Arabia",
      "ar": "إنفيني آرك السعودية"
    },
    "area": {
      "en": "Al Yasmin, All Over Saudi Arabia",
      "ar": "الياسمين، جميع أنحاء السعودية"
    },
    "rating": 4.9,
    "reviewCount": 389,
    "distanceKm": 3.1,
    "deliveryMinMinutes": 25,
    "deliveryMaxMinutes": 42,
    "categories": [
      "gaming",
      "tech",
      "audio"
    ],
    "isOpen": true,
    "reliability": 0.97,
    "retailerDomain": "infiniarc.com",
    "websiteUrl": "https://www.infiniarc.com",
    "isVerifiedStore": true
  },
  {
    "id": "shifa",
    "name": {
      "en": "Care Zone Pharmacy",
      "ar": "صيدلية منطقة العناية"
    },
    "area": {
      "en": "Al Nakheel, All Over Saudi Arabia",
      "ar": "النخيل، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 441,
    "distanceKm": 1.5,
    "deliveryMinMinutes": 15,
    "deliveryMaxMinutes": 28,
    "categories": [
      "pharmacy",
      "supplements",
      "beauty"
    ],
    "isOpen": true,
    "reliability": 0.98,
    "retailerDomain": "carezone.sa",
    "websiteUrl": "https://carezone.sa",
    "isVerifiedStore": true
  },
  {
    "id": "lamsa",
    "name": {
      "en": "Awatlt Jamalik",
      "ar": "آوت لت جمالِك"
    },
    "area": {
      "en": "Al Woroud, All Over Saudi Arabia",
      "ar": "الورود، جميع أنحاء السعودية"
    },
    "rating": 4.7,
    "reviewCount": 263,
    "distanceKm": 2.4,
    "deliveryMinMinutes": 20,
    "deliveryMaxMinutes": 35,
    "categories": [
      "beauty",
      "baby"
    ],
    "isOpen": true,
    "reliability": 0.94,
    "retailerDomain": "awatltjamalik.com",
    "websiteUrl": "https://awatltjamalik.com",
    "isVerifiedStore": true
  },
  {
    "id": "bayt",
    "name": {
      "en": "IKEA Saudi Arabia",
      "ar": "ايكيا السعودية"
    },
    "area": {
      "en": "Al Ghadeer, All Over Saudi Arabia",
      "ar": "الغدير، جميع أنحاء السعودية"
    },
    "rating": 4.9,
    "reviewCount": 620,
    "distanceKm": 4.2,
    "deliveryMinMinutes": 30,
    "deliveryMaxMinutes": 45,
    "categories": [
      "home",
      "kitchen"
    ],
    "isOpen": true,
    "reliability": 0.99,
    "retailerDomain": "ikea.com/sa",
    "websiteUrl": "https://www.ikea.com/sa/en/",
    "isVerifiedStore": true
  },
  {
    "id": "diyafa",
    "name": {
      "en": "Al-Rraqia Hospitality",
      "ar": "احتياجتي الراقية"
    },
    "area": {
      "en": "Al Mursalat, All Over Saudi Arabia",
      "ar": "المرسلات، جميع أنحاء السعودية"
    },
    "rating": 4.6,
    "reviewCount": 147,
    "distanceKm": 3,
    "deliveryMinMinutes": 25,
    "deliveryMaxMinutes": 40,
    "categories": [
      "hospitality",
      "kitchen"
    ],
    "isOpen": true,
    "reliability": 0.92,
    "retailerDomain": "aihtiajati-alrraqia.zid.store",
    "websiteUrl": "https://aihtiajati-alrraqia.zid.store",
    "isVerifiedStore": true
  },
  {
    "id": "taib",
    "name": {
      "en": "Assrw Al-Oud",
      "ar": "عصر العود"
    },
    "area": {
      "en": "Al Diriyah, All Over Saudi Arabia",
      "ar": "الدرعية، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 162,
    "distanceKm": 3.8,
    "deliveryMinMinutes": 25,
    "deliveryMaxMinutes": 40,
    "categories": [
      "perfume",
      "gifts"
    ],
    "isOpen": true,
    "reliability": 0.94,
    "retailerDomain": "assrwllawd.zid.store",
    "websiteUrl": "https://assrwllawd.zid.store",
    "isVerifiedStore": true
  },
  {
    "id": "qalam",
    "name": {
      "en": "SmartBuy Stationery",
      "ar": "سمارت باي للقرطاسية"
    },
    "area": {
      "en": "Al Malaz, All Over Saudi Arabia",
      "ar": "الملز، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 229,
    "distanceKm": 2.5,
    "deliveryMinMinutes": 20,
    "deliveryMaxMinutes": 34,
    "categories": [
      "stationery",
      "school"
    ],
    "isOpen": true,
    "reliability": 0.95,
    "retailerDomain": "smartbuy.sa",
    "websiteUrl": "https://smartbuy.sa",
    "isVerifiedStore": true
  },
  {
    "id": "rafiq",
    "name": {
      "en": "Aleef Pet Store",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "area": {
      "en": "Hittin, All Over Saudi Arabia",
      "ar": "حطين، جميع أنحاء السعودية"
    },
    "rating": 4.8,
    "reviewCount": 204,
    "distanceKm": 3.2,
    "deliveryMinMinutes": 24,
    "deliveryMaxMinutes": 38,
    "categories": [
      "pets"
    ],
    "isOpen": true,
    "reliability": 0.96,
    "retailerDomain": "aleef.com",
    "websiteUrl": "https://aleef.com",
    "isVerifiedStore": true
  },
  {
    "id": "nashat",
    "name": {
      "en": "Al-Dowly Sports",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "area": {
      "en": "Al Narjis, All Over Saudi Arabia",
      "ar": "النرجس، جميع أنحاء السعودية"
    },
    "rating": 4.7,
    "reviewCount": 178,
    "distanceKm": 3.9,
    "deliveryMinMinutes": 28,
    "deliveryMaxMinutes": 45,
    "categories": [
      "sports"
    ],
    "isOpen": true,
    "reliability": 0.94,
    "retailerDomain": "aldowly.com",
    "websiteUrl": "https://aldowly.com",
    "isVerifiedStore": true
  }
];

export const VERIFIED_PRODUCTS: Product[] = [
  {
    "id": "bun-v60",
    "storeId": "bun",
    "name": {
      "en": "Paper filter White V60",
      "ar": "فلتر هاريو V60"
    },
    "description": {
      "en": "Original Hario V60 White Paper Filters Size 02, made in Japan. Designed for clean and balanced extraction while preserving coffee flavors and aromatic oils.",
      "ar": "فلاتر هاريو V60 الورقية مقاس 02 مصنوعة في اليابان، تمنحك استخلاصًا نظيفًا ومتوازنًا مع ترشيح الرواسب والحفاظ على النكهات والزيوت العطرية للقهوة."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "خطوة جمل",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 2800,
    "originalPriceHalalas": 2875,
    "imageUrl": "/products/bun-v60.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "paper",
      "filter",
      "white",
      "v60",
      "فلتر",
      "هاريو",
      "V60",
      "خطوة جمل",
      "coffee",
      "fp-v60"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "FP-V60",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/paper-filter-white-v60-%D9%81%D9%84%D8%AA%D8%B1-%D9%87%D8%A7%D8%B1%D9%8A%D9%88",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/687d419d-b5cf-48aa-b8c8-9a1ee42aee3d.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-02",
    "storeId": "bun",
    "name": {
      "en": "Acme Tulip Cup",
      "ar": "أكواب توليب اكمي"
    },
    "description": {
      "en": "An ACME Tulip cup, crafted from high-quality ceramic, featuring an elegant design with distinctive curves, ideal for serving specialty coffee with a balance of quality and style.",
      "ar": "كوب توليب من شركة أكمي، مصنوع من خزف عالي الجودة، يتميز بتصميم أنيق وانحناءات مميزة تجعله مناسبًا لتقديم القهوة المختصة، مع تجربة تجمع بين جودة التصنيع وجمال التقديم."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Acme",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 1800,
    "originalPriceHalalas": 5980,
    "imageUrl": "/products/bun-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "acme",
      "tulip",
      "cup",
      "أكواب",
      "توليب",
      "اكمي",
      "coffee",
      "z.17882457479926116"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17882457479926116",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/acme-tulip-cup",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/01bdf7a0-6637-4b4f-b235-68f9748380ec.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-03",
    "storeId": "bun",
    "name": {
      "en": "Airpot Lever 2.2L",
      "ar": "حافظة قهوة بسعة 2.2 لتر"
    },
    "description": {
      "en": "Energy-efficient and easy to use small batch brewers for canteens, coffee shops, businesses or conferences",
      "ar": "وعاء حفظ القهوة الساخنة مصنوع من الفولاذ المقاوم للصدأ من شركة ماركو بسعة 2.2 لتر. يعتبر حلاً مثاليا وآمن لتوزيع المشروبات في أماكن الخدمة، الضيافة، المقاهي، الشركات أو المؤتمرات."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Marco",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 48272,
    "imageUrl": "/products/bun-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "airpot",
      "lever",
      "2.2l",
      "حافظة",
      "قهوة",
      "بسعة",
      "2.2",
      "لتر",
      "marco",
      "coffee",
      "mc-1700179"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "MC-1700179",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/airpot-lever-22l-330mm-%D8%AD%D8%A7%D9%81%D8%B8%D8%A9-%D9%82%D9%87%D9%88%D8%A9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/d8423192-efdb-40e7-9758-760d1fc768e1.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-04",
    "storeId": "bun",
    "name": {
      "en": "Grinder NANO Black",
      "ar": "طاحونة تايمور نانو سوداء"
    },
    "description": {
      "en": "The Timemore Nano 3 delivers professional grinding performance in a compact design, featuring S2C 660 burrs and a patented foldable handle for precise, travel-friendly brewing.",
      "ar": "طاحونة تايمور نانو 3 بأداء احترافي وحجم مدمج، مزودة بتروس S2C 660 ومقبض قابل للطي لتجربة طحن دقيقة وسهلة أثناء السفر."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Timemore",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 32800,
    "originalPriceHalalas": 67850,
    "imageUrl": "/products/bun-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "grinder",
      "nano",
      "black",
      "طاحونة",
      "تايمور",
      "نانو",
      "سوداء",
      "timemore",
      "coffee",
      "tm-tina15-bl"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "TM-TINA15-BL",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/%D9%85%D8%B7%D8%AD%D9%86%D8%A9-%D9%82%D9%87%D9%88%D8%A9-%D9%8A%D8%AF%D9%88%D9%8A%D8%A9-%D8%AA%D8%A7%D9%8A%D9%85%D9%88%D8%B1-%D9%86%D8%A7%D9%86%D9%88-3-%D8%A3%D8%B3%D9%88%D8%AF",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/9705ce06-8b19-48d5-a33a-6b21d9e01d27.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-05",
    "storeId": "bun",
    "name": {
      "en": "Timemore Ice Dripper Set",
      "ar": "مجموعة التقطير البارد من تايم مور"
    },
    "description": {
      "en": "Timemore Ice Dripper Set sold directly by Camel Step Roasters (camelstep.com).",
      "ar": "مجموعة التقطير البارد من تايم مور متوفر لدى محمصة خطوة جمل (camelstep.com)."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Timemore",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 9600,
    "originalPriceHalalas": 24725,
    "imageUrl": "/products/bun-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "timemore",
      "ice",
      "dripper",
      "set",
      "مجموعة",
      "التقطير",
      "البارد",
      "من",
      "تايم",
      "مور",
      "coffee",
      "z.17890405132091825"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17890405132091825",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%A7%D9%84%D8%AA%D9%82%D8%B7%D9%8A%D8%B1-%D8%A7%D9%84%D8%A8%D8%A7%D8%B1%D8%AF-%D9%85%D9%86-%D8%AA%D8%A7%D9%8A%D9%85-%D9%85%D9%88%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/5033d8bb-04f8-42ba-ae8b-9dba2b7373fa.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-06",
    "storeId": "bun",
    "name": {
      "en": "Chemex Half Moon Paper Coffee Filters (1–3 Cups)",
      "ar": "فلاتر كيمكس هاف مون الورقية (1-3 أكواب)"
    },
    "description": {
      "en": "Specialized half-circle paper filters crafted for the 3-cup Chemex brewer, engineered to remove sediment and excess oils for an exceptionally clean and balanced cup.",
      "ar": "فلاتر ورقية مسبقة التشكيل بتصميم نصف قمري مخصص لأداة كيمكس 1-3 أكواب، تمنحك استخلاصاً نقياً ومتوازناً بإزالة الرواسب والزيوت غير المرغوب فيها."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Chemex",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 2100,
    "originalPriceHalalas": 5175,
    "imageUrl": "/products/bun-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "chemex",
      "half",
      "moon",
      "paper",
      "coffee",
      "filters",
      "cups",
      "فلاتر",
      "كيمكس",
      "هاف",
      "مون",
      "الورقية",
      "أكواب",
      "cm-fp-2"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "CM-FP-2",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/half-moon-filters-%D9%81%D9%84%D8%AA%D8%B1-%D9%87%D8%A7%D9%81-%D9%85%D9%88%D9%86",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/f4b41b8e-0d7e-4984-92c5-718d70a8b7fa.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-07",
    "storeId": "bun",
    "name": {
      "en": "Baratza Sette 270Wi Conical Burr Espresso Grinder",
      "ar": "طاحونة إسبريسو باراتزا سيتي 270 دبليو آي"
    },
    "description": {
      "en": "An advanced, professional espresso grinder featuring intelligent grind-by-weight technology, high-grade conical burrs, and 270 micro/macro adjustment settings for unmatched dose consistency.",
      "ar": "مطحنة إسبريسو احترافية متطورة بتقنية الطحن المباشر بالوزن الذكي (GbW) وشفرات مخروطية عالية الجودة، توفر 270 درجة طحن دقيقة لنتائج متسقة واحترافية في كل جرعة."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "خطوة جمل",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 115400,
    "originalPriceHalalas": 299000,
    "imageUrl": "/products/bun-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "baratza",
      "sette",
      "270wi",
      "conical",
      "burr",
      "espresso",
      "grinder",
      "طاحونة",
      "إسبريسو",
      "باراتزا",
      "سيتي",
      "270",
      "دبليو",
      "آي"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "BZ-SETT270Wi",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/%D8%B7%D8%A7%D8%AD%D9%88%D9%86%D8%A9--%D8%A7%D8%B3%D8%A8%D8%B1%D9%8A%D8%B3%D9%88--%D8%B3%D9%8A%D8%AA%D9%8A-270--%D8%AF%D8%A8%D9%84%D9%8A%D9%88--%D8%A2%D9%8A",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/22020a4a-6a51-4172-842c-1d57540a00de.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-08",
    "storeId": "bun",
    "name": {
      "en": "Cupping Glass - set of 6 by Joe Frex",
      "ar": "أكواب تذوق القهوة الزجاجية من جوي فركس - طقم 6 أكواب"
    },
    "description": {
      "en": "A set of 6 glass cupping cups by Joe Frex , with an approximate capacity of 200 ml each. Designed for professional coffee cupping and tasting sessions.",
      "ar": "طقم من 6 أكواب زجاجية من Joe Frex بسعة 7 اونصة / 200 مل تقريبًا، مصمم لجلسات تذوق وتقييم القهوة، ومناسب للاستخدام في جلسات الـ Cupping."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Joefrex",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 11730,
    "imageUrl": "/products/bun-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "cupping",
      "glass",
      "set",
      "of",
      "by",
      "joe",
      "frex",
      "أكواب",
      "تذوق",
      "القهوة",
      "الزجاجية",
      "من",
      "جوي",
      "فركس"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "JCG",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/%D8%A3%D9%83%D9%88%D8%A7%D8%A8-%D8%AA%D8%B0%D9%88%D9%82-%D8%A7%D9%84%D9%82%D9%87%D9%88%D8%A9-%D8%A7%D9%84%D8%B2%D8%AC%D8%A7%D8%AC%D9%8A%D8%A9-%D9%85%D9%86-%D8%AC%D9%88%D9%81%D8%B1%D9%8A%D9%83%D8%B3-%D8%B7%D9%82%D9%85-6-%D8%A3%D9%83%D9%88%D8%A7%D8%A8",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/d7b0c99b-27c4-4396-ac7b-26836f5fb027.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-09",
    "storeId": "bun",
    "name": {
      "en": "Filters Travel Press Paper",
      "ar": "فلاتر ورقية اسبرو"
    },
    "description": {
      "en": "Paper filters designed for the Travel Press, helping you enjoy a cleaner and easier coffee brewing experience on the go.",
      "ar": "فلاتر ورقية مخصصة لترافل بريس، تساعد على تحضير قهوة أنقى وأسهل أثناء التنقل."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Espro",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 2000,
    "originalPriceHalalas": 8050,
    "imageUrl": "/products/bun-09.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "filters",
      "travel",
      "press",
      "paper",
      "فلاتر",
      "ورقية",
      "اسبرو",
      "espro",
      "coffee",
      "z.1789041435557737"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.1789041435557737",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/travel-press-paper-filters",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/b40a638f-6198-4037-af2b-495c937cc4cb.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bun-10",
    "storeId": "bun",
    "name": {
      "en": "AeroPress Go Travel Coffee Maker",
      "ar": "إيروبرس قو | أداة تحضير القهوة أثناء التنقل"
    },
    "description": {
      "en": "The ultimate travel-friendly coffee maker engineered to pack an entire brew system inside its own drinking mug and silicone travel lid, delivering smooth, grit-free coffee in about one minute.",
      "ar": "النسخة المدمجة المخصصة للسفر من أداة إيروبرس الشهيرة؛ تجمع كافة ملحقات التحضير داخل كوب شرب مدمج مع غطاء سيليكون لتمنحك قهوة غنية وناعمة في دقيقة واحدة أينما كنت."
    },
    "categoryId": "coffee",
    "brand": {
      "en": "Aeropress",
      "ar": "محمصة خطوة جمل"
    },
    "priceHalalas": 6600,
    "originalPriceHalalas": 15985,
    "imageUrl": "/products/bun-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "aeropress",
      "go",
      "travel",
      "coffee",
      "maker",
      "إيروبرس",
      "قو",
      "أداة",
      "تحضير",
      "القهوة",
      "أثناء",
      "التنقل",
      "ap-go"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AP-GO",
    "retailer": {
      "name": {
        "en": "Camel Step Roasters",
        "ar": "محمصة خطوة جمل"
      },
      "domain": "camelstep.com"
    },
    "sourceUrl": "https://camelstep.com/en/products/aeropress-go-travel-coffee-maker",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/4d81b434-c24e-4364-a896-a2c5d766130c/88c1b669-cc02-4961-9b8d-60d066ddbb6d.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-sukari",
    "storeId": "tamr",
    "name": {
      "en": "Premium Muftal Sukari Dates",
      "ar": "تمر سكري مفتل درجة أولى"
    },
    "description": {
      "en": "One of the most renowned types of Saudi dates, known for their large size and golden color. Each date is carefully selected from the finest Sukari harvests to deliver authentic quality in every bite. Packed in a luxurious cardboard box.",
      "ar": "يعد التمر السكري من أشهر أنواع التمور السعودية، ويتميز بكبر الحبة ولونها الذهبي، ويتم اختياره بعناية من أجود ثمار السكري ليقدم الجودة الأصلية في كل حبة. يصلك المنتج معبأ في علبة كرتونية فاخرة ومغلف بغلاف بلاستيكي شفاف."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 6500,
    "imageUrl": "/products/tamr-sukari.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "premium",
      "muftal",
      "sukari",
      "dates",
      "تمر",
      "سكري",
      "مفتل",
      "درجة",
      "أولى",
      "الإمتياز للتمور",
      "sweets",
      "z.84564.16776710808663206"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.84564.16776710808663206",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D8%AA%D9%85%D8%B1-%D8%B3%D9%83%D8%B1%D9%8A-%D9%85%D9%81%D8%AA%D9%84-%D8%AF%D8%B1%D8%AC%D8%A9-%D8%A7%D9%88%D9%84%D9%8A",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/077345b4-d242-4238-bbe0-8dc3c3bf8586.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-02",
    "storeId": "tamr",
    "name": {
      "en": "Al-Qassim Khalas date paste",
      "ar": "عجينة تمر (خلاص القصيم)"
    },
    "description": {
      "en": "Finely Ground Al-Qassim Khalas Date Paste – factory-packed and ideal for making desserts and traditional dishes. Carefully packaged using high-quality, food-grade bags to ensure it remains in excellent condition for as long as possible.",
      "ar": "تمر خلاص القصيم مطحون بشكل ناعم ومغلف، مناسب لصنع الحلويات والشعبيات، معبأ تعبئه مصنعية ومغلف بعناية لضمان بقائه في حالة جيدة لأطول فترة ممكنة وذلك عبر \"أكياس غذائية مخصصة\" عالية الجودة."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 7500,
    "imageUrl": "/products/tamr-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "al",
      "qassim",
      "khalas",
      "date",
      "paste",
      "عجينة",
      "تمر",
      "خلاص",
      "القصيم",
      "الإمتياز للتمور",
      "groceries",
      "-"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "-",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D8%B9%D8%AC%D9%8A%D9%86%D8%A9-%D8%AA%D9%85%D8%B1-%D8%AE%D9%84%D8%A7%D8%B5-%D8%A7%D9%84%D9%82%D8%B5%D9%8A%D9%85-%D8%AD%D8%A8%D9%87",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/de49bace-fe76-4141-bf19-4c5f26a1e55a.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-03",
    "storeId": "tamr",
    "name": {
      "en": "Sukari Dates - Vacuum Packed cubes",
      "ar": "تمر سكري فاكيوم (مربعات)"
    },
    "description": {
      "en": "Perfect for charitable iftar programs, mosques, and Ramadan initiatives, Each carton contains approximately 100 carefully wrapped packs, with each piece weighing around 40 grams.",
      "ar": "مثالية لبرامج الإفطار الخيرية، المساجد، والمبادرات الرمضانية، يحتوي الكرتون على 100 مربع تقريبا مغلفة بعناية، وزن الحبة 40 جرام تقريبا."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 4200,
    "imageUrl": "/products/tamr-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "sukari",
      "dates",
      "vacuum",
      "packed",
      "cubes",
      "تمر",
      "سكري",
      "فاكيوم",
      "مربعات",
      "الإمتياز للتمور",
      "sweets",
      "6287014062062"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6287014062062",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D9%83%D8%B1%D8%AA%D9%88%D9%86-%D8%AA%D9%85%D8%B1-%D8%B3%D9%83%D8%B1%D9%8A",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/5e59e070-5090-44c6-9e81-d445a2c7e86d.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-04",
    "storeId": "tamr",
    "name": {
      "en": "Qassim Khalas Dates – Grade 1, Vacuum-Packed",
      "ar": "تمر خلاص القصيم درجة أولى فاكيوم"
    },
    "description": {
      "en": "Premium Khalas Al-Qassim dates — carefully selected and frozen to satisfy your refined taste. Packaged with great care using high-quality specialized food-grade bags to ensure they remain in excellent condition for as long as possible.",
      "ar": "مفروز ومنتقى بعناية فائقة ترضي ذائقتكم، تم تغليفه بعناية عالية لضمان بقائه في حالة جيدة لأطول فترة ممكنة وذلك عبر \"أكياس غذائية مخصصة\" عالية الجودة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 500,
    "originalPriceHalalas": 2500,
    "imageUrl": "/products/tamr-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "qassim",
      "khalas",
      "dates",
      "grade",
      "vacuum",
      "packed",
      "تمر",
      "خلاص",
      "القصيم",
      "درجة",
      "أولى",
      "فاكيوم",
      "الإمتياز للتمور",
      "sweets"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.84564.173823337951845",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D8%AA%D9%85%D8%B1-%D8%AE%D9%84%D8%A7%D8%B5-%D8%A7%D9%84%D9%82%D8%B5%D9%8A%D9%85-%D8%AF%D8%B1%D8%AC%D8%A9-%D8%A7%D9%88%D9%84%D9%89",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/a4228d65-c6cd-4913-8a4f-31e2908a8987.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-05",
    "storeId": "tamr",
    "name": {
      "en": "Assorted Maamoul Fingers",
      "ar": "معمول أصابع مشكل"
    },
    "description": {
      "en": "Assorted Date-Filled Maamoul Fingers (Plain, Sesame & Black Seed), baked with the finest quality flour and free from preservatives and artificial coloring. Ingredients: Dates – Butter – Milk – Flour",
      "ar": "أصابع معمول محشي بالتمر مشكل (سادة-سمسم-حبة سوداء) مخبوز بأجود أنواع الدقيق و خالي من المواد الحافظة والألوان الصناعية. المكونات: تمر - زبدة - حليب - دقيق"
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 1200,
    "originalPriceHalalas": 2500,
    "imageUrl": "/products/tamr-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "assorted",
      "maamoul",
      "fingers",
      "معمول",
      "أصابع",
      "مشكل",
      "الإمتياز للتمور",
      "sweets",
      "6287014064943"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6287014064943",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D9%85%D8%B9%D9%85%D9%88%D9%84-%D8%A7%D8%B5%D8%A7%D8%A8%D8%B9-%D8%A7%D9%84%D8%AA%D9%85%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/0d60adb8-0c29-4c0d-a6dc-bb7ec7d482e8.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-06",
    "storeId": "tamr",
    "name": {
      "en": "Ginger Ma'moul",
      "ar": "معمول تمر بالزنجبيل"
    },
    "description": {
      "en": "Maamoul with Ginger Flavor, Filled with Dates. Baked with the finest quality flour, free from preservatives and artificial coloring. Ingredients: Dates – Butter – Milk – Flour – Ginger ( Store in a cool, dry place )",
      "ar": "معمول بنكهة (الزنجبيل) محشي بالتمر، مخبوز بأجود أنواع الدقيق و خالي من المواد الحافظة والألوان الصناعية. المكونات: تمر - زبدة - حليب - دقيق - زنجبيل (يحفظ في مكان بارد وجاف)"
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 3500,
    "imageUrl": "/products/tamr-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ginger",
      "ma'moul",
      "معمول",
      "تمر",
      "بالزنجبيل",
      "الإمتياز للتمور",
      "sweets",
      "z.84564.16398099541366484"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.84564.16398099541366484",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D9%85%D8%B9%D9%85%D9%88%D9%84-%D8%AA%D9%85%D8%B1-%D8%B5%D8%AD%D9%8A-%D8%A8%D8%A7%D9%84%D8%B2%D9%86%D8%AC%D8%A8%D9%8A%D9%84",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/4e9632f6-6ba1-401d-9e1f-c30bf0567506.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-07",
    "storeId": "tamr",
    "name": {
      "en": "White Ma'moul",
      "ar": "معمول أبيض"
    },
    "description": {
      "en": "White Maamoul, Filled with Dates. Baked with the finest quality flour, free from preservatives and artificial coloring. Ingredients: Dates – Butter – Milk – Flour (Store in a cool, dry place)",
      "ar": "معمول ابيض محشي بالتمر، مخبوز بأجود أنواع الدقيق و خالي من المواد الحافظة والألوان الصناعية. المكونات: تمر - زبدة - حليب - دقيق (يحفظ في مكان بارد وجاف)"
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 3500,
    "imageUrl": "/products/tamr-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "white",
      "ma'moul",
      "معمول",
      "أبيض",
      "الإمتياز للتمور",
      "sweets",
      "z.84564.16394797980856395"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.84564.16394797980856395",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D9%85%D8%B9%D9%85%D9%88%D9%84-%D8%A7%D8%A8%D9%8A%D8%B6",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/f3a64247-8f79-44ac-8104-b9f5e337a83b.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-08",
    "storeId": "tamr",
    "name": {
      "en": "Khalas Date Syrup",
      "ar": "دبس تمر خلاص"
    },
    "description": {
      "en": "100% natural date syrup, characterized by its wonderful texture and taste, making it ideal for preparing desserts and adding a delicious natural flavor.",
      "ar": "دبس تمر خلاص طبيعي 100%، يتميز بقوامه ومذاقه الرائع، مما يجعله مثالياً لتحضير الحلويات وإضافة نكهة طبيعية لذيذة."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 26000,
    "imageUrl": "/products/tamr-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "khalas",
      "date",
      "syrup",
      "دبس",
      "تمر",
      "خلاص",
      "الإمتياز للتمور",
      "dates",
      "z.17659761455152361"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17659761455152361",
    "variant": {
      "en": "Bulk Carton",
      "ar": "كرتون كامل"
    },
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D8%AF%D8%A8%D8%B3-%D8%AA%D9%85%D8%B1-%D8%AE%D9%84%D8%A7%D8%B5",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/3bb1c411-2088-444a-84f7-0800229e1498.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-09",
    "storeId": "tamr",
    "name": {
      "en": "Assorted Maamoul",
      "ar": "معمول تمر مشكل"
    },
    "description": {
      "en": "Assorted Date Maamoul – Each pack contains 6 different flavors (Barley / White / Millet / Ginger / Cinnamon / Nescafe). *Ingredients: Dates, Butter, Milk, Flour, Ginger, Cinnamon, Nescafe. *Each pack weighs 250g.",
      "ar": "معمول مشكل بالتمر، تحتوي العبوةعلى 6 نكهات مختلفة ( بر / ابيض / زنجبيل/ قرفة / نسكافية ) *المكونات : تمر - زبدة - حليب - دقيق - زنجبيل - قرفة - نسكافيه *كل عبوة وزنها 250 جرام"
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 3500,
    "imageUrl": "/products/tamr-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "assorted",
      "maamoul",
      "معمول",
      "تمر",
      "مشكل",
      "الإمتياز للتمور",
      "sweets",
      "6287014063717"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6287014063717",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D9%85%D8%B9%D9%85%D9%88%D9%84-%D9%85%D8%B4%D9%83%D9%84-%D8%AA%D9%85%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/2c628212-a5d7-4bb0-ba7f-d26d76012857.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "tamr-10",
    "storeId": "tamr",
    "name": {
      "en": "Halawa Tahiniya with dates",
      "ar": "حلاوة طحينية بالتمر"
    },
    "description": {
      "en": "A distinctive product combining the creamy taste of Tahiniya with the authentic flavor of dates, An ideal and healthy choice, free from preservatives and hydrogenated oil.",
      "ar": "منتج مميز يجمع بين الطعم الكريمي للطحينية ونكهة التمر الأصلية، خيار مثالي وصحي خالي من المواد الحافظة والزيوت المهدرجة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "الإمتياز للتمور",
      "ar": "تمور الامتياز"
    },
    "priceHalalas": 2300,
    "originalPriceHalalas": 2500,
    "imageUrl": "/products/tamr-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "halawa",
      "tahiniya",
      "with",
      "dates",
      "حلاوة",
      "طحينية",
      "بالتمر",
      "الإمتياز للتمور",
      "sweets",
      "z.17659758747665234"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17659758747665234",
    "retailer": {
      "name": {
        "en": "Al-Emtyaz Dates",
        "ar": "تمور الامتياز"
      },
      "domain": "alemtyaz.com.sa"
    },
    "sourceUrl": "https://alemtyaz.com.sa/en/products/%D8%AD%D9%84%D8%A7%D9%88%D8%A9-%D8%B7%D8%AD%D9%8A%D9%86%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D8%AA%D9%85%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/d1be4c13-8387-422b-b56b-472dc94f583f/692cef20-8d4c-4ef5-a13a-b314175942ce.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-01",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 3000 G",
      "ar": "تمر عجوة المدينة الفاخر - 3000 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious paper boxes, weight (3 kg), protected, to always come fresh",
      "ar": "تمر عجوة المدينة الفاخر - 3000 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 21994,
    "originalPriceHalalas": 25857,
    "imageUrl": "/products/nakheel-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "3000",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-3000"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-3000",
    "variant": {
      "en": "3000 g",
      "ar": "3000 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/a-luxurious-date-ajwa-3-kg/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/maprr-5-kg-1-2.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-02",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 300 G",
      "ar": "تمر عجوة المدينة الفاخر - 300 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious paper boxes (300 grams), protected, to always come fresh.",
      "ar": "تمر عجوة المدينة الفاخر - 300 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 3030,
    "originalPriceHalalas": 3565,
    "imageUrl": "/products/nakheel-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "300",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-300"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-300",
    "variant": {
      "en": "300 g",
      "ar": "300 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/premium-ajwa-dates-300-grams/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/ajwa-300.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-03",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 400 G",
      "ar": "تمر عجوة المدينة الفاخر - 400 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious paper boxes (400 grams), protected, to always come fresh",
      "ar": "تمر عجوة المدينة الفاخر - 400 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 4106,
    "originalPriceHalalas": 4830,
    "imageUrl": "/products/nakheel-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "400",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-400"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-400",
    "variant": {
      "en": "400 g",
      "ar": "400 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/luxurious-ajwa-dates-weighing-400-grams/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/ajwa-400-1-2.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-04",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 500 G",
      "ar": "تمر عجوة المدينة الفاخر - 500 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious plastic boxes (500 grams), protected, to always come fresh",
      "ar": "تمر عجوة المدينة الفاخر - 500 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 4497,
    "originalPriceHalalas": 5290,
    "imageUrl": "/products/nakheel-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "500",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-500"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-500",
    "variant": {
      "en": "500 g",
      "ar": "500 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/luxury-ajwa-dates-500-grams/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/ajwa-500.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-05",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 650 G",
      "ar": "تمر عجوة المدينة الفاخر - 650 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious plastic boxes (650 grams), protected, to always come fresh.",
      "ar": "تمر عجوة المدينة الفاخر - 650 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 5865,
    "originalPriceHalalas": 6900,
    "imageUrl": "/products/nakheel-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "650",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-650"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-650",
    "variant": {
      "en": "650 g",
      "ar": "650 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/a-luxurious-ajwa-date-weight-of-650-grams/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/ajwa-650-1-2.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-06",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 800 G",
      "ar": "تمر عجوة المدينة الفاخر - 800 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious paper boxes (800 grams), protected, to always come fresh.",
      "ar": "تمر عجوة المدينة الفاخر - 800 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 7820,
    "originalPriceHalalas": 9200,
    "imageUrl": "/products/nakheel-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "800",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-800"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-800",
    "variant": {
      "en": "800 g",
      "ar": "800 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/a-luxurious-ajwa-dates-weighing-800-grams/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/ajwa-800.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-07",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Ajwa Dates - 1000 G",
      "ar": "تمر عجوة المدينة الفاخر - 1000 جم"
    },
    "description": {
      "en": "Ajwa dates are packed in luxurious (1 kg) plastic boxes, protected, to always come fresh.",
      "ar": "تمر عجوة المدينة الفاخر - 1000 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 8309,
    "originalPriceHalalas": 9775,
    "imageUrl": "/products/nakheel-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "ajwa",
      "dates",
      "1000",
      "تمر",
      "عجوة",
      "المدينة",
      "الفاخر",
      "جم",
      "mazare",
      "sweets",
      "ajw-d-s-e-1000"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AJW-D-S-E-1000",
    "variant": {
      "en": "1000 g (1 kg)",
      "ar": "1000 جم (1 كجم)"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/a-luxurious-date-ajwa-1-kg/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/ajwa-1000.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-08",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Muftal Sukkari Dates - 3000 G",
      "ar": "تمر سكري مفتل فاخر - 3000 جم"
    },
    "description": {
      "en": "Sukari dates are packed in luxurious paper boxes, weight (3 kg), protected, to always come fresh.",
      "ar": "تمر سكري مفتل فاخر - 3000 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 7918,
    "originalPriceHalalas": 9315,
    "imageUrl": "/products/nakheel-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "muftal",
      "sukkari",
      "dates",
      "3000",
      "تمر",
      "سكري",
      "مفتل",
      "فاخر",
      "جم",
      "mazare",
      "sweets",
      "suk-m-d-s-e-3000"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "SUK-M-D-S-E-3000",
    "variant": {
      "en": "3000 g",
      "ar": "3000 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/luxurious-muftal-sukkari-dates-3-kg/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/maprr-3-kg.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nakheel-09",
    "storeId": "nakheel",
    "name": {
      "en": "Luxurious Muftal Sukkari Dates - 300 G",
      "ar": "تمر سكري مفتل فاخر - 300 جم"
    },
    "description": {
      "en": "Sukkari dates are packed in luxurious paper boxes (300 grams), protected, to always come fresh",
      "ar": "تمر سكري مفتل فاخر - 300 جم متوفر لدى مزارع (mazare.sa)."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Mazare",
      "ar": "مزارع"
    },
    "priceHalalas": 1271,
    "originalPriceHalalas": 1495,
    "imageUrl": "/products/nakheel-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "luxurious",
      "muftal",
      "sukkari",
      "dates",
      "300",
      "تمر",
      "سكري",
      "مفتل",
      "فاخر",
      "جم",
      "mazare",
      "sweets",
      "suk-m-d-s-e-300"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "SUK-M-D-S-E-300",
    "variant": {
      "en": "300 g",
      "ar": "300 جم"
    },
    "retailer": {
      "name": {
        "en": "Mazare Farms",
        "ar": "مزارع"
      },
      "domain": "mazare.sa"
    },
    "sourceUrl": "https://www.mazare.sa/product/luxurious-muftal-sukkari-dates-300-grams/",
    "imageSourceUrl": "https://www.mazare.sa/wp-content/uploads/2023/12/sukkary-300-1-2.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-01",
    "storeId": "salla",
    "name": {
      "en": "Eucalyptus Honey - 500g",
      "ar": "عسل كينا نص كيلو"
    },
    "description": {
      "en": "عسل الكين ثقيل بطبيعته و نكهته واضحة ، يساعد على تهدئة الأعصاب ، و يدعم المناعة بفضل تركيبته المركّزة . يساهم في علاج مشاكل الجهاز التنفسي مثل التهابات الحلق ، و يُستخدم للتحلية الهادئة ولتعزيز راحة الجسم .",
      "ar": "عسل الكين ثقيل بطبيعته و نكهته واضحة ، يساعد على تهدئة الأعصاب ، و يدعم المناعة بفضل تركيبته المركّزة . يساهم في علاج مشاكل الجهاز التنفسي مثل التهابات الحلق ، و يُستخدم للتحلية الهادئة ولتعزيز راحة الجسم ."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 10000,
    "originalPriceHalalas": 13000,
    "imageUrl": "/products/salla-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "eucalyptus",
      "honey",
      "500g",
      "عسل",
      "كينا",
      "نص",
      "كيلو",
      "زيت وعسل",
      "groceries",
      "0017"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0017",
    "variant": {
      "en": "500 g Jar",
      "ar": "نصف كيلو (500 جم)"
    },
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B9%D8%B3%D9%84-%D9%83%D9%8A%D9%86%D8%A7-%D9%86%D8%B5-%D9%83%D9%8A%D9%84%D9%88",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/3c997c7e-7159-4961-8319-157cff4a8ab3.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-02",
    "storeId": "salla",
    "name": {
      "en": "Clover Honey - 500g",
      "ar": "عسل برسيم نص كيلو"
    },
    "description": {
      "en": "عسل البرسيم نقي وخفيف بطعم لطيف ، يمنح طاقة طبيعية ويدعم المناعةة، ويُعد خيارًا مثاليًا للتحلية الصحية . يساهم في تهدئة الحلق و يعزز نضارة البشرة بفضل عناصره الغذائية المتوازنة .",
      "ar": "عسل البرسيم نقي وخفيف بطعم لطيف ، يمنح طاقة طبيعية ويدعم المناعةة، ويُعد خيارًا مثاليًا للتحلية الصحية . يساهم في تهدئة الحلق و يعزز نضارة البشرة بفضل عناصره الغذائية المتوازنة ."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 10000,
    "originalPriceHalalas": 13000,
    "imageUrl": "/products/salla-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "clover",
      "honey",
      "500g",
      "عسل",
      "برسيم",
      "نص",
      "كيلو",
      "زيت وعسل",
      "groceries",
      "0019"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0019",
    "variant": {
      "en": "500 g Jar",
      "ar": "نصف كيلو (500 جم)"
    },
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B9%D8%B3%D9%84-%D8%A8%D8%B1%D8%B3%D9%8A%D9%85-%D9%86%D8%B5-%D9%83%D9%8A%D9%84%D9%88",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/94604cee-506d-41a6-8735-7ea945644bcb.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-03",
    "storeId": "salla",
    "name": {
      "en": "Jazan Sesame Oil",
      "ar": "زيت سمسم جيزاني"
    },
    "description": {
      "en": "Jazan Sesame Oil sold directly by Oil & Honey (oil-and-honey.com).",
      "ar": "زيت سمسم جيزاني متوفر لدى زيت وعسل (oil-and-honey.com)."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 2000,
    "originalPriceHalalas": 2500,
    "imageUrl": "/products/salla-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "jazan",
      "sesame",
      "oil",
      "زيت",
      "سمسم",
      "جيزاني",
      "زيت وعسل",
      "groceries",
      "z.17665168729751623"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17665168729751623",
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B2%D9%8A%D8%AA-%D8%B3%D9%85%D8%B3%D9%85-%D8%AC%D9%8A%D8%B2%D8%A7%D9%86%D9%8A",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/3ad8899f-3e5c-458b-8727-c8975e153409.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-04",
    "storeId": "salla",
    "name": {
      "en": "Wild Zaatar (Thyme Blend)",
      "ar": "زعتر بري"
    },
    "description": {
      "en": "Wild Zaatar (Thyme Blend) sold directly by Oil & Honey (oil-and-honey.com).",
      "ar": "زعتر بري متوفر لدى زيت وعسل (oil-and-honey.com)."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 3000,
    "imageUrl": "/products/salla-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "wild",
      "zaatar",
      "thyme",
      "blend",
      "زعتر",
      "بري",
      "زيت وعسل",
      "groceries",
      "0030"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0030",
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B2%D8%B9%D8%AA%D8%B1-%D8%A8%D8%B1%D9%8A",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/dcd23fbd-cc8b-4e03-83d5-747a82c6f598.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-05",
    "storeId": "salla",
    "name": {
      "en": "Acacia (Talh) Honey - 500g",
      "ar": "عسل طلح نص كيلو"
    },
    "description": {
      "en": "Acacia (Talh) Honey - 500g sold directly by Oil & Honey (oil-and-honey.com).",
      "ar": "عسل طلح نص كيلو متوفر لدى زيت وعسل (oil-and-honey.com)."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 10000,
    "originalPriceHalalas": 20000,
    "imageUrl": "/products/salla-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "acacia",
      "talh",
      "honey",
      "500g",
      "عسل",
      "طلح",
      "نص",
      "كيلو",
      "زيت وعسل",
      "groceries",
      "0014"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0014",
    "variant": {
      "en": "500 g Jar",
      "ar": "نصف كيلو (500 جم)"
    },
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B9%D8%B3%D9%84-%D8%B7%D9%84%D8%AD-%D9%86%D8%B5-%D9%83%D9%8A%D9%84%D9%88",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/03d7d4eb-ea94-4e7b-bac1-1232d4dc3130.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-06",
    "storeId": "salla",
    "name": {
      "en": "Al-Jouf Extra Virgin Olive Oil - 250ml",
      "ar": "زيت زيتون 250 مل"
    },
    "description": {
      "en": "زيت زيتون الجوف بكر عصرة اولى علي البارد .. إنتاج 1448",
      "ar": "زيت زيتون الجوف بكر عصرة اولى علي البارد .. إنتاج 1448"
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 1500,
    "originalPriceHalalas": 2000,
    "imageUrl": "/products/salla-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "al",
      "jouf",
      "extra",
      "virgin",
      "olive",
      "oil",
      "250ml",
      "زيت",
      "زيتون",
      "250",
      "مل",
      "زيت وعسل",
      "groceries",
      "0021"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0021",
    "variant": {
      "en": "250 ml Bottle",
      "ar": "250 مل"
    },
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B2%D9%8A%D8%AA-%D8%B2%D9%8A%D8%AA%D9%88%D9%86-250-%D9%85%D9%84",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/346613d8-edfa-4cd2-ae89-8d935c5bc2dd.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-07",
    "storeId": "salla",
    "name": {
      "en": "Dried Figs in Olive Oil",
      "ar": "تين مجفف بزيت الزيتون"
    },
    "description": {
      "en": "Dried Figs in Olive Oil sold directly by Oil & Honey (oil-and-honey.com).",
      "ar": "تين مجفف بزيت الزيتون متوفر لدى زيت وعسل (oil-and-honey.com)."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 4000,
    "originalPriceHalalas": 5000,
    "imageUrl": "/products/salla-07.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "dried",
      "figs",
      "in",
      "olive",
      "oil",
      "تين",
      "مجفف",
      "بزيت",
      "الزيتون",
      "زيت وعسل",
      "groceries",
      "0051"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0051",
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%AA%D9%8A%D9%86-%D9%85%D8%AC%D9%81-%D8%A8%D8%B2%D9%8A%D8%AA-%D8%A7%D9%84%D8%B2%D9%8A%D8%AA%D9%88%D9%86",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/6baa2042-ad17-45cd-bbe0-34ff3e3b4dc1.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-08",
    "storeId": "salla",
    "name": {
      "en": "Al-Jouf Olive Oil - 4 Liters",
      "ar": "زيت زيتون 4 لتر"
    },
    "description": {
      "en": "زيت زيتون الجوف بكر , عصرة اولى على البارد .. إنتاج عام 1448",
      "ar": "زيت زيتون الجوف بكر , عصرة اولى على البارد .. إنتاج عام 1448"
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 20000,
    "originalPriceHalalas": 22000,
    "imageUrl": "/products/salla-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "al",
      "jouf",
      "olive",
      "oil",
      "liters",
      "زيت",
      "زيتون",
      "لتر",
      "زيت وعسل",
      "groceries",
      "0003"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0003",
    "variant": {
      "en": "4 Liters Tin",
      "ar": "4 لتر"
    },
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B2%D9%8A%D8%AA-%D8%B2%D9%8A%D8%AA%D9%88%D9%86-4-%D9%84%D8%AA%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/f00b4459-2c68-4ee7-bacb-307500ceb1a6.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "salla-09",
    "storeId": "salla",
    "name": {
      "en": "Shafallah Caper Honey - 500g",
      "ar": "عسل شفلح نص كيلو"
    },
    "description": {
      "en": "Shafallah Caper Honey - 500g sold directly by Oil & Honey (oil-and-honey.com).",
      "ar": "عسل شفلح نص كيلو متوفر لدى زيت وعسل (oil-and-honey.com)."
    },
    "categoryId": "groceries",
    "brand": {
      "en": "زيت وعسل",
      "ar": "زيت وعسل"
    },
    "priceHalalas": 24000,
    "originalPriceHalalas": 40000,
    "imageUrl": "/products/salla-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "shafallah",
      "caper",
      "honey",
      "500g",
      "عسل",
      "شفلح",
      "نص",
      "كيلو",
      "زيت وعسل",
      "groceries",
      "0016"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "0016",
    "variant": {
      "en": "500 g Jar",
      "ar": "نصف كيلو (500 جم)"
    },
    "retailer": {
      "name": {
        "en": "Oil & Honey",
        "ar": "زيت وعسل"
      },
      "domain": "oil-and-honey.com"
    },
    "sourceUrl": "https://oil-and-honey.com/products/%D8%B9%D8%B3%D9%84-%D8%B4%D9%81%D9%84%D8%AD-%D9%86%D8%B5-%D9%83%D9%8A%D9%84%D9%88",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/81e645b3-e9cd-4f8e-8da6-89dcabff223f/8de13a29-7765-4214-a767-04254fb86909.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-01",
    "storeId": "watar",
    "name": {
      "en": "Baseus - A+C 30w Car Charger",
      "ar": "بيسوس - شاحن سيارة منفذين شحن سريع 30 واط"
    },
    "description": {
      "en": "Baseus Circular is a fast car charger that supports many standards of quick charging. The device supports such quick charging technologies as PD 3.0, QC 4.0+, Huawei SCP, Samsung AFC, MTK PE+. Due to the high power of 30 W the charger will always hav",
      "ar": "شاحن سيارة بيسوس بمنفذين USB بقوة 30 واط لشحن سريع وفعّال. تصميم معدني أنيق مع حماية ضد الحرارة والتيار الزائد، مناسب لشحن جهازين في آنٍ واحد. متوفر الآن مع خيارات تقسيط عبر تابي وتمارا، والتوصيل للسعودية ودول الخليج."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 1900,
    "originalPriceHalalas": 3900,
    "imageUrl": "/products/watar-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "baseus",
      "a+c",
      "30w",
      "car",
      "charger",
      "بيسوس",
      "شاحن",
      "سيارة",
      "منفذين",
      "شحن",
      "سريع",
      "30",
      "واط",
      "لاينز"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "BS-C16C1-X",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/Baseus-30w-Car-Charger",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/38ebacb8-319c-450e-bcbc-699afd014194.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-02",
    "storeId": "watar",
    "name": {
      "en": "RAVPower 3-Pack Micro USB Cables 1m Fast Charging & Data Sync - Black",
      "ar": "بكج 3 كيابل راف باور مايكرو بطول 1 متر شحن سريع ومزامنة بيانات - أسود"
    },
    "description": {
      "en": "Save more with RAVPower Value Pack ! Includes 3 Micro USB cables (1m length), built for durability and high-speed charging, available now at Lines .",
      "ar": "وفر أكثر مع بكج راف باور الاقتصادي! يحتوي العرض على 3 كيابل مايكرو بطول 1 متر، مصممة لتحمل الاستخدام الشاق وتوفير شحن آمن وسريع لأجهزتك، متوفر الآن في لاينز ."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 2900,
    "originalPriceHalalas": 8700,
    "imageUrl": "/products/watar-02.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "ravpower",
      "pack",
      "micro",
      "usb",
      "cables",
      "1m",
      "fast",
      "charging",
      "data",
      "sync",
      "black",
      "بكج",
      "كيابل",
      "راف"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "RP-CB043",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/%D9%83%D9%8A%D8%A8%D9%84-%D8%B1%D8%A7%D9%81-%D8%A8%D8%A7%D9%88%D8%B1-%D9%85%D8%A7%D9%8A%D9%83%D8%B1%D9%88-%D8%A8%D8%B7%D9%88%D9%84-1-%D9%85%D8%AA%D8%B1%D8%A7%D8%B3%D9%88%D8%AF",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/7a06bc9a-6a9d-4651-96db-9b39c4d1fe68.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-03",
    "storeId": "watar",
    "name": {
      "en": "Joda Car Charger 30W USB-C PD Fast Charging",
      "ar": "جودا - شاحن سيارة 30 واط منفذ تايب سي للشحن السريع"
    },
    "description": {
      "en": "Joda TUBE 30W Car Power Adapter: High-speed USB-C PD port for phones & MacBooks. Japanese technology with 2-year warranty at Lines .",
      "ar": "شاحن سيارة جودا (Joda) إصدار TUBE بقوة 30 واط : منفذ تايب سي PD المطور لشحن الجوال واللابتوب بأمان تام. تقنية يابانية بضمان الوكيل متوفرة لدى لاينز ."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 5900,
    "imageUrl": "/products/watar-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "joda",
      "car",
      "charger",
      "30w",
      "usb",
      "pd",
      "fast",
      "charging",
      "جودا",
      "شاحن",
      "سيارة",
      "30",
      "واط",
      "منفذ"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "CC002ABUN1",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/Joda-TUBE-PD-30W-USB-C-Car-Charger",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/de6df074-71e9-426e-8db5-c074508b936b.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-04",
    "storeId": "watar",
    "name": {
      "en": "Anker 325 Power Bank 20,000mAh PD | Fast Charging",
      "ar": "باور بانك أنكر 325 – شاحن متنقل 20000 مللي أمبير بمنفذي USB-C وUSB-A"
    },
    "description": {
      "en": "Anker Power in your hands via Lines! Anker 325 20,000mAh PD Power Bank. A fast portable charger for iPhone 17, 16, and Galaxy S26 with MultiProtect safety and sleek design at Lines.",
      "ar": "طاقة أنكر بين يديك مع لاينز! بطارية أنكر 325 بسعة 20,000mAh وتقنية PD المتطورة. شاحن متنقل سريع يشحن آيفون 17 و16 وجالكسي S26 عدة مرات بأمان فائق وتصميم عصري متوفر الآن في لاينز."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 14900,
    "originalPriceHalalas": 19900,
    "imageUrl": "/products/watar-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "anker",
      "325",
      "power",
      "bank",
      "20",
      "000mah",
      "pd",
      "fast",
      "charging",
      "باور",
      "بانك",
      "أنكر",
      "شاحن",
      "متنقل"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "A1286H11",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/-Anker-325-Power-Bank-20000-mAh",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/7e0bc1d4-c739-4e6b-9954-6fb03d754c34.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-05",
    "storeId": "watar",
    "name": {
      "en": "Active - power bank victor 20W 10,000 mAh",
      "ar": "اكتيف - شاحن متنقلvictor بقوة 20 واط وسعة 10,000 ملي أمبير"
    },
    "description": {
      "en": "شاحن متنقل Victor 10 بسعة 10,000mAh وقوة 20 واط بتقنية PD وQC3.0 لشحن سريع وآمن. مثالي لهواتف آيفون وسامسونج، مع دعم تابي وتمارا وتوصيل لجميع مناطق السعودية والخليج.",
      "ar": "شاحن متنقل Victor 10 بسعة 10,000mAh وقوة 20 واط بتقنية PD وQC3.0 لشحن سريع وآمن. مثالي لهواتف آيفون وسامسونج، مع دعم تابي وتمارا وتوصيل لجميع مناطق السعودية والخليج."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 9900,
    "imageUrl": "/products/watar-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "active",
      "power",
      "bank",
      "victor",
      "20w",
      "10",
      "000",
      "mah",
      "اكتيف",
      "شاحن",
      "متنقلvictor",
      "بقوة",
      "20",
      "واط"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "victor10",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/%D8%B4%D8%A7%D8%AD%D9%86-%D9%85%D8%AA%D9%86%D9%82%D9%84victor-%D8%A8%D9%82%D9%88%D8%A9-20-%D9%88%D8%A7%D8%B7-%D9%88%D8%B3%D8%B9%D8%A9-10000-%D9%85%D9%84%D9%8A-%D8%A3%D9%85%D8%A8%D9%8A%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/e82aa964-b2db-4f9c-b6dc-79917491cbb9.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-06",
    "storeId": "watar",
    "name": {
      "en": "Zendure ZEN 300 Triple Dash Cam (4K Front + 2K Rear + FHD Cabin) - Super Capacitor",
      "ar": "زندور داش كام ZEN 300 ثلاث كاميرات (أمامية 4K + خلفية 2K + داخلية FHD) بنظام Trio Cam"
    },
    "description": {
      "en": "Secure your drives with 4K Front and 2K Rear resolution using Zendure Dash Cam ZEN 300 Trio! Featuring a Super Capacitor engineered to withstand extreme heat, ensuring total protection inside and out.",
      "ar": "وثّق رحلاتك بدقة 4K للأمامية و2K للخلفية مع داش كام زندور ZEN 300 الثلاثية! مزودة بمكثف سوبر (Super Capacitor) صُمم خصيصاً ليتحمل أقسى درجات الحرارة لضمان حماية سيارتك من الداخل والخارج بأمان مطلق."
    },
    "categoryId": "car",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 99900,
    "imageUrl": "/products/watar-06.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "zendure",
      "zen",
      "300",
      "triple",
      "dash",
      "cam",
      "4k",
      "front",
      "2k",
      "rear",
      "fhd",
      "cabin",
      "super",
      "capacitor"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "850073860137",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/zendure-zen-300-4k-trio-dash-cam",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/1ce7f0e8-87e8-429a-a123-8d9a1c9a9382.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-07",
    "storeId": "watar",
    "name": {
      "en": "JODA MagTack 10000mAh | 35W Power Bank with Built-in USB-C - Orange",
      "ar": "باور بانك جودا (Joda) ماج تاك 10000 مللي أمبير 35 واط - سلك تايب سي مدمج (برتقالي)"
    },
    "description": {
      "en": "⚡ Eye-Catching Power! Joda MagTack (Orange Edition) 10000mAh Power Bank. Turbo 35W charging with a digital display and a built-in durable braided Nylon Type-C cable.",
      "ar": "⚡ طاقة تخطف الأنظار! باور بانك Joda MagTack (الإصدار البرتقالي) سعة 10000 مللي أمبير. شحن توربو 35W مع شاشة رقمية وسلك Type-C من النايلون المجدول مدمج لراحة تامة."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 14900,
    "imageUrl": "/products/watar-07.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "joda",
      "magtack",
      "10000mah",
      "35w",
      "power",
      "bank",
      "with",
      "built",
      "in",
      "usb",
      "orange",
      "باور",
      "بانك",
      "جودا"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "PB028ANUN1",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/-joda-magtack-35w-powerbank-built-in-cable-orange",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/8b618cde-8f97-4c9b-b831-ecb7560fa87c.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-08",
    "storeId": "watar",
    "name": {
      "en": "Zendure SuperMini 20+ 20000mAh 20W PD Power Bank - Black",
      "ar": "باور بانك زندور SuperMini 20+ سعة 20000 مللي أمبير PD 20W - أسود"
    },
    "description": {
      "en": "Zendure SuperMini 20+ in black delivers 20000mAh with up to 20W PD charging , dual USB-C, USB-A, low-power mode, and a 2-year warranty.",
      "ar": "باور بانك زندور SuperMini 20+ باللون الأسود ، سعة 20000 مللي أمبير وشحن PD حتى 20 واط ، مع منفذي USB-C ومنفذ USB-A ووضع طاقة منخفضة وضمان سنتين."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 14900,
    "originalPriceHalalas": 19900,
    "imageUrl": "/products/watar-08.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "zendure",
      "supermini",
      "20+",
      "20000mah",
      "20w",
      "pd",
      "power",
      "bank",
      "black",
      "باور",
      "بانك",
      "زندور",
      "SuperMini",
      "سعة"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "ZDSM20PD20-b-FC",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/Zendure-SuperMini-20000mAh-Black",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/c1edc973-9a66-4fd3-9085-262e754bf4de.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-09",
    "storeId": "watar",
    "name": {
      "en": "Mpow M9 Wireless Earbuds with Touch Control",
      "ar": "سماعة أذن لاسلكية إمباو M9 بتحكم باللمس – صوت ستيريو عالي الجودة وبطارية طويلة"
    },
    "description": {
      "en": "30 ساعة من العمل مع سماعة Playtime Mpow M9 ...",
      "ar": "30 ساعة من العمل مع سماعة Playtime Mpow M9 ..."
    },
    "categoryId": "audio",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 19900,
    "imageUrl": "/products/watar-09.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "mpow",
      "m9",
      "wireless",
      "earbuds",
      "with",
      "touch",
      "control",
      "سماعة",
      "أذن",
      "لاسلكية",
      "إمباو",
      "M9",
      "بتحكم",
      "باللمس"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "BMBH413AB",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/%D8%A7%D9%85%D8%A8%D8%A7%D9%88-%D8%B3%D9%85%D8%A7%D8%B9%D8%A9-%D8%A7%D8%B0%D9%86-%D8%A7%D9%8A%D8%B1%D8%A8%D9%88%D8%AF%D8%B2-%D8%AA%D8%AD%D9%83%D9%85-%D8%A8%D8%A7%D9%84%D9%84%D9%85%D8%B3-m9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/51be2a44-f8e3-4724-a9a8-650ea6b7a8a9.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "watar-10",
    "storeId": "watar",
    "name": {
      "en": "Anker Smart Dual USB Car Charger 24W - Black",
      "ar": "شاحن سيارة انكر ذكي بمنفذين USB بقوة 24W – شحن سريع وآمن بضمان سنتين"
    },
    "description": {
      "en": "شاحن سيارة انكر الذكي بقوة 24W يوفر شحن سريع وآمن لجهازين في نفس الوقت. تصميم أنيق ومتين مع ضمان سنتين وتوصيل سريع لجميع مدن السعودية والخليج.",
      "ar": "شاحن سيارة انكر الذكي بقوة 24W يوفر شحن سريع وآمن لجهازين في نفس الوقت. تصميم أنيق ومتين مع ضمان سنتين وتوصيل سريع لجميع مدن السعودية والخليج."
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "لاينز",
      "ar": "متجر لاينز"
    },
    "priceHalalas": 3900,
    "originalPriceHalalas": 6900,
    "imageUrl": "/products/watar-10.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "anker",
      "smart",
      "dual",
      "usb",
      "car",
      "charger",
      "24w",
      "black",
      "شاحن",
      "سيارة",
      "انكر",
      "ذكي",
      "بمنفذين",
      "USB"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.2351.114326",
    "retailer": {
      "name": {
        "en": "Lines Store",
        "ar": "متجر لاينز"
      },
      "domain": "linesstoresa.com"
    },
    "sourceUrl": "https://linesstoresa.com/en/products/%D8%A7%D9%86%D9%83%D8%B1-%D8%B4%D8%A7%D8%AD%D9%86-%D8%B3%D9%8A%D8%A7%D8%B1%D8%A9-%D8%B0%D9%83%D9%8A-%D9%85%D9%86%D9%81%D8%B0%D9%8A%D9%86",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/01494095-08c4-419c-9bf9-47f5c0982ce2/e1679800-b5ee-451c-ab11-d14e217783bb.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-01",
    "storeId": "noor",
    "name": {
      "en": "Apple 20W USB-C Power Adapter",
      "ar": "فيش شاحن آبل تايب سي 20 واط"
    },
    "description": {
      "en": "⚡️ فيش شاحن أبل تايب سي 20W | شحن سريع وأداء مضموناشحن أجهزتك بكفاءة وسرعة مع محول أبل الأصلي بقوة 20 واط ومنفذ Type-C. مثالي لأجهزة الآيفون، الآيباد، وسماعات AirPods – بفضل تصميمه العملي وكفاءته العالية.🔧 المواصفات الفنية:النوع: محول طاقة USB-Cالقوة: 20 واطالمنفذ: Type-Cالتوافق: آيفون (بدءًا من iPhone 8 حتى الأحدث)، ",
      "ar": "⚡️ فيش شاحن أبل تايب سي 20W | شحن سريع وأداء مضموناشحن أجهزتك بكفاءة وسرعة مع محول أبل الأصلي بقوة 20 واط ومنفذ Type-C. مثالي لأجهزة الآيفون، الآيباد، وسماعات AirPods – بفضل تصميمه العملي وكفاءته العالية.🔧 المواصفات الفنية:النوع: محول طاقة USB-Cالقوة: 20 واطالمنفذ: Type-Cالتوافق: آيفون (بدءًا من iPhone 8 حتى الأحدث)، "
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 11500,
    "originalPriceHalalas": 12500,
    "imageUrl": "/products/noor-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "20w",
      "usb",
      "power",
      "adapter",
      "فيش",
      "شاحن",
      "آبل",
      "تايب",
      "سي",
      "20",
      "واط",
      "mobile-accessories",
      "194252157053"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "194252157053",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D9%81%D9%8A%D8%B4-%D8%B4%D8%A7%D8%AD%D9%86-%D8%A2%D8%A8%D9%84-%D8%AA%D8%A7%D9%8A%D8%A8-%D8%B3%D9%8A-20-%D9%88%D8%A7%D8%B7-apple-adapter-type-c-20w/p525742602",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/0bb18cab-fba4-4cc6-bd14-d3e02a9446c1-1000x1000-jNnbsHwbEw4ndfzOlv2JA5LAQ2kkbQAXtGGe6PQ6.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-02",
    "storeId": "noor",
    "name": {
      "en": "Apple MagSafe Wireless Charger",
      "ar": "شاحن آبل ماج سيف اللاسلكي الأصلي"
    },
    "description": {
      "en": "قائمة المميزات الرئيسيةشاحن ماج سيف يجعل الشحن اللاسلكي سريعًا.يتصل المغناطيس تمامًا بجهاز أيفون 12 أو أيفون 12 برو ويوفر شحنًا لاسلكيًا أسرع يصل إلى 15 واط.يحافظ شاحن ماج سيف على التوافق مع شحن Qi ، لذا يمكن استخدامه لشحن أيفون 8 أو أحدث لاسلكيًا، بالإضافة إلى سماعات الإيربودز مع علبة شحن لاسلكية، كما هو الحال مع أي ش",
      "ar": "قائمة المميزات الرئيسيةشاحن ماج سيف يجعل الشحن اللاسلكي سريعًا.يتصل المغناطيس تمامًا بجهاز أيفون 12 أو أيفون 12 برو ويوفر شحنًا لاسلكيًا أسرع يصل إلى 15 واط.يحافظ شاحن ماج سيف على التوافق مع شحن Qi ، لذا يمكن استخدامه لشحن أيفون 8 أو أحدث لاسلكيًا، بالإضافة إلى سماعات الإيربودز مع علبة شحن لاسلكية، كما هو الحال مع أي ش"
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 17900,
    "imageUrl": "/products/noor-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "magsafe",
      "wireless",
      "charger",
      "شاحن",
      "آبل",
      "ماج",
      "سيف",
      "اللاسلكي",
      "الأصلي",
      "mobile-accessories",
      "mer-114"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "MER-114",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D8%A3%D8%A8%D9%84-%D9%85%D8%A7%D8%AC-%D8%B3%D9%8A%D9%81-%D9%84%D8%A7%D8%B3%D9%84%D9%83%D9%8A-%D8%A3%D8%A8%D9%84-%D8%A7%D9%84%D9%88%D9%83%D8%A7%D9%84%D8%A9-%D8%B6%D9%85%D8%A7%D9%86-%D8%AD%D8%A7%D8%B3%D8%A8%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8/p1200690551",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/yEABpSbhSNZ2cbxoMqTk437V8Q4lc5hw9UOK5Mwm.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-03",
    "storeId": "noor",
    "name": {
      "en": "Apple AirPods (3rd Generation)",
      "ar": "سماعة أبل إيربودز الإصدار الثالث"
    },
    "description": {
      "en": "مواصفات ومميزات سماعة Apple AirPods الإصدار الثالث الأصلية (مع ضمان سنتين) 🎧 مواصفات سماعة AirPods 3مدة التشغيل: 6 ساعات من الاستخدام المتواصل و30 ساعة مع العلبةطريقة الشحن: من خلال علبة شحن تدعم:الشحن اللاسلكي (MagSafe)أو شحن Lightning العاديالاتصال: بلوتوث سريع ومستقر (Bluetooth 5.0) تعمل تلقائيًا عند وضعها في الأذن",
      "ar": "مواصفات ومميزات سماعة Apple AirPods الإصدار الثالث الأصلية (مع ضمان سنتين) 🎧 مواصفات سماعة AirPods 3مدة التشغيل: 6 ساعات من الاستخدام المتواصل و30 ساعة مع العلبةطريقة الشحن: من خلال علبة شحن تدعم:الشحن اللاسلكي (MagSafe)أو شحن Lightning العاديالاتصال: بلوتوث سريع ومستقر (Bluetooth 5.0) تعمل تلقائيًا عند وضعها في الأذن"
    },
    "categoryId": "audio",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 84000,
    "imageUrl": "/products/noor-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "airpods",
      "3rd",
      "generation",
      "سماعة",
      "أبل",
      "إيربودز",
      "الإصدار",
      "الثالث",
      "audio",
      "194253324164"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "194253324164",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D8%B3%D9%85%D8%A7%D8%B9%D8%A9-%D8%A7%D8%A8%D9%84-%D8%A7%D9%8A%D8%B1%D8%A8%D9%88%D8%AF%D8%B2-%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D8%AB%D8%A7%D9%84%D8%AB3-%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A%D8%A9-%D8%B6%D9%85%D8%A7%D9%86-%D8%B3%D9%86%D8%AA%D9%8A%D9%86/p1782232354",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/67a05813-7801-48b1-a913-9536ec7f771f-1000x1000-bH6cJms169pXQWNUdBp5VfeeKv9FkX3WRMtQcCsf.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-04",
    "storeId": "noor",
    "name": {
      "en": "Apple AirPods Pro (2nd Generation) Lightning",
      "ar": "سماعة أبل إيربودز برو الإصدار الثاني"
    },
    "description": {
      "en": "سماعة Apple AirPods Pro الجيل الثاني (بمنفذ Lightning) الأصلية:🎧 المواصفات الفنيةالاتصال: Bluetooth 5.3الشريحة: Apple H2التحكم: مستشعر الضغط للتحكم في التشغيل والمكالماتمدة التشغيل:حتى 6 ساعات من الاستماع المتواصلحتى 4.5 ساعات من التحدثمدة التشغيل مع علبة الشحن:حتى 30 ساعة من الاستماعحتى 24 ساعة من التحدثالشحن السريع:",
      "ar": "سماعة Apple AirPods Pro الجيل الثاني (بمنفذ Lightning) الأصلية:🎧 المواصفات الفنيةالاتصال: Bluetooth 5.3الشريحة: Apple H2التحكم: مستشعر الضغط للتحكم في التشغيل والمكالماتمدة التشغيل:حتى 6 ساعات من الاستماع المتواصلحتى 4.5 ساعات من التحدثمدة التشغيل مع علبة الشحن:حتى 30 ساعة من الاستماعحتى 24 ساعة من التحدثالشحن السريع:"
    },
    "categoryId": "audio",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 105000,
    "imageUrl": "/products/noor-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "airpods",
      "pro",
      "2nd",
      "generation",
      "lightning",
      "سماعة",
      "أبل",
      "إيربودز",
      "برو",
      "الإصدار",
      "الثاني",
      "audio",
      "mer-011"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "MER-011",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D8%B3%D9%85%D8%A7%D8%B9%D8%A9-%D8%A7%D8%A8%D9%84-%D8%A7%D9%8A%D8%B1%D8%A8%D9%88%D8%AF%D8%B2-%D8%A8%D8%B1%D9%88-%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D8%A8%D9%85%D9%86%D9%81%D8%B0-%D9%84%D8%A7%D9%8A%D8%AA%D9%86%D9%86%D8%AC/p592671404",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/e8ad7ee9-af95-4362-a5ec-994c9658a911-1000x1000-CkuV1mEBROkSl8brAWx49W9k9L6VMOI1zKY3Js5B.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-05",
    "storeId": "noor",
    "name": {
      "en": "Apple Lightning Digital AV HDMI Adapter",
      "ar": "وصلة أبل اتش دي Lightning"
    },
    "description": {
      "en": "الميزات الاساسيه:وصلة آبل لايتنينق إلى HDMIيدعم خاصية انعكاس ما يُعرض على شاشة جهازكيتيح لك الاستمتاع بمشاهدة مقاطع فيديو نقية وعالية الوضوح على التلفزيون عالي الوضوح أو شاشة عرض الفيديو أو أي شاشة أخرى متوافقة مع منفذ HDMI.متوافق مع الآي باد (من الجيل الرابع) وآي باد ميني وآيفون 5 و5s و6s و6s بلس وآي بود تاتش من الجيل",
      "ar": "الميزات الاساسيه:وصلة آبل لايتنينق إلى HDMIيدعم خاصية انعكاس ما يُعرض على شاشة جهازكيتيح لك الاستمتاع بمشاهدة مقاطع فيديو نقية وعالية الوضوح على التلفزيون عالي الوضوح أو شاشة عرض الفيديو أو أي شاشة أخرى متوافقة مع منفذ HDMI.متوافق مع الآي باد (من الجيل الرابع) وآي باد ميني وآيفون 5 و5s و6s و6s بلس وآي بود تاتش من الجيل"
    },
    "categoryId": "tech",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 24900,
    "imageUrl": "/products/noor-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "lightning",
      "digital",
      "av",
      "hdmi",
      "adapter",
      "وصلة",
      "أبل",
      "اتش",
      "دي",
      "Lightning",
      "tech",
      "1331551721"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "1331551721",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D9%88%D8%B5%D9%84%D8%A9-%D8%A7%D8%A8%D9%84-%D8%A7%D8%AA%D8%B4-%D8%AF%D9%8A/p1331551721",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/vBEwik6yRb3z9SU5LhUjmxLtzon6ucnXYIx2jyot.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-06",
    "storeId": "noor",
    "name": {
      "en": "Apple Pencil (2nd Generation)",
      "ar": "قلم أبل الأصلي للآيباد الإصدار الثاني"
    },
    "description": {
      "en": "قائمة المميزات الرئيسية يجعل Apple Pencil (الجيل الثاني) أعمالك تنبض بالحياة، فبفضل فترة الانتظار غير الملحوظة، ودقة البكسل الواحد المتناهية، والاستجابة للميل والضغط، يتحول إلى أداة إبداعك المفضلة، أو فرشاة ألوانك، أو قلمك الفحمي، أو حتى قلمك الاعتيادي. فهو يجعل التلوين والرسم والتخطيط وحتى تدوين الملاحظات، أسهل من أي ",
      "ar": "قائمة المميزات الرئيسية يجعل Apple Pencil (الجيل الثاني) أعمالك تنبض بالحياة، فبفضل فترة الانتظار غير الملحوظة، ودقة البكسل الواحد المتناهية، والاستجابة للميل والضغط، يتحول إلى أداة إبداعك المفضلة، أو فرشاة ألوانك، أو قلمك الفحمي، أو حتى قلمك الاعتيادي. فهو يجعل التلوين والرسم والتخطيط وحتى تدوين الملاحظات، أسهل من أي "
    },
    "categoryId": "tech",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 55000,
    "imageUrl": "/products/noor-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "pencil",
      "2nd",
      "generation",
      "قلم",
      "أبل",
      "الأصلي",
      "للآيباد",
      "الإصدار",
      "الثاني",
      "tech",
      "190198893369"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "190198893369",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D9%82%D9%84%D9%85-%D8%A7%D8%A8%D9%84-%D8%A7%D9%84%D8%A7%D8%B5%D9%84%D9%8A-%D9%84%D9%84%D8%A7%D9%8A%D8%A8%D8%A7%D8%AF-%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A/p1016003752",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/lhZR3fE90TSKqYhJ19C6ZJNGKtQGMdqgR5TwBzrJ.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-07",
    "storeId": "noor",
    "name": {
      "en": "Armor Watch Screen Protector 45mm",
      "ar": "حماية ساعة من آرمر 45 مم"
    },
    "description": {
      "en": "الميزات الأساسيةيتميز بحواف مرتفعة تحيط بالشاشة لتوفير حماية إضافيةيتميز بفتحات دقيقة تتيح الوصول بسهولة لجميع الأزرار",
      "ar": "الميزات الأساسيةيتميز بحواف مرتفعة تحيط بالشاشة لتوفير حماية إضافيةيتميز بفتحات دقيقة تتيح الوصول بسهولة لجميع الأزرار"
    },
    "categoryId": "mobile-accessories",
    "brand": {
      "en": "Armor",
      "ar": "آرمر"
    },
    "priceHalalas": 3500,
    "imageUrl": "/products/noor-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "armor",
      "watch",
      "screen",
      "protector",
      "45mm",
      "حماية",
      "ساعة",
      "من",
      "آرمر",
      "45",
      "مم",
      "mobile-accessories",
      "mer-317"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "MER-317",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D8%AD%D9%85%D8%A7%D9%8A%D8%A9-%D8%B3%D8%A7%D8%B9%D8%A9-%D9%85%D9%86-%D8%A7%D8%B1%D9%85%D8%B1-45mm/p1974544224",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/38aB7gz0fBJAIgaPGWPruqBf8qVxrEwkqw924OnW.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-08",
    "storeId": "noor",
    "name": {
      "en": "Apple Watch Ultra 2 Titanium 49mm",
      "ar": "ساعة أبل ألترا 49 مم الإصدار الثاني"
    },
    "description": {
      "en": "🕒 ساعة آبل ألترا 49 مم – قوة الأداء وأناقة المغامرةصُممت للمحترفين وعشاق المغامرة، تجمع Apple Watch Ultra بين أقوى تقنيات آبل وأعلى معايير التحمل لمرافقتك في أصعب التحديات.المميزات:شاشة Retina Always-On مقاس 49 مم – سطوع فائق يصل حتى 2000 شمعة لعرض واضح تحت أشعة الشمسإطار من التيتانيوم خفيف الوزن ومتين للغايةزر Action",
      "ar": "🕒 ساعة آبل ألترا 49 مم – قوة الأداء وأناقة المغامرةصُممت للمحترفين وعشاق المغامرة، تجمع Apple Watch Ultra بين أقوى تقنيات آبل وأعلى معايير التحمل لمرافقتك في أصعب التحديات.المميزات:شاشة Retina Always-On مقاس 49 مم – سطوع فائق يصل حتى 2000 شمعة لعرض واضح تحت أشعة الشمسإطار من التيتانيوم خفيف الوزن ومتين للغايةزر Action"
    },
    "categoryId": "watches",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 288800,
    "imageUrl": "/products/noor-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "watch",
      "ultra",
      "titanium",
      "49mm",
      "ساعة",
      "أبل",
      "ألترا",
      "49",
      "مم",
      "الإصدار",
      "الثاني",
      "watches",
      "mer-216"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "MER-216",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D8%B3%D8%A7%D8%B9%D8%A9-%D8%A7%D8%A8%D9%84-%D8%A7%D9%84%D8%AA%D8%B1%D8%A7-49-%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D8%B6%D9%85%D8%A7%D9%86-%D8%AD%D8%A7%D8%B3%D8%A8%D8%A7%D8%AA-%D8%B3%D9%86%D8%AA%D9%8A%D9%86/p1415652826",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/ea3e6549-29f9-49bf-9f8b-df089f3df47c-1000x1000-bm5qlm0Uo138tTXHnGJpxxFxRVf9t660DbHeHw8m.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "noor-09",
    "storeId": "noor",
    "name": {
      "en": "Apple Watch Series 8 Aluminum 45mm",
      "ar": "ساعة أبل الإصدار الثامن ألمنيوم 45 مم"
    },
    "description": {
      "en": "🕒 ساعة آبل الإصدار الثامن – ألمنيوم 45 مم | أداء متطور وأناقة متكاملةاستمتع بتجربة ذكية لا مثيل لها مع ساعة Apple Watch Series 8، تجمع بين الفخامة والتقنيات الصحية المتطورة لمواكبة أسلوب حياتك النشط!💡 المميزات: ⌚ شاشة Retina Always-On بحجم 45 ملم – مضيئة باستمرار لرؤية واضحة في جميع الأوقات 🎨 إطار أنيق من الألمنيوم ",
      "ar": "🕒 ساعة آبل الإصدار الثامن – ألمنيوم 45 مم | أداء متطور وأناقة متكاملةاستمتع بتجربة ذكية لا مثيل لها مع ساعة Apple Watch Series 8، تجمع بين الفخامة والتقنيات الصحية المتطورة لمواكبة أسلوب حياتك النشط!💡 المميزات: ⌚ شاشة Retina Always-On بحجم 45 ملم – مضيئة باستمرار لرؤية واضحة في جميع الأوقات 🎨 إطار أنيق من الألمنيوم "
    },
    "categoryId": "watches",
    "brand": {
      "en": "Apple",
      "ar": "أبل"
    },
    "priceHalalas": 175300,
    "imageUrl": "/products/noor-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "apple",
      "watch",
      "series",
      "aluminum",
      "45mm",
      "ساعة",
      "أبل",
      "الإصدار",
      "الثامن",
      "ألمنيوم",
      "45",
      "مم",
      "watches",
      "mer-207"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "MER-207",
    "retailer": {
      "name": {
        "en": "Mirsal Telecom",
        "ar": "مرسال للاتصالات"
      },
      "domain": "mirsal2200.com"
    },
    "sourceUrl": "https://mirsal2200.com/%D8%B3%D8%A7%D8%B9%D8%A9-%D8%A7%D8%A8%D9%84-%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D8%AB%D8%A7%D9%85%D9%86-%D8%A7%D9%84%D9%85%D9%86%D9%8A%D9%88%D9%85-45-mm/p1542691715",
    "imageSourceUrl": "https://cdn.salla.sa/lWaen/398333c4-2eba-4e83-9956-a72d1b165ac4-1000x1000-XlKQkqErrZiRmZoXdFibq5OdLaYwB3mQUeyNGhOZ.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-01",
    "storeId": "pixel",
    "name": {
      "en": "LG 45” UltraGear WUHD 5120 x 2160 5K OLED, 165Hz Or WFHD 330Hz Dual Mode, 0.03ms, FreeSync Premium Pro Compatible Gaming Monitor",
      "ar": "شاشة ألعاب LG UltraGear OLED مقاس 45 بوصة بدقة WUHD 5K (5120 × 2160)، وتدعم الوضع المزدوج بمعدل تحديث 165Hz بدقة WUHD أو 330Hz بدقة WFHD، مع"
    },
    "description": {
      "en": "LG 45” UltraGear WUHD 5120 x 2160 5K OLED, 165Hz Or WFHD 330Hz Dual Mode, 0.03ms, FreeSync Premium Pro Compatible Gaming Monitor",
      "ar": "شاشة ألعاب LG UltraGear OLED مقاس 45 بوصة بدقة WUHD 5K (5120 × 2160)، وتدعم الوضع المزدوج بمعدل تحديث 165Hz بدقة WUHD أو 330Hz بدقة WFHD، مع زمن استجابة 0.03ms وتوافق مع تقنية FreeSync Premium Pro. متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "tech",
    "brand": {
      "en": "LG",
      "ar": "إل جي"
    },
    "priceHalalas": 699900,
    "originalPriceHalalas": 749900,
    "imageUrl": "/products/pixel-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "lg",
      "45”",
      "ultragear",
      "wuhd",
      "5120",
      "2160",
      "5k",
      "oled",
      "165hz",
      "or",
      "wfhd",
      "330hz",
      "dual",
      "mode"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-11108",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/monitor/45gx950a-b-lg-45-ultragear-wuhd-5120-x-2160-5k-oled-165hz-or-wfhd-330hz-dual-mode-0-03ms-freesync-premium-pro-compatible-gaming-monitor-11108",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/11108/image_1024?unique=bd5434d",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-02",
    "storeId": "pixel",
    "name": {
      "en": "Asus ROG Keris Wireless AimPoint 2.4GHz & BT, 36000 dpi, Black Mouse",
      "ar": "ماوس قيمنق لاسلكي ASUS ROG Keris AimPoint – اتصال 2.4GHz وبلوتوث، دقة 36000 DPI، أسود"
    },
    "description": {
      "en": "Asus ROG Keris Wireless AimPoint 2.4GHz & BT, 36000 dpi, Black Mouse",
      "ar": "ماوس قيمنق لاسلكي ASUS ROG Keris AimPoint – اتصال 2.4GHz وبلوتوث، دقة 36000 DPI، أسود متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "gaming",
    "brand": {
      "en": "ASUS",
      "ar": "أسوس"
    },
    "priceHalalas": 29900,
    "originalPriceHalalas": 39900,
    "imageUrl": "/products/pixel-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "asus",
      "rog",
      "keris",
      "wireless",
      "aimpoint",
      "2.4ghz",
      "bt",
      "36000",
      "dpi",
      "black",
      "mouse",
      "ماوس",
      "قيمنق",
      "لاسلكي"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-9105",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/mouse/90mp02v0-bmua00-asus-rog-keris-wireless-aimpoint-2-4ghz-bt-36000-dpi-black-mouse-9105",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/9105/image_1024?unique=e887fca",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-03",
    "storeId": "pixel",
    "name": {
      "en": "Asus ROG Swift PG27AQWP-W, 26.5-inch, QHD, Tandem OLED, Dual-Mode (QHD @540Hz, HD @720Hz), 0.02ms (GTG), TrueBlack Glossy, White gaming moni",
      "ar": "شاشة الألعاب ASUS ROG Swift PG27AQWP-W مقاس 26.5 بوصة، بدقة QHD، بلوحة Tandem OLED، ووضع مزدوج QHD بتردد 540Hz / HD بتردد 720Hz، وزمن استجاب"
    },
    "description": {
      "en": "Asus ROG Swift PG27AQWP-W, 26.5-inch, QHD, Tandem OLED, Dual-Mode (QHD @540Hz, HD @720Hz), 0.02ms (GTG), TrueBlack Glossy, White gaming monitor",
      "ar": "شاشة الألعاب ASUS ROG Swift PG27AQWP-W مقاس 26.5 بوصة، بدقة QHD، بلوحة Tandem OLED، ووضع مزدوج QHD بتردد 540Hz / HD بتردد 720Hz، وزمن استجابة 0.02ms (GTG)، مع سطح TrueBlack Glossy، باللون الأبيض. متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "tech",
    "brand": {
      "en": "ASUS",
      "ar": "أسوس"
    },
    "priceHalalas": 479900,
    "originalPriceHalalas": 539900,
    "imageUrl": "/products/pixel-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "asus",
      "rog",
      "swift",
      "pg27aqwp",
      "26.5",
      "inch",
      "qhd",
      "tandem",
      "oled",
      "dual",
      "mode",
      "@540hz",
      "hd",
      "@720hz"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-9217",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/monitor/90lm0cf2-b01971-asus-rog-swift-pg27aqwp-w-26-5-inch-qhd-tandem-oled-dual-mode-qhd-540hz-hd-720hz-0-02ms-gtg-trueblack-glossy-white-gaming-monitor-9217",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/9217/image_1024?unique=5d14b3d",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-04",
    "storeId": "pixel",
    "name": {
      "en": "GIGABYTE GS25F2A, 24.5-inch FHD (1920 x 1080), SS IPS, 240Hz, 1ms (GTG), AMD FreeSync Premium, HDR Ready, Low Blue Light, Black Gaming Monit",
      "ar": "شاشة الألعاب GIGABYTE GS25F2A مقاس 24.5 بوصة، بدقة FHD 1920×1080، بلوحة SS IPS، ومعدل تحديث 240Hz، وزمن استجابة 1ms (GTG)، مع دعم AMD FreeSy"
    },
    "description": {
      "en": "GIGABYTE GS25F2A, 24.5-inch FHD (1920 x 1080), SS IPS, 240Hz, 1ms (GTG), AMD FreeSync Premium, HDR Ready, Low Blue Light, Black Gaming Monitor",
      "ar": "شاشة الألعاب GIGABYTE GS25F2A مقاس 24.5 بوصة، بدقة FHD 1920×1080، بلوحة SS IPS، ومعدل تحديث 240Hz، وزمن استجابة 1ms (GTG)، مع دعم AMD FreeSync Premium وHDR Ready وتقنية Low Blue Light، باللون الأسود. متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "tech",
    "brand": {
      "en": "GIGABYTE",
      "ar": "جيجابايت"
    },
    "priceHalalas": 42900,
    "originalPriceHalalas": 59900,
    "imageUrl": "/products/pixel-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "gigabyte",
      "gs25f2a",
      "24.5",
      "inch",
      "fhd",
      "1920",
      "1080",
      "ss",
      "ips",
      "240hz",
      "1ms",
      "gtg",
      "amd",
      "freesync"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-13867",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/monitor/gs25f2a-ek-gigabyte-gs25f2a-24-5-inch-fhd-1920-x-1080-ss-ips-240hz-1ms-gtg-amd-freesync-premium-hdr-ready-low-blue-light-black-gaming-monitor-13867",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/13867/image_1024?unique=7777480",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-05",
    "storeId": "pixel",
    "name": {
      "en": "RAZER BlackShark V3 Pro - Counter-Strike 2 Edition Gaming Headset",
      "ar": "سماعة قيمنق Razer BlackShark V3 Pro – إصدار Counter-Strike 2"
    },
    "description": {
      "en": "RAZER BlackShark V3 Pro - Counter-Strike 2 Edition Gaming Headset",
      "ar": "سماعة قيمنق Razer BlackShark V3 Pro – إصدار Counter-Strike 2 متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "audio",
    "brand": {
      "en": "Razer",
      "ar": "ريزر"
    },
    "priceHalalas": 99900,
    "originalPriceHalalas": 104900,
    "imageUrl": "/products/pixel-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "razer",
      "blackshark",
      "v3",
      "pro",
      "counter",
      "strike",
      "edition",
      "gaming",
      "headset",
      "سماعة",
      "قيمنق",
      "Razer",
      "BlackShark",
      "V3"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-15075",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/headset/rz04-05400800-r3m1-razer-blackshark-v3-pro-counter-strike-2-edition-gaming-headset-15075",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/15075/image_1024?unique=5f3ea02",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-06",
    "storeId": "pixel",
    "name": {
      "en": "Razer BlackWidow V4 Green Mechanical Tactile & Clicky Switches, Macro Keys 6, Magnetic Wrist Rest, Black Gaming Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 كامل الحجم، مفاتيح ميكانيكية Green تكتايل وصوت Clicky، 6 أزرار ماكرو، مسند معصم مغناطيسي، باللون الأسود"
    },
    "description": {
      "en": "Razer BlackWidow V4 Green Mechanical Tactile & Clicky Switches, Macro Keys 6, Magnetic Wrist Rest, Black Gaming Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 كامل الحجم، مفاتيح ميكانيكية Green تكتايل وصوت Clicky، 6 أزرار ماكرو، مسند معصم مغناطيسي، باللون الأسود متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "gaming",
    "brand": {
      "en": "Razer",
      "ar": "ريزر"
    },
    "priceHalalas": 54900,
    "originalPriceHalalas": 74900,
    "imageUrl": "/products/pixel-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "razer",
      "blackwidow",
      "v4",
      "green",
      "mechanical",
      "tactile",
      "clicky",
      "switches",
      "macro",
      "keys",
      "magnetic",
      "wrist",
      "rest",
      "black"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-11548",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/keyboard/rz03-04690100-r3m1-razer-blackwidow-v4-green-mechanical-tactile-clicky-switches-macro-keys-6-magnetic-wrist-rest-black-gaming-keyboard-11548",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/11548/image_1024?unique=359415e",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-07",
    "storeId": "pixel",
    "name": {
      "en": "Razer BlackWidow V4 Low-Profile HyperSpeed, Razer Yellow Switch, dual-wireless, ULTRA-SLIM Black Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 Low-Profile HyperSpeed لاسلكي، مفاتيح Razer Yellow، اتصال مزدوج لاسلكي، تصميم نحيف جدًا، باللون الأسود"
    },
    "description": {
      "en": "Razer BlackWidow V4 Low-Profile HyperSpeed, Razer Yellow Switch, dual-wireless, ULTRA-SLIM Black Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 Low-Profile HyperSpeed لاسلكي، مفاتيح Razer Yellow، اتصال مزدوج لاسلكي، تصميم نحيف جدًا، باللون الأسود متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "gaming",
    "brand": {
      "en": "Razer",
      "ar": "ريزر"
    },
    "priceHalalas": 64900,
    "originalPriceHalalas": 84900,
    "imageUrl": "/products/pixel-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "razer",
      "blackwidow",
      "v4",
      "low",
      "profile",
      "hyperspeed",
      "yellow",
      "switch",
      "dual",
      "wireless",
      "ultra",
      "slim",
      "black",
      "keyboard"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-11549",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/keyboard/rz03-05271500-r3m1-razer-blackwidow-v4-low-profile-hyperspeed-razer-yellow-switch-dual-wireless-ultra-slim-black-keyboard-11549",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/11549/image_1024?unique=14fb05a",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-08",
    "storeId": "pixel",
    "name": {
      "en": "Razer BlackWidow V4 Low Profile HyperSpeed Wireless, Mechanical Switches Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 Low Profile HyperSpeed لاسلكي، مفاتيح ميكانيكية، باللون الأسود"
    },
    "description": {
      "en": "Razer BlackWidow V4 Low Profile HyperSpeed Wireless, Mechanical Switches Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 Low Profile HyperSpeed لاسلكي، مفاتيح ميكانيكية، باللون الأسود متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "gaming",
    "brand": {
      "en": "Razer",
      "ar": "ريزر"
    },
    "priceHalalas": 67900,
    "originalPriceHalalas": 84900,
    "imageUrl": "/products/pixel-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "razer",
      "blackwidow",
      "v4",
      "low",
      "profile",
      "hyperspeed",
      "wireless",
      "mechanical",
      "switches",
      "keyboard",
      "كيبورد",
      "ألعاب",
      "Razer",
      "BlackWidow"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-11550",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/keyboard/rz03-05270100-r3m1-razer-blackwidow-v4-low-profile-hyperspeed-wireless-mechanical-switches-keyboard-11550",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/11550/image_1024?unique=bba58f3",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "pixel-09",
    "storeId": "pixel",
    "name": {
      "en": "Razer BlackWidow V4 Low-profile Tenkeyless HyperSpeed (Green Switch) wireless, ultra-slim Black Gaming Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 Low-profile Tenkeyless HyperSpeed لاسلكي، مفاتيح منخفضة الارتفاع (Green Switch)، تصميم نحيف جدًا، بدون لوحة"
    },
    "description": {
      "en": "Razer BlackWidow V4 Low-profile Tenkeyless HyperSpeed (Green Switch) wireless, ultra-slim Black Gaming Keyboard",
      "ar": "كيبورد ألعاب Razer BlackWidow V4 Low-profile Tenkeyless HyperSpeed لاسلكي، مفاتيح منخفضة الارتفاع (Green Switch)، تصميم نحيف جدًا، بدون لوحة أرقام (TKL)، إضاءة Chroma RGB، باللون الأسود متوفر لدى إنفيني آرك السعودية (infiniarc.com)."
    },
    "categoryId": "gaming",
    "brand": {
      "en": "Razer",
      "ar": "ريزر"
    },
    "priceHalalas": 62900,
    "originalPriceHalalas": 71900,
    "imageUrl": "/products/pixel-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "razer",
      "blackwidow",
      "v4",
      "low",
      "profile",
      "tenkeyless",
      "hyperspeed",
      "green",
      "switch",
      "wireless",
      "ultra",
      "slim",
      "black",
      "gaming"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "INF-11551",
    "retailer": {
      "name": {
        "en": "InfiniArc Saudi Arabia",
        "ar": "إنفيني آرك السعودية"
      },
      "domain": "infiniarc.com"
    },
    "sourceUrl": "https://www.infiniarc.com/shop/keyboard/rz03-05450500-r3m1-razer-blackwidow-v4-low-profile-tenkeyless-hyperspeed-green-switch-wireless-ultra-slim-black-gaming-keyboard-11551",
    "imageSourceUrl": "https://www.infiniarc.com/web/image/product.template/11551/image_1024?unique=f38528f",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-01",
    "storeId": "shifa",
    "name": {
      "en": "BIODANCE Bio Collagen Real Deep Mask",
      "ar": "ماسك عناية شاملة BIODANCE Bio Collagen Real Deep Mask"
    },
    "description": {
      "en": "BIODANCE Bio Collagen Real Deep Mask sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "ماسك BIODANCE Bio Collagen Real Deep Mask – ترطيب عميق وشد فوري للبشرةإذا كنتِ تبحثين عن أفضل ماسك كولاجين للوجه في السعودية يمنحك ترطيبًا مكثفًا، شد فوري، وتفتيح ملحوظ، فإن ماسك BIODANCE Bio Collagen Real Deep Mask هو الحل المثالي للعناية الشاملة بالبشرة.ما هو ماسك BIODANCE Bio Collagen Real Deep Mask؟هو شيت ماسك كوري"
    },
    "categoryId": "beauty",
    "brand": {
      "en": "BIODANCE",
      "ar": "بيودانس"
    },
    "priceHalalas": 6440,
    "imageUrl": "/products/shifa-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "biodance",
      "bio",
      "collagen",
      "real",
      "deep",
      "mask",
      "ماسك",
      "عناية",
      "شاملة",
      "BIODANCE",
      "Bio",
      "Collagen",
      "Real",
      "Deep"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "1245979668",
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/biodance-bio-collagen-real-deep-mask/p1245979668",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/8ed629f9-1eaa-472d-b02c-5f3e5bbb9191-1000x1000-kOL3PtRxXwf9WKTio8RWKpEbKe3wYFm4bGmdeueC.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-02",
    "storeId": "shifa",
    "name": {
      "en": "Bepanthen Moisturizing Cream - 100g",
      "ar": "بيبانثين كريم المرطب، يرطب الجلد الجاف 100 جم"
    },
    "description": {
      "en": "Bepanthen Moisturizing Cream - 100g sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "بيبانثين كريم مرطب للجلد الجاف 100 جم – ترطيب عميق وعناية يومية للبشرةإذا كنت تبحث عن أفضل كريم مرطب للجلد الجاف في السعودية يمنحك ترطيبًا عميقًا ويحافظ على نعومة بشرتك، فإن بيبانثين كريم مرطب 100 جم هو الحل المثالي للعناية اليومية بالبشرة الجافة والمتضررة.لماذا تختار بيبانثين كريم مرطب؟يحتوي كريم بيبانثين على المادة ا"
    },
    "categoryId": "pharmacy",
    "brand": {
      "en": "Bepanthen",
      "ar": "بيبانثين"
    },
    "priceHalalas": 7498,
    "imageUrl": "/products/shifa-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "bepanthen",
      "moisturizing",
      "cream",
      "100g",
      "بيبانثين",
      "كريم",
      "المرطب،",
      "يرطب",
      "الجلد",
      "الجاف",
      "100",
      "جم",
      "pharmacy",
      "1514969457"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "1514969457",
    "variant": {
      "en": "100 g Tube",
      "ar": "100 جم"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/bepanthen-moisturizing-cream-100g/p1514969457",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/f4e76176-4c94-42bf-9c66-28d395a60cbe-1000x1000-t8c0rEdeVhrdMYRmkhXNuZ0NaqBRRoLyqmTVyvZC.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-03",
    "storeId": "shifa",
    "name": {
      "en": "LANEIGE Lip Sleeping Mask Berry - 20g",
      "ar": "لا نيج قناع النوم للشفاه بيري إكس 20 جم"
    },
    "description": {
      "en": "LANEIGE Lip Sleeping Mask Berry - 20g sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "لا نيج قناع النوم للشفاه بيري EX 20 جممناسب لموقع صيدلية العناية والدواء في السعودية مع دمج الكلمات المفتاحية الأكثر بحثًا داخل النص لزيادة الظهور في نتائج Google السعودية 👇لا نيج قناع النوم للشفاه بيري EX 20 جم – ترطيب مكثف وشفاه ناعمة طوال الليلإذا كنتِ تبحثين عن أفضل ماسك شفاه ليلي في السعودية يمنحك شفاه ناعمة وخال"
    },
    "categoryId": "beauty",
    "brand": {
      "en": "LANEIGE",
      "ar": "لانيج"
    },
    "priceHalalas": 4888,
    "imageUrl": "/products/shifa-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "laneige",
      "lip",
      "sleeping",
      "mask",
      "berry",
      "20g",
      "لا",
      "نيج",
      "قناع",
      "النوم",
      "للشفاه",
      "بيري",
      "إكس",
      "20"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "1827270274",
    "variant": {
      "en": "20 g Jar",
      "ar": "20 جم"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/laneige-lip-sleeping-mask-berry-20g/p1827270274",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/21a8842a-02bf-44d2-9dd8-53405dc9c116-1000x1000-XNSa1oD5kEhInfG2FywQeVzSu3fqNqPCPhibreUn.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-04",
    "storeId": "shifa",
    "name": {
      "en": "Bepanthen Skin Moisturizer Cream - 30g",
      "ar": "بيبانثين كريم مرطب للجلد الجاف 30 جم"
    },
    "description": {
      "en": "Bepanthen Skin Moisturizer Cream - 30g sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "كريم بيبانثين المرطب 30 جم – أفضل مرطب للبشرة الجافة والمتضررة بفيتامين B5إذا كنت تبحث عن أفضل كريم مرطب للبشرة الجافة في السعودية يمنحك ترطيبًا عميقًا ويعيد للبشرة نعومتها الطبيعية، فإن كريم بيبانثين المرطب 30 جم (Bepanthen Skin Moisturizer Cream) هو الخيار المثالي للعناية اليومية بالبشرة الجافة والمتهيجة.يحتوي كريم ب"
    },
    "categoryId": "pharmacy",
    "brand": {
      "en": "Bepanthen",
      "ar": "بيبانثين"
    },
    "priceHalalas": 2898,
    "imageUrl": "/products/shifa-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "bepanthen",
      "skin",
      "moisturizer",
      "cream",
      "30g",
      "بيبانثين",
      "كريم",
      "مرطب",
      "للجلد",
      "الجاف",
      "30",
      "جم",
      "pharmacy",
      "323599681"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "323599681",
    "variant": {
      "en": "30 g Tube",
      "ar": "30 جم"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/bepanthen-skin-moisturizer-cream-30g/p323599681",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/59b8f46e-a10a-4874-a268-31cd13bdde38-1000x1000-gY2jPxTcDUSXprLEHGj5UXhHRhV87lOncEj6qLcp.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-05",
    "storeId": "shifa",
    "name": {
      "en": "Jamieson Vitamin B12 1000mcg Fast Dissolving",
      "ar": "فيتا ب 12 - 1000 مايكروجرام أقراص سريعة الذوبان"
    },
    "description": {
      "en": "Jamieson Vitamin B12 1000mcg Fast Dissolving sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "جاميسون فيتامين ب12 1000 ميكروجرام سريع الذوبان – دعم الطاقة والأعصابإذا كنت تبحث عن حبوب فيتامين ب12 أصلية في السعودية لدعم الطاقة وتقليل الإرهاق وتحسين وظائف الأعصاب، فإن Jamieson Vitamin B12 1000 mcg هو مكمل غذائي عالي الفعالية بتركيبة متقدمة من ميثيل كوبالامين سريع الامتصاص تحت اللسان.لماذا فيتامين ب12 مهم للجسم؟في"
    },
    "categoryId": "supplements",
    "brand": {
      "en": "Jamieson",
      "ar": "جاميسون"
    },
    "priceHalalas": 6285,
    "imageUrl": "/products/shifa-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "jamieson",
      "vitamin",
      "b12",
      "1000mcg",
      "fast",
      "dissolving",
      "فيتا",
      "12",
      "1000",
      "مايكروجرام",
      "أقراص",
      "سريعة",
      "الذوبان",
      "supplements"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "825174737",
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/jamieson-vitamin-b12-1000mcg-fast-dissolving/p825174737",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/ff86a94b-1c89-4358-a037-55a7a205bf1d-1000x1000-qGIK5fJIkxOO431Ekl4KDrhS2GZRt5PkhIzoZXgP.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-06",
    "storeId": "shifa",
    "name": {
      "en": "Garnier SkinActive Vitamin C Brightening Mask - 28g",
      "ar": "جارنييه سكين اكتيف قناع للتفتيح الفوري 28جم"
    },
    "description": {
      "en": "Garnier SkinActive Vitamin C Brightening Mask - 28g sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "جارنييه سكين اكتيف قناع فيتامين C للتفتيح الفوري 28 جم – إشراقة ملحوظة خلال 15 دقيقةإذا كنتِ تبحثين عن أفضل ماسك لتفتيح البشرة في السعودية يمنحك إشراقة فورية وترطيب عميق خلال دقائق، فإن جارنييه سكين اكتيف قناع فيتامين C للتفتيح السريع هو الحل المثالي لبشرة أكثر نضارة وتوهجًا.ما هو قناع جارنييه فيتامين C للتفتيح؟هو شيت "
    },
    "categoryId": "beauty",
    "brand": {
      "en": "Garnier",
      "ar": "غارنييه"
    },
    "priceHalalas": 1811,
    "imageUrl": "/products/shifa-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "garnier",
      "skinactive",
      "vitamin",
      "brightening",
      "mask",
      "28g",
      "جارنييه",
      "سكين",
      "اكتيف",
      "قناع",
      "للتفتيح",
      "الفوري",
      "28جم",
      "beauty"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "1326519799",
    "variant": {
      "en": "28 g Mask",
      "ar": "28 جم"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/garnier-vitamin-c-brightening-mask-28g/p1326519799",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/707f96f7-90c2-4b7a-99e7-ea1774a2c2cd-1000x1000-FQNrlqwI7FevMIb0Wn9DULtYdmFrk83pKHZHAxFM.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-07",
    "storeId": "shifa",
    "name": {
      "en": "Omega Mind Omega-3 Syrup - 100ml",
      "ar": "أوميجا مايند اوميجا 3 شراب - 100 مل"
    },
    "description": {
      "en": "Omega Mind Omega-3 Syrup - 100ml sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "أوميجا مايند أوميجا 3 شراب 100 مل | DHA للأطفال لدعم نمو الدماغ والتركيزإذا كنتِ تبحثين عن أفضل أوميغا 3 للأطفال في السعودية لدعم التركيز ونمو الدماغ، فإن أوميجا مايند شراب 100 مل هو خيار مثالي بتركيز عالٍ من حمض الدوكوساهيكسانويك (DHA) بجرعة 1200 مجم لكل 5 مل.يُعد DHA من أهم أحماض أوميغا 3 الدهنية الضرورية لنمو الدماغ"
    },
    "categoryId": "supplements",
    "brand": {
      "en": "Omega Mind",
      "ar": "أوميجا مايند"
    },
    "priceHalalas": 14950,
    "imageUrl": "/products/shifa-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "omega",
      "mind",
      "syrup",
      "100ml",
      "أوميجا",
      "مايند",
      "اوميجا",
      "شراب",
      "100",
      "مل",
      "omega mind",
      "supplements",
      "856774002"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "856774002",
    "variant": {
      "en": "100 ml Bottle",
      "ar": "100 مل"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/omega-mind-omega-3-syrup-100ml/p856774002",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/ad73b229-32e2-4803-a160-85597c158540-1000x1000-0ZyjnVeCpI9qo1hqZnMGZMhu82Py1ocTJu5UUnQF.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-08",
    "storeId": "shifa",
    "name": {
      "en": "JP Omega-3 Fish Oil 567mg - 30 Capsules",
      "ar": "جي بي اوميجا 3 زيت السمك 567 مجم 30 كبسولة"
    },
    "description": {
      "en": "JP Omega-3 Fish Oil 567mg - 30 Capsules sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "جي بي أوميجا 3 زيت السمك 567 مجم – 30 كبسولة | مكمل أوميغا 3 لصحة القلب والدماغإذا كنت تبحث عن أفضل أوميغا 3 في السعودية لدعم صحة القلب والدماغ والمفاصل، فإن جي بي أوميجا 3 زيت السمك 567 مجم – 30 كبسولة هو مكمل غذائي متكامل يحتوي على تركيز فعال من أحماض أوميجا 3 الدهنية الأساسية (EPA & DHA) لدعم الصحة العامة.تُعد أحماض"
    },
    "categoryId": "supplements",
    "brand": {
      "en": "JP Healthcare",
      "ar": "جي بي"
    },
    "priceHalalas": 6900,
    "imageUrl": "/products/shifa-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "jp",
      "omega",
      "fish",
      "oil",
      "567mg",
      "30",
      "capsules",
      "جي",
      "بي",
      "اوميجا",
      "زيت",
      "السمك",
      "567",
      "مجم"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "116042621",
    "variant": {
      "en": "30 Capsules",
      "ar": "30 كبسولة"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/jp-omega-3-567mg-30-capsules/p116042621",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/decc9227-0790-4097-a523-d91253a82bb5-1000x1000-HzzDAt9S4Jwqi5VdsvPBwsrGBgKlXdOThDaQ6QXk.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-09",
    "storeId": "shifa",
    "name": {
      "en": "Vitalife Multivitamin Energy - 30 Capsules",
      "ar": "فيتالايف 30 كبسولة"
    },
    "description": {
      "en": "Vitalife Multivitamin Energy - 30 Capsules sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "فيتالايف 30 كبسولة | Vitalife 30 Softgel Capsulesإذا كنت تبحث عن مكمل غذائي للطاقة والنشاط في السعودية يدعم الجسم في فترات الإرهاق والتعب، فإن فيتالايف 30 كبسولة هو خيارك المثالي. تركيبة متكاملة من الفيتامينات المتعددة والمعادن مع الجينسنج والليسيثين صُممت لدعم الحيوية، تحسين الأداء البدني، وتعزيز التركيز الذهني، مما ي"
    },
    "categoryId": "supplements",
    "brand": {
      "en": "Vitalife",
      "ar": "فيتالايف"
    },
    "priceHalalas": 3818,
    "imageUrl": "/products/shifa-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "vitalife",
      "multivitamin",
      "energy",
      "30",
      "capsules",
      "فيتالايف",
      "كبسولة",
      "supplements",
      "619035755"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "619035755",
    "variant": {
      "en": "30 Capsules",
      "ar": "30 كبسولة"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/vitalife-30-capsules-multivitamin-energy/p619035755",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/75dec681-668a-4764-9641-a90df07bc0b7-1000x1000-ogiFSVdpEssaGmSD6YmcyuHobNRvgqTfAZzlfXIn.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "shifa-10",
    "storeId": "shifa",
    "name": {
      "en": "Maxical Calcium + Vitamin D - 30 Tablets",
      "ar": "ماكسيكال، مكمل كالسيوم للحفاظ على صحة العظام - 30 قرص"
    },
    "description": {
      "en": "Maxical Calcium + Vitamin D - 30 Tablets sold directly by Care Zone Pharmacy (carezone.sa).",
      "ar": "ماكسيكال 30 قرص | Maxical Calcium + Vitamin Dإذا كنت تبحث عن مكمل كالسيوم للعظام لدعم قوة العظام والأسنان وتعويض نقص الكالسيوم، فإن ماكسيكال 30 قرص يوفر تركيبة فعالة تحتوي على كالسيوم 600 ملغ مع فيتامين د 200 وحدة دولية لدعم الامتصاص وتحسين الاستفادة من الكالسيوم داخل الجسم.ما هو ماكسيكال؟Maxical هو مكمل غذائي يحتوي عل"
    },
    "categoryId": "supplements",
    "brand": {
      "en": "Maxical",
      "ar": "ماكسيكال"
    },
    "priceHalalas": 2040,
    "imageUrl": "/products/shifa-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "maxical",
      "calcium",
      "vitamin",
      "30",
      "tablets",
      "ماكسيكال،",
      "مكمل",
      "كالسيوم",
      "للحفاظ",
      "على",
      "صحة",
      "العظام",
      "قرص",
      "supplements"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "339242319",
    "variant": {
      "en": "30 Tablets",
      "ar": "30 قرص"
    },
    "retailer": {
      "name": {
        "en": "Care Zone Pharmacy",
        "ar": "صيدلية منطقة العناية"
      },
      "domain": "carezone.sa"
    },
    "sourceUrl": "https://carezone.sa/maxical-calcium-vitamin-d-30-tablets/p339242319",
    "imageSourceUrl": "https://cdn.salla.sa/NKGgPY/37b36c5f-edf8-46ae-ab91-875f53de32b5-1000x1000-sd7tOd8UZ2WlZbplYpIxwwqC6TzGOMYUKmjwzvwf.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-01",
    "storeId": "bayt",
    "name": {
      "en": "TROMMA Wall clock - white 25 cm",
      "ar": "TROMMA ساعة حائط - أبيض 25 سم"
    },
    "description": {
      "en": "TROMMA Wall clock - white 25 cm. The numbers on the dial are small punched holes, so the colour of the wall is visible through the numbers and creates a nice effect. Batteries are sold separately. IKEA recommends LADDA rechargeable battery. This clock also works with alkaline batteries, 1xAA.",
      "ar": "TROMMA ساعة حائط - أبيض 25 سم. الأرقام الموجودة على قرص الساعة عبارة عن فتحات مثقوبة صغيرة، حتى يمكن رؤية لون الجدار من خلال الأرقام ويصنع تأثيرًا رائعًا. تباع البطاريات بشكل منفصل. توصي ايكيا باستخدام بطارية LADDA القابلة لإعادة الشحن. يعمل هذا المنبه أيضًا مع البطاريات القلوية، 1xAA."
    },
    "categoryId": "home",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 995,
    "imageUrl": "/products/bayt-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "tromma",
      "wall",
      "clock",
      "white",
      "25",
      "cm",
      "TROMMA",
      "ساعة",
      "حائط",
      "أبيض",
      "سم",
      "ikea",
      "home",
      "305.570.78"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "305.570.78",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/tromma-wall-clock-white-30557078/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/tromma-wall-clock-white__0836082_pe778497_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-02",
    "storeId": "bayt",
    "name": {
      "en": "RÖDSTRÄFSE Alarm clock with hygro-/thermometer - yellow 17x8x6 cm",
      "ar": "RÖDSTRÄFSE ساعة منبه مع مقياس رطوبة/حرارة - أصفر 17x8x6 سم"
    },
    "description": {
      "en": "RÖDSTRÄFSE Alarm clock with hygro-/thermometer - yellow 17x8x6 cm. With a clock that shows more than just the time and has many practical functions, you can reduce your reliance on your mobile phone. Less screen time – more well-being! You can select the time format – 12 or 24-hour display.",
      "ar": "RÖDSTRÄFSE ساعة منبه مع مقياس رطوبة/حرارة - أصفر 17x8x6 سم. مع ساعة تعرض أكثر من مجرد الوقت وتوفر لك العديد من الوظائف العملية، يمكنك الاعتماد بشكل أقل على هاتفك المحمول. شاشة أقل – رفاهية أكثر! يمكن التحكم بوظيفة المنبّه بضغطة زر بسيطة، وتُظهر الشاشة ما إذا كانت الوظيفة قيد التشغيل أو متوقفة."
    },
    "categoryId": "home",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 3995,
    "imageUrl": "/products/bayt-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "rödsträfse",
      "alarm",
      "clock",
      "with",
      "hygro",
      "thermometer",
      "yellow",
      "17x8x6",
      "cm",
      "RÖDSTRÄFSE",
      "ساعة",
      "منبه",
      "مع",
      "مقياس"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "706.204.69",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/roedstraefse-alarm-clock-with-hygro-thermometer-yellow-70620469/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/roedstraefse-alarm-clock-with-hygro-thermometer-yellow__1510574_pe1009955_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-03",
    "storeId": "bayt",
    "name": {
      "en": "PUGG Wall clock - stainless steel 32 cm",
      "ar": "PUGG ساعة حائط - ستينلس ستيل 32 سم"
    },
    "description": {
      "en": "PUGG Wall clock - stainless steel 32 cm. Accurate at keeping time as it is fitted with a quartz movement. No disturbing ticking sounds since the clock has a silent quartz movement. This product bears the CE mark.",
      "ar": "PUGG ساعة حائط - ستينلس ستيل 32 سم. دقة متناهية في عرض الوقت بما أنها مزودة بحركة الكوارتز. الساعة لا تصدر أصواتاً مع حركة العقارب. تباع البطاريات بشكل منفصل. توصي ايكيا باستخدام بطارية LADDA القابلة لإعادة الشحن. يعمل هذا المنبه أيضًا مع البطاريات القلوية، 1xAA. هذا المنتح حاصل على علامة CE."
    },
    "categoryId": "home",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 5495,
    "imageUrl": "/products/bayt-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "pugg",
      "wall",
      "clock",
      "stainless",
      "steel",
      "32",
      "cm",
      "PUGG",
      "ساعة",
      "حائط",
      "ستينلس",
      "ستيل",
      "سم",
      "ikea"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "905.408.53",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/pugg-wall-clock-stainless-steel-90540853/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/pugg-wall-clock-stainless-steel__0633562_pe695914_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-04",
    "storeId": "bayt",
    "name": {
      "en": "ROTBLÖTA Wall clock - ash veneer/light grey 42 cm",
      "ar": "ROTBLÖTA ساعة حائط - قشرة خشب الدردار/رمادي فاتح 42 سم"
    },
    "description": {
      "en": "ROTBLÖTA Wall clock - ash veneer/light grey 42 cm. Its clean design means that the clock is great in many environments and all rooms in a home. Accurate at keeping time as it is fitted with a quartz movement. No disturbing ticking sounds since the clock has a silent quartz movement.",
      "ar": "ROTBLÖTA ساعة حائط - قشرة خشب الدردار/رمادي فاتح 42 سم. تصميمها البسيط يعني أن الساعة رائعة في العديد من الأماكن والغرف داخل المنزل. دقة متناهية في عرض الوقت بما أنها مزودة بحركة الكوارتز. الساعة لا تصدر أصواتاً مع حركة العقارب. هذا المنتح حاصل على علامة CE."
    },
    "categoryId": "home",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 19900,
    "imageUrl": "/products/bayt-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "rotblöta",
      "wall",
      "clock",
      "ash",
      "veneer",
      "light",
      "grey",
      "42",
      "cm",
      "ROTBLÖTA",
      "ساعة",
      "حائط",
      "قشرة",
      "خشب"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "405.408.55",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/rotbloeta-wall-clock-ash-veneer-light-grey-40540855/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/rotbloeta-wall-clock-ash-veneer-light-grey__0752494_pe747443_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-05",
    "storeId": "bayt",
    "name": {
      "en": "GARNITYREN Bowl with lid, set of 5 - mixed colours",
      "ar": "GARNITYREN سلطانية بغطاء، طقم من 5 - ألوان منوعة"
    },
    "description": {
      "en": "GARNITYREN Bowl with lid, set of 5 - mixed colours. Can be used in many ways – for baking and whisking, storing dry foods and leftovers and serving snacks or salad. All bowls and lids nest together, taking up minimal space when stored. Microwave-, freezer- and dishwasher-safe.",
      "ar": "GARNITYREN سلطانية بغطاء، طقم من 5 - ألوان منوعة. يمكنكِ استخدامه بطرق متعددة؛ لتحضير المخبوزات والخفق، وحفظ الأطعمة الجافة وبقايا الطعام، أو لتقديم الوجبات الخفيفة والسلطات. يمكن ترتيب جميع الأوعية والأغطية داخل بعضها لتوفير أكبر قدر ممكن من المساحة عند التخزين."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 5995,
    "imageUrl": "/products/bayt-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "garnityren",
      "bowl",
      "with",
      "lid",
      "set",
      "of",
      "mixed",
      "colours",
      "GARNITYREN",
      "سلطانية",
      "بغطاء،",
      "طقم",
      "من",
      "ألوان"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "604.801.29",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/garnityren-bowl-with-lid-set-of-5-mixed-colours-60480129/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/garnityren-bowl-with-lid-set-of-5-mixed-colours__0930821_pe790897_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-06",
    "storeId": "bayt",
    "name": {
      "en": "VARDAGEN Jar with lid - clear glass 1.9 l",
      "ar": "VARDAGEN برطمان بغطاء - زجاج شفاف 1.9 ل"
    },
    "description": {
      "en": "VARDAGEN Jar with lid - clear glass 1.9 l. The transparent jar makes it easy to find what you are looking for, regardless of where it is placed. Wash this product before using it for the first time.",
      "ar": "VARDAGEN برطمان بغطاء - زجاج شفاف 1.9 ل. البرطمان الشفاف يسهّل لك العثور على ما تبحثين عنه، بغض النظر عن المكان الذي تضعينه فيه. ينبغي غسل هذا المنتج قبل استخدامه لأول مرة. الغطاء ليس محكماً ضد الهواء. الحشية المصنوعة من السيليكون تعمل فقط كحماية لمنع الزجاج من التشقق عند وضع الغطاء على البرطمان."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 2995,
    "imageUrl": "/products/bayt-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "vardagen",
      "jar",
      "with",
      "lid",
      "clear",
      "glass",
      "1.9",
      "VARDAGEN",
      "برطمان",
      "بغطاء",
      "زجاج",
      "شفاف",
      "ikea",
      "kitchen"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "002.919.28",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/vardagen-jar-with-lid-clear-glass-00291928/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/vardagen-jar-with-lid-clear-glass__0713736_pe729735_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-07",
    "storeId": "bayt",
    "name": {
      "en": "IKEA 365+ Food container with lid - square/glass 600 ml",
      "ar": "IKEA 365+ حافظة طعام بغطاء - مربّع/زجاج 600 مل"
    },
    "description": {
      "en": "IKEA 365+ Food container with lid - square/glass 600 ml. Square food containers in a practical 3-pack, perfect if you like to prepare meals for several days. A volume of 600 ml is often just right for one portion. Helps you maximise storage in the fridge since the boxes are stackable.",
      "ar": "IKEA 365+ حافظة طعام بغطاء - مربّع/زجاج 600 مل. حافظات طعام مربعة في طقم عملي من 3 قطع، مثالية إذا كنت تحبين تجهيز الوجبات لعدة أيام. حجم 600 مل غالبًا ما يكفي حصة طعام واحدة. الغطاء المزود بقفل محكم يجعل الحافظة مقاومة للتسرب وسهلة الحمل، كما يساعد على تقليل هدر الطعام."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 5995,
    "imageUrl": "/products/bayt-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ikea",
      "365+",
      "food",
      "container",
      "with",
      "lid",
      "square",
      "glass",
      "600",
      "ml",
      "IKEA",
      "حافظة",
      "طعام",
      "بغطاء"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "106.238.33",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/ikea-365-food-container-with-lid-square-glass-10623833/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/ikea-365-food-container-with-lid-square-glass__1503449_pe1007869_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-08",
    "storeId": "bayt",
    "name": {
      "en": "IKEA 365+ Food container with lid - square glass/plastic 600 ml",
      "ar": "IKEA 365+ حافظة طعام بغطاء - مربّع زجاج/بلاستيك 600 مل"
    },
    "description": {
      "en": "IKEA 365+ Food container with lid - square glass/plastic 600 ml. The snap-and-lock lid prevents leakage and protects the contents from frost damage, making it ideal for both transporting food and storing leftovers. The size fits in most air fryers, perfect for cooking, heating or baking.",
      "ar": "IKEA 365+ حافظة طعام بغطاء - مربّع زجاج/بلاستيك 600 مل. الغطاء المحكم يمنع التسرب ويحمي المحتويات من التلف بسبب البرودة العالية، مما يجعلها مثالية لحفظ الطعام وأخذه في النزهات والرحلات وتخزين البقايا أيضاً. مصنوعة من زجاج قابل للاستخدام في الفرن ويمكن استخدامها كصحن فرن/تقديم."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 2095,
    "imageUrl": "/products/bayt-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ikea",
      "365+",
      "food",
      "container",
      "with",
      "lid",
      "square",
      "glass",
      "plastic",
      "600",
      "ml",
      "IKEA",
      "حافظة",
      "طعام"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "392.691.20",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/ikea-365-food-container-with-lid-square-glass-plastic-s39269120/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/ikea-365-food-container-with-lid-square-glass-plastic__0594413_pe675730_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-09",
    "storeId": "bayt",
    "name": {
      "en": "IKEA 365+ Mug - clear glass 36 cl",
      "ar": "IKEA 365+ كوب - زجاج شفاف 36 سل"
    },
    "description": {
      "en": "IKEA 365+ Mug - clear glass 36 cl. With a glass mug it’s easy to see when the tea has the right strength. Made of tempered glass for added strength and durability. It’s safe for dishwasher and microwave, making cleaning and reheating easy. May be complemented with IKEA 365+ coaster, 10 cm.",
      "ar": "IKEA 365+ كوب - زجاج شفاف 36 سل. باستخدام الكوب الزجاجي، من السهل رؤية ما إذا كان الشاي خفيفاً أو ثقيلاً. مصنوع من الزجاج المقسى لمزيد من القوة والمتانة. مصنوع من الزجاج المقسى لمزيد من القوة والمتانة. آمن للاستخدام في غسالة الصحون والميكروويف، مما يجعل التنظيف وإعادة التسخين سهلاً."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 1295,
    "imageUrl": "/products/bayt-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ikea",
      "365+",
      "mug",
      "clear",
      "glass",
      "36",
      "cl",
      "IKEA",
      "كوب",
      "زجاج",
      "شفاف",
      "سل",
      "kitchen",
      "902.797.24"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "902.797.24",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/ikea-365-mug-clear-glass-90279724/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/ikea-365-mug-clear-glass__0713425_pe729518_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "bayt-10",
    "storeId": "bayt",
    "name": {
      "en": "TOBISFISK Mug - blue/lilac 50 cl",
      "ar": "TOBISFISK كوب - أزرق/بنفسجي 50 سل"
    },
    "description": {
      "en": "TOBISFISK Mug - blue/lilac 50 cl. The mug’s simple, functional design is easy to coordinate with other colours, shapes or different types of glazing. The mug can get hot to hold when filled with hot beverages. Made of stoneware.",
      "ar": "TOBISFISK كوب - أزرق/بنفسجي 50 سل. من السهل تنسيق التصميم البسيط العملي للكوب مع الأشكال والألوان أو مع طلاء التلميع بأنواعه المختلفة. قد يصبح الكوب ساخنا عند ملئه بمشروب ساخن. مصنوع من الخزف الحجري."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "IKEA",
      "ar": "ايكيا السعودية"
    },
    "priceHalalas": 1595,
    "imageUrl": "/products/bayt-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "tobisfisk",
      "mug",
      "blue",
      "lilac",
      "50",
      "cl",
      "TOBISFISK",
      "كوب",
      "أزرق",
      "بنفسجي",
      "سل",
      "ikea",
      "kitchen",
      "906.036.85"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "906.036.85",
    "retailer": {
      "name": {
        "en": "IKEA Saudi Arabia",
        "ar": "ايكيا السعودية"
      },
      "domain": "ikea.com/sa"
    },
    "sourceUrl": "https://www.ikea.com/sa/en/p/tobisfisk-mug-blue-lilac-90603685/",
    "imageSourceUrl": "https://www.ikea.com/sa/en/images/products/tobisfisk-mug-blue-lilac__1397588_pe967650_s5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-01",
    "storeId": "diyafa",
    "name": {
      "en": "Badreeg Classic Tea Glasses - Set of 6",
      "ar": "بيالات شاي بادريق الأصلية - 6 حبات"
    },
    "description": {
      "en": "كاسات شاي بادريق الاصلي",
      "ar": "كاسات شاي بادريق الاصلي"
    },
    "categoryId": "hospitality",
    "brand": {
      "en": "Badreeg",
      "ar": "بادريق"
    },
    "priceHalalas": 1500,
    "originalPriceHalalas": 2500,
    "imageUrl": "/products/diyafa-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "badreeg",
      "classic",
      "tea",
      "glasses",
      "set",
      "of",
      "بيالات",
      "شاي",
      "بادريق",
      "الأصلية",
      "حبات",
      "hospitality",
      "z.17614227588798308"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17614227588798308",
    "variant": {
      "en": "6 Pieces",
      "ar": "6 قطع"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D8%A8%D8%A7%D8%AF%D8%B1%D9%8A%D8%BA-%D8%AD%D8%A8%D9%88%D8%A8-%D8%B4%D8%A7%D9%8A-%D8%A8%D8%A7%D8%AF%D8%B1%D9%8A%D9%83-%D8%B2%D8%AC%D8%A7%D8%AC%D9%8A%D8%A9-%D9%85%D9%86-%D8%A8%D8%A7%D8%AF%D8%B1%D9%8A%D9%83-6-%D9%82%D8%B7%D8%B9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/080fd58c-3cf1-4256-bb93-931107a831a4.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-02",
    "storeId": "diyafa",
    "name": {
      "en": "White Porcelain Soup Serving Set with Stand - 15 Pieces",
      "ar": "طقم شوربة بورسلان ابيض مع حامل 15 قطعة"
    },
    "description": {
      "en": "White Porcelain Soup Serving Set with Stand - 15 Pieces sold directly by Al-Rraqia Hospitality (aihtiajati-alrraqia.zid.store).",
      "ar": "طقم شوربة بورسلان ابيض مع حامل 15 قطعة متوفر لدى احتياجتي الراقية (aihtiajati-alrraqia.zid.store)."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "متجر إحتياجاتي الراقية",
      "ar": "احتياجتي الراقية"
    },
    "priceHalalas": 9500,
    "imageUrl": "/products/diyafa-02.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "white",
      "porcelain",
      "soup",
      "serving",
      "set",
      "with",
      "stand",
      "15",
      "pieces",
      "طقم",
      "شوربة",
      "بورسلان",
      "ابيض",
      "مع"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17648787107594068",
    "variant": {
      "en": "15 Pieces",
      "ar": "15 قطعة"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D8%B7%D9%82%D9%85-%D8%B4%D9%88%D8%B1%D8%A8%D8%A9-%D8%A8%D9%88%D8%B1%D8%B3%D9%84%D8%A7%D9%86-%D8%A7%D8%A8%D9%8A%D8%B6-%D9%85%D8%B9-%D8%AD%D8%A7%D9%85%D9%84-15-%D9%82%D8%B7%D8%B9%D8%A9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/3e02a31c-684c-4afb-bf61-ecec8e19190a.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-04",
    "storeId": "diyafa",
    "name": {
      "en": "Alsaif Electric Coffee Bean Roaster 800W",
      "ar": "محمصة بن كهربائية من السيف 800 واط"
    },
    "description": {
      "en": "محمصة بن كهربائية من السيف 800 واط",
      "ar": "محمصة بن كهربائية من السيف 800 واط"
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "Alsaif",
      "ar": "السيف"
    },
    "priceHalalas": 17500,
    "imageUrl": "/products/diyafa-04.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "alsaif",
      "electric",
      "coffee",
      "bean",
      "roaster",
      "800w",
      "محمصة",
      "بن",
      "كهربائية",
      "من",
      "السيف",
      "800",
      "واط",
      "kitchen"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.10105.1740234752508831",
    "variant": {
      "en": "800 W",
      "ar": "800 واط"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D9%85%D8%AD%D9%85%D8%B5%D8%A9-%D8%A8%D9%86-%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A%D8%A9-%D9%85%D9%86-%D8%A7%D9%84%D8%B3%D9%8A%D9%81-800-%D9%88%D8%A7%D8%B7",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/332e89c9-5329-4f22-ac4b-2e3fa0fd7e29.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-05",
    "storeId": "diyafa",
    "name": {
      "en": "Alsaif Elec Meat Grinder W250 Max 1200W",
      "ar": "مفرمة لحم سيماف من السيف اليك W250 Max W1200"
    },
    "description": {
      "en": "الوصف شفرات فولاذية ماومة للصداء سريع في تقطيع وفرم اللحوم مفتاح تشغيل مع وظيفة عكس الاتجاة ملحقات لتحضير الكبة والسجق واداه دفع الطعام اجزاء المفرمة من الالمنيوم سهلة التفكيك والتركيب سهلة التنضيف 1200 واط 220-240 V-50/60 Hz",
      "ar": "الوصف شفرات فولاذية ماومة للصداء سريع في تقطيع وفرم اللحوم مفتاح تشغيل مع وظيفة عكس الاتجاة ملحقات لتحضير الكبة والسجق واداه دفع الطعام اجزاء المفرمة من الالمنيوم سهلة التفكيك والتركيب سهلة التنضيف 1200 واط 220-240 V-50/60 Hz"
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "Alsaif",
      "ar": "السيف إليك"
    },
    "priceHalalas": 23000,
    "imageUrl": "/products/diyafa-05.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "alsaif",
      "elec",
      "meat",
      "grinder",
      "w250",
      "max",
      "1200w",
      "مفرمة",
      "لحم",
      "سيماف",
      "من",
      "السيف",
      "اليك",
      "W250"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6285706003263",
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/ar-sa/products/%D9%85%D9%81%D8%B1%D9%85%D8%A9-%D9%84%D8%AD%D9%85-%D8%B3%D9%8A%D9%85%D8%A7%D9%81-%D9%85%D9%86-%D8%A7%D9%84%D8%B3%D9%8A%D9%81-%D8%A7%D9%84%D9%8A%D9%83-w250-max-w1200",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/062d3007-84ad-4102-9d9e-dbbea1748810.webp",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-06",
    "storeId": "diyafa",
    "name": {
      "en": "Springform Lock Baking Cake Pan Set - 3 Pieces",
      "ar": "طقم صواني فرن 3ح بقفل"
    },
    "description": {
      "en": "صواني فرن 3مقاسات بقفل",
      "ar": "صواني فرن 3مقاسات بقفل"
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "متجر إحتياجاتي الراقية",
      "ar": "احتياجتي الراقية"
    },
    "priceHalalas": 2875,
    "originalPriceHalalas": 3500,
    "imageUrl": "/products/diyafa-06.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "springform",
      "lock",
      "baking",
      "cake",
      "pan",
      "set",
      "pieces",
      "طقم",
      "صواني",
      "فرن",
      "3ح",
      "بقفل",
      "متجر إحتياجاتي الراقية",
      "kitchen"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6920201015600",
    "variant": {
      "en": "3 Pieces",
      "ar": "3 قطع"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D8%B7%D9%82%D9%85-%D8%B5%D9%88%D8%A7%D9%86%D9%8A-%D9%81%D8%B1%D9%86-3%D8%AD-%D8%A8%D9%82%D9%81%D9%84",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/3fbcb42e-4c10-4200-b409-19a58d5ef736.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-07",
    "storeId": "diyafa",
    "name": {
      "en": "Digital Coffee Timer Scale 3kg / 0.1g - Black",
      "ar": "ميزان قهوة | بطارية | ٣ كجم/ ٠٫١ جم، أسود"
    },
    "description": {
      "en": "متجر #احتياجاتي الراقية الالكترونية -متخصص بكافة مستلزمات المنزل- من أدوات كهربائية وأدوات مطبخ وأدوات مكتبية العاب وكافة إكسسوارات المنزل بأسعار منافسة ولدينا توصيل الى جميع مدن المملكة",
      "ar": "متجر #احتياجاتي الراقية الالكترونية -متخصص بكافة مستلزمات المنزل- من أدوات كهربائية وأدوات مطبخ وأدوات مكتبية العاب وكافة إكسسوارات المنزل بأسعار منافسة ولدينا توصيل الى جميع مدن المملكة"
    },
    "categoryId": "hospitality",
    "brand": {
      "en": "متجر إحتياجاتي الراقية",
      "ar": "احتياجتي الراقية"
    },
    "priceHalalas": 3500,
    "imageUrl": "/products/diyafa-07.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "digital",
      "coffee",
      "timer",
      "scale",
      "3kg",
      "0.1g",
      "black",
      "ميزان",
      "قهوة",
      "بطارية",
      "كجم",
      "٠٫١",
      "جم،",
      "أسود"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6934720460124",
    "variant": {
      "en": "3 kg / 0.1 g",
      "ar": "3 كجم / 0.1 جم"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D9%85%D9%8A%D8%B2%D8%A7%D9%86-%D9%82%D9%87%D9%88%D8%A9-%D8%A8%D8%B7%D8%A7%D8%B1%D9%8A%D8%A9-%D9%A3-%D9%83%D8%AC%D9%85-%D9%A0%D9%A1-%D8%AC%D9%85-%D8%A3%D8%B3%D9%88%D8%AF",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/47e9995e-ead9-4eaf-a816-d2b25a61484d.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-08",
    "storeId": "diyafa",
    "name": {
      "en": "Badreeg Original Clear Tea Glasses - Set of 6",
      "ar": "بيالات بادريق شاي الأصلي (طقم 6 قطع)"
    },
    "description": {
      "en": "بيالات بادريق شاي الأصلي (طقم 6 قطع) بيالات بادريق شاي الأصلي (طقم 6 قطع)، زجاج عالي الجودة، تصميم فخم، متوفرة حصريا على متجر احتياجاتي",
      "ar": "بيالات بادريق شاي الأصلي (طقم 6 قطع) بيالات بادريق شاي الأصلي (طقم 6 قطع)، زجاج عالي الجودة، تصميم فخم، متوفرة حصريا على متجر احتياجاتي"
    },
    "categoryId": "hospitality",
    "brand": {
      "en": "Badreeg",
      "ar": "بادريق"
    },
    "priceHalalas": 1150,
    "originalPriceHalalas": 1500,
    "imageUrl": "/products/diyafa-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "badreeg",
      "original",
      "clear",
      "tea",
      "glasses",
      "set",
      "of",
      "بيالات",
      "بادريق",
      "شاي",
      "الأصلي",
      "طقم",
      "قطع",
      "hospitality"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "883314279535",
    "variant": {
      "en": "6 Pieces",
      "ar": "6 قطع"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D8%A8%D9%8A%D8%A7%D9%84%D8%A7%D8%AA-%D8%A8%D8%A7%D8%AF%D8%B1%D9%8A%D9%82-%D8%B4%D8%A7%D9%8A-%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A-%D8%B7%D9%82%D9%85-6-%D9%82%D8%B7%D8%B9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/18de2d64-083b-469e-b26d-8a00a5973e7e.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-01",
    "storeId": "taib",
    "name": {
      "en": "Oud Al-Majalis Incense - 1 Oqiya (28g)",
      "ar": "عود المجالس - أوقية"
    },
    "description": {
      "en": "عود فاخر بنفحات أصيلة وثبات مميز، يمنح مجلسك رائحة راقية تعكس حسن الضيافة والذوق الرفيع، ويجمّلك قدام ضيوفك وناسك",
      "ar": "عود فاخر بنفحات أصيلة وثبات مميز، يمنح مجلسك رائحة راقية تعكس حسن الضيافة والذوق الرفيع، ويجمّلك قدام ضيوفك وناسك"
    },
    "categoryId": "perfume",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 8500,
    "imageUrl": "/products/taib-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "oud",
      "al",
      "majalis",
      "incense",
      "oqiya",
      "28g",
      "عود",
      "المجالس",
      "أوقية",
      "السرو للعود",
      "perfume",
      "z.17820797859090679"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17820797859090679",
    "variant": {
      "en": "1 Oqiya",
      "ar": "أوقية"
    },
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/oud-al-majalis",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/9a82d5a6-b1b4-4570-98ee-666c530a5fb7.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-02",
    "storeId": "taib",
    "name": {
      "en": "Tiger Oud Incense Wood",
      "ar": "عود تايقر"
    },
    "description": {
      "en": "اكتشف عود تايقر من السرو للعود. بخور شرقي أصيل برائحة غنية وثابتة، مثالي للمجالس والمنازل. تجربة عطرية فاخرة تعكس الأصالة والذوق الرفيع.",
      "ar": "اكتشف عود تايقر من السرو للعود. بخور شرقي أصيل برائحة غنية وثابتة، مثالي للمجالس والمنازل. تجربة عطرية فاخرة تعكس الأصالة والذوق الرفيع."
    },
    "categoryId": "perfume",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 4900,
    "imageUrl": "/products/taib-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "tiger",
      "oud",
      "incense",
      "wood",
      "عود",
      "تايقر",
      "السرو للعود",
      "perfume",
      "z.17820799183570187"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17820799183570187",
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/tiger-oud",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/fb5adad4-0d47-41c8-af55-b318fe89dbfb.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-03",
    "storeId": "taib",
    "name": {
      "en": "ELITE Eau de Parfum",
      "ar": "عطر ELITE"
    },
    "description": {
      "en": "المكونات: البرغموت • الفلفل الوردي • العنبر • خشب الأرز • المسك الأبيض • الفانيلا • الباتشولي وصف العطر: عطر شرقي دافئ يجمع بين انتعاش البرغموت ولمسات الفلفل الوردي مع",
      "ar": "المكونات: البرغموت • الفلفل الوردي • العنبر • خشب الأرز • المسك الأبيض • الفانيلا • الباتشولي وصف العطر: عطر شرقي دافئ يجمع بين انتعاش البرغموت ولمسات الفلفل الوردي مع"
    },
    "categoryId": "perfume",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 7000,
    "imageUrl": "/products/taib-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "elite",
      "eau",
      "de",
      "parfum",
      "عطر",
      "ELITE",
      "السرو للعود",
      "perfume",
      "z.17820790668355932"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17820790668355932",
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/ar-sa/products/elite-perfume",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/4d3fa5d3-fd5e-4c7a-acfa-5eaea30b7d6c.PNG",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-04",
    "storeId": "taib",
    "name": {
      "en": "Bakelite Prayer Beads (Misbaha) - Red",
      "ar": "مسبحة بكلايت - أحمر"
    },
    "description": {
      "en": "مسبحه بكلايت جمليه جداً عدد الحبات 45 قطعة فاخرة بتصميم أنيق باللون القرمزي يعكس الفخامة والرقي تتميز بحبات مصقولة بعناية تمنحها لمعاناً جذاباً وملمساً مريحاً أثناء الاستخدام، مع تفصيل راقٍ يجعلها مناسبة للاقتناء الشخصي أو كهدية مميزة لمن تحب",
      "ar": "مسبحه بكلايت جمليه جداً عدد الحبات 45 قطعة فاخرة بتصميم أنيق باللون القرمزي يعكس الفخامة والرقي تتميز بحبات مصقولة بعناية تمنحها لمعاناً جذاباً وملمساً مريحاً أثناء الاستخدام، مع تفصيل راقٍ يجعلها مناسبة للاقتناء الشخصي أو كهدية مميزة لمن تحب"
    },
    "categoryId": "gifts",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 4500,
    "imageUrl": "/products/taib-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "bakelite",
      "prayer",
      "beads",
      "misbaha",
      "red",
      "مسبحة",
      "بكلايت",
      "أحمر",
      "السرو للعود",
      "gifts",
      "z.17821604045986052"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17821604045986052",
    "variant": {
      "en": "Red",
      "ar": "أحمر"
    },
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/red-bakelite-misbaha",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/caee0a80-845f-4de3-accd-bd68e802d8ab.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-05",
    "storeId": "taib",
    "name": {
      "en": "Pure Double Super Maroki Oud",
      "ar": "مروكي دبل سوبر بيور"
    },
    "description": {
      "en": "ثبات وفوحان جميل جداً",
      "ar": "ثبات وفوحان جميل جداً"
    },
    "categoryId": "perfume",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 9000,
    "imageUrl": "/products/taib-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "pure",
      "double",
      "super",
      "maroki",
      "oud",
      "مروكي",
      "دبل",
      "سوبر",
      "بيور",
      "السرو للعود",
      "perfume",
      "z.17803556225910306"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17803556225910306",
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/%D9%85%D8%B1%D9%88%D9%83%D9%8A-%D8%AF%D8%A8%D9%84-%D8%B3%D9%88%D8%A8%D8%B1-%D8%A8%D9%8A%D9%88%D8%B1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/32d37bb7-50a5-451c-ab53-60c1b3487ad7.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-06",
    "storeId": "taib",
    "name": {
      "en": "Royal Super Maroki Oud Gift Box",
      "ar": "العود المروكي السوبر ملكي"
    },
    "description": {
      "en": "اكتشف العود المروكي السوبر ملكي من السرو للعود. تجربة عطرية شرقية أصيلة تدوم طويلاً، مثالية للمناسبات الخاصة وتعطير المجالس الراقية. متوفر بربع ونصف كيلو.",
      "ar": "اكتشف العود المروكي السوبر ملكي من السرو للعود. تجربة عطرية شرقية أصيلة تدوم طويلاً، مثالية للمناسبات الخاصة وتعطير المجالس الراقية. متوفر بربع ونصف كيلو."
    },
    "categoryId": "perfume",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 65000,
    "imageUrl": "/products/taib-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "royal",
      "super",
      "maroki",
      "oud",
      "gift",
      "box",
      "العود",
      "المروكي",
      "السوبر",
      "ملكي",
      "السرو للعود",
      "perfume",
      "z.17824231485541406"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17824231485541406",
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/al-marouki-super-malaki-oud",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/f1db664f-d7d8-4728-9c3c-51e3ac5a8b1e.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-07",
    "storeId": "taib",
    "name": {
      "en": "Bakelite Prayer Beads (Misbaha) - Turmeric Yellow",
      "ar": "مسبحه بكلايت - كركمي"
    },
    "description": {
      "en": "مسبحه بكلايت جمليه جداً عدد الحباة 45 قطعة فاخرة بتصميم أنيق ولون كركمي يعكس الفخامة والرقي تتميز بحبات مصقولة بعناية تمنحها لمعاناً جذاباً وملمساً مريحاً أثناء الاستخدام، مع تفصيل راقٍ يجعلها مناسبة للاقتناء الشخصي أو كهدية مميزة لمن تحب",
      "ar": "مسبحه بكلايت جمليه جداً عدد الحباة 45 قطعة فاخرة بتصميم أنيق ولون كركمي يعكس الفخامة والرقي تتميز بحبات مصقولة بعناية تمنحها لمعاناً جذاباً وملمساً مريحاً أثناء الاستخدام، مع تفصيل راقٍ يجعلها مناسبة للاقتناء الشخصي أو كهدية مميزة لمن تحب"
    },
    "categoryId": "gifts",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 4500,
    "imageUrl": "/products/taib-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "bakelite",
      "prayer",
      "beads",
      "misbaha",
      "turmeric",
      "yellow",
      "مسبحه",
      "بكلايت",
      "كركمي",
      "السرو للعود",
      "gifts",
      "z.17803567767360938"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17803567767360938",
    "variant": {
      "en": "Turmeric Yellow",
      "ar": "كركمي"
    },
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/bakelite-tasbeeh-turmeric",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/704d48c4-18d3-48ef-99e6-0de545a960c7.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-08",
    "storeId": "taib",
    "name": {
      "en": "Bakelite Prayer Beads (Misbaha) - Green",
      "ar": "مسبحة بكلايت - أخضر"
    },
    "description": {
      "en": "مسبحه بكلايت جمليه جداً عدد الحبات 45 قطعة فاخرة بتصميم أنيق يعكس الفخامة والرقي تتميز بحبات مصقولة بعناية تمنحها لمعاناً جذاباً وملمساً مريحاً أثناء الاستخدام، مع تفصيل راقٍ يجعلها مناسبة للاقتناء الشخصي أو كهدية مميزة لمن تحب",
      "ar": "مسبحه بكلايت جمليه جداً عدد الحبات 45 قطعة فاخرة بتصميم أنيق يعكس الفخامة والرقي تتميز بحبات مصقولة بعناية تمنحها لمعاناً جذاباً وملمساً مريحاً أثناء الاستخدام، مع تفصيل راقٍ يجعلها مناسبة للاقتناء الشخصي أو كهدية مميزة لمن تحب"
    },
    "categoryId": "gifts",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 4500,
    "imageUrl": "/products/taib-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "bakelite",
      "prayer",
      "beads",
      "misbaha",
      "green",
      "مسبحة",
      "بكلايت",
      "أخضر",
      "السرو للعود",
      "gifts",
      "z.17821588457743683"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17821588457743683",
    "variant": {
      "en": "Green",
      "ar": "أخضر"
    },
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/products/green-bakelite-rosary",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/5414e7ec-0471-4968-bc21-11cefc656b3f.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "taib-09",
    "storeId": "taib",
    "name": {
      "en": "LUDUN Eau de Parfum",
      "ar": "عطر LUDUN"
    },
    "description": {
      "en": "المكونات: الفانيلا الناعمة • السكر الأبيض • زهور الياسمين • البودرة الناعمة • المسك الأبيض • خشب الصندل • التونكا وصف العطر: عطر مناسب للجنسين يجمع بين نعومة الفانيلا الكريمية وحلاوة السكر الأبيض، مع لمسات زهور الياسمين والبودرة الناعمة التي",
      "ar": "المكونات: الفانيلا الناعمة • السكر الأبيض • زهور الياسمين • البودرة الناعمة • المسك الأبيض • خشب الصندل • التونكا وصف العطر: عطر مناسب للجنسين يجمع بين نعومة الفانيلا الكريمية وحلاوة السكر الأبيض، مع لمسات زهور الياسمين والبودرة الناعمة التي"
    },
    "categoryId": "perfume",
    "brand": {
      "en": "السرو للعود",
      "ar": "عصر العود"
    },
    "priceHalalas": 7000,
    "imageUrl": "/products/taib-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ludun",
      "eau",
      "de",
      "parfum",
      "عطر",
      "LUDUN",
      "السرو للعود",
      "perfume",
      "z.17820794181841767"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17820794181841767",
    "retailer": {
      "name": {
        "en": "Assrw Al-Oud",
        "ar": "عصر العود"
      },
      "domain": "assrwllawd.zid.store"
    },
    "sourceUrl": "https://assrwllawd.zid.store/ar-sa/products/ludun-perfume",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/a74b41c8-4c68-4046-8e0d-33478dd2dd3a/0063686a-9cb1-42ed-9a96-38bed394898a.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-01",
    "storeId": "rafiq",
    "name": {
      "en": "Multi-Vite Chewable Tablets (120 Tablets)",
      "ar": "نيوتري فيت حبوب للكلاب قابله للمضع غنيه بالفتامينات 120 حبه"
    },
    "description": {
      "en": "Multi-Vite Chewable Tablets (120 Tablets) sold directly by Aleef Pet Store (aleef.com).",
      "ar": "نيوتري فيت حبوب للكلاب قابله للمضع غنيه بالفتامينات 120 حبه متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 11850,
    "imageUrl": "/products/rafiq-01.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "multi",
      "vite",
      "chewable",
      "tablets",
      "120",
      "نيوتري",
      "فيت",
      "حبوب",
      "للكلاب",
      "قابله",
      "للمضع",
      "غنيه",
      "بالفتامينات",
      "حبه"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "669125332047",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/nutrivet-multivite-liver-dogs-x120-chew",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/badccec3-a40a-459c-a710-a9d852f72660.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-02",
    "storeId": "rafiq",
    "name": {
      "en": "Zolux Range For Dogs 10 Dents",
      "ar": "زولكس مشط لإزالة العقد الشعر المتوسط و الطويل 10 شفرات"
    },
    "description": {
      "en": "Zolux Range For Dogs 10 Dents sold directly by Aleef Pet Store (aleef.com).",
      "ar": "زولكس مشط لإزالة العقد الشعر المتوسط و الطويل 10 شفرات متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 2275,
    "imageUrl": "/products/rafiq-02.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "zolux",
      "range",
      "for",
      "dogs",
      "10",
      "dents",
      "زولكس",
      "مشط",
      "لإزالة",
      "العقد",
      "الشعر",
      "المتوسط",
      "الطويل",
      "شفرات"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "3336024708309",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/zolux-anah-lrg-tooth-comb-10-teeth-for-dogs-uni",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/425addd0-b409-41e1-8d80-bc6db58f94c0.jpgv1658654822",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-03",
    "storeId": "rafiq",
    "name": {
      "en": "Kit Cat Purr Puree Salmon Treats for Cat, 1+4×15g",
      "ar": "كت كات بير بيوري بنكهة السلمون مكافأت للقطط, 1+4×15 جرام"
    },
    "description": {
      "en": "Creamy salmon cat treats 🐟, grain-free, hydrating and enriched with Omega 3&6, taurine, prebiotics & Vitamin E.",
      "ar": "تريت بيوري كريمي 🐟 بنكهة السلمون، خالٍ من الحبوب، غني بالترطيب ويدعم صحة الفرو والهضم لجميع الأعمار."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 900,
    "imageUrl": "/products/rafiq-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "kit",
      "cat",
      "purr",
      "puree",
      "salmon",
      "treats",
      "for",
      "1+4×15g",
      "كت",
      "كات",
      "بير",
      "بيوري",
      "بنكهة",
      "السلمون"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "664533288191",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/Kit-Cat-Purr-Puree-Salmon-Treats-for-Cat",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/a7adfd34-bdcd-4efc-ac21-d88ee65bd0e7.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-04",
    "storeId": "rafiq",
    "name": {
      "en": "H2O Electric Water Fountain for Cats and Dogs with Dental Care Product, 6L",
      "ar": "اتش تو او نافورة ماء كهربائية للقطط والكلاب مع منتج العناية بالاسنان, 6 لتر"
    },
    "description": {
      "en": "H2O Electric Water Fountain for Cats and Dogs with Dental Care Product, 6L sold directly by Aleef Pet Store (aleef.com).",
      "ar": "اتش تو او نافورة ماء كهربائية للقطط والكلاب مع منتج العناية بالاسنان, 6 لتر متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 15375,
    "imageUrl": "/products/rafiq-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "h2o",
      "electric",
      "water",
      "fountain",
      "for",
      "cats",
      "and",
      "dogs",
      "with",
      "dental",
      "care",
      "product",
      "6l",
      "اتش"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "4897030554292",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/dog-h2o-fresh-filtered-pet-water-fountain-with-dental-care-tablets-6l",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/11a5af0e-a6ac-4e1d-ba75-02d9a8882ccd.jpgv1658655771",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-05",
    "storeId": "rafiq",
    "name": {
      "en": "Zolux Muzzle For Dogs, Black Leather Size 1",
      "ar": "زولكس قناع للكلاب, جلد اسود مقاس 1"
    },
    "description": {
      "en": "Zolux Muzzle For Dogs, Black Leather Size 1 sold directly by Aleef Pet Store (aleef.com).",
      "ar": "زولكس قناع للكلاب, جلد اسود مقاس 1 متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 30775,
    "imageUrl": "/products/rafiq-05.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "zolux",
      "muzzle",
      "for",
      "dogs",
      "black",
      "leather",
      "size",
      "زولكس",
      "قناع",
      "للكلاب",
      "جلد",
      "اسود",
      "مقاس",
      "أليف - aleef"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "3484152130315",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/%D8%B2%D9%88%D9%84%D9%83%D8%B3-%D9%82%D9%86%D8%A7%D8%B9-%D9%84%D9%84%D9%83%D9%84%D8%A7%D8%A8-%D8%AC%D9%84%D8%AF-%D8%A7%D8%B3%D9%88%D8%AF-%D9%85%D9%82%D8%A7%D8%B3-2-zolux-muzzle-for-dogs-black-leather-size-2",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/be360654-0a80-4d72-b1e1-53606c30b62c.jpgv1674718357",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-06",
    "storeId": "rafiq",
    "name": {
      "en": "ID TAG MEDIUM CIRCLE \"THE LEGEND\" STUDS",
      "ar": "قلادة \"ذا لييجيند\" فضية بحجم متوسط"
    },
    "description": {
      "en": "ID TAG MEDIUM CIRCLE \"THE LEGEND\" STUDS sold directly by Aleef Pet Store (aleef.com).",
      "ar": "قلادة \"ذا لييجيند\" فضية بحجم متوسط متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 4575,
    "imageUrl": "/products/rafiq-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "id",
      "tag",
      "medium",
      "circle",
      "\"the",
      "legend\"",
      "studs",
      "قلادة",
      "\"ذا",
      "لييجيند\"",
      "فضية",
      "بحجم",
      "متوسط",
      "أليف - aleef"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "8058773278944",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/my-family-cat-dog-tags-2-24",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/a50a04ae-85cc-4f6a-a8a1-d71f9b6b0552.jpgv1658655142",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-07",
    "storeId": "rafiq",
    "name": {
      "en": "Gim Dog Harness Pink 2 x 68 x 19 cm",
      "ar": "جيم دوق صدرية كلاب لون زهري 2×68×19 سم"
    },
    "description": {
      "en": "Gim Dog Harness Pink 2 x 68 x 19 cm sold directly by Aleef Pet Store (aleef.com).",
      "ar": "جيم دوق صدرية كلاب لون زهري 2×68×19 سم متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 7800,
    "imageUrl": "/products/rafiq-07.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "gim",
      "dog",
      "harness",
      "pink",
      "68",
      "19",
      "cm",
      "جيم",
      "دوق",
      "صدرية",
      "كلاب",
      "لون",
      "زهري",
      "2×68×19"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "8009632040745",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/%D8%AC%D9%8A%D9%85-%D8%AF%D9%88%D9%82-%D8%B5%D8%AF%D8%B1%D9%8A%D8%A9-%D9%83%D9%84%D8%A7%D8%A8-%D9%84%D9%88%D9%86-%D8%B2%D9%87%D8%B1%D9%8A-2-68-19-%D8%B3%D9%85-gim-dog-harness-pink-2-x-68-x-19-cm",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/3132b1bd-c47c-4d00-aa6b-7293c9dc1db0.jpgv1668848356",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-08",
    "storeId": "rafiq",
    "name": {
      "en": "Kit Cat Petite Pouch Complete Balanced Chicken & Tuna In Aspic Wet food for Cats, 70g",
      "ar": "كت كات بيتيت طعام متكامل ومتوازن دجاج وتونة في جيلي طعام رطب للقطط, 70 جرام"
    },
    "description": {
      "en": "Kit Cat Petite Pouch Complete Balanced Chicken & Tuna In Aspic Wet food for Cats, 70g sold directly by Aleef Pet Store (aleef.com).",
      "ar": "كت كات بيتيت طعام متكامل ومتوازن دجاج وتونة في جيلي طعام رطب للقطط, 70 جرام متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 520,
    "imageUrl": "/products/rafiq-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "kit",
      "cat",
      "petite",
      "pouch",
      "complete",
      "balanced",
      "chicken",
      "tuna",
      "in",
      "aspic",
      "wet",
      "food",
      "for",
      "cats"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "aleef.102.301",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/%D9%83%D8%AA-%D9%83%D8%A7%D8%AA-%D8%A8%D9%8A%D8%AA%D9%8A%D8%AA-%D8%B7%D8%B9%D8%A7%D9%85-%D9%85%D8%AA%D9%83%D8%A7%D9%85%D9%84-%D9%88%D9%85%D8%AA%D9%88%D8%A7%D8%B2%D9%86-%D8%AF%D8%AC%D8%A7%D8%AC-%D9%88%D8%AA%D9%88%D9%86%D8%A9-%D9%81%D9%8A-%D8%AC%D9%8A%D9%84%D9%8A-%D8%B7%D8%B9%D8%A7%D9%85-%D8%B1%D8%B7%D8%A8-%D9%84%D9%84%D9%82%D8%B7%D8%B7-70-%D8%AC%D8%B1%D8%A7%D9%85-kit-cat-petite-pouch-complete-balanced-chicken-tuna-aspic-wet-food-cats-70g",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/62d4d158-ee07-4e66-ba94-2bce70417fca.jpgv1683373064",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "rafiq-09",
    "storeId": "rafiq",
    "name": {
      "en": "Double Plastic Dish 0.6 Liter with Multiple Colors",
      "ar": "ام بي اس صحن مذدوج بلاستيك 0.6 لتر ألوان متعدده"
    },
    "description": {
      "en": "Double Plastic Dish 0.6 Liter with Multiple Colors sold directly by Aleef Pet Store (aleef.com).",
      "ar": "ام بي اس صحن مذدوج بلاستيك 0.6 لتر ألوان متعدده متوفر لدى أليف لمستلزمات الحيوانات (aleef.com)."
    },
    "categoryId": "pets",
    "brand": {
      "en": "أليف - Aleef",
      "ar": "أليف لمستلزمات الحيوانات"
    },
    "priceHalalas": 2575,
    "imageUrl": "/products/rafiq-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "double",
      "plastic",
      "dish",
      "0.6",
      "liter",
      "with",
      "multiple",
      "colors",
      "ام",
      "بي",
      "اس",
      "صحن",
      "مذدوج",
      "بلاستيك"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "8033776762065",
    "retailer": {
      "name": {
        "en": "Aleef Pet Store",
        "ar": "أليف لمستلزمات الحيوانات"
      },
      "domain": "aleef.com"
    },
    "sourceUrl": "https://aleef.com/en/products/%D8%B7%D8%A8%D9%82-%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D9%85%D8%B2%D8%AF%D9%88%D8%AC-06-%D9%84%D8%AA%D8%B1-mps-double-plastic-bowl-06l",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/ab4fa4e6-907d-4a8b-b5cc-c49562997406/329eb958-d316-4778-b3de-4e2256b111f4.jpgv1672562348",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-01",
    "storeId": "nashat",
    "name": {
      "en": "JR-B2 Lightweight Jump Rope with Foam Handles for Fitness Training",
      "ar": "حبل قفز رياضي JR-B2 بمقابض فوم مريحة لتمارين اللياقة"
    },
    "description": {
      "en": "JR-B2 lightweight jump rope with comfortable foam handles designed to support grip control. Suitable for cardio, endurance, agility and coordination workouts.",
      "ar": "حبل قفز رياضي JR-B2 خفيف وسهل الحمل، بمقابض فوم مريحة تساعد على ثبات القبضة، مناسب لتمارين الكارديو والتحمل والرشاقة والتناسق الحركي."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 1700,
    "imageUrl": "/products/nashat-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "jr",
      "b2",
      "lightweight",
      "jump",
      "rope",
      "with",
      "foam",
      "handles",
      "for",
      "fitness",
      "training",
      "حبل",
      "قفز",
      "رياضي"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "JR-B2",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/jr-b2-lightweight-jump-rope-foam-handles-cardio-training",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/27774519-a4e6-4439-a89d-4f0e210720f1.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-02",
    "storeId": "nashat",
    "name": {
      "en": "RDH2-A17.5 17.5kg Rubber Hex Dumbbells – Pair",
      "ar": "زوج دمبل مطاطي سداسي 17.5 كجم RDH2-A17.5"
    },
    "description": {
      "en": "RDH2-A17.5 rubber hex dumbbell pair, 17.5kg each, with an anti-roll design and protective rubber coating for strength training and muscle development.",
      "ar": "زوج دمبل مطاطي سداسي RDH2-A17.5 بوزن 17.5 كجم لكل قطعة، بتصميم يحد من التدحرج وتغطية مطاطية تساعد على حماية الأرضيات، مناسب لتدريبات القوة وبناء العضلات."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 37800,
    "originalPriceHalalas": 39800,
    "imageUrl": "/products/nashat-02.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "rdh2",
      "a17.5",
      "17.5kg",
      "rubber",
      "hex",
      "dumbbells",
      "pair",
      "زوج",
      "دمبل",
      "مطاطي",
      "سداسي",
      "17.5",
      "كجم",
      "RDH2"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "RDH2-A17.5",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/17-5kg-rubber-hex-dumbbell-pair-rdh2-a17-5",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/6f0ecccf-7b14-4f52-b7e8-286eb88ed5c6.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-04",
    "storeId": "nashat",
    "name": {
      "en": "CB-A35 Fixed 35 KG EZ Curl Bar with Knurled Grip",
      "ar": "بار حديد مجعد وزن 35 كجم بمقابض مخرشة CB-A35"
    },
    "description": {
      "en": "CB-A35 fixed 35 KG EZ curl bar features cold-rolled steel construction, a chrome-plated knurled grip and rubber-coated weights, making it suitable for arm exercises and resistance training.",
      "ar": "بار حديد مجعد CB-A35 بوزن ثابت 35 كجم، مصنوع من الفولاذ المدلفن على البارد، مع مقبض مخرش مطلي بالكروم وأوزان مغلفة بالمطاط، مناسب لتمارين الذراعين والقوة والمقاومة."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 85700,
    "originalPriceHalalas": 90200,
    "imageUrl": "/products/nashat-04.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "cb",
      "a35",
      "fixed",
      "35",
      "kg",
      "ez",
      "curl",
      "bar",
      "with",
      "knurled",
      "grip",
      "بار",
      "حديد",
      "مجعد"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "CB-A35",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/cb-a35-fixed-35kg-ez-curl-bar-knurled-grip",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/9b1c6646-3ab9-4019-8d66-68ea8ed28386.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-06",
    "storeId": "nashat",
    "name": {
      "en": "DS-A30 6-in-1 Adjustable Dumbbell Set 30 KG with Barbell and Kettlebell Conversion",
      "ar": "مجموعة دمبل 6 في 1 قابلة للتعديل 30 كجم مع بار وكيتل بيل DS-A30"
    },
    "description": {
      "en": "DS-A30 6-in-1 adjustable dumbbell set with a total weight of 30 KG. Supports dumbbell, barbell and kettlebell workouts for full-body strength training at home or in the gym.",
      "ar": "مجموعة دمبل 6 في 1 قابلة للتعديل DS-A30 بوزن إجمالي 30 كجم، تتيح أداء تمارين الدمبل والبار والكيتل بيل. مناسبة لتقوية الذراعين والصدر والظهر والساقين في المنزل والجيم."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 10500,
    "originalPriceHalalas": 19000,
    "imageUrl": "/products/nashat-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ds",
      "a30",
      "in",
      "adjustable",
      "dumbbell",
      "set",
      "30",
      "kg",
      "with",
      "barbell",
      "and",
      "kettlebell",
      "conversion",
      "مجموعة"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "DS-A30",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/ds-a30-6-in-1-adjustable-dumbbell-set-30kg",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/d92c4bd9-94cf-4edb-adf8-8d37cff0b920.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-07",
    "storeId": "nashat",
    "name": {
      "en": "KBR-A1 2-Tier Kettlebell Storage Rack",
      "ar": "حامل تخزين أوزان كيتل بيل بطابقين KBR-A1"
    },
    "description": {
      "en": "KBR-A1 2-tier steel kettlebell rack with non-slip rubber shelves, holding up to 14 small or 10 large kettlebells with a maximum load capacity of 90kg.",
      "ar": "حامل كيتل بيل KBR-A1 بطابقين من الفولاذ المتين، مزود بأسطح مطاطية مانعة للانزلاق، يتسع حتى 14 كرة صغيرة أو 10 كرات كبيرة، بحمولة قصوى 90 كجم."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 117000,
    "originalPriceHalalas": 130000,
    "imageUrl": "/products/nashat-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "kbr",
      "a1",
      "tier",
      "kettlebell",
      "storage",
      "rack",
      "حامل",
      "تخزين",
      "أوزان",
      "كيتل",
      "بيل",
      "بطابقين",
      "KBR",
      "A1"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "KBR-A1",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/kettlebell-storage-2-tier-rack-kbr-a1",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/b8af5b98-8469-4ff6-8d83-a39f39bb27e5.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-08",
    "storeId": "nashat",
    "name": {
      "en": "DHZ U3050 Squat Rack for Barbell Squats and Free Weight Training",
      "ar": "راك القرفصاء U3050 من DHZ لتمارين السكوات والأوزان الحرة"
    },
    "description": {
      "en": "DHZ U3050 squat rack with a sturdy steel frame, adjustable barbell supports and side safety supports, designed for squats and free weight training in gyms.",
      "ar": "راك سكوات U3050 من DHZ بهيكل فولاذي ثابت ودعامات أمان جانبية وحوامل بار متعددة الارتفاعات، مناسب لتمارين القرفصاء والأوزان الحرة في الصالات الرياضية."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 276700,
    "originalPriceHalalas": 307400,
    "imageUrl": "/products/nashat-08.jpg",
    "stock": "LOW_STOCK",
    "keywords": [
      "dhz",
      "u3050",
      "squat",
      "rack",
      "for",
      "barbell",
      "squats",
      "and",
      "free",
      "weight",
      "training",
      "راك",
      "القرفصاء",
      "U3050"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "U3050",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/dhz-u3050-squat-rack-free-weight-training",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/02dffef5-1a24-479a-afa5-ce96856e3318.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-09",
    "storeId": "nashat",
    "name": {
      "en": "1.2m Olympic EZ Curl Bar for Strength Training – OBC1.2-A1",
      "ar": "بار زجزاج حديد أوليمبي 1.2 متر لتمارين القوة – OBC1.2-A1"
    },
    "description": {
      "en": "1.2 m Olympic curl bar made from chrome-coated steel, designed for arm and upper-body strength exercises with multiple angled grip positions and compatible Olympic weight plates – OBC1.2-A1.",
      "ar": "بار أولمبي زجزاج بطول 1.2 متر مصنوع من الفولاذ المطلي بالكروم، مناسب لتمارين الذراعين والجزء العلوي من الجسم، ومتوافق مع طارات الأوزان الأولمبية المناسبة – OBC1.2-A1."
    },
    "categoryId": "sports",
    "brand": {
      "en": "الدولي",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 21900,
    "originalPriceHalalas": 23100,
    "imageUrl": "/products/nashat-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "1.2m",
      "olympic",
      "ez",
      "curl",
      "bar",
      "for",
      "strength",
      "training",
      "obc1.2",
      "a1",
      "بار",
      "زجزاج",
      "حديد",
      "أوليمبي"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "OBC1.2-A1",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/obc12-a1-olympic-ez-curl-bar-12m",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/29a76dbd-77ea-445b-b75f-e7681cb82b53.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-01",
    "storeId": "lamsa",
    "name": {
      "en": "Johnson's Soft Cream Face & Body - 200ml",
      "ar": "جونسون كريم سوفت للجسم - ترطيب 24 ساعة ناعم 200 مل"
    },
    "description": {
      "en": "Johnson's Soft Cream Face & Body - 200ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "الوصف:جونسون كريم للجسم - ترطيب 24 ساعة ناعم 200 مل هو كريم مرطب غني بزبدة الشيا، مصمم لمنح البشرة ترطيبًا يدوم طوال اليوم، مما يساعد على منع الجفاف والتقشر، ويمنح البشرة ملمسًا ناعمًا وحريريًا.فوائد المنتج:✔ ترطيب يدوم 24 ساعة: يحافظ على نعومة البشرة طوال اليوم.✔ ملمس غير دهني: سريع الامتصاص ولا يترك أثرًا زيتيًا على "
    },
    "categoryId": "beauty",
    "brand": {
      "en": "Johnson's",
      "ar": "جونسون"
    },
    "priceHalalas": 1696,
    "imageUrl": "/products/lamsa-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "johnson's",
      "soft",
      "cream",
      "face",
      "body",
      "200ml",
      "جونسون",
      "كريم",
      "سوفت",
      "للجسم",
      "ترطيب",
      "24",
      "ساعة",
      "ناعم"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "3574661656014",
    "variant": {
      "en": "200 ml Jar",
      "ar": "200 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D8%AC%D9%88%D9%86%D8%B3%D9%88%D9%86-%D9%83%D8%B1%D9%8A%D9%85-%D8%B3%D9%88%D9%81%D8%AA-%D9%84%D9%84%D8%AC%D8%B3%D9%85---%D8%AA%D8%B1%D8%B7%D9%8A%D8%A8-24-%D8%B3%D8%A7%D8%B9%D8%A9-%D9%86%D8%A7%D8%B9%D9%85-200-%D9%85%D9%84-3574661656014/p523376298",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/cddef8a4-074d-46ac-ba9a-3ff8a702ae5e-1000x1000-1p2qwYQw9J20O6lUNIZtwOgJzaNV6y5JVyiY7lSL.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-02",
    "storeId": "lamsa",
    "name": {
      "en": "Johnson's Vita-Rich Berry Body Wash - 400ml",
      "ar": "سائل استحمام من جونسون فروت -400 مل"
    },
    "description": {
      "en": "Johnson's Vita-Rich Berry Body Wash - 400ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "سائل استحمام من جونسون فروت -400 مل متوفر لدى آوت لت جمالِك (awatltjamalik.com)."
    },
    "categoryId": "beauty",
    "brand": {
      "en": "Johnson's",
      "ar": "جونسون"
    },
    "priceHalalas": 2271,
    "imageUrl": "/products/lamsa-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "johnson's",
      "vita",
      "rich",
      "berry",
      "body",
      "wash",
      "400ml",
      "سائل",
      "استحمام",
      "من",
      "جونسون",
      "فروت",
      "400",
      "مل"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "56342",
    "variant": {
      "en": "400 ml Bottle",
      "ar": "400 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D8%B3%D8%A7%D8%A6%D9%84-%D8%A7%D8%B3%D8%AA%D8%AD%D9%85%D8%A7%D9%85-%D9%85%D9%86-%D8%AC%D9%88%D9%86%D8%B3%D9%88%D9%86-%D9%81%D8%B1%D9%88%D8%AA--400-%D9%85%D9%84-56342/p754769571",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/KGMMO0K8NebokLq8ubMtDNZ7S6yS2ZEcLKhcbBXi.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-03",
    "storeId": "lamsa",
    "name": {
      "en": "Johnson's Baby Oil - 200ml",
      "ar": "جونسون زيت - زيت للأطفال 200 مل"
    },
    "description": {
      "en": "Johnson's Baby Oil - 200ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "الوصف:جونسون بيبي – زيت للأطفال – 200 مل هو زيت مرطب لطيف مصمم خصيصًا لبشرة الأطفال الحساسة، بتركيبة نقية وآمنة تعمل على ترطيب البشرة بعمق وحمايتها من الجفاف. مثالي للاستخدام بعد الاستحمام أو أثناء تدليك الطفل، كما يمكن استخدامه أيضًا من قبل البالغين لترطيب البشرة الجافة.الفوائد:✔ يرطب البشرة بفعالية ويحافظ على نعومتها"
    },
    "categoryId": "baby",
    "brand": {
      "en": "Johnson's",
      "ar": "جونسون"
    },
    "priceHalalas": 2160,
    "originalPriceHalalas": 2731,
    "imageUrl": "/products/lamsa-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "johnson's",
      "baby",
      "oil",
      "200ml",
      "جونسون",
      "زيت",
      "للأطفال",
      "200",
      "مل",
      "31252"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "31252",
    "variant": {
      "en": "200 ml Bottle",
      "ar": "200 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D8%AC%D9%88%D9%86%D8%B3%D9%88%D9%86-%D8%B2%D9%8A%D8%AA---%D8%B2%D9%8A%D8%AA-%D9%84%D9%84%D8%A3%D8%B7%D9%81%D8%A7%D9%84-200-%D9%85%D9%84-31252/p141495443",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/362c796b-de92-401d-b8fc-9b811e83c08f-1000x1000-u3NVN2Qxi8aj4KVgZYQG4cNV6Iw6Hc4tCwUTwSDo.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-04",
    "storeId": "lamsa",
    "name": {
      "en": "Johnson's Pure Cotton Make-Up Pads - 80 Count",
      "ar": "جونسون بيبي أقراص قطنية قطن نقي عبوة 80 قرصاً"
    },
    "description": {
      "en": "Johnson's Pure Cotton Make-Up Pads - 80 Count sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "الوصف:جونسون بيبي – أقراص قطنية من القطن النقي – عبوة 80 قرصًا هي وسائد قطنية دائرية مصنوعة من 100% قطن نقي فائق النعومة، مثالية لتنظيف بشرة الأطفال أو إزالة المكياج والعناية اليومية بالبشرة. تتميز بامتصاص عالٍ وملمس لطيف لا يترك أليافًا على البشرة، مما يجعلها خيارًا مثاليًا للبشرة الحساسة.الفوائد:✔ مصنوعة من قطن نقي 1"
    },
    "categoryId": "baby",
    "brand": {
      "en": "Johnson's",
      "ar": "جونسون"
    },
    "priceHalalas": 975,
    "originalPriceHalalas": 1351,
    "imageUrl": "/products/lamsa-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "johnson's",
      "pure",
      "cotton",
      "make",
      "up",
      "pads",
      "80",
      "count",
      "جونسون",
      "بيبي",
      "أقراص",
      "قطنية",
      "قطن",
      "نقي"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "314355",
    "variant": {
      "en": "80 Pads",
      "ar": "80 قرص"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D8%AC%D9%88%D9%86%D8%B3%D9%88%D9%86-%D8%A8%D9%8A%D8%A8%D9%8A-%D8%A3%D9%82%D8%B1%D8%A7%D8%B5-%D9%82%D8%B7%D9%86%D9%8A%D8%A9-%D9%82%D8%B7%D9%86-%D9%86%D9%82%D9%8A-%D8%B9%D8%A8%D9%88%D8%A9-80-%D9%82%D8%B1%D8%B5%D8%A7%D9%8B-314355/p1101217336",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/2924df9b-d88d-4bb2-be2e-ae1f85c077ba-1000x1000-qTkolWXoqiuzkmLf7xqcKVRMgLYr9XKYQbGjq3VQ.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-05",
    "storeId": "lamsa",
    "name": {
      "en": "Johnson's Extra-Sensitive Facial Wipes - 25 Wipes",
      "ar": "جونسون مناديل وجه مبللة خالية من العطر وللبشره الحساسه"
    },
    "description": {
      "en": "Johnson's Extra-Sensitive Facial Wipes - 25 Wipes sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "جونسون مناديل وجه مبللة خالية من العطر وللبشره الحساسه متوفر لدى آوت لت جمالِك (awatltjamalik.com)."
    },
    "categoryId": "baby",
    "brand": {
      "en": "Johnson's",
      "ar": "جونسون"
    },
    "priceHalalas": 2500,
    "imageUrl": "/products/lamsa-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "johnson's",
      "extra",
      "sensitive",
      "facial",
      "wipes",
      "25",
      "جونسون",
      "مناديل",
      "وجه",
      "مبللة",
      "خالية",
      "من",
      "العطر",
      "وللبشره"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "61725024",
    "variant": {
      "en": "25 Wipes",
      "ar": "25 منديل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D8%AC%D9%88%D9%86%D8%B3%D9%88%D9%86-%D9%85%D9%86%D8%A7%D8%AF%D9%8A%D9%84-%D9%88%D8%AC%D9%87-%D9%85%D8%A8%D9%84%D9%84%D8%A9-%D8%AE%D8%A7%D9%84%D9%8A%D8%A9-%D9%85%D9%86-%D8%A7%D9%84%D8%B9%D8%B7%D8%B1-%D9%88%D9%84%D9%84%D8%A8%D8%B4%D8%B1%D9%87-%D8%A7%D9%84%D8%AD%D8%B3%D8%A7%D8%B3%D9%87-61725024/p1605704332",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/UpSjJnE70paBxXFs0oY2JOBHXZX1JMCS8kGcHk2a.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-06",
    "storeId": "lamsa",
    "name": {
      "en": "Garnier Micellar Cleansing Water in Oil - 400ml",
      "ar": "غارنييه ماء ميسيلار منظف غني بالزيت 3*1 400 مل"
    },
    "description": {
      "en": "Garnier Micellar Cleansing Water in Oil - 400ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "غارنييه ماء ميسيلار منظف غني بالزيت 3*1 400 مل متوفر لدى آوت لت جمالِك (awatltjamalik.com)."
    },
    "categoryId": "beauty",
    "brand": {
      "en": "Garnier",
      "ar": "غارنييه"
    },
    "priceHalalas": 3976,
    "imageUrl": "/products/lamsa-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "garnier",
      "micellar",
      "cleansing",
      "water",
      "in",
      "oil",
      "400ml",
      "غارنييه",
      "ماء",
      "ميسيلار",
      "منظف",
      "غني",
      "بالزيت",
      "3*1"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "56465",
    "variant": {
      "en": "400 ml",
      "ar": "400 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D8%BA%D8%A7%D8%B1%D9%86%D9%8A%D9%8A%D9%87-%D9%85%D8%A7%D8%A1-%D9%85%D9%8A%D8%B3%D9%8A%D9%84%D8%A7%D8%B1-%D9%85%D9%86%D8%B8%D9%81-%D8%BA%D9%86%D9%8A-%D8%A8%D8%A7%D9%84%D8%B2%D9%8A%D8%AA-3*1-400-%D9%85%D9%84-56465/p21533880",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/JCo6gmwv2zeKRbyFa4LAjk1t2NTXjWVmyTZGnRjq.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-07",
    "storeId": "lamsa",
    "name": {
      "en": "L'Oreal Paris Elvive Full Resist Brush Proof Cream - 200ml",
      "ar": "كريم شعر مقاومة كاملة ليف-إن بوش بول إلفيف من لوريال باريس - 200 مل"
    },
    "description": {
      "en": "L'Oreal Paris Elvive Full Resist Brush Proof Cream - 200ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "كريم شعر مقاومة كاملة ليف-إن بوش بول إلفيف من لوريال باريس - 200 مل متوفر لدى آوت لت جمالِك (awatltjamalik.com)."
    },
    "categoryId": "beauty",
    "brand": {
      "en": "L'Oreal Paris",
      "ar": "لوريال باريس"
    },
    "priceHalalas": 2349,
    "imageUrl": "/products/lamsa-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "l'oreal",
      "paris",
      "elvive",
      "full",
      "resist",
      "brush",
      "proof",
      "cream",
      "200ml",
      "كريم",
      "شعر",
      "مقاومة",
      "كاملة",
      "ليف"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "4003",
    "variant": {
      "en": "200 ml",
      "ar": "200 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D9%83%D8%B1%D9%8A%D9%85-%D8%B4%D8%B9%D8%B1-%D9%85%D9%82%D8%A7%D9%88%D9%85%D8%A9-%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%8A%D9%81-%D8%A5%D9%86-%D8%A8%D9%88%D8%B4-%D8%A8%D9%88%D9%84-%D8%A5%D9%84%D9%81%D9%8A%D9%81-%D9%85%D9%86-%D9%84%D9%88%D8%B1%D9%8A%D8%A7%D9%84-%D8%A8%D8%A7%D8%B1%D9%8A%D8%B3---200-%D9%85%D9%84-4003/p416169459",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/tlFIqwsRvd0wOFmomg5nti0sXcIyoGZrMCTcHqht.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-08",
    "storeId": "lamsa",
    "name": {
      "en": "Makeup Revolution Cheek & Highlighter Palette - 8.8g",
      "ar": "مجموعة الخدود من ريفلوشن -تيك ابريثر - 8.8 جرام"
    },
    "description": {
      "en": "Makeup Revolution Cheek & Highlighter Palette - 8.8g sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "مجموعة الخدود من ريفلوشن -تيك ابريثر - 8.8 جرام متوفر لدى آوت لت جمالِك (awatltjamalik.com)."
    },
    "categoryId": "beauty",
    "brand": {
      "en": "Makeup Revolution",
      "ar": "ريفلوشن"
    },
    "priceHalalas": 5400,
    "originalPriceHalalas": 5750,
    "imageUrl": "/products/lamsa-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "makeup",
      "revolution",
      "cheek",
      "highlighter",
      "palette",
      "8.8g",
      "مجموعة",
      "الخدود",
      "من",
      "ريفلوشن",
      "تيك",
      "ابريثر",
      "8.8",
      "جرام"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "5057566064958",
    "variant": {
      "en": "8.8 g",
      "ar": "8.8 جم"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%A7%D9%84%D8%AE%D8%AF%D9%88%D8%AF-%D9%85%D9%86-%D8%B1%D9%8A%D9%81%D9%84%D9%88%D8%B4%D9%86--%D8%AA%D9%8A%D9%83-%D8%A7%D8%A8%D8%B1%D9%8A%D8%AB%D8%B1---8.8-%D8%AC%D8%B1%D8%A7%D9%85-5057566064958/p743043082",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/U72C8b8hVXefmYYFWW11Mv9FV6zyfy1koXIj9pK8.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-09",
    "storeId": "lamsa",
    "name": {
      "en": "Nature Report 92% Aloe Vera Soothing Gel Mist - 150ml",
      "ar": "ناتشر ريبورت بخاخ الصبار المهدئ والمرطب - 150مل"
    },
    "description": {
      "en": "Nature Report 92% Aloe Vera Soothing Gel Mist - 150ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "ناتشر ريبورت بخاخ الصبار المهدئ والمرطب - 150مل متوفر لدى آوت لت جمالِك (awatltjamalik.com)."
    },
    "categoryId": "beauty",
    "brand": {
      "en": "Nature Report",
      "ar": "ناتشر ريبورت"
    },
    "priceHalalas": 1101,
    "originalPriceHalalas": 1610,
    "imageUrl": "/products/lamsa-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "nature",
      "report",
      "92%",
      "aloe",
      "vera",
      "soothing",
      "gel",
      "mist",
      "150ml",
      "ناتشر",
      "ريبورت",
      "بخاخ",
      "الصبار",
      "المهدئ"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "4229",
    "variant": {
      "en": "150 ml",
      "ar": "150 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D9%86%D8%A7%D8%AA%D8%B4%D8%B1-%D8%B1%D9%8A%D8%A8%D9%88%D8%B1%D8%AA-%D8%A8%D8%AE%D8%A7%D8%AE-%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D9%87%D8%AF%D8%A6-%D9%88%D8%A7%D9%84%D9%85%D8%B1%D8%B7%D8%A8---150%D9%85%D9%84-4229/p667197833",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/a4f26a9a-dfb8-4ba5-bee6-67a138b00ed6-1000x1000-lwi9o9eU3dXEqmEin3Ga0cQWrTpNKIbwwYW78Tmw.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "lamsa-10",
    "storeId": "lamsa",
    "name": {
      "en": "Sebamed Baby Lotion with Chamomile - 200ml",
      "ar": "لوشن للجسم لبشرة الطفل الرقيقة مع البابونج من سيباميد 200 مل"
    },
    "description": {
      "en": "Sebamed Baby Lotion with Chamomile - 200ml sold directly by Awatlt Jamalik (awatltjamalik.com).",
      "ar": "الوصف:سيباميد – لوشن للجسم للأطفال بخلاصة البابونج – 400 مل هو لوشن لطيف مصمم خصيصًا للعناية اليومية ببشرة الأطفال الرقيقة والحساسة. يحتوي على خلاصة البابونج المعروفة بخصائصها المهدئة، إلى جانب تركيبة مرطبة تدعم درجة الحموضة 5.5، مما يساعد على تقوية الحاجز الطبيعي للبشرة وحمايتها من الجفاف والتهيّج.الفوائد:✔ يرطب البشر"
    },
    "categoryId": "baby",
    "brand": {
      "en": "Sebamed",
      "ar": "سيباميد"
    },
    "priceHalalas": 3275,
    "imageUrl": "/products/lamsa-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "sebamed",
      "baby",
      "lotion",
      "with",
      "chamomile",
      "200ml",
      "لوشن",
      "للجسم",
      "لبشرة",
      "الطفل",
      "الرقيقة",
      "مع",
      "البابونج",
      "من"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6502",
    "variant": {
      "en": "200 ml",
      "ar": "200 مل"
    },
    "retailer": {
      "name": {
        "en": "Awatlt Jamalik",
        "ar": "آوت لت جمالِك"
      },
      "domain": "awatltjamalik.com"
    },
    "sourceUrl": "https://awatltjamalik.com/%D9%84%D9%88%D8%B4%D9%86-%D9%84%D9%84%D8%AC%D8%B3%D9%85-%D9%84%D8%A8%D8%B4%D8%B1%D8%A9-%D8%A7%D9%84%D8%B7%D9%81%D9%84-%D8%A7%D9%84%D8%B1%D9%82%D9%8A%D9%82%D8%A9-%D9%85%D8%B9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D9%88%D9%86%D8%AC-%D9%85%D9%86-%D8%B3%D9%8A%D8%A8%D8%A7%D9%85%D9%8A%D8%AF-200-%D9%85%D9%84-6502/p517913164",
    "imageSourceUrl": "https://cdn.salla.sa/AwaED/7fmGsIs22zs9bIoIIsoaLgi1ro3b8z3gblp2R2ks.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-01",
    "storeId": "farah",
    "name": {
      "en": "Rectangular Leather Tray - Chocolate Covered",
      "ar": "صينية جلد مستطيلة - شوكولاتة مغلفة"
    },
    "description": {
      "en": "A premium assortment of authentic Belgian chocolates presented in an elegant rectangular leather tray. Perfect for gifting and hospitality.",
      "ar": "تشكيلة فاخرة من الشوكولاتة البلجيكية الأصلية مقدّمة في صينية جلد مستطيلة أنيقة. مناسبة للإهداء والضيافة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 89900,
    "imageUrl": "/products/farah-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "rectangular",
      "leather",
      "tray",
      "chocolate",
      "covered",
      "صينية",
      "جلد",
      "مستطيلة",
      "شوكولاتة",
      "مغلفة",
      "leonidas saudi arabia",
      "sweets",
      "z.1773617065622638"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.1773617065622638",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Rectangular-Leather-",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/b37a84bc-3abc-4836-aab1-fd930610bf71.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-02",
    "storeId": "farah",
    "name": {
      "en": "Victore Blue Box",
      "ar": "فيكتور بلو"
    },
    "description": {
      "en": "A selection of 14 assorted Leonidas chocolates.",
      "ar": "تشكيلة من 14 قطعة متنوعة من شوكولاتة ليونيداس"
    },
    "categoryId": "gifts",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 12900,
    "imageUrl": "/products/farah-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "victore",
      "blue",
      "box",
      "فيكتور",
      "بلو",
      "leonidas saudi arabia",
      "gifts",
      "z.17880240731061144"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17880240731061144",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Victore-Blue-Box",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/39f1c2f4-a1aa-4fec-a291-094dab4fbc16.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-03",
    "storeId": "farah",
    "name": {
      "en": "Chocolate Bars – 5 Bars",
      "ar": "ألواح شوكولاتة ليونيداس – 5 ألواح"
    },
    "description": {
      "en": "A selection of 5 Leonidas chocolate bars in assorted flavors: Dark Praliné, Milk Caramel, and Dark Coffee.",
      "ar": "تشكيلة من 5 ألواح شوكولاتة ليونيداس بنكهات متنوعة: دارك برالين، ميلك كراميل ودارك بالقهوة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 9900,
    "imageUrl": "/products/farah-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "chocolate",
      "bars",
      "ألواح",
      "شوكولاتة",
      "ليونيداس",
      "leonidas saudi arabia",
      "sweets",
      "example-product-10"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Example-Product-10",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/%D8%A3%D9%84%D9%88%D8%A7%D8%AD-%D8%B4%D9%88%D9%83%D9%88%D9%84%D8%A7%D8%AA%D8%A9-%D9%84%D9%8A%D9%88%D9%86%D9%8A%D8%AF%D8%A7%D8%B3-5-%D8%A3%D9%84%D9%88%D8%A7%D8%AD",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/3de04542-a53d-486e-9fcf-0fed14820ef6.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-04",
    "storeId": "farah",
    "name": {
      "en": "Ballotin Metal House",
      "ar": "بالوتن ميتل هاوس"
    },
    "description": {
      "en": "A selection of 36 assorted Leonidas chocolates.",
      "ar": "تشكيلة من 36 قطعة متنوعة من شوكولاتة ليونيداس"
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 31900,
    "imageUrl": "/products/farah-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "ballotin",
      "metal",
      "house",
      "بالوتن",
      "ميتل",
      "هاوس",
      "leonidas saudi arabia",
      "sweets",
      "z.1788024286139359"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.1788024286139359",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Ballotin-Metal-House",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/555bdb71-2e72-4ea4-94a1-4e337e8dbf9a.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-05",
    "storeId": "farah",
    "name": {
      "en": "Wave Tray",
      "ar": "صينية الموج"
    },
    "description": {
      "en": "A premium assortment of authentic Belgian chocolates presented in an elegant glass tray.",
      "ar": "تشكيلة فاخرة من الشوكولاتة البلجيكية الأصلية مقدّمة في صينية زجاج أنيقة. تضم حوالي 210 قطعة شوكولاتة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 149900,
    "imageUrl": "/products/farah-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "wave",
      "tray",
      "صينية",
      "الموج",
      "leonidas saudi arabia",
      "sweets",
      "z.17730026061838293"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17730026061838293",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Wave-Tray",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/8cc0bbcc-9ac5-4865-9738-08a00e744228.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-06",
    "storeId": "farah",
    "name": {
      "en": "Round Leather Tray - Wrapped Chocolates",
      "ar": "صينية جلد دائرية - شوكولاتة مغلفة"
    },
    "description": {
      "en": "A luxurious selection of authentic Belgian chocolates presented in an elegant, round leather tray with a refined finish and exceptional durability A distinctive variety of flavors and sumptuous fillings, perfect for gifting and elegant hospitality 13",
      "ar": "تشكيلة فاخرة من الشوكولاتة البلجيكية الأصلية مقدّمة في صينية جلد دائرية أنيقة بتشطيب راقٍ ومتانة عالية تنوع مميز من النكهات والحشوات الفاخرة، مثالية للإهداء والضيافة الراقية 1300 جرام"
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 89900,
    "imageUrl": "/products/farah-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "round",
      "leather",
      "tray",
      "wrapped",
      "chocolates",
      "صينية",
      "جلد",
      "دائرية",
      "شوكولاتة",
      "مغلفة",
      "leonidas saudi arabia",
      "sweets",
      "z.1791353581026203193"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.1791353581026203193",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/%D8%B5%D9%8A%D9%86%D9%8A%D8%A9-%D8%AC%D9%84%D8%AF-%D8%AF%D8%A7%D8%A6%D8%B1%D9%8A%D8%A9-%D8%B4%D9%88%D9%83%D9%88%D9%84%D8%A7%D8%AA%D8%A9-%D9%85%D8%BA%D9%84%D9%81%D8%A9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/3c5c6014-9b5a-4118-9f95-e6285a0c2304.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-07",
    "storeId": "farah",
    "name": {
      "en": "Wave Tray - Wrapped Chocolate",
      "ar": "صينية الموج - شوكولاتة مغلفة"
    },
    "description": {
      "en": "A premium assortment of authentic Belgian chocolates presented in an elegant glass tray.",
      "ar": "تشكيلة فاخرة من الشوكولاتة البلجيكية الأصلية مقدّمة في صينية زجاج أنيقة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 124900,
    "imageUrl": "/products/farah-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "wave",
      "tray",
      "wrapped",
      "chocolate",
      "صينية",
      "الموج",
      "شوكولاتة",
      "مغلفة",
      "leonidas saudi arabia",
      "sweets",
      "z.17728245448417635"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17728245448417635",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Round-glass-tray",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/77ea9f93-069e-47e6-897c-44896b2fcf56.jpeg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-08",
    "storeId": "farah",
    "name": {
      "en": "Velvet Heart Box 200G",
      "ar": "بوكس القلب المخملي 200 جرام"
    },
    "description": {
      "en": "An elegant heart-shaped velvet box with high-end material, weighing 200 grams, containing about 13 pieces of luxurious Belgian Leonidas chocolate",
      "ar": "بوكس مخملي أنيق على شكل قلب بخامة راقية، وزن 200 جرام، يحتوي على حوالي 13 قطعة من شوكولاتة ليونيداس البلجيكية الفاخرة"
    },
    "categoryId": "gifts",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 16900,
    "imageUrl": "/products/farah-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "velvet",
      "heart",
      "box",
      "200g",
      "بوكس",
      "القلب",
      "المخملي",
      "200",
      "جرام",
      "leonidas saudi arabia",
      "gifts",
      "z.17726344351402338"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17726344351402338",
    "variant": {
      "en": "200 g Velvet Box",
      "ar": "200 جم"
    },
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Velvet-Heart-Box-200G",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/7e1f42d1-11b9-48bd-a499-8973507d000d.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-09",
    "storeId": "farah",
    "name": {
      "en": "Leather Tray – Leonidas Symphony",
      "ar": "صينية جلد – سيمفونية ليونيداس"
    },
    "description": {
      "en": "An artistic layered arrangement that showcases the elegance and variety of Leonidas chocolates in a luxurious presentation.",
      "ar": "تنسيق فني متدرّج بتفاصيل أنيقة يعكس تنوع شوكولاتة ليونيداس بطريقة فاخرة ومميزة."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 99900,
    "imageUrl": "/products/farah-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "leather",
      "tray",
      "leonidas",
      "symphony",
      "صينية",
      "جلد",
      "سيمفونية",
      "ليونيداس",
      "leonidas saudi arabia",
      "sweets",
      "z.17797238976689692"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.17797238976689692",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/Symphony",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/bdacaa88-2ed6-4e52-ad3e-e140da73e23e.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "farah-10",
    "storeId": "farah",
    "name": {
      "en": "Royal Pearl Tray",
      "ar": "صينية اللؤلؤة الملكية"
    },
    "description": {
      "en": "A delightful assortment of premium Belgian Leonidas chocolates, featuring a variety of individually wrapped chocolates in different flavors, weighing 800g and beautifully arranged in an elegant luxury tray. Perfect for serving, entertaining, or gifti",
      "ar": "تشكيلة متنوعة من شوكولاتة ليونيداس البلجيكية الفاخرة، تضم مجموعة من الشوكولاتة المغلفة بنكهات مختلفة، بوزن 800 جرام، مرتبة في صينية أنيقة وفاخرة. تشكيلة مناسبة للتقديم والضيافة أو كهدية في مختلف المناسبات."
    },
    "categoryId": "sweets",
    "brand": {
      "en": "Leonidas Saudi Arabia",
      "ar": "ليونيداس السعودية"
    },
    "priceHalalas": 59900,
    "imageUrl": "/products/farah-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "royal",
      "pearl",
      "tray",
      "صينية",
      "اللؤلؤة",
      "الملكية",
      "leonidas saudi arabia",
      "sweets",
      "z.1791381026203193"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.1791381026203193",
    "retailer": {
      "name": {
        "en": "Leonidas Saudi Arabia",
        "ar": "ليونيداس السعودية"
      },
      "domain": "hala-leonidas.com"
    },
    "sourceUrl": "https://hala-leonidas.com/en/products/%D8%B5%D9%8A%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D9%84%D8%A4%D9%84%D8%A4%D8%A9-%D8%A7%D9%84%D9%85%D9%84%D9%83%D9%8A%D8%A9",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/35461022-200f-4c7b-99ea-2093402b956d/1ec3ed36-2114-4128-86a8-c9522af33f34.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-01",
    "storeId": "qalam",
    "name": {
      "en": "Faber-Castell Highlighter - Yellow",
      "ar": "قلم تظليل فايبر كاستل - أصفر"
    },
    "description": {
      "en": "Faber-Castell Highlighter – YellowThe Faber-Castell Yellow Highlighter is the most popular choice for highlighting important information clearly and efficiently.Its bright yellow color ensures excellent visibility without affecting text readability, making it ideal for books, documents, and reports.With fast-drying, sm",
      "ar": "قلم التظليل فايبر كاستل – أصفر هو الخيار المثالي للطلاب، الموظفين، والشركات التي تحتاج إلى إبراز المعلومات المهمة بشكل واضح وسريع داخل بيئات العمل والتعليم في المملكة العربية السعودية.يتميز هذا القلم بلونه الأصفر الزاهي الذي يُعد من أكثر الألوان استخدامًا في التظليل، حيث يساعد على إبراز النصوص بشكل واضح دون التأثير على"
    },
    "categoryId": "stationery",
    "brand": {
      "en": "Faber-Castell",
      "ar": "فايبر كاستل"
    },
    "priceHalalas": 375,
    "imageUrl": "/products/qalam-01.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "faber",
      "castell",
      "highlighter",
      "yellow",
      "قلم",
      "تظليل",
      "فايبر",
      "كاستل",
      "أصفر",
      "faber-castell",
      "stationery",
      "aa1010"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AA1010",
    "variant": {
      "en": "Yellow",
      "ar": "أصفر"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/faber-castell-highlighter-%E2%80%93-yellow-|-bright-&-clear-highlighting-aa1010/p991494030",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/7bb75324-5120-455a-bb3c-3c2e52787f76-1000x1000-WHC4E2jBx1iX64sG49jIuBMbocEFP4DhUgVc3kVH.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-02",
    "storeId": "qalam",
    "name": {
      "en": "Faber-Castell Highlighter - Pink",
      "ar": "قلم تظليل فايبر كاستل - وردي"
    },
    "description": {
      "en": "Faber-Castell Highlighter – PinkThe Faber-Castell Pink Highlighter is perfect for adding a stylish and clear touch to your notes, making it ideal for students, professionals, and office use.Its vibrant pink color helps organize and highlight important information effectively, especially when using multiple colors for c",
      "ar": "قلم التظليل فايبر كاستل – وردي هو الخيار المثالي للطلاب، الموظفين، والشركات التي تبحث عن إبراز المعلومات بطريقة مميزة وأنيقة داخل بيئات العمل والتعليم في المملكة العربية السعودية.يتميز هذا القلم بلونه الوردي الجذاب الذي يساعد على تنظيم الملاحظات والتفريق بين العناوين والنقاط المهمة، مما يجعله مناسبًا للاستخدام في الكتب"
    },
    "categoryId": "stationery",
    "brand": {
      "en": "Faber-Castell",
      "ar": "فايبر كاستل"
    },
    "priceHalalas": 375,
    "imageUrl": "/products/qalam-02.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "faber",
      "castell",
      "highlighter",
      "pink",
      "قلم",
      "تظليل",
      "فايبر",
      "كاستل",
      "وردي",
      "faber-castell",
      "stationery",
      "aa1020"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AA1020",
    "variant": {
      "en": "Pink",
      "ar": "وردي"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/faber-castell-highlighter-%E2%80%93-pink-|-stylish-&-clear-highlighting-aa1020/p350559887",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/9d64ef23-6360-4494-bbd6-9a9365081411-1000x1000-HZxuXZPBB8qZK8hyXbi26wdWEMcVwoMWnEUwg0HY.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-03",
    "storeId": "qalam",
    "name": {
      "en": "Faber-Castell Highlighter - Orange",
      "ar": "قلم تظليل فايبر كاستل - برتقالي"
    },
    "description": {
      "en": "Faber-Castell Highlighter – OrangeThe Faber-Castell Orange Highlighter is designed to provide clear and vibrant highlighting for students, professionals, and office use.Its bright orange color makes important text stand out, helping improve readability and organization in books, documents, and reports.With fast-drying ",
      "ar": "قلم التظليل فايبر كاستل – برتقالي هو الخيار المثالي للطلاب، الموظفين، والشركات التي تحتاج إلى إبراز المعلومات المهمة بشكل واضح واحترافي داخل بيئات العمل والتعليم في المملكة العربية السعودية.يتميز هذا القلم بلون برتقالي زاهي يساعد على تحديد النصوص والعناوين بسهولة، مما يسهل المراجعة وتنظيم المعلومات سواء في الكتب، التقا"
    },
    "categoryId": "stationery",
    "brand": {
      "en": "Faber-Castell",
      "ar": "فايبر كاستل"
    },
    "priceHalalas": 375,
    "imageUrl": "/products/qalam-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "faber",
      "castell",
      "highlighter",
      "orange",
      "قلم",
      "تظليل",
      "فايبر",
      "كاستل",
      "برتقالي",
      "faber-castell",
      "stationery",
      "aa1030"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AA1030",
    "variant": {
      "en": "Orange",
      "ar": "برتقالي"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/faber-castell-highlighter-%E2%80%93-orange-|-bright-&-clear-highlighting-aa1030/p1724005768",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/6975db22-eff6-4a97-9308-a8343deeb222-1000x1000-M77Ga3ehrI4XaGr9tdOKDVYW870dHPnEJti7oTUj.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-04",
    "storeId": "qalam",
    "name": {
      "en": "Faber-Castell Highlighter - Green",
      "ar": "قلم تظليل فايبر كاستل - أخضر"
    },
    "description": {
      "en": "Faber-Castell Highlighter – GreenThe Faber-Castell Green Highlighter is designed to provide clear and comfortable highlighting for students, professionals, and office use.Its soft green color is easy on the eyes, making it ideal for highlighting large amounts of text while maintaining readability and focus.With fast-dr",
      "ar": "قلم التظليل فايبر كاستل – أخضر هو الخيار المثالي للطلاب، الموظفين، والشركات التي تحتاج إلى إبراز المعلومات المهمة بشكل واضح ومنظم داخل بيئات العمل والتعليم في المملكة العربية السعودية.يتميز هذا القلم بلون أخضر مريح للعين يساعد على التركيز أثناء القراءة والمراجعة، مما يجعله مناسبًا لتظليل النصوص الطويلة في الكتب، التقار"
    },
    "categoryId": "stationery",
    "brand": {
      "en": "Faber-Castell",
      "ar": "فايبر كاستل"
    },
    "priceHalalas": 375,
    "imageUrl": "/products/qalam-04.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "faber",
      "castell",
      "highlighter",
      "green",
      "قلم",
      "تظليل",
      "فايبر",
      "كاستل",
      "أخضر",
      "faber-castell",
      "stationery",
      "aa1040"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "AA1040",
    "variant": {
      "en": "Green",
      "ar": "أخضر"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/faber-castell-highlighter-%E2%80%93-green-|-smooth-&-eye-friendly-highlighting-aa1040/p816798857",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/63fce6f5-f82c-46a5-9eea-4f0bd1ea8f20-1000x1000-uEnTaCC67eiQJCjaeV4W60JRGbHfiG32LQXHwlSJ.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-05",
    "storeId": "qalam",
    "name": {
      "en": "ROCO D-Ring Presentation Binder A4 - 1 Inch",
      "ar": "روكو ملف عرض D مقاس A4 - سعة 1 بوصة"
    },
    "description": {
      "en": "ROCO D-Ring Presentation Binder A4 – 1 Inch Capacity | Professional Document OrganizationThe ROCO D-Ring Presentation Binder A4 is designed to organize and protect documents professionally. Featuring dual D-ring mechanisms with a 1-inch capacity, it allows easy page insertion and removal while keeping documents securel",
      "ar": "روكو ملف عرض تقديمي D مقاس A4 – آليتا تثبيت – سعة 1 بوصة | تنظيم احترافي للمستنداتإذا كنت تبحث عن ملف عرض تقديمي متين واحترافي لتنظيم المستندات والعروض التقديمية، فإن ملف روكو D مقاس A4 بسعة 1 بوصة هو الخيار المثالي. يتميز بآليتي تثبيت معدنيتين على شكل D-Ring لتثبيت الأوراق بإحكام مع سهولة إضافة أو إزالة الصفحات، كما ي"
    },
    "categoryId": "school",
    "brand": {
      "en": "ROCO",
      "ar": "روكو"
    },
    "priceHalalas": 2500,
    "imageUrl": "/products/qalam-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "roco",
      "ring",
      "presentation",
      "binder",
      "a4",
      "inch",
      "روكو",
      "ملف",
      "عرض",
      "مقاس",
      "A4",
      "سعة",
      "بوصة",
      "school"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "A42DR1VWHT",
    "variant": {
      "en": "A4 / 1 Inch",
      "ar": "A4 / 1 بوصة"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/roco-d-ring-presentation-binder-a4-%E2%80%93-1-inch-capacity-|-professional-document-organization-a42dr1vwht/p284399771",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/Po7Kc7gQ96L6rhf042D7DQOH9LxhOaZJ0G8qLaui.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-06",
    "storeId": "qalam",
    "name": {
      "en": "ROCO D-Ring Presentation Binder A4 - 3 Rings 0.5 Inch",
      "ar": "روكو ملف عرض D مقاس A4 - 3 حلقات 0.5 بوصة"
    },
    "description": {
      "en": "ROCO D-Ring Presentation Binder A4 – 3 Rings – 0.5 Inch Capacity | Professional Document OrganizationThe ROCO D-Ring Presentation Binder A4 is a practical filing solution designed to organize and protect your documents professionally. Featuring a durable 3-ring D-ring mechanism with a 0.5-inch capacity, it allows easy ",
      "ar": "روكو ملف عرض تقديمي D مقاس A4 – 3 حلقات – سعة 0.5 بوصة | تنظيم احترافي للمستنداتإذا كنت تبحث عن ملف عرض تقديمي أنيق وعملي لتنظيم المستندات والعروض بطريقة احترافية، فإن ملف روكو D مقاس A4 بـ 3 حلقات وسعة 0.5 بوصة هو الخيار المثالي. يتميز بآلية حلقات معدنية قوية من نوع D-Ring لتثبيت الأوراق بإحكام، مع غلاف متين من الكرتو"
    },
    "categoryId": "school",
    "brand": {
      "en": "ROCO",
      "ar": "روكو"
    },
    "priceHalalas": 2500,
    "imageUrl": "/products/qalam-06.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "roco",
      "ring",
      "presentation",
      "binder",
      "a4",
      "rings",
      "0.5",
      "inch",
      "روكو",
      "ملف",
      "عرض",
      "مقاس",
      "A4",
      "حلقات"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "A43DR15VWHT",
    "variant": {
      "en": "A4 / 3 Rings 0.5 Inch",
      "ar": "A4 / 3 حلقات"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/roco-d-ring-presentation-binder-a4-%E2%80%93-3-rings-%E2%80%93-0.5-inch-capacity-|-professional-document-organization-a43dr15vwht/p33280180",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/06jTeo8uuCc4nW56O81OiaQHRYxRRP1fjNA2NXyw.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-07",
    "storeId": "qalam",
    "name": {
      "en": "ROCO D-Ring Presentation Binder A4 - 4 Rings 2 Inch",
      "ar": "روكو ملف عرض D مقاس A4 - 4 حلقات 2 بوصة"
    },
    "description": {
      "en": "ROCO D-Ring Presentation Binder A4 – 4 Rings – 2 Inch Capacity | Professional Document OrganizationThe ROCO D-Ring Presentation Binder A4 is designed to organize, protect, and present documents professionally. Featuring a durable 4-ring D-ring mechanism with a 2-inch capacity, it allows easy page insertion and removal ",
      "ar": "روكو ملف عرض تقديمي D مقاس A4 – 4 حلقات – سعة 2 بوصة | تنظيم احترافي للمستندات والعروضإذا كنت تبحث عن ملف عرض تقديمي متين واحترافي لتنظيم المستندات والعروض التقديمية، فإن ملف روكو D مقاس A4 بـ 4 حلقات وسعة 2 بوصة هو الخيار المثالي. يتميز بآلية حلقات معدنية قوية على شكل D-Ring تساعد على ترتيب الأوراق وإضافة أو إزالة الص"
    },
    "categoryId": "school",
    "brand": {
      "en": "ROCO",
      "ar": "روكو"
    },
    "priceHalalas": 3900,
    "imageUrl": "/products/qalam-07.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "roco",
      "ring",
      "presentation",
      "binder",
      "a4",
      "rings",
      "inch",
      "روكو",
      "ملف",
      "عرض",
      "مقاس",
      "A4",
      "حلقات",
      "بوصة"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "A44DR1VWHT",
    "variant": {
      "en": "A4 / 4 Rings 2 Inch",
      "ar": "A4 / 4 حلقات"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/roco-d-ring-presentation-binder-a4-%E2%80%93-4-rings-%E2%80%93-2-inch-capacity-|-professional-document-organization-a44dr1vwht/p1756690706",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/8SSojkp3uSQyBms2ppKb5XewvJPy5luyxVKI2USi.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-08",
    "storeId": "qalam",
    "name": {
      "en": "ROCO Transparent L File A4 - 100 Pieces",
      "ar": "ملف شفاف روكو A4 حرف L - 100 حبة"
    },
    "description": {
      "en": "ROCO Transparent L File A4 – 100 Pieces | Easy Document Protection & OrganizationThe ROCO Transparent L File A4 is designed to protect and organize documents while allowing quick access through its convenient top and side (L-shape) opening. Made from high-quality transparent plastic, it keeps documents visible and prot",
      "ar": "ملف شفاف روكو A4 – 100 حبة حرف L – علبة | حماية وعرض احترافي للمستنداتإذا كنت تبحث عن طريقة عملية لحفظ المستندات وعرضها دون الحاجة إلى تثقيبها، فإن ملف شفاف روكو A4 حرف L هو الخيار المثالي. يتميز بفتحة على الأعلى والجانب (شكل حرف L) لتسهيل إدخال وإخراج الأوراق بسرعة، مع بلاستيك شفاف عالي الجودة يحافظ على المستندات من ا"
    },
    "categoryId": "school",
    "brand": {
      "en": "ROCO",
      "ar": "روكو"
    },
    "priceHalalas": 5500,
    "imageUrl": "/products/qalam-08.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "roco",
      "transparent",
      "file",
      "a4",
      "100",
      "pieces",
      "ملف",
      "شفاف",
      "روكو",
      "A4",
      "حرف",
      "حبة",
      "school",
      "rq-28078"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "RQ-28078",
    "variant": {
      "en": "100 Pieces",
      "ar": "100 حبة"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/roco-transparent-l-file-a4-%E2%80%93-100-pieces-|-easy-document-protection-&-organization-rq-28078/p599464907",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/c9968c41-6a65-4771-b7ae-3a21a1e0027b-1000x1000-L5kLDNhqdt4N0g5WEnMbAfIEUdokjYpFvZi3VXr0.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-09",
    "storeId": "qalam",
    "name": {
      "en": "Faber-Castell Alligator HB 2 Pencils - Pack of 12",
      "ar": "أقلام رصاص فايبر كاستل Alligator HB 2 - 12 قلم"
    },
    "description": {
      "en": "Faber-Castell Alligator Pencil HB 2 – Pack of 12The Faber-Castell Alligator HB 2 pencils are a perfect choice for students, professionals, and businesses looking for reliable and smooth writing performance.Manufactured with high-quality German standards, these pencils provide a balanced HB lead that ensures clear writi",
      "ar": "أقلام الرصاص Faber-Castell Alligator بدرجة HB 2 هي الخيار المثالي للطلاب، الموظفين، والشركات التي تبحث عن جودة عالية في الكتابة والرسم داخل بيئات العمل والتعليم في المملكة العربية السعودية.تتميز هذه الأقلام بجودة تصنيع ألمانية عالية، مما يوفر كتابة ناعمة وواضحة مع توازن مثالي بين الصلابة والنعومة، لتناسب الاستخدام اليو"
    },
    "categoryId": "school",
    "brand": {
      "en": "Faber-Castell",
      "ar": "فايبر كاستل"
    },
    "priceHalalas": 1365,
    "imageUrl": "/products/qalam-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "faber",
      "castell",
      "alligator",
      "hb",
      "pencils",
      "pack",
      "of",
      "12",
      "أقلام",
      "رصاص",
      "فايبر",
      "كاستل",
      "Alligator",
      "HB"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "FP-1144045",
    "variant": {
      "en": "Pack of 12",
      "ar": "12 قلم"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/faber-castell-alligator-pencil-hb-2-%E2%80%93-pack-of-12-|-smooth-&-reliable-writing-fp-1144045/p422805911",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/ef561450-db87-4084-8ad4-8d2974a13e6b-1000x1000-ZGWvq7s2U99cxK3eQCUhtI6KWbVoNnOMfd1sbcVQ.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "qalam-10",
    "storeId": "qalam",
    "name": {
      "en": "STAEDTLER Noris HB 2 Pencils - Box of 12",
      "ar": "أقلام رصاص ستيدلر نوريس HB 2 - 12 قلم"
    },
    "description": {
      "en": "Box of 12 STAEDTLER Noris pencils, HB 2 grade, made in Germany. High-quality wood, easy sharpening, ideal for writing and drawing.",
      "ar": "العلامة التجارية : ستيدلاراللون : أصفر/أسودلون الحبر : أسودالفئة العمرية (الوصف) : طفلالمادة : ممحاةالنوع النقطي : بالخط العريضميزة خاصة : خالي من الغبارعدد الوحدات : 12 Pieceاسم الطراز : نوريس اتش بي 2أبعاد السلعة الطول×العرض×الارتفاع : 10 x 10 x 190 ملي مترعلبة تحتوي على 12 قلم رصاص من نوع STAEDTLER Noris الألماني، ب"
    },
    "categoryId": "stationery",
    "brand": {
      "en": "STAEDTLER",
      "ar": "ستيدلر"
    },
    "priceHalalas": 1885,
    "imageUrl": "/products/qalam-10.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "staedtler",
      "noris",
      "hb",
      "pencils",
      "box",
      "of",
      "12",
      "أقلام",
      "رصاص",
      "ستيدلر",
      "نوريس",
      "HB",
      "قلم",
      "stationery"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "575323148",
    "variant": {
      "en": "Box of 12",
      "ar": "12 قلم"
    },
    "retailer": {
      "name": {
        "en": "SmartBuy Stationery",
        "ar": "سمارت باي للقرطاسية"
      },
      "domain": "smartbuy.sa"
    },
    "sourceUrl": "https://smartbuy.sa/en/staedtler-noris-hb-2-pencils-%E2%80%93-box-of-12/p575323148",
    "imageSourceUrl": "https://cdn.salla.sa/QpPrR/b4747736-b24c-4b84-a325-b97779fa8ba9-1000x1000-IT0j8fYb7HkmyjcyIugccEJc9s2qIMsggV1PfCic.png",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-03",
    "storeId": "nashat",
    "name": {
      "en": "Pair of Rubber Round Dumbbells 42.5 KG",
      "ar": "زوج من الدمبل المطاطي الدائري 42.5 كجم"
    },
    "description": {
      "en": "Strength 42.5kg rubber-coated round dumbbell pair, 85kg total, featuring a solid metal core and protective rubber coating for advanced strength training and muscle building.",
      "ar": "زوج دمبل دائري مطاطي من سترنس بوزن 42.5 كجم لكل قطعة، بإجمالي 85 كجم للزوج، يتميز بقلب معدني صلب وتغطية مطاطية واقية، لتدريبات القوة الاحترافية وبناء العضلات."
    },
    "categoryId": "sports",
    "brand": {
      "en": "Al-Dowly Sports",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 99100,
    "originalPriceHalalas": 104300,
    "imageUrl": "/products/nashat-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "pair",
      "of",
      "rubber",
      "round",
      "dumbbells",
      "42.5",
      "kg",
      "زوج",
      "من",
      "الدمبل",
      "المطاطي",
      "الدائري",
      "كجم",
      "al-dowly sports"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "RDRW2-A42.5",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/pair-rubber-round-dumbbells-42-5kg",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/8731dbbd-2e03-4ef4-8f9b-339be3de1673.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "nashat-05",
    "storeId": "nashat",
    "name": {
      "en": "YME-N1 Non-Slip Yoga & Workout Mat – Lightweight, Eco-Friendly Design",
      "ar": "YME-N1 حصيرة يوغا وتمارين مضادة للانزلاق – خفيفة ومريحة للتنقل اليومي"
    },
    "description": {
      "en": "YME-N1 Non-Slip Yoga & Workout Mat – Lightweight, Eco-Friendly Design offers comfort & grip for every workout. Eco-friendly, water-resistant & easy to carry for daily training.",
      "ar": "YME-N1 حصيرة يوغا وتمارين مضادة للانزلاق – خفيفة ومريحة للتنقل اليومي توفر الراحة والثبات أثناء التمارين، مصنوعة من مواد آمنة وسهلة التنظيف، مثالية للاستخدام المنزلي والاحترافي."
    },
    "categoryId": "sports",
    "brand": {
      "en": "Al-Dowly Sports",
      "ar": "الدولي للأجهزة الرياضية"
    },
    "priceHalalas": 6200,
    "imageUrl": "/products/nashat-05.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "yme",
      "n1",
      "non",
      "slip",
      "yoga",
      "workout",
      "mat",
      "lightweight",
      "eco",
      "friendly",
      "design",
      "YME",
      "N1",
      "حصيرة"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "YME-N1",
    "retailer": {
      "name": {
        "en": "Al-Dowly Sports",
        "ar": "الدولي للأجهزة الرياضية"
      },
      "domain": "aldowly.com"
    },
    "sourceUrl": "https://aldowly.com/en/products/non-slip-yoga-workout-mat-6mm-fitness-training",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/8218ba26-7471-4426-9114-c3178c36d07d/9b774449-14e9-4ecd-933b-219f36d3fbb3.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-03",
    "storeId": "diyafa",
    "name": {
      "en": "Hot Body Pour-Over Gooseneck Coffee Kettle",
      "ar": "إبريق قهوة بالتنقيط هوت بودي"
    },
    "description": {
      "en": "وعاء قهوة بالتنقيط هوت بودي",
      "ar": "وعاء قهوة بالتنقيط هوت بودي"
    },
    "categoryId": "hospitality",
    "brand": {
      "en": "Al-Rraqia Hospitality",
      "ar": "احتياجتي الراقية"
    },
    "priceHalalas": 3900,
    "imageUrl": "/products/diyafa-03.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "hot",
      "body",
      "pour",
      "over",
      "gooseneck",
      "coffee",
      "kettle",
      "إبريق",
      "قهوة",
      "بالتنقيط",
      "هوت",
      "بودي",
      "al-rraqia hospitality",
      "hospitality"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "Z.10105.17252898949513118",
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D8%A5%D8%A8%D8%B1%D9%8A%D9%82-%D9%82%D9%87%D9%88%D8%A9-%D8%A8%D8%A7%D9%84%D8%AA%D9%86%D9%82%D9%8A%D8%B7-%D9%87%D9%88%D8%AA-%D8%A8%D9%88%D8%AF%D9%8A",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/4558188c-866c-4624-ae4a-0b9f7eae4bfe.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  },
  {
    "id": "diyafa-09",
    "storeId": "diyafa",
    "name": {
      "en": "Huge Stainless Coffee & Spice Grinder 100g 650W",
      "ar": "مطحنة قهوة هيوج 100 جم 650 واط"
    },
    "description": {
      "en": "Huge Stainless Coffee & Spice Grinder 100g 650W sold directly by Al-Rraqia Hospitality (aihtiajati-alrraqia.zid.store).",
      "ar": "مطحنة قهوة هيوج 100 جم 650 واط متوفر لدى احتياجتي الراقية (aihtiajati-alrraqia.zid.store)."
    },
    "categoryId": "kitchen",
    "brand": {
      "en": "Huge",
      "ar": "هيوج"
    },
    "priceHalalas": 16675,
    "originalPriceHalalas": 19500,
    "imageUrl": "/products/diyafa-09.jpg",
    "stock": "IN_STOCK",
    "keywords": [
      "huge",
      "stainless",
      "coffee",
      "spice",
      "grinder",
      "100g",
      "650w",
      "مطحنة",
      "قهوة",
      "هيوج",
      "100",
      "جم",
      "650",
      "واط"
    ],
    "inventoryUpdatedAt": "2026-12-02T11:00:00+03:00",
    "sku": "6285706002914",
    "variant": {
      "en": "100 g / 650 W",
      "ar": "100 جم / 650 واط"
    },
    "retailer": {
      "name": {
        "en": "Al-Rraqia Hospitality",
        "ar": "احتياجتي الراقية"
      },
      "domain": "aihtiajati-alrraqia.zid.store"
    },
    "sourceUrl": "https://aihtiajati-alrraqia.zid.store/products/%D9%85%D8%B7%D8%AD%D9%86%D8%A9-%D9%82%D9%87%D9%88%D8%A9-%D9%87%D9%8A%D9%88%D8%AC-100%D8%AC%D8%B1%D8%A7%D9%85-650-%D9%88%D8%A7%D8%AA",
    "imageSourceUrl": "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/159fb1fe-d614-4556-bb8b-05c8b3ee133e/bf8f2e57-bdaf-4fac-85e4-0504e1ac95ad.jpg",
    "priceStatus": "VERIFIED",
    "priceVerifiedAt": "2026-12-02T11:00:00+03:00"
  }
];
