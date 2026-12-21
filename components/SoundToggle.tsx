"use client";

import { useEffect, useState } from "react";
import { bansuri } from "@/lib/bansuri";

/*
  Owns the bansuri. Music starts on the visitor's first tap or key press
  (browsers allow nothing earlier), and this small toggle stays on the page
  to pause or resume it. Other components ask for a toggle with the
  "bansuri:toggle" event and hear back through "bansuri:state".
*/
export default function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const engine = bansuri();
    let userMuted = false;
    const announce = (v: boolean) => { setOn(v); window.dispatchEvent(new CustomEvent("bansuri:state", { detail: v })); };
    const play = () => engine.start().then(() => announce(true)).catch(() => announce(false));

    const first = (e: Event) => {
      // a click on a sound button is handled by the toggle itself
      if ((e.target as Element)?.closest?.("[data-sound]")) return;
      if (!userMuted && !engine.playing()) play();
      off();
    };
    const off = () => ["pointerdown", "keydown", "touchstart"].forEach((t) => window.removeEventListener(t, first));
    ["pointerdown", "keydown", "touchstart"].forEach((t) => window.addEventListener(t, first, { passive: true }));

    const toggle = () => {
      off();
      if (engine.playing()) { userMuted = true; engine.stop(); announce(false); }
      else { userMuted = false; play(); }
    };
    // after the loader, settle the music beneath the page
    const settle = () => setTimeout(() => engine.fadeTo(0.55, 3), 1200);
    window.addEventListener("bansuri:toggle", toggle);
    window.addEventListener("intro:done", settle);
    return () => { off(); window.removeEventListener("bansuri:toggle", toggle); window.removeEventListener("intro:done", settle); };
  }, []);

  return (
    <button type="button" data-sound className={`sound-toggle${on ? " is-on" : ""}`} onClick={() => window.dispatchEvent(new Event("bansuri:toggle"))} aria-pressed={on} aria-label={on ? "Pause bansuri music" : "Play bansuri music"}>
      <span className="eq" aria-hidden><i /><i /><i /><i /></span>
      <span>{on ? "Bansuri" : "Play bansuri"}</span>
    </button>
  );
}
