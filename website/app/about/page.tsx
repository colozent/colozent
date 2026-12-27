import type { Metadata } from "next";

import AboutPageContent from "./components/about-page-content";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  description:
    "Meet Colozent, the team building a multilingual AI voice agent platform for inbound and outbound business calls in 11+ languages.",
  title: "About — Building Multilingual AI Voice Agents",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
