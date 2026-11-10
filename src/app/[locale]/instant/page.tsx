import { CommercialMarketplace } from "@/components/commercial-marketplace";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NEEDIT Instant Mart — 15-Minute Groceries, Tech & Essentials",
  description: "Top-tier instant commercial marketplace in Riyadh with 20 categories and 100+ isolated commercial products.",
};

export default function InstantMartPage() {
  return <CommercialMarketplace />;
}
