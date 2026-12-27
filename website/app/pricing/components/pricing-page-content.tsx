'use client';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeIndianRupee,
  Check,
  CircleAlert,
  PhoneCall,
  WalletCards,
} from 'lucide-react';

import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';

const included = [
  'Create and configure voice agents',
  'Inbound and outbound calling',
  'Voice and language selection',
  'Call history and usage visibility',
  'One selected AI model per agent',
];

const layers = [
  {
    text: 'The core per-minute platform charge for running the agent.',
    title: 'Voice-agent usage',
  },
  {
    text: 'Model cost can vary based on the model assigned to the agent.',
    title: 'Selected AI model',
  },
  {
    text: 'Phone-number and carrier costs can vary by destination and provider.',
    title: 'Telephony',
  },
];

export default function PricingPageContent() {
  return (
    <main id="top" className="text-midnight-ink bg-white">
      <Header />
      <section className="relative overflow-hidden px-5 pt-36 pb-16 sm:px-8 lg:pt-44">
        <div className="bg-brand-tint absolute top-24 left-[12%] h-80 w-80 rounded-full blur-[100px]" />
        <div className="bg-muted/60 absolute top-28 right-[9%] h-72 w-72 rounded-full blur-[100px]" />
        <div className="relative mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-[850px] text-center"
          >
            <div className="text-brand text-xs font-bold tracking-[.14em] uppercase">
              Pricing
            </div>
            <h1 className="mt-6 text-[clamp(3.7rem,8vw,7.2rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.075em] lg:leading-[.88]">
              Fund the wallet. Pay as calls run.
            </h1>
            <p className="text-slate mx-auto mt-8 max-w-[690px] text-lg leading-8">
              We are currently shaping the final commercial plans. This page
              presents the proposed usage-based structure for internal
              review—not a final price commitment.
            </p>
          </motion.div>
          <div className="mx-auto mt-14 grid max-w-[1120px] gap-4 lg:grid-cols-[1.08fr_.92fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-brand relative overflow-hidden rounded-[38px] p-8 text-white sm:p-10"
            >
              <div className="bg-gold-soft/30 absolute -top-20 -right-20 h-72 w-72 rounded-full blur-[70px]" />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
                  <WalletCards className="h-5 w-5" />
                </span>
                <div className="text-gold-soft mt-9 text-sm font-semibold">
                  Proposed wallet model
                </div>
                <h2 className="mt-3 text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.06em] lg:leading-[.95]">
                  Usage stays visible as it happens.
                </h2>
                <p className="mt-5 max-w-[560px] text-sm leading-7 text-white/65">
                  Add funds to a business wallet, see the applicable call rate,
                  and review the deduction after each completed call.
                </p>
                <a
                  href="/contact"
                  className="group text-brand mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold"
                >
                  Discuss pricing{' '}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="border-mist rounded-[38px] border bg-white p-8 sm:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="bg-fog text-brand grid h-11 w-11 place-items-center rounded-2xl">
                  <BadgeIndianRupee className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold">
                    Included in the proposed model
                  </div>
                  <div className="text-slate mt-1 text-xs">
                    Final packaging is pending review
                  </div>
                </div>
              </div>
              <div className="mt-8 space-y-4">
                {included.map((item) => (
                  <div
                    key={item}
                    className="text-graphite flex items-start gap-3 text-sm"
                  >
                    <Check className="text-brand mt-0.5 h-4 w-4 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="bg-background mt-8 rounded-2xl p-4 text-xs leading-5 text-amber-900">
                <CircleAlert className="mb-2 h-4 w-4" />
                Taxes, telephony, model costs, minimum recharge, refunds, and
                validity rules are still to be confirmed.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-[720px]">
            <div className="text-brand text-xs font-bold tracking-[.14em] uppercase">
              How a call may be priced
            </div>
            <h2 className="mt-5 text-[clamp(2.8rem,5vw,4.7rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.06em] lg:leading-[.97]">
              Three cost layers to confirm.
            </h2>
            <p className="text-slate mt-5 text-base leading-7">
              The final rate shown to a customer should make every applicable
              layer clear before calls begin.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {layers.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                key={item.title}
                className="border-mist rounded-[28px] border p-7"
              >
                <div className="text-brand text-xs font-bold">
                  0{index + 1}
                </div>
                <h3 className="mt-8 text-xl font-semibold">{item.title}</h3>
                <p className="text-slate mt-3 text-sm leading-7">{item.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="bg-fog text-graphite mt-5 flex items-center gap-3 rounded-3xl p-5 text-sm">
            <PhoneCall className="text-brand h-5 w-5 shrink-0" />
            Final rates and billing rules will be added after commercial,
            provider, and compliance review.
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
