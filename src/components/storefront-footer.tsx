"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { LocaleSwitch } from "@/components/app-shell";

export function StorefrontFooter() {
  const t = useTranslations("Footer");
  const catT = useTranslations("Categories");
  const currentYear = new Date().getFullYear();

  const popularCategories = [
    { id: "tech", label: catT("tech") },
    { id: "coffee", label: catT("coffee") },
    { id: "perfume", label: catT("perfume") },
    { id: "gaming", label: catT("gaming") },
    { id: "sweets", label: catT("sweets") },
    { id: "supplements", label: catT("supplements") },
    { id: "home", label: catT("home") },
    { id: "gifts", label: catT("gifts") },
  ];

  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/80 backdrop-blur-md">
      {/* Top Value Banner */}
      <div className="border-b border-slate-200/60 bg-gradient-to-r from-slate-50 via-white to-slate-50 py-8">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-rose-50 text-xl text-accent-text shadow-xs">
                ⚡
              </span>
              <div>
                <p className="text-xs font-black text-slate-900">15–25m Delivery</p>
                <p className="text-[11px] text-muted">Lightning fast in Riyadh</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-xl text-emerald-600 shadow-xs">
                🛡️
              </span>
              <div>
                <p className="text-xs font-black text-slate-900">100% Authentic</p>
                <p className="text-[11px] text-muted">Verified local shops</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-amber-50 text-xl text-amber-600 shadow-xs">
                💳
              </span>
              <div>
                <p className="text-xs font-black text-slate-900">Mada & Apple Pay</p>
                <p className="text-[11px] text-muted">Or Cash on Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-600 shadow-xs">
                📍
              </span>
              <div>
                <p className="text-xs font-black text-slate-900">Live GPS Tracking</p>
                <p className="text-[11px] text-muted">Follow your courier live</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block transition hover:opacity-90">
              <Image src="/logo.png" alt="NEEDIT" width={140} height={44} className="h-10 w-auto" />
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-600">
              {t("tagline")}
            </p>

            {/* Riyadh Live Status Badge */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3 py-1 text-xs font-bold text-emerald-800">
              <span className="relative flex size-2 items-center justify-center">
                <span className="animate-ping absolute size-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative size-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>{t("riyadhLive")}</span>
            </div>

            {/* Payment Method Badges */}
            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                {t("securePayments")}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="flex h-7 items-center rounded-md border border-slate-200/80 bg-white px-2 text-[11px] font-black tracking-wider text-slate-800 shadow-2xs">
                  mada
                </span>
                <span className="flex h-7 items-center rounded-md border border-slate-200/80 bg-white px-2 text-[11px] font-bold text-slate-800 shadow-2xs">
                  Apple Pay
                </span>
                <span className="flex h-7 items-center rounded-md border border-slate-200/80 bg-white px-2 text-[11px] font-bold text-blue-700 shadow-2xs">
                  VISA
                </span>
                <span className="flex h-7 items-center rounded-md border border-slate-200/80 bg-white px-2 text-[11px] font-bold text-red-600 shadow-2xs">
                  Mastercard
                </span>
                <span className="flex h-7 items-center rounded-md border border-slate-200/80 bg-white px-2 text-[11px] font-bold text-emerald-700 shadow-2xs">
                  Cash on Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              {t("categoriesTitle")}
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              {popularCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.id}`}
                    className="text-slate-600 transition hover:text-accent-text"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              {t("servicesTitle")}
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <Link href="/services/delivery" className="text-slate-600 transition hover:text-accent-text">
                  {t("deliveryService")}
                </Link>
              </li>
              <li>
                <Link href="/services/fuel" className="text-slate-600 transition hover:text-accent-text">
                  {t("fuelService")}
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-slate-600 transition hover:text-accent-text">
                  {t("homeService")}
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/courier" className="font-bold text-accent-text hover:underline">
                  {t("courierPartner")} →
                </Link>
              </li>
              <li>
                <Link href="/merchant" className="font-bold text-slate-800 hover:underline">
                  {t("merchantPartner")} →
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-muted hover:text-slate-800">
                  {t("adminPortal")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              {t("supportTitle")}
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <Link href="/support" className="text-slate-600 transition hover:text-accent-text">
                  {t("helpCenter")}
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_SUPPORT ?? "966500000000"}?text=${encodeURIComponent("Hello NEEDIT Riyadh Support")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 transition hover:text-accent-text flex items-center gap-1.5"
                >
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  {t("liveChat")}
                </a>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-600 transition hover:text-accent-text">
                  {t("privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-600 transition hover:text-accent-text">
                  {t("termsOfService")}
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-slate-600 transition hover:text-accent-text">
                  {t("refundPolicy")}
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-muted">
                <span className="block">{t("crNumber")}</span>
                <span className="block">{t("vatNumber")}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row">
          <p className="text-[11px] text-muted">
            {t("copyright", { year: currentYear })}
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700">
              🇸🇦 Riyadh, KSA
            </span>
            <LocaleSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
}
