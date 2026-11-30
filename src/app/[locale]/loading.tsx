import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Common");
  return (
    <div className="flex flex-col gap-5 py-4" aria-busy="true" aria-live="polite">
      <p className="sr-only">{t("loading")}</p>
      <div className="motion-safe:animate-pulse h-44 w-full rounded-[26px] bg-[#0B3B36]/15" />
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="motion-safe:animate-pulse h-24 rounded-2xl bg-white border border-[#EAEFEA]" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, idx) => (
          <div key={idx} className="motion-safe:animate-pulse h-60 rounded-2xl bg-white border border-[#EAEFEA]" />
        ))}
      </div>
    </div>
  );
}
