"use client";

import { useEffect } from "react";
import { secondaryButtonClass } from "@/components/styles";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function LocaleError({ error, reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("Common");
  const router = useRouter();

  useEffect(() => {
    console.error("NeedIT LocaleError boundary:", error);
  }, [error]);

  function handleRetry() {
    if (/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(error.message)) {
      window.location.reload();
      return;
    }
    router.refresh();
    reset();
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-10">
      <h1 className="text-2xl font-semibold">{t("error")}</h1>
      <button type="button" className={secondaryButtonClass} onClick={handleRetry}>
        {t("retry")}
      </button>
    </div>
  );
}
