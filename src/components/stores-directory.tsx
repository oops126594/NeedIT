"use client";

import { useMemo, useState } from "react";
import type { Store } from "@/lib/types";
import { textOf } from "@/lib/text";
import { useAppLocale } from "@/components/use-app-locale";
import { StoreCard } from "@/components/store-card";
import { SearchIcon, StoreIcon } from "@/components/icons";

type StoreSort = "open-fastest" | "rating" | "nearest";

export function StoresDirectory({
  stores,
  productCounts,
}: {
  stores: Store[];
  productCounts: Record<string, number>;
}) {
  const locale = useAppLocale();
  const isAr = locale === "ar";

  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [sortBy, setSortBy] = useState<StoreSort>("open-fastest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = stores.filter((store) => {
      if (openOnly && !store.isOpen) return false;
      if (!q) return true;
      const name = textOf(store.name, locale).toLowerCase();
      const area = textOf(store.area, locale).toLowerCase();
      return name.includes(q) || area.includes(q) || store.categories.some((c) => c.toLowerCase().includes(q));
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "nearest") return a.distanceKm - b.distanceKm;
      if (a.isOpen !== b.isOpen) return a.isOpen ? -1 : 1;
      return a.deliveryMinMinutes - b.deliveryMinMinutes;
    });
    return list;
  }, [stores, query, openOnly, sortBy, locale]);

  return (
    <div className="space-y-5">
      {/* Search + Controls Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#EAEFEA] bg-white p-4 shadow-[0_2px_8px_rgba(20,83,45,0.03)] sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-[#5C6B67]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? "ابحث باسم المتجر، الحي (العليا، الورود)..."
                : "Filter stores by name, district (Al Olaya, Al Wurud)..."
            }
            className="h-10 w-full rounded-full border border-[#E5E7EB] bg-[#F5F7F5] ps-10 pe-4 text-xs font-medium text-[#0F2320] placeholder:text-[#5C6B67] focus:border-[#14532D] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenOnly((prev) => !prev)}
            className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-bold transition ${
              openOnly
                ? "border-[#14532D] bg-[#14532D] text-[#FDE68A]"
                : "border-[#E5E7EB] bg-white text-[#0F2320] hover:bg-[#F5F7F5]"
            }`}
          >
            <StoreIcon className="size-3.5" />
            <span>{isAr ? "المتاحة الآن فقط" : "Open now"}</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as StoreSort)}
            aria-label={isAr ? "ترتيب المتاجر" : "Sort stores"}
            className="h-10 rounded-full border border-[#E5E7EB] bg-white px-4 text-xs font-bold text-[#0F2320] focus:border-[#14532D] focus:outline-none"
          >
            <option value="open-fastest">{isAr ? "الأسرع توصيلاً" : "Fastest delivery"}</option>
            <option value="rating">{isAr ? "الأعلى تقييماً" : "Top rated"}</option>
            <option value="nearest">{isAr ? "الأقرب لموقعك" : "Nearest first"}</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-bold text-[#5C6B67]">
        {isAr
          ? `عرض ${filtered.length} متجر في جميع أنحاء السعودية`
          : `Showing ${filtered.length} verified stores all over Saudi Arabia`}
      </p>

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center">
          <p className="text-sm font-bold text-[#0F2320]">
            {isAr ? "لا توجد متاجر مطابقة للبحث" : "No stores matched your filter"}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpenOnly(false);
            }}
            className="mt-3 rounded-full bg-[#22C55E] px-5 py-2 text-xs font-extrabold text-[#14532D] hover:bg-[#16A34A]"
          >
            {isAr ? "إعادة ضبط" : "Reset filters"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((store, idx) => (
            <div key={store.id} className="flex flex-col">
              <StoreCard store={store} variant={idx % 2 === 0 ? "cream" : "mint"} />
              <p className="mt-1.5 text-center text-[11px] font-semibold text-[#5C6B67]">
                {productCounts[store.id] ?? 0} {isAr ? "منتج متاح" : "listed items"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
