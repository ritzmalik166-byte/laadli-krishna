(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/FeatherField.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FeatherField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function FeatherField() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FeatherField.useEffect": ()=>{
            const canvas = ref.current;
            const ctx = canvas.getContext("2d");
            const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
            let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now();
            let wind = 0, lastScroll = scrollY;
            const mouse = {
                x: -9999,
                y: -9999,
                vx: 0,
                vy: 0
            };
            // the real mor pankh photograph, plus a mirrored copy for variety
            const sprites = [];
            const seeds = [
                0,
                1
            ];
            let ready = 0;
            const img = new Image();
            img.onload = ({
                "FeatherField.useEffect": ()=>{
                    seeds.forEach({
                        "FeatherField.useEffect": (flip, i)=>{
                            const c = document.createElement("canvas");
                            c.width = img.naturalWidth;
                            c.height = img.naturalHeight;
                            const g = c.getContext("2d");
                            if (flip) {
                                g.translate(c.width, 0);
                                g.scale(-1, 1);
                            }
                            g.drawImage(img, 0, 0);
                            sprites[i] = c;
                            ready++;
                        }
                    }["FeatherField.useEffect"]);
                }
            })["FeatherField.useEffect"];
            img.src = "/brand/mor-pankh-360.webp";
            const feathers = [];
            const sparks = [];
            const spawn = {
                "FeatherField.useEffect.spawn": (f, edge = false)=>{
                    const z = Math.random(); // 0 far … 1 near
                    const n = f ?? {};
                    n.z = z;
                    n.size = (w < 700 ? 70 : 95) + z * (w < 700 ? 70 : 120);
                    n.x = edge ? Math.random() < 0.5 ? -n.size : w + n.size : Math.random() * w;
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
                }
            }["FeatherField.useEffect.spawn"];
            const resize = {
                "FeatherField.useEffect.resize": ()=>{
                    dpr = Math.min(devicePixelRatio || 1, 2);
                    w = innerWidth;
                    h = innerHeight;
                    canvas.width = w * dpr;
                    canvas.height = h * dpr;
                    canvas.style.width = w + "px";
                    canvas.style.height = h + "px";
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    const target = reduce ? 4 : w < 700 ? 6 : 9;
                    while(feathers.length < target)feathers.push(spawn());
                    feathers.length = target;
                    const sparkTarget = reduce ? 0 : w < 700 ? 26 : 60;
                    while(sparks.length < sparkTarget)sparks.push(newSpark(true));
                    sparks.length = sparkTarget;
                }
            }["FeatherField.useEffect.resize"];
            const newSpark = {
                "FeatherField.useEffect.newSpark": (anywhere = false)=>({
                        x: Math.random() * w,
                        y: anywhere ? Math.random() * h : h + 10,
                        r: 0.6 + Math.random() * 1.8,
                        vy: 6 + Math.random() * 16,
                        phase: Math.random() * 6.28,
                        life: 0
                    })
            }["FeatherField.useEffect.newSpark"];
            const onMove = {
                "FeatherField.useEffect.onMove": (e)=>{
                    mouse.vx = e.clientX - mouse.x;
                    mouse.vy = e.clientY - mouse.y;
                    mouse.x = e.clientX;
                    mouse.y = e.clientY;
                }
            }["FeatherField.useEffect.onMove"];
            const onScroll = {
                "FeatherField.useEffect.onScroll": ()=>{
                    wind += (scrollY - lastScroll) * 0.6;
                    lastScroll = scrollY;
                }
            }["FeatherField.useEffect.onScroll"];
            const frame = {
                "FeatherField.useEffect.frame": (now)=>{
                    const dt = Math.min(0.05, (now - last) / 1000);
                    last = now;
                    const t = now / 1000;
                    wind *= 0.92;
                    ctx.clearRect(0, 0, w, h);
                    // fireflies
                    for (const s of sparks){
                        s.life += dt;
                        s.y -= s.vy * dt;
                        s.x += Math.sin(t * 0.8 + s.phase) * 0.3;
                        if (s.y < -10) Object.assign(s, newSpark());
                        const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.4 + s.phase));
                        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
                        g.addColorStop(0, `rgba(255,222,140,${a * 0.9})`);
                        g.addColorStop(1, "rgba(255,200,90,0)");
                        ctx.fillStyle = g;
                        ctx.beginPath();
                        ctx.arc(s.x, s.y, s.r * 6, 0, 6.283);
                        ctx.fill();
                    }
                    if (ready === seeds.length) {
                        feathers.sort({
                            "FeatherField.useEffect.frame": (a, b)=>a.z - b.z
                        }["FeatherField.useEffect.frame"]);
                        for (const f of feathers){
                            // wind from the cursor: push feathers away and give them a spin
                            const dx = f.x - mouse.x, dy = f.y - mouse.y;
                            const d2 = dx * dx + dy * dy;
                            const reach = 180 + f.size;
                            if (d2 < reach * reach) {
                                const d = Math.sqrt(d2) || 1;
                                const force = (1 - d / reach) * 260;
                                f.vx += dx / d * force * dt + mouse.vx * 0.02;
                                f.vy += dy / d * force * dt + mouse.vy * 0.02;
                                f.spin += mouse.vx * 0.0015 * (1 - d / reach);
                            }
                            f.vx *= 0.985;
                            f.vy = f.vy * 0.985 + (-10 - f.z * 8) * 0.015;
                            f.spin *= 0.99;
                            f.x += (f.vx + Math.sin(t * f.sway + f.phase) * 18) * dt;
                            f.y += (f.vy - wind * (0.4 + f.z)) * dt;
                            f.rot += f.spin * dt + Math.sin(t * f.sway * 1.3 + f.phase) * 0.004;
                            const m = f.size * 1.4;
                            if (f.y < -m) {
                                spawn(f);
                                f.y = h + m * 0.8;
                            }
                            if (f.y > h + m * 1.2) {
                                spawn(f);
                                f.y = -m * 0.8;
                            }
                            if (f.x < -m) f.x = w + m * 0.8;
                            if (f.x > w + m) f.x = -m * 0.8;
                            const turn = Math.cos(t * f.flip + f.phase); // faux 3D turn
                            const sp = sprites[f.sprite];
                            const fw = f.size * 0.77, fh = f.size;
                            const px = f.sprite ? 0.67 : 0.33; // pivot on the eye
                            ctx.save();
                            ctx.translate(f.x, f.y);
                            ctx.rotate(f.rot + Math.sin(t * 0.6 + f.phase) * 0.18);
                            ctx.scale(turn, 1); // a true 3D flip: the feather turns edge-on and over
                            ctx.globalAlpha = 0.35 + f.z * 0.6;
                            if (f.z < 0.35) ctx.filter = `blur(${(0.35 - f.z) * 8}px)`;
                            ctx.drawImage(sp, -fw * px, -fh * 0.28, fw, fh);
                            ctx.restore();
                        }
                        ctx.filter = "none";
                        ctx.globalAlpha = 1;
                    }
                    if (!reduce) raf = requestAnimationFrame(frame);
                }
            }["FeatherField.useEffect.frame"];
            resize();
            addEventListener("resize", resize);
            addEventListener("pointermove", onMove, {
                passive: true
            });
            addEventListener("scroll", onScroll, {
                passive: true
            });
            const start = setInterval({
                "FeatherField.useEffect.start": ()=>{
                    if (ready === seeds.length) {
                        clearInterval(start);
                        raf = requestAnimationFrame(frame);
                    }
                }
            }["FeatherField.useEffect.start"], 60);
            const onVis = {
                "FeatherField.useEffect.onVis": ()=>{
                    cancelAnimationFrame(raf);
                    if (!document.hidden && !reduce) {
                        last = performance.now();
                        raf = requestAnimationFrame(frame);
                    }
                }
            }["FeatherField.useEffect.onVis"];
            document.addEventListener("visibilitychange", onVis);
            return ({
                "FeatherField.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    clearInterval(start);
                    removeEventListener("resize", resize);
                    removeEventListener("pointermove", onMove);
                    removeEventListener("scroll", onScroll);
                    document.removeEventListener("visibilitychange", onVis);
                }
            })["FeatherField.useEffect"];
        }
    }["FeatherField.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "feather-field",
        "aria-hidden": true
    }, void 0, false, {
        fileName: "[project]/components/FeatherField.tsx",
        lineNumber: 185,
        columnNumber: 10
    }, this);
}
_s(FeatherField, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = FeatherField;
var _c;
__turbopack_context__.k.register(_c, "FeatherField");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Intro.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Intro
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
/*
  The loader: a japa mala of 108 golden beads that light up as the site
  really loads, Shri Krishna's moonlit portrait inside it playing the
  flute with notes drifting up, bansuri music on the first tap, and chants changing underneath.
  At 108 the mala flares, the title card appears, and the camera dives
  into the portrait, which opens onto the hero.
*/ const BEADS = 108;
const chants = [
    "श्री कृष्ण शरणं मम",
    "राधे राधे",
    "हरे कृष्ण हरे राम",
    "जय श्री राधे कृष्ण"
];
const MIN_TIME = 4200; // long enough to be savoured, never shorter than the real load
function Intro() {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [gone, setGone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Intro.useEffect": ()=>{
            const done = {
                "Intro.useEffect.done": ()=>{
                    document.documentElement.classList.remove("is-intro");
                    window.dispatchEvent(new Event("intro:done"));
                    setGone(true);
                }
            }["Intro.useEffect.done"];
            if (location.search.includes("nointro") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
                done();
                return;
            }
            document.documentElement.classList.add("is-intro");
            const el = root.current;
            const q = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.selector(el);
            const beads = [
                ...el.querySelectorAll(".bead")
            ];
            const count = el.querySelector(".ld-count");
            const chant = el.querySelector(".ld-chant");
            // what "loaded" means: fonts plus every eager image on the page
            const imgs = [
                ...document.images
            ].filter({
                "Intro.useEffect.imgs": (i)=>i.loading !== "lazy"
            }["Intro.useEffect.imgs"]);
            let fontsReady = false;
            document.fonts?.ready.then({
                "Intro.useEffect": ()=>fontsReady = true
            }["Intro.useEffect"]);
            const real = {
                "Intro.useEffect.real": ()=>{
                    const n = imgs.filter({
                        "Intro.useEffect.real": (i)=>i.complete
                    }["Intro.useEffect.real"]).length + (fontsReady ? 1 : 0) + (document.readyState === "complete" ? 1 : 0);
                    return n / (imgs.length + 2);
                }
            }["Intro.useEffect.real"];
            const onSound = {
                "Intro.useEffect.onSound": (e)=>el.classList.toggle("is-sound", e.detail)
            }["Intro.useEffect.onSound"];
            window.addEventListener("bansuri:state", onSound);
            // entrance
            const intro = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline();
            intro.from(q(".ld-ring"), {
                scale: 0.6,
                opacity: 0,
                rotate: -90,
                duration: 1.6,
                ease: "expo.out"
            }, 0).fromTo(q(".ld-portrait"), {
                clipPath: "circle(0% at 50% 50%)",
                scale: 1.25
            }, {
                clipPath: "circle(50% at 50% 50%)",
                scale: 1,
                duration: 2.4,
                ease: "expo.inOut"
            }, 0.2).from(q(".ld-portrait img"), {
                scale: 1.5,
                filter: "brightness(.2)",
                duration: 3.4,
                ease: "power2.out"
            }, 0.2).from(q(".ld-feather"), {
                x: 120,
                y: -80,
                opacity: 0,
                rotate: 60,
                duration: 2.2,
                ease: "expo.out"
            }, 1).from(q(".ld-sound"), {
                opacity: 0,
                y: -10,
                duration: 1,
                ease: "power2.out"
            }, 1.2).from(q(".ld-caption, .ld-count-wrap, .ld-chant"), {
                opacity: 0,
                y: 16,
                filter: "blur(6px)",
                stagger: 0.15,
                duration: 1,
                ease: "power2.out"
            }, 0.6);
            // chants cycle while loading
            let ci = 0;
            const chantTimer = setInterval({
                "Intro.useEffect.chantTimer": ()=>{
                    ci = (ci + 1) % chants.length;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline().to(chant, {
                        opacity: 0,
                        y: -10,
                        filter: "blur(6px)",
                        duration: 0.45,
                        ease: "power2.in"
                    }).add({
                        "Intro.useEffect.chantTimer": ()=>{
                            chant.textContent = chants[ci];
                        }
                    }["Intro.useEffect.chantTimer"]).fromTo(chant, {
                        opacity: 0,
                        y: 10,
                        filter: "blur(6px)"
                    }, {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        duration: 0.6,
                        ease: "power2.out"
                    });
                }
            }["Intro.useEffect.chantTimer"], 1300);
            // progress: the slower of real loading and the minimum running time
            const t0 = performance.now();
            let shown = 0, raf = 0, finished = false;
            const tick = {
                "Intro.useEffect.tick": ()=>{
                    const target = Math.min(real(), (performance.now() - t0) / MIN_TIME);
                    shown += (target - shown) * 0.08;
                    if (target >= 1 && shown > 0.995) shown = 1;
                    const lit = Math.round(shown * BEADS);
                    beads.forEach({
                        "Intro.useEffect.tick": (b, i)=>b.classList.toggle("on", i < lit)
                    }["Intro.useEffect.tick"]);
                    count.textContent = String(lit);
                    if (shown >= 1 && !finished) {
                        finished = true;
                        finale();
                        return;
                    }
                    raf = requestAnimationFrame(tick);
                }
            }["Intro.useEffect.tick"];
            raf = requestAnimationFrame(tick);
            // the finale: the mala flares, the title appears, we dive into the feather's eye
            const iris = {
                r: 0
            };
            const setIris = {
                "Intro.useEffect.setIris": ()=>el.style.setProperty("--iris", `${iris.r}vmax`)
            }["Intro.useEffect.setIris"];
            let outro = null;
            const finale = {
                "Intro.useEffect.finale": ()=>{
                    clearInterval(chantTimer);
                    outro = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        onComplete: done
                    }).to(q(".ld-ring"), {
                        rotate: 360,
                        duration: 1.6,
                        ease: "expo.inOut"
                    }, 0).to(q(".ld-flare"), {
                        opacity: 1,
                        scale: 1.25,
                        duration: 0.5,
                        ease: "power2.out"
                    }, 0.2).to(q(".ld-flare"), {
                        opacity: 0,
                        scale: 1.6,
                        duration: 0.9,
                        ease: "power2.in"
                    }, 0.7).to(q(".ld-caption, .ld-count-wrap, .ld-chant, .ld-notes, .ld-feather, .ld-sound"), {
                        opacity: 0,
                        y: 12,
                        filter: "blur(6px)",
                        duration: 0.6,
                        stagger: 0.05
                    }, 0.3).fromTo(q(".ld-title"), {
                        opacity: 0,
                        scale: 1.15,
                        filter: "blur(12px)"
                    }, {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                        duration: 1.1,
                        ease: "power3.out"
                    }, 0.7).fromTo(q(".ld-title-sub"), {
                        opacity: 0,
                        letterSpacing: "0.9em"
                    }, {
                        opacity: 1,
                        letterSpacing: "0.42em",
                        duration: 1.1,
                        ease: "power2.out"
                    }, 0.9).to(q(".ld-title, .ld-title-sub, .ld-ring"), {
                        opacity: 0,
                        filter: "blur(10px)",
                        duration: 0.6,
                        ease: "power2.in"
                    }, 2.4)// dive: we fly into Krishna's moonlit portrait, and it opens onto the full scene
                    .to(q(".ld-portrait"), {
                        scale: 5,
                        duration: 1.8,
                        ease: "expo.in"
                    }, 2.45).to(iris, {
                        r: 160,
                        duration: 1.3,
                        ease: "expo.in",
                        onUpdate: setIris
                    }, 2.95).to(q(".ld-portrait"), {
                        opacity: 0,
                        duration: 0.35
                    }, 3.95);
                }
            }["Intro.useEffect.finale"];
            // double-click skips straight to the site
            const skip = {
                "Intro.useEffect.skip": ()=>{
                    cancelAnimationFrame(raf);
                    clearInterval(chantTimer);
                    intro.kill();
                    outro?.kill();
                    done();
                }
            }["Intro.useEffect.skip"];
            el.addEventListener("dblclick", skip);
            return ({
                "Intro.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    clearInterval(chantTimer);
                    intro.kill();
                    outro?.kill();
                    el.removeEventListener("dblclick", skip);
                    window.removeEventListener("bansuri:state", onSound);
                }
            })["Intro.useEffect"];
        }
    }["Intro.useEffect"], []);
    if (gone) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "loader",
        ref: root,
        role: "status",
        "aria-label": "Loading Laadli Group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "ld-stars",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ld-stage",
                "aria-hidden": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "ld-ring",
                        viewBox: "0 0 400 400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "200",
                                cy: "200",
                                r: "168",
                                className: "ld-thread"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            Array.from({
                                length: BEADS
                            }).map((_, i)=>{
                                const a = i / BEADS * Math.PI * 2 - Math.PI / 2;
                                const big = i % 27 === 0; // larger marker beads, like a mala's sumeru
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    className: `bead${big ? " bead--big" : ""}`,
                                    cx: (200 + 168 * Math.cos(a)).toFixed(2),
                                    cy: (200 + 168 * Math.sin(a)).toFixed(2),
                                    r: big ? 5.2 : 3.4
                                }, i, false, {
                                    fileName: "[project]/components/Intro.tsx",
                                    lineNumber: 120,
                                    columnNumber: 20
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ld-flare"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ld-portrait",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/img/krishna-portrait.jpg",
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ld-moonglow"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ld-notes",
                                children: [
                                    "♪",
                                    "♫",
                                    "♩",
                                    "♪",
                                    "♫"
                                ].map((n, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        style: {
                                            "--k": k
                                        },
                                        children: n
                                    }, k, false, {
                                        fileName: "[project]/components/Intro.tsx",
                                        lineNumber: 127,
                                        columnNumber: 79
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 127,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ld-feather",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/brand/mor-pankh-360.webp",
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/components/Intro.tsx",
                            lineNumber: 129,
                            columnNumber: 37
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "data-sound": true,
                className: "ld-sound",
                onClick: ()=>window.dispatchEvent(new Event("bansuri:toggle")),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "eq",
                        "aria-hidden": true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 132,
                                columnNumber: 42
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 132,
                                columnNumber: 47
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 132,
                                columnNumber: 52
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 132,
                                columnNumber: 57
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ld-sound-off",
                        children: "Tap to hear the bansuri"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ld-sound-on",
                        children: "Bansuri playing"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "ld-chant",
                children: chants[0]
            }, void 0, false, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "ld-caption",
                children: "Preparing your arrival in Vrindavan"
            }, void 0, false, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "ld-count-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ld-count",
                        children: "0"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 138,
                        columnNumber: 36
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "/ 108"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 138,
                        columnNumber: 71
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ld-titlecard",
                "aria-hidden": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "ld-title",
                        children: [
                            "Laadli ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "Group"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 140,
                                columnNumber: 41
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ld-title-sub",
                        children: "Where dreams come home"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Intro.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
}
_s(Intro, "1T6FFbUKhSd6xW7MuR1KDZwwwl4=");
_c = Intro;
var _c;
__turbopack_context__.k.register(_c, "Intro");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Motion.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Motion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function Motion() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Motion.useEffect": ()=>{
            const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
            const lenis = reduce ? null : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                lerp: 0.085
            });
            if (lenis) {
                lenis.on("scroll", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add({
                    "Motion.useEffect": (t)=>lenis.raf(t * 1000)
                }["Motion.useEffect"]);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(0);
            }
            document.querySelectorAll('a[href^="#"]').forEach({
                "Motion.useEffect": (a)=>a.addEventListener("click", {
                        "Motion.useEffect": (e)=>{
                            const el = document.querySelector(a.getAttribute("href"));
                            if (!el) return;
                            e.preventDefault();
                            lenis ? lenis.scrollTo(el, {
                                offset: -80,
                                duration: 1.8
                            }) : el.scrollIntoView();
                        }
                    }["Motion.useEffect"])
            }["Motion.useEffect"]);
            // split headings into masked words (keeps <em> and <br>)
            document.querySelectorAll("[data-split]").forEach({
                "Motion.useEffect": (el)=>{
                    const wrap = {
                        "Motion.useEffect.wrap": (node)=>{
                            if (node.nodeType === 3) {
                                return (node.textContent ?? "").split(/(\s+)/).map({
                                    "Motion.useEffect.wrap": (part)=>{
                                        if (!part.trim()) return document.createTextNode(part);
                                        const m = document.createElement("span");
                                        m.className = "w-mask";
                                        const i = document.createElement("span");
                                        i.className = "w";
                                        i.textContent = part;
                                        m.appendChild(i);
                                        return m;
                                    }
                                }["Motion.useEffect.wrap"]);
                            }
                            if (node.nodeType === 1 && node.tagName !== "BR") {
                                const kids = [
                                    ...node.childNodes
                                ];
                                node.replaceChildren(...kids.flatMap(wrap));
                            }
                            return [
                                node
                            ];
                        }
                    }["Motion.useEffect.wrap"];
                    el.replaceChildren(...[
                        ...el.childNodes
                    ].flatMap(wrap));
                }
            }["Motion.useEffect"]);
            if (reduce) return ({
                "Motion.useEffect": ()=>lenis?.destroy()
            })["Motion.useEffect"];
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "Motion.useEffect.ctx": ()=>{
                    // ── Hero: the opening shot, after the title sequence
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".hero [data-split] .w", {
                        yPercent: 115
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".hero-rise", {
                        opacity: 0,
                        y: 28
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".hero-photo img", {
                        scale: 1.35,
                        filter: "brightness(.35) saturate(.6)"
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".hero-feather", {
                        opacity: 0,
                        x: 200,
                        y: 120,
                        rotate: 50
                    });
                    const heroIn = {
                        "Motion.useEffect.ctx.heroIn": ()=>{
                            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                                defaults: {
                                    ease: "expo.out"
                                }
                            });
                            tl.to(".hero-photo img", {
                                scale: 1,
                                filter: "brightness(1) saturate(1)",
                                duration: 3.6,
                                ease: "power2.out"
                            }, 0).from(".hero-plate", {
                                opacity: 0,
                                duration: 2.4,
                                ease: "power1.out"
                            }, 0).to(".hero [data-split] .w", {
                                yPercent: 0,
                                duration: 1.4,
                                stagger: 0.08
                            }, 0.6).to(".hero-rise", {
                                opacity: 1,
                                y: 0,
                                duration: 1.2,
                                stagger: 0.12
                            }, 1).to(".hero-feather", {
                                opacity: 1,
                                x: 0,
                                rotate: 0,
                                duration: 2.4,
                                ease: "power3.out"
                            }, 1.1).from(".hero-moon", {
                                scale: 0.6,
                                opacity: 0,
                                duration: 3,
                                ease: "power2.out"
                            }, 0);
                        }
                    }["Motion.useEffect.ctx.heroIn"];
                    if (document.documentElement.classList.contains("is-intro")) window.addEventListener("intro:done", heroIn, {
                        once: true
                    });
                    else heroIn();
                    // hero camera on scroll: push in on Krishna, copy drifts away
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        scrollTrigger: {
                            trigger: ".hero",
                            start: "top top",
                            end: "bottom top",
                            scrub: true
                        }
                    }).to(".hero-photo img", {
                        scale: 1.18,
                        yPercent: 6
                    }, 0).to(".hero-copy", {
                        yPercent: -30,
                        opacity: 0
                    }, 0).to(".hero-moon", {
                        yPercent: 40,
                        scale: 1.3
                    }, 0);
                    // ── Reveals
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("main section:not(.hero) [data-split]").forEach({
                        "Motion.useEffect.ctx": (el)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(el.querySelectorAll(".w"), {
                                yPercent: 115,
                                rotate: 4,
                                duration: 1.3,
                                stagger: 0.06,
                                ease: "expo.out",
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top 85%"
                                }
                            });
                        }
                    }["Motion.useEffect.ctx"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-reveal]").forEach({
                        "Motion.useEffect.ctx": (el)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(el, {
                                opacity: 0,
                                y: 50,
                                filter: "blur(10px)",
                                duration: 1.3,
                                ease: "power3.out",
                                delay: Number(el.dataset.reveal) || 0,
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top 88%"
                                }
                            });
                        }
                    }["Motion.useEffect.ctx"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-clip]").forEach({
                        "Motion.useEffect.ctx": (el)=>{
                            const img = el.querySelector("img");
                            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top 82%"
                                }
                            });
                            tl.fromTo(el, {
                                clipPath: "inset(18% 12% 18% 12% round 28px)"
                            }, {
                                clipPath: "inset(0% 0% 0% 0% round 28px)",
                                duration: 1.8,
                                ease: "expo.inOut"
                            });
                            if (img) {
                                tl.fromTo(img, {
                                    scale: 1.4
                                }, {
                                    scale: 1.05,
                                    duration: 2.4,
                                    ease: "expo.out"
                                }, 0);
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(img, {
                                    yPercent: 8,
                                    ease: "none",
                                    scrollTrigger: {
                                        trigger: el,
                                        scrub: true
                                    }
                                });
                            }
                        }
                    }["Motion.useEffect.ctx"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-speed]").forEach({
                        "Motion.useEffect.ctx": (el)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(el, {
                                yPercent: Number(el.dataset.speed) * 100,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: el.parentElement,
                                    scrub: true
                                }
                            });
                        }
                    }["Motion.useEffect.ctx"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-count]").forEach({
                        "Motion.useEffect.ctx": (el)=>{
                            const end = Number(el.dataset.count);
                            const o = {
                                v: 0
                            };
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(o, {
                                v: end,
                                duration: 2.4,
                                ease: "power3.out",
                                onUpdate: {
                                    "Motion.useEffect.ctx": ()=>el.textContent = Math.round(o.v).toLocaleString("en-IN")
                                }["Motion.useEffect.ctx"],
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top 90%"
                                }
                            });
                        }
                    }["Motion.useEffect.ctx"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-stagger]").forEach({
                        "Motion.useEffect.ctx": (group)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(group.children, {
                                opacity: 0,
                                y: 80,
                                rotateX: -18,
                                transformOrigin: "50% 100%",
                                duration: 1.4,
                                stagger: 0.14,
                                ease: "expo.out",
                                scrollTrigger: {
                                    trigger: group,
                                    start: "top 82%"
                                }
                            });
                        }
                    }["Motion.useEffect.ctx"]);
                    // the chant ticker leans with the scroll
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".ticker-track", {
                        xPercent: -50,
                        ease: "none",
                        repeat: -1,
                        duration: 38
                    });
                }
            }["Motion.useEffect.ctx"]);
            // cards tilt toward the cursor
            const tilts = [
                ...document.querySelectorAll("[data-tilt]")
            ];
            const onTilt = {
                "Motion.useEffect.onTilt": (e)=>{
                    const el = e.currentTarget;
                    const r = el.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
                    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
                    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(el, {
                        rotateY: x * 10,
                        rotateX: -y * 10,
                        duration: 0.6,
                        ease: "power2.out",
                        transformPerspective: 900
                    });
                }
            }["Motion.useEffect.onTilt"];
            const offTilt = {
                "Motion.useEffect.offTilt": (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(e.currentTarget, {
                        rotateY: 0,
                        rotateX: 0,
                        duration: 1,
                        ease: "elastic.out(1,.5)"
                    })
            }["Motion.useEffect.offTilt"];
            tilts.forEach({
                "Motion.useEffect": (el)=>{
                    el.addEventListener("pointermove", onTilt);
                    el.addEventListener("pointerleave", offTilt);
                }
            }["Motion.useEffect"]);
            // header state
            const header = document.querySelector(".header");
            const st = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                start: 80,
                onToggle: {
                    "Motion.useEffect.st": (s)=>header?.classList.toggle("is-scrolled", s.isActive)
                }["Motion.useEffect.st"]
            });
            return ({
                "Motion.useEffect": ()=>{
                    ctx.revert();
                    st.kill();
                    lenis?.destroy();
                    tilts.forEach({
                        "Motion.useEffect": (el)=>{
                            el.removeEventListener("pointermove", onTilt);
                            el.removeEventListener("pointerleave", offTilt);
                        }
                    }["Motion.useEffect"]);
                }
            })["Motion.useEffect"];
        }
    }["Motion.useEffect"], []);
    return null;
}
_s(Motion, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Motion;
var _c;
__turbopack_context__.k.register(_c, "Motion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/SoundToggle.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SoundToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bansuri$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bansuri.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function SoundToggle() {
    _s();
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SoundToggle.useEffect": ()=>{
            const engine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bansuri$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bansuri"])();
            let userMuted = false;
            const announce = {
                "SoundToggle.useEffect.announce": (v)=>{
                    setOn(v);
                    window.dispatchEvent(new CustomEvent("bansuri:state", {
                        detail: v
                    }));
                }
            }["SoundToggle.useEffect.announce"];
            const play = {
                "SoundToggle.useEffect.play": ()=>engine.start().then({
                        "SoundToggle.useEffect.play": ()=>announce(true)
                    }["SoundToggle.useEffect.play"]).catch({
                        "SoundToggle.useEffect.play": ()=>announce(false)
                    }["SoundToggle.useEffect.play"])
            }["SoundToggle.useEffect.play"];
            const first = {
                "SoundToggle.useEffect.first": (e)=>{
                    // a click on a sound button is handled by the toggle itself
                    if (e.target?.closest?.("[data-sound]")) return;
                    if (!userMuted && !engine.playing()) play();
                    off();
                }
            }["SoundToggle.useEffect.first"];
            const off = {
                "SoundToggle.useEffect.off": ()=>[
                        "pointerdown",
                        "keydown",
                        "touchstart"
                    ].forEach({
                        "SoundToggle.useEffect.off": (t)=>window.removeEventListener(t, first)
                    }["SoundToggle.useEffect.off"])
            }["SoundToggle.useEffect.off"];
            [
                "pointerdown",
                "keydown",
                "touchstart"
            ].forEach({
                "SoundToggle.useEffect": (t)=>window.addEventListener(t, first, {
                        passive: true
                    })
            }["SoundToggle.useEffect"]);
            const toggle = {
                "SoundToggle.useEffect.toggle": ()=>{
                    off();
                    if (engine.playing()) {
                        userMuted = true;
                        engine.stop();
                        announce(false);
                    } else {
                        userMuted = false;
                        play();
                    }
                }
            }["SoundToggle.useEffect.toggle"];
            // after the loader, settle the music beneath the page
            const settle = {
                "SoundToggle.useEffect.settle": ()=>setTimeout({
                        "SoundToggle.useEffect.settle": ()=>engine.fadeTo(0.55, 3)
                    }["SoundToggle.useEffect.settle"], 1200)
            }["SoundToggle.useEffect.settle"];
            window.addEventListener("bansuri:toggle", toggle);
            window.addEventListener("intro:done", settle);
            return ({
                "SoundToggle.useEffect": ()=>{
                    off();
                    window.removeEventListener("bansuri:toggle", toggle);
                    window.removeEventListener("intro:done", settle);
                }
            })["SoundToggle.useEffect"];
        }
    }["SoundToggle.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "data-sound": true,
        className: `sound-toggle${on ? " is-on" : ""}`,
        onClick: ()=>window.dispatchEvent(new Event("bansuri:toggle")),
        "aria-pressed": on,
        "aria-label": on ? "Pause bansuri music" : "Play bansuri music",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "eq",
                "aria-hidden": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/SoundToggle.tsx",
                        lineNumber: 44,
                        columnNumber: 40
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/SoundToggle.tsx",
                        lineNumber: 44,
                        columnNumber: 45
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/SoundToggle.tsx",
                        lineNumber: 44,
                        columnNumber: 50
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/SoundToggle.tsx",
                        lineNumber: 44,
                        columnNumber: 55
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SoundToggle.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: on ? "Bansuri" : "Play bansuri"
            }, void 0, false, {
                fileName: "[project]/components/SoundToggle.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SoundToggle.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s(SoundToggle, "CC006q69CTX/QT11CuGeUsnU7ys=");
_c = SoundToggle;
var _c;
__turbopack_context__.k.register(_c, "SoundToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/lib/bansuri.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/*
  A small bansuri, played live in the browser with the Web Audio API.
  A breathy flute voice (sine body + filtered breath noise, delayed vibrato,
  meend glides between notes) sings Raag Bhupali over a soft tanpura drone,
  all through a long temple-hall reverb.

  If a real recording is placed at /audio/bansuri.mp3 it is used instead.
  Browsers allow sound only after a tap or click, so start() must be called
  from a user gesture (or after one has happened).
*/ __turbopack_context__.s([
    "bansuri",
    ()=>bansuri,
    "createBansuri",
    ()=>createBansuri
]);
const SA = 293.66; // D4, a common bansuri tonic
// Bhupali: Sa Re Ga Pa Dha. Semitone offsets from Sa.
const S = 0, R = 2, G = 4, P = 7, D = 9, S2 = 12, R2 = 14, G2 = 16, D_ = -3, P_ = -5;
// [note, beats] — a slow, devotional alaap-like phrase that loops
const PHRASE = [
    [
        G,
        1.5
    ],
    [
        R,
        0.5
    ],
    [
        S,
        1
    ],
    [
        D_,
        1
    ],
    [
        S,
        2
    ],
    [
        R,
        0.75
    ],
    [
        G,
        0.75
    ],
    [
        P,
        1.5
    ],
    [
        G,
        0.5
    ],
    [
        R,
        0.5
    ],
    [
        G,
        2
    ],
    [
        P,
        1
    ],
    [
        D,
        1
    ],
    [
        S2,
        1.5
    ],
    [
        D,
        0.5
    ],
    [
        P,
        1
    ],
    [
        G,
        2
    ],
    [
        D,
        0.75
    ],
    [
        S2,
        0.75
    ],
    [
        R2,
        1
    ],
    [
        G2,
        1.5
    ],
    [
        R2,
        0.5
    ],
    [
        S2,
        1
    ],
    [
        D,
        1
    ],
    [
        P,
        2
    ],
    [
        G,
        1
    ],
    [
        P,
        0.5
    ],
    [
        G,
        0.5
    ],
    [
        R,
        1
    ],
    [
        S,
        1
    ],
    [
        D_,
        0.5
    ],
    [
        P_,
        0.5
    ],
    [
        D_,
        1
    ],
    [
        S,
        3
    ]
];
const BEAT = 0.62; // seconds
const hz = (semi)=>SA * Math.pow(2, semi / 12);
function createBansuri() {
    let ctx = null;
    let master = null;
    let timer = 0;
    let on = false;
    let audioEl = null;
    const reverb = (c)=>{
        const len = c.sampleRate * 4.5;
        const buf = c.createBuffer(2, len, c.sampleRate);
        for(let ch = 0; ch < 2; ch++){
            const d = buf.getChannelData(ch);
            for(let i = 0; i < len; i++)d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
        }
        const conv = c.createConvolver();
        conv.buffer = buf;
        return conv;
    };
    const noiseBuffer = (c)=>{
        const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
        const d = b.getChannelData(0);
        for(let i = 0; i < d.length; i++)d[i] = Math.random() * 2 - 1;
        return b;
    };
    const drone = (c, out)=>{
        // tanpura-like: Pa, Sa, Sa, low Sa, plucked in a slow cycle
        const notes = [
            hz(P_),
            hz(S),
            hz(S),
            hz(-12)
        ];
        let k = 0;
        const pluck = ()=>{
            if (!on || !ctx) return;
            const t = c.currentTime;
            const f = notes[k++ % notes.length];
            [
                1,
                2,
                3,
                4.01
            ].forEach((h, i)=>{
                const o = c.createOscillator();
                const g = c.createGain();
                o.frequency.value = f * h;
                g.gain.setValueAtTime(0, t);
                g.gain.linearRampToValueAtTime(0.05 / (i + 1.5), t + 0.08);
                g.gain.exponentialRampToValueAtTime(0.0008, t + 4.2);
                o.connect(g).connect(out);
                o.start(t);
                o.stop(t + 4.3);
            });
            window.setTimeout(pluck, 1150);
        };
        pluck();
    };
    const playPhrase = (c, out, noise, at)=>{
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
        osc.type = "sine";
        osc2.type = "triangle";
        h2.gain.value = 0.12;
        tone.type = "lowpass";
        tone.frequency.value = 2600;
        vib.frequency.value = 5.2;
        vibAmt.gain.value = 0;
        breath.buffer = noise;
        breath.loop = true;
        bp.type = "bandpass";
        bp.Q.value = 1.4;
        bAmp.gain.value = 0;
        vib.connect(vibAmt);
        vibAmt.connect(osc.frequency);
        vibAmt.connect(osc2.frequency);
        osc.connect(amp);
        osc2.connect(h2).connect(amp);
        breath.connect(bp).connect(bAmp).connect(amp);
        amp.connect(tone).connect(out);
        amp.gain.value = 0;
        let t = at;
        PHRASE.forEach(([n, beats], i)=>{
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
        [
            osc,
            osc2,
            vib,
            breath
        ].forEach((n)=>{
            n.start(at);
            n.stop(t + 1.5);
        });
        return t; // when the phrase ends
    };
    const loop = (c, out, noise, at)=>{
        const end = playPhrase(c, out, noise, at);
        const next = end + 1.6; // a breath between phrases
        timer = window.setTimeout(()=>on && loop(c, out, noise, next), (next - c.currentTime - 1) * 1000);
    };
    const fileExists = async ()=>{
        try {
            return (await fetch("/audio/bansuri.mp3", {
                method: "HEAD"
            })).ok;
        } catch  {
            return false;
        }
    };
    return {
        async start () {
            if (on) return;
            on = true;
            if (await fileExists()) {
                audioEl = audioEl ?? Object.assign(new Audio("/audio/bansuri.mp3"), {
                    loop: true,
                    volume: 0
                });
                await audioEl.play();
                const a = audioEl;
                let v = 0;
                const id = setInterval(()=>{
                    v = Math.min(0.7, v + 0.03);
                    a.volume = v;
                    if (v >= 0.7) clearInterval(id);
                }, 80);
                return;
            }
            ctx = ctx ?? new AudioContext();
            await ctx.resume();
            const c = ctx;
            master = c.createGain();
            master.gain.setValueAtTime(0, c.currentTime);
            master.gain.linearRampToValueAtTime(0.85, c.currentTime + 2.5);
            const wet = c.createGain();
            wet.gain.value = 0.55;
            const dry = c.createGain();
            dry.gain.value = 0.7;
            const verb = reverb(c);
            const bus = c.createGain();
            bus.connect(dry).connect(master);
            bus.connect(verb).connect(wet).connect(master);
            master.connect(c.destination);
            drone(c, bus);
            loop(c, bus, noiseBuffer(c), c.currentTime + 0.4);
        },
        fadeTo (v, secs = 1.5) {
            if (audioEl) {
                audioEl.volume = Math.max(0, Math.min(1, v * 0.7));
                return;
            }
            if (ctx && master) master.gain.setTargetAtTime(v * 0.85, ctx.currentTime, secs / 3);
        },
        stop () {
            on = false;
            clearTimeout(timer);
            audioEl?.pause();
            if (ctx && master) {
                const m = master;
                m.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
                setTimeout(()=>m.disconnect(), 1500);
                master = null;
            }
        },
        playing: ()=>on
    };
}
// one shared instance for the loader and the on-page sound toggle
let shared = null;
const bansuri = ()=>shared ??= createBansuri();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_02eb2dxz7ep9f._.js.map