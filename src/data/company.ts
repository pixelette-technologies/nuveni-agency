/**
 * Company facts for share cards, footers and structured copy.
 * Legal identity is sourced from `src/config/site.ts`. Placeholders stay
 * until the real facts are supplied.
 */

import { siteConfig } from "@/config/site";

export const company = {
  name: siteConfig.agencyName,
  legalName: siteConfig.legalEntityName,
  registeredIn: "England and Wales",
  companyNumber: siteConfig.companyNumber,
  registeredOffice: siteConfig.registeredAddress
} as const;

/** One factual footer line for the default OG card. */
export function companyOgFooter(): string {
  return `Marketing and communications agency`;
}
