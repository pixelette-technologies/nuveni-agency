import BrandLogo from "./BrandLogo";
import { Heading, Text } from "../feature";
import Container from "./Container";
import ManageCookies from "./ManageCookies";
import Link from "next/link";
import { company } from "@/data/company";
import { footerCapabilityGroups } from "@/data/navigation";
import { COOKIE_POLICY_HREF, PRIVACY_HREF } from "@/data/legal";
import { publicSocialLinks, siteConfig } from "@/config/site";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className='site-footer footer'>
      <Container className='main'>
        <div className='footerGrid'>
          <div className='footerBrand'>
            <span className='footerBrand__logo' role='img' aria-label={company.name}>
              <BrandLogo variant='footer' />
            </span>
            <Text className='small'>
              A strategy-led marketing and launch agency built for measurable
              impact. Go-To-Market strategy, AI visibility, and accountable
              specialist delivery.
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
              <li>
                <Link href='/demo' className='flink small'>
                  Private Demo
                </Link>
              </li>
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
              © {siteConfig.copyrightYear} {company.legalName}
            </span>{" "}
            <span>Registered in England &amp; Wales</span>{" "}
            <span>Company No. {company.companyNumber}</span>
          </p>
          <p className='legal footerId footerId--end'>
            <span>{company.registeredOffice}</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
