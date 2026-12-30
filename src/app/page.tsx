import {
  HomeHero,
  ActivitySection,
  CapabilitiesSection,
  LaunchStrip,
  RelevanceSection
} from "@/components/ui/home";
import { ContactSection } from "@/components/common";
import { finalConversionCopy } from "@/data/home";
import { pageMetadata } from "@/data/site";

export async function generateMetadata() {
  return await pageMetadata({
    title:
      "Nuveni Agency | A strategy-led marketing and launch agency built for measurable impact",
    description:
      "We cut through AI-generated noise with commercial Go-To-Market strategy, AI visibility, and accountable specialist delivery.",
    path: "",
    absoluteTitle: true,
    keywords: [
      "marketing and launch agency",
      "go-to-market strategy",
      "AI visibility",
      "commercial launch"
    ]
  });
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <ActivitySection />
      <LaunchStrip />
      <CapabilitiesSection />
      <RelevanceSection />
      <ContactSection
        eyebrow={finalConversionCopy.eyebrow}
        headingLead={finalConversionCopy.headingLead}
        headingEmphasis={finalConversionCopy.headingEmphasis}
        text={finalConversionCopy.lead}
      />
    </>
  );
}
