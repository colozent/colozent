import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";

const sections = [
  [
    "1. About these terms",
    "These terms govern access to the Colozent website and, once made available, the Colozent voice-agent platform. The legal entity name, registered address, and jurisdiction details must be inserted before publication.",
  ],
  [
    "2. Eligibility and accounts",
    "You must be legally capable of entering into a binding agreement and authorised to act for the business you represent. You are responsible for accurate account information, access credentials, and activity performed through your account.",
  ],
  [
    "3. Permitted use",
    "You may use Colozent only for lawful business communications. You must have the permissions, notices, and consents required for calling, recording, processing personal data, and sending commercial communications in every applicable jurisdiction.",
  ],
  [
    "4. Prohibited use",
    "You must not use Colozent for fraud, impersonation, harassment, unlawful surveillance, deceptive calling, prohibited content, unauthorised data collection, security attacks, or activity that violates telecom, privacy, consumer-protection, or intellectual-property laws.",
  ],
  [
    "5. AI-generated conversations",
    "Voice agents can produce incomplete or incorrect responses. You are responsible for configuring, testing, monitoring, and supervising your agents and for deciding when a call should be transferred to a human. Colozent should not be used as the sole source of medical, legal, financial, or emergency advice.",
  ],
  [
    "6. Pricing and wallet",
    "Any applicable fees, taxes, telephony charges, model costs, wallet rules, validity periods, and refund conditions will be presented in the final commercial terms. Pricing currently shown on the website may be an estimate or placeholder unless expressly identified as final.",
  ],
  [
    "7. Customer content and data",
    "You retain responsibility for instructions, scripts, knowledge sources, contact data, recordings, and other material you provide. You grant Colozent the limited rights necessary to host, process, transmit, and use that material to provide and secure the service.",
  ],
  [
    "8. Intellectual property",
    "Colozent and its licensors retain rights in the platform, interface, software, documentation, branding, and related materials. These terms do not transfer ownership of those materials to you.",
  ],
  [
    "9. Availability and changes",
    "The service may change, be interrupted, or be withdrawn. Features described during development may not be available in the final product. We may update these terms and will publish the revised date on this page.",
  ],
  [
    "10. Suspension and termination",
    "Access may be restricted or terminated for unlawful use, security risk, non-payment, material breach, or harm to Colozent, its providers, callers, or other users. Provisions that should logically survive termination will continue to apply.",
  ],
  [
    "11. Disclaimers and liability",
    "The final warranty exclusions, liability cap, indemnities, governing law, dispute process, and force-majeure provisions require review and approval by qualified legal counsel before commercial launch.",
  ],
  [
    "12. Contact",
    "Questions about these terms can be sent to hello@Colozent.ai. A formal legal-notice address must be added before publication.",
  ],
];

export default function TermsContent() {
  return (
    <main id="top" className="text-midnight-ink bg-white">
      <Header />
      <section className="px-5 pt-32 pb-10 sm:px-8 lg:pt-36">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.55fr_1.45fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="text-brand text-xs font-bold tracking-[.14em] uppercase">
              Legal
            </div>
            <h1 className="mt-5 text-[clamp(3.2rem,6vw,5.5rem)] font-bold tracking-[-.025em] leading-[1.06] lg:font-semibold lg:tracking-[-.07em] lg:leading-[.9]">
              Terms and conditions
            </h1>
            <p className="text-slate mt-6 text-sm">
              Draft · Last updated 2 October 2026
            </p>
            <div className="bg-background mt-7 rounded-[22px] p-5 text-xs leading-6 text-amber-900">
              This is working website copy and must be reviewed by qualified
              legal counsel before launch.
            </div>
          </aside>
          <article className="overflow-hidden rounded-l-[34px] bg-white shadow-[0_24px_70px_rgba(30,15,15,.27)]">
            {sections.map(([title, text], index) => (
              <section
                key={title}
                className="border-mist border-b p-6 last:border-0 sm:p-8"
              >
                <div className="flex gap-5">
                  <span className="text-gold-soft mt-1 text-xs font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="text-xl font-[650] tracking-[-.015em] lg:font-semibold lg:tracking-[-.02em]">
                      {title}
                    </h2>
                    <p className="text-slate mt-4 text-sm leading-7">{text}</p>
                  </div>
                </div>
              </section>
            ))}
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
