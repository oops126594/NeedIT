import { CommercialMarketplace } from "@/components/commercial-marketplace";
import { resolveLocale } from "@/lib/locale";
import { storefrontCampaign } from "@/lib/offer-calendar";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "NEEDIT Instant Mart — 15-Minute Groceries, Tech & Essentials",
  description: "Top-tier instant commercial marketplace all over Saudi Arabia with 20 categories and 100+ isolated commercial products.",
};

export default async function InstantMartPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  await connection();
  const winter = Boolean(storefrontCampaign());
  const t = await getTranslations({ locale, namespace: "Common" });

  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <div data-winter={winter ? "banner" : undefined} className="flex min-h-44 items-center rounded-2xl bg-[#14532D] p-6 text-sm font-semibold text-white" role="status">
          {t("loading")}
        </div>
      </div>
    }>
      <CommercialMarketplace winter={winter} />
    </Suspense>
  );
}
