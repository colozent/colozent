export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  minutes: string;
  tagline: string;
  description: string;
  specs: string[];
  useCases: string[];
  variant: "light" | "featured" | "dark";
  badge?: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter-pro",
    name: "Starter Pro",
    price: "₹22,500",
    minutes: "5,000 AI call minutes every 30 days",
    tagline: "Your ideal starting point for smarter customer communication.",
    description:
      "The Starter Pro package is designed for small businesses that want to automate their incoming calls without investing in a large reception team. Our AI receptionist answers customer calls, provides information about your business, captures enquiries and helps customers book appointments.",
    specs: [
      "Up to 5,000 call minutes per 30-day billing cycle.",
      "24/7 AI-powered incoming call answering.",
      "Natural voice conversations in configured supported languages.",
      "English, Hindi and Kannada language options.",
      "Answers frequently asked questions about your business, services and operating hours.",
      "Captures caller names, contact details and enquiry information.",
      "Appointment booking through configured booking workflows.",
      "Call transcripts and AI-generated post-call summaries.",
      "Customer dashboard with call history and enquiry records.",
      "Initial agent configuration and business information setup.",
      "Ongoing platform and AI service management.",
    ],
    useCases: [
      "Small clinics and individual doctor practices.",
      "Salons and beauty studios.",
      "Coaching centres and tuition institutes.",
      "Independent consultants and professional services.",
      "Small restaurants and local businesses.",
    ],
    variant: "light",
  },
  {
    id: "growth",
    name: "Growth",
    price: "₹65,000",
    minutes: "15,000 AI call minutes every 30 days",
    tagline: "For growing businesses handling a higher volume of customer enquiries.",
    description:
      "Growth is designed for established businesses that receive frequent calls and need more advanced customer handling and appointment workflows. We configure the AI receptionist around your business operations, helping your team spend less time answering repetitive calls and more time serving customers.",
    specs: [
      "Everything included in Starter Pro, plus:",
      "Up to 15,000 call minutes per 30-day billing cycle.",
      "More extensive business knowledge and FAQ configuration.",
      "Advanced enquiry capture and lead qualification workflows.",
      "Department-wise or service-wise call handling.",
      "Configured appointment booking, rescheduling and cancellation workflows.",
      "Doctor-wise or staff-wise availability configuration where applicable.",
      "Callback and human handoff workflows.",
      "Monthly usage and call-performance review.",
      "Further optimisation of the AI agent based on customer interactions.",
      "Managed configuration and ongoing operational support.",
    ],
    useCases: [
      "Multi-doctor clinics and established healthcare practices.",
      "Medium-sized salons and spas.",
      "Educational and coaching institutions.",
      "Hotels and hospitality businesses.",
      "Automobile service centres.",
      "Real estate agencies and businesses handling regular sales enquiries.",
    ],
    variant: "featured",
    badge: "Most popular",
  },
  {
    id: "ultra",
    name: "Ultra",
    price: "₹2,00,000",
    minutes: "50,000 AI call minutes every 30 days",
    tagline: "High-volume AI reception for larger and growing organisations.",
    description:
      "Ultra is designed for businesses that receive a significant number of customer calls and require more customised communication workflows. Our team works with your business to configure more advanced call-handling processes, departmental routing and customer enquiry management.",
    specs: [
      "Everything included in Growth, plus:",
      "Up to 50,000 call minutes per 30-day billing cycle.",
      "Customised AI conversation flows.",
      "Advanced department-wise and service-wise call routing.",
      "Complex appointment and enquiry workflows.",
      "Multi-team or branch-specific configuration, subject to integration requirements.",
      "Customised business knowledge and response instructions.",
      "Enhanced reporting and usage reviews.",
      "Priority configuration and support from our team.",
      "Ongoing AI agent performance monitoring and optimisation.",
      "Integration scoping for compatible business systems.",
    ],
    useCases: [
      "Hospitals and larger healthcare organisations.",
      "High-volume multi-department clinics.",
      "Multi-location service businesses.",
      "Large hospitality and customer service operations.",
      "Real estate companies with substantial enquiry volumes.",
      "Businesses handling large numbers of inbound customer calls.",
    ],
    variant: "dark",
  },
];

export const includedInEveryPackage = [
  "AI receptionist and voice conversation technology.",
  "Telephony and connected AI services managed by us.",
  "White-labelled customer dashboard.",
  "Call transcripts and AI-generated summaries.",
  "Business-specific AI configuration.",
  "Ongoing service management and support.",
  "One consolidated monthly service invoice.",
];

export const importantPackageInfo = [
  "Monthly call allowances apply to each 30-day billing cycle.",
  "Unused call minutes do not carry over to the next cycle.",
  "Additional usage is available in 5,000-minute blocks.",
  "WhatsApp message-delivery charges, where applicable, and bespoke third-party integrations are quoted separately.",
  "Appointment calendar integrations are subject to compatibility and setup verification.",
  "All prices are exclusive of applicable GST.",
];
