import "server-only";
import type { PixContext } from "@/lib/pix";
import { siteConfig } from "@/config/site";

/**
 * Nuveni Agency assistant context. Identity facts stay as the same TBD
 * placeholders the public footer prints until real legal facts are supplied.
 */
export function pixContext(): PixContext {
  return {
    contactEmail: siteConfig.contactEmail,
    company: {
      name: siteConfig.agencyName,
      legalName: siteConfig.legalEntityName,
      incorporated: 2027,
      registeredIn: "England and Wales",
      crn: siteConfig.companyNumber,
    },
    clutch: null,
    publishable: [],
  };
}

export default pixContext;
