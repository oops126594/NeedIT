"use client";

import { Link } from "@/i18n/navigation";
import { formatSar } from "@/lib/money";
import { productImage } from "@/lib/photos";
import { MAX_QUANTITY } from "@/lib/orders";
import { textOf } from "@/lib/text";
import { BackButton } from "@/components/back-button";
import { useShop } from "@/components/shop-provider";
import { primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { PlusIcon, MinusIcon } from "@/components/icons";
import { useTranslations } from "next-intl";

export function CartView() {
  const t = useTranslations("Cart");
  const tProduct = useTranslations("Product");
  const locale = useAppLocale();
  const { ready, summary, setQuantity } = useShop();

  if (!ready) {
    return <p className="px-4 py-8 text-sm text-muted">{t("loading")}</p>;
  }

  if (!summary.store || summary.detailed.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <div className="flex size-20 items-center justify-center rounded-3xl bg-accent-soft text-3xl">
          🛒
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900">{t("title")}</h1>
          <p className="mt-1 text-sm text-muted">{t("empty")}</p>
        </div>
        <Link href="/" className={`${primaryButtonClass} max-w-xs mt-2`}>
          {t("emptyAction")}
        </Link>
      </div>
    );
  }

  const closed = !summary.store.isOpen;

  return (
    <div className="flex flex-col gap-6 px-4 py-5">
      <BackButton />

      {/* Step Progress Tracker */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-2xs backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-full bg-accent text-xs font-black text-white">
            1
          </span>
          <span className="text-xs font-black text-slate-900">{t("title")}</span>
        </div>
        <div className="h-0.5 flex-1 bg-slate-200 mx-3" />
        <div className="flex items-center gap-2 text-muted">
          <span className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
            2
          </span>
          <span className="hidden sm:inline text-xs font-semibold">Delivery & Pay</span>
        </div>
        <div className="h-0.5 flex-1 bg-slate-200 mx-3" />
        <div className="flex items-center gap-2 text-muted">
          <span className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
            3
          </span>
          <span className="hidden sm:inline text-xs font-semibold">Track Order</span>
        </div>
      </div>

      {/* Free Delivery Incentive Progress Bar */}
      {summary.subtotal < 7500 ? (
        <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/90 via-teal-50/70 to-emerald-50/90 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-950">
            <span className="flex items-center gap-1.5">
              <span>⚡</span>
              {locale === "ar"
                ? `أضف بقيمة ${formatSar(7500 - summary.subtotal, locale)} للحصول على توصيل مجاني!`
                : `Add ${formatSar(7500 - summary.subtotal, locale)} more for FREE delivery!`}
            </span>
            <span className="tabular-nums font-black text-emerald-700">
              {Math.min(100, Math.round((summary.subtotal / 7500) * 100))}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-emerald-200/50">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${Math.min(100, Math.round((summary.subtotal / 7500) * 100))}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50/90 px-4 py-2.5 text-xs font-bold text-emerald-900 shadow-2xs">
          <span className="text-base">🎉</span>
          <span>{locale === "ar" ? "تهانينا! لقد حصلت على توصيل فوري مجاني" : "Congratulations! You unlocked FREE express delivery"}</span>
        </div>
      )}

      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">{t("title")}</h1>
        <p className="mt-1 text-xs text-muted">
          <span>{t("oneStore")} · </span>
          <Link href={`/stores/${summary.store.id}`} className="font-bold text-accent-text hover:underline">
            {t("from", { store: textOf(summary.store.name, locale) })}
          </Link>
        </p>
      </div>

      {closed ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-800">
          {t("closed")}
        </div>
      ) : null}

      <ul className="flex flex-col gap-3">
        {summary.detailed.map((item) => (
          <li
            key={item.product.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs transition hover:border-slate-300"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={productImage(item.product.id, item.product.categoryId)}
                alt=""
                className="size-18 shrink-0 rounded-2xl img-stage object-contain p-2 product-shadow"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900 leading-snug">{textOf(item.product.name, locale)}</p>
                <p className="mt-0.5 text-xs text-muted tabular-nums">
                  {formatSar(item.product.priceHalalas, locale)} each
                </p>
              </div>
              <p className="font-black tabular-nums text-slate-900">
                {formatSar(item.lineHalalas, locale)}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
              {/* Stepper */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 p-1">
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded-lg bg-white text-slate-700 shadow-xs transition hover:bg-slate-100 active:scale-90"
                  aria-label={tProduct("decrease")}
                  onClick={() => setQuantity(item.product.id, item.line.quantity - 1)}
                >
                  <MinusIcon className="size-3.5 stroke-[2.5]" />
                </button>
                <span className="min-w-6 text-center text-xs font-black tabular-nums text-slate-800">
                  {item.line.quantity}
                </span>
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded-lg bg-white text-slate-700 shadow-xs transition hover:bg-slate-100 active:scale-90 disabled:opacity-40"
                  aria-label={tProduct("increase")}
                  disabled={item.line.quantity >= MAX_QUANTITY}
                  onClick={() => setQuantity(item.product.id, item.line.quantity + 1)}
                >
                  <PlusIcon className="size-3.5 stroke-[2.5]" />
                </button>
              </div>

              <button
                type="button"
                className="text-xs font-bold text-rose-500 hover:text-rose-700 transition"
                onClick={() => setQuantity(item.product.id, 0)}
              >
                {t("remove", { name: textOf(item.product.name, locale) })}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Bill summary card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <h2 className="mb-3 text-sm font-bold text-slate-900">Order Summary</h2>
        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between text-slate-600">
            <dt>{t("subtotal")}</dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(summary.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between text-slate-600">
            <dt className="flex items-center gap-1.5">
              <span>{t("delivery")}</span>
              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">Express</span>
            </dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(summary.delivery, locale)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-slate-100 pt-3 text-base font-black text-slate-900">
            <dt>{t("total")}</dt>
            <dd className="tabular-nums text-accent-text">{formatSar(summary.total, locale)}</dd>
          </div>
        </dl>
      </div>

      <div className="h-28" />

      {/* Fixed Checkout Bar */}
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 border-t border-slate-200/80 bg-white/90 px-4 py-3.5 shadow-lg backdrop-blur-xl md:bottom-0">
        <div className="mx-auto max-w-6xl">
          {closed ? (
            <p className="text-center text-sm font-bold text-amber-700">{t("closed")}</p>
          ) : (
            <Link href="/checkout" className={primaryButtonClass}>
              <span>{t("checkout")}</span>
              <span className="mx-2 opacity-50">·</span>
              <span className="tabular-nums">{formatSar(summary.total, locale)}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
