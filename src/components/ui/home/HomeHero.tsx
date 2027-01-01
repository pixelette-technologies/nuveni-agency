import Link from "next/link";
import { Button } from "@/components/feature";
import { heroCopy } from "@/data/home";
import LivingSignal from "./LivingSignal";

export default function HomeHero() {
  const { eyebrow, headline, support, primaryCta, secondaryCta } = heroCopy;

  return (
    <section className='home-hero' id='top'>
      <div className='home-hero__grid'>
        <div className='home-hero__copy'>
          <p className='eyebrow'>{eyebrow}</p>
          <h1 className='home-display'>
            {headline.tail ? (
              <>
                {headline.lead} <em>{headline.tail}</em>
              </>
            ) : (
              headline.lead
            )}
          </h1>
          <p className='home-lead'>{support}</p>
          <div className='home-hero__actions'>
            <Button to={primaryCta.to} className='primary btn--pill'>
              {primaryCta.label}
              <span aria-hidden='true'>→</span>
            </Button>
            <Link href={secondaryCta.to} className='home-text-link'>
              {secondaryCta.label}
            </Link>
          </div>
        </div>
        <div className='home-hero__visual'>
          <LivingSignal
            labels={heroCopy.signalLabels}
            annotation={heroCopy.annotation}
          />
        </div>
      </div>
    </section>
  );
}
