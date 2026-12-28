"use client";

import { motion } from "framer-motion";
import {
  BedDouble,
  Building2,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Headphones,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  demoLanguages,
  greetingAudioPath,
  industries,
  scriptAudioPath,
  scripts,
  type IndustryId,
} from "@/content/voice-demo";

import { Eyebrow } from "./primitives";

const industryIcons: Record<IndustryId, typeof Building2> = {
  doctor: Stethoscope,
  hotel: BedDouble,
  insurance: ShieldCheck,
  "real-estate": Building2,
  support: Headphones,
};

export default function VoiceDemoSection({ standalone = false }: { standalone?: boolean }) {
  const [industry, setIndustry] = useState<IndustryId>("real-estate");
  const [lang, setLang] = useState("hi-IN");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [source, setSource] = useState<"script" | "greeting" | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const triedFallback = useRef(false);

  const language = demoLanguages.find((item) => item.code === lang)!;
  const transcript = scripts[industry][lang];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.pause();
    setPlaying(false);
    setProgress(0);
    triedFallback.current = false;
    audio.src = scriptAudioPath(industry, lang);
    audio.load();
  }, [industry, lang]);

  const handleError = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    if (!triedFallback.current) {
      triedFallback.current = true;
      audio.src = greetingAudioPath(lang);
      audio.load();
    } else {
      setSource(null);
    }
  };

  const handleLoaded = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    setSource(audio.src.includes("/greeting-") ? "greeting" : "script");
  };

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || source === null) {
      return;
    }
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section id="demo" className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1440px]">
{!standalone && (
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>
              <Sparkles className="h-3.5 w-3.5" /> Free live demo · no signup
            </Eyebrow>
            <h2 className="text-midnight-ink text-[clamp(2.7rem,4.8vw,4.7rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.065em] lg:leading-[.95]">
              Hear it run your business.
            </h2>
          </div>
          <p className="text-slate max-w-[520px] text-base leading-7 sm:text-lg">
            Pick an industry and a language, then press play. Every sample is
            free for anyone to test — no login, no wallet, no commitment.
          </p>
        </div>
        )}

        <div className="border-mist bg-muted/60 mt-10 overflow-hidden rounded-[32px] border sm:mt-12">
          {/* industry tabs */}
          <div className="border-mist flex gap-2 overflow-x-auto border-b bg-white/70 p-3 backdrop-blur sm:p-4">
            {industries.map((item) => {
              const Icon = industryIcons[item.id];
              const active = item.id === industry;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setIndustry(item.id);
                  }}
                  className={`flex min-h-12 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all ${
                    active
                      ? "bg-brand text-white shadow-[0_10px_26px_rgba(215,20,26,.25)]"
                      : "text-graphite hover:bg-fog hover:text-brand"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-[1.15fr_.85fr]">
            {/* player + transcript */}
            <div className="relative overflow-hidden bg-[#1a0a0a] p-6 text-white sm:p-9">
              <div className="bg-brand/30 pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full blur-[90px]" />
              <div className="bg-gold/15 pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full blur-[90px]" />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-gold-soft text-[11px] font-bold tracking-[.14em] uppercase">
                    {industries.find((item) => item.id === industry)?.blurb}
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/82">
                    {language.english} · {language.persona}
                  </span>
                </div>

                <blockquote className="mt-6 min-h-[132px] text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.35] font-semibold tracking-[-.01em] sm:min-h-[150px]">
                  “{transcript}”
                </blockquote>

                <div className="mt-7 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={toggle}
                    disabled={source === null}
                    aria-label={playing ? "Pause sample" : "Play sample"}
                    className="bg-gold text-midnight-ink grid h-14 w-14 shrink-0 place-items-center rounded-full shadow-[0_14px_34px_rgba(255,184,0,.35)] transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {playing ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5" />
                    )}
                  </button>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="bg-gold h-full rounded-full transition-[width] duration-200"
                      style={{ width: `${progress * 100}%` }}
                    />
                  </div>
                </div>

                <p className="mt-5 text-xs leading-5 text-white/70">
                  {source === "greeting"
                    ? "Language greeting sample — full industry scripts for this voice publish with `npm run samples:generate`."
                    : "Sarvam TTS (Bulbul) sample · free to play, unlimited listens."}
                </p>
              </div>
            </div>

            {/* language / voice picker */}
            <div
              id="languages"
              className="bg-white/80 p-4 backdrop-blur sm:p-5"
            >
              <div className="text-graphite px-1 text-[11px] font-bold tracking-[.14em] uppercase">
                Choose a language
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {demoLanguages.map((item) => {
                  const active = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLang(item.code);
                      }}
                      className={`flex min-h-[64px] flex-col items-start justify-center rounded-2xl border px-3.5 py-2 text-left transition-all ${
                        active
                          ? "border-brand bg-brand-tint shadow-[0_10px_26px_rgba(165,13,18,.12)]"
                          : "border-mist bg-white hover:border-gold-deep/50 hover:bg-fog"
                      }`}
                    >
                      <span className="text-midnight-ink text-sm font-semibold">
                        {item.persona}
                      </span>
                      <span className="text-slate mt-0.5 text-xs">
                        {item.native} · {item.english}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="bg-gold-tint text-graphite mt-3 flex items-start gap-2 rounded-2xl px-3.5 py-3 text-xs leading-5">
                <Sparkles className="text-gold-deep mt-0.5 h-3.5 w-3.5 shrink-0" />
                100% free to test. Customers hear real business scripts in their
                own language before signing up.
              </div>
            </div>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onError={handleError}
        onLoadedMetadata={handleLoaded}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setProgress(
            audio.duration ? audio.currentTime / audio.duration : 0,
          );
        }}
        onEnded={() => {
          setPlaying(false);
          setProgress(0);
        }}
      />
    </section>
  );
}
