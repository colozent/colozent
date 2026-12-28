"use client";

import { usePathname, useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useEffect } from "react";

const SCROLL_KEY = "colozent:scroll-target";

export function scrollToSection(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Returns a click handler that scrolls to an in-page section WITHOUT putting
 * a `#hash` fragment in the address bar. From another route it navigates to
 * `homePath` first and scrolls after mount — the target travels via
 * sessionStorage, never via the URL.
 */
export function useSectionNav(homePath = "/") {
  const pathname = usePathname();
  const router = useRouter();

  return (target: string, onClick?: (event: MouseEvent<HTMLAnchorElement>) => void) =>
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      onClick?.(event);
      if (pathname === homePath) {
        scrollToSection(target);
      } else {
        sessionStorage.setItem(SCROLL_KEY, target);
        router.push(homePath);
      }
    };
}

/**
 * Anchor that scrolls to an in-page section while keeping the address bar
 * clean (no `#fragment` ever appears).
 */
export default function SectionLink({
  target,
  children,
  onClick,
  homePath = "/",
  ...rest
}: {
  target: string;
  children: ReactNode;
  homePath?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const navigate = useSectionNav(homePath);

  return (
    <a href={`${homePath}#${target}`} onClick={navigate(target, onClick)} {...rest}>
      {children}
    </a>
  );
}

/**
 * Runs once on the home page: honours a pending scroll target (clicked from
 * another route, or a pasted `#hash` URL) and then strips any hash from the
 * address bar so endpoints always stay clean.
 */
export function HashCleaner() {
  useEffect(() => {
    const stored = sessionStorage.getItem(SCROLL_KEY);
    const hash = window.location.hash.replace("#", "");
    if (stored) sessionStorage.removeItem(SCROLL_KEY);
    if (hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
    const target = stored ?? (hash || null);
    if (target) {
      requestAnimationFrame(() => {
        scrollToSection(target);
      });
    }
  }, []);

  return null;
}
