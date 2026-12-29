"use client";

import { ArrowUpRight, Mail, MapPin, Radio } from "lucide-react";

import {
  BUSINESS_ADDRESS_LINES,
  GOOGLE_MAPS_EMBED,
  GOOGLE_MAPS_LINK,
  SALES_EMAIL,
} from "@/content/site-contact";

import Link from "next/link";

import { useSectionNav } from "@/components/section-link";

import { LogoMark } from "./primitives";

const groups = [
  {
    links: [
      ["Platform", "/#platform"],
      ["Inside a call", "/inside-call"],
      ["Free demo", "/demo"],
      ["Cost calculator", "/calculator"],
    ],
    title: "Product",
  },
  {
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
    ],
    title: "Company",
  },
  {
    links: [
      ["Privacy policy", "/privacy-policy"],
      ["Terms & conditions", "/terms-and-conditions"],
    ],
    title: "Legal",
  },
];

const socials = [
  {
    color: "#0A66C2",
    fill: "#0A66C2",
    href: "https://www.linkedin.com/company/colozent/",
    label: "LinkedIn",
    platform: "linkedin",
  },
];

const SocialIcon = ({ platform }: { platform: string }) => {
  if (platform === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 fill-current"
      >
        <path d="M14 8.5V7c0-.8.5-1 1-1h2V2.2A27 27 0 0 0 14.1 2C11.2 2 9 3.8 9 7.2v1.3H6v4h3V22h4.2v-9.5h3.2l.6-4H14Z" />
      </svg>
    );
  }
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 fill-none stroke-current"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    );
  }
  if (platform === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 fill-current"
      >
        <path d="M5.2 7.8A2.4 2.4 0 1 0 5.2 3a2.4 2.4 0 0 0 0 4.8ZM3.2 9.5h4V21h-4V9.5ZM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21h-4V9.5Z" />
      </svg>
    );
  }
  if (platform === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 fill-current"
      >
        <path d="M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2 31 31 0 0 0 1.5 12c0 1.6.1 3.2.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8ZM9.8 15.2V8.8l5.5 3.2-5.5 3.2Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 fill-current"
    >
      <path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-6.4L6.5 22H3.4l7.2-8.2L2.8 2H9l4.4 5.8L18.9 2Zm-1.1 17.9h1.7L8.1 4H6.3l11.5 15.9Z" />
    </svg>
  );
};

export default function Footer() {
  const navigateToSection = useSectionNav();
  return (
    <footer className="px-5 pb-6 sm:px-8">
      <div className="bg-midnight-ink relative mx-auto flex min-h-[590px] max-w-[1440px] flex-col justify-between overflow-hidden rounded-[44px] p-8 text-white sm:p-12 lg:p-20">
        <div className="bg-brand/20 pointer-events-none absolute -top-40 -right-32 h-[430px] w-[430px] rounded-full blur-[110px]" />
        <div className="bg-gold-soft/10 pointer-events-none absolute -bottom-48 left-[18%] h-96 w-96 rounded-full blur-[120px]" />

        <div className="relative grid gap-16 pb-10 lg:grid-cols-[1fr_1.35fr] lg:gap-24 lg:pb-12">
          <div>
            <LogoMark dark size="lg" />
            <p className="mt-7 max-w-[430px] text-base leading-8 text-white/70">
              AI voice agents for inbound calls, outbound conversations, and
              multilingual business operations.
            </p>
            <a
              href={`mailto:${SALES_EMAIL}`}
              className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[.055] px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <Mail className="text-gold-soft h-4 w-4" />
              {SALES_EMAIL}
              <ArrowUpRight className="h-3.5 w-3.5 text-white/75 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
            <div className="mt-8">
              <div className="text-[11px] font-bold tracking-[.14em] text-white/75 uppercase">
                Visit us
              </div>
              <p className="mt-3 text-sm leading-6 text-white/78">
                {BUSINESS_ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Colozent office location in Google Maps"
                className="group relative mt-4 block max-w-[380px]"
              >
                <span className="border-white/12 block overflow-hidden rounded-[24px] border bg-white shadow-[0_16px_40px_rgba(0,0,0,.25)] transition-shadow group-hover:shadow-[0_20px_50px_rgba(0,0,0,.35)]">
                  <iframe
                    title="Colozent office location — Google Maps"
                    src={GOOGLE_MAPS_EMBED}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="pointer-events-none block h-40 w-full rounded-[24px] border-0"
                  />
                </span>
                <span className="bg-midnight-ink/85 absolute inset-x-0 bottom-0 flex items-center gap-2 rounded-b-[24px] px-4 py-2.5 text-xs font-semibold text-white backdrop-blur">
                  <MapPin className="text-gold h-3.5 w-3.5" />
                  Open in Google Maps
                  <ArrowUpRight className="h-3 w-3 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  style={{
                    backgroundColor: `${social.color}14`,
                    borderColor: `${social.color}45`,
                    color: social.color,
                  }}
                  className="group relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:border-transparent hover:text-white hover:shadow-[0_12px_28px_rgba(0,0,0,.28)]"
                >
                  <span
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: social.fill }}
                  />
                  <span className="relative transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                    <SocialIcon platform={social.platform} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <div className="text-[11px] font-bold tracking-[.14em] text-white/75 uppercase">
                  {group.title}
                </div>
                <div className="mt-6 space-y-4">
                  {group.links.map(([label, href]) => {
                    const inner = (
                      <>
                        {label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </>
                    );
                    const className =
                      "group flex w-fit items-center gap-1.5 text-sm text-white/78 transition-colors hover:text-white";
                    if (href.startsWith("/#")) {
                      return (
                        <a
                          key={label}
                          href={href}
                          onClick={navigateToSection(href.slice(2))}
                          className={className}
                        >
                          {inner}
                        </a>
                      );
                    }
                    return (
                      <Link
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                        className={className}
                      >
                        {inner}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-7 border-y border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between lg:py-10">
          <div>
            <div className="text-gold-soft text-[10px] font-bold tracking-[.16em] uppercase">
              Start a conversation
            </div>
            <h3 className="mt-3 max-w-[700px] text-[clamp(1.8rem,3.2vw,3.2rem)] font-bold tracking-[-.025em] leading-[1.05] lg:font-semibold lg:tracking-[-.05em] lg:leading-[1.05]">
              Ready to put an AI voice agent to work?
            </h3>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <a
              href="/contact"
              className="group text-midnight-ink inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            >
              Contact sales{" "}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="relative flex flex-col gap-5 pt-8 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2026 Colozent. A product developed by{" "}
            <a
              href="https://colozent.com/"
              target="_blank"
              rel="noreferrer"
              className="text-gold-soft decoration-gold-soft/35 font-semibold underline underline-offset-4 transition-colors hover:text-white"
            >
              Colozent.
            </a>
          </span>
          <span className="flex items-center gap-2">
            <Radio className="text-gold-soft h-3.5 w-3.5" /> Built for real
            business conversations
          </span>
        </div>
      </div>
    </footer>
  );
}
