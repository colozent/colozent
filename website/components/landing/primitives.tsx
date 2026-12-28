"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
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
      "text-caption text-brand mb-4 flex items-center gap-2 font-bold uppercase",
      className,
    )}
  >
    <span className="bg-brand h-1.5 w-1.5 rounded-full" />
    {children}
  </div>
);

export const ArrowButton = ({
  children,
  dark = false,
  href = "#",
  onClick,
}: {
  children: React.ReactNode;
  dark?: boolean;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) => (
  <a
    href={href}
    onClick={onClick}
    className={cn(
      "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-base font-semibold transition-all duration-300 active:scale-[.98]",
      dark
        ? "bg-midnight-ink hover:bg-graphite text-white"
        : "bg-brand shadow-subtle hover:bg-brand-deep text-white hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(215,20,26,.22)]",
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
    <h2 className="text-midnight-ink text-[clamp(2.65rem,4.3vw,4.2rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-0.045em] lg:leading-[1.06]">
      {title}
    </h2>
    {body && (
      <p className="text-slate mt-5 max-w-[610px] text-base leading-7 sm:text-lg">
        {body}
      </p>
    )}
  </div>
);

export const LogoMark = ({
  className,
  dark = false,
  size = "md",
}: {
  className?: string;
  dark?: boolean;
  size?: "md" | "lg";
}) => (
  <Link
    href="/"
    aria-label="Colozent — home"
    className={cn(
      "group flex shrink-0 items-center",
      size === "lg" ? "gap-3.5" : "gap-2.5",
      className,
    )}
  >
    <Image
      src="/logo-mark.png"
      alt=""
      width={493}
      height={512}
      priority
      sizes={size === "lg" ? "56px" : "36px"}
      className={cn(
        "shrink-0 object-contain transition-transform duration-300 group-hover:rotate-6",
        size === "lg" ? "h-12 w-12 sm:h-14 sm:w-14" : "h-8 w-8 sm:h-9 sm:w-9",
      )}
    />
    <Image
      src={dark ? "/logo-wordmark-white.png" : "/logo-wordmark.png"}
      alt="Colozent"
      width={1507}
      height={160}
      priority
      sizes={size === "lg" ? "150px" : "100px"}
      className={cn(
        "w-auto shrink-0",
        size === "lg" ? "h-5 sm:h-6" : "h-3.5 sm:h-4",
      )}
    />
  </Link>
);
