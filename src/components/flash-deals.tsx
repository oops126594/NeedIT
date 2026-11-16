"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import { FlameIcon, ClockIcon, EyeIcon } from "@/components/icons";
import { productImage, categoryImage } from "@/lib/photos";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { ProductQuickView } from "@/components/product-quick-view";

export type FlashDealItem = {
  product: Product;
  store: Store;
  discountPercent: number;
  originalPriceHalalas: number;
  claimedPercent: number;
};

export function FlashDeals({ deals }: { deals: FlashDealItem[] }) {
  const t = useTranslations("Home");
  const common = useTranslations("Common");
  const locale = useAppLocale();
  const [selectedDeal, setSelectedDeal] = useState<FlashDealItem | null>(null);

  // Time remaining until the next flash deal reset (midnight Riyadh time)
  const [timeLeft, setTimeLeft] = useState<{ hours: string; minutes: string; seconds: string }>({
    hours: "03",
    minutes: "42",
    seconds: "15",
  });

  useEffect(() => {
    function calculateTime() {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      const diffMs = Math.max(0, endOfDay.getTime() - now.getTime());

      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeLeft({
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!deals.length) return null;

  return (
    <section className="relative overflow-hidden rounded-[2.25rem] border border-amber-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/40 p-5 text-white shadow-2xl sm:p-7">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 start-1/3 size-72 rounded-full bg-rose-500/10 blur-3xl" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 text-white shadow-lg shadow-amber-500/30">
            <FlameIcon className="size-6 animate-pulse" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                {t("flashDeals")}
              </h2>
              <span className="animate-pulse rounded-full bg-rose-500/30 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-rose-300 border border-rose-500/40">
                LIVE
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              {t("flashDealsSubtitle")}
            </p>
          </div>
        </div>

        {/* Live Countdown Display */}
        <div className="flex items-center gap-2 self-start rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2 backdrop-blur-md sm:self-auto">
          <ClockIcon className="size-4 text-amber-400" />
          <span className="text-xs font-bold text-slate-300">{t("endsIn")}:</span>
          <div className="flex items-center gap-1 font-mono text-sm font-black tabular-nums">
            <span className="flex min-w-7 items-center justify-center rounded-lg bg-white/10 px-1.5 py-0.5 text-amber-300 shadow-xs">
              {timeLeft.hours}
            </span>
            <span className="text-amber-400/80">:</span>
            <span className="flex min-w-7 items-center justify-center rounded-lg bg-white/10 px-1.5 py-0.5 text-amber-300 shadow-xs">
              {timeLeft.minutes}
            </span>
            <span className="text-amber-400/80">:</span>
            <span className="flex min-w-7 items-center justify-center rounded-lg bg-rose-500/30 px-1.5 py-0.5 text-rose-300 shadow-xs">
              {timeLeft.seconds}
            </span>
          </div>
        </div>
      </div>

      {/* Deals Carousel / Grid */}
      <div className="relative z-10 mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {deals.map((deal) => {
          const { product, store, discountPercent, originalPriceHalalas, claimedPercent } = deal;
          return (
            <article
              key={product.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/40 hover:bg-white/10 hover:shadow-xl hover:shadow-amber-500/10"
            >
              {/* Top Discount Badge & Quick View */}
              <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0.03)_80%,transparent_100%)] p-3.5 border border-white/10">
                <Link
                  href={`/products/${product.id}`}
                  className="relative flex size-full items-center justify-center"
                >
                  <img
                    src={productImage(product.id, product.categoryId)}
                    alt=""
                    onError={(e) => {
                      const target = e.currentTarget;
                      const fallback = categoryImage(product.categoryId);
                      if (target.src !== fallback && !target.src.endsWith(fallback)) {
                        target.src = fallback;
                      } else {
                        target.src = "/mark.png";
                      }
                    }}
                    className="relative max-h-full max-w-full object-contain product-shadow-lg transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                </Link>

                {/* Discount Tag */}
                <span className="absolute start-2 top-2 rounded-lg bg-gradient-to-r from-rose-600 to-amber-600 px-2 py-0.5 text-[11px] font-black text-white shadow-md">
                  -{discountPercent}%
                </span>

                {/* Quick view button */}
                <button
                  type="button"
                  onClick={() => setSelectedDeal(deal)}
                  aria-label={common("quickView")}
                  className="absolute bottom-2 start-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-bold text-white shadow-md backdrop-blur-md opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-black/80 hover:scale-105 active:scale-95"
                >
                  <EyeIcon className="size-3 text-amber-300" />
                  <span>{common("quickView")}</span>
                </button>
              </div>

              {/* Product Info */}
              <div className="mt-3 flex flex-1 flex-col">
                <p className="text-[11px] font-medium text-slate-400 truncate">
                  {textOf(store.name, locale)} · ⚡ {formatNumber(store.deliveryMinMinutes, locale)}m
                </p>

                <h3 className="mt-1 line-clamp-2 min-h-10 text-xs font-bold leading-snug text-white transition-colors group-hover:text-amber-300 sm:text-sm">
                  <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
                </h3>

                {/* Price Display: Strikethrough Original + Deal Price */}
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-base font-black tabular-nums text-amber-300">
                    {formatSar(product.priceHalalas, locale)}
                  </span>
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatSar(originalPriceHalalas, locale)}
                  </span>
                </div>

                {/* Claimed Progress Bar */}
                <div className="mt-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-300">
                    <span className="flex items-center gap-1 text-amber-400">
                      <FlameIcon className="size-3" />
                      <span>{claimedPercent}% {t("claimed")}</span>
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-400 shadow-sm"
                      style={{ width: `${claimedPercent}%` }}
                    />
                  </div>
                </div>

                {/* Add To Cart */}
                <div className="mt-3.5 w-full">
                  <AddToCart productId={product.id} compact />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick View Modal */}
      {selectedDeal && (
        <ProductQuickView
          product={selectedDeal.product}
          store={selectedDeal.store}
          onClose={() => setSelectedDeal(null)}
        />
      )}
    </section>
  );
}
