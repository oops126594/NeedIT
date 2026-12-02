"use client";

import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { storeCoverImage } from "@/lib/store-photos";
import { textOf } from "@/lib/text";
import type { Store } from "@/lib/types";
import { useAppLocale } from "@/components/use-app-locale";
import { ClockIcon, PinIcon, StarIcon } from "@/components/icons";
import { useTranslations } from "next-intl";

export function StoreCard({
  store,
  variant = "cream",
}: {
  store: Store;
  variant?: "cream" | "mint";
}) {
  const locale = useAppLocale();
  const t = useTranslations("Common");
  const topTint =
    variant === "mint"
      ? "from-[#14532D] to-[#166534]"
      : "from-[#0F3F22] to-[#14532D]";

  return (
    <Link
      href={`/stores/${store.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_4px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md"
    >
      {/* Structured Executive Merchant Header */}
      <div className={`relative h-14 w-full bg-gradient-to-r ${topTint} px-3.5 pt-2.5 flex items-start justify-end`}>
        <span
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
            store.isOpen
              ? "bg-white/15 text-emerald-100 border border-white/20"
              : "bg-black/25 text-white/75"
          }`}
        >
          <span className={`size-1.5 rounded-full ${store.isOpen ? "bg-[#22C55E]" : "bg-slate-400"}`} />
          <span>{store.isOpen ? t("open") : t("closed")}</span>
        </span>
      </div>

      <div className="relative -mt-7 flex flex-1 flex-col px-4 pb-4">
        {/* Framed Store Photo Emblem */}
        <div className="relative size-14 overflow-hidden rounded-xl border-2 border-white bg-white shadow-sm">
          <img
            src={storeCoverImage(store.id)}
            alt={textOf(store.name, locale)}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-2.5 line-clamp-1 text-sm font-bold text-[#0F2320] group-hover:text-[#14532D]">
          {textOf(store.name, locale)}
        </h3>

        <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#5C6B67]">
          <PinIcon className="size-3.5 shrink-0" />
          <span className="truncate">{textOf(store.area, locale)}</span>
        </p>

        <div className="mt-3.5 flex w-full items-center justify-between border-t border-[#E5E7EB] pt-2.5 text-xs">
          <span className="inline-flex items-center gap-1 font-bold text-[#0F2320]">
            <StarIcon className="size-3.5" />
            <span>{formatNumber(store.rating, locale, 1)}</span>
          </span>

          <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-[#F5F7F5] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
            <ClockIcon className="size-3" />
            <span>{formatNumber(store.deliveryMinMinutes, locale)}m</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
