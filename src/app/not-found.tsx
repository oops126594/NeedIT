import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex size-20 items-center justify-center rounded-3xl bg-rose-50 text-3xl font-black text-rose-500 shadow-sm">
        404
      </div>
      <div>
        <h1 className="text-2xl font-black text-slate-900">هذه الصفحة غير موجودة</h1>
        <p className="mt-1 text-sm text-slate-500">We can&apos;t find that page.</p>
      </div>
      <div className="mt-4 flex gap-3">
        <Link
          href="/ar"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-r from-accent to-[#ff5d4f] px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 active:scale-95"
        >
          الرئيسية
        </Link>
        <Link
          href="/en"
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 shadow-xs transition hover:bg-slate-50 active:scale-95"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
