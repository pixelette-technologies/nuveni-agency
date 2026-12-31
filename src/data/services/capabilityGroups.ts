import { growthSystemData } from "@/data/home";
import { DIAGNOSTIC_HREF } from "@/data/strategy";

const SERVICE_TITLES: Record<string, string> = {
  influencer_marketing: "Influencer & Partnerships",
  social_media_marketing: "Social & Community",
  pr: "PR & Earned Media",
  email_marketing: "Email Marketing",
  seo_and_content_marketing: "SEO, Content & AI Visibility",
  ads_ppc: "Paid Media & PPC",
  lead_generation: "Lead Generation",
  marketing_analytics_and_reporting: "Marketing Analytics & Measurement"
};

const ROUTES_BY_CAPABILITY: Record<string, string[]> = {
  "01": [],
  "02": ["influencer_marketing"],
  "03": ["social_media_marketing", "pr", "email_marketing"],
  "04": ["seo_and_content_marketing", "ads_ppc", "lead_generation"],
  "05": ["marketing_analytics_and_reporting"]
};

const FEATURED_LINK: Record<string, { label: string; route: string }> = {
  "01": { label: "The Diagnostic →", route: DIAGNOSTIC_HREF }
};

export interface CapabilityGroup {
  index: string;
  title: string;
  body: string;
  scope: string[];
  services: { title: string; route: string }[];
  featured?: { label: string; route: string };
}

export const capabilityGroups: CapabilityGroup[] = growthSystemData.items.map(
  item => ({
    index: item.index ?? "",
    title: item.title,
    body: item.body,
    scope: (item.capabilities ?? []).map(
      entry => entry.charAt(0).toUpperCase() + entry.slice(1)
    ),
    featured: FEATURED_LINK[item.index ?? ""],
    services: (ROUTES_BY_CAPABILITY[item.index ?? ""] ?? [])
      .map(route => {
        const title = SERVICE_TITLES[route];
        return title ? { title, route } : null;
      })
      .filter((service): service is { title: string; route: string } =>
        service !== null
      )
  })
);
