import type { Metadata } from "next";

import VoiceDemoSection from "@/components/landing/voice-demo-section";

export const metadata: Metadata = {
  alternates: { canonical: "/demo" },
  description:
    "Free live demo of the Colozent AI voice agent — no signup, no login, no wallet. Pick an industry and one of 8 Indian language personas, then press play to hear real Sarvam TTS samples.",
  title: "Free Live Voice Agent Demo — No Signup | Colozent",
};

export default function DemoPage() {
  return (
    <main className="pt-24 sm:pt-28">
      <VoiceDemoSection />
    </main>
  );
}
