"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/lib/useInView";
import { useSiteMotion } from "@/lib/useSiteMotion";

const LAYERS = [
  { src: "/home/maquette/layers/03-cream-cylinder.png", depth: 0.2, focus: "4", left: "36.02%", top: "59.66%", width: "16.68%", z: 2 },
  { src: "/home/maquette/layers/02-pink-cube.png", depth: 0.28, focus: "0", left: "11.10%", top: "10.01%", width: "33.29%", z: 3 },
  { src: "/home/maquette/layers/01-plum-cylinder.png", depth: 0.34, focus: "3", left: "5.10%", top: "57.50%", width: "21.78%", z: 4 },
  { src: "/home/maquette/layers/04-mustard-cube.png", depth: 0.3, focus: "1", left: "59.41%", top: "0.25%", width: "24.32%", height: "109.13%", z: 4, stretch: true },
  { src: "/home/maquette/layers/05-blue-cylinder.png", depth: 0.36, focus: "3", left: "62.09%", top: "63.60%", width: "21.07%", z: 5 },
  { src: "/home/maquette/layers/06-cream-beam.png", depth: 0.48, focus: "1 4", left: "25.13%", top: "-21.89%", width: "45.86%", z: 6, base: "7deg" },
  { src: "/home/maquette/layers/09-ladder.png", depth: 0.55, focus: "0", left: "11.42%", top: "17.69%", width: "16.87%", z: 7 },
  { src: "/home/maquette/layers/07-centre-sphere.png", depth: 0.62, focus: "4", left: "37.82%", top: "42.52%", width: "13.20%", z: 8 },
  { src: "/home/maquette/layers/11-person-ladder.png", depth: 0.7, focus: "0", left: "10.29%", top: "22.03%", width: "14.57%", z: 9 },
  { src: "/home/maquette/layers/12-person-beam.png", depth: 0.74, focus: "1", left: "20.73%", top: "-23.98%", width: "16.14%", z: 10 },
  { src: "/home/maquette/layers/13-person-pointing.png", depth: 0.78, focus: "0 2", left: "25.00%", top: "40.33%", width: "16.69%", z: 11 },
  { src: "/home/maquette/layers/14-person-tablet.png", depth: 0.8, focus: "2 4", left: "44.68%", top: "34.74%", width: "17.77%", z: 12 },
  { src: "/home/maquette/layers/15-person-sphere.png", depth: 0.84, focus: "2", left: "64.77%", top: "-19.22%", width: "14.25%", z: 13 },
  { src: "/home/maquette/layers/16-person-blue.png", depth: 0.72, focus: "2 3", left: "78.29%", top: "60.13%", width: "15.80%", z: 14 },
  { src: "/home/maquette/layers/08-moving-sphere.png", depth: 0.9, focus: "3", left: "61.20%", top: "-18.04%", width: "9.40%", z: 16 }
] as const;

export default function HomeMaquette({
  cap,
  step,
  payoff
}: {
  cap: string;
  step: string;
  payoff: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const motion = useSiteMotion();
  const fine = useFinePointer();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reset = () => {
      wrap.querySelectorAll<HTMLElement>(".maquette__layer").forEach(layer => {
        layer.style.setProperty("--mx", "0px");
        layer.style.setProperty("--my", "0px");
      });
    };

    const onMove = (event: PointerEvent) => {
      if (!motion || !fine) return;
      const rect = wrap.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      wrap.querySelectorAll<HTMLElement>(".maquette__layer").forEach(layer => {
        const depth = Number(layer.dataset.depth || 0.4);
        layer.style.setProperty("--mx", `${nx * depth * 18}px`);
        layer.style.setProperty("--my", `${ny * depth * 12}px`);
      });
    };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", reset);
    if (!motion || !fine) reset();
    return () => {
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", reset);
    };
  }, [motion, fine]);

  return (
    <div className='maquette-wrap' id='maquette-wrap' data-cap={cap} ref={wrapRef}>
      <svg className='room' viewBox='0 0 1440 520' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
        <rect width='1440' height='520' className='room__fill' />
        <g filter='url(#homeRoomSoft)'>
          <rect className='room__pane' x='560' y='-40' width='240' height='330' />
          <rect className='room__pane' x='840' y='-40' width='240' height='330' />
          <rect className='room__pane' x='1120' y='-40' width='240' height='330' />
          <rect className='room__sill-bar' x='520' y='440' width='940' height='120' />
        </g>
        <defs>
          <filter id='homeRoomSoft' x='-20%' y='-20%' width='140%' height='140%'>
            <feGaussianBlur stdDeviation='22' />
          </filter>
        </defs>
      </svg>
      <div className='maquette-stage'>
        <div className='maquette-frame'>
          <div className='maquette' aria-hidden='true'>
            {LAYERS.map(layer => (
              <div
                key={layer.src}
                className='maquette__layer'
                data-depth={layer.depth}
                data-focus={layer.focus}
                style={{
                  left: layer.left,
                  top: layer.top,
                  width: layer.width,
                  height: "height" in layer ? layer.height : undefined,
                  zIndex: layer.z,
                  ["--base" as string]: "base" in layer ? layer.base : undefined
                }}
              >
                <img
                  src={layer.src}
                  alt=''
                  style={"stretch" in layer && layer.stretch ? { height: "100%", objectFit: "fill" } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className='maquette-meta'>
        <p className='maquette-step'>
          <span>{step.split(" ")[0]}</span> {step.replace(/^\d+\s/, "")}
        </p>
        <p className='maquette-payoff'>{payoff}</p>
      </div>
    </div>
  );
}
