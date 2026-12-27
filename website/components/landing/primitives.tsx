"use client";
import { ArrowRight, Radio } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export const Eyebrow = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "text-caption text-voltage-violet mb-4 flex items-center gap-2 font-bold uppercase",
      className,
    )}
  >
    <span className="bg-voltage-violet h-1.5 w-1.5 rounded-full" />
    {children}
  </div>
);

export const ArrowButton = ({
  children,
  dark = false,
  href = "#",
}: {
  children: React.ReactNode;
  dark?: boolean;
  href?: string;
}) => (
  <a
    href={href}
    className={cn(
      "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-base font-semibold transition-all duration-300 active:scale-[.98]",
      dark
        ? "bg-midnight-ink hover:bg-graphite text-white"
        : "bg-voltage-violet shadow-subtle hover:bg-ultra-violet text-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(134,47,231,.22)]",
    )}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </a>
);

export const SectionHeading = ({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  body?: string;
  align?: "left" | "center";
}) => (
  <div
    className={cn("max-w-[720px]", align === "center" && "mx-auto text-center")}
  >
    <Eyebrow className={cn(align === "center" && "justify-center")}>
      {eyebrow}
    </Eyebrow>
    <h2 className="text-midnight-ink text-[clamp(2.65rem,4.3vw,4.2rem)] leading-[1.06] font-semibold tracking-[-0.045em]">
      {title}
    </h2>
    {body && (
      <p className="text-slate mt-5 max-w-[610px] text-base leading-7 sm:text-lg">
        {body}
      </p>
    )}
  </div>
);

export const LogoMark = () => (
  <Link
    href="/"
    className="group text-midnight-ink flex items-center gap-2.5 font-semibold tracking-[-0.03em]"
  >
    <span className="bg-voltage-violet shadow-subtle relative grid h-8 w-8 place-items-center overflow-hidden rounded-md text-white transition-transform duration-300 group-hover:rotate-6">
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,.7),transparent_35%)]" />
      <Radio className="relative h-4 w-4" />
    </span>
    <span className="text-lg">Colozent</span>
  </Link>
);
