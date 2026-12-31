import { hasApprovedDemo, siteConfig } from "@/config/site";

export const workPage = {
  hero: {
    eyebrow: "Work & Demos",
    headingLead: "Launch work stays",
    headingAccent: "confidential",
    lead: "Client strategies stay confidential. Start with a project conversation, and we will show working examples only when an approved demonstration exists."
  },
  hold: {
    heading: "Named engagements stay unpublished until approval",
    body: "We do not publish a launch date, results, testimonials, metrics or a planned case-study date unless those facts are confirmed. Unfinished products stay off this page."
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
      id: "seoMateWalkthrough",
      title: "SEO Mate Walkthrough",
      enabled: siteConfig.demos.seoMateWalkthrough
    },
    {
      id: "marketNerveWalkthrough",
      title: "MarketNerve Walkthrough",
      enabled: siteConfig.demos.marketNerveWalkthrough
    }
  ].filter(demo => demo.enabled),
  close: {
    heading: "Let’s talk about your next opportunity",
    lead: "Tell us the objective. A private demo is optional and only offered when an approved example exists.",
    cta: { label: "Discuss Your Project", to: "/contact" }
  },
  hasDemo: hasApprovedDemo()
} as const;
