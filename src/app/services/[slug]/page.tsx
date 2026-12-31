import { EmailMarketingPage } from "@/components/ui/emailMarketing";
import { InfluencerPartnershipsPage } from "@/components/ui/influencer";
import { PrEarnedMediaPage } from "@/components/ui/prEarnedMedia";
import { LeadGenerationPage } from "@/components/ui/leadGeneration";
import { MeasurementInsightPage } from "@/components/ui/measurementInsight";
import { PaidMediaPage } from "@/components/ui/paidMedia";
import { SeoVisibilityPage } from "@/components/ui/seoVisibility";
import { SocialCommunityPage } from "@/components/ui/socialCommunity";
import { emailMarketingMeta } from "@/data/services/emailMarketing";
import { influencerPartnershipsMeta } from "@/data/services/influencerPartnerships";
import { prEarnedMediaMeta } from "@/data/services/prEarnedMedia";
import { leadGenerationMeta } from "@/data/services/leadGeneration";
import { paidMediaMeta } from "@/data/services/paidMedia";
import { seoVisibilityMeta } from "@/data/services/seoVisibility";
import { socialCommunityMeta } from "@/data/services/socialCommunity";
import { measurementInsightMeta } from "@/data/services/measurementInsight";
import { pageMetadata } from "@/data/site";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const SERVICE_SLUGS = [
  "influencer_marketing",
  "social_media_marketing",
  "seo_and_content_marketing",
  "ads_ppc",
  "lead_generation",
  "pr",
  "email_marketing",
  "marketing_analytics_and_reporting"
] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = `/services/${slug}`;

  if (slug === "influencer_marketing") {
    return await pageMetadata({
      title: influencerPartnershipsMeta.title,
      description: influencerPartnershipsMeta.description,
      path
    });
  }
  if (slug === "social_media_marketing") {
    return await pageMetadata({
      title: socialCommunityMeta.title,
      description: socialCommunityMeta.description,
      path
    });
  }
  if (slug === "email_marketing") {
    return await pageMetadata({
      title: emailMarketingMeta.title,
      description: emailMarketingMeta.description,
      path,
      keywords: emailMarketingMeta.keywords
    });
  }
  if (slug === "seo_and_content_marketing") {
    return await pageMetadata({
      title: seoVisibilityMeta.title,
      description: seoVisibilityMeta.description,
      path
    });
  }
  if (slug === "ads_ppc") {
    return await pageMetadata({
      title: paidMediaMeta.title,
      description: paidMediaMeta.description,
      path
    });
  }
  if (slug === "lead_generation") {
    return await pageMetadata({
      title: leadGenerationMeta.title,
      description: leadGenerationMeta.description,
      path,
      keywords: leadGenerationMeta.keywords
    });
  }
  if (slug === "pr") {
    return await pageMetadata({
      title: prEarnedMediaMeta.title,
      description: prEarnedMediaMeta.description,
      path
    });
  }
  if (slug === "marketing_analytics_and_reporting") {
    return await pageMetadata({
      title: measurementInsightMeta.title,
      description: measurementInsightMeta.description,
      path,
      keywords: measurementInsightMeta.keywords
    });
  }

  return await pageMetadata({
    title: "Services",
    description: "Explore our services",
    path: "/services"
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "influencer_marketing") return <InfluencerPartnershipsPage />;
  if (slug === "social_media_marketing") return <SocialCommunityPage />;
  if (slug === "seo_and_content_marketing") return <SeoVisibilityPage />;
  if (slug === "ads_ppc") return <PaidMediaPage />;
  if (slug === "lead_generation") return <LeadGenerationPage />;
  if (slug === "pr") return <PrEarnedMediaPage />;
  if (slug === "email_marketing") return <EmailMarketingPage />;
  if (slug === "marketing_analytics_and_reporting") {
    return <MeasurementInsightPage />;
  }

  notFound();
}
