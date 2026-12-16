"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import { ProductImage } from "@/components/product-image";
import { ArrowRightIcon, EyeIcon, LightningIcon } from "@/components/icons";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { ProductQuickView } from "@/components/product-quick-view";

export type FlashDealItem = {
  product: Product;
  store: Store;
  discountPercent?: number;
  originalPriceHalalas?: number;
};

export function FlashDeals({ deals, winter }: { deals: FlashDealItem[]; winter: boolean }) {
  const t = useTranslations("Home");
  const common = useTranslations("Common");
  const locale = useAppLocale();
  const [selectedDeal, setSelectedDeal] = useState<FlashDealItem | null>(null);

  if (!deals.length) return null;
  const hasDiscounts = deals.some((deal) => deal.originalPriceHalalas !== undefined);
  const hasExpress = deals.some((deal) => deal.originalPriceHalalas === undefined);
  const title = hasDiscounts ? (hasExpress ? "dealsAndPicks" : "flashDeals") : "expressPicks";

  return (
    <section data-winter={winter ? "deals" : undefined} className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:p-6">
      <div className="flex flex-col gap-3 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F5F7F5]">
            <LightningIcon className="size-5" />
          </span>
          <h2 className="text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">{t(title)}</h2>
        </div>

        <Link
          href={hasDiscounts ? "/search?collection=deals" : "/instant"}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl border border-[#E5E7EB] px-3 text-sm font-bold text-[#14532D] transition-colors hover:bg-[#ECFDF3] sm:self-auto"
        >
          {t(hasDiscounts ? "shopDeals" : "shopPicks")}
          <ArrowRightIcon className="size-4 rtl:rotate-180" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {deals.map((deal) => {
          const { product, store, discountPercent, originalPriceHalalas } = deal;
          return (
            <article
              key={product.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-3 transition-all duration-200 hover:border-[#14532D]/50 hover:shadow-md"
            >
              <div className="relative flex aspect-[1/0.86] w-full items-center justify-center overflow-hidden rounded-lg bg-[#F8FAFC] p-2">
                <Link
                  href={`/products/${product.id}`}
                  className="flex size-full items-center justify-center"
                >
                  <ProductImage
                    productId={product.id}
                    categoryId={product.categoryId}
                    imageUrl={product.imageUrl}
                    alt={textOf(product.name, locale)}
                    className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                {discountPercent && discountPercent > 0 ? (
                  <span className="absolute start-1.5 top-1.5 rounded-md bg-[#DC2626] px-2 py-0.5 text-[10px] font-bold text-white">
                    -{discountPercent}%
                  </span>
                ) : (
                  <span className="absolute start-1.5 top-1.5 inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                    <LightningIcon className="size-3" />
                    <span>{formatNumber(store.deliveryMinMinutes, locale)}m</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedDeal(deal)}
                  aria-label={common("quickView")}
                  className="absolute bottom-1.5 start-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[10px] font-bold text-[#14532D] shadow-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#14532D] hover:text-white cursor-pointer"
                >
                  <EyeIcon className="size-3" />
                  <span>{common("quickView")}</span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-1 flex-col">
                <p className="text-[11px] font-medium text-[#5C6B67] truncate">
                  {textOf(store.name, locale)} · {formatNumber(store.deliveryMinMinutes, locale)}m
                </p>

                <h3 className="mt-0.5 line-clamp-2 min-h-9 text-xs font-semibold leading-snug text-[#0F2320] group-hover:text-[#14532D] sm:text-[13px]">
                  <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
                </h3>

                <div className="mt-2 mb-3 flex items-baseline gap-2">
                  <span className="text-base font-extrabold tabular-nums text-[#14532D]">
                    {formatSar(product.priceHalalas, locale)}
                  </span>
                  {originalPriceHalalas && originalPriceHalalas > product.priceHalalas ? (
                    <span className="text-xs text-slate-400 line-through tabular-nums">
                      {formatSar(originalPriceHalalas, locale)}
                    </span>
                  ) : null}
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
