import { Container } from "@/components/common";
import DemoForm from "@/components/common/DemoForm";
import { Heading, Text } from "@/components/feature";
import { pageMetadata } from "@/data/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Private Demo",
    description:
      "Book a 20-minute private walkthrough of the Nuveni Agency demo suite, including the AI visibility audit and launch strategy blueprint.",
    path: "/demo"
  });
}

export default function DemoPage() {
  return (
    <>
      <div className='wash-left'>
        <Container className='main'>
          <section className='hubHero'>
            <Text className='eyebrow'>Private demo</Text>
            <Heading className='h1p' level={1}>
              Book a <em>private demo</em>
            </Heading>
            <Text className='lead'>
              See the working frameworks live. Choose the walkthrough, then tell
              us what you are looking to launch or fix.
            </Text>
          </section>
        </Container>
      </div>
      <section className='sec'>
        <Container className='main'>
          <div className='contactUsSection contactUsSection--start'>
            <section>
              <Heading className='h2' level={2}>
                Request a 20-minute walkthrough
              </Heading>
              <Text className='lead'>
                Client strategies stay confidential. The demo is the way to see
                the diagnostics and launch frameworks in use.
              </Text>
            </section>
            <DemoForm />
          </div>
        </Container>
      </section>
    </>
  );
}
