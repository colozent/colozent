import { ArrowRight, MessageCircle } from "lucide-react";

import { WHATSAPP_HREF } from "./floating-contact";

export default function PageCta({
  title,
  body,
  secondary,
}: {
  title: string;
  body: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
      <div className="bg-midnight-ink relative mx-auto max-w-[1440px] overflow-hidden rounded-[36px] p-8 text-white sm:p-14">
        <div className="bg-brand/30 pointer-events-none absolute -top-28 -right-20 h-80 w-80 rounded-full blur-[100px]" />
        <div className="bg-gold/15 pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full blur-[100px]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[560px]">
            <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.08] font-bold tracking-[-.035em] lg:font-semibold lg:tracking-[-.05em]">
              {title}
            </h2>
            <p className="mt-4 text-base leading-7 text-white/72">{body}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-midnight-ink transition-transform hover:-translate-y-0.5"
            >
              Talk to sales
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </a>
            {secondary && (
              <a
                href={secondary.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10"
              >
                {secondary.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
