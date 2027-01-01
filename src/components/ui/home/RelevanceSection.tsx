import Link from "next/link";
import { relevanceCopy } from "@/data/home";
import DuckPond from "./DuckPond";

export default function RelevanceSection() {
  return (
    <section
      className='home-scene home-scene--flip'
      id='relevance'
      aria-labelledby='relevance-title'
    >
      <div className='home-scene__art'>
        <DuckPond annotation={relevanceCopy.annotation} />
      </div>
      <div className='home-scene__body'>
        <div>
          <p className='eyebrow'>{relevanceCopy.eyebrow}</p>
          <h2 className='home-display' id='relevance-title'>
            Attention is easy to buy <em>Relevance isn’t</em>
          </h2>
          <p className='home-lead'>{relevanceCopy.lead}</p>
          <p>
            <Link href={relevanceCopy.cta.to} className='btn btn--pill'>
              {relevanceCopy.cta.label}
              <span aria-hidden='true'>→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
