// Sectors overview for the 2027 handover. Mosaic, detail card and carousel
// stay; tile names follow the handover set. Public-sector / NHS emphasis
// stays off this page.

export interface SectorOverview {
  id: string;
  order: number;
  name: string;
  headlineLead: string;
  headlineEmphasis: string;
  description: string;
  capabilities: readonly [string, string, string];
  image: string;
}

export const sectorsIntro = {
  eyebrow: "Sectors",
  title: ["Different markets,", "different reasons"] as const,
  titleEmphasis: "to act",
  lead: "We work first with established B2B SMEs and technology or software businesses, then with professional and specialist services and funded consumer brands. Agency partnerships and white-label support can sit alongside that work. Education, property and third-sector organisations are included selectively."
};

export const sectorsOverview: readonly SectorOverview[] = [
  {
    id: "commercial",
    order: 1,
    name: "B2B and professional services",
    headlineLead: "Trust is part of",
    headlineEmphasis: "every decision",
    description:
      "Established B2B SMEs and professional or specialist practices need clarity, credibility and confidence. We can help explain complex offers, strengthen reputation and engage prospective customers through clear messaging, authoritative content and responsible marketing. Agency partnership and white-label support can sit alongside that work when the brief calls for it.",
    capabilities: [
      "Brand positioning",
      "Thought leadership and content",
      "Digital campaigns"
    ],
    image: "/sectors/financial-services-and-fintech.jpg"
  },
  {
    id: "technology",
    order: 2,
    name: "Technology",
    headlineLead: "Make complex technology easier",
    headlineEmphasis: "to understand",
    description:
      "We can help technology and software businesses communicate product value, explain complex solutions and build confidence with technical and commercial buyers through clear positioning, useful content and targeted campaigns.",
    capabilities: [
      "Brand and product positioning",
      "Content and SEO",
      "Demand generation"
    ],
    image: "/sectors/technology-and-digital-products.jpg"
  },
  {
    id: "retail",
    order: 3,
    name: "Consumer brands",
    headlineLead: "Being noticed is one thing. Being chosen is",
    headlineEmphasis: "another",
    description:
      "Funded consumer brands work in crowded markets, where attention alone is not enough. We can help brands stand out, connect with customers and turn discovery into purchases through distinctive creative, social engagement and targeted digital campaigns.",
    capabilities: [
      "Brand and creative campaigns",
      "Social and influencer marketing",
      "Performance marketing"
    ],
    image: "/sectors/retail-and-consumer-brands.jpg"
  },
  {
    id: "property",
    order: 4,
    name: "Property",
    headlineLead: "Big decisions need more than",
    headlineEmphasis: "visibility",
    description:
      "Property decisions are shaped by location, lifestyle, value and confidence. We can help developers and property businesses showcase what makes their offering distinctive, attract prospective buyers or tenants and generate relevant enquiries and viewings.",
    capabilities: [
      "Property content and creative",
      "Local search and SEO",
      "Lead generation campaigns"
    ],
    image: "/sectors/property-and-development.jpg"
  },
  {
    id: "education",
    order: 5,
    name: "Education",
    headlineLead: "Applications begin with",
    headlineEmphasis: "confidence",
    description:
      "We can help education organisations turn interest into enquiries and applications through clearer messaging, engaging content and targeted campaigns.",
    capabilities: ["Strategy", "Content and SEO", "Campaigns"],
    image: "/sectors/education-and-learning.jpg"
  },
  {
    id: "third-sector",
    order: 6,
    name: "Third-sector",
    headlineLead: "Turn awareness into",
    headlineEmphasis: "meaningful support",
    description:
      "Third-sector organisations need to connect with people who care and inspire them to act, often with limited resources. We can help strengthen awareness, engage supporters and encourage donations, volunteering and participation through purposeful, cost-conscious communications.",
    capabilities: [
      "Campaign strategy and creative",
      "Social and community engagement",
      "Content and partnerships"
    ],
    image: "/sectors/charities-and-non-profits.jpg"
  },
  {
    id: "consumer-wellbeing",
    order: 7,
    name: "Consumer wellbeing",
    headlineLead: "Make wellbeing easier to",
    headlineEmphasis: "find, understand and choose",
    description:
      "Choosing a wellbeing product or service often involves uncertainty. We can help organisations explain what they offer clearly, reach the right audiences and encourage appropriate enquiries through accessible content and focused communications.",
    capabilities: [
      "Search visibility",
      "Accessible communications",
      "Awareness campaigns"
    ],
    image: "/sectors/healthcare-and-wellbeing.jpg"
  }
];
