"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow, Left } from "./Icons";

const items = [
  { q: "Buying at Laadli Govindvan felt less like a transaction and more like coming home. The devotion in every detail is real.", n: "Ms. Seema Khurana", p: "Laadli Govindvan" },
  { q: "From the first site visit to handover, the team was transparent and genuinely caring. Our family couldn't be happier.", n: "Mr. Sunny Kapoor", p: "Laadli Heights" },
  { q: "The location, the peace, the quality of construction — everything exceeded what we were promised. Truly a sacred space.", n: "Mr. Rajan Mehta", p: "Laadli Govindvan" },
  { q: "I've invested in property before, but never with a builder this attentive. The amenities alone make it worth every rupee.", n: "Mrs. Anita Sharma", p: "Laadli Heights" },
  { q: "Living so close to Vrindavan's spiritual heart, in a home built with such care, has been a blessing for my parents.", n: "Mr. Vikram Singh", p: "Laadli Govindvan" },
  { q: "What stood out was the honesty. No hidden costs, no delays — just a beautiful home delivered exactly as shown.", n: "Ms. Priya Nair", p: "Laadli Heights" },
  { q: "A rare mix of modern comfort and devotional calm. My family finally has the sanctuary we always dreamed of.", n: "Mr. Arun Gupta", p: "Laadli Govindvan" },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const pages = items.length - 2;

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % pages), 6500);
    return () => clearInterval(id);
  }, [i, pages]);

  useEffect(() => {
    const card = track.current?.children[0] as HTMLElement | undefined;
    if (card && track.current) track.current.style.transform = `translateX(-${i * (card.offsetWidth + 24)}px)`;
  }, [i]);

  return (
    <>
      <div className="carousel-nav" data-reveal>
        <button aria-label="Previous testimonial" onClick={() => setI((i - 1 + pages) % pages)}><Left /></button>
        <button aria-label="Next testimonial" className="is-gold" onClick={() => setI((i + 1) % pages)}><Arrow size={20} /></button>
      </div>
      <div className="t-viewport">
        <div className="t-track" ref={track}>
          {items.map((t, k) => (
            <figure className={`t-card${k >= i && k < i + 3 ? " is-on" : ""}`} key={t.n} data-tilt>
              <span className="t-quote">“</span>
              <blockquote>{t.q}</blockquote>
              <figcaption>
                <span className="t-avatar">{t.n.split(" ").slice(1).map((w) => w[0]).join("")}</span>
                <span><b>{t.n}</b><small>{t.p}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="t-dots" role="tablist" aria-label="Testimonials">
        {Array.from({ length: pages }).map((_, k) => (
          <button key={k} role="tab" aria-selected={k === i} aria-label={`Show set ${k + 1}`} className={k === i ? "is-on" : ""} onClick={() => setI(k)} />
        ))}
      </div>
    </>
  );
}
