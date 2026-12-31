# Handover change log

Date: 31 December 2026  
Source of truth: Developer Handover Specification, revised 30 December 2026  
Local site only. Live Pixelette domain unchanged.

## Current public URLs (before this pass)

`/`, `/services`, `/work`, `/demo`, `/sectors`, `/about`, `/contact`, `/privacy`, `/cookie-policy`, `/accessibility`

Retired URLs 308 to the hub: `/services/:path` (no file extension), `/strategy-positioning`, `/aboutus`, `/contactus`, `/industries`, `/results`, `/blog-list`, `/insights`, `/public-sector`, `/social-value`, `/specialisms/:slug`.

## Restored authorised routes

From `d:\Projects\pixelette-marketing`, debranded for Nuveni Agency:

- `/strategy-positioning` — free Impact Compass diagnostic
- `/services/influencer_marketing`
- `/services/social_media_marketing`
- `/services/pr`
- `/services/email_marketing`
- `/services/seo_and_content_marketing`
- `/services/ads_ppc`
- `/services/lead_generation`
- `/services/marketing_analytics_and_reporting`

Not restored: blog, insights, public-sector, social-value, web3, `/aboutus`, `/contactus`, `/industries`. Those stay on existing 308s.

Unknown `/services/...` slugs without a file extension still 308 to `/services`. Paths with a file extension remain static assets.

## Visuals kept

- Sticky notes: “More activity isn’t the answer”
- 3D collaborative blocks: Five capabilities
- Lead Generation ACTION triptych and outcome columns
- Paid Media split Creative A/B cards
- Influencer burgundy hero, creator photography, and card grid
- Sector tile map and detail carousel
- Footer burgundy `#2C0714` with cream text
- Palette tokens from the spec

## Visuals swapped

- Homepage relevance band: Living Signal / private-demo frame replaced with the rubber-duck pond. Reason: spec required review and replacement only if approved; ducks restored until a replacement is approved.
- Display type stays Manrope. Reason: approved brand typeface for this pass.

## Holds (not published until approval)

- Wellbeing launch proof, February 2027 date, March/April metrics line
- Founding Client Programme
- HANA as a named example
- Gulnaz biography and portrait
- Demo products: AI visibility audit, launch blueprint, SEO Mate, MarketNerve (flags all `false`; waitlists hidden)
- Public legal entity, office, company number, domain, email (`[TBD]` kept in `src/config/site.ts` only)
- Indexing on a public domain
- Live-site retirement or redirection

## Positioning restored

Five familiar capabilities: Brand and Strategy; Creative and Campaigns; Communications and Engagement; Digital Visibility and Growth; Measurement and Insight.

Primary CTA: Discuss Your Project → `/contact`. Private demos remain optional and only appear when a flag is approved.
