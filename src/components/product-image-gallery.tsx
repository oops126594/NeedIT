"use client";

import { useState } from "react";
import { productImage, categoryImage } from "@/lib/photos";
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
    {
      src: primaryImg,
      label: { en: "Studio View", ar: "عرض الاستوديو" },
    },
    {
      src: contextImg,
      label: { en: "Category Context", ar: "سياق القسم" },
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      {/* Main Image Stage */}
      <div className="group relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-gradient-to-b from-[#faf9f6] via-[#f7f6f2] to-[#f0efe9] p-6 sm:p-8 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04]">
        {/* Subtle ground shadow */}
        <span
          className="absolute bottom-8 left-1/4 h-8 w-1/2 rounded-full bg-slate-900/10 blur-2xl transition-transform duration-500 group-hover:scale-110"
          aria-hidden="true"
        />

        {/* Clickable Image to open Lightbox */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative aspect-square w-full cursor-zoom-in"
          title={isAr ? "انقر للتكبير" : "Click to enlarge"}
        >
          <img
            src={images[activeIndex].src}
            alt={productName}
            className="size-full object-contain p-2 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </button>

        {/* Top-end Delivery Time Badge */}
        <span className="absolute end-4 top-4 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-xs font-black text-slate-800 shadow-xs backdrop-blur-md">
          ⚡ {deliveryMinutes}m delivery
        </span>

        {/* Zoom Hint Button */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute start-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-[11px] font-bold text-slate-700 shadow-xs backdrop-blur-md opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <span>🔍</span>
          <span>{isAr ? "تكبير" : "Zoom"}</span>
        </button>
      </div>

      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {images.map((img, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex size-16 sm:size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border transition-all ${
                  isSelected
                    ? "border-accent ring-2 ring-accent/30 shadow-xs scale-102 bg-white"
                    : "border-slate-200/80 bg-slate-50 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <img
                  src={img.src}
                  alt=""
                  className="size-full object-contain p-1.5 transition-transform group-hover:scale-110"
                />
                <span
                  className={`absolute inset-x-0 bottom-0 py-0.5 text-[8px] font-bold text-center truncate ${
                    isSelected ? "bg-accent text-white" : "bg-black/40 text-white backdrop-blur-xs"
                  }`}
                >
                  {isAr ? img.label.ar : img.label.en}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-[90vw] rounded-3xl bg-white p-6 shadow-2xl flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute end-4 top-4 flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition text-lg font-bold"
              aria-label={isAr ? "إغلاق" : "Close"}
            >
              ✕
            </button>

            <img
              src={images[activeIndex].src}
              alt={productName}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl"
            />

            <div className="mt-4 flex items-center justify-between w-full border-t border-slate-100 pt-3 text-xs text-slate-600">
              <span className="font-bold text-slate-900">{productName}</span>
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
