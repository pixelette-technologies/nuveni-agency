import { Container } from "@/components/common";
import SectorsOverview from "@/components/ui/industries/SectorsOverview";
import { sectorsOverview } from "@/data/industries/sectorsOverview";
import { pageMetadata, SITE_URL } from "@/data/site";

const description =
  "Established B2B SMEs and technology businesses first, then professional services and funded consumer brands, with selected education, property and third-sector work.";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Sectors",
    description,
    path: "/sectors",
    keywords:
      "B2B marketing, technology marketing, professional services, consumer brands, agency partnership"
  });
}

export default function SectorsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Sectors", item: `${SITE_URL}/sectors` }
    ]
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sectors we support",
    itemListElement: sectorsOverview.map(sector => ({
      "@type": "ListItem",
      position: sector.order,
      name: sector.name
    }))
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Container className='main'>
        <SectorsOverview />
      </Container>
    </>
  );
}
