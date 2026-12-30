import { aboutExperience } from "@/data/aboutus";
import { CLIENT_1_LABEL } from "@/config/site";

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

export const RESULTS_HREF = "/work";
export const APPROACH_HREF = "/services";

export const heroCopy = {
  eyebrow: "Strategy-led launch marketing",
  headline: {
    lead: "A strategy-led marketing and launch agency built for",
    tail: "measurable impact"
  },
  ogHeadline: [
    "A strategy-led marketing",
    "and launch agency built for",
    "measurable impact"
  ] as const,
  support:
    "We cut through AI-generated noise with commercial Go-To-Market strategy, AI visibility, and accountable specialist delivery.",
  primaryCta: { label: "Book a Private Demo", to: "/demo" },
  secondaryCta: { label: "Explore Our Launch Work", to: "/work" },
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
  clearerPath: string;
} = {
  eyebrow: "A different perspective",
  headline: ["More activity", "isn’t the answer"],
  accent: "Better decisions are",
  lead: "We help you focus on what will actually move the objective — then build the launch and marketing around it.",
  cta: { label: "See our approach", to: APPROACH_HREF },
  notes: [
    "More ads",
    "More emails",
    "More posts",
    "More meetings",
    "More content",
    "More traffic",
    "More channels",
    "More leads",
    "More spend",
    "More tools",
    "More reports"
  ],
  clearerPath: "A clearer path"
};

export const launchStripCopy = {
  eyebrow: "Active engagement",
  heading: "Partnering on a February 2027 commercial launch",
  lead: `Active Engagement: Partnering with a ${CLIENT_1_LABEL} on its February 2027 commercial launch.`,
  cta: { label: "See the launch work", to: "/work" }
};

export type CapabilityIcon = "compass" | "bars" | "search" | "funnel" | "rise";

export const capabilitiesCopy: EditorialSectionCopy & {
  capabilities: readonly {
    name: string;
    cadence: string;
    icon: CapabilityIcon;
  }[];
  payoff: string;
} = {
  eyebrow: "What we do",
  headline: ["Five capabilities"],
  accent: "Built around the launch",
  lead: "Five repositioned pillars for 2027: launch strategy, AI visibility, attribution, differentiated campaigns, and founder-led trust.",
  cta: { label: "Explore all services", to: "/services" },
  capabilities: [
    {
      name: "Go-To-Market & Commercial Launch Strategy",
      cadence: "Position the offer. Choose the channels. Plan the first 90 days.",
      icon: "compass" as const
    },
    {
      name: "Search, Content & AI Visibility",
      cadence: "Be found in search and cited in AI answers.",
      icon: "search" as const
    },
    {
      name: "Attribution & Commercial Performance",
      cadence: "Know what moved, and what to do next.",
      icon: "rise" as const
    },
    {
      name: "Differentiated Campaigns",
      cadence: "Human-led ideas, AI-assisted production.",
      icon: "bars" as const
    },
    {
      name: "Founder-Led Organic, PR & Earned Trust",
      cadence: "Build the audience the founder can keep.",
      icon: "funnel" as const
    }
  ],
  payoff: "Real growth builds here"
};

export const relevanceCopy: EditorialSectionCopy & {
  annotation: readonly string[];
} = {
  eyebrow: "Private demo suite",
  headline: ["Attention is easy to buy"],
  accent: "Relevance isn’t",
  lead: "Book a live 20-minute walkthrough of the working frameworks and diagnostics, rather than a generic PDF case study.",
  cta: { label: "Book a Private Demo", to: "/demo" },
  annotation: ["See the", "working system"]
};

export const proofCopy = {
  eyebrow: aboutExperience.eyebrow,
  heading: aboutExperience.heading,
  standfirst: aboutExperience.standfirst,
  cta: { label: "Book a Private Demo", to: "/demo" }
};

export const growthSystemData: GrowthSystemContent = {
  eyebrow: "One connected launch system",
  heading: "Five capabilities. Built around the launch",
  lead: "Launch works best when positioning, visibility, campaigns, trust and measurement operate as one system.",
  items: capabilitiesCopy.capabilities.map((capability, index) => ({
    index: `0${index + 1}`,
    title: capability.name,
    body: capability.cadence,
    capabilities: [capability.cadence]
  })),
  cta: { label: "Explore what we do", to: "/services" }
};

export interface AiTechnologyContent {
  eyebrow: string;
  heading: string;
  lead: string;
  marks: string[];
}

export const aiTechnologyData: AiTechnologyContent = {
  eyebrow: "AI-accelerated. Human-led.",
  heading: "Human strategy. AI-accelerated execution. Commercial accountability",
  lead: "Technology should make launch marketing faster, smarter and more measurable, not become the pitch.",
  marks: [
    "Faster insight",
    "Smarter prioritisation",
    "Scaled execution",
    "Clear accountability"
  ]
};

export const proofTeaserCopy = {
  heading: "Proof before promises",
  lead: "Launch work should leave evidence behind",
  cta: { label: "Book a Private Demo", to: "/demo" }
};

export const resultsCopy = {
  eyebrow: "Launch work",
  heading: "Proof before promises",
  lead: "Client strategies stay confidential. The working frameworks are shown in a private demo.",
  cta: { label: "See launch work", to: "/work" }
};

export const finalConversionCopy = {
  secondaryCta: { label: "Book a Private Demo", to: "/demo" },
  eyebrow: "Start a conversation",
  headingLead: "Let's discuss your",
  headingEmphasis: "objectives",
  heading: "Let's discuss your objectives",
  lead: "Tell us what you want to launch or fix. We will use the first conversation to understand the objective, the audience and whether we are the right fit.",
  closing:
    "No generic proposal. No recommendation before we understand what you are trying to achieve."
};
