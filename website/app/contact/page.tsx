import type { Metadata } from "next";

import ContactPageContent from "./components/contact-page-content";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  description:
    "Talk to Colozent about launching an AI voice agent for your business — demos, pricing, languages and integration support.",
  title: "Contact — Book an AI Voice Agent Demo",
};
export default function ContactPage() {
  return <ContactPageContent />;
}
