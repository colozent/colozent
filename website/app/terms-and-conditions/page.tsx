import type { Metadata } from "next";

import TermsContent from "./components/terms-content";

export const metadata: Metadata = {
  alternates: { canonical: "/terms-and-conditions" },
  description:
    "The terms governing access to the Colozent website and AI voice-agent platform.",
  title: "Terms and Conditions",
};
export default function TermsPage() {
  return <TermsContent />;
}
