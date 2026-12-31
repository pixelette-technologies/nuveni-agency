import type { Metadata } from "next";
import { headers } from "next/headers";
import { company, companyOgFooter } from "@/data/company";
import { heroCopy } from "@/data/home";
import { isPlaceholderDomain, siteConfig } from "@/config/site";
import {
  isOfficialMarketingHost,
  OFFICIAL_HOSTS
} from "@/lib/officialHost";

// One origin for canonicals, Open Graph, the sitemap and structured data.
// Until a real domain is supplied, local metadata uses localhost.

export const SITE_URL = isPlaceholderDomain(siteConfig.domain)
  ? siteConfig.localOrigin
  : siteConfig.domain.replace(/\/$/, "");
export const SITE_NAME = company.name;
export const TWITTER_HANDLE = "";

export { isOfficialMarketingHost, OFFICIAL_HOSTS };

/** Generated default share card — nested routes do not inherit the file. */
export const DEFAULT_OG_IMAGE = "/opengraph-image";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;
export const OG_IMAGE_ALT = `${SITE_NAME} — ${heroCopy.ogHeadline.join(" ")}`;
export const DEFAULT_OG_ALT = OG_IMAGE_ALT;

/** Footer fact line for the default OG card. */
export function companyFactLine(): string {
  return companyOgFooter();
}

type PageMetaInput = {
  /**
   * Page title without the brand suffix, e.g. "About". The helper appends
   * the agency name unless `title` already contains it.
   */
  title: string;
  description: string;
  /** Absolute path, e.g. "/about". Use "" for the home page. */
  path: string;
  keywords?: string | string[];
  type?: "website" | "article";
  /** Default true. Pass false for pages that must stay out of the index. */
  index?: boolean;
  /** When true, use `title` as-is (home page already leads with the brand). */
  absoluteTitle?: boolean;
  ogImage?: string;
};

function withBrand(title: string, absoluteTitle?: boolean): string {
  if (absoluteTitle) return title;
  if (title.toLowerCase().includes(SITE_NAME.toLowerCase())) return title;
  return `${title} | ${SITE_NAME}`;
}

function ogTitle(title: string, absoluteTitle?: boolean): string {
  if (absoluteTitle) return title;
  if (title.toLowerCase().includes(SITE_NAME.toLowerCase())) return title;
  return `${title} · ${SITE_NAME}`;
}

function ogImages(ogImage: string): NonNullable<Metadata["openGraph"]>["images"] {
  if (ogImage === DEFAULT_OG_IMAGE) {
    return [
      {
        url: ogImage,
        width: OG_IMAGE_SIZE.width,
        height: OG_IMAGE_SIZE.height,
        alt: OG_IMAGE_ALT
      }
    ];
  }
  return [{ url: ogImage }];
}

export async function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  index = true,
  absoluteTitle,
  ogImage = DEFAULT_OG_IMAGE
}: PageMetaInput): Promise<Metadata> {
  const fullTitle = withBrand(title, absoluteTitle);
  const shareTitle = ogTitle(title, absoluteTitle);
  const url =
    path === "" || path === "/"
      ? SITE_URL
      : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const images = ogImages(ogImage);
  const host = (await headers()).get("host") ?? "";
  const allowIndex = isOfficialMarketingHost(host) && index;

  return {
    title: fullTitle,
    description,
    ...(keywords !== undefined ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_GB",
      type,
      images
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [ogImage]
    },
    robots: {
      index: allowIndex,
      follow: allowIndex
    }
  };
}
