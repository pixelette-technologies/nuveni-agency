import { Container } from "@/components/common";
import SectorsOverview from "@/components/ui/industries/SectorsOverview";
import { sectorsOverview } from "@/data/industries/sectorsOverview";
import { pageMetadata, SITE_URL } from "@/data/site";

const description =
  "Every market has its own challenges. We adapt launch and marketing strategy around commercial, consumer wellbeing, technology, property, education, retail and third-sector audiences.";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Sectors",
    description,
    path: "/sectors",
    keywords:
      "commercial, consumer wellbeing, technology, property, education, retail, third-sector, launch marketing"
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
    name: "Sectors Nuveni Agency supports",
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
