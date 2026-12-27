import type { Metadata } from "next";

import PricingPageContent from "./components/pricing-page-content";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  description:
    "Simple pay-per-minute pricing for AI voice agents. Add funds to a wallet, see per-minute rates upfront, and pay only for completed calls.",
  title: "Pricing — Pay-Per-Minute AI Voice Agents",
};
export default function PricingPage() {
  return <PricingPageContent />;
}
