import { siteConfig } from "@/config/site";

// The legal pages' routes. One constant each, because the privacy statement is
// linked from the enquiry form's consent line and from the footer, and those
// two must never point at different places — the form's link is what the
// visitor is agreeing to.

export const PRIVACY_HREF = "/privacy";
export const COOKIE_POLICY_HREF = "/cookie-policy";

export const DEFAULT_CONSENT_TEXT = `I agree that ${siteConfig.agencyName} may use the details above to respond to my enquiry.`;

const PLACEHOLDER_VALUE = /^(asdasd?|dasd|placeholder|todo|tbd|changeme|xxx+)$/i;

export function publicConsentText(fallback = DEFAULT_CONSENT_TEXT): string {
  const value = process.env.NEXT_PUBLIC_CONTACT_CONSENT_TEXT?.trim() ?? "";
  if (!value || PLACEHOLDER_VALUE.test(value) || value.length < 24) {
    return fallback;
  }
  return value;
}

export function publicNoticeVersion(): string {
  const value = process.env.NEXT_PUBLIC_CONTACT_PRIVACY_NOTICE_VERSION?.trim() ?? "";
  if (!value || !/^\d+(\.\d+)*$/.test(value)) {
    return "1.0";
  }
  return value;
}

export const SENSITIVE_DATA_WARNING =
  "Please do not include sensitive personal, health or financial details in this form.";
