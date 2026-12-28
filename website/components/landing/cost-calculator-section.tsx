"use client";

import { AudioLines, Brain, Ear, Link2, Link2Off, PhoneOff } from "lucide-react";
import { useMemo, useState } from "react";

import {
  BPO_PER_MINUTE,
  HUMAN_SEAT_MINUTES,
  HUMAN_SEAT_MONTH,
  llmModels,
  sttModels,
  ttsModels,
  type VoiceModel,
} from "@/content/model-rates";
import { WHATSAPP_HREF } from "@/components/floating-contact";

import { Eyebrow } from "./primitives";

type LayerKey = "stt" | "llm" | "tts";

const layers: {
  key: LayerKey;
  icon: typeof Ear;
  models: VoiceModel[];
  role: string;
  title: string;
}[] = [
  {
    icon: Ear,
    key: "stt",
    models: sttModels,
    role: "Hears the caller",
    title: "Speech → Text (STT)",
  },
  {
    icon: Brain,
    key: "llm",
    models: llmModels,
    role: "Thinks & decides",
    title: "Brain (LLM)",
  },
  {
    icon: AudioLines,
    key: "tts",
    models: ttsModels,
    role: "Speaks back",
    title: "Text → Speech (TTS)",
  },
];

const MIN = 500;
const MAX = 50000;
const STEP = 250;

const inr = (value: number) =>
  `₹${Math.round(value).toLocaleString("en-IN")}`;
const rate = (value: number) =>
  `₹${value.toFixed(2)}/min`;

export default function CostCalculatorSection() {
  const [minutes, setMinutes] = useState<Record<LayerKey, number>>({
    llm: 5000,
    stt: 5000,
    tts: 5000,
  });
  const [linked, setLinked] = useState(true);
  const [picks, setPicks] = useState<Record<LayerKey, string>>({
    llm: "gpt-4o-mini",
    stt: "sarvam-asr",
    tts: "sarvam-bulbul",
  });

  const setMinutesFor = (key: LayerKey, value: number) => {
    setMinutes((prev) =>
      linked ? { llm: value, stt: value, tts: value } : { ...prev, [key]: value },
    );
  };

  const chosen = (key: LayerKey) =>
    layers.find((layer) => layer.key === key)!.models.find(
      (model) => model.id === picks[key],
    )!;

  const costs = useMemo(
    () => ({
      llm: chosen("llm").rate * minutes.llm,
      stt: chosen("stt").rate * minutes.stt,
      tts: chosen("tts").rate * minutes.tts,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [minutes, picks],
  );
  const total = costs.stt + costs.llm + costs.tts;

  const callMinutes = minutes.stt;
  const humanSeats = Math.max(1, Math.ceil(callMinutes / HUMAN_SEAT_MINUTES));
  const comparisons = [
    {
      label: "Colozent AI build (your configuration)",
      note: "model costs, telephony separate",
      value: total,
      brand: true,
    },
    {
      label: "Traditional BPO desk",
      note: `₹${BPO_PER_MINUTE}/min all-in`,
      value: callMinutes * BPO_PER_MINUTE,
      brand: false,
    },
    {
      label: "In-house human reception",
      note: `${humanSeats} seat${humanSeats > 1 ? "s" : ""} × ₹32,000`,
      value: humanSeats * HUMAN_SEAT_MONTH,
      brand: false,
    },
  ];
  const maxValue = Math.max(...comparisons.map((item) => item.value), 1);
  const humanCost = humanSeats * HUMAN_SEAT_MONTH;
  const saving = humanCost - total;

  return (
    <section id="calculator" className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Live cost calculator</Eyebrow>
            <h2 className="text-midnight-ink text-[clamp(2.7rem,4.8vw,4.7rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.065em] lg:leading-[.95]">
              Build your agent.
              <br />
              Watch the price stay small.
            </h2>
          </div>
          <p className="text-slate max-w-[480px] text-base leading-7">
            Slide the minutes, pick your STT, LLM and TTS models — the monthly
            cost updates instantly. Telephony rental and carrier charges are
            quoted separately, never hidden inside.
          </p>
        </div>

        <div className="border-mist mt-10 overflow-hidden rounded-[36px] border bg-white shadow-[0_30px_80px_rgba(82,26,26,.08)]">
          <div className="grid lg:grid-cols-[1.3fr_.7fr]">
            {/* controls */}
            <div className="p-6 sm:p-9">
              <button
                type="button"
                onClick={() => {
                  setLinked((value) => !value);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  linked
                    ? "border-brand bg-brand-tint text-brand-deep"
                    : "border-mist text-slate hover:bg-fog"
                }`}
              >
                {linked ? (
                  <Link2 className="h-3.5 w-3.5" />
                ) : (
                  <Link2Off className="h-3.5 w-3.5" />
                )}
                {linked
                  ? "Minutes synced across STT · LLM · TTS"
                  : "Set minutes per layer"}
              </button>

              <div className="mt-7 space-y-8">
                {layers.map((layer) => {
                  const model = chosen(layer.key);
                  const value = minutes[layer.key];
                  const pct = ((value - MIN) / (MAX - MIN)) * 100;
                  const Icon = layer.icon;
                  return (
                    <div key={layer.key}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="bg-brand-tint text-brand grid h-10 w-10 place-items-center rounded-xl">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <div className="text-midnight-ink text-sm font-bold">
                              {layer.title}
                            </div>
                            <div className="text-slate text-xs">{layer.role}</div>
                          </div>
                        </div>
                        <span className="bg-fog text-graphite rounded-full px-3 py-1.5 text-xs font-semibold">
                          {model.vendor} {model.name} · {rate(model.rate)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {layer.models.map((option) => {
                          const active = option.id === picks[layer.key];
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => {
                                setPicks((prev) => ({
                                  ...prev,
                                  [layer.key]: option.id,
                                }));
                              }}
                              className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                                active
                                  ? "border-brand bg-brand text-white shadow-[0_8px_22px_rgba(215,20,26,.25)]"
                                  : "border-mist text-graphite hover:border-gold-deep/60 hover:bg-gold-tint"
                              }`}
                            >
                              {option.name}
                              <span
                                className={
                                  active ? "ml-1.5 text-white/85" : "text-slate ml-1.5"
                                }
                              >
                                {rate(option.rate)}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex items-center gap-4">
                        <input
                          type="range"
                          min={MIN}
                          max={MAX}
                          step={STEP}
                          value={value}
                          aria-label={`${layer.title} minutes per month`}
                          onChange={(event) => {
                            setMinutesFor(layer.key, Number(event.target.value));
                          }}
                          style={{ "--fill": `${pct}%` } as React.CSSProperties}
                          className="range-brand w-full"
                        />
                        <span className="text-midnight-ink w-28 shrink-0 text-right text-sm font-bold">
                          {value.toLocaleString("en-IN")} min
                        </span>
                      </div>
                      <div className="text-slate mt-1.5 text-right text-xs">
                        ≈ {inr(costs[layer.key])} /month for this layer
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* summary */}
            <div className="bg-midnight-ink relative overflow-hidden p-6 text-white sm:p-9">
              <div className="bg-brand/30 pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full blur-[90px]" />
              <div className="bg-gold/15 pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-[90px]" />
              <div className="relative">
                <div className="text-gold-soft text-[11px] font-bold tracking-[.14em] uppercase">
                  Estimated model cost
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {layers.map((layer) => (
                    <div
                      key={layer.key}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-white/78">
                        {layer.title.split(" (")[0]} · {chosen(layer.key).name}
                      </span>
                      <span className="font-semibold">
                        {inr(costs[layer.key])}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-white/12 pt-5">
                  <div className="text-white/70 text-xs">Total per month</div>
                  <div className="text-gradient-brand mt-1 text-[clamp(2.6rem,4vw,3.6rem)] leading-[1] font-bold tracking-[-.04em]">
                    {inr(total)}
                  </div>
                </div>
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/12 bg-white/[.06] p-3.5 text-xs leading-5 text-white/78">
                  <PhoneOff className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Excludes telephony: number rental and carrier charges per
                  minute are billed separately at actuals.
                </div>
                <div className="mt-6 grid gap-2.5">
                  <a
                    href="/contact"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-midnight-ink transition-transform hover:-translate-y-0.5"
                  >
                    Get this exact quote
                  </a>
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  >
                    WhatsApp this configuration
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* comparison */}
        <div className="border-mist mt-6 rounded-[32px] border bg-white p-6 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-midnight-ink text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.1] font-bold tracking-[-.03em] lg:font-semibold">
              Same minutes, three ways to pay.
            </h3>
            {saving > 0 && (
              <span className="bg-gold-tint text-gold-deep rounded-full px-4 py-2 text-xs font-bold">
                You save {inr(saving)} ({Math.round((saving / humanCost) * 100)}
                %) vs a human desk
              </span>
            )}
          </div>
          <div className="mt-6 space-y-5">
            {comparisons.map((item) => (
              <div key={item.label}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="text-graphite font-semibold">
                    {item.label}
                    <span className="text-slate ml-2 text-xs font-normal">
                      {item.note}
                    </span>
                  </span>
                  <span className="text-midnight-ink font-bold">
                    {inr(item.value)}/mo
                  </span>
                </div>
                <div className="bg-fog mt-2 h-3.5 overflow-hidden rounded-full">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.brand
                        ? "bg-[linear-gradient(90deg,#d7141a,#ff6b3d_70%,#ffb800)]"
                        : "bg-mist"
                    }`}
                    style={{ width: `${Math.max(4, (item.value / maxValue) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate mt-5 text-xs leading-5">
            Indicative INR model rates and market estimates for comparison
            only — human desk assumes ₹32,000 per seat covering ~9,000 talk
            minutes/month. Final pricing is confirmed in your service
            agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
