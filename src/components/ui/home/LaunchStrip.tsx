import Link from "next/link";
import { Container } from "@/components/common";
import { launchStripCopy } from "@/data/home";

export default function LaunchStrip() {
  return (
    <section className='launchStrip' aria-labelledby='launch-strip-title'>
      <Container className='main'>
        <p className='eyebrow'>{launchStripCopy.eyebrow}</p>
        <h2 id='launch-strip-title' className='h2'>
          {launchStripCopy.heading}
        </h2>
        <p className='lead'>{launchStripCopy.lead}</p>
        <Link href={launchStripCopy.cta.to} className='textLink textLink--brand'>
          {launchStripCopy.cta.label}
        </Link>
      </Container>
    </section>
  );
}
