"use client";

import { useState } from "react";
import { productImage } from "@/lib/photos";
import { ProductImage } from "@/components/product-image";
import { ClockIcon, CloseIcon, SearchIcon } from "@/components/icons";
import type { CategoryId } from "@/lib/types";

export function ProductImageGallery({
  productId,
  categoryId,
  imageUrl,
  productName,
  deliveryMinutes,
  locale,
}: {
  productId: string;
  categoryId: CategoryId;
  imageUrl?: string | null;
  productName: string;
  deliveryMinutes: number;
  locale: "ar" | "en";
}) {
  const isAr = locale === "ar";
  const primaryImg = productImage(productId, categoryId, imageUrl);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-6">
        {primaryImg ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="size-full cursor-zoom-in"
            title={isAr ? "انقر للتكبير" : "Click to enlarge"}
          >
            <ProductImage
              productId={productId}
              categoryId={categoryId}
              imageUrl={imageUrl}
              alt={productName}
              loading="eager"
              className="size-full object-contain product-shadow-lg transition-transform duration-300 ease-out group-hover:scale-105"
            />
          </button>
        ) : (
          <ProductImage
            productId={productId}
            categoryId={categoryId}
            imageUrl={imageUrl}
            alt={productName}
            loading="eager"
          />
        )}

        <span className="absolute end-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-3 py-1 text-xs font-bold text-[#14532D]">
          <ClockIcon className="size-3.5 text-[#14532D]" />
          <span>{deliveryMinutes}m</span>
        </span>

        {primaryImg ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute start-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-bold text-[#14532D] shadow-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
          >
            <SearchIcon className="size-3.5" />
            <span>{isAr ? "تكبير" : "Zoom"}</span>
          </button>
        ) : null}
      </div>

      {lightboxOpen && primaryImg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14532D]/80 backdrop-blur-xs p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-[90vw] rounded-3xl bg-white p-6 shadow-2xl flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute end-4 top-4 flex size-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] text-[#14532D] hover:bg-[#22C55E] hover:text-white"
              aria-label={isAr ? "إغلاق" : "Close"}
            >
              <CloseIcon className="size-4" />
            </button>

            <ProductImage
              productId={productId}
              categoryId={categoryId}
              imageUrl={imageUrl}
              alt={productName}
              loading="eager"
              className="max-h-[72vh] w-auto max-w-full object-contain rounded-2xl"
            />

            <div className="mt-3 flex items-center justify-between w-full border-t border-[#E5E7EB] pt-3 text-xs text-[#5C6B67]">
              <span className="font-bold text-[#0F2320]">{productName}</span>
              <span>1 / 1</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
