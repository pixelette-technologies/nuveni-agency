# Session summary — Nuveni Agency handover rebuild

Date: 29 December 2026  
Workspace: `d:\Projects\nuveni-marketing`  
Scope: local rebuild only. No vault notes, git remotes, commits, or Vercel deploy.

This session rebuilt the copied Pixelette Marketing Next.js site as **Nuveni Agency** for the January 2027 handover. The work is a full IA, identity, and copy rebuild, not a rename. Editorial type stays Newsreader headings with italic turns, Outfit body, and Caveat only on the retained sticky-note graphic.

## Locked decisions

- Brand name: **Nuveni Agency**, from `public/nuveni-agency.svg`.
- Legal name, domain, email, company number, and registered address stay as marked TBD placeholders in `src/config/site.ts`. No invented company number, VAT, address, or social accounts.
- Pixelette Instagram, LinkedIn, and Facebook omitted.
- Pixelette GA `G-1HGJEBFGRW` removed until a Nuveni property exists.
- Duck photography replaced with a UI preview frame for the Private Demo / AI Visibility Diagnostic. No new photograph was supplied.
- First client stays anonymised as `CLIENT_1_LABEL`: “UK health & emotional wellbeing startup”.
- MarketNerve walkthrough remains disabled (`siteConfig.demos.marketNerveWalkthrough: false`) and shows as waitlist on `/work`.

## 1. Central identity config

Created `src/config/site.ts` as the single identity source:

- `agencyName: "Nuveni Agency"`
- `legalEntityName: "[TBD: Legal Entity Name]"`
- `domain: "[TBD: https://example.com]"`
- `contactEmail: "[TBD: hello@example.com]"`
- `companyNumber: "[TBD]"`
- `registeredAddress: "[TBD: Leeds / Manchester Office Address]"`
- `localOrigin: "http://localhost:3000"`
- `copyrightYear: 2027`
- demo flags: AI Visibility Audit on, Launch Blueprint on, MarketNerve Walkthrough off

Helpers now read from that config:

- `src/data/site.ts` — `SITE_NAME`, `SITE_URL` (localhost while domain is a placeholder), metadata brand suffix `| Nuveni Agency`, Twitter handle dropped
- `src/data/company.ts` — Pixelette Ltd, `17508478`, Fulham Palace Road, and the Naples office replaced
- `src/lib/officialHost.ts` — `OFFICIAL_HOSTS` is empty, so every host stays noindex until a real domain exists
- `src/data/contactUs/contactPage.ts` — `CONTACT_EMAIL`, placeholder detection, TBD office only, no London/US phones
- `src/middleware.ts` — non-official hosts still send `X-Robots-Tag: noindex, nofollow`; `/robots.txt` disallows crawl

## 2. Design tokens and logo

Brand layer in `src/scss/globels/_tokens.scss` now uses the handover hexes, with existing token names kept as aliases so older `var(--color-brand)` call sites keep working:

- primary `#B80F56`, hover `#960C46`
- anchor `#2C0714`
- canvas `#FBF6F5`, surface `#FFFFFF`
- wash `#F2D7DF`
- text `#1E1014` / `#4A3A3F` / inverse `#FBF6F5`
- border `#E6D8DC`

Older `--color-plum-ink`, `--color-burgundy`, `--color-pink`, and `--color-pink-text` were remapped onto those Nuveni tokens. Common-layer type, container, and radii were kept.

Logo and chrome:

- `src/components/common/BrandLogo.tsx` renders `/nuveni-agency.svg` in the header and `/nuveni-agency-inverse.svg` in the footer (the supplied wordmark is `#414644`, which fails on burgundy)
- `src/components/common/Navbar.tsx` and `src/components/common/Footer.tsx` use `BrandLogo`
- Header CTA is a magenta pill **Book a Private Demo** → `/demo` (`src/data/navigation.ts`, `.btn--pill`)
- Favicon: `public/favicon.svg`
- OG card: `src/app/opengraph-image.tsx` and `src/lib/ogPalette.ts`
- Transactional email palette: `src/lib/emailPalette.ts`; email HTML uses a text “Nuveni Agency” wordmark
- `src/app/layout.tsx` uses `/favicon.svg`, Nuveni JSON-LD (`logo: /nuveni-agency.svg`), and no GA scripts. Placeholder email is omitted from structured data.

Legacy art still on disk but not used by the public chrome: `public/logo (2).svg`, `public/email-logo.png`, `src/assets/common/LogoBlack.tsx`.

## 3. Navigation, footer, routes

Public IA:

| Link | Route |
| --- | --- |
| Services | `/services` |
| Work & Demos | `/work` |
| Sectors | `/sectors` |
| About | `/about` |
| Contact | `/contact` |
| Book a Private Demo | `/demo` |

`src/data/navigation.ts` dropped the What We Do mega-menu, Insights, `/aboutus`, `/contactus`, and `/industries`.

Footer (`src/components/common/Footer.tsx`):

- Brand summary, no Pixelette socials
- Five 2027 capability links into `/services#capability-01` … `#capability-05`
- Company: About, Sectors, Work & Demos, Private Demo, Contact
- Legal bar: `© 2027 [TBD: Legal Entity Name]` · England & Wales · Company No. `[TBD]` · TBD address · Privacy, Cookies, Accessibility, Privacy choices
- Pixelette Group band, company number `17508478`, and Fulham address removed

New / moved pages:

- `src/app/about/page.tsx` is the real About page
- Added `src/app/work/page.tsx`, `src/app/demo/page.tsx`, `src/app/sectors/page.tsx`, `src/app/contact/page.tsx`
- Kept rewritten `src/app/privacy/page.tsx`, `src/app/cookie-policy/page.tsx`, `src/app/accessibility/page.tsx`

Retired URLs permanently redirect in `next.config.ts`, and leftover page files such as `src/app/aboutus/page.tsx` and `src/app/contactus/page.tsx` also call `redirect()`. Examples: `/aboutus` → `/about`, `/contactus` → `/contact`, `/industries` → `/sectors`, `/blog-list` and `/insights` → `/`, `/results` → `/work`, public-sector and specialist service URLs → `/services` or `/sectors`.

`src/app/sitemap.ts` lists only the new public set: `/`, `/services`, `/work`, `/demo`, `/sectors`, `/about`, `/contact`, `/privacy`, `/cookie-policy`, `/accessibility`.

CSP in `next.config.ts` dropped GA domains. Development still allows `'unsafe-eval'` because Next dev needs `eval()`. Production does not.

## 4. Page rebuilds

### Homepage — `src/app/page.tsx`, `src/data/home/homeContent.ts`

- Hero: “A strategy-led marketing and launch agency built for measurable impact”, CTAs **Book a Private Demo** and **Explore Our Launch Work**
- Kept sticky notes (“More activity isn’t the answer”) via `ActivitySection` / `PostitField`
- Added `src/components/ui/home/LaunchStrip.tsx` linking to `/work`, using the anonymised February 2027 client line
- Kept 3D maquette (`CapabilitiesSection` / `MaquetteScene`) with the five 2027 pillar names
- `RelevanceSection` now uses `DemoPreviewFrame` instead of ducks: “Attention is easy to buy. Relevance isn’t.”
- Kept the two-column enquiry form (`ContactSection` / `ContactUsForm`), magenta submit
- `SecondMarketBand` public-sector/industries teaser is not mounted on home
- Duck components (`DuckPond.tsx`) remain in the tree but are unused on the homepage

### Services — `src/app/services/page.tsx`, `src/data/services/servicesHub.ts`

- Two fixed-scope offers: **Go-To-Market & Launch Strategy Sprint**; **2027 Marketing & AI Visibility Audit**
- Five capabilities: GTM & Commercial Launch Strategy; Search, Content & AI Visibility (GEO/AEO); Attribution & Commercial Performance; Differentiated Campaigns; Founder-Led Organic, PR & Earned Trust
- Reused retained visuals from lead generation (`/services/lead_generation/action-triptych.png`, `LeadOffer`), paid media (`PaidMediaHero`), and influencer (`InfluencerHero`)
- Soft-blush close CTA to `/demo`

### Work — `src/app/work/page.tsx`, `src/data/work.ts`

- Anonymised client launch card and February 2027 scope
- Demo suite tabs; MarketNerve shows “Waitlist / by request”
- Founding-client programme CTA to `/demo`

### Demo — `src/app/demo/page.tsx`, `src/components/common/DemoForm.tsx`

- Two-column form: name, work email, company/URL, demo dropdown, optional textarea, consent, **Request Private Demo**
- Posts to the existing `/api/contact` path rather than a second mailer
- Demo options in `src/lib/contactContract.ts`: Live SEO & AI Visibility Audit, Zero-to-Launch Strategy Blueprint, MarketNerve Walkthrough, General Strategy Consultation

### Sectors — `src/app/sectors/page.tsx`, `src/data/industries/sectorsOverview.ts`

- Reused the industries explorer without public-sector/NHS emphasis
- Seven commercial sectors: Technology, Financial services, Healthcare and wellbeing, Retail, Property, Education, Charities and non-profits

### About — `src/app/about/page.tsx`, `src/data/aboutus/aboutContent.ts`

- Kept “team around the brief”
- CEO bio for Gulnaz Akhtar rewritten to 20+ years / curated bench wording
- Pixelette Group company band replaced with specialist-around-the-brief copy

### Contact — `src/app/contact/page.tsx`, `src/data/contactUs/contactPage.ts`, `src/components/common/ContactUsForm.tsx`

- Qualification dropdown: New Product Launch, AI Visibility Audit, Ongoing Strategy Support, General Enquiry
- TBD identity fields; London/US Pixelette offices and phones dropped
- Placeholder inbox tells visitors to use the form until the address is confirmed

## 5. Forms, legal, and identity strip

Contact API `src/app/api/contact/route.ts`:

- Nuveni enquiry email strings; no Pixelette sales/noreply fallbacks
- Localhost fallback when Resend/Supabase/env is unset **or** the Resend key matches `/your_resend_api_key/i`
- Local handler validates origin, payload, and notice version, stores via `saveContactSubmission`, returns `storedLocally: true`
- Local notice version uses `publicNoticeVersion()` so dummy `dasd` env values do not break submit
- Form timing still requires `formStartedAt` at least 2000ms old

`src/data/legal.ts`:

- `DEFAULT_CONSENT_TEXT`: “I agree that Nuveni Agency may use the details above to respond to my enquiry.”
- `publicConsentText()` ignores placeholder env copy (`asdasd`, `tbd`, short strings)
- `publicNoticeVersion()` accepts only numeric versions, otherwise `"1.0"`
- `ContactUsForm.tsx` and `DemoForm.tsx` both use those helpers

Legal pages were rewritten for Nuveni + TBD identity:

- `src/app/privacy/page.tsx` — no invented company facts; states this local site does not load Google Analytics
- `src/app/cookie-policy/page.tsx` — no GA/advertising cookies; consent choice stored in the browser
- `src/data/accessibility.ts` / `src/components/ui/accessibility/AccessibilityPage.tsx`
- `src/components/common/CookieConsent.tsx` and `src/components/common/ManageCookies.tsx` rewritten; no Pixelette GA copy

Other identity work:

- `package.json` and `package-lock.json` name changed from `pixelette_marketing` to `nuveni_marketing`
- `src/content/pix-kb.json` rebuilt around the 2027 Nuveni IA
- `src/agent/config.ts`, `src/agent/context.ts`, `src/agent/pack.ts`, allowlists, and `src/lib/enquiryStore.ts` (`nuveni-agency/assistant`) updated; Ask Pix M remains unmounted in `layout.tsx`
- `src/agent/config.ts` colours use CSS vars so the token lint can pass that file
- Tests: `tests/contact-route-controls.test.ts` now asserts Nuveni consent copy in `legal.ts` and the form helpers. `npm run test:contact` passed 37 tests.

Public HTML scan of the live local site found **pix=0** on `/`, `/services`, `/work`, `/demo`, `/sectors`, `/about`, `/contact`, `/privacy`, `/cookie-policy`, `/accessibility`. Retired URLs `/aboutus`, `/contactus`, `/industries`, and `/blog-list` followed redirects to the new IA with pix=0.

## 6. Local verification

`npm run dev` on `http://localhost:3000`.

Walked desktop and ~390px mobile:

- `/`, `/services`, `/work`, `/demo`, `/sectors`, `/about`, `/contact`, `/privacy`, `/cookie-policy`, `/accessibility`

Confirmed:

- Header/footer Nuveni marks, magenta pill CTA (`rgb(184, 15, 86)`), footer inverse logo on `rgb(44, 7, 20)`
- Ducks gone from home
- No Pixelette strings on public pages
- Contact and demo forms both reached thank-you states; `POST /api/contact` returned 200
- Robots/metadata noindex while hosts are unofficial

## Known leftovers (source still in the tree, not public IA)

The public site is stripped. Retired or unmounted source still contains Pixelette copy, including:

- unused specialist/service data such as `src/data/services/emailMarketing.ts`, `src/data/services/socialCommunity.ts`, `src/data/industries/industries.ts`, `src/data/results/caseStudies.ts`, `src/data/blogs/blogsData.ts`
- unused components such as `src/components/ui/singleBlog/SingleBlogContent.tsx`, `src/components/ui/aboutUs/AboutGroup.tsx`, `src/assets/common/LogoBlack.tsx`
- SCSS comments in `_tokens.scss`, `_footer.scss`, `_navbar.scss`
- `src/content/pix-questions.json` and archive sources

Those URLs redirect and are not in the sitemap. `npm run lint:legacy-tokens` still exits 1 because of hex literals in retired/unmounted files (`pix/signal.css`, `Signal.tsx`, `theme.ts`, `PrCollage`, measurement/email SCSS, accessibility rgb values, and similar). Agent config hexes were converted to CSS vars during this session.

## Out of scope / not done

- Vault notes, git commit/push, new repo, Vercel deploy
- Inventing legal facts, a production domain, a public inbox, or social accounts
- A live Nuveni GA property
- Deleting every retired Pixelette page/data file from disk
- Enabling MarketNerve walkthrough
