import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common";
import { Heading, Text } from "@/components/feature";
import { servicesHub } from "@/data/services/servicesHub";
import { pageMetadata, SITE_URL } from "@/data/site";
import LeadOffer from "@/components/ui/leadGeneration/LeadOffer";
import LeadOutcomes from "@/components/ui/leadGeneration/LeadOutcomes";
import PaidMediaHero from "@/components/ui/paidMedia/PaidMediaHero";
import InfluencerHero from "@/components/ui/influencer/InfluencerHero";
import InfluencerDeliver from "@/components/ui/influencer/InfluencerDeliver";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Services",
    description: servicesHub.hero.lead,
    path: "/services",
    keywords:
      "go-to-market strategy, AI visibility audit, launch marketing, attribution, founder-led PR"
  });
}

export default function ServicesIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` }
    ]
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className='wash-left'>
        <Container className='main'>
          <section className='hubHero'>
            <Text className='eyebrow'>{servicesHub.hero.eyebrow}</Text>
            <Heading className='h1p' level={1}>
              {servicesHub.hero.headingLead} <em>{servicesHub.hero.headingAccent}</em>
            </Heading>
            <Text className='lead'>{servicesHub.hero.lead}</Text>
          </section>
        </Container>
      </div>

      <section className='sec' aria-labelledby='entry-offers-title'>
        <Container className='main'>
          <Heading className='h2' level={2} id='entry-offers-title'>
            Two fixed-scope entry offers
          </Heading>
          <div className='servicesOffers'>
            {servicesHub.offers.map(offer => (
              <article key={offer.title} className='servicesOffers__card'>
                <h3 className='h4'>{offer.title}</h3>
                <p>{offer.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className='sec' aria-labelledby='capabilities-title'>
        <Container className='main'>
          <Heading className='h2' level={2} id='capabilities-title'>
            Five core capabilities
          </Heading>
          <ol className='servicesCaps'>
            {servicesHub.capabilities.map(capability => (
              <li key={capability.index} id={`capability-${capability.index}`}>
                <span>{capability.index}</span>
                <div>
                  <h3 className='h4'>{capability.title}</h3>
                  <p>{capability.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className='sec' aria-labelledby='lead-visual-title'>
        <Container className='main'>
          <Heading className='h2' level={2} id='lead-visual-title'>
            Turn interest into action
          </Heading>
          <div className='servicesVisual'>
            <Image
              src='/services/lead_generation/action-triptych.png'
              alt='Illustrative triptych with the word ACTION on red and pink'
              width={585}
              height={431}
            />
          </div>
          <LeadOutcomes />
        </Container>
      </section>
      <LeadOffer />

      <div className='servicesEmbed' aria-label='Paid media creative testing'>
        <PaidMediaHero />
      </div>

      <div className='servicesEmbed' aria-label='Influencer and partnerships'>
        <InfluencerHero />
        <InfluencerDeliver />
      </div>

      <section className='servicesClose'>
        <Container className='main'>
          <div className='servicesClose__card'>
            <Heading className='h2' level={2}>
              {servicesHub.close.heading}
            </Heading>
            <Link href={servicesHub.close.cta.to} className='btn btn--pill'>
              {servicesHub.close.cta.label}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
