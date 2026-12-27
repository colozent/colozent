"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "./primitives";

const ease = [0.22, 1, 0.36, 1] as const;
const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, transition: { duration: 0.7, ease }, y: 0 },
};
export default function CreationSection() {
  return (
    <section id="platform" className="px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-120px", once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        className="mx-auto max-w-[1440px]"
      >
        <motion.div variants={reveal}>
          <SectionHeading
            eyebrow="AI-guided setup"
            title={
              <>
                Describe the job.
                <br />
                Get the agent.
              </>
            }
            body="Explain what the agent should do in plain language. Colozent turns that requirement into a voice agent you can review and test."
          />
        </motion.div>
        <motion.div
          variants={reveal}
          className="bg-fog mt-8 grid gap-2 rounded-3xl p-2 sm:grid-cols-3"
        >
          {[
            ["01", "Explain the requirement"],
            ["02", "Colozent builds the agent"],
            ["03", "Review and test"],
          ].map(([step, label]) => (
            <div
              key={step}
              className="flex items-center gap-3 rounded-[18px] bg-white px-4 py-3"
            >
              <span className="bg-lavender-field text-voltage-violet grid h-7 w-7 place-items-center rounded-full text-[10px] font-bold">
                {step}
              </span>
              <span className="text-midnight-ink text-sm font-semibold">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
        <motion.div
          variants={reveal}
          className="border-lavender-mist/20 rounded-featured bg-muted mt-4 grid overflow-hidden border lg:grid-cols-[1.08fr_.92fr]"
        >
          <div className="noise relative min-h-[540px] overflow-hidden p-5 sm:p-9">
            <div className="bg-voltage-violet/20 absolute top-20 -left-32 h-80 w-80 rounded-full blur-[80px]" />
            <div className="bg-magenta-spark/20 absolute -right-20 bottom-0 h-72 w-72 rounded-full blur-[90px]" />
            <div className="relative mx-auto max-w-[560px] rounded-[28px] border border-white/80 bg-white/80 p-4 shadow-[0_24px_70px_rgba(95,37,158,.12)] backdrop-blur-xl sm:p-5">
              <div className="border-mist/70 flex items-center gap-3 border-b pb-4">
                <div className="bg-voltage-violet grid h-9 w-9 place-items-center rounded-xl text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">
                    Build with Colozent
                  </div>
                  <div className="text-slate text-xs">
                    Agent setup assistant
                  </div>
                </div>
              </div>
              <div className="space-y-4 py-5 text-sm leading-6">
                <div className="bg-fog text-graphite max-w-[86%] rounded-2xl rounded-tl-md p-4">
                  What should your new agent help your business with?
                </div>
                <div className="bg-voltage-violet ml-auto max-w-[82%] rounded-2xl rounded-tr-md p-4 text-white">
                  Qualify leads for our software business and follow up in Hindi
                  or English.
                </div>
                <div className="bg-fog text-graphite max-w-[90%] rounded-2xl rounded-tl-md p-4">
                  Got it. I’ll prepare an outbound sales agent. Should it keep
                  calls brief or explore requirements in detail?
                </div>
                <div className="flex gap-2 pl-1">
                  <button className="border-voltage-violet/25 text-ultra-violet rounded-full border bg-white px-3 py-2 text-xs font-semibold">
                    Brief qualification
                  </button>
                  <button className="border-mist text-graphite rounded-full border bg-white px-3 py-2 text-xs font-semibold">
                    Detailed discovery
                  </button>
                </div>
              </div>
              <div className="border-mist text-slate flex items-center gap-2 rounded-2xl border bg-white p-2 pl-4 text-sm">
                Describe how your agent should work…
                <button className="bg-midnight-ink ml-auto grid h-9 w-9 place-items-center rounded-xl text-white">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="bg-midnight-ink relative flex flex-col justify-between p-7 text-white sm:p-10">
            <div>
              <div className="mb-8 flex items-center justify-between">
                <span className="text-lavender-mist text-xs font-bold tracking-[.14em] uppercase">
                  Agent prepared
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs">
                  Draft
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="from-voltage-violet to-magenta-spark grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br">
                  <BriefcaseBusiness className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-.03em]">
                    Outbound sales
                  </h3>
                  <p className="mt-1 text-sm text-white/55">
                    Lead qualification agent
                  </p>
                </div>
              </div>
              <div className="mt-10 space-y-1">
                {[
                  ["Goal", "Qualify software leads"],
                  ["Direction", "Outbound calls"],
                  ["Languages", "Hindi + English"],
                  ["Tone", "Clear and concise"],
                  ["Calls", "Stored for review"],
                ].map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between border-b border-white/10 py-4 text-sm"
                  >
                    <span className="text-white/50">{key}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="text-midnight-ink mt-10 flex items-center justify-between rounded-xl bg-white px-5 py-4 text-sm font-semibold transition-transform hover:-translate-y-0.5">
              Continue configuration <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
