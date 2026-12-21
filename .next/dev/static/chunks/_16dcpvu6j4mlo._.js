(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/Feather.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Feather
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$feather$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/feather.ts [app-client] (ecmascript)");
;
;
function Feather({ seed = 7, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `feather ${className ?? ""}`,
        "aria-hidden": true,
        dangerouslySetInnerHTML: {
            __html: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$feather$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featherSVG"])(seed, `i${seed}`)
        }
    }, void 0, false, {
        fileName: "[project]/components/Feather.tsx",
        lineNumber: 5,
        columnNumber: 10
    }, this);
}
_c = Feather;
var _c;
__turbopack_context__.k.register(_c, "Feather");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/FeatherField.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FeatherField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$feather$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/feather.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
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
            // rasterise a few feather variants once
            const sprites = [];
            const seeds = [
                7,
                19,
                42
            ];
            let ready = 0;
            seeds.forEach({
                "FeatherField.useEffect": (seed, i)=>{
                    const img = new Image();
                    img.onload = ({
                        "FeatherField.useEffect": ()=>{
                            const c = document.createElement("canvas");
                            c.width = 200 * 2;
                            c.height = 520 * 2;
                            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
                            sprites[i] = c;
                            ready++;
                        }
                    })["FeatherField.useEffect"];
                    img.src = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$feather$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featherDataURL"])(seed);
                }
            }["FeatherField.useEffect"]);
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
                    n.flip = 0.7 + Math.random() * 0.8;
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
                            const fw = f.size * 0.385, fh = f.size;
                            ctx.save();
                            ctx.translate(f.x, f.y);
                            ctx.rotate(f.rot + Math.sin(t * 0.6 + f.phase) * 0.18);
                            ctx.scale(0.35 + 0.65 * Math.abs(turn), 1);
                            ctx.globalAlpha = 0.35 + f.z * 0.6;
                            if (f.z < 0.35) ctx.filter = `blur(${(0.35 - f.z) * 8}px)`;
                            ctx.drawImage(sp, -fw / 2, -fh * 0.3, fw, fh);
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
        lineNumber: 183,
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
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Feather$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Feather.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Intro() {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const tlRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [gone, setGone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Intro.useEffect": ()=>{
            const done = {
                "Intro.useEffect.done": ()=>{
                    sessionStorage.setItem("laadli-intro", "1");
                    document.documentElement.classList.remove("is-intro");
                    window.dispatchEvent(new Event("intro:done"));
                    setGone(true);
                }
            }["Intro.useEffect.done"];
            if (sessionStorage.getItem("laadli-intro") || location.search.includes("nointro") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
                done();
                return;
            }
            document.documentElement.classList.add("is-intro");
            const q = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.selector(root);
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                onComplete: done
            });
            tlRef.current = tl;
            tl.from(q(".intro-bar--top"), {
                yPercent: -100,
                duration: 0.9,
                ease: "expo.out"
            }, 0).from(q(".intro-bar--bottom"), {
                yPercent: 100,
                duration: 0.9,
                ease: "expo.out"
            }, 0).fromTo(q(".intro-feather"), {
                x: "-60vw",
                y: "30vh",
                rotate: -70,
                opacity: 0
            }, {
                x: "0vw",
                y: "0vh",
                rotate: 12,
                opacity: 1,
                duration: 2,
                ease: "power3.out"
            }, 0.2).from(q(".intro-chant span"), {
                opacity: 0,
                y: 18,
                filter: "blur(8px)",
                stagger: 0.12,
                duration: 0.9,
                ease: "power2.out"
            }, 0.5).from(q(".intro-presents"), {
                opacity: 0,
                letterSpacing: "0.9em",
                duration: 1.2,
                ease: "power2.out"
            }, 1.1).from(q(".intro-title"), {
                opacity: 0,
                scale: 1.12,
                filter: "blur(14px)",
                duration: 1.3,
                ease: "power3.out"
            }, 1.4).from(q(".intro-line"), {
                scaleX: 0,
                duration: 1,
                ease: "power2.inOut"
            }, 1.7).to(q(".intro-stage"), {
                opacity: 0,
                scale: 0.96,
                filter: "blur(6px)",
                duration: 0.8,
                ease: "power2.in"
            }, 3.4).to(q(".intro-bar--top"), {
                yPercent: -100,
                duration: 1.2,
                ease: "expo.inOut"
            }, 3.9).to(q(".intro-bar--bottom"), {
                yPercent: 100,
                duration: 1.2,
                ease: "expo.inOut"
            }, 3.9).to(q(".intro-shade"), {
                opacity: 0,
                duration: 1.1,
                ease: "power1.inOut"
            }, 3.8);
            const skip = {
                "Intro.useEffect.skip": ()=>tl.progress(1)
            }["Intro.useEffect.skip"];
            window.addEventListener("keydown", skip, {
                once: true
            });
            return ({
                "Intro.useEffect": ()=>{
                    window.removeEventListener("keydown", skip);
                    tl.kill();
                }
            })["Intro.useEffect"];
        }
    }["Intro.useEffect"], []);
    if (gone) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "intro",
        ref: root,
        onClick: ()=>tlRef.current?.progress(1),
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-shade"
            }, void 0, false, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-bar intro-bar--top"
            }, void 0, false, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-bar intro-bar--bottom"
            }, void 0, false, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "intro-feather",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Feather$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            seed: 11
                        }, void 0, false, {
                            fileName: "[project]/components/Intro.tsx",
                            lineNumber: 58,
                            columnNumber: 40
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "intro-chant",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "हरे"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 59,
                                columnNumber: 36
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "कृष्ण"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 59,
                                columnNumber: 53
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "·"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 59,
                                columnNumber: 72
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "हरे"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 59,
                                columnNumber: 87
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "राम"
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 59,
                                columnNumber: 104
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "intro-presents",
                        children: "Laadli Group presents"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "intro-title",
                        children: [
                            "Where dreams",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 61,
                                columnNumber: 49
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "come home."
                            }, void 0, false, {
                                fileName: "[project]/components/Intro.tsx",
                                lineNumber: 61,
                                columnNumber: 55
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "intro-line"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "intro-skip",
                        children: "Click to skip"
                    }, void 0, false, {
                        fileName: "[project]/components/Intro.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Intro.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Intro.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_s(Intro, "aZzhkGn4CcC+8aEXJn5qsXKBWXw=");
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
                        x: 160,
                        rotate: 40
                    });
                    const heroIn = {
                        "Motion.useEffect.ctx.heroIn": ()=>{
                            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                                defaults: {
                                    ease: "expo.out"
                                }
                            });
                            tl.fromTo(".hero-arch path", {
                                strokeDashoffset: 1
                            }, {
                                strokeDashoffset: 0,
                                duration: 2.4,
                                ease: "power2.inOut"
                            }, 0).fromTo(".hero-photo", {
                                clipPath: "inset(100% 0 0 0 round 300px 300px 0 0)"
                            }, {
                                clipPath: "inset(0% 0 0 0 round 300px 300px 0 0)",
                                duration: 2,
                                ease: "expo.inOut"
                            }, 0.1).to(".hero-photo img", {
                                scale: 1,
                                filter: "brightness(1) saturate(1)",
                                duration: 3.2,
                                ease: "power2.out"
                            }, 0.3).to(".hero [data-split] .w", {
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
}),"[project]/lib/feather.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "featherDataURL",
    ()=>featherDataURL,
    "featherSVG",
    ()=>featherSVG
]);
/*
  Mor pankh (peacock feather) generator.
  One procedural SVG is used everywhere: inline as decor, and rasterised
  once into a sprite for the canvas field of drifting feathers.
  viewBox is 0 0 200 520 — the eye sits near the top, the quill runs down.
*/ function rng(seed) {
    let s = seed;
    return ()=>{
        s = s * 16807 % 2147483647;
        return (s - 1) / 2147483646;
    };
}
function featherSVG(seed = 7, id = "f") {
    const r = rng(seed);
    const barbs = [];
    // quill: gentle S-curve from the base (100,515) to the tip (102,26)
    const qx = (t)=>100 + Math.sin(t * Math.PI * 1.1) * 6;
    const qy = (t)=>515 - t * 489;
    for(let i = 0; i < 150; i++){
        const t = 0.08 + i / 150 * 0.9;
        const x = qx(t);
        const y = qy(t);
        // fullest around the eye, wispy and sparse near the base
        const spread = Math.sin(Math.min(1, t * 1.08) * Math.PI) ** 0.7;
        const len = 18 + spread * 82 + r() * 12;
        for (const side of [
            -1,
            1
        ]){
            const ang = (-0.55 - (1 - t) * 0.35 + (r() - 0.5) * 0.12) * Math.PI * 0.5;
            const ex = x + side * Math.cos(ang) * len;
            const ey = y + Math.sin(ang) * len;
            const cx = x + side * len * 0.45;
            const cy = y - len * 0.05;
            const hue = t > 0.55 ? `url(#${id}-gu)` : `url(#${id}-gl)`;
            barbs.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${hue}" stroke-width="${(0.6 + r() * 0.7).toFixed(2)}" opacity="${(0.45 + spread * 0.5).toFixed(2)}"/>`);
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
function featherDataURL(seed = 7) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(featherSVG(seed, "s" + seed));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_16dcpvu6j4mlo._.js.map