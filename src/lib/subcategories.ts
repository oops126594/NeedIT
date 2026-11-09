import type { CategoryId, Product } from "@/lib/types";

export type SubcategoryFilter = {
  id: string;
  name: { en: string; ar: string };
  icon: string;
  match: (p: Product) => boolean;
};

export const SUBCATEGORIES: Partial<Record<CategoryId, SubcategoryFilter[]>> = {
  coffee: [
    {
      id: "beans",
      name: { en: "Specialty Beans", ar: "حبوب بن مختصة" },
      icon: "🫘",
      match: (p) => /ethiopian|colombian|beans|بن|يرقاتشيف|قيشا/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "drippers",
      name: { en: "Drippers & Kettles", ar: "أقماع وغلايات ترشيح" },
      icon: "☕",
      match: (p) => /v60|kettle|dripper|ترشيح|قمع|غلاية/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "grinders",
      name: { en: "Grinders & Scales", ar: "مطاحن وموازين" },
      icon: "⚙️",
      match: (p) => /grinder|scale|طاحونة|مطحنة|ميزان/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "accessories",
      name: { en: "Filters & Tamper", ar: "فلاتر ومكابس" },
      icon: "✨",
      match: (p) => /filter|tamper|frother|canister|syrup|فلتر|مكبس|خفاقة|وعاء/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  bakery: [
    {
      id: "croissants",
      name: { en: "Croissants & Rolls", ar: "كرواسون ولفائف" },
      icon: "🥐",
      match: (p) => /croissant|cinnamon|كرواسون|قرفة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "bread",
      name: { en: "Baguette & Breads", ar: "خبز وباغيت" },
      icon: "🥖",
      match: (p) => /baguette|bread|خبز|باغيت/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "sweets",
      name: { en: "Muffins & Donuts", ar: "مافن ودونات وفطائر" },
      icon: "🍩",
      match: (p) => /muffin|donut|pie|مافن|دونات|فطيرة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  tech: [
    {
      id: "power",
      name: { en: "Power & Cables", ar: "شواحن وبطاريات" },
      icon: "🔋",
      match: (p) => /charger|cable|power|usb|شاحن|بطارية|كيبل/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "peripherals",
      name: { en: "Peripherals & Hubs", ar: "ملحقات وموزعات" },
      icon: "⌨️",
      match: (p) => /keyboard|mouse|webcam|hub|stand|فأرة|كيبورد|كاميرا|موزع|حامل/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "audio",
      name: { en: "Audio & Media", ar: "صوتيات وسماعات" },
      icon: "🎧",
      match: (p) => /speaker|headphone|earphone|مكبر|سماعة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  "mobile-accessories": [
    {
      id: "magsafe",
      name: { en: "MagSafe & Mounts", ar: "ماج سيف وقواعد" },
      icon: "🧲",
      match: (p) => /magsafe|mount|holder|stand|ring|ماج سيف|حامل|حلقة|قاعدة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "cables",
      name: { en: "Braided Cables & OTG", ar: "كابلات ومحولات" },
      icon: "🔌",
      match: (p) => /braided|usb-c|otg|cable|كيبل|محول|سلك/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "protection",
      name: { en: "Lens & Protection", ar: "حماية وعدسات" },
      icon: "🛡️",
      match: (p) => /protector|cleaning|case|حماية|عدسة|تنظيف|جراب/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  perfume: [
    {
      id: "oud",
      name: { en: "Royal Oud & Musk", ar: "أدهان عود ومسك" },
      icon: "🪵",
      match: (p) => /oud|musk|amber|wood|عود|مسك|عنبر/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "bakhoor",
      name: { en: "Bakhoor & Mabkhara", ar: "بخور ومباخر" },
      icon: "🪔",
      match: (p) => /bakhoor|burner|charcoal|tongs|بخور|مبخرة|فحم|ملقط/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "sprays",
      name: { en: "Sprays & Hair Mists", ar: "عطور ومعطرات" },
      icon: "✨",
      match: (p) => /spray|mist|fragrance|perfume|عطر|معطر|شعر/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  gaming: [
    {
      id: "hardware",
      name: { en: "Keyboards & Mice", ar: "كيبورد وماوس" },
      icon: "⌨️",
      match: (p) => /keyboard|mouse|controller|فأرة|كيبورد|تحكم/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "audio",
      name: { en: "Audio & Headsets", ar: "سماعات ألعاب" },
      icon: "🎧",
      match: (p) => /headset|headphone|stand|سماعة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "accessories",
      name: { en: "Mats & Lightbars", ar: "بسط وإضاءات" },
      icon: "💡",
      match: (p) => /mat|mousepad|lightbar|bungee|keycaps|wrist|بساط|إضاءة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  groceries: [
    {
      id: "fresh",
      name: { en: "Fresh Produce", ar: "خضار وفواكه طازجة" },
      icon: "🍎",
      match: (p) => /apple|tomato|banana|تفاح|طماطم|موز/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "pantry",
      name: { en: "Pantry & Cooking", ar: "مواد تموينية وزيوت" },
      icon: "🌾",
      match: (p) => /rice|pasta|oil|sugar|flour|أرز|مكرونة|زيت|سكر|دقيق/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "dairy",
      name: { en: "Dairy & Poultry", ar: "ألبان ودواجن وماء" },
      icon: "🥛",
      match: (p) => /milk|egg|chicken|water|حليب|بيض|دجاج|مياه/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  pharmacy: [
    {
      id: "first-aid",
      name: { en: "First Aid & Bandages", ar: "إسعافات وضمادات" },
      icon: "🩹",
      match: (p) => /first-aid|bandage|gauze|tape|إسعافات|شاش|لاصق/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "daily-care",
      name: { en: "Health & Prevention", ar: "وقاية وعناية" },
      icon: "🌡️",
      match: (p) => /thermometer|mask|sanitizer|saline|oral|pill|حرارة|كمامات|معقم|أنف|حبوب/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "relief",
      name: { en: "Hot & Cold Packs", ar: "كمادات وتسكين" },
      icon: "❄️",
      match: (p) => /cold|hot|pack|cotton|كمادة|قطن/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  sports: [
    {
      id: "weights",
      name: { en: "Weights & Recovery", ar: "أثقال واستشفاء" },
      icon: "🏋️",
      match: (p) => /dumbbell|roller|mat|band|glove|دمبل|أسطوانة|بساط|مقاومة|قفاز/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "gear",
      name: { en: "Balls & Bottles", ar: "كرات وقارورات" },
      icon: "⚽",
      match: (p) => /football|tennis|rope|bottle|shaker|cap|sock|towel|كرة|تنس|حبل|قارورة|قبعة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  kitchen: [
    {
      id: "prep",
      name: { en: "Knives & Prep", ar: "سكاكين وتحضير" },
      icon: "🔪",
      match: (p) => /knife|board|peeler|colander|spatula|opener|سكين|تقطيع|مقشرة|مصفاة|ملعقة|فتاحة/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "cook-store",
      name: { en: "Storage & Baking", ar: "أوعية حفظ ومخبوزات" },
      icon: "🥣",
      match: (p) => /box|mug|bowl|glove|foil|tong|علب|أكواب|وعاء|قفاز|قصدير|ملقط/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
  watches: [
    {
      id: "watches",
      name: { en: "Luxury Watches", ar: "ساعات فاخرة وذكية" },
      icon: "⌚",
      match: (p) => /chronograph|diver|leather|smartband|ساعة|كرونوغراف|غوص/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "straps",
      name: { en: "Straps & Bands", ar: "أحزمة وأساور" },
      icon: "🪢",
      match: (p) => /strap|band|حزام|سوار/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
    {
      id: "care",
      name: { en: "Winders & Display", ar: "أجهزة تدوير وحفظ" },
      icon: "📦",
      match: (p) => /winder|box|roll|tool|cloth|protector|تدوير|صندوق|حافظة|تلميع/i.test(p.name.en + p.name.ar + p.keywords.join(" ")),
    },
  ],
};
