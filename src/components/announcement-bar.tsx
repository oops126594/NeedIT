"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CloseIcon } from "@/components/icons";

export function AnnouncementBar() {
  const t = useTranslations("Home");
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Announcement"
      className="relative z-50 flex items-center justify-center overflow-hidden bg-gradient-to-r from-[#ff4742] via-[#ff5d4f] to-[#f97316] px-4 py-1.5 text-center text-xs font-bold text-white shadow-xs"
    >
      <div className="flex items-center justify-center gap-2">
        <span className="relative flex size-2 shrink-0 items-center justify-center">
          <span className="animate-ping absolute size-full rounded-full bg-white opacity-75" />
          <span className="relative size-1.5 rounded-full bg-white" />
        </span>
        <span className="truncate sm:overflow-visible">
          {t("announcement")}
        </span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/80 transition hover:bg-white/20 hover:text-white"
        aria-label="Dismiss banner"
      >
        <CloseIcon className="size-3" />
      </button>
    </aside>
  );
}
