"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { effectivePriceStatus, formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import { ProductImage } from "@/components/product-image";
import { useShop } from "@/components/shop-provider";
import {
  CloseIcon,
  StarIcon,
  ShieldCheckIcon,
  ClockIcon,
  ArrowRightIcon,
  HeartIcon,
  LightningIcon,
} from "@/components/icons";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";

const stockKey = {
  IN_STOCK: "inStock",
  LOW_STOCK: "lowStock",
  OUT_OF_STOCK: "outOfStock",
} as const;

const stockClass = {
  IN_STOCK: "text-[#14532D] bg-[#ECFDF3] border-[#22C55E]/30",
  LOW_STOCK: "text-amber-700 bg-amber-50 border-amber-200",
  OUT_OF_STOCK: "text-red-700 bg-red-50 border-red-200",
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
  const { wishlist, toggleWishlist } = useShop();
  const isSaved = wishlist.includes(product.id);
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
      <div
        className="fixed inset-0 bg-[#14532D]/55 backdrop-blur-xs transition-opacity duration-200"
        aria-hidden="true"
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-2xl"
      >
        <div className="absolute end-4 top-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Wishlist"
            className={`flex size-9 items-center justify-center rounded-full border transition ${
              isSaved ? "border-red-200 bg-red-50 text-red-600" : "border-[#E5E7EB] bg-white text-slate-500 hover:text-[#14532D]"
            }`}
          >
            <HeartIcon className={`size-4 ${isSaved ? "fill-red-500" : ""}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("quickViewClose")}
            className="flex size-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-slate-500 transition hover:bg-[#F5F7F5] hover:text-[#14532D]"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-square flex items-center justify-center overflow-hidden rounded-2xl border border-[#EAEFEA] bg-[#F5F7F5] p-6">
              <ProductImage
                productId={product.id}
                categoryId={product.categoryId}
                imageUrl={product.imageUrl}
                alt={textOf(product.name, locale)}
                className="size-full object-contain product-shadow-lg"
              />

              <div className="absolute start-3 top-3 flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-bold text-[#14532D]">
                <ClockIcon className="size-3 text-[#14532D]" />
                <span>
                  {t("deliveryWindow", {
                    min: formatNumber(store.deliveryMinMinutes, locale),
                    max: formatNumber(store.deliveryMaxMinutes, locale),
                  })}
                </span>
              </div>

              <div className="absolute bottom-3 start-3">
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${stockClass[product.stock]}`}>
                  {t(stockKey[product.stock])}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Link
                    href={`/stores/${store.id}`}
                    onClick={onClose}
                    className="font-bold text-[#14532D] hover:underline"
                  >
                    {textOf(store.name, locale)}
                  </Link>
                  <span className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-0.5 font-bold text-[#0F2320]">
                    <StarIcon className="size-3.5 fill-amber-400 text-amber-500" />
                    <span>{formatNumber(store.rating, locale, 1)}</span>
                    <span className="font-normal text-[#5C6B67]">
                      ({formatNumber(store.reviewCount, locale)})
                    </span>
                  </span>
                </div>

                <h2
                  id="quick-view-title"
                  className="mt-2 text-xl font-extrabold leading-snug text-[#0F2320]"
                >
                  {textOf(product.name, locale)}
                </h2>

                {product.brand && (
                  <p className="mt-1 text-xs font-medium text-[#5C6B67]">
                    {textOf(product.brand, locale)}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-baseline gap-2 border-y border-[#E5E7EB] py-3">
                  {effectivePriceStatus(product) === "UNAVAILABLE" || product.priceHalalas <= 0 ? (
                    <span className="text-lg font-extrabold text-slate-500">
                      {locale === "ar" ? "السعر غير متوفر" : "Price unavailable"}
                    </span>
                  ) : (
                    <>
                      <span className="text-2xl font-extrabold tabular-nums text-[#14532D]">
                        {formatSar(product.priceHalalas, locale)}
                      </span>
                      {product.originalPriceHalalas && product.originalPriceHalalas > product.priceHalalas ? (
                        <span className="text-sm text-slate-400 line-through tabular-nums">
                          {formatSar(product.originalPriceHalalas, locale)}
                        </span>
                      ) : null}
                      <span className="text-xs text-[#5C6B67]">
                        {locale === "ar" ? "شامل الضريبة" : "VAT included"}
                      </span>
                      {effectivePriceStatus(product) === "VERIFIED" ? (
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          {locale === "ar" ? "سعر موثق من المتجر" : "Verified store price"}
                        </span>
                      ) : (
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          {locale === "ar" ? "سعر غير موثق" : "Unverified price"}
                        </span>
                      )}
                    </>
                  )}
                </div>

                {(product.variant || product.sku || product.sourceUrl) ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#5C6B67]">
                    {product.variant ? (
                      <span className="rounded-md bg-[#F5F7F5] px-2 py-0.5 font-semibold text-[#0F2320]">
                        {textOf(product.variant, locale)}
                      </span>
                    ) : null}
                    {product.sku ? (
                      <span className="rounded-md bg-[#F5F7F5] px-2 py-0.5 font-mono text-[10px]">
                        SKU: {product.sku}
                      </span>
                    ) : null}
                    {product.sourceUrl ? (
                      <a
                        href={product.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#14532D] underline hover:text-emerald-700"
                      >
                        {locale === "ar" ? `المصدر (${product.retailer?.domain ?? "المتجر"}) ↗` : `Verify at ${product.retailer?.domain ?? "store"} ↗`}
                      </a>
                    ) : null}
                  </div>
                ) : null}

                <div className="mt-4 space-y-2 rounded-2xl border border-[#EAEFEA] bg-[#F5F7F5] p-3 text-xs font-semibold text-[#0F2320]">
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-[#052E16]">
                      <ShieldCheckIcon className="size-3.5" />
                    </span>
                    <span>{t("verifiedStore")} · {textOf(store.area, locale)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#FDE68A] text-[#14532D]">
                      <LightningIcon className="size-3.5" />
                    </span>
                    <span>{t("fastDeliveryGuarantee")}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <AddToCart productId={product.id} />

                <Link
                  href={`/products/${product.id}`}
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white py-2.5 text-xs font-bold text-[#0F2320] transition hover:bg-[#F5F7F5]"
                >
                  <span>{t("viewDetails")}</span>
                  <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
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
