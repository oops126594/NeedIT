"use client";

import { MAX_QUANTITY } from "@/lib/orders";
import { textOf } from "@/lib/text";
import { useShop } from "@/components/shop-provider";
import { primaryButtonClass, secondaryButtonClass } from "@/components/styles";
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
  const unavailable = !product || product.stock === "OUT_OF_STOCK";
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

  // Compact inline stepper for cards when item is already in cart
  if (compact && inCart > 0 && !unavailable && !closed) {
    return (
      <div className="flex h-9 w-full items-center justify-between rounded-xl border border-accent bg-accent px-1 text-white shadow-xs">
        <button
          type="button"
          aria-label={t("decrease")}
          onClick={(e) => adjustQuantity(-1, e)}
          className="flex size-7 items-center justify-center rounded-lg text-white transition hover:bg-black/15 active:scale-90"
        >
          <MinusIcon className="size-3.5 stroke-[2.5]" />
        </button>
        <span className="min-w-6 text-center text-xs font-black tabular-nums">{inCart}</span>
        <button
          type="button"
          aria-label={t("increase")}
          disabled={inCart >= MAX_QUANTITY}
          onClick={(e) => adjustQuantity(1, e)}
          className="flex size-7 items-center justify-center rounded-lg text-white transition hover:bg-black/15 active:scale-90 disabled:opacity-40"
        >
          <PlusIcon className="size-3.5 stroke-[2.5]" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {closed ? <p className="text-xs font-semibold text-warn">{t("closedNote")}</p> : null}
      {unavailable ? <p className="text-xs font-semibold text-danger">{t("unavailable")}</p> : null}

      {withQuantity && !unavailable && !closed ? (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-2 px-3">
          <span className="text-sm font-bold text-slate-700">{t("quantity")}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={t("decrease")}
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex size-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white font-bold text-slate-700 shadow-xs transition hover:border-accent hover:text-accent-text active:scale-95"
            >
              −
            </button>
            <span className="min-w-6 text-center text-base font-black tabular-nums">{quantity}</span>
            <button
              type="button"
              aria-label={t("increase")}
              onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
              className="flex size-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white font-bold text-slate-700 shadow-xs transition hover:border-accent hover:text-accent-text active:scale-95"
            >
              +
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className={
          compact
            ? "group inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-accent/40 bg-accent-soft/60 px-3 text-xs font-bold text-accent-text transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white hover:shadow-[0_4px_12px_rgba(255,71,66,0.3)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            : withQuantity
              ? primaryButtonClass
              : `${primaryButtonClass} min-h-11 w-auto px-5 text-sm`
        }
        disabled={!ready || unavailable || closed}
        onClick={(event) => submit(false, event.currentTarget)}
      >
        <PlusIcon className="size-3.5 transition-transform duration-200 group-hover:rotate-90" />
        <span>{t("add")}</span>
      </button>

      {inCart > 0 && !compact ? (
        <p className="text-xs font-bold text-accent-text">{t("inCart", { count: inCart })}</p>
      ) : null}

      {confirm && summary.store ? (
        <div className="animate-slide-down rounded-2xl border border-amber-200 bg-amber-50/80 p-4 shadow-sm backdrop-blur">
          <p className="font-bold text-slate-900">{t("otherStoreTitle")}</p>
          <p className="mt-1 text-xs text-muted">
            {t("otherStoreBody", { store: textOf(summary.store.name, locale) })}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <button
              type="button"
              className={primaryButtonClass}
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
