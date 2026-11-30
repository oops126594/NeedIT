"use client";

import { Link } from "@/i18n/navigation";
import { useShop } from "@/components/shop-provider";
import { SearchIcon } from "@/components/icons";
import { useTranslations } from "next-intl";

export function RecentSearches() {
  const t = useTranslations("Home");
  const { ready, shop } = useShop();
  if (!ready || shop.recentSearches.length === 0) return null;

  return (
    <section className="flex flex-col gap-2.5">
      <h2 className="text-xs font-bold uppercase tracking-wider text-muted">{t("recent")}</h2>
      <ul className="flex flex-wrap gap-2">
        {shop.recentSearches.map((query) => (
          <li key={query}>
            <Link
              href={`/search?q=${encodeURIComponent(query)}`}
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0F2320] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B3B36] hover:bg-[#ECFDF3] hover:text-[#14532D] active:scale-95"
            >
              <SearchIcon className="size-3 text-[#5C6B67] transition-colors group-hover:text-[#14532D]" />
              <span>{query}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
