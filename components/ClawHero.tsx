"use client";

import { useEffect, useId, useRef } from "react";
import { useRouter } from "next/navigation";

/* ===================== EDIT THESE ===================== */
export const CONFIG = {
  sceneW: 1920, // scene width  (viewBox units; the SVG scales to fill the hero width)
  sceneH: 904, // scene height
  boxW: 100, // box width  (px in the 1920x904 scene)
  boxH: 93, // box height
  hitPad: 24, // extra clickable area around each box
  speed: 133, // belt speed, px per second
  cycle: 9, // seconds between boxes (one pick per cycle)
  hoverSlowdown: 0.2, // scene runs at this speed while a box is hovered / focused / tapped
  colors: { bg: "#1e1c19", ink: "#ebe6dc", line: "#1e1c19", tape: "#8c8576", label: "#ffd24a", stripe: "#4a463f" }, // warm charcoal, matches the site palette
  lowerBelt: { x: 0, y: 750, w: 1920, h: 95 }, // boxes travel left
  upperBelt: { x: 917, y: 490, w: 1003, h: 55 }, // boxes travel right
  pickX: 770, // left edge of box where the arm grabs it
  dropX: 960, // left edge of box where the arm sets it down
  shoulder: { x: 465, y: 520 },
  upperArm: 330,
  forearm: 330,
  wrist: 70,
  // Projects are not listed here: they come from /content/projects
  // (in `order`), passed in via the `projects` prop.
};
/* ====================================================== */

export type ClawProject = { title: string; url: string };

const NS = "http://www.w3.org/2000/svg";
const STRIPE = 44;

type BoxG = SVGGElement & { _pos?: { x: number; y: number } };
type Focus = { i: number; p: ClawProject } | null;

export default function ClawHero({ projects }: { projects: ClawProject[] }) {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;

  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const beltsRef = useRef<SVGGElement>(null);
  const robotRef = useRef<SVGGElement>(null);
  const boxesRef = useRef<SVGGElement>(null);
  const labelRef = useRef<SVGGElement>(null);
  const lowerPatRef = useRef<SVGPatternElement>(null);
  const upperPatRef = useRef<SVGPatternElement>(null);

  useEffect(() => {
    const svg = svgRef.current, beltsL = beltsRef.current, R = robotRef.current;
    const boxLayer = boxesRef.current, L = labelRef.current;
    const lowerPat = lowerPatRef.current, upperPat = upperPatRef.current;
    if (!svg || !beltsL || !R || !boxLayer || !L || !lowerPat || !upperPat || projects.length === 0) return;

    const C = CONFIG;
    const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, parent?: Element) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, String(attrs[k]));
      if (parent) parent.appendChild(n);
      return n;
    };
    const set = (n: Element, attrs: Record<string, string | number>) => {
      for (const k in attrs) n.setAttribute(k, String(attrs[k]));
    };
    for (const p of projects) routerRef.current.prefetch(p.url);

    /* ---------- belts ---------- */
    const drawBelt = (b: typeof C.lowerBelt, patId: string) => {
      const g = el("g", {}, beltsL);
      el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, fill: C.colors.ink }, g);
      el("rect", { x: b.x, y: b.y + 8, width: b.w, height: b.h - 16, fill: `url(#${patId})` }, g);
    };
    drawBelt(C.lowerBelt, lowerPat.id);
    drawBelt(C.upperBelt, upperPat.id);

    /* ---------- robot (static base + live arm) ---------- */
    const S = C.shoulder, ink = C.colors.ink, line = C.colors.line;
    const solid = (extra: Record<string, string | number>, sw = 3) => ({ fill: ink, stroke: line, "stroke-width": sw, ...extra });
    el("rect", solid({ x: 255, y: 650, width: 80, height: 100, rx: 6 }), R); // controller
    el("path", { d: "M300 650 C 290 560, 360 540, 400 560", fill: "none", stroke: ink, "stroke-width": 6 }, R); // cable
    el("rect", solid({ x: 330, y: 705, width: 220, height: 45, rx: 4 }), R); // plinth
    el("rect", solid({ x: 360, y: 640, width: 200, height: 70, rx: 6 }), R); // turret
    el("path", solid({ d: `M${S.x - 55} 645 L${S.x - 45} ${S.y} L${S.x + 45} ${S.y} L${S.x + 55} 645 Z` }), R); // pedestal
    const armG = el("g", {}, R);
    const upper = el("line", { stroke: ink, "stroke-width": 76, "stroke-linecap": "round" }, armG);
    const upperSlot = el("line", { stroke: line, "stroke-width": 14, "stroke-linecap": "round" }, armG);
    const fore = el("line", { stroke: ink, "stroke-width": 54, "stroke-linecap": "round" }, armG);
    const elbowJ = el("circle", solid({ r: 34 }, 4), armG);
    el("circle", solid({ cx: S.x, cy: S.y, r: 62 }, 4), armG);
    el("circle", solid({ cx: S.x, cy: S.y, r: 30 }, 4), armG);
    const wristR = el("rect", solid({ width: 36, rx: 6 }), armG);
    const palm = el("rect", solid({ height: 16, rx: 4 }), armG);
    const fingL = el("rect", solid({ width: 12, height: 58, rx: 4 }), armG);
    const fingR = el("rect", solid({ width: 12, height: 58, rx: 4 }), armG);

    const ik = (tx: number, ty: number) => {
      // 2-link IK, elbow-up
      const L1 = C.upperArm, L2 = C.forearm;
      const dx = tx - S.x, dy = ty - S.y;
      const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1), L1 + L2 - 1);
      const a = Math.atan2(dy, dx);
      const b = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
      const ang = a - b; // minus = elbow up/back
      return { x: S.x + L1 * Math.cos(ang), y: S.y + L1 * Math.sin(ang) };
    };

    const drawArm = (tip: { x: number; y: number }, open: boolean) => {
      const w = { x: tip.x, y: tip.y - C.wrist };
      const e = ik(w.x, w.y);
      set(upper, { x1: S.x, y1: S.y, x2: e.x, y2: e.y });
      set(upperSlot, {
        x1: S.x + (e.x - S.x) * 0.3, y1: S.y + (e.y - S.y) * 0.3,
        x2: S.x + (e.x - S.x) * 0.7, y2: S.y + (e.y - S.y) * 0.7,
      });
      set(fore, { x1: e.x, y1: e.y, x2: w.x, y2: w.y });
      set(elbowJ, { cx: e.x, cy: e.y });
      set(wristR, { x: w.x - 18, y: w.y - 6, height: C.wrist - 20 });
      const pw = C.boxW + 40, py = tip.y - 22;
      set(palm, { x: tip.x - pw / 2, y: py, width: pw });
      const half = open ? C.boxW / 2 + 18 : C.boxW / 2 + 2;
      set(fingL, { x: tip.x - half - 12, y: py + 6 });
      set(fingR, { x: tip.x + half, y: py + 6 });
    };

    /* ---------- choreography (all derived from CONFIG) ---------- */
    const lowerTop = C.lowerBelt.y - C.boxH;
    const upperTop = C.upperBelt.y - C.boxH;
    const startX = C.sceneW + 20;
    const travel = (startX - C.pickX) / C.speed; // seconds on lower belt
    const RELEASE = 2.5; // seconds after pick when box is let go
    const pc = C.pickX + C.boxW / 2, dc = C.dropX + C.boxW / 2;
    const rest = { x: 560, y: 260 };
    const K: [number, number, number][] = [
      // [time relative to pick, x, y]
      [-1.4, rest.x, rest.y], [-0.6, pc, lowerTop - 160], [0, pc, lowerTop], [0.3, pc, lowerTop],
      [0.8, pc, lowerTop - 170], [1.8, dc, upperTop - 140], [2.2, dc, upperTop], [RELEASE, dc, upperTop],
      [2.9, dc, upperTop - 140], [4.0, rest.x, rest.y],
    ];
    const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const tipAt = (u: number) => {
      if (u <= K[0][0] || u >= K[K.length - 1][0]) return { x: K[0][1], y: K[0][2] };
      for (let i = 0; i < K.length - 1; i++) {
        const [t0, x0, y0] = K[i], [t1, x1, y1] = K[i + 1];
        if (u >= t0 && u <= t1) {
          const e = ease((u - t0) / (t1 - t0));
          return { x: x0 + (x1 - x0) * e, y: y0 + (y1 - y0) * e };
        }
      }
      return { x: K[0][1], y: K[0][2] };
    };

    /* ---------- boxes (each box IS the button) ---------- */
    const pool = new Map<number, BoxG>();
    let hovered: Focus = null; // mouse hover or keyboard focus
    let armed: Focus = null; // touch: first tap arms (shows label), second tap opens
    let lastPointer = "mouse";
    const active = () => armed ?? hovered;
    const go = (p: ClawProject) => routerRef.current.push(p.url);

    const onSvgPointerDown = (ev: PointerEvent) => {
      lastPointer = ev.pointerType;
      // a tap that misses every box disarms
      if (ev.pointerType === "touch" && !(ev.target as Element).closest?.(".claw-box")) armed = null;
    };
    svg.addEventListener("pointerdown", onSvgPointerDown);

    const boxNode = (i: number) => {
      const existing = pool.get(i);
      if (existing) return existing;
      const n = projects.length;
      const p = projects[((i % n) + n) % n];
      const g = el("g", { class: "claw-box", tabindex: 0, role: "link", "aria-label": `Open ${p.title}` }, boxLayer) as BoxG;
      el("rect", { fill: "transparent" }, g);
      el("rect", { class: "claw-box-body", fill: C.colors.ink, stroke: C.colors.line, "stroke-width": 3, rx: 3 }, g);
      el("rect", { fill: C.colors.tape }, g);
      g.addEventListener("click", () => {
        if (lastPointer !== "touch") return go(p);
        if (armed?.i === i) go(p);
        else armed = { i, p };
      });
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          go(p);
        }
      });
      g.addEventListener("pointerenter", (ev) => {
        if (ev.pointerType === "mouse") hovered = { i, p };
      });
      g.addEventListener("pointerleave", (ev) => {
        if (ev.pointerType === "mouse" && hovered?.i === i) hovered = null;
      });
      g.addEventListener("focus", () => {
        if (lastPointer !== "touch" || !armed) hovered = { i, p };
      });
      g.addEventListener("blur", () => {
        if (hovered?.i === i) hovered = null;
      });
      pool.set(i, g);
      return g;
    };
    const dropBox = (i: number) => {
      pool.get(i)?.remove();
      pool.delete(i);
      if (hovered?.i === i) hovered = null;
      if (armed?.i === i) armed = null;
    };
    const placeBox = (g: BoxG, x: number, y: number) => {
      const pad = C.hitPad;
      const [hit, body, tape] = Array.from(g.children);
      set(hit, { x: x - pad, y: y - pad, width: C.boxW + pad * 2, height: C.boxH + pad * 2 });
      set(body, { x, y, width: C.boxW, height: C.boxH });
      set(tape, { x: x + C.boxW / 2 - 7, y, width: 14, height: C.boxH * 0.28 });
      g._pos = { x, y };
    };
    const boxState = (i: number, t: number) => {
      const P = i * C.cycle, s = P - travel;
      if (t < s) return null;
      if (t < P) return { x: startX - C.speed * (t - s), y: lowerTop };
      if (t < P + RELEASE) {
        const tip = tipAt(t - P);
        return { x: tip.x - C.boxW / 2, y: tip.y };
      }
      const x = C.dropX + C.speed * (t - P - RELEASE);
      return x > C.sceneW + 10 ? null : { x, y: upperTop };
    };

    /* ---------- label ---------- */
    const drawLabel = () => {
      L.replaceChildren();
      const a = active();
      const pos = a && pool.get(a.i)?._pos;
      if (!a || !pos) return;
      const cx = pos.x + C.boxW / 2;
      const txt = el("text", {
        x: cx, y: pos.y - 30, "text-anchor": "middle", "font-size": 26,
        "font-family": "ui-monospace,Menlo,monospace", fill: C.colors.bg,
      }, L);
      txt.textContent = a.p.title;
      const bb = txt.getBBox();
      // keep the tag inside the scene horizontally
      const shift = Math.max(0, 14 - bb.x) - Math.max(0, bb.x + bb.width + 14 - C.sceneW);
      if (shift) txt.setAttribute("x", String(cx + shift));
      const bg = el("rect", { x: bb.x + shift - 14, y: bb.y - 8, width: bb.width + 28, height: bb.height + 16, rx: 6, fill: C.colors.label });
      L.insertBefore(bg, txt);
      const by = bb.y + bb.height + 8;
      el("path", { d: `M${cx - 9} ${by} L${cx + 9} ${by} L${cx} ${by + 12}Z`, fill: C.colors.label }, L);
    };

    /* ---------- loop ---------- */
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = mq.matches;
    const onMq = () => (reduce = mq.matches);
    mq.addEventListener("change", onMq);

    let t = travel - 0.5; // start with a box nearly at the arm
    let last = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!reduce) t += dt * (active() ? C.hoverSlowdown : 1);
      lowerPat.setAttribute("patternTransform", `translate(${(-C.speed * t) % STRIPE},0) skewX(-35)`);
      upperPat.setAttribute("patternTransform", `translate(${(C.speed * t) % STRIPE},0) skewX(-35)`);
      // arm follows the nearest pick
      const k = Math.round((t + 1.4 - 4.0) / C.cycle + 0.5); // index of active/next pick
      let u = t - k * C.cycle;
      if (u < -1.4) u = t - (k - 1) * C.cycle;
      drawArm(tipAt(u), !(u > 0.15 && u < RELEASE - 0.2));
      // boxes
      const lo = Math.floor(t / C.cycle) - 2, hi = Math.ceil((t + travel) / C.cycle) + 1;
      for (const i of Array.from(pool.keys())) if (i < lo || i > hi) dropBox(i);
      for (let i = lo; i <= hi; i++) {
        const st = boxState(i, t);
        if (st) placeBox(boxNode(i), st.x, st.y);
        else if (pool.has(i)) dropBox(i);
      }
      drawLabel();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onMq);
      svg.removeEventListener("pointerdown", onSvgPointerDown);
      for (const layer of [beltsL, R, boxLayer, L]) layer.replaceChildren();
    };
  }, [projects]);

  const { sceneW, sceneH, colors } = CONFIG;
  const stripes = (ref: React.RefObject<SVGPatternElement | null>, id: string) => (
    <pattern ref={ref} id={id} width={STRIPE} height={STRIPE} patternUnits="userSpaceOnUse">
      <rect width={STRIPE} height={STRIPE} fill={colors.stripe} />
      <rect width={STRIPE / 2} height={STRIPE} fill={colors.ink} />
    </pattern>
  );

  return (
    <div className="w-full" style={{ background: colors.bg }}>
      <style>{`
        .claw-box{cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
        .claw-box:focus-visible .claw-box-body{stroke:${colors.label};stroke-width:4}
      `}</style>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${sceneW} ${sceneH}`}
        className="block h-auto w-full select-none"
        role="group"
        aria-label="Robot arm moving project boxes. Select a box to open a project."
      >
        <defs>
          {stripes(lowerPatRef, `${uid}-stripesL`)}
          {stripes(upperPatRef, `${uid}-stripesU`)}
        </defs>
        <rect width={sceneW} height={sceneH} fill={colors.bg} />
        <g ref={beltsRef} />
        <g ref={robotRef} />
        <g ref={boxesRef} />
        <g ref={labelRef} pointerEvents="none" />
      </svg>
    </div>
  );
}
