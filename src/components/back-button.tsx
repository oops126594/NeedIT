"use client";

import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function BackButton() {
  const t = useTranslations("Common");
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push("/");
      }}
      className="group inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur transition-all duration-200 hover:border-accent/40 hover:bg-white hover:text-accent-text hover:shadow active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
      <span>{t("back")}</span>
    </button>
  );
}
