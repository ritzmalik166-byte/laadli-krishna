/*
  A small bansuri, played live in the browser with the Web Audio API.
  A breathy flute voice (sine body + filtered breath noise, delayed vibrato,
  meend glides between notes) sings Raag Bhupali over a soft tanpura drone,
  all through a long temple-hall reverb.

  If a real recording is placed at /audio/bansuri.mp3 it is used instead.
  Browsers allow sound only after a tap or click, so start() must be called
  from a user gesture (or after one has happened).
*/

type Engine = { start: () => Promise<void>; fadeTo: (v: number, secs?: number) => void; stop: () => void; playing: () => boolean };

const SA = 293.66; // D4, a common bansuri tonic
// Bhupali: Sa Re Ga Pa Dha. Semitone offsets from Sa.
const S = 0, R = 2, G = 4, P = 7, D = 9, S2 = 12, R2 = 14, G2 = 16, D_ = -3, P_ = -5;
// [note, beats] — a slow, devotional alaap-like phrase that loops
const PHRASE: [number, number][] = [
  [G, 1.5], [R, 0.5], [S, 1], [D_, 1], [S, 2],
  [R, 0.75], [G, 0.75], [P, 1.5], [G, 0.5], [R, 0.5], [G, 2],
  [P, 1], [D, 1], [S2, 1.5], [D, 0.5], [P, 1], [G, 2],
  [D, 0.75], [S2, 0.75], [R2, 1], [G2, 1.5], [R2, 0.5], [S2, 1], [D, 1], [P, 2],
  [G, 1], [P, 0.5], [G, 0.5], [R, 1], [S, 1], [D_, 0.5], [P_, 0.5], [D_, 1], [S, 3],
];
const BEAT = 0.62; // seconds

const hz = (semi: number) => SA * Math.pow(2, semi / 12);

export function createBansuri(): Engine {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timer = 0;
  let on = false;
  let audioEl: HTMLAudioElement | null = null;

  const reverb = (c: AudioContext) => {
    const len = c.sampleRate * 4.5;
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    const conv = c.createConvolver();
    conv.buffer = buf;
    return conv;
  };

  const noiseBuffer = (c: AudioContext) => {
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  };

  const drone = (c: AudioContext, out: AudioNode) => {
    // tanpura-like: Pa, Sa, Sa, low Sa, plucked in a slow cycle
    const notes = [hz(P_), hz(S), hz(S), hz(-12)];
    let k = 0;
    const pluck = () => {
      if (!on || !ctx) return;
      const t = c.currentTime;
      const f = notes[k++ % notes.length];
      [1, 2, 3, 4.01].forEach((h, i) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.frequency.value = f * h;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.05 / (i + 1.5), t + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 4.2);
        o.connect(g).connect(out);
        o.start(t); o.stop(t + 4.3);
      });
      window.setTimeout(pluck, 1150);
    };
    pluck();
  };

  const playPhrase = (c: AudioContext, out: AudioNode, noise: AudioBuffer, at: number) => {
    // one continuous breath: a single oscillator glides between notes (meend)
    const osc = c.createOscillator();
    const osc2 = c.createOscillator();
    const amp = c.createGain();
    const h2 = c.createGain();
    const vib = c.createOscillator();
    const vibAmt = c.createGain();
    const breath = c.createBufferSource();
    const bp = c.createBiquadFilter();
    const bAmp = c.createGain();
    const tone = c.createBiquadFilter();

    osc.type = "sine"; osc2.type = "triangle";
    h2.gain.value = 0.12;
    tone.type = "lowpass"; tone.frequency.value = 2600;
    vib.frequency.value = 5.2;
    vibAmt.gain.value = 0;
    breath.buffer = noise; breath.loop = true;
    bp.type = "bandpass"; bp.Q.value = 1.4;
    bAmp.gain.value = 0;

    vib.connect(vibAmt); vibAmt.connect(osc.frequency); vibAmt.connect(osc2.frequency);
    osc.connect(amp); osc2.connect(h2).connect(amp);
    breath.connect(bp).connect(bAmp).connect(amp);
    amp.connect(tone).connect(out);
    amp.gain.value = 0;

    let t = at;
    PHRASE.forEach(([n, beats], i) => {
      const f = hz(n);
      const dur = beats * BEAT;
      const glide = i === 0 ? 0 : 0.09;
      osc.frequency.setTargetAtTime(f, t, glide / 3 || 0.001);
      osc2.frequency.setTargetAtTime(f * 2, t, glide / 3 || 0.001);
      bp.frequency.setValueAtTime(f * 2, t);
      // articulation: a soft swell at each note, deeper at phrase starts
      amp.gain.setTargetAtTime(0.16, t, 0.04);
      amp.gain.setTargetAtTime(0.115, t + 0.12, 0.25);
      bAmp.gain.setTargetAtTime(0.5, t, 0.02);
      bAmp.gain.setTargetAtTime(0.16, t + 0.1, 0.2);
      // vibrato blooms only on held notes
      vibAmt.gain.setTargetAtTime(0, t, 0.05);
      if (dur > 0.8) vibAmt.gain.setTargetAtTime(f * 0.012, t + 0.35, 0.3);
      // breathe out at the end of long notes
      if (dur >= 1.2) amp.gain.setTargetAtTime(0.05, t + dur - 0.25, 0.12);
      t += dur;
    });
    amp.gain.setTargetAtTime(0, t - 0.4, 0.3);
    bAmp.gain.setTargetAtTime(0, t - 0.4, 0.2);
    [osc, osc2, vib, breath].forEach((n) => { n.start(at); n.stop(t + 1.5); });
    return t; // when the phrase ends
  };

  const loop = (c: AudioContext, out: AudioNode, noise: AudioBuffer, at: number) => {
    const end = playPhrase(c, out, noise, at);
    const next = end + 1.6; // a breath between phrases
    timer = window.setTimeout(() => on && loop(c, out, noise, next), (next - c.currentTime - 1) * 1000);
  };

  const fileExists = async () => {
    try { return (await fetch("/audio/bansuri.mp3", { method: "HEAD" })).ok; } catch { return false; }
  };

  return {
    async start() {
      if (on) return;
      on = true;
      if (await fileExists()) {
        audioEl = audioEl ?? Object.assign(new Audio("/audio/bansuri.mp3"), { loop: true, volume: 0 });
        await audioEl.play();
        const a = audioEl;
        let v = 0;
        const id = setInterval(() => { v = Math.min(0.7, v + 0.03); a.volume = v; if (v >= 0.7) clearInterval(id); }, 80);
        return;
      }
      ctx = ctx ?? new AudioContext();
      await ctx.resume();
      const c = ctx;
      master = c.createGain();
      master.gain.setValueAtTime(0, c.currentTime);
      master.gain.linearRampToValueAtTime(0.85, c.currentTime + 2.5);
      const wet = c.createGain(); wet.gain.value = 0.55;
      const dry = c.createGain(); dry.gain.value = 0.7;
      const verb = reverb(c);
      const bus = c.createGain();
      bus.connect(dry).connect(master);
      bus.connect(verb).connect(wet).connect(master);
      master.connect(c.destination);
      drone(c, bus);
      loop(c, bus, noiseBuffer(c), c.currentTime + 0.4);
    },
    fadeTo(v, secs = 1.5) {
      if (audioEl) { audioEl.volume = Math.max(0, Math.min(1, v * 0.7)); return; }
      if (ctx && master) master.gain.setTargetAtTime(v * 0.85, ctx.currentTime, secs / 3);
    },
    stop() {
      on = false;
      clearTimeout(timer);
      audioEl?.pause();
      if (ctx && master) {
        const m = master;
        m.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
        setTimeout(() => m.disconnect(), 1500);
        master = null;
      }
    },
    playing: () => on,
  };
}

// one shared instance for the loader and the on-page sound toggle
let shared: Engine | null = null;
export const bansuri = () => (shared ??= createBansuri());
