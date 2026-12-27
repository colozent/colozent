import AgentsSection from "./landing/agents-section";
import BillingSection from "./landing/billing-section";
import ComplianceSection from "./landing/compliance-section";
import ConversationSection from "./landing/conversation-section";
import CreationSection from "./landing/creation-section";
import FaqSection from "./landing/faq-section";
import Footer from "./landing/footer";
import Header from "./landing/header";
import Hero from "./landing/hero";
import IndustryTrustSection from "./landing/industry-trust-section";
import ProvidersSection from "./landing/providers-section";
import ScrollProgress from "./landing/scroll-progress";
import VisionAndCta from "./landing/vision-cta";

export default function LandingPage() {
  return (
    <div className="text-midnight-ink selection:bg-lavender-field selection:text-ultra-violet min-h-screen overflow-x-hidden bg-white">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <CreationSection />
        <ComplianceSection />
        {/* <ConversationSection /> */}
        <AgentsSection />
        <ProvidersSection />
        <BillingSection />
        <VisionAndCta />
        {/* <IndustryTrustSection /> */}
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
