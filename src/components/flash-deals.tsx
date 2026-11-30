"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import { ClockIcon, EyeIcon, LightningIcon } from "@/components/icons";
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
    <section className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_10px_rgba(11,59,54,0.03)] sm:p-6">
      <div className="flex flex-col gap-3 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#0B3B36] text-[#A5E838]">
            <LightningIcon className="size-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0F2320] sm:text-xl">
                {t("flashDeals")}
              </h2>
              <span className="rounded-full bg-[#FDE68A] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0B3B36]">
                {locale === "ar" ? "لفترة محدودة" : "LIMITED DEAL"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#5C6B67]">
              {t("flashDealsSubtitle")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-3.5 py-1.5 sm:self-auto">
          <ClockIcon className="size-3.5 text-[#0B3B36]" />
          <span className="text-xs font-bold text-[#5C6B67]">{t("endsIn")}:</span>
          <div className="flex items-center gap-1 font-mono text-xs font-extrabold tabular-nums text-[#0B3B36]">
            <span className="rounded bg-white px-1.5 py-0.5 border border-[#E5E7EB]">{timeLeft.hours}</span>
            <span>:</span>
            <span className="rounded bg-white px-1.5 py-0.5 border border-[#E5E7EB]">{timeLeft.minutes}</span>
            <span>:</span>
            <span className="rounded bg-[#A5E838] px-1.5 py-0.5 text-[#0B3B36]">{timeLeft.seconds}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {deals.map((deal) => {
          const { product, store, discountPercent, originalPriceHalalas, claimedPercent } = deal;
          return (
            <article
              key={product.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAEFEA] bg-white p-3 transition-all duration-200 hover:border-[#B9D4CA] hover:shadow-md"
            >
              <div className="relative flex aspect-[1/0.86] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                <Link
                  href={`/products/${product.id}`}
                  className="flex size-full items-center justify-center"
                >
                  <img
                    src={productImage(product.id, product.categoryId)}
                    alt={textOf(product.name, locale)}
                    onError={(e) => {
                      const target = e.currentTarget;
                      const fallback = categoryImage(product.categoryId);
                      if (target.src !== fallback && !target.src.endsWith(fallback)) {
                        target.src = fallback;
                      } else {
                        target.src = "/mark.png";
                      }
                    }}
                    className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <span className="absolute start-1.5 top-1.5 rounded-full bg-[#DC2626] px-2 py-0.5 text-[10px] font-bold text-white">
                  -{discountPercent}%
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedDeal(deal)}
                  aria-label={common("quickView")}
                  className="absolute bottom-1.5 start-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[10px] font-bold text-[#0B3B36] shadow-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#A5E838]"
                >
                  <EyeIcon className="size-3" />
                  <span>{common("quickView")}</span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-1 flex-col text-center">
                <p className="text-[11px] font-medium text-[#5C6B67] truncate">
                  {textOf(store.name, locale)} · {formatNumber(store.deliveryMinMinutes, locale)}m
                </p>

                <h3 className="mt-1 line-clamp-2 min-h-9 text-xs font-bold leading-snug text-[#0F2320] group-hover:text-[#14532D] sm:text-[13px]">
                  <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
                </h3>

                <div className="mt-2 flex items-baseline justify-center gap-2">
                  <span className="text-base font-extrabold tabular-nums text-[#0B3B36]">
                    {formatSar(product.priceHalalas, locale)}
                  </span>
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatSar(originalPriceHalalas, locale)}
                  </span>
                </div>

                <div className="mt-2 mb-3">
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#14532D]">
                    <span>{claimedPercent}% {t("claimed")}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                    <div
                      className="h-full rounded-full bg-[#22C55E]"
                      style={{ width: `${claimedPercent}%` }}
                    />
                  </div>
                </div>

                <div className="mt-auto w-full">
                  <AddToCart productId={product.id} compact />
                </div>
              </div>
            </article>
          );
        })}
      </div>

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
