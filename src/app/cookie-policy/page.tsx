import { Container } from "@/components/common";
import ManageCookies from "@/components/common/ManageCookies";
import { Heading, Text } from "@/components/feature";
import { pageMetadata } from "@/data/site";
import { siteConfig } from "@/config/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Cookie Policy",
    description:
      `How ${siteConfig.agencyName} uses cookies and similar technologies, and how to change your choice.`,
    path: "/cookie-policy"
  });
}

export default function CookiePolicyPage() {
  return (
    <>
      <div className='wash-left'>
        <Container className='main'>
          <header className='legalHero'>
            <Text className='eyebrow'>Cookies</Text>
            <Heading className='h1p' level={1}>
              Cookie <em>Policy</em>
            </Heading>
            <p className='lead'>
              This page explains how {siteConfig.agencyName} uses cookies and
              similar technologies on this website.
            </p>
            <Text className='small'>Last updated: 2027</Text>
          </header>
        </Container>
      </div>

      <Container className='main'>
        <article className='prose legalBody'>
          <h2>What cookies are</h2>
          <p>
            Cookies are small text files stored on your device when you visit a
            website. They help sites work and can give site owners information
            about how the site is used.
          </p>

          <h2>The cookies we use</h2>
          <p>
            This site does not currently load Google Analytics or advertising
            cookies. A consent choice is stored in the browser so the banner
            does not keep asking. Strictly necessary operation of the site does
            not depend on analytics cookies.
          </p>

          <h2>Your choice and how to change it</h2>
          <p>
            When you first visit, a banner lets you accept or reject optional
            cookies. You can change your choice at any time using the button
            below.
          </p>
          <ManageCookies className='btn btn--pill' />
        </article>
      </Container>
    </>
  );
}
