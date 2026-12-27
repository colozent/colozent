"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  AudioLines,
  Building2,
  Code2,
  Languages,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";

const principles = [
  {
    icon: AudioLines,
    text: "Build conversations around listening, interruption, context, and clear responses—not rigid phone trees.",
    title: "Natural by design",
  },
  {
    icon: SlidersHorizontal,
    text: "Give business teams a direct path from describing a role to reviewing and running an agent.",
    title: "Simple to operate",
  },
  {
    icon: Languages,
    text: "Support conversations across Indian languages without treating language as an afterthought.",
    title: "Made for multilingual calls",
  },
  {
    icon: ShieldCheck,
    text: "Make costs, controls, call records, and compliance information understandable to the teams using them.",
    title: "Trust must be visible",
  },
];
const companyPoints = [
  {
    icon: Building2,
    text: "Colozent is based in Bengaluru,Karnataka and serves businesses in India.",
    title: "Established in 2026",
  },
  {
    icon: Code2,
    text: "Its work spans custom software, web and mobile development, digital solutions, and scalable business systems.",
    title: "End-to-end technology capability",
  },
  {
    icon: Sparkles,
    text: "Colozent technology practice includes AI and other emerging solutions built around specific business requirements.",
    title: "Experience with emerging technology",
  },
];

export default function AboutPageContent() {
  return (
    <main id="top" className="text-midnight-ink bg-white">
      <Header />
      <section className="relative overflow-hidden px-5 pt-36 pb-20 sm:px-8 lg:pt-44">
        <div className="absolute top-20 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,154,255,.36),rgba(255,222,177,.17)_45%,transparent_72%)] blur-2xl" />
        <div className="relative mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-[960px] text-center"
          >
            <div className="text-voltage-violet text-xs font-bold tracking-[.14em] uppercase">
              About Colozent
            </div>
            <h1 className="mt-6 text-[clamp(3.7rem,8vw,7.5rem)] leading-[.88] font-semibold tracking-[-.075em]">
              A voice workforce businesses can actually operate.
            </h1>
            <p className="text-slate mx-auto mt-8 max-w-[720px] text-lg leading-8">
              Colozent is a self-serve AI voice-agent product for inbound and
              outbound business calls. It brings agent creation, voices,
              languages, models, usage, and call activity into one focused
              workspace.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-midnight-ink relative mt-16 overflow-hidden rounded-[42px] p-7 text-white sm:p-12 lg:p-14"
          >
            <div className="bg-voltage-violet/35 absolute -top-32 -right-28 h-96 w-96 rounded-full blur-[90px]" />
            <div className="relative grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
              <div>
                <div className="text-lavender-mist text-xs font-bold tracking-[.14em] uppercase">
                  Why we’re building it
                </div>
                <h2 className="mt-5 text-[clamp(2.7rem,5vw,4.8rem)] leading-[.96] font-semibold tracking-[-.06em]">
                  Business calls need a better operating layer.
                </h2>
              </div>
              <p className="max-w-155 text-base leading-8 text-white/60">
                Phone conversations still carry important customer intent, but
                traditional automation often makes them harder. Colozent is
                being designed to let teams define the work clearly, choose how
                the agent sounds, understand what it costs, and improve it from
                real conversations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-360">
          <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
            <div>
              <div className="text-voltage-violet text-xs font-bold tracking-[.14em] uppercase">
                The company behind Colozent
              </div>
              <h2 className="mt-5 text-[clamp(2.8rem,5vw,4.7rem)] leading-[.79] font-semibold tracking-[-.06em]">
                Developed by <br />{" "}
                <span className="text-destructive text-[clamp(2.8rem,5vw,3.8rem)]">
                  Colozent Developer Team
                </span>
              </h2>
            </div>
            <div>
              <p className="text-slate max-w-170 text-base leading-8">
                Colozent is being developed by Colozent core developer, a
                technology company focused on building tailored, scalable
                solutions for business needs. The product combines
                software-delivery experience with a focused approach to
                practical AI voice operations.
              </p>
              {/* <a
                href="https://kriscent.in"
                target="_blank"
                rel="noreferrer"
                className="group text-voltage-violet mt-5 inline-flex items-center gap-2 text-sm font-semibold"
              >
                Visit Kriscent Techno Hub{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a> */}
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {companyPoints.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  key={item.title}
                  className="border-mist bg-fog/45 rounded-[28px] border p-7"
                >
                  <span className="text-voltage-violet shadow-subtle grid h-11 w-11 place-items-center rounded-2xl bg-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-7 text-lg font-semibold">{item.title}</h3>
                  <p className="text-slate mt-3 text-sm leading-7">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-360">
          <div className="max-w-175">
            <div className="text-voltage-violet text-xs font-bold tracking-[.14em] uppercase">
              Product principles
            </div>
            <h2 className="mt-5 text-[clamp(2.8rem,5vw,4.7rem)] leading-[.97] font-semibold tracking-[-.06em]">
              Clear choices. Useful conversations.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -5 }}
                  key={item.title}
                  className="border-mist bg-fog/45 rounded-[30px] border p-7 sm:p-8"
                >
                  <span className="text-voltage-violet shadow-subtle grid h-12 w-12 place-items-center rounded-2xl bg-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold">{item.title}</h3>
                  <p className="text-slate mt-3 max-w-[520px] text-sm leading-7">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="bg-lavender-field mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 rounded-[38px] p-8 sm:p-12 lg:flex-row lg:items-end">
          <div>
            <div className="text-voltage-violet text-xs font-bold tracking-[.14em] uppercase">
              Build with us
            </div>
            <h2 className="mt-4 max-w-[760px] text-[clamp(2.5rem,5vw,4.2rem)] leading-[1] font-semibold tracking-[-.055em]">
              Tell us which calls your business needs to handle.
            </h2>
          </div>
          <a
            href="/contact"
            className="group bg-voltage-violet inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full px-6 text-sm font-semibold text-white"
          >
            Contact us{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
