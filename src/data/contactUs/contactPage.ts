import { hasApprovedDemo, isPlaceholderEmail, publicLegalFacts, siteConfig } from "@/config/site";
import { company } from "@/data/company";

export const CONTACT_EMAIL = siteConfig.contactEmail;
export const CONTACT_EMAIL_IS_PLACEHOLDER = isPlaceholderEmail(CONTACT_EMAIL);

export const contactHero = {
  eyebrow: "Contact",
  headingLead: "Tell us what you want to",
  headingEmphasis: "achieve",
  lead: "Start with the objective, the audience and what is getting in the way. One conversation is enough to see whether strategy, a campaign, a launch or ongoing support is the right next step.",
  closing:
    "No generic proposal. No recommendation before we understand the objective. If we are not the right fit, we will say so."
};

export interface Office {
  name: string;
  note?: string;
  address: string[];
  phone?: { label: string; href: string };
}

const facts = publicLegalFacts();

export const offices: Office[] = facts.registeredAddress
  ? [
      {
        name: "Registered office",
        address: [facts.registeredAddress]
      }
    ]
  : [];

export const contactForm = {
  heading: "Let’s get started"
};

export interface ContactRoute {
  heading: string;
  text: string;
  link: { label: string; href: string };
}

export const contactRoutes = {
  heading: "Other routes in",
  items: [
    ...(hasApprovedDemo()
      ? [
          {
            heading: "Book a private demo",
            text: "See an approved working example in a private walkthrough. A demo is optional.",
            link: { label: "Request a private demo", href: "/demo" }
          }
        ]
      : []),
    {
      heading: "Impact Compass",
      text: "Try the free diagnostic if you want a structured first look. It is optional.",
      link: { label: "Open Impact Compass", href: "/strategy-positioning" }
    },
    {
      heading: "Email",
      text: CONTACT_EMAIL_IS_PLACEHOLDER
        ? "Use the form for a project conversation. A public inbox will be published when it is confirmed."
        : "Write to us directly if a form is not the right first step.",
      link: CONTACT_EMAIL_IS_PLACEHOLDER
        ? { label: "Use the contact form", href: "/contact" }
        : { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }
    }
  ] satisfies ContactRoute[]
};

export const CONTACT_COMPANY_NUMBER = facts.companyNumber ?? "";

export interface ContactFaqItem {
  question: string;
  answer: string;
}

export const contactFaqs = {
  eyebrow: "FAQs",
  heading: "Questions worth answering",
  items: [
    {
      question: "Do I need to know which service I need?",
      answer:
        "No. Tell us what you are trying to achieve. The first conversation is there to find whether strategy, a campaign, a launch or ongoing support is the right fit."
    },
    {
      question: "Is a private demo required?",
      answer:
        "No. Discuss Your Project is the main route. A private demo is offered only when an approved example exists."
    },
    {
      question: "Where is the company registered?",
      answer: facts.legalEntityName
        ? `${facts.legalEntityName}. Registered in ${company.registeredIn}.${facts.companyNumber ? ` Company number ${facts.companyNumber}.` : ""}${facts.registeredAddress ? ` Registered office ${facts.registeredAddress}.` : ""}`
        : "Use the contact form. Confirmed company details will appear here when they are available."
    }
  ] satisfies ContactFaqItem[]
};
