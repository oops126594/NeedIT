import { CommercialMarketplace } from "@/components/commercial-marketplace";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "NEEDIT Instant Mart — 15-Minute Groceries, Tech & Essentials",
  description: "Top-tier instant commercial marketplace all over Saudi Arabia with 20 categories and 100+ isolated commercial products.",
};

export default function InstantMartPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] p-6 text-center text-slate-400 font-bold">Loading Instant Mart...</div>}>
      <CommercialMarketplace />
    </Suspense>
  );
}
