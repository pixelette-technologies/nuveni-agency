import { navCta } from "@/data/navigation";

export const servicesHub = {
  hero: {
    eyebrow: "Services",
    headingLead: "Five capabilities,",
    headingAccent: "built around the objective",
    lead: "Brand and strategy, creative and campaigns, communications and engagement, digital visibility and growth, and measurement and insight — organised around what the business needs to move."
  },
  offers: [
    {
      title: "Marketing growth diagnostic",
      body: "A structured look at positioning, audience and the next commercial decision, with a clear readout of what to do next. Output: findings and a recommended first step. No published price."
    },
    {
      title: "SEO, content and AI visibility audit",
      body: "A review of search foundations, useful content and how expertise is represented in AI-assisted discovery. Output: priority gaps and a practical improvement sequence. No ranking or citation guarantee."
    },
    {
      title: "Go-to-market / launch sprint",
      body: "Positioning, channel choice and a first-wave plan for bringing an offer to market. Output: a launch plan and the next actions. Clients with a clear brief can proceed directly to implementation; ongoing support remains available."
    }
  ],
  close: {
    heading: "Let’s talk about your next opportunity",
    cta: { label: navCta.label, to: navCta.to }
  }
} as const;
