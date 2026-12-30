import {
  ContactFaq,
  ContactGetInTouch,
  ContactRoutes,
  ContactUsHero
} from "@/components/ui/contactUs";
import { contactFaqs } from "@/data/contactUs";
import { pageMetadata, SITE_URL } from "@/data/site";

const PAGE_URL = `${SITE_URL}/contact`;

const description =
  "Tell us what you want to launch or fix. New product launches, AI visibility audits and ongoing strategy support start in the same place.";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Contact",
    description,
    path: "/contact",
    keywords: ["contact Nuveni Agency", "launch marketing enquiry", "private demo"]
  });
}

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: PAGE_URL,
  about: { "@id": `${SITE_URL}/#organization` }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: contactFaqs.items
    .filter(faq => faq.answer.trim().length > 0)
    .map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
};

export default function ContactPage() {
  return (
    <>
      {[contactPageSchema, breadcrumbSchema, faqSchema].map(schema => (
        <script
          key={schema["@type"]}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ContactUsHero />
      <ContactGetInTouch />
      <ContactRoutes />
      <ContactFaq />
    </>
  );
}
