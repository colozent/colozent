'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, Languages, MessageCircle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { cn } from '@/lib/utils';

const voices = [
  {
    greeting: 'नमस्ते, मैं आज आपकी कैसे मदद कर सकती हूँ?',
    image: '/images/voices/aanya-pro.jpg',
    lang: 'hi-IN',
    language: 'Hindi',
    name: 'Priya',
    native: 'हिंदी',
    surface: '#fdeceb',
  },
  {
    greeting: 'Hello, how can I help you today?',
    image: '/images/voices/kabir-pro.jpg',
    lang: 'en-IN',
    language: 'English',
    name: 'Kabir',
    native: 'English',
    surface: '#f6f1ea',
  },
  {
    greeting: 'வணக்கம், இன்று நான் உங்களுக்கு எப்படி உதவலாம்?',
    image: '/images/voices/meera-pro.jpg',
    lang: 'ta-IN',
    language: 'Tamil',
    name: 'Meera',
    native: 'தமிழ்',
    surface: '#f5e6df',
  },
  {
    greeting: 'नमस्कार, मी आज तुम्हाला कशी मदत करू शकतो?',
    image: '/images/voices/arjun-pro.jpg',
    lang: 'mr-IN',
    language: 'Marathi',
    name: 'Arjun',
    native: 'मराठी',
    surface: '#fff4d6',
  },
  {
    greeting: 'নমস্কার, আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
    image: '/images/voices/nisha-pro.jpg',
    lang: 'bn-IN',
    language: 'Bengali',
    name: 'Nisha',
    native: 'বাংলা',
    surface: '#f3e9e0',
  },
  {
    greeting: 'નમસ્તે, આજે હું તમને કેવી રીતે મદદ કરી શકું?',
    image: '/images/voices/dev-pro.jpg',
    lang: 'gu-IN',
    language: 'Gujarati',
    name: 'Dev',
    native: 'ગુજરાતી',
    surface: '#f4ecdc',
  },
  {
    greeting: 'ನಮಸ್ಕಾರ, ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    image: '/images/voices/tara-pro.jpg',
    lang: 'kn-IN',
    language: 'Kannada',
    name: 'Tara',
    native: 'ಕನ್ನಡ',
    surface: '#fbe3e0',
  },
  {
    greeting: 'నమస్కారం, నేను ఈరోజు మీకు ఎలా సహాయం చేయగలను?',
    image: '/images/voices/rohan-pro.jpg',
    lang: 'te-IN',
    language: 'Telugu',
    name: 'Rohan',
    native: 'తెలుగు',
    surface: '#f9ead2',
  },
];

export default function VoiceLanguageSection() {
  const [selected, setSelected] = useState(0);
  const voice = voices[selected];

  return (
    <section
      id="agents"
      className="relative px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <span id="languages" className="absolute top-0" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-7 lg:grid-cols-[.9fr_1.1fr] lg:items-end"
        >
          <div>
            <div className="text-brand text-xs font-bold tracking-[.14em] uppercase">
              Voices and languages
            </div>
            <h2 className="mt-4 max-w-[720px] text-[clamp(2.7rem,4.8vw,4.7rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.065em] lg:leading-[.95]">
              A familiar voice for every caller.
            </h2>
          </div>
          <p className="text-slate max-w-[590px] text-base leading-7 sm:text-lg">
            Choose a voice for the language your customers use naturally. Each
            persona gives the conversation a clear, consistent identity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-70px', once: true }}
          transition={{ duration: 0.65 }}
          className="bg-muted border-accent relative mt-11 overflow-hidden rounded-[38px] border p-3 shadow-[0_28px_80px_rgba(82,26,26,.08)] sm:p-4"
        >
          <div className="bg-brand-tint/75 pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full blur-[95px]" />
          <div className="bg-muted/45 pointer-events-none absolute right-[18%] -bottom-40 h-80 w-80 rounded-full blur-[100px]" />

          <div className="relative grid gap-3 lg:grid-cols-[.42fr_.58fr]">
            <div className="rounded-[30px] bg-white/80 p-4 backdrop-blur-md sm:p-5">
              <div className="border-mist flex items-center justify-between border-b px-1 pb-4">
                <div>
                  <div className="text-midnight-ink text-sm font-semibold">
                    Choose a voice
                  </div>
                  <div className="text-slate mt-1 text-xs">
                    One persona for each language
                  </div>
                </div>
                <span className="bg-brand-tint text-brand grid h-10 w-10 place-items-center rounded-2xl">
                  <Languages className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {voices.map((item, index) => {
                  const active = selected === index;
                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setSelected(index);
                      }}
                      className={cn(
                        'group relative flex min-h-[68px] items-center gap-3 overflow-hidden rounded-[19px] border p-2.5 text-left transition-all duration-300',
                        active
                          ? 'border-gold-soft bg-white shadow-[0_10px_28px_rgba(165,13,18,.1)]'
                          : 'bg-fog/65 hover:border-mist border-transparent hover:bg-white'
                      )}
                    >
                      <span
                        className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[14px]"
                        style={{ background: item.surface }}
                      >
                        <Image
                          src={item.image}
                          alt={`${item.name} — ${item.language} AI voice agent persona`}
                          fill
                          className="object-cover object-top mix-blend-multiply"
                          sizes="44px"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="text-midnight-ink block truncate text-xs font-semibold">
                          {item.name}
                        </span>
                        <span className="text-slate mt-1 block truncate text-[10px]">
                          {item.language} · {item.native}
                        </span>
                      </span>
                      {active && (
                        <motion.span
                          layoutId="voice-language-check"
                          className="bg-brand absolute top-2 right-2 grid h-4 w-4 place-items-center rounded-full text-white"
                        >
                          <Check className="h-2.5 w-2.5" />
                        </motion.span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-midnight-ink relative flex min-h-[405px] flex-col justify-between overflow-hidden rounded-[30px] p-6 text-white sm:p-8 lg:p-10">
              <motion.div
                animate={{ scale: [1, 1.16, 1], x: [0, 28, 0], y: [0, -16, 0] }}
                transition={{
                  duration: 9,
                  ease: 'easeInOut',
                  repeat: Infinity,
                }}
                className="bg-brand/35 pointer-events-none absolute -top-24 -right-16 h-96 w-96 rounded-full blur-[95px]"
              />
              <div className="bg-gold-soft/20 pointer-events-none absolute -bottom-36 left-[5%] h-80 w-80 rounded-full blur-[95px]" />
              <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px] opacity-[.045]" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-white/10"
                    style={{ background: voice.surface }}
                  >
                    <Image
                      src={voice.image}
                      alt={`${voice.name} — ${voice.language} AI voice agent persona`}
                      fill
                      className="object-cover object-top mix-blend-multiply"
                      sizes="48px"
                    />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold tracking-[.16em] text-white/78 uppercase">
                      Language preview
                    </div>
                    <div className="mt-1 text-sm font-semibold">
                      {voice.name} · {voice.language}
                    </div>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[.06] px-3 py-1.5 text-[10px] font-semibold text-white/75">
                  {voice.lang}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={voice.name}
                  initial={{ filter: 'blur(6px)', opacity: 0, y: 16 }}
                  animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                  exit={{ filter: 'blur(6px)', opacity: 0, y: -12 }}
                  transition={{ duration: 0.34 }}
                  className="relative py-10"
                >
                  <MessageCircle className="text-gold-soft mb-6 h-6 w-6" />
                  <blockquote className="max-w-[780px] text-[clamp(2rem,3.5vw,3.8rem)] font-bold tracking-[-.025em] leading-[1.12] lg:font-semibold lg:tracking-[-.045em] lg:leading-[1.12]">
                    “{voice.greeting}”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-2 text-xs text-white/78">
                    <Sparkles className="text-gold-soft h-3.5 w-3.5" />A
                    natural greeting written in {voice.language}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative border-t border-white/10 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold tracking-[.14em] text-white/75 uppercase">
                      Selected combination
                    </div>
                    <div className="mt-2 text-sm font-semibold">
                      {voice.name} speaking {voice.language}
                    </div>
                  </div>
                  <div className="hidden items-end gap-1 sm:flex">
                    {Array.from({ length: 18 }).map((_, index) => (
                      <motion.span
                        key={index}
                        animate={{ height: [4, 7 + ((index * 9) % 18), 4] }}
                        transition={{
                          delay: index * 0.04,
                          duration: 2.2,
                          ease: 'easeInOut',
                          repeat: Infinity,
                        }}
                        className="bg-gold-soft/45 w-1 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="text-slate mt-4 text-xs">
          Illustrative voice personas and language previews. Final voice
          availability may vary by configuration.
        </p>
      </div>
    </section>
  );
}
