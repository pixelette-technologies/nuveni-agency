import BrandLogo from "./BrandLogo";
import ManageCookies from "./ManageCookies";
import FooterContactLink from "./FooterContactLink";
import Link from "next/link";
import { company } from "@/data/company";
import { footerCapabilityGroups } from "@/data/navigation";
import { COOKIE_POLICY_HREF, PRIVACY_HREF } from "@/data/legal";
import { finalConversionCopy } from "@/data/home";
import { hasApprovedDemo, publicLegalFacts, publicSocialLinks, siteConfig } from "@/config/site";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const facts = publicLegalFacts();
  const showPrivateDemo = hasApprovedDemo();

  return (
    <footer className='site-footer footer'>
      <div className='site-footer__inner'>
        <div className='footer-grid'>
          <div className='footerBrand'>
            <span className='footerBrand__logo' role='img' aria-label={company.name}>
              <BrandLogo variant='footer' />
            </span>
            <p>
              A marketing and communications agency combining strategy,
              creativity, digital marketing and technology to help businesses
              grow.
            </p>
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
            <h2>Services</h2>
            <ul>
              {footerCapabilityGroups.map(group => (
                <li key={group.href}>
                  <Link href={group.href}>{group.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href='/about'>About</Link>
              </li>
              <li>
                <Link href='/sectors'>Sectors</Link>
              </li>
              <li>
                <Link href='/work'>Work &amp; Demos</Link>
              </li>
              {showPrivateDemo ? (
                <li>
                  <Link href='/demo'>Private Demo</Link>
                </li>
              ) : null}
              <li>
                <Link href='/contact'>Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className='footer-cta'>
          <div>
            <p className='footer-cta__title'>{finalConversionCopy.heading}</p>
            <p>{finalConversionCopy.lead}</p>
          </div>
          <FooterContactLink />
        </div>

        <div className='footer-legal'>
          <ul>
            <li>
              <Link href={PRIVACY_HREF}>Privacy</Link>
            </li>
            <li>
              <Link href={COOKIE_POLICY_HREF}>Cookies</Link>
            </li>
            <li>
              <Link href='/accessibility'>Accessibility</Link>
            </li>
            <li>
              <ManageCookies
                label='Privacy choices'
                className='footerList__button'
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
      </div>
    </footer>
  );
}
