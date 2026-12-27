import type { Metadata } from "next";

import PrivacyContent from "./components/privacy-content";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  description:
    "How Colozent collects, uses, and protects information on its website and AI voice-agent platform.",
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
