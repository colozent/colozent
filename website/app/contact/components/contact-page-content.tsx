"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare } from "lucide-react";

import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";

import { SALES_EMAIL } from "@/content/site-contact";

import ContactForm from "./contact-form";

export default function ContactPageContent() {
  return (
    <main id="top" className="text-midnight-ink min-h-screen bg-white">
      <Header />
      <section className="relative overflow-hidden px-5 pt-32 pb-10 sm:px-8 lg:pt-36 lg:pb-12">
        <div className="bg-brand-tint/70 absolute top-20 left-[8%] h-72 w-72 rounded-full blur-[90px]" />
        <div className="bg-muted/55 absolute top-36 right-[5%] h-80 w-80 rounded-full blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-brand text-xs font-bold tracking-[.14em] uppercase">
              Contact our team
            </div>
            <h1 className="mt-5 max-w-[650px] text-[clamp(3.5rem,7vw,6.8rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.07em] lg:leading-[.9]">
              Let’s plan your voice agent.
            </h1>
            <p className="text-slate mt-7 max-w-140 text-lg leading-8">
              Share what your business needs to handle. We can discuss the role,
              languages, call flow, and the right setup for your team.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {["Inbound calls", "Outbound calls", "Multilingual agents"].map(
                (item) => (
                  <span
                    key={item}
                    className="border-mist text-graphite rounded-full border bg-white/75 px-4 py-2 text-xs font-semibold backdrop-blur"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>

            <a
              href={`mailto:${SALES_EMAIL}`}
              className="group border-mist hover:border-gold-soft mt-10 inline-flex items-center gap-4 rounded-[22px] border bg-white/80 p-4 pr-6 shadow-[0_16px_45px_rgba(70,25,25,.07)] backdrop-blur transition-all hover:-translate-y-1"
            >
              <span className="bg-brand-tint text-brand grid h-11 w-11 place-items-center rounded-2xl">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="text-slate block text-[10px] font-bold tracking-[.13em] uppercase">
                  Email
                </span>
                <span className="mt-1 block text-sm font-semibold">
                  {SALES_EMAIL}
                </span>
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="bg-midnight-ink relative overflow-hidden rounded-[38px] p-6 text-white shadow-[0_28px_80px_rgba(22,10,10,.18)] sm:p-9"
          >
            <div className="bg-brand/35 absolute -top-28 -right-24 h-80 w-80 rounded-full blur-[85px]" />
            <div className="bg-gold-soft/15 absolute -bottom-28 left-[12%] h-72 w-72 rounded-full blur-[90px]" />
            <div className="absolute inset-0 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px] opacity-[.04]" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="text-gold-soft grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[10px] font-bold tracking-[.15em] text-white/78 uppercase">
                    Start a conversation
                  </div>
                  <h2 className="mt-1 text-xl font-semibold">
                    Tell us what you need
                  </h2>
                </div>
              </div>

              <ContactForm />
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
