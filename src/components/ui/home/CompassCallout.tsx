"use client";

import Link from "next/link";
import { useState } from "react";
import { compassCards, compassCopy } from "@/data/home";

export default function CompassCallout() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className='compass' id='compass' aria-labelledby='compass-callout-title'>
      <div className='home-wrap'>
        <p className='eyebrow'>{compassCopy.eyebrow}</p>
        <h2 className='home-display' id='compass-callout-title'>
          {compassCopy.heading}
        </h2>
        <p className='home-lead'>{compassCopy.lead}</p>
        <div className='compass-grid'>
          {compassCards.map(card => {
            const isOpen = open === card.index;
            return (
              <button
                key={card.index}
                className={`compass-card${isOpen ? " is-open" : ""}`}
                type='button'
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : card.index)}
              >
                <span>{card.index}</span>
                <strong>{card.name}</strong>
                <b>{card.imperative}</b>
                <p>{card.description}</p>
              </button>
            );
          })}
        </div>
        <p className='compass-cta'>
          <Link href={compassCopy.cta.to} className='btn btn--pill'>
            {compassCopy.cta.label}
          </Link>
        </p>
      </div>
    </section>
  );
}
