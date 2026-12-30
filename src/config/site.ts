/**
 * Single identity source for Nuveni Agency.
 *
 * Brand name is locked. Legal name, domain, email, company number and
 * registered address stay as marked TBD placeholders until those facts
 * are supplied. Do not invent replacements.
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
    aiVisibilityAudit: true,
    launchBlueprint: true,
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

export function isPlaceholderEmail(value: string): boolean {
  return value.includes("[TBD") || !value.includes("@") || value.includes(" ");
}

export function isPlaceholderDomain(value: string): boolean {
  return value.includes("[TBD") || !/^https?:\/\//i.test(value);
}
