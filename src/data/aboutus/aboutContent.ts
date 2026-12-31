import { siteConfig } from "@/config/site";

export const CONTACT_HREF = "/contact";

export const aboutHero = {
  eyebrow: `About ${siteConfig.agencyName}`,
  headingLead: "Built around the challenge,",
  headingAccent: "not the channel",
  lead: `${siteConfig.agencyName} is a marketing and communications agency combining strategy, creativity, digital marketing and technology. We assemble the team around the brief, not around a fixed org chart.`,
  cta: { label: "Discuss Your Project", to: CONTACT_HREF }
};

export const aboutWhy = {
  eyebrow: "Why we exist",
  heading: "Good marketing works better when the pieces work together",
  body: [
    "A brief rarely fails in one channel. Positioning, visibility, campaigns and measurement have to move together.",
    `${siteConfig.agencyName} is organised around the commercial problem in front of us, then brings in the specialists the brief actually needs.`
  ],
  link: { label: "See how our capabilities connect →", to: "/services" }
};

export const aboutBuilt = {
  eyebrow: "How we’re built",
  heading: "Built around the brief",
  lead: "We assemble the team around the brief, not around a fixed org chart.",
  stages: [
    "Understand the challenge",
    "Bring in the right specialists",
    "Work as one team",
    "Measure and improve"
  ]
};

export const aboutPrinciples = {
  eyebrow: "Our principles",
  heading: "What guides the work",
  items: [
    {
      title: "Objective focused",
      body: "Marketing should connect to a clear commercial objective."
    },
    {
      title: "Clear by design",
      body: "Good strategy should make decisions easier."
    },
    {
      title: "Specialist by nature",
      body: "Each brief gets the expertise it actually needs."
    },
    {
      title: "Built to evolve",
      body: "We combine established marketing principles with technology and measurement where they improve the work."
    }
  ]
};

export const aboutGroup = {
  eyebrow: "How we work",
  heading: "Specialists around the brief",
  body: `${siteConfig.agencyName} remains accountable for the engagement. Specialist capability is brought in only where it is relevant to the outcome.`
};

export const aboutClose = {
  heading: "Have a project worth working through?",
  lead: "Start with the problem. We’ll help work out what needs to move.",
  cta: { label: "Discuss Your Project", to: "/contact" }
};

export const aboutExperience = {
  eyebrow: "Selected experience",
  heading: "Client work stays confidential.",
  standfirst:
    "Named examples stay unpublished until scope, status and consent are confirmed."
};
