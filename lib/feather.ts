/*
  Mor pankh (peacock feather) generator.
  One procedural SVG is used everywhere: inline as decor, and rasterised
  once into a sprite for the canvas field of drifting feathers.
  viewBox is 0 0 200 520 — the eye sits near the top, the quill runs down.
*/

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function featherSVG(seed = 7, id = "f"): string {
  const r = rng(seed);
  const barbs: string[] = [];
  // quill: gentle S-curve from the base (100,515) to the tip (102,26)
  const qx = (t: number) => 100 + Math.sin(t * Math.PI * 1.1) * 6;
  const qy = (t: number) => 515 - t * 489;

  for (let i = 0; i < 150; i++) {
    const t = 0.08 + (i / 150) * 0.9;
    const x = qx(t);
    const y = qy(t);
    // fullest around the eye, wispy and sparse near the base
    const spread = Math.sin(Math.min(1, t * 1.08) * Math.PI) ** 0.7;
    const len = 18 + spread * 82 + r() * 12;
    for (const side of [-1, 1]) {
      const ang = (-0.55 - (1 - t) * 0.35 + (r() - 0.5) * 0.12) * Math.PI * 0.5;
      const ex = x + side * Math.cos(ang) * len;
      const ey = y + Math.sin(ang) * len;
      const cx = x + side * len * 0.45;
      const cy = y - len * 0.05;
      const hue = t > 0.55 ? `url(#${id}-gu)` : `url(#${id}-gl)`;
      barbs.push(
        `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${hue}" stroke-width="${(0.6 + r() * 0.7).toFixed(2)}" opacity="${(0.45 + spread * 0.5).toFixed(2)}"/>`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 520" fill="none">
<defs>
<linearGradient id="${id}-gu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c06a"/><stop offset=".5" stop-color="#5fae6a"/><stop offset="1" stop-color="#2f7d5a"/></linearGradient>
<linearGradient id="${id}-gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8f63"/><stop offset="1" stop-color="#b89a4a"/></linearGradient>
<radialGradient id="${id}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f4d27a" stop-opacity=".55"/><stop offset="1" stop-color="#f4d27a" stop-opacity="0"/></radialGradient>
<radialGradient id="${id}-teal" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#3fd2c0"/><stop offset="1" stop-color="#0f8a86"/></radialGradient>
<radialGradient id="${id}-blue" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#2b58c9"/><stop offset="1" stop-color="#0b1d55"/></radialGradient>
</defs>
<ellipse cx="102" cy="122" rx="78" ry="92" fill="url(#${id}-glow)"/>
<g stroke-linecap="round">${barbs.join("")}</g>
<path d="M100 515 C 96 380, 108 250, 102 26" stroke="#e8d79a" stroke-width="2.4" stroke-linecap="round"/>
<g transform="translate(102 120)">
<ellipse rx="44" ry="56" fill="#7fae4c" opacity=".9"/>
<ellipse rx="37" ry="47" fill="#c99a3c"/>
<ellipse rx="30" ry="39" fill="#3d9a52"/>
<ellipse rx="25" ry="32" fill="url(#${id}-teal)"/>
<ellipse cy="3" rx="15" ry="20" fill="url(#${id}-blue)"/>
<ellipse cx="-4" cy="-6" rx="4" ry="6" fill="#9fe7ff" opacity=".45"/>
</g>
</svg>`;
}

export function featherDataURL(seed = 7) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(featherSVG(seed, "s" + seed));
}
