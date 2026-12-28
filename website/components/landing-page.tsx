import InsideCallSection from "./landing/inside-call-section";
import CostCalculatorSection from "./landing/cost-calculator-section";
import ConversationSection from "./landing/conversation-section";
import CreationSection from "./landing/creation-section";
import FaqSection from "./landing/faq-section";
import Footer from "./landing/footer";
import Header from "./landing/header";
import { HashCleaner } from "./section-link";
import Hero from "./landing/hero";
import IndustryTrustSection from "./landing/industry-trust-section";
import ProvidersSection from "./landing/providers-section";
import ScrollProgress from "./landing/scroll-progress";
import VisionAndCta from "./landing/vision-cta";
import VoiceDemoSection from "./landing/voice-demo-section";
import StructuredData from "./seo/structured-data";

export default function LandingPage() {
  return (
    <div className="text-midnight-ink selection:bg-brand-tint selection:text-brand-deep min-h-screen overflow-x-hidden bg-white">
      <StructuredData />
      <ScrollProgress />
      <Header />
      <HashCleaner />
      <main>
        <Hero />
        <CreationSection />
        {/* <ConversationSection /> */}
        <InsideCallSection />
        <VoiceDemoSection />
        <ProvidersSection />
        <CostCalculatorSection />
        <VisionAndCta />
        {/* <IndustryTrustSection /> */}
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
