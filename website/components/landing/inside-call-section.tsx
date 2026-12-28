"use client";

import { motion } from "framer-motion";
import {
  AudioLines,
  Brain,
  CalendarCheck,
  Ear,
  FileText,
  MessageSquare,
  Smile,
  UserRound,
} from "lucide-react";

import { Eyebrow } from "./primitives";

const turns: {
  who: "caller" | "agent" | "layer";
  text: string;
  layer?: "stt" | "llm" | "tts";
}[] = [
  {
    who: "caller",
    text: "Hello? I need to book a dental cleaning sometime this week.",
  },
  { who: "layer", layer: "stt", text: "STT · heard & transcribed in 0.4s" },
  {
    who: "agent",
    text: "Of course! Dr. Mehta has slots on Thursday 11:30 AM or Saturday 9:00 AM. Which suits you better?",
  },
  { who: "caller", text: "Saturday works. My name is Ravi Kumar." },
  {
    who: "layer",
    layer: "llm",
    text: "LLM · intent “booking” · checked live availability",
  },
  {
    who: "agent",
    text: "Booked — Saturday 9:00 AM with Dr. Mehta. I've sent an SMS confirmation. Anything else I can help with?",
  },
  { who: "caller", text: "No, that's all. Thank you!" },
  { who: "layer", layer: "tts", text: "TTS · replied in a natural voice, 210ms latency" },
];

const layerStyles = {
  llm: "bg-gold-tint text-gold-deep",
  stt: "bg-brand-tint text-brand-deep",
  tts: "bg-fog text-graphite",
};

const captured = [
  { icon: UserRound, label: "Caller name", value: "Ravi Kumar" },
  { icon: MessageSquare, label: "Purpose", value: "Dental cleaning" },
  { icon: CalendarCheck, label: "Outcome", value: "Booked · Sat 9:00 AM" },
  { icon: Smile, label: "Sentiment", value: "Positive" },
];

export default function InsideCallSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="inside-call"
      className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1440px]">
{!standalone && (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Inside every call</Eyebrow>
            <h2 className="text-midnight-ink text-[clamp(2.7rem,4.8vw,4.7rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.065em] lg:leading-[.95]">
              Hear it think.
              <br />
              Watch it work.
            </h2>
          </div>
          <p className="text-slate max-w-[480px] text-base leading-7">
            A real booking call, turn by turn: the STT layer hears, the LLM
            layer decides, the TTS layer speaks — and everything lands in your
            dashboard the moment the call ends.
          </p>
        </div>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_.85fr] lg:gap-6">
          {/* conversation replay */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="border-mist rounded-[32px] border bg-white p-5 shadow-[0_24px_70px_rgba(82,26,26,.08)] sm:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="text-midnight-ink text-sm font-bold">
                Live call replay · Dr. Mehta's clinic
              </div>
              <span className="bg-brand-tint text-brand-deep flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
                <span className="bg-brand h-1.5 w-1.5 animate-pulse rounded-full" />
                02:14
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {turns.map((turn, index) =>
                turn.who === "layer" ? (
                  <motion.div
                    key={turn.text}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.15 + index * 0.12 }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${layerStyles[turn.layer!]}`}
                  >
                    {turn.layer === "stt" ? (
                      <Ear className="h-3 w-3" />
                    ) : turn.layer === "llm" ? (
                      <Brain className="h-3 w-3" />
                    ) : (
                      <AudioLines className="h-3 w-3" />
                    )}
                    {turn.text}
                  </motion.div>
                ) : (
                  <motion.div
                    key={turn.text}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.15 + index * 0.12 }}
                    className={`flex ${turn.who === "agent" ? "justify-end" : "justify-start"}`}
                  >
                    <p
                      className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 font-medium sm:max-w-[75%] ${
                        turn.who === "agent"
                          ? "bg-midnight-ink rounded-br-md text-white"
                          : "border-mist rounded-bl-md border bg-white text-graphite"
                      }`}
                    >
                      {turn.text}
                    </p>
                  </motion.div>
                ),
              )}
            </div>
          </motion.div>

          {/* post-call summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-midnight-ink relative overflow-hidden rounded-[32px] p-6 text-white sm:p-8"
          >
            <div className="bg-brand/30 pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full blur-[90px]" />
            <div className="bg-gold/15 pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-[90px]" />
            <div className="relative">
              <div className="text-gold-soft text-[11px] font-bold tracking-[.14em] uppercase">
                After the hang-up
              </div>
              <h3 className="mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.12] font-bold tracking-[-.03em] lg:font-semibold">
                Every call becomes structured data.
              </h3>
              <div className="mt-6 space-y-3">
                {captured.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[.06] p-3.5"
                    >
                      <span className="bg-gold text-midnight-ink grid h-9 w-9 shrink-0 place-items-center rounded-xl">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-white/70">
                          {item.label}
                        </div>
                        <div className="truncate text-sm font-semibold">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {(
                  [
                    [FileText, "Transcript stored"],
                    [MessageSquare, "SMS confirmation sent"],
                    [Brain, "AI summary in 28s"],
                  ] as [typeof FileText, string][]
                ).map(([Icon, label]) => (
                  <span
                    key={label}
                    className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[.06] px-3 py-1.5 text-[11px] font-semibold text-white/82"
                  >
                    <Icon className="text-gold h-3 w-3" />
                    {label}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-white/70">
                Answered in 2 rings · zero hold music · your team sees the
                enquiry before the caller reaches the door.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
