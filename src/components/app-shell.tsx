"use client";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { formatTime } from "@/lib/format";
import { getLocation, type LocationId } from "@/lib/locations";
import { MapPicker } from "@/components/map-picker";
import { productImage } from "@/lib/photos";
import { textOf } from "@/lib/text";
import type { AppNotification } from "@/lib/types";
import type { AppLocale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { SearchForm } from "@/components/search-form";
import { BagIcon, BellIcon, CartIcon, ChevronDownIcon, CloseIcon, HelpIcon, HomeIcon, LeafIcon, PinIcon, UserIcon } from "@/components/icons";
import { useShop } from "@/components/shop-provider";
import { useAppLocale } from "@/components/use-app-locale";
import { useOrderAlerts, type AlertPermission } from "@/components/use-order-alerts";
import Image from "next/image";
import NextLink from "next/link";
import { CelebrationLayer } from "@/components/celebration-layer";
import { PointerGlow } from "@/components/pointer-glow";
import { AnnouncementBar } from "@/components/announcement-bar";
import { StorefrontFooter } from "@/components/storefront-footer";

const iconButtonClass =
  "relative inline-flex size-10 items-center justify-center rounded-xl border border-transparent text-slate-600 transition-all duration-200 hover:border-slate-200 hover:bg-slate-100/80 hover:text-slate-900 active:scale-95";

export function LocaleSwitch({ className }: { className?: string }) {
  const locale = useAppLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Nav");
  const next: AppLocale = locale === "ar" ? "en" : "ar";
  const label = next === "en" ? "EN" : "عربي";

  return (
    <button
      type="button"
      className={
        className ??
        "inline-flex h-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 text-xs font-bold uppercase tracking-wider text-slate-700 transition-all hover:border-slate-300 hover:bg-white hover:text-slate-900 active:scale-95"
      }
      aria-label={`${t("language")}: ${next === "en" ? "English" : "العربية"}`}
      onClick={() => {
        const query = window.location.search;
        router.replace(query ? `${pathname}${query}` : pathname, { locale: next });
      }}
    >
      {label}
    </button>
  );
}

export function LanguageChoices() {
  const locale = useAppLocale();
  const pathname = usePathname();
  const router = useRouter();

  function choose(next: AppLocale) {
    if (next === locale) return;
    const query = window.location.search;
    router.replace(query ? `${pathname}${query}` : pathname, { locale: next });
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {(
        [
          ["ar", "العربية"],
          ["en", "English"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={locale === id}
          onClick={() => choose(id)}
          className={`min-h-12 rounded-full border text-sm font-semibold ${
            locale === id ? "border-accent bg-accent-soft text-accent-text" : "border-line bg-card"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function LocationChoices({ onChosen }: { onChosen?: () => void }) {
  const t = useTranslations("Home");
  const { locationId, place, setPlace } = useShop();
  const preset = getLocation(locationId);
  const initial = place ?? { lat: preset.lat, lng: preset.lng };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-muted">{t("locationHelp")}</p>
      <MapPicker
        initial={initial}
        onChoose={(next) => {
          setPlace(next);
          onChosen?.();
        }}
      />
    </div>
  );
}

function MobileStatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`hidden sm:flex h-9 w-full shrink-0 items-center justify-between px-6 text-xs font-bold select-none ${
        dark ? "bg-slate-950 text-slate-400 border-b border-white/5" : "bg-white text-slate-700 border-b border-slate-100"
      }`}
    >
      <span className="font-semibold tracking-tight text-[11px]">9:41</span>
      <div className="flex items-center gap-2 text-[11px]">
        <span>5G</span>
        <span>📶</span>
        <span>100% 🔋</span>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const t = useTranslations("Nav");
  const tCommon = useTranslations("Common");
  const tHome = useTranslations("Home");
  const tToast = useTranslations("Toast");
  const tNotes = useTranslations("Notifications");
  const tOrder = useTranslations("Order");
  const locale = useAppLocale();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  const { cartCount, locationId, place, toast, shop, ready, markNotificationsRead } = useShop();
  const alerts = useOrderAlerts(shop.notifications, locale);
  const [panel, setPanel] = useState<"location" | "notifications" | null>(null);
  const location = getLocation(locationId);

  useEffect(() => {
    const timer = window.setTimeout(() => setPanel(null), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!panel) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setPanel(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  if (pathname.startsWith("/admin")) {
    return <AdminShell>{children}</AdminShell>;
  }

  if (pathname.startsWith("/courier")) {
    return <CourierShell>{children}</CourierShell>;
  }

  const tabs = [
    { href: "/", label: t("home"), icon: HomeIcon, active: pathname === "/" },
    { href: "/orders", label: t("orders"), icon: BagIcon, active: pathname.startsWith("/orders") },
    { href: "/support", label: t("support"), icon: HelpIcon, active: pathname.startsWith("/support") },
    { href: "/account", label: t("account"), icon: UserIcon, active: pathname.startsWith("/account") },
  ] as const;

  return (
    <div className="min-h-dvh bg-slate-900/90 sm:py-6 flex justify-center">
      <div className="w-full max-w-[430px] min-h-dvh bg-[#f8fafc] text-slate-900 shadow-2xl relative sm:rounded-[2.5rem] sm:border sm:border-slate-800/80 overflow-hidden flex flex-col">
        <PointerGlow />
        <CelebrationLayer />
        <MobileStatusBar />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          {tCommon("skip")}
        </a>
        <AnnouncementBar />
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 shadow-[0_2px_12px_-2px_rgba(0,0,0,0.04)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <Link
              href="/"
              dir="ltr"
              aria-label={t("home")}
              className="group inline-flex shrink-0 items-center rounded-2xl transition duration-200 active:scale-95 cursor-pointer"
            >
              <Image src="/logo.png" alt="NEEDIT" width={110} height={36} priority className="h-8 w-auto drop-shadow-sm pointer-events-none" />
            </Link>

            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-start transition hover:bg-white hover:shadow-2xs"
              aria-expanded={panel === "location"}
              onClick={() => setPanel((current) => (current === "location" ? null : "location"))}
            >
              <span className="relative flex size-2 items-center justify-center">
                <span className="animate-radar absolute size-full rounded-full bg-emerald-400" />
                <span className="relative size-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="max-w-[100px] truncate text-[11px] font-bold text-slate-800">
                {place?.label?.split(",")[0] ?? textOf(location.name, locale)}
              </span>
              <ChevronDownIcon className={`size-3 text-muted transition-transform ${panel === "location" ? "rotate-180" : ""}`} />
            </button>

            <div className="flex items-center gap-1">
              <LocaleSwitch className="inline-flex h-8 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 px-2 text-[11px] font-bold text-slate-700 hover:bg-white" />
              <button
                type="button"
                className="relative inline-flex size-8 items-center justify-center rounded-lg border border-transparent text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95"
                aria-expanded={panel === "notifications"}
                aria-label={t("notifications")}
                onClick={() => {
                  setPanel((current) => (current === "notifications" ? null : "notifications"));
                  if (panel !== "notifications") {
                    markNotificationsRead();
                    alerts.markRead();
                  }
                }}
              >
                <BellIcon className="size-4" />
                {ready && alerts.unread > 0 ? (
                  <span className="animate-badge-pop absolute end-0.5 top-0.5 flex size-3.5 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-white shadow-xs">
                    {alerts.unread > 9 ? "9+" : alerts.unread}
                  </span>
                ) : null}
              </button>
              <Link
                href="/cart"
                className="relative inline-flex size-8 items-center justify-center rounded-lg bg-gradient-to-r from-accent to-[#ff5d4f] text-white shadow-sm shadow-accent/30 transition hover:-translate-y-0.5 active:scale-95"
                aria-label={t("cart")}
              >
                <CartIcon className="size-4" />
                {ready && cartCount > 0 ? (
                  <span className="animate-badge-pop absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full bg-slate-900 text-[10px] font-black text-white shadow-xs">
                    {cartCount}
                  </span>
                ) : null}
              </Link>
            </div>
          </div>
          {panel === "location" ? (
            <div className="animate-slide-down border-t border-slate-200/80 bg-white/95 px-4 py-4 shadow-xl backdrop-blur-2xl">
              <div className="mx-auto w-full">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-900">{tHome("locationLabel")}</p>
                  <button
                    type="button"
                    onClick={() => setPanel(null)}
                    className="rounded-lg p-1 text-muted transition hover:bg-slate-100 hover:text-slate-800"
                    aria-label="Close"
                  >
                    <CloseIcon className="size-4" />
                  </button>
                </div>
                <LocationChoices onChosen={() => setPanel(null)} />
              </div>
            </div>
          ) : null}
          {panel === "notifications" ? (
            <div className="animate-slide-down border-t border-slate-200/80 bg-white/95 px-4 py-4 shadow-xl backdrop-blur-2xl">
              <div className="mx-auto w-full">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-900">{tNotes("title")}</p>
                  <button
                    type="button"
                    onClick={() => setPanel(null)}
                    className="rounded-lg p-1 text-muted transition hover:bg-slate-100 hover:text-slate-800"
                    aria-label="Close"
                  >
                    <CloseIcon className="size-4" />
                  </button>
                </div>
                <AlertOptIn
                  signedIn={alerts.signedIn}
                  permission={alerts.permission}
                  pushReady={alerts.pushReady}
                  onEnable={() => void alerts.enable()}
                />
                {alerts.notes.length === 0 ? (
                  <p className="mt-4 text-center text-sm text-muted">{tNotes("empty")}</p>
                ) : (
                  <ul className="mt-3 flex max-h-80 flex-col gap-2 overflow-auto">
                    {alerts.notes.map((note) => (
                      <li key={note.id}>
                        <NotificationRow note={note} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : null}
        </header>
        <main id="content" className="w-full flex-1 px-3.5 pb-24 pt-3.5">
          {children}
        </main>
        <nav className="fixed bottom-3 inset-x-3 max-w-[406px] mx-auto z-40 flex items-center justify-around overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={tab.active ? "page" : undefined}
                className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition-all ${
                  tab.active
                    ? "bg-accent-soft text-accent-text"
                    : "text-muted hover:text-ink active:scale-95"
                }`}
              >
                <Icon className={`size-4.5 transition-transform ${tab.active ? "scale-110" : ""}`} />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
        {alerts.banner ? (
          <Link
            href={noteHref(alerts.banner)}
            onClick={alerts.dismiss}
            className="fixed inset-x-3 top-16 z-40 mx-auto max-w-[390px] flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-lg"
          >
            <img src="/mark.png" alt="" className="size-10 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">{noteTitle(alerts.banner, locale, tOrder)}</span>
              <span className="mt-0.5 block text-xs text-muted">{noteBody(alerts.banner, locale, tOrder)}</span>
            </span>
          </Link>
        ) : null}
        {toast ? (
          <p
            role="status"
            className="fixed inset-x-0 bottom-20 z-40 mx-auto w-fit rounded-full bg-ink px-4 py-2 text-xs font-bold text-card shadow-lg"
          >
            {tToast(toast)}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function CourierShell({ children }: { children: ReactNode }) {
  const locale = useAppLocale();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  async function logout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/account");
    router.refresh();
  }
  return (
    <div className="min-h-dvh bg-slate-900 sm:py-6 flex justify-center">
      <div className="w-full max-w-[430px] min-h-dvh bg-slate-950 text-white shadow-2xl relative sm:rounded-[2.5rem] sm:border sm:border-slate-800 overflow-hidden flex flex-col">
        <MobileStatusBar dark />
        <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
          <div className="flex h-13 items-center justify-between px-4">
            <div className="flex items-center gap-2.5">
              <Link href="/" dir="ltr" className="flex items-center gap-2 transition hover:opacity-80 cursor-pointer">
                <Image src="/mark.png" alt="" width={30} height={30} className="size-7 rounded-lg bg-white p-0.5 shadow-sm pointer-events-none" />
                <span className="text-sm font-black tracking-tight text-white">NEEDIT</span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                  Partner App
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-1.5">
              <LocaleSwitch className="inline-flex h-7 items-center rounded-lg border border-white/15 bg-white/5 px-2 text-[11px] font-bold text-white/80 hover:bg-white/10 transition" />
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => void logout()}
                className="h-7 rounded-lg border border-white/15 bg-white/5 px-2 text-[11px] font-bold text-white/80 hover:bg-rose-500/20 hover:text-rose-300 hover:border-rose-500/30 transition disabled:opacity-50 active:scale-95"
              >
                {loggingOut ? "..." : "Sign out"}
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 pb-16">{children}</main>
      </div>
    </div>
  );
}

function AdminShell({ children }: { children: ReactNode }) {
  const t = useTranslations("Admin");
  const locale = useAppLocale();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  async function logout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/account");
    router.refresh();
  }
  return (
    <div className="min-h-dvh bg-[#f8fafc] text-slate-900">
      <a href="#admin-content" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 shadow-lg">{t("skipAdmin")}</a>
      <aside className="fixed inset-y-0 start-0 z-40 hidden w-64 flex-col bg-slate-900 text-white lg:flex border-e border-slate-800 shadow-xl">
        <NextLink href={`/${locale}/admin`} dir="ltr" className="flex h-20 items-center gap-3 border-b border-white/10 px-6 transition hover:bg-white/5">
          <Image src="/mark.png" alt="" width={42} height={42} className="size-10 rounded-xl bg-white p-1 shadow-md" />
          <span>
            <span className="block text-base font-black tracking-tight text-white">NEEDIT</span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t("console")} · Ops</span>
            </span>
          </span>
        </NextLink>
        <Suspense fallback={null}><AdminNavigation /></Suspense>
        <div className="mt-auto border-t border-white/10 p-4">
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">{t("signedInAs")}</p>
            <p className="mt-0.5 truncate text-xs font-bold text-white">admin@needit.test</p>
            <span className="mt-1 inline-flex items-center rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              Super Admin
            </span>
          </div>
          <button type="button" disabled={loggingOut} onClick={() => void logout()} className="mt-3 w-full rounded-xl border border-white/15 px-3 py-2 text-center text-xs font-bold text-white/80 hover:bg-rose-500/20 hover:text-rose-300 hover:border-rose-500/40 transition disabled:opacity-50 active:scale-95">{loggingOut ? t("signingOut") : t("signOut")}</button>
        </div>
      </aside>
      <div className="lg:ps-64">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-xs">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black text-slate-900">{t("operationsConsole")}</p>
              <p className="hidden text-xs text-muted sm:block">{t("workspaceSubtitle")}</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 shadow-2xs">
              <span>🇸🇦</span>
              <span>Riyadh, KSA</span>
            </span>
            <LocaleSwitch className="inline-flex h-9 items-center rounded-xl border border-slate-200/90 bg-white px-3 text-xs font-bold shadow-2xs hover:bg-slate-50" />
            <Link href="/" className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-accent-text transition sm:inline-flex">
              <span>↗</span>
              <span>{t("viewStorefront")}</span>
            </Link>
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-tr from-accent to-[#ff6b57] text-sm font-black text-white shadow-xs">
              A
            </span>
          </div>
          <div className="border-t border-slate-200/80 px-3 py-2 lg:hidden bg-white/95"><Suspense fallback={null}><AdminNavigation mobile /></Suspense></div>
        </header>
        <main id="admin-content" className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function AdminNavigation({ mobile = false }: { mobile?: boolean }) {
  const t = useTranslations("Admin");
  const params = useSearchParams();
  const active = params.get("tab") ?? "overview";
  const items = [
    ["overview", "overview", HomeIcon], ["orders", "orders", BagIcon], ["services", "services", HelpIcon],
    ["products", "products", CartIcon], ["users", "users", UserIcon], ["billing", "billing", BellIcon],
    ["support", "support", HelpIcon], ["eco", "eco", LeafIcon],
  ] as const;
  return (
    <nav aria-label={t("adminNavigation")} className={mobile ? "flex gap-1 overflow-x-auto pb-1" : "flex flex-col gap-1.5 p-4"}>
      {items.map(([id, label, Icon]) => {
        const isCurrent = active === id;
        return (
          <Link
            key={id}
            href={`/admin?tab=${id}`}
            aria-current={isCurrent ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all duration-200 ${
              isCurrent
                ? mobile
                  ? "bg-accent-soft text-accent-text shadow-xs"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-xs"
                : mobile
                  ? "text-slate-600 hover:bg-slate-100"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className={`size-4.5 transition-transform duration-200 ${isCurrent ? "scale-110" : ""}`} />
            <span>{t(`tabs.${label}`)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function ageLabel(
  createdAt: number,
  locale: AppLocale,
  t: ReturnType<typeof useTranslations<"Notifications">>,
) {
  const minutes = Math.max(0, Math.round((Date.now() - createdAt) / 60000));
  if (minutes < 1) return t("justNow");
  if (minutes < 60) return t("minutesAgo", { count: minutes });
  const hours = Math.round(minutes / 60);
  if (hours < 24) return t("hoursAgo", { count: hours });
  return formatTime(createdAt, locale);
}

function noteHref(note: AppNotification): string {
  if (note.href) return note.href;
  return note.orderId ? `/orders/${note.orderId}` : "/";
}

function noteTitle(
  note: AppNotification,
  locale: AppLocale,
  tOrder: ReturnType<typeof useTranslations<"Order">>,
): string {
  if (note.title) return textOf(note.title, locale);
  return note.status ? tOrder(`status.${note.status}`) : "NEEDIT";
}

function noteBody(
  note: AppNotification,
  locale: AppLocale,
  tOrder: ReturnType<typeof useTranslations<"Order">>,
): string {
  if (note.body) return textOf(note.body, locale);
  if (note.orderId && note.status) return `${note.orderId} · ${tOrder(`detail.${note.status}`)}`;
  return note.orderId ?? "";
}

function NotificationRow({ note }: { note: AppNotification }) {
  const tOrder = useTranslations("Order");
  const tNotes = useTranslations("Notifications");
  const locale = useAppLocale();

  return (
    <Link href={noteHref(note)} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 transition hover:border-accent/30 hover:bg-white hover:shadow-sm">
      <img
        src={note.productId ? productImage(note.productId) : "/mark.png"}
        alt=""
        className="size-11 shrink-0 rounded-lg bg-white object-contain shadow-xs"
      />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm font-semibold">{noteTitle(note, locale, tOrder)}</span>
          <span className="shrink-0 text-xs text-muted">{ageLabel(note.createdAt, locale, tNotes)}</span>
        </span>
        <span className="mt-0.5 block truncate text-sm text-muted">{noteBody(note, locale, tOrder)}</span>
      </span>
    </Link>
  );
}

function AlertOptIn({
  signedIn,
  permission,
  pushReady,
  onEnable,
}: {
  signedIn: boolean | null;
  permission: AlertPermission;
  pushReady: boolean | null;
  onEnable: () => void;
}) {
  const t = useTranslations("Notifications");

  if (signedIn === false) {
    return (
      <Link href="/account" className="mt-3 block rounded-xl bg-accent-soft px-3 py-3 text-sm font-semibold text-accent-text">
        {t("signIn")}
      </Link>
    );
  }

  if (permission === "granted" && pushReady !== false) {
    return <p className="mt-3 rounded-xl bg-accent-soft px-3 py-3 text-sm font-semibold text-accent-text">{t("enabled")}</p>;
  }

  if (permission === "granted" && pushReady === false) {
    return <p className="mt-3 text-sm text-muted">{t("unsupported")}</p>;
  }

  if (permission === "denied") {
    return <p className="mt-3 text-sm text-muted">{t("blocked")}</p>;
  }

  if (permission === "unsupported") {
    return <p className="mt-3 text-sm text-muted">{t("unsupported")}</p>;
  }

  return (
    <div className="mt-3 rounded-xl border border-line px-3 py-3">
      <p className="text-sm text-muted">{t("enableHelp")}</p>
      <button type="button" onClick={onEnable} className="mt-2 h-10 rounded-lg bg-accent px-3 text-sm font-semibold text-white">
        {t("enable")}
      </button>
    </div>
  );
}

function HeaderSearch() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  return <SearchForm key={query} initialQuery={query} variant="bar" />;
}

export type { LocationId };
