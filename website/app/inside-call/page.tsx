import type { Metadata } from "next";

import InsideCallSection from "@/components/landing/inside-call-section";

export const metadata: Metadata = {
  alternates: { canonical: "/inside-call" },
  description:
    "Watch a real booking call turn by turn: the STT layer hears, the LLM layer decides, the TTS layer speaks — and after the hang-up every call becomes structured data with transcript, outcome and AI summary.",
  title: "Inside Every Call — How the Colozent Voice Agent Works",
};

export default function InsideCallPage() {
  return (
    <main className="pt-24 sm:pt-28">
      <InsideCallSection />
    </main>
  );
}
