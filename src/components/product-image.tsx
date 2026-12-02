"use client";

import { useState } from "react";
import { CategoryIcon } from "@/components/icons";
import { productImage } from "@/lib/photos";
import type { CategoryId } from "@/lib/types";
import { useAppLocale } from "@/components/use-app-locale";

export function ProductImage({
  productId,
  categoryId,
  imageUrl,
  src,
  alt,
  className = "size-full object-contain",
  compact = false,
  loading = "lazy",
}: {
  productId?: string;
  categoryId?: CategoryId;
  imageUrl?: string | null;
  src?: string | null;
  alt: string;
  className?: string;
  compact?: boolean;
  loading?: "eager" | "lazy";
}) {
  const locale = useAppLocale();
  const [broken, setBroken] = useState(false);

  const resolvedSrc =
    src !== undefined
      ? src?.trim() || null
      : productId
        ? productImage(productId, categoryId, imageUrl)
        : imageUrl?.trim() || null;

  if (!resolvedSrc || broken) {
    return (
      <div
        role="img"
        aria-label={alt || (locale === "ar" ? "لا توجد صورة للمنتج" : "No product photo available")}
        className="flex size-full flex-col items-center justify-center gap-1.5 rounded-[inherit] bg-[#F3F6F3] p-2 text-center select-none"
      >
        <span
          className={`flex items-center justify-center rounded-xl bg-white text-[#64748B] border border-[#E5E7EB] ${
            compact ? "size-7" : "size-11"
          }`}
        >
          <CategoryIcon id={categoryId ?? "home"} className={compact ? "size-4" : "size-5"} />
        </span>
        {!compact && (
          <span className="max-w-[90%] truncate text-[10px] font-semibold text-[#64748B]">
            {locale === "ar" ? "الصورة قيد التحديث" : "Photo pending"}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setBroken(true)}
    />
  );
}
