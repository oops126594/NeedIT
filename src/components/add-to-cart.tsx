"use client";

import { MAX_QUANTITY } from "@/lib/orders";
import { isProductPurchasable } from "@/lib/money";
import { textOf } from "@/lib/text";
import { useShop } from "@/components/shop-provider";
import { darkButtonClass, primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { PlusIcon, MinusIcon } from "@/components/icons";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { celebrate } from "@/lib/celebrate";

export function AddToCart({
  productId,
  withQuantity = false,
  compact = false,
}: {
  productId: string;
  withQuantity?: boolean;
  compact?: boolean;
}) {
  const t = useTranslations("Product");
  const locale = useAppLocale();
  const { ready, summary, addToCart, replaceCart, setQuantity: updateCartQuantity, productById, storeById } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [confirm, setConfirm] = useState(false);
  const product = productById(productId);
  const store = product ? storeById(product.storeId) : undefined;
  const inCart = summary.detailed.find((item) => item.product.id === productId)?.line.quantity ?? 0;
  const unavailable = !product || !isProductPurchasable(product);
  const closed = Boolean(store && !store.isOpen);

  function submit(replace: boolean, target?: HTMLElement) {
    const result = replace ? replaceCart(productId, quantity) : addToCart(productId, quantity);
    if (result.ok) {
      setConfirm(false);
      const bounds = target?.getBoundingClientRect();
      celebrate("cart", bounds ? { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 } : undefined);
      return;
    }
    if (result.reason === "other-store") setConfirm(true);
  }

  function adjustQuantity(delta: number, event: React.MouseEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    const next = inCart + delta;
    updateCartQuantity(productId, next);
    if (delta > 0) {
      const bounds = event.currentTarget.getBoundingClientRect();
      celebrate("cart", { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 });
    }
  }

  if (compact && inCart > 0 && !unavailable && !closed) {
    return (
      <div className="flex h-9 w-full items-center justify-between rounded-lg border border-[#14532D]/20 bg-[#F5F7F5] p-1 text-[#0F2320]">
        <button
          type="button"
          aria-label={t("decrease")}
          onClick={(e) => adjustQuantity(-1, e)}
          className="flex size-7 items-center justify-center rounded-md bg-white text-[#14532D] border border-[#E5E7EB] shadow-2xs transition hover:bg-[#14532D] hover:text-white active:scale-95"
        >
          <MinusIcon className="size-3.5 stroke-[2.2]" />
        </button>
        <span className="min-w-6 text-center text-xs font-bold tabular-nums text-[#0F2320]">
          {inCart}
        </span>
        <button
          type="button"
          aria-label={t("increase")}
          disabled={inCart >= MAX_QUANTITY}
          onClick={(e) => adjustQuantity(1, e)}
          className="flex size-7 items-center justify-center rounded-md bg-[#14532D] text-white shadow-2xs transition hover:bg-[#16A34A] active:scale-95 disabled:opacity-40"
        >
          <PlusIcon className="size-3.5 stroke-[2.2]" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {closed ? <p className="text-xs font-semibold text-amber-700">{t("closedNote")}</p> : null}
      {unavailable ? <p className="text-xs font-semibold text-red-600">{t("unavailable")}</p> : null}

      {withQuantity && !unavailable && !closed ? (
        <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F5F7F5] p-2 px-3">
          <span className="text-xs font-bold text-[#0F2320]">{t("quantity")}</span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label={t("decrease")}
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-white active:scale-95"
            >
              <MinusIcon className="size-3.5 stroke-[2.2]" />
            </button>
            <span className="min-w-6 text-center text-sm font-bold tabular-nums text-[#0F2320]">{quantity}</span>
            <button
              type="button"
              aria-label={t("increase")}
              onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
              className="flex size-8 items-center justify-center rounded-lg bg-[#14532D] font-bold text-white transition hover:bg-[#16A34A] active:scale-95"
            >
              <PlusIcon className="size-3.5 stroke-[2.2]" />
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        aria-label={t("add")}
        className={
          compact
            ? "flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[#14532D]/20 bg-white text-xs font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-white active:scale-98 disabled:cursor-not-allowed disabled:opacity-40"
            : withQuantity
              ? primaryButtonClass
              : `${primaryButtonClass} min-h-11 w-auto px-5 text-sm`
        }
        disabled={!ready || unavailable || closed}
        onClick={(event) => submit(false, event.currentTarget)}
      >
        {compact ? <PlusIcon className="size-4.5 stroke-[2.2]" /> : <span>{t("add")}</span>}
      </button>

      {inCart > 0 && !compact ? (
        <p className="text-xs font-bold text-[#14532D]">{t("inCart", { count: inCart })}</p>
      ) : null}

      {confirm && summary.store ? (
        <div className="animate-slide-down rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-bold text-[#0F2320] text-sm">{t("otherStoreTitle")}</p>
          <p className="mt-1 text-xs text-[#5C6B67]">
            {t("otherStoreBody", { store: textOf(summary.store.name, locale) })}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <button
              type="button"
              className={darkButtonClass}
              onClick={(event) => submit(true, event.currentTarget)}
            >
              {t("replace")}
            </button>
            <button
              type="button"
              className={secondaryButtonClass}
              onClick={() => setConfirm(false)}
            >
              {t("keep")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
