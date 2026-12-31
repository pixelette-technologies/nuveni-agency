import { Container } from "@/components/common";
import { Heading, Text } from "@/components/feature";
import { siteConfig } from "@/config/site";

export default function AboutBriefBlocks() {
  return (
    <Container className='main'>
      <section className='sec' aria-labelledby='how-delivered-title'>
        <Heading className='h2' level={2} id='how-delivered-title'>
          How the work is delivered
        </Heading>
        <Text className='body'>
          {siteConfig.agencyName} scales specialist delivery to the brief.
          Scope and responsibilities are agreed before work starts, and the
          agency remains accountable for the client relationship and delivery
          standards.
        </Text>
      </section>
    </Container>
  );
}
