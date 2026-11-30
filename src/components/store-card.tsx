"use client";

import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { storeCoverImage } from "@/lib/store-photos";
import { textOf } from "@/lib/text";
import type { Store } from "@/lib/types";
import { useAppLocale } from "@/components/use-app-locale";
import { ClockIcon, PinIcon, StarIcon, StoreIcon } from "@/components/icons";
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
  const awningBg = variant === "mint" ? "bg-[#D8F3DC]" : "bg-[#FDEBC8]";
  const badgeBg = variant === "mint" ? "bg-[#0B3B36] text-[#A5E838]" : "bg-[#9A3412] text-[#FDEBC8]";

  return (
    <Link
      href={`/stores/${store.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAEFEA] bg-white shadow-[0_2px_10px_rgba(11,59,54,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B9D4CA] hover:shadow-md"
    >
      {/* Signature Scalloped Shop Awning Top */}
      <div className={`relative h-10 w-full ${awningBg}`}>
        <div className="awning-scallops absolute inset-x-0 bottom-0 h-3" aria-hidden="true" />
      </div>

      <div className="relative -mt-6 flex flex-1 flex-col items-center px-3.5 pb-4 text-center">
        {/* Store Emblem Thumbnail */}
        <div className="relative size-12 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm">
          <img
            src={storeCoverImage(store.id)}
            alt={textOf(store.name, locale)}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <h3 className="mt-2 line-clamp-1 text-sm font-bold text-[#0F2320] group-hover:text-[#14532D]">
          {textOf(store.name, locale)}
        </h3>

        <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-medium text-[#5C6B67]">
          <PinIcon className="size-3 shrink-0 text-[#14532D]" />
          <span className="truncate">{textOf(store.area, locale)}</span>
        </p>

        <div className="mt-3 flex w-full items-center justify-between border-t border-[#F0F2F0] pt-2.5 text-[11px]">
          <span className="inline-flex items-center gap-1 font-bold text-[#0F2320]">
            <StarIcon className="size-3 fill-amber-400 text-amber-500" />
            <span>{formatNumber(store.rating, locale, 1)}</span>
          </span>

          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${badgeBg}`}>
            <ClockIcon className="size-2.5" />
            <span>{formatNumber(store.deliveryMinMinutes, locale)}m</span>
          </span>

          <span className={`inline-flex items-center gap-1 font-bold ${store.isOpen ? "text-[#16A34A]" : "text-slate-400"}`}>
            <StoreIcon className="size-3" />
            <span>{store.isOpen ? t("open") : t("closed")}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
