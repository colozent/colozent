import type { Metadata } from "next";
import {
  Brain,
  CalendarCheck,
  FileText,
  MessageSquare,
  Smile,
  UserRoundCheck,
} from "lucide-react";

import Header from "@/components/landing/header";
import Footer from "@/components/landing/footer";
import InsideCallSection from "@/components/landing/inside-call-section";
import PageCta from "@/components/page-cta";
import PageHero from "@/components/page-hero";

export const metadata: Metadata = {
  alternates: { canonical: "/inside-call" },
  description:
    "Watch a real booking call turn by turn: the STT layer hears, the LLM layer decides, the TTS layer speaks — and after the hang-up every call becomes structured data with transcript, outcome and AI summary.",
  title: "Inside Every Call — How the Colozent Voice Agent Works",
};

const outcomes = [
  {
    icon: FileText,
    title: "Word-for-word transcript",
    body: "Every call is transcribed in the caller's language and stored against the contact, ready to search or audit.",
  },
  {
    icon: Brain,
    title: "AI summary in seconds",
    body: "Intent, outcome and next steps are distilled automatically — your team reads 3 lines instead of 6 minutes of audio.",
  },
  {
    icon: CalendarCheck,
    title: "Bookings & actions done live",
    body: "Slots checked, appointments created, confirmations sent — the agent acts while the caller is still on the line.",
  },
  {
    icon: Smile,
    title: "Sentiment & outcome tags",
    body: "Positive, neutral or upset; booked, queried or escalated — every call is tagged so trends surface on their own.",
  },
  {
    icon: UserRoundCheck,
    title: "CRM-ready caller fields",
    body: "Name, purpose, preferred time and language are captured as clean fields — paste-straight-into-your-CRM clean.",
  },
  {
    icon: MessageSquare,
    title: "Instant SMS / WhatsApp proof",
    body: "The caller gets a written confirmation before the call ends, so nothing is misremembered on either side.",
  },
];

const flow = [
  ["01", "Phone rings", "Picked up in two rings — day, night or Monday rush."],
  ["02", "Agent greets", "Your brand's voice, in the caller's language."],
  ["03", "Understands", "STT hears, LLM reads intent, context and history."],
  ["04", "Acts", "Books, answers, quotes or escalates to a human."],
  ["05", "Confirms & logs", "SMS to the caller, summary to your dashboard."],
];

export default function InsideCallPage() {
  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Inside every call"
        title={
          <>
            Hear it think.
            <br />
            Watch it work.
          </>
        }
        body="Most vendors show you a demo script. We show you the machinery: what each layer does mid-call, and exactly what lands in your dashboard when the caller hangs up."
        stats={[
          ["2 rings", "average pickup"],
          ["210 ms", "reply latency"],
          ["11+", "languages spoken"],
          ["24/7", "no breaks, no hold"],
        ]}
      />

      <InsideCallSection standalone />

      <section className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-midnight-ink text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.08] font-bold tracking-[-.035em] lg:font-semibold lg:tracking-[-.05em]">
            Everything the call leaves behind.
          </h2>
          <p className="text-slate mt-3 max-w-[620px] text-base leading-7">
            A missed call costs more than the call itself — it costs the
            booking, the review and the referral. Every Colozent call ends as
            structured, usable business data.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-mist rounded-[26px] border bg-white p-6 transition-shadow hover:shadow-[0_16px_40px_rgba(82,26,26,.08)]"
                >
                  <span className="bg-brand-tint text-brand grid h-11 w-11 place-items-center rounded-2xl">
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
        <div className="bg-brand-tint mx-auto max-w-[1440px] rounded-[32px] p-6 sm:p-10">
          <h2 className="text-midnight-ink text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.1] font-bold tracking-[-.03em] lg:font-semibold">
            The five beats of every call.
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {flow.map(([step, title, body]) => (
              <div key={step} className="rounded-[22px] bg-white/80 p-5">
                <div className="text-brand text-xs font-bold">{step}</div>
                <div className="text-midnight-ink mt-2 text-sm font-bold">
                  {title}
                </div>
                <p className="text-slate mt-1.5 text-xs leading-5">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Put this on your phones this week."
        body="Tell us which calls your business misses most — bookings, support, follow-ups — and we'll configure an agent that handles them end to end."
        secondary={{ href: "/demo", label: "Hear a live sample" }}
      />
      <Footer />
    </main>
  );
}
