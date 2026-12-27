'use client';

import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  Plus,
  ReceiptText,
  WalletCards,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { SectionHeading } from './primitives';

const calls = [
  { cost: 18, label: 'Receptionist call', time: '01:08' },
  { cost: 31, label: 'Sales qualification', time: '02:14' },
  { cost: 54, label: 'Support call', time: '04:32' },
  { cost: 23, label: 'HR follow-up', time: '01:46' },
];

export default function BillingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: '-15%', once: true });
  const [step, setStep] = useState(0);
  const callIndex = useRef(0);

  useEffect(() => {
    if (!inView) {
      return;
    }
    const timer = window.setInterval(() => {
      const nextStep = callIndex.current + 1;
      setStep(nextStep);
      callIndex.current = nextStep >= calls.length ? 0 : nextStep;
    }, 2000);

    return () => {
      window.clearInterval(timer);
    };
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Wallet billing"
          title={
            <>
              Minutes used.
              <br />
              Nothing more.
            </>
          }
          body="See the rate before a call and the exact deduction after it. Your wallet keeps usage visible as calls happen."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-[.85fr_1.15fr]">
          <div className="relative flex min-h-[445px] flex-col justify-between overflow-hidden rounded-[34px] bg-[linear-gradient(145deg,#8f0b10_0%,#d7141a_48%,#ff6b3d_100%)] p-7 text-white shadow-[0_28px_70px_rgba(215,20,26,.2)] sm:p-9">
            <div className="bg-gold-soft/35 absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[70px]" />
            <div className="bg-gold-wash/25 absolute -bottom-32 -left-20 h-72 w-72 rounded-full blur-[85px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,.16),transparent_32%)]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15">
                  <WalletCards className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
                  Active wallet
                </span>
              </div>

              <div className="mt-9 text-sm text-white/60">
                Available balance
              </div>
              <div className="mt-2 flex h-[82px] items-center">
                <div className="flex items-center text-[clamp(3rem,6vw,5.2rem)] leading-none font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.065em] whitespace-nowrap">
                  <span className="inline-flex h-[1em] items-center leading-none">
                    ₹ 00,000
                  </span>
                  {/* <CasinoBalance value={inView ? 12500 : 0} /> */}
                </div>
              </div>
            </div>

            <div className="relative pt-8">
              <p className="text-sm leading-6 font-semibold text-white">
                Simple per-minute pricing.
                <br />
                <span className="font-normal text-white/60">
                  Your wallet updates after every completed call.
                </span>
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button className="text-brand rounded-full bg-white px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-1">
                  Recharge wallet
                </button>
                <a
                  href="/pricing"
                  className="group inline-flex items-center gap-2 rounded-full bg-white/12 px-5 py-3 text-sm font-semibold text-white"
                >
                  How pricing works
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-mist h-[445px] overflow-hidden rounded-[34px] border bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-slate text-xs font-bold tracking-[.14em] uppercase">
                  Live usage
                </div>
                <h3 className="mt-2 text-2xl font-[650] tracking-[-.015em] lg:font-semibold lg:tracking-[-.03em]">
                  Deductions as calls finish
                </h3>
              </div>
              <ReceiptText className="text-brand h-6 w-6" />
            </div>

            <div className="mt-7 h-[292px] overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                {calls.slice(0, step).map((item, index) => {
                  const isNewest = index === step - 1;
                  return (
                    <motion.div
                      layout="position"
                      key={item.label}
                      initial={isNewest ? { opacity: 0, x: 90 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -60 }}
                      transition={{
                        layout: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.28 },
                        x: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
                      }}
                      className="border-mist/70 flex h-[58px] items-center gap-3 border-b"
                    >
                      <span className="bg-fog text-brand grid h-9 w-9 shrink-0 place-items-center rounded-xl">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">
                          {item.label}
                        </div>
                        <div className="text-slate mt-0.5 text-xs">
                          {item.time}
                        </div>
                      </div>
                      <span className="text-slate text-xs font-semibold">
                        − ₹{item.cost}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {step < calls.length && (
                <motion.div
                  layout
                  className="text-slate flex h-[58px] items-center gap-3 text-xs"
                >
                  <span className="border-mist grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-dashed">
                    <Plus className="h-4 w-4" />
                  </span>
                  Waiting for the next completed call…
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
