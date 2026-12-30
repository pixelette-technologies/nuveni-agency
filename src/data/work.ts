import { CLIENT_1_LABEL, siteConfig } from "@/config/site";

export const workPage = {
  hero: {
    eyebrow: "Work & Demos",
    headingLead: "Launch work stays",
    headingAccent: "confidential",
    lead: "Because client strategies and live commercial data are confidential, we don't publish generic PDF case studies. Instead, book a 20-minute private walkthrough to see our working frameworks and diagnostics live."
  },
  client: {
    eyebrow: "Active client launch partnership",
    title: `${CLIENT_1_LABEL} — February 2027 Launch`,
    scope: [
      "Go-To-Market & Launch Strategy",
      "Lean budget allocation",
      "Founder-led organic engine across Instagram, LinkedIn and YouTube",
      "Micro-community seeding",
      "Email capture"
    ],
    status: "In Progress — Post-launch metrics updating March/April 2027"
  },
  demos: [
    {
      id: "aiVisibilityAudit",
      title: "Live SEO & AI Visibility Audit",
      enabled: siteConfig.demos.aiVisibilityAudit
    },
    {
      id: "launchBlueprint",
      title: "Zero-to-Launch Strategy Blueprint",
      enabled: siteConfig.demos.launchBlueprint
    },
    {
      id: "marketNerveWalkthrough",
      title: "MarketNerve Live Walkthrough",
      enabled: siteConfig.demos.marketNerveWalkthrough
    }
  ],
  founding: {
    heading: "Founding Client Programme",
    lead: "We are inviting one or two additional organisations to join on a tightly scoped launch or audit sprint in Q1 2027.",
    cta: { label: "Book a Private Demo", to: "/demo" }
  }
} as const;
