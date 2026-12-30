import {
  AboutBuilt,
  AboutCeo,
  AboutClose,
  AboutUsHero,
  AboutWhy,
  Principles
} from "@/components/ui/aboutUs";
import AboutBriefBlocks from "@/components/ui/aboutUs/AboutBriefBlocks";
import { pageMetadata } from "@/data/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: "About",
    description:
      "Nuveni Agency assembles the team around the brief, not around a fixed org chart. Founder-led launch marketing with a curated bench of specialists.",
    path: "/about",
    keywords: ["about Nuveni Agency", "launch marketing agency", "founder-led marketing"]
  });
}

export default function AboutPage() {
  return (
    <>
      <AboutUsHero />
      <AboutWhy />
      <AboutCeo />
      <AboutBuilt />
      <Principles />
      <AboutBriefBlocks />
      <AboutClose />
    </>
  );
}
