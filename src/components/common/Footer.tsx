import BrandLogo from "./BrandLogo";
import { Heading, Text } from "../feature";
import Container from "./Container";
import ManageCookies from "./ManageCookies";
import Link from "next/link";
import { company } from "@/data/company";
import { footerCapabilityGroups } from "@/data/navigation";
import { COOKIE_POLICY_HREF, PRIVACY_HREF } from "@/data/legal";
import { hasApprovedDemo, publicLegalFacts, publicSocialLinks, siteConfig } from "@/config/site";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const facts = publicLegalFacts();
  const showPrivateDemo = hasApprovedDemo();

  return (
    <footer className='site-footer footer'>
      <Container className='main'>
        <div className='footerGrid'>
          <div className='footerBrand'>
            <span className='footerBrand__logo' role='img' aria-label={company.name}>
              <BrandLogo variant='footer' />
            </span>
            <Text className='small'>
              A marketing and communications agency combining strategy,
              creativity, digital marketing and technology to help businesses
              grow.
            </Text>
            {publicSocialLinks().length > 0 ? (
              <div className='footerSocial'>
                {publicSocialLinks().map(link => (
                  <a
                    key={link.id}
                    href={link.href}
                    target='_blank'
                    rel='noreferrer'
                    aria-label={link.label}
                  >
                    {link.id === "linkedin" ? <FaLinkedinIn /> : <FaInstagram />}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <Heading className='eyebrow' level={2}>
              Services
            </Heading>
            <ul className='footerList'>
              {footerCapabilityGroups.map(group => (
                <li key={group.href}>
                  <Link href={group.href} className='flink small'>
                    {group.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Heading className='eyebrow' level={2}>
              Company
            </Heading>
            <ul className='footerList'>
              <li>
                <Link href='/about' className='flink small'>
                  About
                </Link>
              </li>
              <li>
                <Link href='/sectors' className='flink small'>
                  Sectors
                </Link>
              </li>
              <li>
                <Link href='/work' className='flink small'>
                  Work &amp; Demos
                </Link>
              </li>
              {showPrivateDemo ? (
                <li>
                  <Link href='/demo' className='flink small'>
                    Private Demo
                  </Link>
                </li>
              ) : null}
              <li>
                <Link href='/contact' className='flink small'>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className='footerLegal'>
          <ul className='footerList footerLegal__links'>
            <li>
              <Link href={PRIVACY_HREF} className='flink small'>
                Privacy
              </Link>
            </li>
            <li>
              <Link href={COOKIE_POLICY_HREF} className='flink small'>
                Cookies
              </Link>
            </li>
            <li>
              <Link href='/accessibility' className='flink small'>
                Accessibility
              </Link>
            </li>
            <li>
              <ManageCookies
                label='Privacy choices'
                className='flink small footerList__button'
              />
            </li>
          </ul>
          <p className='legal footerId'>
            <span>
              © {siteConfig.copyrightYear}
              {facts.legalEntityName ? ` ${facts.legalEntityName}` : ` ${siteConfig.agencyName}`}
            </span>
            {facts.legalEntityName ? <span>Registered in England &amp; Wales</span> : null}
            {facts.companyNumber ? <span>Company No. {facts.companyNumber}</span> : null}
          </p>
          {facts.registeredAddress ? (
            <p className='legal footerId footerId--end'>
              <span>{facts.registeredAddress}</span>
            </p>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
