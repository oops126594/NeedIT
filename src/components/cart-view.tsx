"use client";

import { Link } from "@/i18n/navigation";
import { formatSar } from "@/lib/money";
import { ProductImage } from "@/components/product-image";
import { MAX_QUANTITY } from "@/lib/orders";
import { textOf } from "@/lib/text";
import { BackButton } from "@/components/back-button";
import { useShop } from "@/components/shop-provider";
import { primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { PlusIcon, MinusIcon, CartIcon, CheckIcon, LightningIcon } from "@/components/icons";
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
        <div className="flex size-16 items-center justify-center rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D]">
          <CartIcon className="size-8" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-[#0F2320]">{t("title")}</h1>
          <p className="mt-1 text-sm text-[#5C6B67]">{t("empty")}</p>
        </div>
        <Link href="/" className={`${primaryButtonClass} max-w-xs mt-2`}>
          {t("emptyAction")}
        </Link>
      </div>
    );
  }

  const closed = !summary.store.isOpen;

  return (
    <div className="flex flex-col gap-5 py-4">
      <BackButton />

      {/* Step Progress Tracker */}
      <div className="flex items-center justify-between rounded-2xl border border-[#EAEFEA] bg-white p-3.5 sm:px-6 shadow-[0_2px_8px_rgba(20,83,45,0.03)]">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-[#14532D] text-xs font-extrabold text-[#FDE68A]">
            1
          </span>
          <span className="text-xs font-bold text-[#0F2320]">{t("title")}</span>
        </div>
        <div className="h-px flex-1 bg-[#E5E7EB] mx-3" />
        <div className="flex items-center gap-2 text-[#5C6B67]">
          <span className="flex size-6 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] text-xs font-semibold">
            2
          </span>
          <span className="hidden sm:inline text-xs font-semibold">Delivery & Pay</span>
        </div>
        <div className="h-px flex-1 bg-[#E5E7EB] mx-3" />
        <div className="flex items-center gap-2 text-[#5C6B67]">
          <span className="flex size-6 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] text-xs font-semibold">
            3
          </span>
          <span className="hidden sm:inline text-xs font-semibold">Track Order</span>
        </div>
      </div>

      {/* Free Delivery Progress Bar */}
      {summary.subtotal < 7500 ? (
        <div className="rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] p-3.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#14532D]">
            <span className="flex items-center gap-1.5">
              <LightningIcon className="size-3.5 text-[#14532D]" />
              <span>
                {locale === "ar"
                  ? `أضف بقيمة ${formatSar(7500 - summary.subtotal, locale)} للحصول على توصيل مجاني`
                  : `Add ${formatSar(7500 - summary.subtotal, locale)} more for FREE delivery`}
              </span>
            </span>
            <span className="tabular-nums text-[#14532D]">
              {Math.min(100, Math.round((summary.subtotal / 7500) * 100))}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
            <div
              className="h-full rounded-full bg-[#14532D] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.round((summary.subtotal / 7500) * 100))}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-xs font-bold text-[#14532D]">
          <CheckIcon className="size-4 text-[#16A34A]" />
          <span>{locale === "ar" ? "طلبك مؤهل للتوصيل المجاني" : "Your order qualifies for FREE express delivery"}</span>
        </div>
      )}

      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-[#0F2320]">{t("title")}</h1>
        <p className="mt-1 text-xs text-[#5C6B67]">
          <span>{t("oneStore")} · </span>
          <Link href={`/stores/${summary.store.id}`} className="font-bold text-[#14532D] hover:underline">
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
            className="flex flex-col gap-3 rounded-2xl border border-[#EAEFEA] bg-white p-3.5 transition hover:border-[#B9D4CA]"
          >
            <div className="flex items-center gap-3.5">
              <span className="size-16 shrink-0 overflow-hidden rounded-xl border border-[#EAEFEA] bg-white p-1">
                <ProductImage
                  productId={item.product.id}
                  categoryId={item.product.categoryId}
                  imageUrl={item.product.imageUrl}
                  compact
                  alt={textOf(item.product.name, locale)}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-[#0F2320] leading-snug">{textOf(item.product.name, locale)}</p>
                <p className="mt-0.5 text-xs text-[#5C6B67] tabular-nums">
                  {formatSar(item.product.priceHalalas, locale)} each
                </p>
              </div>
              <p className="font-extrabold tabular-nums text-[#0F2320]">
                {formatSar(item.lineHalalas, locale)}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#F0F2F0] pt-2.5">
              <div className="flex items-center gap-1 rounded-full bg-[#F2F4F3] p-0.5">
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded-full bg-[#22C55E] text-[#052E16] transition hover:bg-[#16A34A] active:scale-90"
                  aria-label={tProduct("decrease")}
                  onClick={() => setQuantity(item.product.id, item.line.quantity - 1)}
                >
                  <MinusIcon className="size-3.5 stroke-[2.5]" />
                </button>
                <span className="min-w-6 text-center text-xs font-extrabold tabular-nums text-[#0F2320]">
                  {item.line.quantity}
                </span>
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded-full bg-[#22C55E] text-[#052E16] transition hover:bg-[#16A34A] active:scale-90 disabled:opacity-40"
                  aria-label={tProduct("increase")}
                  disabled={item.line.quantity >= MAX_QUANTITY}
                  onClick={() => setQuantity(item.product.id, item.line.quantity + 1)}
                >
                  <PlusIcon className="size-3.5 stroke-[2.5]" />
                </button>
              </div>

              <button
                type="button"
                className="text-xs font-bold text-red-600 hover:text-red-700 transition"
                onClick={() => setQuantity(item.product.id, 0)}
              >
                {t("remove", { name: textOf(item.product.name, locale) })}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Bill summary card */}
      <div className="rounded-2xl border border-[#EAEFEA] bg-white p-5">
        <h2 className="mb-3 text-sm font-extrabold text-[#0F2320]">Order Summary</h2>
        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between text-[#5C6B67]">
            <dt>{t("subtotal")}</dt>
            <dd className="font-bold tabular-nums text-[#0F2320]">{formatSar(summary.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between text-[#5C6B67]">
            <dt className="flex items-center gap-1.5">
              <span>{t("delivery")}</span>
              <span className="rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">Express</span>
            </dt>
            <dd className="font-bold tabular-nums text-[#0F2320]">{formatSar(summary.delivery, locale)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-[#F0F2F0] pt-3 text-base font-extrabold text-[#0F2320]">
            <dt>{t("total")}</dt>
            <dd className="tabular-nums text-[#14532D]">{formatSar(summary.total, locale)}</dd>
          </div>
        </dl>
      </div>

      <div className="h-24" />

      {/* Fixed Checkout Bar */}
      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-20 border-t border-[#EAEFEA] bg-white px-4 py-3 shadow-md md:bottom-0">
        <div className="mx-auto max-w-6xl">
          {closed ? (
            <p className="text-center text-sm font-bold text-amber-700">{t("closed")}</p>
          ) : (
            <Link href="/checkout" className={primaryButtonClass}>
              <span>{t("checkout")}</span>
              <span className="mx-2 opacity-60">·</span>
              <span className="tabular-nums">{formatSar(summary.total, locale)}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
