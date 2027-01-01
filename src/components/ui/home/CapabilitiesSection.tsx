"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { capabilitiesCopy } from "@/data/home";
import HomeMaquette from "./HomeMaquette";

export default function CapabilitiesSection() {
  const [capIndex, setCapIndex] = useState(0);
  const [finale, setFinale] = useState(false);
  const [progress, setProgress] = useState(0);
  const items = capabilitiesCopy.capabilities;
  const active = items[capIndex];

  useEffect(() => {
    const pin = document.getElementById("capabilities");
    const track = pin?.querySelector<HTMLElement>(".pin__track");
    if (!track) return;

    const onScroll = () => {
      if (window.innerWidth <= 980) return;
      const rect = track.getBoundingClientRect();
      const span = Math.max(1, track.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / span));
      setProgress(p);
      if (p >= 0.92) {
        setCapIndex(items.length - 1);
        setFinale(true);
        return;
      }
      setFinale(false);
      setCapIndex(Math.min(items.length - 1, Math.floor((p / 0.92) * items.length)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length]);

  return (
    <section className='pin' id='capabilities' aria-labelledby='capabilities-title' data-reveal='off'>
      <div className='cap-intro'>
        <div className='cap-intro__copy'>
          <p className='eyebrow'>{capabilitiesCopy.eyebrow}</p>
          <h2 className='home-display' id='capabilities-title'>
            Five capabilities <em>Built around your objective</em>
          </h2>
        </div>
        <p className='home-lead'>{capabilitiesCopy.lead}</p>
      </div>
      <div className='pin__track'>
        <div className='pin__stick'>
          <div className='cap-panel'>
            <div className='cap-list'>
              {items.map((capability, index) => (
                <button
                  key={capability.name}
                  type='button'
                  className={index === capIndex && !finale ? "is-active" : undefined}
                  aria-pressed={index === capIndex && !finale}
                  data-cadence={capability.cadence}
                  onClick={() => {
                    setFinale(false);
                    setCapIndex(index);
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{capability.name}</strong>
                  <em>{capability.cadence}</em>
                  <ul>
                    {capability.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
            <div className='cap-progress' aria-hidden='true'>
              <i style={{ ["--p" as string]: `${progress * 100}%` }} />
            </div>
            <p>
              <Link href={capabilitiesCopy.cta.to} className='home-text-link'>
                {capabilitiesCopy.cta.label}
                <span aria-hidden='true'>→</span>
              </Link>
            </p>
          </div>
          <HomeMaquette
            cap={finale ? "all" : String(capIndex)}
            step={`${String(capIndex + 1).padStart(2, "0")} ${active.name}`}
            payoff={active.cadence}
          />
        </div>
      </div>
    </section>
  );
}
