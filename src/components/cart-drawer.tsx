"use client";

import { Link } from "@/i18n/navigation";
import { FREE_DELIVERY_THRESHOLD_HALALAS, formatSar } from "@/lib/money";
import { MAX_QUANTITY } from "@/lib/orders";
import { ProductImage } from "@/components/product-image";
import { textOf } from "@/lib/text";
import { useShop } from "@/components/shop-provider";
import { useAppLocale } from "@/components/use-app-locale";
import { CartIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon, ArrowRightIcon } from "@/components/icons";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const tCart = useTranslations("Cart");
  const tProduct = useTranslations("Product");
  const locale = useAppLocale();
  const isAr = locale === "ar";
  const { ready, summary, cartCount, setQuantity } = useShop();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD_HALALAS - summary.subtotal);
  const progressPct = Math.min(100, (summary.subtotal / FREE_DELIVERY_THRESHOLD_HALALAS) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={tCart("title")}>
      <div className="fixed inset-0 bg-[#14532D]/50 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Forest Header */}
        <div className="flex items-center justify-between bg-[#14532D] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-white text-[#14532D]">
              <CartIcon className="size-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold">{tCart("title")}</h2>
              <p className="text-[11px] text-[#A8C9C4]">
                {cartCount} {isAr ? "منتجات في السلة" : cartCount === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        {/* Free delivery meter */}
        {ready && summary.detailed.length > 0 && <div className="border-b border-[#E5E7EB] bg-[#F5F7F5] px-5 py-3 text-xs">
          <div className="flex items-center justify-between font-semibold text-[#0F2320]">
            <span>
              {remaining === 0
                ? tCart("freeDeliveryUnlocked")
                : tCart("freeDeliveryRemaining", { amount: formatSar(remaining, locale) })}
            </span>
          </div>
          <div aria-hidden="true" className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE4DF]">
            <div className="h-full rounded-full bg-[#22C55E] transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>
        </div>}

        {/* Cart Lines */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {!ready ? (
            <div className="space-y-3 py-4">
              <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
            </div>
          ) : summary.detailed.length === 0 || !summary.store ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-[#F5F7F5] text-[#14532D]">
                <CartIcon className="size-7" />
              </span>
              <p className="text-sm font-bold text-[#0F2320]">{tCart("empty")}</p>
              <Link
                href="/"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#14532D] px-6 text-xs font-bold text-white hover:bg-[#166534]"
              >
                {tCart("emptyAction")}
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFBF9] px-3 py-2 text-xs text-[#5C6B67]">
                <span className="font-bold text-[#14532D]">{textOf(summary.store.name, locale)}</span>
                <span className="mx-1.5">·</span>
                <span>{textOf(summary.store.area, locale)}</span>
              </div>

              <ul className="divide-y divide-[#F0F2F0]">
                {summary.detailed.map((item) => (
                  <li key={item.product.id} className="flex items-center gap-3 py-3">
                    <Link href={`/products/${item.product.id}`} onClick={onClose} className="size-14 shrink-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-1">
                      <ProductImage
                        productId={item.product.id}
                        categoryId={item.product.categoryId}
                        imageUrl={item.product.imageUrl}
                        compact
                        alt={textOf(item.product.name, locale)}
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link href={`/products/${item.product.id}`} onClick={onClose} className="block truncate text-xs font-bold text-[#0F2320] hover:text-[#14532D]">
                        {textOf(item.product.name, locale)}
                      </Link>
                      <p className="mt-0.5 text-xs font-bold tabular-nums text-[#14532D]">
                        {formatSar(item.lineHalalas, locale)}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <div className="inline-flex h-7 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F5F7F5] p-0.5">
                          <button
                            type="button"
                            aria-label={tProduct("decrease")}
                            onClick={() => setQuantity(item.product.id, item.line.quantity - 1)}
                            className="flex size-6 items-center justify-center rounded-md bg-white text-[#14532D] border border-[#E5E7EB] hover:bg-[#14532D] hover:text-white"
                          >
                            <MinusIcon className="size-3 stroke-[2.2]" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-bold tabular-nums text-[#0F2320]">
                            {item.line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={tProduct("increase")}
                            disabled={item.line.quantity >= MAX_QUANTITY}
                            onClick={() => setQuantity(item.product.id, item.line.quantity + 1)}
                            className="flex size-6 items-center justify-center rounded-md bg-[#14532D] text-white hover:bg-[#166534] disabled:opacity-40"
                          >
                            <PlusIcon className="size-3 stroke-[2.2]" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setQuantity(item.product.id, 0)}
                          aria-label={tCart("remove", { name: textOf(item.product.name, locale) })}
                          className="rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <TrashIcon className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {summary.detailed.length > 0 && summary.store && (
          <div className="border-t border-[#E5E7EB] bg-[#FAFBF9] p-5 space-y-3">
            <dl className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5C6B67]">
                <dt>{tCart("subtotal")}</dt>
                <dd className="font-semibold tabular-nums text-[#0F2320]">{formatSar(summary.subtotal, locale)}</dd>
              </div>
              <div className="flex justify-between text-[#5C6B67]">
                <dt>{tCart("delivery")}</dt>
                <dd className="font-semibold tabular-nums text-[#0F2320]">{formatSar(summary.delivery, locale)}</dd>
              </div>
              <div className="flex justify-between border-t border-[#E5E7EB] pt-2 text-sm font-bold text-[#0F2320]">
                <dt>{tCart("total")}</dt>
                <dd className="tabular-nums text-[#14532D]">{formatSar(summary.total, locale)}</dd>
              </div>
            </dl>

            {!summary.store.isOpen && <p role="status" className="rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">{tCart("closed")}</p>}
            <div className={`grid gap-2.5 ${summary.store.isOpen ? "grid-cols-2" : ""}`}>
              <Link
                href="/cart"
                onClick={onClose}
                className="flex h-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-xs font-bold text-[#0F2320] hover:bg-[#F5F7F5]"
              >
                {tCart("title")}
              </Link>
              {summary.store.isOpen && <Link
                href="/checkout"
                onClick={onClose}
                className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#14532D] text-xs font-bold text-white hover:bg-[#166534]"
              >
                <span>{tCart("checkout")}</span>
                <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
              </Link>}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
