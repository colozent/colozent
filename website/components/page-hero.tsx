import type { ReactNode } from "react";

import { Eyebrow } from "./landing/primitives";

export default function PageHero({
  eyebrow,
  title,
  body,
  bullets,
  stats,
}: {
  eyebrow: string;
  title: ReactNode;
  body: string;
  bullets?: string[];
  stats?: [string, string][];
}) {
  return (
    <section className="px-5 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="text-midnight-ink text-[clamp(2.9rem,5.2vw,5rem)] font-bold tracking-[-.03em] leading-[1.04] lg:font-semibold lg:tracking-[-.065em] lg:leading-[.95]">
              {title}
            </h1>
          </div>
          <div className="max-w-[480px]">
            <p className="text-slate text-base leading-7">{body}</p>
            {bullets && (
              <div className="mt-4 flex flex-wrap gap-2">
                {bullets.map((bullet) => (
                  <span
                    key={bullet}
                    className="bg-brand-tint text-brand-deep rounded-full px-3 py-1.5 text-xs font-bold"
                  >
                    {bullet}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        {stats && (
          <div className="border-mist bg-mist mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border lg:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="bg-white p-5 sm:p-6">
                <div className="text-midnight-ink text-[clamp(1.8rem,3vw,2.6rem)] font-bold tracking-[-.04em]">
                  {value}
                </div>
                <div className="text-slate mt-1 text-[11px] font-semibold tracking-[.12em] uppercase">
                  {label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
