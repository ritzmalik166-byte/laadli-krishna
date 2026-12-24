"use client";

import { useState } from "react";

const links = [
  ["Our Story", "#story"],
  ["Leela", "#leela"],
  ["Projects", "#projects"],
  ["Amenities", "#amenities"],
  ["Updates", "#updates"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`header${open ? " is-open" : ""}`}>
      <a href="#top" className="logo" aria-label="Laadli Group, home">
        <img className="logo-mark" src="/brand/emblem.webp" width={44} height={44} alt="" />
        <span className="logo-text">Laadli Group<small>Where dreams come home</small></span>
      </a>
      <nav className="nav" aria-label="Main">
        {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <div className="nav-actions">
        <a className="nav-phone" href="tel:+917037030598">+91 70370 30598</a>
        <a className="btn btn--ghost btn--sm" href="#enquire" onClick={() => setOpen(false)}>Contact Us</a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </header>
  );
}
