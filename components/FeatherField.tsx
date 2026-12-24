"use client";

import { useEffect, useRef } from "react";

/*
  The live mor pankh layer: peacock feathers drift across the whole site,
  swaying, turning in faux-3D and catching the wind of the cursor and of
  scrolling. Golden fireflies glimmer between them. One fixed canvas,
  above the content, never intercepting clicks.
*/

type Feather = {
  x: number; y: number; z: number; size: number;
  vx: number; vy: number; rot: number; spin: number;
  phase: number; sway: number; flip: number; sprite: number;
};
type Spark = { x: number; y: number; r: number; vy: number; phase: number; life: number };

export default function FeatherField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now();
    let wind = 0, lastScroll = scrollY;
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0 };

    // the real mor pankh photograph, plus a mirrored copy for variety
    const sprites: HTMLCanvasElement[] = [];
    const seeds = [0, 1];
    let ready = 0;
    const img = new Image();
    img.onload = () => {
      seeds.forEach((flip, i) => {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        const g = c.getContext("2d")!;
        if (flip) { g.translate(c.width, 0); g.scale(-1, 1); }
        g.drawImage(img, 0, 0);
        sprites[i] = c;
        ready++;
      });
    };
    img.src = "/brand/mor-pankh-360.webp";

    // Cache the portrait bounds in page coordinates so the fixed foreground
    // can fade away from the crown, face and flute without layout reads per frame.
    const painting = document.querySelector<HTMLElement>(".hero-painting");
    let portrait: { x: number; y: number; radius: number } | undefined;
    const locatePortrait = () => {
      if (!painting) return;
      const rect = painting.getBoundingClientRect();
      portrait = {
        x: rect.left + rect.width * .655,
        y: rect.top + scrollY + rect.height * .255,
        radius: rect.width * .114,
      };
    };
    const observer = new ResizeObserver(locatePortrait);
    if (painting) observer.observe(painting);

    const feathers: Feather[] = [];
    const sparks: Spark[] = [];

    const spawn = (f?: Feather, edge = false): Feather => {
      const z = Math.random(); // 0 far … 1 near
      const n: Feather = f ?? ({} as Feather);
      n.z = z;
      n.size = (w < 700 ? 70 : 95) + z * (w < 700 ? 70 : 120);
      n.x = edge ? (Math.random() < 0.5 ? -n.size : w + n.size) : Math.random() * w;
      n.y = edge ? Math.random() * h : Math.random() * h;
      n.vx = (Math.random() - 0.5) * (14 + z * 22);
      n.vy = -6 - Math.random() * 10 - z * 8; // a slow, upward float
      n.rot = (Math.random() - 0.5) * 1.6;
      n.spin = (Math.random() - 0.5) * 0.25;
      n.phase = Math.random() * Math.PI * 2;
      n.sway = 0.25 + Math.random() * 0.35;
      n.flip = 0.22 + Math.random() * 0.35;
      n.sprite = Math.floor(Math.random() * seeds.length);
      return n;
    };

    const resize = () => {
      locatePortrait();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = reduce ? 2 : w < 700 ? 2 : 4;
      while (feathers.length < target) feathers.push(spawn());
      feathers.length = target;
      const sparkTarget = 0;
      while (sparks.length < sparkTarget) sparks.push(newSpark(true));
      sparks.length = sparkTarget;
    };
    const newSpark = (anywhere = false): Spark => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 6 + Math.random() * 16,
      phase: Math.random() * 6.28,
      life: 0,
    });

    const onMove = (e: PointerEvent) => {
      mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y;
      mouse.x = e.clientX; mouse.y = e.clientY;
    };
    const onScroll = () => {
      wind += (scrollY - lastScroll) * 0.6;
      lastScroll = scrollY;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      wind *= 0.92;
      ctx.clearRect(0, 0, w, h);

      // fireflies
      for (const s of sparks) {
        s.life += dt;
        s.y -= s.vy * dt;
        s.x += Math.sin(t * 0.8 + s.phase) * 0.3;
        if (s.y < -10) Object.assign(s, newSpark());
        const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.4 + s.phase));
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
        g.addColorStop(0, `rgba(255,222,140,${a * 0.9})`);
        g.addColorStop(1, "rgba(255,200,90,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 6, 0, 6.283); ctx.fill();
      }

      if (ready === seeds.length) {
        feathers.sort((a, b) => a.z - b.z);
        for (const f of feathers) {
          // wind from the cursor: push feathers away and give them a spin
          const dx = f.x - mouse.x, dy = f.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const reach = 180 + f.size;
          if (d2 < reach * reach) {
            const d = Math.sqrt(d2) || 1;
            const force = (1 - d / reach) * 260;
            f.vx += (dx / d) * force * dt + mouse.vx * 0.02;
            f.vy += (dy / d) * force * dt + mouse.vy * 0.02;
            f.spin += (mouse.vx * 0.0015) * (1 - d / reach);
          }
          f.vx *= 0.985; f.vy = f.vy * 0.985 + (-10 - f.z * 8) * 0.015;
          f.spin *= 0.99;
          f.x += (f.vx + Math.sin(t * f.sway + f.phase) * 18) * dt;
          f.y += (f.vy - wind * (0.4 + f.z)) * dt;
          f.rot += f.spin * dt + Math.sin(t * f.sway * 1.3 + f.phase) * 0.004;

          const m = f.size * 1.4;
          if (f.y < -m) { spawn(f); f.y = h + m * 0.8; }
          if (f.y > h + m * 1.2) { spawn(f); f.y = -m * 0.8; }
          if (f.x < -m) f.x = w + m * 0.8;
          if (f.x > w + m) f.x = -m * 0.8;

          const clearance = portrait
            ? Math.hypot(f.x - portrait.x, f.y + scrollY - portrait.y) - portrait.radius
            : Infinity;
          const visibility = Math.min(1, (clearance - f.size * .9) / 54);
          if (visibility <= 0) continue;
          const turn = Math.cos(t * f.flip + f.phase); // faux 3D turn
          const sp = sprites[f.sprite];
          const fw = f.size * 0.77, fh = f.size;
          const px = f.sprite ? 0.67 : 0.33; // pivot on the eye
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot + Math.sin(t * 0.6 + f.phase) * 0.18);
          ctx.scale(turn, 1); // a true 3D flip: the feather turns edge-on and over
          ctx.globalAlpha = (0.35 + f.z * 0.6) * visibility;
          if (f.z < 0.35) ctx.filter = `blur(${(0.35 - f.z) * 8}px)`;
          ctx.drawImage(sp, -fw * px, -fh * 0.28, fw, fh);
          ctx.restore();
        }
        ctx.filter = "none";
        ctx.globalAlpha = 1;
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    const start = setInterval(() => {
      if (ready === seeds.length) { clearInterval(start); raf = requestAnimationFrame(frame); }
    }, 60);
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf); clearInterval(start);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="feather-field" aria-hidden />;
}
