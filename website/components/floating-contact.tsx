import { Phone } from "lucide-react";

export const WHATSAPP_NUMBER = "919019677359";
export const TEL_HREF = "tel:+919019677359";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Colozent! I want to know more about your AI voice agents.",
)}`;

const WhatsAppIcon = () => (
  <svg aria-hidden="true" className="h-6 w-6 fill-current" viewBox="0 0 24 24">
    <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

/**
 * Site-wide floating contact actions: one tap to call, one tap to WhatsApp.
 * Rendered from the root layout so it appears on every page.
 */
export default function FloatingContact() {
  return (
    <div className="print:hidden fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <a
        href={TEL_HREF}
        aria-label="Call Colozent on +91 90196 77359"
        className="group flex items-center gap-3"
      >
        <span className="bg-midnight-ink pointer-events-none hidden rounded-full px-3.5 py-2 text-xs font-semibold text-white opacity-0 shadow-[0_10px_30px_rgba(20,16,17,.35)] transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
          Call us now
        </span>
        <span className="bg-brand grid h-14 w-14 place-items-center rounded-full text-white shadow-[0_16px_40px_rgba(215,20,26,.35)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-active:scale-95">
          <Phone className="h-5 w-5" />
        </span>
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Colozent on WhatsApp"
        className="group flex items-center gap-3"
      >
        <span className="bg-midnight-ink pointer-events-none hidden rounded-full px-3.5 py-2 text-xs font-semibold text-white opacity-0 shadow-[0_10px_30px_rgba(20,16,17,.35)] transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
          Chat on WhatsApp
        </span>
        <span className="wa-pulse grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_16px_40px_rgba(37,211,102,.35)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-active:scale-95">
          <WhatsAppIcon />
        </span>
      </a>
    </div>
  );
}
