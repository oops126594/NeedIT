"use client";

import { useMemo, useState } from "react";
import type { CategoryId, Product, Store } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { SUBCATEGORIES, type SubcategoryFilter } from "@/lib/subcategories";
import { useAppLocale } from "@/components/use-app-locale";

type ItemWithStore = {
  product: Product;
  store: Store;
};

type SortOption = "recommended" | "price-asc" | "price-desc" | "fastest";

const EMPTY_SUBCATS: SubcategoryFilter[] = [];

export function CategoryProductBrowser({
  categoryId,
  items,
}: {
  categoryId: CategoryId;
  items: ItemWithStore[];
}) {
  const locale = useAppLocale();
  const isAr = locale === "ar";

  const [selectedSubcat, setSelectedSubcat] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("recommended");

  const subcats = useMemo(() => SUBCATEGORIES[categoryId] ?? EMPTY_SUBCATS, [categoryId]);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let result = items;

    // Subcategory filter
    if (selectedSubcat !== "all") {
      const sub = subcats.find((s) => s.id === selectedSubcat);
      if (sub) {
        result = result.filter((item) => sub.match(item.product));
      }
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((item) => {
        const en = item.product.name.en.toLowerCase();
        const ar = item.product.name.ar.toLowerCase();
        const kw = item.product.keywords.join(" ").toLowerCase();
        return en.includes(q) || ar.includes(q) || kw.includes(q);
      });
    }

    // Sort
    const sorted = [...result];
    switch (sortOption) {
      case "price-asc":
        sorted.sort((a, b) => a.product.priceHalalas - b.product.priceHalalas);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.product.priceHalalas - a.product.priceHalalas);
        break;
      case "fastest":
        sorted.sort((a, b) => a.store.deliveryMinMinutes - b.store.deliveryMinMinutes);
        break;
      case "recommended":
      default:
        // Already sorted by stock & distance from page server
        break;
    }

    return sorted;
  }, [items, selectedSubcat, searchQuery, sortOption, subcats]);

  return (
    <div className="flex flex-col gap-5">
      {/* Search and Sort Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search input */}
        <div className="relative flex-1">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? "ابحث داخل هذا القسم..." : "Search within this category..."}
            className="w-full rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs text-[#0F2320] placeholder-[#5C6B67] focus:border-[#0B3B36] focus:ring-2 focus:ring-[#A5E838]/40 focus:outline-hidden"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 -translate-y-1/2 ltr:right-3 rtl:left-3 text-xs text-[#5C6B67] hover:text-[#0F2320]"
            >
              ×
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-[#5C6B67]">
            {isAr ? "الترتيب:" : "Sort:"}
          </span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-bold text-[#0F2320] focus:border-[#0B3B36] focus:outline-hidden"
          >
            <option value="recommended">{isAr ? "المقترح (الأقرب والمتوفر)" : "Recommended (Fastest & Stock)"}</option>
            <option value="price-asc">{isAr ? "السعر: من الأقل للأعلى" : "Price: Low to High"}</option>
            <option value="price-desc">{isAr ? "السعر: من الأعلى للأقل" : "Price: High to Low"}</option>
            <option value="fastest">{isAr ? "أسرع توصيل" : "Fastest Delivery"}</option>
          </select>
        </div>
      </div>

      {/* Subcategory Pills (if available for category) */}
      {subcats.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setSelectedSubcat("all")}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              selectedSubcat === "all"
                ? "bg-[#0B3B36] text-[#A5E838] shadow-2xs"
                : "border border-[#E5E7EB] bg-white text-[#0F2320] hover:border-[#0B3B36] hover:bg-[#F5F7F5]"
            }`}
          >
            <span>{isAr ? "الكل" : "All"} ({items.length})</span>
          </button>

          {subcats.map((sub) => {
            const count = items.filter((item) => sub.match(item.product)).length;
            if (count === 0) return null;
            const isSelected = selectedSubcat === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSubcat(sub.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? "bg-[#0B3B36] text-[#A5E838] shadow-2xs"
                    : "border border-[#E5E7EB] bg-white text-[#0F2320] hover:border-[#0B3B36] hover:bg-[#F5F7F5]"
                }`}
              >
                <span>{isAr ? sub.name.ar : sub.name.en}</span>
                <span className={`text-[10px] ${isSelected ? "text-white/80" : "text-[#5C6B67]"}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs font-semibold text-[#5C6B67]">
        <span>
          {isAr
            ? `عرض ${filteredItems.length} من أصل ${items.length} منتج`
            : `Showing ${filteredItems.length} of ${items.length} products`}
        </span>
      </div>

      {/* Products Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[#EAEFEA] bg-white p-12 text-center">
          <p className="text-lg font-extrabold text-[#0F2320]">
            {isAr ? "لم نجد منتجات تطابق بحثك" : "No products found matching your filter"}
          </p>
          <p className="mt-1 text-xs text-[#5C6B67]">
            {isAr ? "جرب تصفح قسم آخر أو تغيير معايير البحث" : "Try selecting another subcategory or clear the search query"}
          </p>
          <button
            onClick={() => {
              setSelectedSubcat("all");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#A5E838] px-5 py-2 text-xs font-extrabold text-[#0B3B36] hover:bg-[#97DC28]"
          >
            {isAr ? "إعادة تعيين الفلاتر" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredItems.map(({ product, store }) => (
            <li key={product.id}>
              <ProductCard product={product} store={store} layout="shelf" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
