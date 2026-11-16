"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import { StarIcon, EyeIcon } from "@/components/icons";
import { productImage, categoryImage } from "@/lib/photos";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { ProductQuickView } from "@/components/product-quick-view";

const stockKey = {
  IN_STOCK: "inStock",
  LOW_STOCK: "lowStock",
  OUT_OF_STOCK: "outOfStock",
} as const;

const stockClass = {
  IN_STOCK: "text-emerald-600 bg-emerald-50 border-emerald-200/60",
  LOW_STOCK: "text-amber-700 bg-amber-50 border-amber-200/60",
  OUT_OF_STOCK: "text-rose-600 bg-rose-50 border-rose-200/60",
} as const;

export function ProductCard({
  product,
  store,
  layout = "row",
}: {
  product: Product;
  store: Store;
  layout?: "row" | "shelf";
}) {
  const t = useTranslations("Common");
  const locale = useAppLocale();
  const [showQuickView, setShowQuickView] = useState(false);

  const isEco =
    product.isEcoFriendly ||
    product.categoryId === "wellness" ||
    product.categoryId === "coffee" ||
    product.categoryId === "cleaning" ||
    product.keywords.some((k) => k.toLowerCase().includes("eco") || k.toLowerCase().includes("organic"));

  if (layout === "shelf") {
    return (
      <>
        <article className="premium-card group relative flex h-full flex-col overflow-hidden rounded-3xl p-3 border border-slate-200/70 bg-white hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/[0.04] transition-all duration-300">
          {/* Product Image Stage (Clean Studio Surface) */}
          <div className="img-stage relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-100/90 p-3">
            <Link
              href={`/products/${product.id}`}
              aria-label={textOf(product.name, locale)}
              className="relative flex size-full items-center justify-center"
            >
              {/* Natural soft contact shadow under packshot */}
              <span
                className="absolute inset-x-8 bottom-2.5 h-3 rounded-full bg-slate-950/[0.08] blur-md transition-transform duration-300 group-hover:scale-110 group-hover:opacity-80"
                aria-hidden="true"
              />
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
                className="relative h-full w-full object-contain p-2 product-shadow transition-transform duration-300 ease-out group-hover:scale-106"
              />
            </Link>

            {/* Quick View Button (hover reveal) */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowQuickView(true);
              }}
              aria-label={t("quickView")}
              className="absolute bottom-2.5 start-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0 transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95 cursor-pointer"
            >
              <EyeIcon className="size-3.5 text-accent-text" />
              <span>{t("quickView")}</span>
            </button>

            {/* Top-end Delivery Time Badge */}
            <span className="pointer-events-none absolute end-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 px-2 py-0.5 text-[10px] font-black text-slate-800 shadow-2xs backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>⚡ {formatNumber(store.deliveryMinMinutes, locale)}m</span>
            </span>

            {/* Eco Choice Badge */}
            {isEco ? (
              <span className="pointer-events-none absolute start-2.5 top-2.5 flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[9px] font-extrabold shadow-2xs backdrop-blur-sm">
                <span>🌱</span>
                <span>{locale === "ar" ? "بيئي" : "Eco"}</span>
              </span>
            ) : null}
          </div>

          {/* Product Content */}
          <div className="mt-3 flex flex-1 flex-col">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span className="truncate hover:text-slate-800 transition-colors">{textOf(store.name, locale)}</span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-amber-50/80 border border-amber-200/60 px-1.5 py-0.2 text-amber-700 font-extrabold text-[10px]">
                <StarIcon className="size-2.5 fill-amber-400 text-amber-500" />
                <span>{formatNumber(store.rating, locale, 1)}</span>
              </span>
            </div>

            <h2 className="mt-1 line-clamp-2 min-h-10 text-xs sm:text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-accent-text">
              <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
            </h2>

            <div className="mt-auto pt-3">
              <div className="mb-2.5 flex items-baseline justify-between gap-1">
                <span className="text-base font-black tabular-nums tracking-tight text-slate-950 group-hover:text-accent-text transition-colors">
                  {formatSar(product.priceHalalas, locale)}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${
                    stockClass[product.stock]
                  }`}
                >
                  {t(stockKey[product.stock])}
                </span>
              </div>

              <div className="w-full">
                <AddToCart productId={product.id} compact />
              </div>
            </div>
          </div>
        </article>

        {showQuickView && (
          <ProductQuickView
            product={product}
            store={store}
            onClose={() => setShowQuickView(false)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <article className="premium-card group relative overflow-hidden rounded-2xl p-3.5">
        <div className="flex gap-3.5">
          <div className="img-stage relative size-22 shrink-0 overflow-hidden rounded-2xl border border-slate-100/90 p-2">
            <Link
              href={`/products/${product.id}`}
              className="relative block size-full"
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
                className="size-full object-contain p-1 product-shadow transition-transform duration-300 ease-out group-hover:scale-106"
              />
            </Link>

            {/* Quick view button */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowQuickView(true);
              }}
              aria-label={t("quickView")}
              className="absolute bottom-1 end-1 z-10 flex size-6 items-center justify-center rounded-lg border border-slate-200/80 bg-white/90 text-slate-600 shadow-xs backdrop-blur-sm opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 hover:bg-white hover:text-accent-text active:scale-90 cursor-pointer"
            >
              <EyeIcon className="size-3.5" />
            </button>

            {isEco ? (
              <span className="pointer-events-none absolute start-1 top-1 rounded bg-emerald-500/90 text-white px-1.5 py-0.2 text-[8px] font-bold shadow-2xs backdrop-blur-sm">
                🌱 Eco
              </span>
            ) : null}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-accent-text">
                <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
              </h2>
              <span
                className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
                  stockClass[product.stock]
                }`}
              >
                {t(stockKey[product.stock])}
              </span>
            </div>

            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <Link
                href={`/stores/${store.id}`}
                className="font-semibold text-slate-700 hover:text-accent-text hover:underline"
              >
                {textOf(store.name, locale)}
              </Link>
              <span aria-hidden="true">·</span>
              <span>{t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-0.5 font-bold text-amber-500">
                <StarIcon className="size-3 fill-amber-400 text-amber-400" />
                <span>{formatNumber(store.rating, locale, 1)}</span>
              </span>
            </p>

            <div className="mt-2.5 flex items-center justify-between">
              <div>
                <span className="text-base font-black tabular-nums text-slate-900">
                  {formatSar(product.priceHalalas, locale)}
                </span>
                <span className="ms-2 text-xs text-muted">
                  {t("deliveryWindow", {
                    min: formatNumber(store.deliveryMinMinutes, locale),
                    max: formatNumber(store.deliveryMaxMinutes, locale),
                  })}
                </span>
              </div>

              <div>
                <AddToCart productId={product.id} compact />
              </div>
            </div>
          </div>
        </div>
      </article>

      {showQuickView && (
        <ProductQuickView
          product={product}
          store={store}
          onClose={() => setShowQuickView(false)}
        />
      )}
    </>
  );
}

export function StoreCard({ store }: { store: Store }) {
  const t = useTranslations("Common");
  const locale = useAppLocale();

  return (
    <Link
      href={`/stores/${store.id}`}
      className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
    >
      <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-accent-soft to-rose-100 text-lg font-black text-accent-text shadow-xs">
        {textOf(store.name, locale).slice(0, 1)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate font-bold text-slate-900 group-hover:text-accent-text transition-colors">
            {textOf(store.name, locale)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800">
            <StarIcon className="size-3 fill-amber-400 text-amber-500" />
            <span className="sr-only">
              {t("rating", { rating: formatNumber(store.rating, locale, 1) })}
            </span>
            <span aria-hidden="true">{formatNumber(store.rating, locale, 1)}</span>
          </span>
        </span>
        <span className="mt-1 block text-xs text-muted">
          <span className={store.isOpen ? "font-semibold text-emerald-600" : "font-semibold text-rose-500"}>
            {store.isOpen ? t("open") : t("closed")}
          </span>
          <span aria-hidden="true"> · </span>
          {t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}
          <span aria-hidden="true"> · </span>
          {t("deliveryWindow", {
            min: formatNumber(store.deliveryMinMinutes, locale),
            max: formatNumber(store.deliveryMaxMinutes, locale),
          })}
        </span>
      </span>
    </Link>
  );
}
