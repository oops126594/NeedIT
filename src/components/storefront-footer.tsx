"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { LocaleSwitch } from "@/components/app-shell";
import { BagIcon, LightningIcon, PinIcon, ShieldCheckIcon } from "@/components/icons";

export function StorefrontFooter() {
  const t = useTranslations("Footer");
  const catT = useTranslations("Categories");
  const currentYear = new Date().getFullYear();

  const popularCategories = [
    { id: "groceries", label: catT("groceries") },
    { id: "bakery", label: catT("bakery") },
    { id: "beverages", label: catT("beverages") },
    { id: "coffee", label: catT("coffee") },
    { id: "tech", label: catT("tech") },
    { id: "perfume", label: catT("perfume") },
    { id: "pharmacy", label: catT("pharmacy") },
    { id: "home", label: catT("home") },
  ];

  return (
    <footer className="mt-14 border-t border-[#E5E7EB] bg-white">
      {/* Top Value Strip */}
      <div className="border-b border-[#E5E7EB] bg-[#F5F7F5] py-7">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#14532D] text-[#FDE68A]">
                <LightningIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#0F2320]">15m Delivery</p>
                <p className="text-[11px] text-[#5C6B67]">Rapid Riyadh dispatch</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#14532D] text-[#FDE68A]">
                <ShieldCheckIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#0F2320]">100% Authentic</p>
                <p className="text-[11px] text-[#5C6B67]">Verified neighborhood shops</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#14532D] text-[#FDE68A]">
                <BagIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#0F2320]">Pay on Delivery</p>
                <p className="text-[11px] text-[#5C6B67]">Cash or Mada at arrival</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#14532D] text-[#FDE68A]">
                <PinIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#0F2320]">Live Courier Map</p>
                <p className="text-[11px] text-[#5C6B67]">Track every order live</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 transition hover:opacity-90">
              <Image src="/logo.png" alt="NEEDIT" width={140} height={44} className="h-9 w-auto" />
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#5C6B67]">
              {t("tagline")}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#14532D]/20 bg-[#ECFDF3] px-3 py-1 text-xs font-bold text-[#14532D]">
              <span className="size-1.5 rounded-full bg-[#22C55E]" />
              <span>{t("riyadhLive")}</span>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {t("securePayments")}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="flex h-7 items-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-3 text-[11px] font-bold text-[#14532D]">
                  Cash on Delivery (COD)
                </span>
                <span className="flex h-7 items-center rounded-full border border-[#E5E7EB] bg-white px-3 text-[11px] font-semibold text-slate-600">
                  Mada POS at arrival
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2320]">
              {t("categoriesTitle")}
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              {popularCategories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.id}`} className="text-[#5C6B67] transition hover:text-[#14532D]">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2320]">
              {t("servicesTitle")}
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <Link href="/stores" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  Riyadh Stores
                </Link>
              </li>
              <li>
                <Link href="/services/delivery" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("deliveryService")}
                </Link>
              </li>
              <li>
                <Link href="/services/fuel" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("fuelService")}
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("homeService")}
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/courier" className="font-bold text-[#14532D] hover:underline">
                  {t("courierPartner")} →
                </Link>
              </li>
              <li>
                <Link href="/merchant" className="font-bold text-[#0F2320] hover:underline">
                  {t("merchantPartner")} →
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-slate-500 hover:text-[#0F2320]">
                  {t("adminPortal")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2320]">
              {t("supportTitle")}
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <Link href="/support" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("helpCenter")}
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_SUPPORT ?? "966500000000"}?text=${encodeURIComponent("Hello NEEDIT Riyadh Support")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5C6B67] transition hover:text-[#14532D] flex items-center gap-1.5"
                >
                  <span className="size-1.5 rounded-full bg-[#22C55E]" />
                  {t("liveChat")}
                </a>
              </li>
              <li>
                <Link href="/privacy" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("termsOfService")}
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-[#5C6B67] transition hover:text-[#14532D]">
                  {t("refundPolicy")}
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-slate-500">
                <span className="block">{t("crNumber")}</span>
                <span className="block">{t("vatNumber")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row">
          <p className="text-[11px] text-slate-500">
            {t("copyright", { year: currentYear })}
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-3 py-1 text-[11px] font-semibold text-[#14532D]">
              Riyadh, Saudi Arabia
            </span>
            <LocaleSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
}
