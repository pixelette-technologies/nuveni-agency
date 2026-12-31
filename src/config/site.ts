/**
 * Single identity source for the agency.
 *
 * Brand name is locked. Legal name, domain, email, company number and
 * registered address stay in this file as TBD placeholders until those
 * facts are supplied. Do not invent replacements, and do not print the
 * placeholder strings on public pages.
 */

export const siteConfig = {
  agencyName: "Nuveni Agency",
  legalEntityName: "[TBD: Legal Entity Name]",
  domain: "[TBD: https://example.com]",
  contactEmail: "[TBD: hello@example.com]",
  companyNumber: "[TBD]",
  registeredAddress: "[TBD: Leeds / Manchester Office Address]",
  /** Local metadata origin until a real domain is supplied. */
  localOrigin: "http://localhost:3000",
  copyrightYear: 2027,
  demos: {
    aiVisibilityAudit: false,
    launchBlueprint: false,
    seoMateWalkthrough: false,
    marketNerveWalkthrough: false
  },
  social: {
    linkedin: "",
    instagram: ""
  }
} as const;

export function publicSocialLinks(): ReadonlyArray<{
  id: "linkedin" | "instagram";
  label: string;
  href: string;
}> {
  const entries = [
    { id: "linkedin" as const, label: "LinkedIn", href: siteConfig.social.linkedin },
    { id: "instagram" as const, label: "Instagram", href: siteConfig.social.instagram }
  ];
  return entries.filter(entry => /^https:\/\//i.test(entry.href));
}

export const CLIENT_1_LABEL =
  "UK health & emotional wellbeing startup";

export function isPlaceholderValue(value: string): boolean {
  return !value.trim() || value.includes("[TBD") || value.includes("[TBC");
}

export function isPlaceholderEmail(value: string): boolean {
  return isPlaceholderValue(value) || !value.includes("@") || value.includes(" ");
}

export function isPlaceholderDomain(value: string): boolean {
  return isPlaceholderValue(value) || !/^https?:\/\//i.test(value);
}

export function hasApprovedDemo(): boolean {
  return Object.values(siteConfig.demos).some(Boolean);
}

export function publicLegalFacts() {
  return {
    legalEntityName: isPlaceholderValue(siteConfig.legalEntityName)
      ? null
      : siteConfig.legalEntityName,
    companyNumber: isPlaceholderValue(siteConfig.companyNumber)
      ? null
      : siteConfig.companyNumber,
    registeredAddress: isPlaceholderValue(siteConfig.registeredAddress)
      ? null
      : siteConfig.registeredAddress,
    contactEmail: isPlaceholderEmail(siteConfig.contactEmail)
      ? null
      : siteConfig.contactEmail,
    domain: isPlaceholderDomain(siteConfig.domain) ? null : siteConfig.domain
  };
}
