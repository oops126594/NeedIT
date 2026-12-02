"use client";

import { Link, useRouter } from "@/i18n/navigation";
import { isSaudiMobile } from "@/lib/validate";
import { LanguageChoices, LocationChoices } from "@/components/app-shell";
import { ProductCard } from "@/components/product-card";
import { useShop } from "@/components/shop-provider";
import { HeartIcon, LeafIcon, LightningIcon, PinIcon } from "@/components/icons";
import { fieldClass, primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";

type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "MERCHANT" | "ADMIN" | "COURIER";
  storeId?: string;
};

export function AccountPanel({ nextPath }: { nextPath: string }) {
  const t = useTranslations("Account");
  const locale = useAppLocale();
  const isAr = locale === "ar";
  const router = useRouter();
  const { wishlist, catalogProducts, storeById } = useShop();
  const savedProducts = wishlist.flatMap((id) => {
    const product = catalogProducts.find((item) => item.id === id);
    if (!product) return [];
    const store = storeById(product.storeId);
    return store ? [{ product, store }] : [];
  });
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [resetNote, setResetNote] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me")
      .then(async (response) => {
        if (!alive) return;
        if (!response.ok) {
          setUser(null);
          setReady(true);
          return;
        }
        const data = (await response.json()) as { user: SessionUser };
        setUser(data.user);
        setReady(true);
      })
      .catch(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (mode === "register" && (name.trim().length < 2 || !isSaudiMobile(phone))) {
      setError(t("invalid"));
      return;
    }
    setPending(true);
    const response = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(
        mode === "login" ? { email, password } : { name, email, phone, password },
      ),
    });
    setPending(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error === "exists" ? t("exists") : t("invalid"));
      return;
    }
    const data = (await response.json()) as { user: SessionUser };
    setUser(data.user);
    router.push(nextPath);
    router.refresh();
  }

  async function sendReset() {
    setResetNote(null);
    setResetting(true);
    const response = await fetch("/api/auth/forgot", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, locale }),
    });
    setResetting(false);
    if (response.status === 503) {
      setResetNote(t("mailUnavailable"));
      return;
    }
    if (!response.ok) {
      setResetNote(t("invalid"));
      return;
    }
    setResetNote(t("resetSent"));
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.refresh();
  }

  if (!ready) {
    return <div className="mx-auto mt-16 h-96 w-full max-w-5xl animate-pulse rounded-3xl bg-white/80 border border-[#EAEFEA]" />;
  }

  if (!user) {
    return (
      <div className="space-y-8">
        <div className="relative mx-auto min-h-[calc(100dvh-12rem)] max-w-6xl overflow-hidden rounded-2xl border border-[#14532D] bg-[#14532D] text-white shadow-[0_20px_50px_rgba(15,23,42,0.18)]">
          <div className="absolute -start-20 -top-24 size-72 rounded-full bg-[#22C55E]/15 blur-2xl" />
          <div className="absolute -end-20 top-1/3 size-64 rounded-full bg-[#0F3F22]/70 blur-2xl" />
          <div className="relative grid min-h-[calc(100dvh-12rem)] lg:grid-cols-[1.05fr_.95fr]">
            <section className="flex flex-col justify-between p-7 sm:p-10 lg:p-14">
              <div>
                <div className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-md">
                  <Image src="/mark.png" alt="NEEDIT" width={36} height={36} priority className="size-8 object-contain" />
                  <span className="text-lg font-extrabold tracking-tight text-[#14532D]">NeedIT</span>
                </div>
                <p className="mt-8 inline-flex rounded-md border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">{t("welcomeEyebrow")}</p>
                <h1 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{t("welcomeTitle")}</h1>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-emerald-50/80 sm:text-base">{t("welcomeBody")}</p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-white/90">
                <span className="rounded-xl border border-white/15 bg-white/10 p-3.5 flex flex-col items-center gap-2 backdrop-blur-xs">
                  <LightningIcon className="size-5" />
                  <span>{t("benefitFast")}</span>
                </span>
                <span className="rounded-xl border border-white/15 bg-white/10 p-3.5 flex flex-col items-center gap-2 backdrop-blur-xs">
                  <PinIcon className="size-5" />
                  <span>{t("benefitTrack")}</span>
                </span>
                <span className="rounded-xl border border-white/15 bg-white/10 p-3.5 flex flex-col items-center gap-2 backdrop-blur-xs">
                  <LeafIcon className="size-5" />
                  <span>{t("benefitLocal")}</span>
                </span>
              </div>
            </section>
            <section className="m-3 flex items-center rounded-2xl bg-white p-6 text-[#0F2320] shadow-xl sm:m-5 sm:p-8 lg:m-6 lg:p-10">
              <div className="w-full">
                <div className="mb-7 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#14532D]">{t("hello")}</p>
                    <h2 className="mt-1 text-2xl font-bold text-[#0F2320] sm:text-3xl">{mode === "login" ? t("signIn") : t("register")}</h2>
                  </div>
                  <LanguageChoices />
                </div>
                <div className="mb-6 grid grid-cols-2 rounded-xl border border-[#E5E7EB] bg-[#F5F7F5] p-1">
                  <button
                    type="button"
                    className={`h-10 rounded-lg text-sm font-bold transition-all ${mode === "login" ? "bg-[#14532D] text-white shadow-xs" : "text-[#5C6B67] hover:text-[#0F2320]"}`}
                    onClick={() => { setMode("login"); setError(null); }}
                  >
                    {t("signIn")}
                  </button>
                  <button
                    type="button"
                    className={`h-10 rounded-lg text-sm font-bold transition-all ${mode === "register" ? "bg-[#14532D] text-white shadow-xs" : "text-[#5C6B67] hover:text-[#0F2320]"}`}
                    onClick={() => { setMode("register"); setError(null); }}
                  >
                    {t("register")}
                  </button>
                </div>
                <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4" noValidate>
                  {mode === "register" ? <><AuthField label={t("name")} value={name} onChange={setName} autoComplete="name" /><AuthField label={t("phone")} value={phone} onChange={setPhone} autoComplete="tel" inputMode="tel" /></> : null}
                  <AuthField label={t("email")} value={email} onChange={setEmail} autoComplete="email" type="email" />
                  <AuthField label={t("password")} value={password} onChange={setPassword} autoComplete={mode === "login" ? "current-password" : "new-password"} type="password" />
                  {error ? <p className="rounded-2xl border border-red-200 bg-red-50 p-3 text-xs font-bold text-danger">{error}</p> : null}
                  {mode === "login" ? <button type="button" className="self-start text-xs font-bold text-[#14532D] hover:underline" onClick={() => void sendReset()} disabled={resetting}>{t("forgot")}</button> : null}
                  {resetNote ? <p className="text-xs text-[#5C6B67]">{resetNote}</p> : null}
                  <button type="submit" className={primaryButtonClass} disabled={pending}>{pending ? (mode === "login" ? t("signingIn") : t("creating")) : mode === "login" ? t("signInAction") : t("createAction")}</button>
                </form>
                <p className="mt-5 text-center text-xs leading-relaxed text-[#5C6B67]">{t("privacyNote")}</p>
              </div>
            </section>
          </div>
        </div>

        {/* Guest Saved Wishlist Preview */}
        {savedProducts.length > 0 && (
          <section className="rounded-3xl border border-[#EAEFEA] bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HeartIcon className="size-5 fill-[#C2410C] text-[#C2410C]" />
                <h2 className="text-lg font-extrabold text-[#0F2320]">
                  {isAr ? "قائمة المفضلة المحفوظة" : "Saved Wishlist"}
                </h2>
              </div>
              <span className="rounded-full bg-[#F2F4F3] px-3 py-1 text-xs font-bold text-[#5C6B67]">
                {savedProducts.length} {isAr ? "منتج" : "items"}
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {savedProducts.map(({ product, store }) => (
                <li key={product.id}>
                  <ProductCard product={product} store={store} layout="shelf" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 py-4">
      <h1 className="text-2xl font-extrabold text-[#0F2320]">{t("title")}</h1>
      {!ready ? <p className="text-sm text-[#5C6B67]">{t("signIn")}</p> : null}
      {ready && user ? (
        <section className="rounded-3xl border border-[#EAEFEA] bg-white p-6 shadow-[0_2px_10px_rgba(20,83,45,0.03)]">
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-[#14532D] text-xl font-extrabold text-[#FDE68A] shadow-sm">
              {user.name.slice(0, 1).toUpperCase()}
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-[#0F2320]">{user.name}</h2>
              <p className="text-xs text-[#5C6B67]">{user.email}</p>
              <span className="mt-1 inline-flex rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[10px] font-bold text-[#14532D]">
                {user.role === "ADMIN"
                  ? t("roleAdmin")
                  : user.role === "MERCHANT"
                    ? t("roleMerchant")
                    : user.role === "COURIER"
                      ? t("roleCourier")
                      : t("roleCustomer")}
              </span>
            </div>
          </div>

          {/* Eco Impact & Green Citizenship Stats */}
          <div className="mt-5 rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#14532D] text-[#FDE68A]">
                  <LeafIcon className="size-5" />
                </span>
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#14532D]">
                    {isAr ? "أثري البيئي ومكافآت الاستدامة" : "My Eco Impact & Rewards"}
                  </h3>
                  <p className="text-[11px] text-[#14532D] font-bold">
                    {isAr ? "وسام: بطل الاستدامة الذهبي" : "Tier: Gold Eco Champion"}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#14532D] px-3 py-1 text-[11px] font-extrabold text-[#FDE68A]">
                +180 Green Pts
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white p-2.5 border border-[#EAEFEA]">
                <span className="block text-xs font-extrabold text-[#0F2320]">3.8 kg</span>
                <span className="text-[10px] text-[#5C6B67]">
                  {isAr ? "كربون تم توفيره" : "CO₂ Offset"}
                </span>
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-[#EAEFEA]">
                <span className="block text-xs font-extrabold text-[#0F2320]">9</span>
                <span className="text-[10px] text-[#5C6B67]">
                  {isAr ? "طلبات خضراء" : "Eco Orders"}
                </span>
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-[#EAEFEA]">
                <span className="block text-xs font-extrabold text-[#0F2320]">27</span>
                <span className="text-[10px] text-[#5C6B67]">
                  {isAr ? "بلاستيك تم تجنبه" : "Plastics Saved"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-[#F0F2F0] pt-4">
            {user.role === "MERCHANT" ? (
              <Link href="/merchant" className="inline-flex h-11 items-center justify-center rounded-full bg-[#F5F7F5] text-sm font-bold text-[#0F2320] transition hover:bg-[#ECFDF3]">
                {t("merchant")}
              </Link>
            ) : null}
            {user.role === "ADMIN" ? (
              <Link href="/admin" className="inline-flex h-11 items-center justify-center rounded-full bg-[#F5F7F5] text-sm font-bold text-[#0F2320] transition hover:bg-[#ECFDF3]">
                {t("admin")}
              </Link>
            ) : null}
            {user.role === "COURIER" ? (
              <Link href="/courier" className="inline-flex h-11 items-center justify-center rounded-full bg-[#F5F7F5] text-sm font-bold text-[#0F2320] transition hover:bg-[#ECFDF3]">
                {t("courier")}
              </Link>
            ) : null}
            <button type="button" className={secondaryButtonClass} onClick={() => void signOut()}>
              {t("signOut")}
            </button>
          </div>
        </section>
      ) : null}

      {/* Saved Wishlist Section */}
      <section className="rounded-3xl border border-[#EAEFEA] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartIcon className="size-5 fill-[#C2410C] text-[#C2410C]" />
            <h2 className="text-lg font-extrabold text-[#0F2320]">
              {isAr ? "قائمة المفضلة" : "Saved Wishlist"}
            </h2>
          </div>
          <span className="rounded-full bg-[#F2F4F3] px-3 py-1 text-xs font-bold text-[#5C6B67]">
            {savedProducts.length} {isAr ? "منتج" : "items"}
          </span>
        </div>
        {savedProducts.length === 0 ? (
          <p className="text-xs text-[#5C6B67]">
            {isAr
              ? "اضغط على أيقونة القلب في أي منتج لحفظه هنا للرجوع إليه لاحقاً."
              : "Tap the heart icon on any product card to save favorites here for quick re-ordering."}
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {savedProducts.map(({ product, store }) => (
              <li key={product.id}>
                <ProductCard product={product} store={store} layout="shelf" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-[#EAEFEA] bg-white p-5 flex flex-col gap-3">
        <h2 className="text-sm font-extrabold text-[#0F2320]">{t("language")}</h2>
        <LanguageChoices />
      </section>
      <section className="rounded-2xl border border-[#EAEFEA] bg-white p-5 flex flex-col gap-3">
        <h2 className="text-sm font-extrabold text-[#0F2320]">{t("location")}</h2>
        <LocationChoices />
      </section>
      <div className="flex flex-wrap gap-4 px-1">
        <Link href="/orders" className="text-sm font-bold text-[#14532D] hover:underline">
          {t("orders")}
        </Link>
        <Link href="/support" className="text-sm font-bold text-[#14532D] hover:underline">
          {t("support")}
        </Link>
      </div>
    </div>
  );
}

function AuthField({ label, value, onChange, type = "text", autoComplete, inputMode }: { label: string; value: string; onChange: (value: string) => void; type?: string; autoComplete: string; inputMode?: "tel" }) {
  return <label className="text-sm font-bold"><span>{label}</span><input className={`${fieldClass} mt-2 h-14`} type={type} autoComplete={autoComplete} inputMode={inputMode} value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}
