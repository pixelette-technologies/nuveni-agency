import Link from "next/link";
import { Container } from "@/components/common";
import { Heading, Text } from "@/components/feature";
import { compassCopy } from "@/data/home";

export default function CompassCallout() {
  return (
    <section className='sec' aria-labelledby='compass-callout-title'>
      <Container className='main'>
        <div className='servicesClose__card'>
          <Text className='eyebrow'>{compassCopy.eyebrow}</Text>
          <Heading className='h2' level={2} id='compass-callout-title'>
            {compassCopy.heading}
          </Heading>
          <p>{compassCopy.lead}</p>
          <Link href={compassCopy.cta.to} className='btn btn--pill'>
            {compassCopy.cta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
