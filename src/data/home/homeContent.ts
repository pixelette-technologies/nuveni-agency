export const RESULTS_HREF = "/work";
export const APPROACH_HREF = "/services";
export const COMPASS_HREF = "/strategy-positioning";

interface GrowthSystemContent {
  eyebrow: string;
  heading: string;
  lead?: string;
  items: Array<{
    index: string;
    title: string;
    body: string;
    capabilities: string[];
  }>;
  cta?: { label: string; to: string };
}

export const heroCopy = {
  eyebrow: "Marketing and communications",
  headline: {
    lead: "Marketing that helps your business grow.",
    tail: ""
  },
  ogHeadline: [
    "Marketing that helps",
    "your business",
    "grow."
  ] as const,
  support:
    "We combine strategy, creativity, digital marketing and technology to help businesses reach the right audiences, attract customers and achieve measurable results.",
  primaryCta: { label: "Discuss Your Project", to: "/contact" },
  secondaryCta: { label: "Explore Our Services", to: "#capabilities" },
  signalLabels: {
    top: ["Ideas", "Intelligence", "Action", "Growth"],
    bottom: ["A clearer", "shared", "tomorrow"]
  },
  annotation: ["From", "insight", "to impact"],
  retired: {
    eyebrow: "",
    lead: "",
    reach: "",
    resultsCta: { label: "See launch work", to: "/work" },
    closing: ""
  }
};

export interface EditorialSectionCopy {
  eyebrow: string;
  headline: readonly string[];
  accent?: string;
  lead: string;
  cta: { label: string; to: string };
}

export const activityCopy: EditorialSectionCopy & {
  notes: readonly string[];
  answer: string;
  answerSub: string;
  clearerPath: string;
} = {
  eyebrow: "A different perspective",
  headline: ["More activity", "isn’t the answer"],
  accent: "Better decisions are",
  lead: "We help you focus on what will actually move the objective — then build the marketing around it.",
  cta: { label: "See our approach", to: "#capabilities" },
  notes: [
    "More ads",
    "More emails",
    "More content",
    "More posts",
    "More meetings",
    "More traffic",
    "More channels",
    "More leads",
    "More spend",
    "More tools",
    "More reports"
  ],
  answer: "The objective",
  answerSub: "then the marketing around it",
  clearerPath: "A clearer path"
};

export const homeMarqueeRows = [
  ["Brand and Strategy", "Communications and Engagement", "Measurement and Insight"],
  ["Creative and Campaigns", "Digital Visibility and Growth"]
] as const;

export const launchStripCopy = {
  eyebrow: "Active engagement",
  heading: "Partnering on a February 2027 commercial launch",
  lead: "Held until scope, readiness and disclosure are confirmed.",
  cta: { label: "See the launch work", to: "/work" }
};

export type CapabilityIcon = "compass" | "bars" | "search" | "funnel" | "rise";

export const capabilitiesCopy: EditorialSectionCopy & {
  capabilities: readonly {
    name: string;
    cadence: string;
    href: string;
    icon: CapabilityIcon;
    items: readonly string[];
  }[];
  payoff: string;
} = {
  eyebrow: "What we do",
  headline: ["Five capabilities"],
  accent: "Built around your objective",
  lead: "An integrated approach to marketing and communications, focused on the outcome in front of you.",
  cta: { label: "Explore all services", to: "/services" },
  capabilities: [
    {
      name: "Brand and Strategy",
      cadence: "Know who you are. Know where you win.",
      href: "/strategy-positioning",
      icon: "compass" as const,
      items: [
        "Positioning",
        "Identity direction",
        "Audience",
        "Launch planning",
        "Impact Compass"
      ]
    },
    {
      name: "Creative and Campaigns",
      cadence: "Ideas people notice and remember",
      href: "/services/influencer_marketing",
      icon: "bars" as const,
      items: ["Concepts", "Content", "Campaigns", "Influencer partnerships"]
    },
    {
      name: "Communications and Engagement",
      cadence: "Keep the right people with you",
      href: "/services/social_media_marketing",
      icon: "search" as const,
      items: [
        "PR and earned media",
        "Thought leadership",
        "Social",
        "Email and retention"
      ]
    },
    {
      name: "Digital Visibility and Growth",
      cadence: "Be found. Be chosen. Be measured.",
      href: "/services/seo_and_content_marketing",
      icon: "funnel" as const,
      items: [
        "SEO and content",
        "AI discovery",
        "Paid media",
        "Landing pages",
        "Leads and conversion"
      ]
    },
    {
      name: "Measurement and Insight",
      cadence: "Know what worked. Know what next.",
      href: "/services/marketing_analytics_and_reporting",
      icon: "rise" as const,
      items: ["Audits", "Research", "Analytics", "Testing", "Performance reporting"]
    }
  ],
  payoff: "Real growth builds here"
};

export const relevanceCopy: EditorialSectionCopy & {
  annotation: readonly string[];
} = {
  eyebrow: "A clearer way forward",
  headline: ["Attention is easy to buy"],
  accent: "Relevance isn’t",
  lead: "Evidence-led marketing starts with diagnostics and measurable outcomes, so the work reaches the right people with a message that matters.",
  cta: { label: "Discuss Your Project", to: "/contact" },
  annotation: ["Quacking good", "at standing out"]
};

export const compassCopy = {
  eyebrow: "Free diagnostic",
  heading: "Impact Compass",
  lead: "A free, optional diagnostic for clarity on market, audience, competition, positioning, messaging and growth. It is not a required step, and it is distinct from any paid assessment.",
  cta: { label: "Try Impact Compass", to: COMPASS_HREF }
};

export const compassCards = [
  {
    index: "01",
    name: "Market",
    imperative: "Understand where you are competing.",
    description:
      "Category, market dynamics, commercial opportunity and changing customer expectations."
  },
  {
    index: "02",
    name: "Audience",
    imperative: "Define who matters most.",
    description:
      "Ideal customers, decision-makers, buying triggers, needs and objections."
  },
  {
    index: "03",
    name: "Competition",
    imperative: "Understand the alternatives.",
    description:
      "Direct competitors, indirect alternatives, positioning patterns and market whitespace."
  },
  {
    index: "04",
    name: "Positioning",
    imperative: "Define why you should be chosen.",
    description:
      "Differentiation, value proposition, proof and reasons to believe."
  },
  {
    index: "05",
    name: "Messaging",
    imperative: "Turn positioning into communication.",
    description:
      "Core narrative, messaging hierarchy and audience-specific communication."
  },
  {
    index: "06",
    name: "Growth",
    imperative: "Turn clarity into action.",
    description:
      "Marketing priorities, channels, objectives and a practical route forward."
  }
] as const;

export const growthSystemData: GrowthSystemContent = {
  eyebrow: "One connected growth system",
  heading: "Five capabilities. Built around your objective",
  lead: "Growth works best when positioning, demand, search, conversion and measurement operate as one system.",
  items: [
    {
      index: "01",
      title: "Brand and Strategy",
      body: "Know who you are. Know where you win.",
      capabilities: [
        "Positioning",
        "identity direction",
        "audience",
        "launch planning",
        "Impact Compass"
      ]
    },
    {
      index: "02",
      title: "Creative and Campaigns",
      body: "Ideas people notice and remember",
      capabilities: [
        "concepts",
        "content",
        "campaigns",
        "influencer partnerships"
      ]
    },
    {
      index: "03",
      title: "Communications and Engagement",
      body: "Keep the right people with you",
      capabilities: [
        "PR and earned media",
        "thought leadership",
        "social",
        "email and retention"
      ]
    },
    {
      index: "04",
      title: "Digital Visibility and Growth",
      body: "Be found. Be chosen. Be measured.",
      capabilities: [
        "SEO and content",
        "AI discovery",
        "paid media",
        "landing pages",
        "leads and conversion"
      ]
    },
    {
      index: "05",
      title: "Measurement and Insight",
      body: "Know what worked. Know what next.",
      capabilities: [
        "audits",
        "research",
        "analytics",
        "testing",
        "performance reporting"
      ]
    }
  ],
  cta: { label: "Explore what we do", to: "/services" }
};

export const finalConversionCopy = {
  secondaryCta: { label: "Discuss Your Project", to: "/contact" },
  eyebrow: "Start a conversation",
  headingLead: "Let's discuss your",
  headingEmphasis: "objectives",
  heading: "Let's discuss your objectives",
  lead: "Tell us what you want to achieve. We will use the first conversation to understand the objective, the audience and whether we are the right fit.",
  closing:
    "No generic proposal. No recommendation before we understand what you are trying to achieve."
};
