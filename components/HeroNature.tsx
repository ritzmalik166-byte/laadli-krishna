"use client";

import { useEffect, useRef } from "react";
import { animateRiver } from "@/lib/riverside";

const leaves = Array.from({ length: 9 }, (_, k) => k);
const birds = [0, 1, 2];

export default function HeroNature() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const image = canvas?.previousElementSibling;
    if (!canvas || !(image instanceof HTMLImageElement)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const refresh = () => {
      stop?.();
      stop = undefined;
      if (!reduced.matches && image.complete && image.naturalWidth) {
        stop = animateRiver(canvas, image);
      }
    };
    const lost = (event: Event) => {
      event.preventDefault();
      stop?.();
      stop = undefined;
    };
    image.addEventListener("load", refresh);
    reduced.addEventListener("change", refresh);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", refresh);
    refresh();
    return () => {
      stop?.();
      image.removeEventListener("load", refresh);
      reduced.removeEventListener("change", refresh);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", refresh);
    };
  }, []);

  return (
    <>
      <canvas
        ref={ref}
        className="river-motion"
        width={1440}
        height={920}
        aria-hidden
      />
      <div className="hn" aria-hidden>
        {birds.map((b) => (
          <span
            key={b}
            className="hn-bird"
            style={{ "--b": b } as React.CSSProperties}
          >
            <svg viewBox="0 0 40 14" width="22" height="8">
              <path
                d="M1 12 Q10 1 20 10 Q30 1 39 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        ))}
        {leaves.map((l) => (
          <span
            key={l}
            className="hn-leaf"
            style={{ "--l": l } as React.CSSProperties}
          >
            <svg viewBox="0 0 20 30" width="14" height="21">
              <path
                d="M10 1 C19 9 18 21 10 29 C2 21 1 9 10 1 Z"
                fill="currentColor"
              />
              <path d="M10 4 L10 27" stroke="rgba(0,0,0,.25)" strokeWidth="1" />
            </svg>
          </span>
        ))}
      </div>
    </>
  );
}
