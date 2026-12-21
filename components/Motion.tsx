"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/*
  The camera. Smooth scroll, the hero's opening shot, and every
  scroll-driven reveal on the page, wired through data attributes:
    data-split   heading words rise out of a mask
    data-reveal  fades up out of a soft blur
    data-clip    image wipes open, then slowly pushes in
    data-speed   parallax drift
    data-count   number counts up
    data-tilt    card tilts toward the cursor
*/
export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.085 });
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const el = document.querySelector(a.getAttribute("href")!);
        if (!el) return;
        e.preventDefault();
        lenis ? lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.8 }) : el.scrollIntoView();
      })
    );

    // split headings into masked words (keeps <em> and <br>)
    document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      const wrap = (node: Node): Node[] => {
        if (node.nodeType === 3) {
          return (node.textContent ?? "").split(/(\s+)/).map((part) => {
            if (!part.trim()) return document.createTextNode(part);
            const m = document.createElement("span"); m.className = "w-mask";
            const i = document.createElement("span"); i.className = "w"; i.textContent = part;
            m.appendChild(i); return m;
          });
        }
        if (node.nodeType === 1 && (node as Element).tagName !== "BR") {
          const kids = [...node.childNodes]; (node as Element).replaceChildren(...kids.flatMap(wrap));
        }
        return [node];
      };
      el.replaceChildren(...[...el.childNodes].flatMap(wrap));
    });

    if (reduce) return () => lenis?.destroy();

    const ctx = gsap.context(() => {
      // ── Hero: the opening shot, after the title sequence
      gsap.set(".hero [data-split] .w", { yPercent: 115 });
      gsap.set(".hero-rise", { opacity: 0, y: 28 });
      gsap.set(".hero-photo img", { scale: 1.35, filter: "brightness(.35) saturate(.6)" });
      gsap.set(".hero-feather", { opacity: 0, x: 200, y: 120, rotate: 50 });
      const heroIn = () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(".hero-photo img", { scale: 1, filter: "brightness(1) saturate(1)", duration: 3.6, ease: "power2.out" }, 0)
          .from(".hero-plate", { opacity: 0, duration: 2.4, ease: "power1.out" }, 0)
          .to(".hero [data-split] .w", { yPercent: 0, duration: 1.4, stagger: 0.08 }, 0.6)
          .to(".hero-rise", { opacity: 1, y: 0, duration: 1.2, stagger: 0.12 }, 1)
          .to(".hero-feather", { opacity: 1, x: 0, rotate: 0, duration: 2.4, ease: "power3.out" }, 1.1)
          .from(".hero-moon", { scale: 0.6, opacity: 0, duration: 3, ease: "power2.out" }, 0);
      };
      if (document.documentElement.classList.contains("is-intro")) window.addEventListener("intro:done", heroIn, { once: true });
      else heroIn();

      // hero camera on scroll: push in on Krishna, copy drifts away
      gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
        .to(".hero-photo img", { scale: 1.18, yPercent: 6 }, 0)
        .to(".hero-copy", { yPercent: -30, opacity: 0 }, 0)
        .to(".hero-moon", { yPercent: 40, scale: 1.3 }, 0);

      // ── Reveals
      gsap.utils.toArray<HTMLElement>("main section:not(.hero) [data-split]").forEach((el) => {
        gsap.from(el.querySelectorAll(".w"), {
          yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.06, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 50, filter: "blur(10px)", duration: 1.3, ease: "power3.out",
          delay: Number(el.dataset.reveal) || 0,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%" } });
        tl.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.8, ease: "expo.inOut" });
        if (img) {
          tl.fromTo(img, { scale: 1.4 }, { scale: 1.05, duration: 2.4, ease: "expo.out" }, 0);
          gsap.to(img, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, scrub: true } });
        }
      });
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        gsap.to(el, { yPercent: Number(el.dataset.speed) * 100, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 2.4, ease: "power3.out",
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-IN")),
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          opacity: 0, y: 80, rotateX: -18, transformOrigin: "50% 100%", duration: 1.4, stagger: 0.14, ease: "expo.out",
          scrollTrigger: { trigger: group, start: "top 82%" },
        });
      });
      // the chant ticker leans with the scroll
      gsap.to(".ticker-track", { xPercent: -50, ease: "none", repeat: -1, duration: 38 });
    });

    // cards tilt toward the cursor
    const tilts = [...document.querySelectorAll<HTMLElement>("[data-tilt]")];
    const onTilt = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
      el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      gsap.to(el, { rotateY: x * 10, rotateX: -y * 10, duration: 0.6, ease: "power2.out", transformPerspective: 900 });
    };
    const offTilt = (e: PointerEvent) => gsap.to(e.currentTarget as HTMLElement, { rotateY: 0, rotateX: 0, duration: 1, ease: "elastic.out(1,.5)" });
    tilts.forEach((el) => { el.addEventListener("pointermove", onTilt); el.addEventListener("pointerleave", offTilt); });

    // header state
    const header = document.querySelector(".header");
    const st = ScrollTrigger.create({ start: 80, onToggle: (s) => header?.classList.toggle("is-scrolled", s.isActive) });

    return () => {
      ctx.revert(); st.kill(); lenis?.destroy();
      tilts.forEach((el) => { el.removeEventListener("pointermove", onTilt); el.removeEventListener("pointerleave", offTilt); });
    };
  }, []);
  return null;
}
