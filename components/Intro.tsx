"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/*
  The loader: a japa mala of 108 golden beads that light up as the site
  really loads, Shri Krishna's moonlit portrait inside it playing the
  flute with notes drifting up, bansuri music on the first tap, and chants changing underneath.
  At 108 the mala flares, the title card appears, and the camera dives
  into the portrait, which opens onto the hero.
*/
const BEADS = 108;
const chants = ["श्री कृष्ण शरणं मम", "राधे राधे", "हरे कृष्ण हरे राम", "जय श्री राधे कृष्ण"];
const MIN_TIME = 4200; // long enough to be savoured, never shorter than the real load

export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const done = () => {
      document.documentElement.classList.remove("is-intro");
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };
    if (location.search.includes("nointro") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    document.documentElement.classList.add("is-intro");
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const beads = [...el.querySelectorAll<SVGCircleElement>(".bead")];
    const count = el.querySelector(".ld-count")!;
    const chant = el.querySelector(".ld-chant")!;

    // what "loaded" means: fonts plus every eager image on the page
    const imgs = [...document.images].filter((i) => i.loading !== "lazy");
    let fontsReady = false;
    document.fonts?.ready.then(() => (fontsReady = true));
    const real = () => {
      const n = imgs.filter((i) => i.complete).length + (fontsReady ? 1 : 0) + (document.readyState === "complete" ? 1 : 0);
      return n / (imgs.length + 2);
    };

    const onSound = (e: Event) => el.classList.toggle("is-sound", (e as CustomEvent).detail);
    window.addEventListener("bansuri:state", onSound);

    // entrance
    const intro = gsap.timeline();
    intro.from(q(".ld-ring"), { scale: 0.6, opacity: 0, rotate: -90, duration: 1.6, ease: "expo.out" }, 0)
      .fromTo(q(".ld-portrait"), { clipPath: "circle(0% at 50% 50%)", scale: 1.25 }, { clipPath: "circle(50% at 50% 50%)", scale: 1, duration: 2.4, ease: "expo.inOut" }, 0.2)
      .from(q(".ld-portrait img"), { scale: 1.5, filter: "brightness(.2)", duration: 3.4, ease: "power2.out" }, 0.2)
      .from(q(".ld-feather"), { x: 120, y: -80, opacity: 0, rotate: 60, duration: 2.2, ease: "expo.out" }, 1)
      .from(q(".ld-sound"), { opacity: 0, y: -10, duration: 1, ease: "power2.out" }, 1.2)
      .from(q(".ld-caption, .ld-count-wrap, .ld-chant"), { opacity: 0, y: 16, filter: "blur(6px)", stagger: 0.15, duration: 1, ease: "power2.out" }, 0.6);

    // chants cycle while loading
    let ci = 0;
    const chantTimer = setInterval(() => {
      ci = (ci + 1) % chants.length;
      gsap.timeline()
        .to(chant, { opacity: 0, y: -10, filter: "blur(6px)", duration: 0.45, ease: "power2.in" })
        .add(() => { chant.textContent = chants[ci]; })
        .fromTo(chant, { opacity: 0, y: 10, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power2.out" });
    }, 1300);

    // progress: the slower of real loading and the minimum running time
    const t0 = performance.now();
    let shown = 0, raf = 0, finished = false;
    const tick = () => {
      const target = Math.min(real(), (performance.now() - t0) / MIN_TIME);
      shown += (target - shown) * 0.08;
      if (target >= 1 && shown > 0.995) shown = 1;
      const lit = Math.round(shown * BEADS);
      beads.forEach((b, i) => b.classList.toggle("on", i < lit));
      count.textContent = String(lit);
      if (shown >= 1 && !finished) { finished = true; finale(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // the finale: the mala flares, the title appears, we dive into the feather's eye
    const iris = { r: 0 };
    const setIris = () => el.style.setProperty("--iris", `${iris.r}vmax`);
    let outro: gsap.core.Timeline | null = null;
    const finale = () => {
      clearInterval(chantTimer);
      outro = gsap.timeline({ onComplete: done })
        .to(q(".ld-ring"), { rotate: 360, duration: 1.6, ease: "expo.inOut" }, 0)
        .to(q(".ld-flare"), { opacity: 1, scale: 1.25, duration: 0.5, ease: "power2.out" }, 0.2)
        .to(q(".ld-flare"), { opacity: 0, scale: 1.6, duration: 0.9, ease: "power2.in" }, 0.7)
        .to(q(".ld-caption, .ld-count-wrap, .ld-chant, .ld-notes, .ld-feather, .ld-sound"), { opacity: 0, y: 12, filter: "blur(6px)", duration: 0.6, stagger: 0.05 }, 0.3)
        .fromTo(q(".ld-title"), { opacity: 0, scale: 1.15, filter: "blur(12px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out" }, 0.7)
        .fromTo(q(".ld-title-sub"), { opacity: 0, letterSpacing: "0.9em" }, { opacity: 1, letterSpacing: "0.42em", duration: 1.1, ease: "power2.out" }, 0.9)
        .to(q(".ld-title, .ld-title-sub, .ld-ring"), { opacity: 0, filter: "blur(10px)", duration: 0.6, ease: "power2.in" }, 2.4)
        // dive: we fly into Krishna's moonlit portrait, and it opens onto the full scene
        .to(q(".ld-portrait"), { scale: 5, duration: 1.8, ease: "expo.in" }, 2.45)
        .to(iris, { r: 160, duration: 1.3, ease: "expo.in", onUpdate: setIris }, 2.95)
        .to(q(".ld-portrait"), { opacity: 0, duration: 0.35 }, 3.95);
    };

    // double-click skips straight to the site
    const skip = () => { cancelAnimationFrame(raf); clearInterval(chantTimer); intro.kill(); outro?.kill(); done(); };
    el.addEventListener("dblclick", skip);
    return () => { cancelAnimationFrame(raf); clearInterval(chantTimer); intro.kill(); outro?.kill(); el.removeEventListener("dblclick", skip); window.removeEventListener("bansuri:state", onSound); };
  }, []);

  if (gone) return null;
  return (
    <div className="loader" ref={root} role="status" aria-label="Loading Laadli Group">
      <span className="ld-stars" aria-hidden />
      <div className="ld-stage" aria-hidden>
        <svg className="ld-ring" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="168" className="ld-thread" />
          {Array.from({ length: BEADS }).map((_, i) => {
            const a = (i / BEADS) * Math.PI * 2 - Math.PI / 2;
            const big = i % 27 === 0; // larger marker beads, like a mala's sumeru
            return <circle key={i} className={`bead${big ? " bead--big" : ""}`} cx={(200 + 168 * Math.cos(a)).toFixed(2)} cy={(200 + 168 * Math.sin(a)).toFixed(2)} r={big ? 5.2 : 3.4} />;
          })}
        </svg>
        <span className="ld-flare" />
        <div className="ld-portrait">
          <img src="/img/Laadli-Krishna-Website-Images-Home-Page-828-1200px.jpg" alt="" />
          <span className="ld-moonglow" />
          <span className="ld-notes">{["♪", "♫", "♩", "♪", "♫"].map((n, k) => <i key={k} style={{ "--k": k } as React.CSSProperties}>{n}</i>)}</span>
        </div>
        <div className="ld-feather"><img src="/brand/mor-pankh-360.webp" alt="" /></div>
      </div>
      <button type="button" data-sound className="ld-sound" onClick={() => window.dispatchEvent(new Event("bansuri:toggle"))}>
        <span className="eq" aria-hidden><i /><i /><i /><i /></span>
        <span className="ld-sound-off">Tap to hear the bansuri</span>
        <span className="ld-sound-on">Bansuri playing</span>
      </button>
      <p className="ld-chant">{chants[0]}</p>
      <p className="ld-caption">Preparing your arrival in Vrindavan</p>
      <p className="ld-count-wrap"><span className="ld-count">0</span><small>/ 108</small></p>
      <div className="ld-titlecard" aria-hidden>
        <h2 className="ld-title">Laadli <em>Group</em></h2>
        <p className="ld-title-sub">Where dreams come home</p>
      </div>
    </div>
  );
}
