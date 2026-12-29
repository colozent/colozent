import { faqs } from "@/content/faqs";

const BASE = "https://www.colozent.com";

/**
 * JSON-LD structured data: Organization + WebSite + SoftwareApplication +
 * FAQPage (mirrors the visible FAQ section). Helps search engines show
 * rich results for "AI voice agent" queries.
 */
export default function StructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "sales@colozent.com",
      url: `${BASE}/contact`,
    },
    description:
      "Colozent builds multilingual AI voice agents for inbound and outbound business calls.",
    email: "sales@colozent.com",
    logo: `${BASE}/logo-mark.png`,
    name: "Colozent",
    sameAs: ["https://www.linkedin.com/company/colozent/"],
    url: BASE,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    description:
      "Multilingual AI voice agents for inbound calls, outbound campaigns, and everyday business conversations.",
    inLanguage: "en",
    name: "Colozent",
    publisher: { "@type": "Organization", name: "Colozent", url: BASE },
    url: BASE,
  };

  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    description:
      "AI voice agent platform that answers inbound calls and runs outbound calling campaigns in 11+ languages, with pay-per-minute billing.",
    featureList: [
      "Inbound AI voice agent for support, reception and appointments",
      "Outbound AI calling campaigns and reminders",
      "Multilingual voice agents in 11+ languages",
      "Transparent INR cost calculator with monthly service plans",
      "Call recordings and conversation review",
    ],
    name: "Colozent AI Voice Agents",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      description: "Pay per minute of agent talk time.",
      price: "0",
      priceCurrency: "INR",
    },
    url: BASE,
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      acceptedAnswer: { "@type": "Answer", text: answer },
      name: question,
    })),
  };

  const blocks = [organization, website, softwareApplication, faqPage];

  return (
    <>
      {blocks.map((block) => (
        <script
          key={block["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
