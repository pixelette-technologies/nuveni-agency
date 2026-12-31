import {
  AboutBuilt,
  AboutClose,
  AboutUsHero,
  AboutWhy,
  Principles
} from "@/components/ui/aboutUs";
import AboutBriefBlocks from "@/components/ui/aboutUs/AboutBriefBlocks";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/data/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: "About",
    description: `${siteConfig.agencyName} assembles the team around the brief, not around a fixed org chart. A marketing and communications agency combining strategy, creativity, digital marketing and technology.`,
    path: "/about",
    keywords: [
      `about ${siteConfig.agencyName}`,
      "marketing and communications agency",
      "specialist marketing"
    ]
  });
}

export default function AboutPage() {
  return (
    <>
      <AboutUsHero />
      <AboutWhy />
      <AboutBuilt />
      <Principles />
      <AboutBriefBlocks />
      <AboutClose />
    </>
  );
}
