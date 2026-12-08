import type { CategoryId, LocalizedText, Product, StockStatus, Store } from "@/lib/types";
import { VERIFIED_PRODUCTS, VERIFIED_STORES } from "@/lib/catalog-data";

export const STOCKED_CATEGORY_IDS = [
  "groceries",
  "coffee",
  "sweets",
  "gifts",
  "perfume",
  "beauty",
  "pharmacy",
  "supplements",
  "baby",
  "home",
  "kitchen",
  "hospitality",
  "tech",
  "audio",
  "gaming",
  "mobile-accessories",
  "watches",
  "stationery",
  "school",
  "pets",
  "sports",
  "car",
] as const satisfies readonly CategoryId[];

export const CATEGORY_IDS = [
  "gaming",
  "coffee",
  "tech",
  "wellness",
  "smart-home",
  "outdoors",
  "art",
  "perfume",
  "watches",
  "audio",
  "sweets",
  "supplements",
  "boardgames",
  "eyewear",
  "footwear",
  "hospitality",
  "mobile-accessories",
  "groceries",
  "snacks",
  "beverages",
  "bakery",
  "pharmacy",
  "beauty",
  "school",
  "home",
  "car",
  "gifts",
  "party",
  "pets",
  "stationery",
  "cleaning",
  "baby",
  "sports",
  "kitchen",
  "travel",
  "fashion",
  "books",
  "gardening",
  "tools",
  "office",
] as const satisfies readonly CategoryId[];

export function isCategoryId(value: string): value is CategoryId {
  return (CATEGORY_IDS as readonly string[]).includes(value);
}

export const STORES: Store[] = VERIFIED_STORES;

export const PRODUCTS: Product[] = VERIFIED_PRODUCTS;

export const POPULAR_NEEDS: { id: string; query: LocalizedText }[] = [
  { id: "need-charger", query: { en: "20W USB-C charger", ar: "شاحن 20 واط" } },
  { id: "need-coffee", query: { en: "V60 filter", ar: "فلتر هاريو" } },
  { id: "need-dates", query: { en: "Sukari dates", ar: "تمر سكري" } },
  { id: "need-chocolate", query: { en: "Leonidas chocolate", ar: "شوكولاتة ليونيداس" } },
  { id: "need-skincare", query: { en: "Bepanthen cream", ar: "بيبانثين كريم" } },
  { id: "need-keyboard", query: { en: "Razer BlackWidow", ar: "كيبورد ريزر" } },
  { id: "need-stationery", query: { en: "Faber-Castell highlighter", ar: "فايبر كاستل" } },
  { id: "need-pets", query: { en: "Kit Cat", ar: "كت كات" } },
];

const STORE_MAP = new Map(STORES.map((store) => [store.id, store]));
const PRODUCT_MAP = new Map(PRODUCTS.map((product) => [product.id, product]));

export function getStore(id: string): Store | undefined {
  return STORE_MAP.get(id);
}

export function getProduct(id: string): Product | undefined {
  return PRODUCT_MAP.get(id);
}

export function nearbyStores(): Store[] {
  return [...STORES].sort((a, b) => a.distanceKm - b.distanceKm);
}

export function stockRank(stock: StockStatus): number {
  if (stock === "IN_STOCK") return 0;
  if (stock === "LOW_STOCK") return 1;
  return 2;
}

export function productsForStore(storeId: string): Product[] {
  return PRODUCTS.filter((product) => product.storeId === storeId).sort(
    (a, b) => stockRank(a.stock) - stockRank(b.stock),
  );
}

export function productsForCategory(categoryId: CategoryId): { product: Product; store: Store }[] {
  return PRODUCTS.filter((product) => product.categoryId === categoryId)
    .flatMap((product) => {
      const store = getStore(product.storeId);
      return store ? [{ product, store }] : [];
    })
    .sort(
      (a, b) =>
        stockRank(a.product.stock) - stockRank(b.product.stock) ||
        a.store.distanceKm - b.store.distanceKm,
    );
}
