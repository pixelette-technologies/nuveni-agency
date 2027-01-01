"use client";

import { useEffect, useRef } from "react";
import { homeMarqueeRows } from "@/data/home";
import { useSiteMotion } from "@/lib/useSiteMotion";

function MarqueeRow({
  items,
  reverse
}: {
  items: readonly string[];
  reverse?: boolean;
}) {
  const seed = [...items, ...items, ...items, ...items, ...items, ...items];

  return (
    <div className={`home-marquee${reverse ? " home-marquee--back" : " home-marquee--fwd"}`}>
      <div className='home-marquee__shift'>
        <div className='home-marquee__track'>
          {seed.map((label, index) => (
            <span key={`${label}-${index}`}>
              <i />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomeMarquees() {
  const rootRef = useRef<HTMLDivElement>(null);
  const motion = useSiteMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rows = [...root.querySelectorAll<HTMLElement>(".home-marquee")];

    const fillTrack = (track: HTMLElement) => {
      if (!track.dataset.seed) track.dataset.seed = track.innerHTML;
      track.innerHTML = track.dataset.seed;
      while (track.scrollWidth < window.innerWidth * 2 + 320) {
        track.insertAdjacentHTML("beforeend", track.dataset.seed);
      }
      const seedCount = (track.dataset.seed.match(/<span/g) || []).length || 1;
      if ((track.children.length / seedCount) % 2 === 1) {
        track.insertAdjacentHTML("beforeend", track.dataset.seed);
      }
    };

    const layout = () => {
      rows.forEach(row => {
        const track = row.querySelector<HTMLElement>(".home-marquee__track");
        if (track) fillTrack(track);
      });
      onScroll();
    };

    const onScroll = () => {
      const y = motion ? window.scrollY : 0;
      rows.forEach((row, index) => {
        const shift = row.querySelector<HTMLElement>(".home-marquee__shift");
        const track = row.querySelector<HTMLElement>(".home-marquee__track");
        const half = (track?.scrollWidth ?? 0) / 2;
        if (!shift || !half) return;
        const travel = (y * 0.62) % half;
        const offset = index === 0 ? -travel : travel - half;
        shift.style.setProperty("--scroll", `${offset}px`);
      });
    };

    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    document.fonts?.ready.then(layout);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
    };
  }, [motion]);

  return (
    <div className='home-marquees' aria-hidden='true' ref={rootRef}>
      <MarqueeRow items={homeMarqueeRows[0]} />
      <MarqueeRow items={homeMarqueeRows[1]} reverse />
    </div>
  );
}
