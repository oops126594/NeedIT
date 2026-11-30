"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { Product, Store } from "@/lib/types";
import { AddToCart } from "@/components/add-to-cart";
import { useShop } from "@/components/shop-provider";
import { EyeIcon, HeartIcon, StarIcon } from "@/components/icons";
import { productImage, categoryImage } from "@/lib/photos";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { ProductQuickView } from "@/components/product-quick-view";

function SuperscriptPrice({ halalas, locale }: { halalas: number; locale: "ar" | "en" }) {
  const sar = (halalas / 100).toFixed(2);
  const [whole, cents] = sar.split(".");
  return (
    <span className="inline-flex items-start font-extrabold tabular-nums text-[#0F2320] leading-none">
      <span className="text-lg tracking-tight">{whole}</span>
      <span className="ms-0.5 pt-0.5 text-[11px] font-bold">
        .{cents} {locale === "ar" ? "ر.س" : "SAR"}
      </span>
    </span>
  );
}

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
  const { wishlist, toggleWishlist } = useShop();
  const [showQuickView, setShowQuickView] = useState(false);
  const isSaved = wishlist.includes(product.id);

  if (layout === "shelf") {
    return (
      <>
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEFEA] bg-white p-3 transition-all duration-200 hover:border-[#B9D4CA] hover:shadow-[0_10px_28px_-8px_rgba(11,59,54,0.1)]">
          {/* Top-end Wishlist Heart & Quick View */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
            className={`absolute end-2.5 top-2.5 z-10 flex size-7 items-center justify-center rounded-full border transition ${
              isSaved
                ? "border-red-200 bg-red-50 text-red-600"
                : "border-transparent bg-white/80 text-slate-400 hover:bg-[#F5F7F5] hover:text-[#0B3B36]"
            }`}
          >
            <HeartIcon className={`size-3.5 ${isSaved ? "fill-red-500" : ""}`} />
          </button>

          {/* Studio Clean Image Well (Gromuse crisp white backdrop) */}
          <div className="relative flex aspect-[1/0.86] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
            <Link
              href={`/products/${product.id}`}
              aria-label={textOf(product.name, locale)}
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
                className="size-full object-contain transition-transform duration-300 ease-out group-hover:scale-106"
              />
            </Link>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowQuickView(true);
              }}
              aria-label={t("quickView")}
              className="absolute bottom-1.5 start-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0B3B36] shadow-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#A5E838] cursor-pointer"
            >
              <EyeIcon className="size-3" />
              <span>{t("quickView")}</span>
            </button>
          </div>

          {/* Centered Title, Store/ETA Subtitle & Superscript Price */}
          <div className="mt-2 flex flex-1 flex-col items-center text-center">
            <h2 className="line-clamp-2 min-h-9 text-xs sm:text-[13px] font-bold leading-snug text-[#0F2320] group-hover:text-[#14532D]">
              <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
            </h2>

            <p className="mt-0.5 max-w-full truncate text-[11px] font-medium text-[#6B7280]">
              {textOf(store.name, locale)} · {formatNumber(store.deliveryMinMinutes, locale)}m
            </p>

            <div className="my-2.5">
              <SuperscriptPrice halalas={product.priceHalalas} locale={locale} />
            </div>

            <div className="mt-auto w-full">
              <AddToCart productId={product.id} compact />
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
      <article className="group relative overflow-hidden rounded-2xl border border-[#EAEFEA] bg-white p-3.5 transition hover:border-[#B9D4CA] hover:shadow-sm">
        <div className="flex gap-3.5">
          <div className="relative size-22 shrink-0 overflow-hidden rounded-xl border border-[#EAEFEA] bg-white p-1.5">
            <Link href={`/products/${product.id}`} className="block size-full">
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
            <button
              type="button"
              onClick={() => setShowQuickView(true)}
              aria-label={t("quickView")}
              className="absolute bottom-1 end-1 flex size-6 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#0B3B36] shadow-2xs hover:bg-[#A5E838] cursor-pointer"
            >
              <EyeIcon className="size-3.5" />
            </button>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h2 className="line-clamp-2 text-sm font-bold leading-snug text-[#0F2320] group-hover:text-[#14532D]">
                <Link href={`/products/${product.id}`}>{textOf(product.name, locale)}</Link>
              </h2>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Wishlist"
                className={`shrink-0 rounded-full p-1 ${isSaved ? "text-red-500" : "text-slate-400 hover:text-[#0B3B36]"}`}
              >
                <HeartIcon className={`size-3.5 ${isSaved ? "fill-red-500" : ""}`} />
              </button>
            </div>
            <p className="mt-1 truncate text-xs text-[#5C6B67]">
              <Link href={`/stores/${store.id}`} className="hover:underline">
                {textOf(store.name, locale)}
              </Link>
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="font-extrabold tabular-nums text-[#0F2320]">
                {formatSar(product.priceHalalas, locale)}
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-600 tabular-nums">
                <StarIcon className="size-3 fill-amber-400 text-amber-500" />
                {formatNumber(store.rating, locale, 1)}
              </span>
            </div>
            <div className="mt-2.5 w-32">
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
