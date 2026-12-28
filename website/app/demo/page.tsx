import type { Metadata } from "next";
import { AudioLines, Languages, ScrollText } from "lucide-react";

import Header from "@/components/landing/header";
import Footer from "@/components/landing/footer";
import VoiceDemoSection from "@/components/landing/voice-demo-section";
import PageCta from "@/components/page-cta";
import PageHero from "@/components/page-hero";

export const metadata: Metadata = {
  alternates: { canonical: "/demo" },
  description:
    "Free live demo of the Colozent AI voice agent — no signup, no login, no wallet. Pick an industry and one of 8 Indian language personas, then press play to hear real Sarvam TTS samples.",
  title: "Free Live Voice Agent Demo — No Signup | Colozent",
};

const hearing = [
  {
    icon: AudioLines,
    title: "Studio-grade neural voices",
    body: "Samples are rendered with Sarvam's Bulbul TTS — the same engine your live agent speaks with, not a canned recording from another product.",
  },
  {
    icon: Languages,
    title: "One persona per language",
    body: "Priya for Hindi, Kabir for English, Meera for Tamil and five more — each caller hears one consistent, familiar voice for their language.",
  },
  {
    icon: ScrollText,
    title: "Real industry scripts",
    body: "Real-estate visits, clinic appointments, support triage, insurance renewals, hotel bookings — the exact conversations your business lives on.",
  },
];

const faqs = [
  {
    q: "Is the demo really free?",
    a: "Yes — no signup, no card, no wallet. Play any sample as many times as you like, on any device.",
  },
  {
    q: "Can the agent speak my own script?",
    a: "Absolutely. Your agent is trained on your greeting, your services, your prices and your FAQs — in every language you switch on.",
  },
  {
    q: "What if I like what I hear?",
    a: "Price your configuration in the cost calculator, then talk to sales for a pilot on your real phone number — usually live within a week.",
  },
];

export default function DemoPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Free live demo · no signup"
        title={
          <>
            Hear it run
            <br />
            your business.
          </>
        }
        body="Pick an industry and a language, then press play. Every sample is free for anyone to test — no login, no wallet, no commitment."
        bullets={["No login or card", "Unlimited listens", "8 Indian languages"]}
      />

      <VoiceDemoSection standalone />

      <section className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-midnight-ink text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.08] font-bold tracking-[-.035em] lg:font-semibold lg:tracking-[-.05em]">
            What you're hearing.
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {hearing.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-mist rounded-[26px] border bg-white p-6 transition-shadow hover:shadow-[0_16px_40px_rgba(82,26,26,.08)]"
                >
                  <span className="bg-gold-tint text-gold-deep grid h-11 w-11 place-items-center rounded-2xl">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="text-midnight-ink mt-4 text-base font-bold">
                    {item.title}
                  </div>
                  <p className="text-slate mt-2 text-sm leading-6">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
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
        title="Liked what you heard?"
        body="Your agent can greet callers like this on your own number — in every language your customers speak. Start with a pilot, scale when it earns it."
        secondary={{ href: "/calculator", label: "Price your agent" }}
      />
      <Footer />
    </main>
  );
}
