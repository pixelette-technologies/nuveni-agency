import { isPlaceholderEmail, siteConfig } from "@/config/site";
import { company } from "@/data/company";

export const CONTACT_EMAIL = siteConfig.contactEmail;
export const CONTACT_EMAIL_IS_PLACEHOLDER = isPlaceholderEmail(CONTACT_EMAIL);

export const contactHero = {
  eyebrow: "Contact",
  headingLead: "Tell us what you want to",
  headingEmphasis: "launch or fix",
  lead: "Start with the objective, the audience and what is getting in the way. One conversation is enough to see whether a launch sprint, an AI visibility audit or ongoing strategy support is the right next step.",
  closing:
    "No generic proposal. No recommendation before we understand the objective. If we are not the right fit, we will say so."
};

export interface Office {
  name: string;
  note?: string;
  address: string[];
  phone?: { label: string; href: string };
}

export const offices: Office[] = [
  {
    name: "Registered office",
    note: "Address to be confirmed",
    address: [siteConfig.registeredAddress]
  }
];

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
    {
      heading: "Book a private demo",
      text: "See the working frameworks and diagnostics live in a 20-minute walkthrough, rather than a generic PDF case study.",
      link: { label: "Request a private demo", href: "/demo" }
    },
    {
      heading: "Email",
      text: CONTACT_EMAIL_IS_PLACEHOLDER
        ? "The public inbox is still being confirmed. Use the form until the address is published."
        : "Write to us directly if a form is not the right first step.",
      link: CONTACT_EMAIL_IS_PLACEHOLDER
        ? { label: CONTACT_EMAIL, href: "/contact" }
        : { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }
    }
  ] satisfies ContactRoute[]
};

export const CONTACT_COMPANY_NUMBER = company.companyNumber;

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
        "No. Tell us what you are trying to launch or fix. The first conversation is there to find whether a sprint, an audit or ongoing support is the right fit."
    },
    {
      question: "Can I book a private demo instead?",
      answer:
        "Yes. Client strategies stay confidential, so the working frameworks are shown live. Use Book a Private Demo if you want that walkthrough."
    },
    {
      question: "Where is the company registered?",
      answer: `${company.legalName}. Registered in ${company.registeredIn}. Company number ${company.companyNumber}. Registered office ${company.registeredOffice}.`
    }
  ] satisfies ContactFaqItem[]
};
