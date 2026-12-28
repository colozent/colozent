'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeIndianRupee,
  Languages,
  SlidersHorizontal,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const providers = [
  { logo: '/images/providers/openai.png', name: 'OpenAI', rate: 'from ₹5.20/min' },
  { logo: '/images/providers/gemini.png', name: 'Gemini', rate: 'from ₹4.60/min' },
  { logo: '/images/providers/grok.png', name: 'Groq', rate: 'from ₹4.50/min' },
  { logo: '/images/providers/sarvam.png', name: 'Sarvam', rate: 'from ₹4.30/min' },
];

export default function ProvidersSection() {
  return (
    <section className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
      <div className="bg-brand-tint rounded-featured mx-auto max-w-[1440px] overflow-hidden p-7 sm:p-12 lg:p-16">
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <div className="text-brand-deep text-xs font-bold tracking-[.12em] uppercase">
              Resilient by design
            </div>
            <h2 className="mt-5 max-w-[650px] text-[clamp(2.7rem,5vw,4.5rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.065em] lg:leading-[.97]">
              Use the AI model your calls need.
            </h2>
            <p className="text-graphite mt-6 max-w-[560px] text-base leading-7 sm:text-lg">
              Select one model for each agent based on language quality,
              response needs, and cost per minute. Indicative all-inclusive
              call rates — the calculator below breaks down the raw STT, LLM
              and TTS model rates in INR.
            </p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {[
                [Languages, 'Language fit'],
                [BadgeIndianRupee, 'Live rates'],
                [SlidersHorizontal, 'Your choice'],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Languages;
                return (
                  <motion.div
                    whileHover={{ y: -4 }}
                    key={label as string}
                    className="rounded-[22px] border border-white/70 bg-white/55 p-4 backdrop-blur"
                  >
                    <I className="text-brand h-4 w-4" />
                    <div className="mt-5 text-sm font-semibold">
                      {label as string}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="relative rounded-4xl border border-white/75 bg-white/70 p-5 shadow-[0_30px_80px_rgba(165,13,18,.12)] backdrop-blur-xl sm:p-7">
            <div className="border-mist flex items-center justify-between border-b pb-5">
              <div>
                <div className="text-sm font-semibold">Model routing</div>
                <div className="text-slate mt-1 text-xs">
                  Configured for this agent
                </div>
              </div>
              <span className="bg-brand-tint text-brand-deep rounded-full px-3 py-1.5 text-xs font-semibold">
                One selected
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {providers.map((provider, index) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  key={provider.name}
                  className="group border-mist/70 hover:border-gold-soft flex items-center gap-4 rounded-[22px] border bg-white p-4 transition-all hover:shadow-[0_12px_30px_rgba(165,13,18,.08)]"
                >
                  <span className="bg-fog grid h-11 w-11 place-items-center rounded-2xl">
                    <Image
                      src={provider.logo}
                      alt={`${provider.name} logo`}
                      width={26}
                      height={26}
                      className="h-6 w-6 object-contain"
                    />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{provider.name}</div>
                    <div className="text-slate mt-1 text-xs">
                      {index === 0
                        ? 'Selected for this agent'
                        : 'Available model'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-midnight-ink text-sm font-semibold">
                      {provider.rate}
                    </div>
                    <div className="text-slate mt-0.5 text-[9px] tracking-wider uppercase">
                      Estimate
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <Link
              href="/pricing"
              className="group bg-midnight-ink mt-5 flex items-center justify-between rounded-full px-5 py-4 text-sm font-semibold text-white"
            >
              See how usage is priced{' '}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
