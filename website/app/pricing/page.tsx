import type { Metadata } from "next";

import PricingPageContent from "./components/pricing-page-content";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  description:
    "Colozent AI receptionist plans: Starter Pro ₹22,500/month with 5,000 AI call minutes, Growth ₹65,000/month with 15,000 minutes, and Ultra ₹2,00,000/month with 50,000 minutes — managed telephony, dashboard and support included.",
  title: "Pricing — Starter Pro, Growth & Ultra Plans",
};
export default function PricingPage() {
  return <PricingPageContent />;
}
