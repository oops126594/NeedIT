"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { HelpIcon, LightningIcon, ShieldCheckIcon, StoreIcon } from "@/components/icons";
import { useAppLocale } from "@/components/use-app-locale";
import { STOCKED_CATEGORY_IDS } from "@/lib/catalog";

const FOOTER_YEAR = 2026;

export function StorefrontFooter() {
  const t = useTranslations("Footer");
  const catT = useTranslations("Categories");
  const navT = useTranslations("Nav");
  const locale = useAppLocale();
  const pathname = usePathname();
  const router = useRouter();
  const isAr = locale === "ar";
  const nextLocale: AppLocale = isAr ? "en" : "ar";

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_SUPPORT ?? "966500000000";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    isAr ? "مرحباً فريق دعم NeedIT السعودية" : "Hello NeedIT Saudi Arabia Support",
  )}`;

  const usefulColumns = [
    [
      { href: "/", label: t("usefulHome") },
      { href: "/privacy", label: t("privacyPolicy") },
      { href: "/terms", label: t("termsOfService") },
      { href: "/returns", label: t("refundPolicy") },
      { href: "/support", label: t("usefulSupport") },
      { href: "/account", label: t("usefulAccount") },
    ],
    [
      { href: "/merchant", label: t("usefulMerchant") },
      { href: "/courier", label: t("usefulCourier") },
      { href: "/stores", label: t("usefulStores") },
      { href: "/instant", label: t("usefulInstant") },
      { href: "/orders", label: t("usefulOrders") },
      { href: "/admin", label: t("usefulAdmin") },
    ],
    [
      { href: "/services/delivery", label: t("usefulDelivery") },
      { href: "/services/fuel", label: t("usefulFuel") },
      { href: "/search", label: t("usefulSearch") },
      { href: "/cart", label: t("usefulCart") },
      { href: "/checkout", label: t("usefulCheckout") },
      { href: whatsappUrl, label: t("usefulWhatsapp"), external: true },
    ],
  ] as const;

  return (
    <footer className="mt-8 border-t border-[#E5E7EB] bg-white pb-24 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Directory Columns (Blinkit-inspired Useful Links + All Stocked Categories) */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Useful Links */}
          <div className="lg:col-span-4">
            <h2 className="text-[15px] font-bold text-[#0F2320]">
              {t("usefulLinksTitle")}
            </h2>
            <nav
              aria-label={t("usefulLinksTitle")}
              className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3"
            >
              {usefulColumns.map((column, colIdx) => (
                <ul key={colIdx} className="space-y-2.5 text-[13px]">
                  {column.map((item) => (
                    <li key={item.href}>
                      {"external" in item && item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#5C6B67] transition-colors hover:text-[#14532D]"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="font-medium text-[#5C6B67] transition-colors hover:text-[#14532D]"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </nav>
          </div>

          {/* Categories Directory */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline gap-3.5">
              <h2 className="text-[15px] font-bold text-[#0F2320]">
                {t("allCategoriesTitle")}
              </h2>
              <Link
                href="/categories"
                className="text-[13px] font-semibold text-[#16A34A] transition-colors hover:text-[#14532D] hover:underline"
              >
                {t("seeAll")}
              </Link>
            </div>
            <nav
              aria-label={t("allCategoriesTitle")}
              className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] sm:grid-cols-3 sm:gap-x-8"
            >
              {STOCKED_CATEGORY_IDS.map((categoryId) => (
                <Link
                  key={categoryId}
                  href={`/categories/${categoryId}`}
                  className="font-medium leading-snug text-[#5C6B67] transition-colors hover:text-[#14532D]"
                >
                  {catT(categoryId)}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Neutral Meta & Action Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl bg-[#F8FAF9] px-5 py-4 lg:flex-row">
          <div className="flex flex-col items-center gap-0.5 text-center text-xs text-[#64748B] lg:items-start lg:text-start">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-[#0F2320] hover:text-[#14532D]">
              <Image src="/mark.png" alt="NEEDIT" width={20} height={20} className="size-5 rounded-sm" />
              <span>{t("copyrightBar", { year: FOOTER_YEAR })}</span>
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-x-2 text-[11px] lg:justify-start">
              <span>{t("crNumber")}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>{t("vatNumber")}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <span className="text-xs font-bold text-[#475569]">{t("shopInstantLabel")}</span>
            <Link
              href="/instant"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#111827] px-3 text-[11px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#14532D]"
            >
              <LightningIcon className="size-3.5 text-[#FDE68A]" />
              <span>{t("pillExpress")}</span>
            </Link>
            <Link
              href="/support"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#111827] px-3 text-[11px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#14532D]"
            >
              <ShieldCheckIcon className="size-3.5 text-[#86EFAC]" />
              <span>{t("pillCod")}</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                const query = window.location.search;
                router.replace(query ? `${pathname}${query}` : pathname, { locale: nextLocale });
              }}
              aria-label={`${navT("language")}: ${nextLocale === "en" ? "English" : "العربية"}`}
              className="inline-flex h-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-[11px] font-bold text-[#0F2320] whitespace-nowrap transition-colors hover:bg-[#F5F7F5]"
            >
              {nextLocale === "en" ? "EN" : "عربي"}
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/stores"
              aria-label={t("usefulStores")}
              title={t("usefulStores")}
              className="flex size-9 items-center justify-center rounded-full bg-[#111827] text-white transition-colors hover:bg-[#14532D]"
            >
              <StoreIcon className="size-4" />
            </Link>
            <Link
              href="/services/delivery"
              aria-label={t("usefulDelivery")}
              title={t("usefulDelivery")}
              className="flex size-9 items-center justify-center rounded-full bg-[#111827] text-white transition-colors hover:bg-[#14532D]"
            >
              <LightningIcon className="size-4" />
            </Link>
            <Link
              href="/support"
              aria-label={t("usefulSupport")}
              title={t("usefulSupport")}
              className="flex size-9 items-center justify-center rounded-full bg-[#111827] text-white transition-colors hover:bg-[#14532D]"
            >
              <HelpIcon className="size-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("usefulWhatsapp")}
              title={t("usefulWhatsapp")}
              className="flex size-9 items-center justify-center rounded-full bg-[#111827] text-white transition-colors hover:bg-[#14532D]"
            >
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.1c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1a16.4 16.4 0 0 1-1.7-.6c-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.2.3-.1.5.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.2.1.4 0 .6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.8c.2.1.4.2.5.3.1.2.1.8-.1 1.4Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Storefront Authenticity Note */}
        <p className="mt-5 text-[12px] leading-relaxed text-[#64748B]">
          {t("disclaimer")}
        </p>
      </div>
    </footer>
  );
}
