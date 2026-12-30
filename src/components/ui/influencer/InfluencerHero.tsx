import Image from "next/image";
import { influencerPartnershipsContent } from "@/data/services/influencerPartnerships";

const { hero } = influencerPartnershipsContent;

const InfluencerHero = () => {
  return (
    <section className='ipHero' aria-labelledby='ip-hero-heading'>
      <div className='ipHero__copy'>
        <p className='ipHero__eyebrow'>{hero.eyebrow}</p>

        <h2 id='ip-hero-heading' className='ipHero__heading'>
          <span className='ipHero__headingLead'>{hero.headingLead}</span>{" "}
          <span className='ipHero__headingAccent'>{hero.headingAccent}</span>
        </h2>

        <p className='ipHero__lead'>{hero.lead}</p>
      </div>

      <div className='ipHero__media'>
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes='(max-width: 767px) 100vw, 50vw'
          className='ipHero__image'
        />
      </div>
    </section>
  );
};

export default InfluencerHero;
