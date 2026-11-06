"use client";

import { useMemo, useState } from "react";
import type { CategoryId, Product, Store } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { CategoryIcon, FilterIcon } from "@/components/icons";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";

type ProductWithStore = {
  product: Product;
  store: Store;
};

type SortMode = "recommended" | "fastest" | "rating" | "price-asc" | "price-desc";

export function StorefrontShelf({
  items,
  categories,
}: {
  items: ProductWithStore[];
  categories: readonly CategoryId[];
}) {
  const t = useTranslations("Home");
  const catT = useTranslations("Categories");
  const locale = useAppLocale();

  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");
  const [sortMode, setSortMode] = useState<SortMode>("recommended");
  const [displayLimit, setDisplayLimit] = useState(20);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      const cat = item.product.categoryId;
      map.set(cat, (map.get(cat) ?? 0) + 1);
    }
    return map;
  }, [items]);

  // Filter and sort items
  const filteredAndSorted = useMemo(() => {
    let result = items;
    if (activeCategory !== "all") {
      result = result.filter((item) => item.product.categoryId === activeCategory);
    }

    const sorted = [...result];
    switch (sortMode) {
      case "fastest":
        sorted.sort((a, b) => a.store.deliveryMinMinutes - b.store.deliveryMinMinutes);
        break;
      case "rating":
        sorted.sort((a, b) => b.store.rating - a.store.rating);
        break;
      case "price-asc":
        sorted.sort((a, b) => a.product.priceHalalas - b.product.priceHalalas);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.product.priceHalalas - a.product.priceHalalas);
        break;
      case "recommended":
      default:
        // Keep default curated order
        break;
    }
    return sorted;
  }, [items, activeCategory, sortMode]);

  const visibleItems = filteredAndSorted.slice(0, displayLimit);
  const hasMore = filteredAndSorted.length > displayLimit;

  // Active categories that have at least 1 product
  const availableCategories = useMemo(() => {
    return categories.filter((id) => (categoryCounts.get(id) ?? 0) > 0);
  }, [categories, categoryCounts]);

  return (
    <section className="flex flex-col gap-5">
      {/* Shelf Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-black tracking-tight text-slate-900">
              {t("bestsellers")}
            </h2>
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-text">
              {filteredAndSorted.length}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-semibold text-muted">
            {t("showingCount", { count: filteredAndSorted.length })}
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-bold text-muted flex items-center gap-1">
            <FilterIcon className="size-3.5" />
            <span>{t("sortBy")}:</span>
          </span>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-2xs focus:border-accent focus:outline-hidden"
          >
            <option value="recommended">{t("bestsellers")}</option>
            <option value="fastest">{t("sortFastest")}</option>
            <option value="rating">{t("sortRating")}</option>
            <option value="price-asc">{t("sortPriceLow")}</option>
            <option value="price-desc">{t("sortPriceHigh")}</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills (Horizontal Scroll) */}
      <div className="relative">
        <div className="flex gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar">
          {/* "All" Pill */}
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setDisplayLimit(20);
            }}
            className={`group inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2 text-xs font-extrabold transition-all duration-200 active:scale-95 ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-[#ff4742] to-[#ff6b57] text-white shadow-md shadow-accent/25 ring-2 ring-accent/30"
                : "border border-slate-200/90 bg-white text-slate-700 hover:border-accent/40 hover:bg-slate-50 shadow-2xs"
            }`}
          >
            <span>{t("allCategories")}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                activeCategory === "all"
                  ? "bg-white/25 text-white"
                  : "bg-slate-100 text-slate-600 group-hover:bg-accent-soft group-hover:text-accent-text"
              }`}
            >
              {items.length}
            </span>
          </button>

          {/* Individual Category Pills */}
          {availableCategories.map((id) => {
            const isSelected = activeCategory === id;
            const count = categoryCounts.get(id) ?? 0;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveCategory(id);
                  setDisplayLimit(20);
                }}
                className={`group inline-flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all duration-200 active:scale-95 ${
                  isSelected
                    ? "bg-gradient-to-r from-[#ff4742] to-[#ff6b57] text-white shadow-md shadow-accent/25 ring-2 ring-accent/30"
                    : "border border-slate-200/90 bg-white text-slate-700 hover:border-accent/40 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                <CategoryIcon
                  id={id}
                  className={`size-3.5 ${isSelected ? "text-white" : "text-slate-500 group-hover:text-accent-text"}`}
                />
                <span>{catT(id)}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    isSelected
                      ? "bg-white/25 text-white"
                      : "bg-slate-100 text-slate-500 group-hover:bg-accent-soft group-hover:text-accent-text"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {visibleItems.map(({ product, store }) => (
          <li key={product.id}>
            <ProductCard product={product} store={store} layout="shelf" />
          </li>
        ))}
      </ul>

      {/* Load More Button */}
      {hasMore && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setDisplayLimit((prev) => prev + 20)}
            className="group inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-7 text-xs font-black text-slate-800 shadow-xs transition-all hover:border-accent/40 hover:bg-slate-50 hover:shadow-md active:scale-95"
          >
            <span>Show more items (+{filteredAndSorted.length - displayLimit})</span>
            <span className="text-accent-text transition-transform group-hover:translate-y-0.5">↓</span>
          </button>
        </div>
      )}
    </section>
  );
}
