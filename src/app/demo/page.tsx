import Link from "next/link";
import { Container } from "@/components/common";
import DemoForm from "@/components/common/DemoForm";
import { Heading, Text } from "@/components/feature";
import { hasApprovedDemo, siteConfig } from "@/config/site";
import { pageMetadata } from "@/data/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Private Demo",
    description: `Request a private demonstration from ${siteConfig.agencyName} when an approved example is available, or discuss the project directly.`,
    path: "/demo"
  });
}

export default function DemoPage() {
  const approved = hasApprovedDemo();

  return (
    <>
      <div className='wash-left'>
        <Container className='main'>
          <section className='hubHero'>
            <Text className='eyebrow'>Private demo</Text>
            <Heading className='h1p' level={1}>
              {approved ? (
                <>
                  Book a <em>private demo</em>
                </>
              ) : (
                <>
                  Discuss your <em>project</em>
                </>
              )}
            </Heading>
            <Text className='lead'>
              {approved
                ? "See an approved working example. Choose the walkthrough, then tell us what you are looking to achieve."
                : "Private demonstrations stay off this page until an example is approved. Start with a project conversation instead."}
            </Text>
          </section>
        </Container>
      </div>
      <section className='sec'>
        <Container className='main'>
          {approved ? (
            <div className='contactUsSection contactUsSection--start'>
              <section>
                <Heading className='h2' level={2}>
                  Request a 20-minute walkthrough
                </Heading>
                <Text className='lead'>
                  Client strategies stay confidential. A private demo is optional
                  and is not required before an enquiry.
                </Text>
                <p>
                  Prefer a project conversation?{" "}
                  <Link href='/contact' className='link'>
                    Discuss Your Project
                  </Link>
                </p>
              </section>
              <DemoForm />
            </div>
          ) : (
            <div className='servicesClose__card'>
              <Heading className='h2' level={2}>
                Let’s talk about your next opportunity
              </Heading>
              <p>
                Tell us the objective, the audience and what is getting in the
                way. We will come back with the most relevant next step.
              </p>
              <Link href='/contact' className='btn btn--pill'>
                Discuss Your Project
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
