import { VERIFIED_PRODUCTS, VERIFIED_STORES } from "@/lib/catalog-data";
import { CATEGORY_IMAGE } from "@/lib/photos";
import type { CategoryId, PriceVerificationStatus, Product, Store } from "@/lib/types";

export interface MarketplaceProduct {
  id: string;
  name_en: string;
  name_ar: string;
  category: CategoryId;
  subCategory: string;
  tier: "Everyday" | "Plus";
  price: number;
  originalPrice?: number;
  currency: "SAR";
  unit: string;
  inStock: boolean;
  image: string | null;
  rating: number;
  deliveryTime: string;
  storeId: string;
  retailerNameEn: string;
  retailerNameAr: string;
  retailerDomain: string;
  sourceUrl?: string;
  priceStatus: PriceVerificationStatus;
  sku?: string;
}

export interface MarketplaceCategory {
  id: CategoryId;
  name_en: string;
  name_ar: string;
  icon: string;
  accentColor: string;
  bgTint: string;
  borderTint: string;
  bannerImage: string;
  itemCount: number;
}

const CATEGORY_META: Record<
  CategoryId,
  { name_en: string; name_ar: string; icon: string; accentColor: string; bgTint: string; borderTint: string }
> = {
  coffee: { name_en: "Coffee & Roasters", name_ar: "القهوة والمحامص", icon: "☕", accentColor: "amber", bgTint: "#FEF3C7", borderTint: "#FCD34D" },
  sweets: { name_en: "Dates & Chocolates", name_ar: "التمور والشوكولاتة", icon: "🍫", accentColor: "rose", bgTint: "#FFE4E6", borderTint: "#FDA4AF" },
  gifts: { name_en: "Gifts & Hampers", name_ar: "الهدايا والتنسيق", icon: "🎁", accentColor: "pink", bgTint: "#FCE7F3", borderTint: "#F9A8D4" },
  groceries: { name_en: "Honey, Olive Oil & Pantry", name_ar: "العسل وزيت الزيتون والمؤونة", icon: "🍯", accentColor: "emerald", bgTint: "#ECFDF5", borderTint: "#A7F3D0" },
  "mobile-accessories": { name_en: "Chargers & Power", name_ar: "الشواحن والبطاريات", icon: "🔌", accentColor: "sky", bgTint: "#E0F2FE", borderTint: "#7DD3FC" },
  audio: { name_en: "Audio & Headphones", name_ar: "الصوتيات والسماعات", icon: "🎧", accentColor: "indigo", bgTint: "#E0E7FF", borderTint: "#A5B4FC" },
  tech: { name_en: "Tech & Displays", name_ar: "التقنية والشاشات", icon: "🖥️", accentColor: "slate", bgTint: "#F1F5F9", borderTint: "#CBD5E1" },
  gaming: { name_en: "Gaming Gear", name_ar: "ملحقات القيمنق", icon: "🎮", accentColor: "violet", bgTint: "#EDE9FE", borderTint: "#C4B5FD" },
  watches: { name_en: "Smart Watches", name_ar: "الساعات الذكية", icon: "⌚", accentColor: "cyan", bgTint: "#ECFEFF", borderTint: "#A5F3FC" },
  pharmacy: { name_en: "Pharmacy Essentials", name_ar: "الصيدلية", icon: "💊", accentColor: "teal", bgTint: "#F0FDFA", borderTint: "#99F6E4" },
  supplements: { name_en: "Vitamins & Supplements", name_ar: "الفيتامينات والمكملات", icon: "🧴", accentColor: "lime", bgTint: "#F7FEE7", borderTint: "#BEF264" },
  beauty: { name_en: "Skincare & Beauty", name_ar: "العناية والجمال", icon: "✨", accentColor: "fuchsia", bgTint: "#FDF4FF", borderTint: "#F0ABFC" },
  baby: { name_en: "Baby Care", name_ar: "العناية بالطفل", icon: "🍼", accentColor: "blue", bgTint: "#EFF6FF", borderTint: "#BFDBFE" },
  home: { name_en: "Home Clocks & Decor", name_ar: "المنزل والديكور", icon: "🏠", accentColor: "stone", bgTint: "#F5F5F4", borderTint: "#D6D3D1" },
  kitchen: { name_en: "Kitchen & Dining", name_ar: "المطبخ والمائدة", icon: "🍳", accentColor: "orange", bgTint: "#FFF7ED", borderTint: "#FED7AA" },
  hospitality: { name_en: "Hospitality & Majlis", name_ar: "الضيافة والمجلس", icon: "🫖", accentColor: "amber", bgTint: "#FFFBEB", borderTint: "#FDE68A" },
  perfume: { name_en: "Oud & Perfumes", name_ar: "العود والعطور", icon: "🪔", accentColor: "yellow", bgTint: "#FEFCE8", borderTint: "#FEF08A" },
  stationery: { name_en: "Office Stationery", name_ar: "القرطاسية المكتبية", icon: "✏️", accentColor: "sky", bgTint: "#F0F9FF", borderTint: "#BAE6FD" },
  school: { name_en: "School Supplies", name_ar: "الأدوات المدرسية", icon: "🎒", accentColor: "blue", bgTint: "#EFF6FF", borderTint: "#93C5FD" },
  pets: { name_en: "Pet Food & Care", name_ar: "مستلزمات الحيوانات الأليفة", icon: "🐾", accentColor: "emerald", bgTint: "#ECFDF5", borderTint: "#6EE7B7" },
  sports: { name_en: "Sports & Fitness", name_ar: "الرياضة واللياقة", icon: "🏋️", accentColor: "red", bgTint: "#FEF2F2", borderTint: "#FECACA" },
  car: { name_en: "Car Accessories", name_ar: "مستلزمات السيارة", icon: "🚗", accentColor: "slate", bgTint: "#F8FAFC", borderTint: "#CBD5E1" },
  bakery: { name_en: "Bakery", name_ar: "المخبوزات", icon: "🥐", accentColor: "amber", bgTint: "#FFFBEB", borderTint: "#FDE68A" },
  beverages: { name_en: "Beverages", name_ar: "المشروبات", icon: "🧃", accentColor: "teal", bgTint: "#F0FDFA", borderTint: "#99F6E4" },
  snacks: { name_en: "Snacks", name_ar: "سناكس", icon: "🥨", accentColor: "orange", bgTint: "#FFF7ED", borderTint: "#FED7AA" },
  cleaning: { name_en: "Cleaning", name_ar: "التنظيف", icon: "🧼", accentColor: "cyan", bgTint: "#ECFEFF", borderTint: "#A5F3FC" },
  travel: { name_en: "Travel", name_ar: "السفر", icon: "🧳", accentColor: "blue", bgTint: "#EFF6FF", borderTint: "#BFDBFE" },
  fashion: { name_en: "Fashion", name_ar: "الأزياء", icon: "👕", accentColor: "pink", bgTint: "#FDF2F8", borderTint: "#FBCFE8" },
  books: { name_en: "Books", name_ar: "الكتب", icon: "📚", accentColor: "amber", bgTint: "#FFFBEB", borderTint: "#FDE68A" },
  tools: { name_en: "Tools", name_ar: "العدد والأدوات", icon: "🛠️", accentColor: "slate", bgTint: "#F1F5F9", borderTint: "#CBD5E1" },
  wellness: { name_en: "Wellness", name_ar: "العافية", icon: "🧘", accentColor: "teal", bgTint: "#F0FDFA", borderTint: "#99F6E4" },
  office: { name_en: "Office", name_ar: "المكتب", icon: "🗂️", accentColor: "slate", bgTint: "#F1F5F9", borderTint: "#CBD5E1" },
  outdoors: { name_en: "Outdoors", name_ar: "الرحلات", icon: "⛺", accentColor: "emerald", bgTint: "#ECFDF5", borderTint: "#A7F3D0" },
  party: { name_en: "Party", name_ar: "الحفلات", icon: "🎈", accentColor: "rose", bgTint: "#FFE4E6", borderTint: "#FDA4AF" },
  gardening: { name_en: "Gardening", name_ar: "الحديقة", icon: "🪴", accentColor: "green", bgTint: "#F0FDF4", borderTint: "#BBF7D0" },
  "smart-home": { name_en: "Smart Home", name_ar: "المنزل الذكي", icon: "📡", accentColor: "indigo", bgTint: "#EEF2FF", borderTint: "#C7D2FE" },
  art: { name_en: "Art & Crafts", name_ar: "الفن والأشغال", icon: "🎨", accentColor: "purple", bgTint: "#FAF5FF", borderTint: "#E9D5FF" },
  boardgames: { name_en: "Board Games", name_ar: "الألعاب اللوحية", icon: "🎲", accentColor: "indigo", bgTint: "#EEF2FF", borderTint: "#C7D2FE" },
  eyewear: { name_en: "Eyewear", name_ar: "النظارات", icon: "🕶️", accentColor: "slate", bgTint: "#F1F5F9", borderTint: "#CBD5E1" },
  footwear: { name_en: "Footwear", name_ar: "الأحذية", icon: "👟", accentColor: "stone", bgTint: "#F5F5F4", borderTint: "#D6D3D1" },
};

export function toMarketplaceProduct(product: Product, stores: Store[]): MarketplaceProduct {
  const store = stores.find((s) => s.id === product.storeId);
  const priceSar = Number((product.priceHalalas / 100).toFixed(2));
  const origSar =
    product.originalPriceHalalas && product.originalPriceHalalas > product.priceHalalas
      ? Number((product.originalPriceHalalas / 100).toFixed(2))
      : undefined;

  return {
    id: product.id,
    name_en: product.name.en,
    name_ar: product.name.ar,
    category: product.categoryId,
    subCategory: product.brand.en,
    tier: product.priceHalalas >= 15000 ? "Plus" : "Everyday",
    price: priceSar,
    ...(origSar ? { originalPrice: origSar } : {}),
    currency: "SAR",
    unit: product.variant?.en || "Official Pack",
    inStock: product.stock !== "OUT_OF_STOCK",
    image: product.imageUrl || `/products/${product.id}.jpg`,
    rating: store?.rating ?? 4.8,
    deliveryTime: store ? `${store.deliveryMinMinutes}–${store.deliveryMaxMinutes} min` : "25 min",
    storeId: product.storeId,
    retailerNameEn: product.retailer?.name.en || store?.name.en || "Verified Saudi Retailer",
    retailerNameAr: product.retailer?.name.ar || store?.name.ar || "متجر سعودي موثق",
    retailerDomain: product.retailer?.domain || store?.retailerDomain || "",
    sourceUrl: product.sourceUrl,
    priceStatus: product.priceStatus ?? (product.sourceUrl ? "VERIFIED" : "UNVERIFIED"),
    sku: product.sku,
  };
}

export function buildMarketplaceCategories(products: Product[]): MarketplaceCategory[] {
  const counts = new Map<CategoryId, number>();
  for (const p of products) {
    counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
  }
  const cats: MarketplaceCategory[] = [];
  for (const [id, count] of counts.entries()) {
    const meta = CATEGORY_META[id];
    if (!meta || count <= 0) continue;
    cats.push({
      id,
      name_en: meta.name_en,
      name_ar: meta.name_ar,
      icon: meta.icon,
      accentColor: meta.accentColor,
      bgTint: meta.bgTint,
      borderTint: meta.borderTint,
      bannerImage: CATEGORY_IMAGE[id] || `/categories/${id}.jpg`,
      itemCount: count,
    });
  }
  return cats.sort((a, b) => b.itemCount - a.itemCount);
}

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = buildMarketplaceCategories(VERIFIED_PRODUCTS);

export const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = VERIFIED_PRODUCTS.map((p) =>
  toMarketplaceProduct(p, VERIFIED_STORES),
);
