import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "",
    "/services",
    "/services/influencer_marketing",
    "/services/social_media_marketing",
    "/services/pr",
    "/services/email_marketing",
    "/services/seo_and_content_marketing",
    "/services/ads_ppc",
    "/services/lead_generation",
    "/services/marketing_analytics_and_reporting",
    "/strategy-positioning",
    "/work",
    "/demo",
    "/sectors",
    "/about",
    "/contact",
    "/privacy",
    "/cookie-policy",
    "/accessibility"
  ];

  return paths.map(path => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7
  }));
}
