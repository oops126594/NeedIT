"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CloseIcon, LightningIcon } from "@/components/icons";

export function AnnouncementBar() {
  const t = useTranslations("Home");
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Announcement"
      className="relative z-50 hidden md:flex items-center justify-center bg-[#0F3F22] px-4 py-1 text-center text-[11px] font-medium text-[#CBE3DF] border-b border-white/10"
    >
      <div className="flex items-center justify-center gap-1.5">
        <LightningIcon className="size-3 text-[#FDE047] shrink-0" />
        <span className="truncate">{t("announcement")}</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
        aria-label="Dismiss banner"
      >
        <CloseIcon className="size-3" />
      </button>
    </aside>
  );
}
