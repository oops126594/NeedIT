"use client";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { formatTime } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { getLocation, type LocationId } from "@/lib/locations";
import { MapPicker } from "@/components/map-picker";
import { ProductImage } from "@/components/product-image";
import { textOf } from "@/lib/text";
import type { AppNotification } from "@/lib/types";
import type { AppLocale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  BagIcon,
  BellIcon,
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  GridIcon,
  HeartIcon,
  HelpIcon,
  HomeIcon,
  LeafIcon,
  LightningIcon,
  MenuIcon,
  PinIcon,
  SearchIcon,
  StoreIcon,
  UserIcon,
} from "@/components/icons";
import { useShop } from "@/components/shop-provider";
import { useAppLocale } from "@/components/use-app-locale";
import { useOrderAlerts, type AlertPermission } from "@/components/use-order-alerts";
import Image from "next/image";
import NextLink from "next/link";
import { CelebrationLayer } from "@/components/celebration-layer";
import { PointerGlow } from "@/components/pointer-glow";
import { AnnouncementBar } from "@/components/announcement-bar";
import { CartDrawer } from "@/components/cart-drawer";
import { StorefrontFooter } from "@/components/storefront-footer";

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
        "inline-flex h-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-3 text-xs font-bold uppercase tracking-wider text-[#0F2320] transition hover:bg-[#F5F7F5]"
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
          className={`min-h-11 rounded-full border text-sm font-semibold transition ${
            locale === id
              ? "border-[#14532D] bg-[#14532D] text-white"
              : "border-[#E5E7EB] bg-white text-[#0F2320] hover:bg-[#F5F7F5]"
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

function HeaderSearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const { addSearch, catalogProducts, catalogStores, shop } = useShop();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const locale = useAppLocale();
  const isAr = locale === "ar";

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { products: [], stores: [] };
    const products = catalogProducts
      .filter(
        (p) =>
          p.name.en.toLowerCase().includes(q) ||
          p.name.ar.toLowerCase().includes(q) ||
          p.keywords.some((k) => k.toLowerCase().includes(q)),
      )
      .slice(0, 5);
    const stores = catalogStores
      .filter(
        (s) =>
          s.name.en.toLowerCase().includes(q) ||
          s.name.ar.toLowerCase().includes(q) ||
          s.area.en.toLowerCase().includes(q),
      )
      .slice(0, 3);
    return { products, stores };
  }, [query, catalogProducts, catalogStores]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const target = query.trim();
    if (target) {
      setOpen(false);
      addSearch(target);
      router.push(`/search?q=${encodeURIComponent(target)}`);
    }
  }

  return (
    <div ref={wrapRef} className={className ?? "relative flex-1 max-w-xl"}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={
            isAr
              ? "ابحث عن المنتجات، المتاجر، القهوة أو المقاضي"
              : "Search for Grocery, Stores, Electronics or Deals"
          }
          className="h-10 w-full rounded-full bg-white ps-4 pe-10 text-xs font-medium text-[#0F2320] placeholder:text-slate-400 shadow-2xs focus:outline-hidden focus:ring-2 focus:ring-[#22C55E]"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute end-1.5 top-1/2 -translate-y-1/2 flex size-7 items-center justify-center rounded-full text-slate-500 hover:bg-[#F5F7F5] hover:text-[#14532D]"
        >
          <SearchIcon className="size-4" />
        </button>
      </form>

      {open && (query.trim().length > 0 || shop.recentSearches.length > 0) && (
        <div className="absolute inset-x-0 top-11.5 z-50 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 text-[#0F2320] shadow-xl">
          {query.trim().length === 0 && shop.recentSearches.length > 0 && (
            <div className="p-2">
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isAr ? "عمليات البحث الأخيرة" : "Recent Searches"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {shop.recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      setOpen(false);
                      router.push(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="rounded-full bg-[#F5F7F5] px-3 py-1 text-xs font-semibold text-[#14532D] hover:bg-[#22C55E] hover:text-white"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim().length > 0 && (
            <div className="space-y-1">
              {suggestions.stores.map((store) => (
                <Link
                  key={store.id}
                  href={`/stores/${store.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-xs hover:bg-[#F5F7F5]"
                >
                  <span className="flex items-center gap-2 font-bold text-[#14532D]">
                    <StoreIcon className="size-3.5" />
                    <span>{textOf(store.name, locale)}</span>
                  </span>
                  <span className="text-[11px] text-slate-500">{textOf(store.area, locale)}</span>
                </Link>
              ))}

              {suggestions.products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs hover:bg-[#F5F7F5]"
                >
                  <span className="size-8 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-white p-0.5">
                    <ProductImage
                      productId={product.id}
                      categoryId={product.categoryId}
                      imageUrl={product.imageUrl}
                      compact
                      alt={textOf(product.name, locale)}
                    />
                  </span>
                  <span className="min-w-0 flex-1 truncate font-semibold text-[#0F2320]">
                    {textOf(product.name, locale)}
                  </span>
                  <span className="font-bold tabular-nums text-[#14532D]">
                    {formatSar(product.priceHalalas, locale)}
                  </span>
                </Link>
              ))}

              {suggestions.products.length === 0 && suggestions.stores.length === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    addSearch(query.trim());
                    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start text-xs font-semibold text-[#14532D] hover:bg-[#F5F7F5]"
                >
                  <SearchIcon className="size-3.5" />
                  <span>
                    {isAr ? `ابحث عن "${query.trim()}"` : `Search all products for "${query.trim()}"`}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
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
  const isAr = locale === "ar";
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const { cartCount, wishlist, locationId, place, toast, shop, ready, markNotificationsRead } = useShop();
  const alerts = useOrderAlerts(shop.notifications, locale);
  const [panel, setPanel] = useState<"location" | "notifications" | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const location = getLocation(locationId);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPanel(null);
      setMenuOpen(false);
      setCartDrawerOpen(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!panel && !menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, menuOpen]);

  if (pathname.startsWith("/admin")) {
    return <AdminShell>{children}</AdminShell>;
  }

  if (pathname.startsWith("/courier")) {
    return <CourierShell>{children}</CourierShell>;
  }

  const tabs = [
    { href: "/", label: t("home"), icon: HomeIcon, active: pathname === "/" },
    { href: "/categories", label: isAr ? "الأقسام" : "Categories", icon: GridIcon, active: pathname.startsWith("/categories") },
    { href: "/stores", label: isAr ? "المتاجر" : "Stores", icon: StoreIcon, active: pathname.startsWith("/stores") },
    { href: "/orders", label: t("orders"), icon: BagIcon, active: pathname.startsWith("/orders") },
    { href: "/account", label: t("account"), icon: UserIcon, active: pathname.startsWith("/account") },
  ] as const;

  const isHome = pathname === "/";
  const showFooter = !pathname.startsWith("/merchant");

  return (
    <div className="min-h-dvh bg-[#F5F7F5] text-[#0F2320] flex flex-col">
      <div className="w-full min-h-dvh flex flex-col">
        <PointerGlow />
        <CelebrationLayer />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-full focus:bg-[#22C55E] focus:px-4 focus:py-2 focus:text-[#052E16]"
        >
          {tCommon("skip")}
        </a>
        <AnnouncementBar />

        {/* Desktop & Mobile Primary Green Header (#14532D) */}
        <header className="sticky top-0 z-40 bg-[#14532D] text-white shadow-sm">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
            {/* Desktop Row */}
            <div className="hidden md:flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open menu"
                  className="flex size-9 items-center justify-center rounded-lg text-white/90 hover:bg-white/10 transition"
                >
                  <MenuIcon className="size-5" />
                </button>

                <Link
                  href="/"
                  dir="ltr"
                  aria-label={t("home")}
                  className="group inline-flex items-center gap-2 transition active:scale-95"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-white p-1 shadow-2xs">
                    <Image src="/mark.png" alt="" width={24} height={24} className="size-6 object-contain" />
                  </span>
                  <span className="text-lg font-extrabold tracking-tight text-white">NeedIT</span>
                </Link>
              </div>

              {/* Rounded White Search Bar */}
              <div className="flex-1 max-w-md lg:max-w-lg">
                <HeaderSearchBar className="relative w-full" />
              </div>

              {/* Right Cluster: Yellow Accent Badge + Location + Orders + Actions + Cart */}
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/instant"
                  className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-[#FDE68A]/15 border border-[#FDE68A]/35 px-3 py-1 text-xs font-bold text-[#FDE68A] hover:bg-[#FDE68A]/25 transition"
                >
                  <LightningIcon className="size-3.5 shrink-0" />
                  <span>{isAr ? "توصيل ١٥ دقيقة" : "15 min express"}</span>
                </Link>

                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition"
                  aria-expanded={panel === "location"}
                  onClick={() => setPanel((current) => (current === "location" ? null : "location"))}
                >
                  <PinIcon className="size-3.5" />
                  <span className="max-w-[115px] truncate">
                    {place?.label?.split(",")[0] ?? textOf(location.name, locale)}
                  </span>
                  <ChevronDownIcon className={`size-3 transition-transform ${panel === "location" ? "rotate-180" : ""}`} />
                </button>

                <Link
                  href="/orders"
                  className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition"
                >
                  <BagIcon className="size-3.5" />
                  <span>{t("orders")}</span>
                </Link>

                <LocaleSwitch className="inline-flex h-9 items-center justify-center rounded-full border border-white/20 bg-white/10 px-3 text-[11px] font-bold text-white hover:bg-white/20 transition" />

                <button
                  type="button"
                  className="relative inline-flex size-9.5 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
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
                  <BellIcon className="size-4.5" />
                  {ready && alerts.unread > 0 ? (
                    <span className="absolute -end-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-[#FDE68A] text-[9px] font-extrabold text-[#14532D]">
                      {alerts.unread > 9 ? "9+" : alerts.unread}
                    </span>
                  ) : null}
                </button>

                {/* Circular White Cart Button */}
                <button
                  type="button"
                  onClick={() => setCartDrawerOpen(true)}
                  aria-label={t("cart")}
                  className="relative inline-flex size-9.5 items-center justify-center rounded-full bg-white text-[#14532D] shadow-xs hover:bg-[#FDE68A] transition active:scale-95"
                >
                  <CartIcon className="size-4.5" />
                  {ready && cartCount > 0 ? (
                    <span className="absolute -end-1 -top-1 flex size-4.5 items-center justify-center rounded-full bg-[#DC2626] text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  ) : null}
                </button>

                {/* Refined Account Profile Button */}
                <Link
                  href="/account"
                  aria-label={t("account")}
                  className="inline-flex size-9.5 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white font-semibold text-xs shadow-xs hover:bg-white/25 transition"
                >
                  <UserIcon className="size-4.5" />
                </Link>
              </div>
            </div>

            {/* Mobile Header Row */}
            <div className="flex flex-col gap-2.5 md:hidden">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open menu"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
                >
                  <MenuIcon className="size-5" />
                </button>
                <HeaderSearchBar className="relative flex-1" />
                <button
                  type="button"
                  onClick={() => setCartDrawerOpen(true)}
                  aria-label={t("cart")}
                  className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[#14532D] shadow-xs"
                >
                  <CartIcon className="size-4.5" />
                  {ready && cartCount > 0 ? (
                    <span className="absolute -end-0.5 -top-0.5 flex size-4.5 items-center justify-center rounded-full bg-[#DC2626] text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  ) : null}
                </button>
              </div>

              {isHome && (
                <button
                  type="button"
                  onClick={() => setPanel((c) => (c === "location" ? null : "location"))}
                  className="mx-auto flex flex-col items-center pb-0.5 text-center"
                >
                  <span className="text-[10px] font-medium text-emerald-100/80">
                    {isAr ? "موقع التوصيل الحالي" : "Current Location"}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-[#FDE68A]">
                    <span>{place?.label?.split(",")[0] ?? textOf(location.name, locale)}</span>
                    <PinIcon className="size-3" />
                  </span>
                </button>
              )}
            </div>
          </div>

          {panel === "location" ? (
            <div className="animate-slide-down border-t border-white/15 bg-white px-4 py-4 text-[#0F2320] shadow-xl">
              <div className="mx-auto max-w-5xl">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#0F2320]">{tHome("locationLabel")}</p>
                  <button
                    type="button"
                    onClick={() => setPanel(null)}
                    className="rounded-lg p-1 text-muted hover:bg-[#F5F7F5]"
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
            <div className="animate-slide-down border-t border-white/15 bg-white px-4 py-4 text-[#0F2320] shadow-xl">
              <div className="mx-auto max-w-5xl">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#0F2320]">{tNotes("title")}</p>
                  <button
                    type="button"
                    onClick={() => setPanel(null)}
                    className="rounded-lg p-1 text-muted hover:bg-[#F5F7F5]"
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

        {/* Slide-Over Navigation Menu Drawer */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="fixed inset-0 bg-[#14532D]/55 backdrop-blur-xs" onClick={() => setMenuOpen(false)} />
            <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-white text-[#0F2320] shadow-2xl">
              <div className="flex items-center justify-between bg-[#14532D] px-5 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <Image src="/mark.png" alt="NeedIT" width={28} height={28} className="rounded bg-white p-0.5" />
                  <span className="text-base font-extrabold">NeedIT Menu</span>
                </div>
                <button type="button" onClick={() => setMenuOpen(false)} className="rounded-full p-1 hover:bg-white/15" aria-label="Close menu">
                  <CloseIcon className="size-4" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4 space-y-1 text-sm">
                {[
                  { href: "/", label: t("home"), icon: HomeIcon },
                  { href: "/categories", label: isAr ? "جميع الأقسام" : "All Categories", icon: GridIcon },
                  { href: "/stores", label: isAr ? "المتاجر المعتمدة" : "Stores & Merchants", icon: StoreIcon },
                  { href: "/instant", label: isAr ? "الماركت الفوري (١٥ د)" : "Instant Mart (15m)", icon: LightningIcon },
                  { href: "/orders", label: t("orders"), icon: BagIcon },
                  { href: "/cart", label: `${t("cart")} (${ready ? cartCount : 0})`, icon: CartIcon },
                  { href: "/account", label: `${t("account")} · ${isAr ? "المفضلة" : "Wishlist"} (${wishlist.length})`, icon: HeartIcon },
                  { href: "/support", label: t("support"), icon: HelpIcon },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-semibold text-[#0F2320] hover:bg-[#F5F7F5] hover:text-[#14532D]"
                    >
                      <Icon className="size-4 text-[#14532D]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <div className="my-3 border-t border-[#E5E7EB] pt-3">
                  <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {isAr ? "خدمات السعودية" : "Saudi Arabia Services"}
                  </p>
                  <Link href="/services/delivery" onClick={() => setMenuOpen(false)} className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F5F7F5]">
                    {tHome("deliveryTitle")}
                  </Link>
                  <Link href="/services/fuel" onClick={() => setMenuOpen(false)} className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F5F7F5]">
                    {tHome("fuelTitle")}
                  </Link>
                </div>
              </nav>
              <div className="border-t border-[#E5E7EB] p-4 space-y-3">
                <LanguageChoices />
              </div>
            </aside>
          </div>
        )}

        <main
          id="content"
          className={`w-full max-w-7xl mx-auto flex-1 px-4 sm:px-6 lg:px-8 pt-4 ${
            showFooter ? "pb-10 md:pb-12" : "pb-24 md:pb-16"
          }`}
        >
          {children}
        </main>
        {showFooter ? <StorefrontFooter /> : null}

        {/* Mobile Bottom Navigation */}
        <nav className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-around border-t border-[#E5E7EB] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(20,83,45,0.06)] md:hidden">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={tab.active ? "page" : undefined}
                className={`relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] transition-colors ${
                  tab.active ? "font-bold text-[#14532D]" : "font-medium text-slate-500 hover:text-[#14532D]"
                }`}
              >
                <span className={`flex items-center justify-center rounded-full px-3 py-0.5 ${tab.active ? "bg-[#22C55E]/25" : ""}`}>
                  <Icon className="size-4.5" />
                </span>
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>

        <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />

        {alerts.banner ? (
          <Link
            href={noteHref(alerts.banner)}
            onClick={alerts.dismiss}
            className="fixed inset-x-3 top-16 z-40 mx-auto max-w-[390px] flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-lg"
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
            className="fixed inset-x-0 bottom-20 z-50 mx-auto w-fit rounded-full bg-[#14532D] px-4 py-2 text-xs font-bold text-[#FDE68A] shadow-lg"
          >
            {toast === "wishlisted"
              ? (isAr ? "تمت الإضافة للمفضلة" : "Saved to wishlist")
              : toast === "unwishlisted"
                ? (isAr ? "تمت الإزالة من المفضلة" : "Removed from wishlist")
                : tToast(toast)}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function CourierShell({ children }: { children: ReactNode }) {
  const t = useTranslations("Courier");
  const locale = useAppLocale();
  const isAr = locale === "ar";
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  async function logout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/account");
    router.refresh();
  }
  return (
    <div className="min-h-dvh bg-[#EFF4F0] text-[#0F2320] flex flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-gradient-to-r from-[#071D12] via-[#0B2919] to-[#0F3822] text-white backdrop-blur-xl shadow-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
          <Link href="/courier" dir="ltr" className="group flex min-w-0 items-center gap-2 sm:gap-3 transition hover:opacity-95 cursor-pointer">
            <span className="relative flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
              <span className="absolute -inset-0.5 rounded-xl border border-[#22C55E]/60 animate-pulse" />
              <Image src="/mark.png" alt="NEEDIT" width={36} height={36} className="size-full object-contain pointer-events-none" />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="flex items-center gap-1.5">
                <span className="text-sm sm:text-base font-black tracking-tight text-white">NEEDIT</span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#22C55E]/40 bg-[#22C55E]/15 px-2 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[#86EFAC]">
                  <span className="size-1.5 rounded-full bg-[#22C55E] animate-ping" />
                  <span className="sm:hidden">{isAr ? "شريك" : "Partner"}</span>
                  <span className="hidden sm:inline">{t("partnerApp")}</span>
                </span>
              </span>
              <span className="hidden text-[11px] font-medium text-emerald-100/75 sm:block">
                {t("dispatchConsole")}
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/"
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 text-xs font-bold text-white transition hover:border-[#22C55E]/60 hover:bg-white/15 sm:inline-flex"
            >
              <span>{t("storefrontLink")}</span>
            </Link>
            <LocaleSwitch className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-2.5 sm:px-3 text-xs font-bold text-white transition hover:bg-white/20" />
            <button
              type="button"
              disabled={loggingOut}
              onClick={() => void logout()}
              className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-2.5 sm:px-3 text-xs font-bold text-emerald-50 transition hover:border-rose-400/50 hover:bg-rose-500/20 hover:text-rose-200 disabled:opacity-50"
            >
              {loggingOut ? "..." : t("signOut")}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-28 sm:px-6 sm:pb-12 lg:px-8">{children}</main>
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
    <div className="min-h-dvh bg-[#F5F7F5] text-[#0F2320]">
      <a href="#admin-content" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 shadow-lg">{t("skipAdmin")}</a>
      <aside className="fixed inset-y-0 start-0 z-40 hidden w-64 flex-col bg-[#14532D] text-white lg:flex border-e border-white/10 shadow-xl">
        <NextLink href={`/${locale}/admin`} dir="ltr" className="flex h-20 items-center gap-3 border-b border-white/10 px-6 transition hover:bg-white/5">
          <Image src="/mark.png" alt="" width={42} height={42} className="size-10 rounded-xl bg-white p-1 shadow-md" />
          <span>
            <span className="block text-base font-black tracking-tight text-white">NEEDIT</span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
              <span className="size-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span>{t("console")} · Ops</span>
            </span>
          </span>
        </NextLink>
        <Suspense fallback={null}><AdminNavigation /></Suspense>
        <div className="mt-auto border-t border-white/10 p-4">
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">{t("signedInAs")}</p>
            <p className="mt-0.5 truncate text-xs font-bold text-white">admin@needit.test</p>
            <span className="mt-1 inline-flex items-center rounded-full bg-[#22C55E]/20 px-2 py-0.5 text-[10px] font-bold text-[#FDE68A]">
              Super Admin
            </span>
          </div>
          <button type="button" disabled={loggingOut} onClick={() => void logout()} className="mt-3 w-full rounded-xl border border-white/15 px-3 py-2 text-center text-xs font-bold text-white/80 hover:bg-rose-500/20 hover:text-rose-300 transition disabled:opacity-50">{loggingOut ? t("signingOut") : t("signOut")}</button>
        </div>
      </aside>
      <div className="lg:ps-64">
        <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[#0F2320]">{t("operationsConsole")}</p>
              <p className="hidden text-xs text-muted sm:block">{t("workspaceSubtitle")}</p>
            </div>
            <LocaleSwitch className="inline-flex h-9 items-center rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-bold hover:bg-[#F5F7F5]" />
            <Link href="/" className="hidden h-9 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-xs font-bold text-[#0F2320] hover:bg-[#F5F7F5] transition sm:inline-flex">
              <span>{t("viewStorefront")}</span>
            </Link>
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#14532D] text-sm font-bold text-[#FDE68A]">
              A
            </span>
          </div>
          <div className="border-t border-[#E5E7EB] px-3 py-2 lg:hidden bg-white"><Suspense fallback={null}><AdminNavigation mobile /></Suspense></div>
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
                ? "bg-[#22C55E] text-[#052E16]"
                : mobile
                  ? "text-slate-600 hover:bg-slate-100"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="size-4.5" />
            <span>{t(`tabs.${label}`)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function ageLabel(createdAt: number, locale: AppLocale, t: ReturnType<typeof useTranslations<"Notifications">>) {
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

function noteTitle(note: AppNotification, locale: AppLocale, tOrder: ReturnType<typeof useTranslations<"Order">>): string {
  if (note.title) return textOf(note.title, locale);
  return note.status ? tOrder(`status.${note.status}`) : "NEEDIT";
}

function noteBody(note: AppNotification, locale: AppLocale, tOrder: ReturnType<typeof useTranslations<"Order">>): string {
  if (note.body) return textOf(note.body, locale);
  if (note.orderId && note.status) return `${note.orderId} · ${tOrder(`detail.${note.status}`)}`;
  return note.orderId ?? "";
}

function NotificationRow({ note }: { note: AppNotification }) {
  const tOrder = useTranslations("Order");
  const tNotes = useTranslations("Notifications");
  const locale = useAppLocale();

  return (
    <Link href={noteHref(note)} className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F5F7F5] p-2.5 transition hover:border-[#14532D]/30 hover:bg-white">
      <span className="size-11 shrink-0 overflow-hidden rounded-lg bg-white p-0.5 shadow-2xs">
        {note.productId ? (
          <ProductImage productId={note.productId} compact alt="" />
        ) : (
          <img src="/mark.png" alt="" className="size-full object-contain" />
        )}
      </span>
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
      <Link href="/account" className="mt-3 block rounded-xl bg-[#ECFDF3] px-3 py-3 text-sm font-semibold text-[#14532D]">
        {t("signIn")}
      </Link>
    );
  }
  if (permission === "granted" && pushReady !== false) {
    return <p className="mt-3 rounded-xl bg-[#ECFDF3] px-3 py-3 text-sm font-semibold text-[#14532D]">{t("enabled")}</p>;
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
    <div className="mt-3 rounded-xl border border-[#E5E7EB] px-3 py-3">
      <p className="text-sm text-muted">{t("enableHelp")}</p>
      <button type="button" onClick={onEnable} className="mt-2 h-10 rounded-full bg-[#22C55E] px-4 text-xs font-bold text-[#14532D]">
        {t("enable")}
      </button>
    </div>
  );
}

export type { LocationId };
