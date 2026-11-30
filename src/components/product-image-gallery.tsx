"use client";

import { useState } from "react";
import { productImage, categoryImage } from "@/lib/photos";
import { ClockIcon, CloseIcon, SearchIcon } from "@/components/icons";
import type { CategoryId } from "@/lib/types";

type GalleryImage = {
  src: string;
  label: { en: string; ar: string };
};

export function ProductImageGallery({
  productId,
  categoryId,
  productName,
  deliveryMinutes,
  locale,
}: {
  productId: string;
  categoryId: CategoryId;
  productName: string;
  deliveryMinutes: number;
  locale: "ar" | "en";
}) {
  const isAr = locale === "ar";
  const primaryImg = productImage(productId, categoryId);
  const contextImg = categoryImage(categoryId);

  const images: GalleryImage[] = [
    { src: primaryImg, label: { en: "Product View", ar: "عرض المنتج" } },
    { src: contextImg, label: { en: "Category", ar: "القسم" } },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-6">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="size-full cursor-zoom-in"
          title={isAr ? "انقر للتكبير" : "Click to enlarge"}
        >
          <img
            src={images[activeIndex].src}
            alt={productName}
            className="size-full object-contain product-shadow-lg transition-transform duration-300 ease-out group-hover:scale-105"
          />
        </button>

        <span className="absolute end-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-3 py-1 text-xs font-bold text-[#0B3B36]">
          <ClockIcon className="size-3.5 text-[#14532D]" />
          <span>{deliveryMinutes}m</span>
        </span>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute start-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-bold text-[#0B3B36] shadow-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <SearchIcon className="size-3.5" />
          <span>{isAr ? "تكبير" : "Zoom"}</span>
        </button>
      </div>

      {images.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {images.map((img, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative size-16 sm:size-20 shrink-0 overflow-hidden rounded-2xl border p-1.5 transition-all ${
                  isSelected
                    ? "border-[#0B3B36] ring-2 ring-[#A5E838] bg-white"
                    : "border-[#E5E7EB] bg-[#F5F7F5] hover:border-[#0B3B36]/40"
                }`}
              >
                <img src={img.src} alt="" className="size-full object-contain rounded-lg" />
              </button>
            );
          })}
        </div>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B3B36]/80 backdrop-blur-xs p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-[90vw] rounded-3xl bg-white p-6 shadow-2xl flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute end-4 top-4 flex size-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] text-[#0B3B36] hover:bg-[#A5E838]"
              aria-label={isAr ? "إغلاق" : "Close"}
            >
              <CloseIcon className="size-4" />
            </button>

            <img
              src={images[activeIndex].src}
              alt={productName}
              className="max-h-[72vh] w-auto max-w-full object-contain rounded-2xl"
            />

            <div className="mt-3 flex items-center justify-between w-full border-t border-[#E5E7EB] pt-3 text-xs text-[#5C6B67]">
              <span className="font-bold text-[#0F2320]">{productName}</span>
              <span>
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
