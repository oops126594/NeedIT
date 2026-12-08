import type { CategoryId } from "@/lib/types";

/**
 * Visually verified, authentic product photography mapped 1:1 from the
 * official retailer listings stored in src/lib/catalog-data.ts.
 */
export const VERIFIED_PRODUCT_IMAGES: Record<string, string> = {
  "bun-v60": "/products/bun-v60.jpg",
  "bun-02": "/products/bun-02.jpg",
  "bun-03": "/products/bun-03.jpg",
  "bun-04": "/products/bun-04.jpg",
  "bun-05": "/products/bun-05.jpg",
  "bun-06": "/products/bun-06.jpg",
  "bun-07": "/products/bun-07.jpg",
  "bun-08": "/products/bun-08.jpg",
  "bun-09": "/products/bun-09.jpg",
  "bun-10": "/products/bun-10.jpg",
  "tamr-sukari": "/products/tamr-sukari.jpg",
  "tamr-02": "/products/tamr-02.jpg",
  "tamr-03": "/products/tamr-03.jpg",
  "tamr-04": "/products/tamr-04.jpg",
  "tamr-05": "/products/tamr-05.jpg",
  "tamr-06": "/products/tamr-06.jpg",
  "tamr-07": "/products/tamr-07.jpg",
  "tamr-08": "/products/tamr-08.jpg",
  "tamr-09": "/products/tamr-09.jpg",
  "tamr-10": "/products/tamr-10.jpg",
  "nakheel-01": "/products/nakheel-01.jpg",
  "nakheel-02": "/products/nakheel-02.jpg",
  "nakheel-03": "/products/nakheel-03.jpg",
  "nakheel-04": "/products/nakheel-04.jpg",
  "nakheel-05": "/products/nakheel-05.jpg",
  "nakheel-06": "/products/nakheel-06.jpg",
  "nakheel-07": "/products/nakheel-07.jpg",
  "nakheel-08": "/products/nakheel-08.jpg",
  "nakheel-09": "/products/nakheel-09.jpg",
  "salla-01": "/products/salla-01.jpg",
  "salla-02": "/products/salla-02.jpg",
  "salla-03": "/products/salla-03.jpg",
  "salla-04": "/products/salla-04.jpg",
  "salla-05": "/products/salla-05.jpg",
  "salla-06": "/products/salla-06.jpg",
  "salla-07": "/products/salla-07.jpg",
  "salla-08": "/products/salla-08.jpg",
  "salla-09": "/products/salla-09.jpg",
  "watar-01": "/products/watar-01.jpg",
  "watar-02": "/products/watar-02.jpg",
  "watar-03": "/products/watar-03.jpg",
  "watar-04": "/products/watar-04.jpg",
  "watar-05": "/products/watar-05.jpg",
  "watar-06": "/products/watar-06.jpg",
  "watar-07": "/products/watar-07.jpg",
  "watar-08": "/products/watar-08.jpg",
  "watar-09": "/products/watar-09.jpg",
  "watar-10": "/products/watar-10.jpg",
  "noor-01": "/products/noor-01.jpg",
  "noor-02": "/products/noor-02.jpg",
  "noor-03": "/products/noor-03.jpg",
  "noor-04": "/products/noor-04.jpg",
  "noor-05": "/products/noor-05.jpg",
  "noor-06": "/products/noor-06.jpg",
  "noor-07": "/products/noor-07.jpg",
  "noor-08": "/products/noor-08.jpg",
  "noor-09": "/products/noor-09.jpg",
  "pixel-01": "/products/pixel-01.jpg",
  "pixel-02": "/products/pixel-02.jpg",
  "pixel-03": "/products/pixel-03.jpg",
  "pixel-04": "/products/pixel-04.jpg",
  "pixel-05": "/products/pixel-05.jpg",
  "pixel-06": "/products/pixel-06.jpg",
  "pixel-07": "/products/pixel-07.jpg",
  "pixel-08": "/products/pixel-08.jpg",
  "pixel-09": "/products/pixel-09.jpg",
  "shifa-01": "/products/shifa-01.jpg",
  "shifa-02": "/products/shifa-02.jpg",
  "shifa-03": "/products/shifa-03.jpg",
  "shifa-04": "/products/shifa-04.jpg",
  "shifa-05": "/products/shifa-05.jpg",
  "shifa-06": "/products/shifa-06.jpg",
  "shifa-07": "/products/shifa-07.jpg",
  "shifa-08": "/products/shifa-08.jpg",
  "shifa-09": "/products/shifa-09.jpg",
  "shifa-10": "/products/shifa-10.jpg",
  "bayt-01": "/products/bayt-01.jpg",
  "bayt-02": "/products/bayt-02.jpg",
  "bayt-03": "/products/bayt-03.jpg",
  "bayt-04": "/products/bayt-04.jpg",
  "bayt-05": "/products/bayt-05.jpg",
  "bayt-06": "/products/bayt-06.jpg",
  "bayt-07": "/products/bayt-07.jpg",
  "bayt-08": "/products/bayt-08.jpg",
  "bayt-09": "/products/bayt-09.jpg",
  "bayt-10": "/products/bayt-10.jpg",
  "diyafa-01": "/products/diyafa-01.jpg",
  "diyafa-02": "/products/diyafa-02.jpg",
  "diyafa-04": "/products/diyafa-04.jpg",
  "diyafa-05": "/products/diyafa-05.jpg",
  "diyafa-06": "/products/diyafa-06.jpg",
  "diyafa-07": "/products/diyafa-07.jpg",
  "diyafa-08": "/products/diyafa-08.jpg",
  "taib-01": "/products/taib-01.jpg",
  "taib-02": "/products/taib-02.jpg",
  "taib-03": "/products/taib-03.jpg",
  "taib-04": "/products/taib-04.jpg",
  "taib-05": "/products/taib-05.jpg",
  "taib-06": "/products/taib-06.jpg",
  "taib-07": "/products/taib-07.jpg",
  "taib-08": "/products/taib-08.jpg",
  "taib-09": "/products/taib-09.jpg",
  "rafiq-01": "/products/rafiq-01.jpg",
  "rafiq-02": "/products/rafiq-02.jpg",
  "rafiq-03": "/products/rafiq-03.jpg",
  "rafiq-04": "/products/rafiq-04.jpg",
  "rafiq-05": "/products/rafiq-05.jpg",
  "rafiq-06": "/products/rafiq-06.jpg",
  "rafiq-07": "/products/rafiq-07.jpg",
  "rafiq-08": "/products/rafiq-08.jpg",
  "rafiq-09": "/products/rafiq-09.jpg",
  "nashat-01": "/products/nashat-01.jpg",
  "nashat-02": "/products/nashat-02.jpg",
  "nashat-04": "/products/nashat-04.jpg",
  "nashat-06": "/products/nashat-06.jpg",
  "nashat-07": "/products/nashat-07.jpg",
  "nashat-08": "/products/nashat-08.jpg",
  "nashat-09": "/products/nashat-09.jpg",
  "lamsa-01": "/products/lamsa-01.jpg",
  "lamsa-02": "/products/lamsa-02.jpg",
  "lamsa-03": "/products/lamsa-03.jpg",
  "lamsa-04": "/products/lamsa-04.jpg",
  "lamsa-05": "/products/lamsa-05.jpg",
  "lamsa-06": "/products/lamsa-06.jpg",
  "lamsa-07": "/products/lamsa-07.jpg",
  "lamsa-08": "/products/lamsa-08.jpg",
  "lamsa-09": "/products/lamsa-09.jpg",
  "lamsa-10": "/products/lamsa-10.jpg",
  "farah-01": "/products/farah-01.jpg",
  "farah-02": "/products/farah-02.jpg",
  "farah-03": "/products/farah-03.jpg",
  "farah-04": "/products/farah-04.jpg",
  "farah-05": "/products/farah-05.jpg",
  "farah-06": "/products/farah-06.jpg",
  "farah-07": "/products/farah-07.jpg",
  "farah-08": "/products/farah-08.jpg",
  "farah-09": "/products/farah-09.jpg",
  "farah-10": "/products/farah-10.jpg",
  "qalam-01": "/products/qalam-01.jpg",
  "qalam-02": "/products/qalam-02.jpg",
  "qalam-03": "/products/qalam-03.jpg",
  "qalam-04": "/products/qalam-04.jpg",
  "qalam-05": "/products/qalam-05.jpg",
  "qalam-06": "/products/qalam-06.jpg",
  "qalam-07": "/products/qalam-07.jpg",
  "qalam-08": "/products/qalam-08.jpg",
  "qalam-09": "/products/qalam-09.jpg",
  "qalam-10": "/products/qalam-10.jpg",
  "nashat-03": "/products/nashat-03.jpg",
  "nashat-05": "/products/nashat-05.jpg",
  "diyafa-03": "/products/diyafa-03.jpg",
  "diyafa-09": "/products/diyafa-09.jpg"
};

export const CATEGORY_IMAGE: Partial<Record<CategoryId, string>> = {
  "audio": "/categories/audio.jpg",
  "baby": "/categories/baby.jpg",
  "beauty": "/categories/beauty.jpg",
  "car": "/categories/car.jpg",
  "coffee": "/categories/coffee.jpg",
  "gaming": "/categories/gaming.jpg",
  "gifts": "/categories/gifts.jpg",
  "groceries": "/categories/groceries.jpg",
  "home": "/categories/home.jpg",
  "hospitality": "/categories/hospitality.jpg",
  "kitchen": "/categories/kitchen.jpg",
  "mobile-accessories": "/categories/mobile-accessories.jpg",
  "perfume": "/categories/perfume.jpg",
  "pets": "/categories/pets.jpg",
  "pharmacy": "/categories/pharmacy.jpg",
  "school": "/categories/school.jpg",
  "sports": "/categories/sports.jpg",
  "stationery": "/categories/stationery.jpg",
  "supplements": "/categories/supplements.jpg",
  "sweets": "/categories/sweets.jpg",
  "tech": "/categories/tech.jpg",
  "watches": "/categories/watches.jpg"
};

const RETAILER_CREDITS: Record<string, { en: string; ar: string }> = {
  "bun-v60": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-02": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-03": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-04": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-05": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-06": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-07": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-08": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-09": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "bun-10": {
    "en": "Camel Step Roasters",
    "ar": "محمصة خطوة جمل"
  },
  "tamr-sukari": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-02": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-03": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-04": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-05": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-06": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-07": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-08": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-09": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "tamr-10": {
    "en": "Al-Emtyaz Dates",
    "ar": "تمور الامتياز"
  },
  "nakheel-01": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-02": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-03": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-04": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-05": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-06": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-07": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-08": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "nakheel-09": {
    "en": "Mazare Farms",
    "ar": "مزارع"
  },
  "salla-01": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-02": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-03": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-04": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-05": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-06": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-07": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-08": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "salla-09": {
    "en": "Oil & Honey",
    "ar": "زيت وعسل"
  },
  "watar-01": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-02": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-03": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-04": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-05": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-06": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-07": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-08": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-09": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "watar-10": {
    "en": "Lines Store",
    "ar": "متجر لاينز"
  },
  "noor-01": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-02": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-03": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-04": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-05": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-06": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-07": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-08": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "noor-09": {
    "en": "Mirsal Telecom",
    "ar": "مرسال للاتصالات"
  },
  "pixel-01": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-02": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-03": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-04": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-05": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-06": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-07": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-08": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "pixel-09": {
    "en": "InfiniArc Saudi Arabia",
    "ar": "إنفيني آرك السعودية"
  },
  "shifa-01": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-02": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-03": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-04": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-05": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-06": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-07": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-08": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-09": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "shifa-10": {
    "en": "Care Zone Pharmacy",
    "ar": "صيدلية منطقة العناية"
  },
  "bayt-01": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-02": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-03": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-04": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-05": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-06": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-07": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-08": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-09": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "bayt-10": {
    "en": "IKEA Saudi Arabia",
    "ar": "ايكيا السعودية"
  },
  "diyafa-01": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-02": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-04": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-05": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-06": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-07": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-08": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "taib-01": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-02": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-03": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-04": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-05": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-06": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-07": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-08": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "taib-09": {
    "en": "Assrw Al-Oud",
    "ar": "عصر العود"
  },
  "rafiq-01": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-02": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-03": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-04": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-05": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-06": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-07": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-08": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "rafiq-09": {
    "en": "Aleef Pet Store",
    "ar": "أليف لمستلزمات الحيوانات"
  },
  "nashat-01": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-02": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-04": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-06": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-07": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-08": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-09": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "lamsa-01": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-02": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-03": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-04": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-05": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-06": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-07": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-08": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-09": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "lamsa-10": {
    "en": "Awatlt Jamalik",
    "ar": "آوت لت جمالِك"
  },
  "farah-01": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-02": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-03": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-04": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-05": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-06": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-07": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-08": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-09": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "farah-10": {
    "en": "Leonidas Saudi Arabia",
    "ar": "ليونيداس السعودية"
  },
  "qalam-01": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-02": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-03": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-04": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-05": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-06": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-07": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-08": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-09": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "qalam-10": {
    "en": "SmartBuy Stationery",
    "ar": "سمارت باي للقرطاسية"
  },
  "nashat-03": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "nashat-05": {
    "en": "Al-Dowly Sports",
    "ar": "الدولي للأجهزة الرياضية"
  },
  "diyafa-03": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  },
  "diyafa-09": {
    "en": "Al-Rraqia Hospitality",
    "ar": "احتياجتي الراقية"
  }
};

const VERIFIED_IMAGE_SET = new Set(Object.values(VERIFIED_PRODUCT_IMAGES));

export function productImage(
  id: string,
  _categoryId?: CategoryId,
  customImageUrl?: string | null,
): string | null {
  const custom = customImageUrl?.trim();
  if (custom) {
    if (custom.startsWith("/products/") && !VERIFIED_IMAGE_SET.has(custom)) {
      return VERIFIED_PRODUCT_IMAGES[id] ?? null;
    }
    return custom;
  }
  return VERIFIED_PRODUCT_IMAGES[id] ?? null;
}

export function categoryImage(id: CategoryId): string | null {
  return CATEGORY_IMAGE[id] ?? null;
}

export function hasVerifiedProductImage(id: string, customImageUrl?: string | null): boolean {
  const custom = customImageUrl?.trim();
  if (custom) {
    if (custom.startsWith("/products/")) return VERIFIED_IMAGE_SET.has(custom) || Boolean(VERIFIED_PRODUCT_IMAGES[id]);
    return true;
  }
  return Boolean(VERIFIED_PRODUCT_IMAGES[id]);
}

export function photoCredit(id: string, locale: "ar" | "en"): string | null {
  const credit = RETAILER_CREDITS[id];
  if (!credit) return null;
  return locale === "ar"
    ? `صورة المنتج الأصلية من ${credit.ar}`
    : `Official retailer listing photo — ${credit.en}`;
}
