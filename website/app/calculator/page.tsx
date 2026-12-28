import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";

import Header from "@/components/landing/header";
import Footer from "@/components/landing/footer";
import CostCalculatorSection from "@/components/landing/cost-calculator-section";
import PageCta from "@/components/page-cta";
import PageHero from "@/components/page-hero";
import { includedInEveryPackage } from "@/content/pricing-plans";

export const metadata: Metadata = {
  alternates: { canonical: "/calculator" },
  description:
    "Build your AI voice agent and price it live: slide monthly call minutes, pick your STT, LLM and TTS models with current INR per-minute rates, and see the total update instantly. Telephony quoted separately; compare against BPO desks and human reception.",
  title: "Cost Calculator — Price Your AI Voice Agent in INR",
};

const faqs = [
  {
    q: "How are minutes counted?",
    a: "Connected talk minutes only — rings, voicemails and abandoned calls are never billed. The slider minutes apply to all three layers of every call.",
  },
  {
    q: "What does telephony cover?",
    a: "Your phone number rental and carrier per-minute charges. They are billed at actuals and always shown separately — never baked into the model total.",
  },
  {
    q: "Can I change models later?",
    a: "Yes, per agent and at any time. Switch to a cheaper STT for high-volume lines, or a richer TTS voice for premium customers — the calculator shows the difference instantly.",
  },
];

export default function CalculatorPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Transparent pricing"
        title={
          <>
            Build your agent.
            <br />
            Watch the price stay small.
          </>
        }
        body="Slide the minutes, pick your STT, LLM and TTS models — the monthly cost updates instantly, in rupees, with nothing hidden inside."
        bullets={[
          "Live INR per-minute rates",
          "Telephony quoted separately",
          "Switch models anytime",
        ]}
      />

      <CostCalculatorSection standalone />

      <section className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <div className="bg-brand-tint mx-auto max-w-[1440px] rounded-[32px] p-6 sm:p-10">
          <h2 className="text-midnight-ink text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.1] font-bold tracking-[-.03em] lg:font-semibold">
            Included with every configuration.
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {includedInEveryPackage.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-2xl bg-white/85 p-4 text-sm font-semibold text-graphite"
              >
                <BadgeCheck className="text-brand mt-0.5 h-4 w-4 shrink-0" />
                {item}
              </div>
            ))}
          </div>
          <p className="text-graphite/80 mt-5 text-xs leading-5">
            Managed plans bundle these with generous minute slabs — see{" "}
            <a href="/pricing" className="text-brand-deep font-bold underline">
              pricing
            </a>{" "}
            for Starter Pro, Growth and Ultra.
          </p>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-3">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="border-mist rounded-[26px] border bg-white p-6"
            >
              <div className="text-midnight-ink text-base font-bold">
                {item.q}
              </div>
              <p className="text-slate mt-2 text-sm leading-6">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <PageCta
        title="Lock this number into a plan."
        body="Send us your configuration and call volume — we'll confirm the final quote, provision your number and go live on your phones."
        secondary={{ href: "/pricing", label: "See managed plans" }}
      />
      <Footer />
    </main>
  );
}
