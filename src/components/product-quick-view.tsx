"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import {
  CloseIcon,
  StarIcon,
  ShieldCheckIcon,
  ClockIcon,
  ArrowRightIcon,
} from "@/components/icons";
import { productImage, categoryImage } from "@/lib/photos";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";

const stockKey = {
  IN_STOCK: "inStock",
  LOW_STOCK: "lowStock",
  OUT_OF_STOCK: "outOfStock",
} as const;

const stockClass = {
  IN_STOCK: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
  LOW_STOCK: "text-amber-700 bg-amber-50 border-amber-200/80",
  OUT_OF_STOCK: "text-rose-700 bg-rose-50 border-rose-200/80",
} as const;

export function ProductQuickView({
  product,
  store,
  onClose,
}: {
  product: Product;
  store: Store;
  onClose: () => void;
}) {
  const t = useTranslations("Common");
  const locale = useAppLocale();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Blurred Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl transition-all duration-300 animate-in fade-in-0 zoom-in-95"
      >
        {/* Modal Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t("quickViewClose")}
          className="absolute end-4 top-4 z-20 flex size-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-slate-500 shadow-xs backdrop-blur-md transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 active:scale-90"
        >
          <CloseIcon className="size-4" />
        </button>

        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Left: Product Visual Stage */}
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#faf9f6] via-[#f7f6f2] to-[#f0efe9] p-6 ring-1 ring-black/[0.04]">
              {/* Radial reflection glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,71,66,0.08)_0,transparent_70%)]" />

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
                className="relative max-h-full max-w-full object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
              />

              {/* Delivery time pill */}
              <div className="absolute start-3 top-3 flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-xs backdrop-blur-sm">
                <ClockIcon className="size-3 text-accent-text" />
                <span>
                  {t("deliveryWindow", {
                    min: formatNumber(store.deliveryMinMinutes, locale),
                    max: formatNumber(store.deliveryMaxMinutes, locale),
                  })}
                </span>
              </div>

              {/* Stock status pill */}
              <div className="absolute bottom-3 start-3">
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-bold shadow-xs backdrop-blur-sm ${
                    stockClass[product.stock]
                  }`}
                >
                  {t(stockKey[product.stock])}
                </span>
              </div>
            </div>

            {/* Right: Product Info & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Store Link & Rating */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Link
                    href={`/stores/${store.id}`}
                    onClick={onClose}
                    className="font-bold text-accent-text hover:underline"
                  >
                    {textOf(store.name, locale)}
                  </Link>
                  <span className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-0.5 font-bold text-amber-500">
                    <StarIcon className="size-3.5 fill-amber-400 text-amber-400" />
                    <span>{formatNumber(store.rating, locale, 1)}</span>
                    <span className="font-normal text-muted">
                      ({formatNumber(store.reviewCount, locale)})
                    </span>
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="text-muted">{textOf(store.area, locale)}</span>
                </div>

                {/* Product Title */}
                <h2
                  id="quick-view-title"
                  className="mt-2 text-xl font-black leading-tight text-slate-900 sm:text-2xl"
                >
                  {textOf(product.name, locale)}
                </h2>

                {/* Brand */}
                {product.brand && (
                  <p className="mt-1 text-xs font-semibold text-muted">
                    {textOf(product.brand, locale)}
                  </p>
                )}

                {/* Price Display */}
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-black tabular-nums text-slate-900">
                    {formatSar(product.priceHalalas, locale)}
                  </span>
                  <span className="text-xs text-muted">VAT included</span>
                </div>

                {/* Value Props / Guarantees */}
                <div className="mt-5 space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 text-xs font-medium text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <ShieldCheckIcon className="size-3" />
                    </span>
                    <span>{t("verifiedStore")} · {textOf(store.area, locale)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                      ⚡
                    </span>
                    <span>{t("fastDeliveryGuarantee")}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <div className="w-full">
                  <AddToCart productId={product.id} />
                </div>

                <Link
                  href={`/products/${product.id}`}
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white py-2.5 text-xs font-bold text-slate-700 shadow-xs transition-all hover:border-accent/40 hover:bg-slate-50 hover:text-slate-900 active:scale-98"
                >
                  <span>{t("viewDetails")}</span>
                  <ArrowRightIcon className="size-3 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
