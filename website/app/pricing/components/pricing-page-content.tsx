import { ArrowRight, Check, CircleAlert, Sparkles } from "lucide-react";

import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";
import { Eyebrow } from "@/components/landing/primitives";
import { WHATSAPP_HREF } from "@/components/floating-contact";
import {
  importantPackageInfo,
  includedInEveryPackage,
  pricingPlans,
  type PricingPlan,
} from "@/content/pricing-plans";

const cardStyles: Record<PricingPlan["variant"], string> = {
  dark: "bg-midnight-ink border-gold/35 text-white border shadow-[0_34px_90px_rgba(20,16,17,.35)]",
  featured:
    "bg-[linear-gradient(160deg,#8f0b10_0%,#d7141a_55%,#ff6b3d_130%)] text-white shadow-[0_36px_90px_rgba(215,20,26,.30)] lg:-translate-y-4",
  light: "border-mist bg-white border shadow-[0_24px_70px_rgba(82,26,26,.08)]",
};

const isDarkCard = (variant: PricingPlan["variant"]) => variant !== "light";

function PlanCard({ plan }: { plan: PricingPlan }) {
  const dark = isDarkCard(plan.variant);
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-[32px] p-7 sm:p-8 ${cardStyles[plan.variant]}`}
    >
      {plan.badge && (
        <span className="bg-gold text-midnight-ink absolute top-6 right-6 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[.08em] uppercase shadow-[0_10px_26px_rgba(255,184,0,.4)]">
          {plan.badge}
        </span>
      )}

      <div className="text-[13px] font-bold tracking-[.12em] uppercase">
        {plan.name}
      </div>

      <div className="mt-4 flex items-end gap-2">
        <span className="text-[clamp(2.5rem,3.4vw,3.3rem)] leading-[1] font-bold tracking-[-.04em]">
          {plan.price}
        </span>
        <span className={dark ? "pb-1.5 text-sm text-white/70" : "text-slate pb-1.5 text-sm"}>
          per month
        </span>
      </div>

      <span
        className={`mt-4 inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold ${
          plan.variant === "featured"
            ? "bg-white/15 text-white"
            : dark
              ? "bg-gold/15 text-gold-soft"
              : "bg-brand-tint text-brand-deep"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5" />
        {plan.minutes}
      </span>

      <p className="mt-5 text-base leading-6 font-semibold">{plan.tagline}</p>
      <p
        className={`mt-3 text-sm leading-6 ${
          dark ? "text-white/78" : "text-slate"
        }`}
      >
        {plan.description}
      </p>

      <a
        href="/contact"
        className={`group mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
          plan.variant === "featured"
            ? "bg-white text-brand shadow-[0_14px_34px_rgba(20,16,17,.25)]"
            : plan.variant === "dark"
              ? "bg-gold text-midnight-ink shadow-[0_14px_34px_rgba(255,184,0,.3)]"
              : "bg-brand text-white shadow-[0_14px_34px_rgba(215,20,26,.25)]"
        }`}
      >
        Get {plan.name}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </a>

      <div
        className={`mt-8 border-t pt-6 ${dark ? "border-white/12" : "border-mist"}`}
      >
        <div
          className={`text-[11px] font-bold tracking-[.14em] uppercase ${
            dark ? "text-gold-soft" : "text-brand"
          }`}
        >
          Specifications
        </div>
        <ul className="mt-4 space-y-2.5">
          {plan.specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2.5 text-sm leading-6">
              <Check
                className={`mt-1 h-4 w-4 shrink-0 ${
                  dark ? "text-gold" : "text-brand"
                }`}
              />
              <span className={dark ? "text-white/82" : "text-graphite"}>
                {spec}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`mt-7 border-t pt-6 ${dark ? "border-white/12" : "border-mist"}`}
      >
        <div
          className={`text-[11px] font-bold tracking-[.14em] uppercase ${
            dark ? "text-gold-soft" : "text-brand"
          }`}
        >
          Ideal use cases
        </div>
        <ul className="mt-4 space-y-2.5">
          {plan.useCases.map((useCase) => (
            <li key={useCase} className="flex items-start gap-2.5 text-sm leading-6">
              <span
                className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  dark ? "bg-gold" : "bg-gold-deep"
                }`}
              />
              <span className={dark ? "text-white/82" : "text-graphite"}>
                {useCase}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function PricingPageContent() {
  return (
    <main id="top" className="text-midnight-ink bg-white">
      <Header />

      <section className="relative overflow-hidden px-5 pt-36 pb-14 sm:px-8 sm:pb-16 lg:pt-44">
        <div className="bg-brand-tint absolute top-24 left-[10%] h-80 w-80 rounded-full blur-[100px]" />
        <div className="bg-gold-tint absolute top-32 right-[8%] h-72 w-72 rounded-full blur-[100px]" />
        <div className="relative mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-[880px] text-center">
            <Eyebrow className="justify-center">Pricing</Eyebrow>
            <h1 className="text-[clamp(3rem,6.4vw,5.6rem)] leading-[.95] font-bold tracking-[-.055em] lg:font-semibold lg:tracking-[-.07em] lg:leading-[.9]">
              Pick a plan.
              <br />
              We answer the calls.
            </h1>
            <p className="text-slate mx-auto mt-7 max-w-[680px] text-base leading-7 sm:text-lg sm:leading-8">
              Monthly AI receptionist packages with generous call minutes,
              managed telephony and a white-labelled dashboard — so your team
              focuses on customers, not call queues.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-6">
            {pricingPlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 sm:pb-16">
        <div className="bg-brand-tint mx-auto max-w-[1440px] rounded-[36px] p-8 sm:p-12">
          <h2 className="text-[clamp(1.9rem,3vw,2.8rem)] leading-[1.05] font-bold tracking-[-.04em] lg:font-semibold">
            What is included in every package?
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {includedInEveryPackage.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/70 p-4 backdrop-blur"
              >
                <span className="bg-brand grid h-8 w-8 shrink-0 place-items-center rounded-full text-white">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-graphite text-sm leading-6 font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 sm:pb-16">
        <div className="border-mist mx-auto max-w-[1440px] rounded-[32px] border p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <span className="bg-gold-tint text-gold-deep grid h-11 w-11 place-items-center rounded-2xl">
              <CircleAlert className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold tracking-[-.02em] sm:text-2xl">
              Important package information
            </h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {importantPackageInfo.map((item) => (
              <li
                key={item}
                className="text-slate flex items-start gap-2.5 text-sm leading-6"
              >
                <span className="bg-gold-deep mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="bg-midnight-ink relative mx-auto max-w-[1440px] overflow-hidden rounded-[44px] p-9 text-center text-white sm:p-16">
          <div className="bg-brand/30 pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full blur-[110px]" />
          <div className="bg-gold/15 pointer-events-none absolute -right-24 -bottom-32 h-96 w-96 rounded-full blur-[110px]" />
          <div className="relative mx-auto max-w-[820px]">
            <h2 className="text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] font-bold tracking-[-.045em] lg:font-semibold lg:tracking-[-.06em]">
              Let our AI receptionist handle your calls, while your team
              focuses on running your business.
            </h2>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="/contact"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-midnight-ink transition-transform hover:-translate-y-0.5"
              >
                Talk to sales
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
