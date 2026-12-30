import { Container } from "@/components/common";
import { Heading, Text } from "@/components/feature";
import { company } from "@/data/company";
import { CONTACT_EMAIL, CONTACT_EMAIL_IS_PLACEHOLDER } from "@/data/contactUs";
import { pageMetadata } from "@/data/site";
import { siteConfig } from "@/config/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Privacy Statement",
    description:
      "How Nuveni Agency collects, uses, shares and protects personal information, and the rights you have over it.",
    path: "/privacy"
  });
}

export default function PrivacyPage() {
  return (
    <>
      <div className='wash-left'>
        <Container className='main'>
          <header className='legalHero'>
            <Text className='eyebrow'>Privacy</Text>
            <Heading className='h1p' level={1}>
              Privacy <em>Statement</em>
            </Heading>
            <p className='lead'>
              How {siteConfig.agencyName} uses, protects and manages personal
              information across this website and our work.
            </p>
            <Text className='small'>Effective 2027. Identity details marked TBD remain placeholders.</Text>
          </header>
        </Container>
      </div>

      <Container className='main'>
        <article className='prose legalBody'>
          <h2>About this statement, and about us</h2>
          <p>
            This statement explains what {siteConfig.agencyName} does with
            personal information: what we collect, why we hold it, who else
            handles it, and what you can require of us.
          </p>
          <p>
            {company.legalName} is the controller for the information described
            here. Registered in {company.registeredIn}. Company number{" "}
            {company.companyNumber}. Registered office {company.registeredOffice}.
          </p>
          <p>
            {CONTACT_EMAIL_IS_PLACEHOLDER
              ? `The public contact email is still ${CONTACT_EMAIL}. Use the contact form until that address is confirmed.`
              : `For anything in this statement, write to ${CONTACT_EMAIL}.`}
          </p>

          <h2>Information we collect</h2>
          <p>
            If you complete the enquiry or private demo form we receive your
            name, work email, and the details you choose to give us about the
            company, website, qualification or demo selection, and message. We
            record privacy-notice confirmation, the page you sent it from, and
            campaign tags if you arrived through one.
          </p>
          <p>
            This local site does not load Google Analytics. A consent choice may
            still be stored in the browser so the cookie banner does not keep
            asking.
          </p>

          <h2>How we use it</h2>
          <p>
            We use enquiry details to respond, to keep a record of the request,
            and to protect the form from abuse. We do not sell personal
            information.
          </p>

          <h2>Who else handles it</h2>
          <p>
            If email delivery is configured, a mail provider may process the
            enquiry so it can be delivered. A backup store may keep a copy of
            the submission. Those providers act on our instructions.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Enquiry records are kept only as long as needed to respond and to
            meet ordinary business record-keeping. Placeholder identity details
            will be updated when the legal entity is confirmed.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask for a copy of the information we hold, ask us to correct
            it, or ask us to delete it where the law allows. You can also
            complain to the Information Commissioner’s Office.
          </p>

          <h2>Contact</h2>
          <p>
            {company.legalName}
            <br />
            {company.registeredOffice}
            <br />
            Registered in England and Wales, company number {company.companyNumber}
            <br />
            {CONTACT_EMAIL}
          </p>
        </article>
      </Container>
    </>
  );
}
