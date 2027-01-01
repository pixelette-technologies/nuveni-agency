import {
  HomeHero,
  HomeMarquees,
  ActivitySection,
  CapabilitiesSection,
  CompassCallout,
  RelevanceSection
} from "@/components/ui/home";
import { ContactSection } from "@/components/common";
import { finalConversionCopy } from "@/data/home";
import { pageMetadata, SITE_NAME } from "@/data/site";

export async function generateMetadata() {
  return await pageMetadata({
    title: `${SITE_NAME} | Marketing that helps your business grow.`,
    description:
      "We combine strategy, creativity, digital marketing and technology to help businesses reach the right audiences, attract customers and achieve measurable results.",
    path: "",
    absoluteTitle: true,
    keywords: [
      "marketing and communications agency",
      "marketing strategy",
      "digital marketing",
      "brand strategy"
    ]
  });
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeMarquees />
      <ActivitySection />
      <CapabilitiesSection />
      <CompassCallout />
      <RelevanceSection />
      <ContactSection
        id='contact'
        tone='home'
        eyebrow={finalConversionCopy.eyebrow}
        headingLead={finalConversionCopy.headingLead}
        headingEmphasis={finalConversionCopy.headingEmphasis}
        text={finalConversionCopy.lead}
        closing={finalConversionCopy.closing}
      />
    </>
  );
}
