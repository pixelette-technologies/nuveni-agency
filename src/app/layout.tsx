import type { Metadata } from "next";
import { headers } from "next/headers";
import { Caveat, Manrope, Outfit } from "next/font/google";
import "../scss/main.scss";
import {
  CookieConsent,
  Footer,
  MotionPauseBootstrap,
  Navbar,
  ScrollReveal
} from "@/components/common";
import { SITE_NAME, SITE_URL } from "@/data/site";
import { company } from "@/data/company";
import { CONTACT_EMAIL, CONTACT_EMAIL_IS_PLACEHOLDER } from "@/data/contactUs";
import { isOfficialMarketingHost } from "@/lib/officialHost";

// The three type roles, self-hosted. This replaces two render-blocking
// @import url(...) lines in _base.scss that pulled four overlapping and
// partly duplicated families (Glory, Poppins, Open Sans, Tangerine).
// Self-hosting also lets the CSP drop fonts.googleapis.com and
// fonts.gstatic.com once nothing else reaches for them.
//
// Outfit stays the body face. Manrope replaces Newsreader on headings and
// IBM Plex Mono on labels, eyebrows and figures. Both Manrope and Outfit
// are variable, so no weight is declared — the full range ships and the
// display role is set to 400 in the stylesheet.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap"
});

// 28 Sep 2026: a fourth role, handwriting. The approved home page reference
// writes its Post-its, its two annotations and "Real growth builds here" by
// hand, and none of the three roles above can. Added on instruction as ONE
// face for all of it, and for those illustrative moments only: never a
// heading, body copy or UI. Variable, so no weight is declared.
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap"
});

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host") ?? "";
  const allowIndex = isOfficialMarketingHost(host);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: "%s"
    },
    description:
      "A marketing and communications agency combining strategy, creativity, digital marketing and technology.",
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: SITE_NAME,
      url: SITE_URL
    },
    twitter: {
      card: "summary_large_image"
    },
    robots: {
      index: allowIndex,
      follow: allowIndex
    }
  };
}

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// After slick so A2 focus overrides win the cascade.
import "../scss/slick-focus-override.scss";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      ...(company.legalName.includes("[TBD") ? {} : { legalName: company.legalName }),
      url: SITE_URL,
      logo: `${SITE_URL}/nuveni-agency.svg`,
      description: `${SITE_NAME} is a marketing and communications agency combining strategy, creativity, digital marketing and technology.`,
      ...(CONTACT_EMAIL_IS_PLACEHOLDER
        ? {}
        : {
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              email: CONTACT_EMAIL
            }
          }),
      ...(company.companyNumber.includes("[TBD")
        ? {}
        : {
            identifier: {
              "@type": "PropertyValue",
              name: "Companies House company number",
              value: company.companyNumber
            }
          })
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` }
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: Next 16 no longer switches smooth scrolling off
    // while it resets the scroll on a page change unless this attribute is
    // present. Without it every link click became an animated scroll from the
    // previous page's position, measured by Next before it had moved.
    <html
      lang='en-GB'
      data-scroll-behavior='smooth'
      className={`${manrope.variable} ${outfit.variable} ${caveat.variable}`}
    >
      <head>
        <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href='#main-content' className='skip-to-content'>
          Skip to main content
        </a>
        <Navbar />
        {/* .page-flow is the scroll reveal's only structural dependency: a
            page is a list of blocks and these are them. See ScrollReveal and
            _reveal.scss. The class carries no styling of its own. */}
        <main id='main-content' className='page-flow'>
          {children}
        </main>
        <Footer />
        <ScrollReveal />
        <CookieConsent />
        <MotionPauseBootstrap />
        {/* Ask Pix M unmounted for the 12 Nov 2026 mock-up. Code remains in
            src/agent/. */}
      </body>
    </html>
  );
}
