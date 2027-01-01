"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { MotionPauseControl } from "@/components/common";
import { activityCopy } from "@/data/home";
import { useSiteMotion } from "@/lib/useSiteMotion";

export default function ActivitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLOListElement>(null);
  const motion = useSiteMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const list = linesRef.current;
    if (!section || !track || !list) return;

    const lines = [...list.querySelectorAll<HTMLElement>("li:not(.decide__answer)")];

    const setDecide = (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      lines.forEach((line, index) => {
        const start = 0.06 + (index / lines.length) * 0.62;
        const local = Math.min(1, Math.max(0, (p - start) / 0.1));
        line.style.setProperty("--line-o", String(1 - local * 0.38));
        line.style.setProperty("--line-y", `${local * -6}px`);
        line.classList.toggle("is-gone", local > 0.55);
      });
      const kept = Math.min(1, Math.max(0, (p - 0.7) / 0.22));
      list.style.setProperty("--kept-o", String(kept));
    };

    const onScroll = () => {
      section.classList.toggle("is-still", !motion);
      if (!motion) {
        setDecide(1);
        return;
      }
      const stick = section.querySelector<HTMLElement>(".decide__stick");
      const rect = track.getBoundingClientRect();
      const span = Math.max(1, track.offsetHeight - (stick?.offsetHeight ?? 0));
      setDecide(-rect.top / span);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [motion]);

  return (
    <section
      className='decide'
      id='activity'
      aria-labelledby='activity-title'
      ref={sectionRef}
      data-reveal='off'
    >
      <div className='decide__track' ref={trackRef}>
        <div className='decide__stick'>
          <div className='decide__body'>
            <div>
              <p className='eyebrow'>{activityCopy.eyebrow}</p>
              <h2 className='home-display' id='activity-title'>
                More activity isn’t the answer <em>Better decisions are</em>
              </h2>
              <p className='home-lead'>{activityCopy.lead}</p>
              <p>
                <Link href={activityCopy.cta.to} className='home-text-link'>
                  {activityCopy.cta.label}
                  <span aria-hidden='true'>→</span>
                </Link>
              </p>
            </div>
            {/* <MotionPauseControl /> */}
          </div>
          <div className='decide__art'>
            <div className='decide__stack'>
              <ol className='decide__lines' ref={linesRef}>
                {activityCopy.notes.map(note => (
                  <li key={note}>{note}</li>
                ))}
                <li className='decide__answer'>
                  <span>{activityCopy.answer}</span>
                  <span className='decide__sub'>{activityCopy.answerSub}</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
