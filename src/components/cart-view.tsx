"use client";

import { Link } from "@/i18n/navigation";
import { FREE_DELIVERY_THRESHOLD_HALALAS, formatSar } from "@/lib/money";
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
    return <p role="status" className="px-4 py-8 text-sm text-muted">{t("loading")}</p>;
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
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD_HALALAS - summary.subtotal);
  const deliveryProgress = Math.min(100, (summary.subtotal / FREE_DELIVERY_THRESHOLD_HALALAS) * 100);

  return (
    <div className="flex flex-col gap-5 py-4">
      <BackButton />

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0F2320]">{t("title")}</h1>
        <p className="mt-1 text-sm text-[#5C6B67]">
          <Link href={`/stores/${summary.store.id}`} className="font-bold text-[#14532D] hover:underline">
            {t("from", { store: textOf(summary.store.name, locale) })}
          </Link>
        </p>
      </div>

      {/* Free Delivery Progress Bar */}
      {remaining > 0 ? (
        <div className="rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] p-3.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#14532D]">
            <span className="flex items-center gap-1.5">
              <LightningIcon className="size-3.5 text-[#14532D]" />
              <span>
                {t("freeDeliveryRemaining", { amount: formatSar(remaining, locale) })}
              </span>
            </span>
          </div>
          <div aria-hidden="true" className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
            <div
              className="h-full rounded-full bg-[#14532D] transition-all duration-300"
              style={{ width: `${deliveryProgress}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-xs font-bold text-[#14532D]">
          <CheckIcon className="size-4 text-[#16A34A]" />
          <span>{t("freeDeliveryUnlocked")}</span>
        </div>
      )}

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
                  {t("unitPrice", { price: formatSar(item.product.priceHalalas, locale) })}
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
                  className="flex size-11 items-center justify-center rounded-full bg-[#22C55E] text-[#052E16] transition hover:bg-[#16A34A] active:scale-90"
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
                  className="flex size-11 items-center justify-center rounded-full bg-[#22C55E] text-[#052E16] transition hover:bg-[#16A34A] active:scale-90 disabled:opacity-40"
                  aria-label={tProduct("increase")}
                  disabled={item.line.quantity >= MAX_QUANTITY}
                  onClick={() => setQuantity(item.product.id, item.line.quantity + 1)}
                >
                  <PlusIcon className="size-3.5 stroke-[2.5]" />
                </button>
              </div>

              <button
                type="button"
                className="ms-2 min-h-11 text-end text-xs font-bold text-red-600 transition hover:text-red-700"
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
        <h2 className="mb-3 text-sm font-extrabold text-[#0F2320]">{t("summary")}</h2>
        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between text-[#5C6B67]">
            <dt>{t("subtotal")}</dt>
            <dd className="font-bold tabular-nums text-[#0F2320]">{formatSar(summary.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between text-[#5C6B67]">
            <dt className="flex items-center gap-1.5">
              <span>{t("delivery")}</span>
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
