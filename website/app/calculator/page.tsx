import type { Metadata } from "next";

import CostCalculatorSection from "@/components/landing/cost-calculator-section";

export const metadata: Metadata = {
  alternates: { canonical: "/calculator" },
  description:
    "Build your AI voice agent and price it live: slide monthly call minutes, pick your STT, LLM and TTS models with current INR per-minute rates, and see the total update instantly. Telephony quoted separately; compare against BPO desks and human reception.",
  title: "Cost Calculator — Price Your AI Voice Agent in INR",
};

export default function CalculatorPage() {
  return (
    <main className="pt-24 sm:pt-28">
      <CostCalculatorSection />
    </main>
  );
}
