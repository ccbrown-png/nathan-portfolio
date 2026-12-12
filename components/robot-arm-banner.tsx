"use client";

import { useEffect, useId, useRef } from "react";

/* ===================== EDIT THESE ===================== */
export const CONFIG = {
  // Scene coordinates are in viewBox units. The banner shows the `view` window
  // scaled to its height, and the belts run out past both sides to fill the width.
  view: { x: 180, y: 130, w: 1000, h: 730 },
  beltReach: 9000, // how far the belts run past the view, both ways
  boxW: 100, // box width
  boxH: 93, // box height
  speed: 110, // belt speed, units per second
  cycle: 10, // seconds between boxes (one pick per cycle)
  colors: { bg: "#1e1c19", ink: "#ebe6dc", line: "#1e1c19", tape: "#8c8576", stripe: "#4a463f" }, // warm charcoal, matches the site palette
  lowerBelt: { y: 750, h: 95 }, // boxes travel left
  upperBelt: { x: 917, y: 490, h: 55 }, // boxes travel right, starting at x
  pickX: 770, // left edge of box where the arm grabs it
  dropX: 960, // left edge of box where the arm sets it down
  shoulder: { x: 465, y: 520 },
  upperArm: 330,
  forearm: 330,
  wrist: 70,
  stillFrame: 1.3, // seconds after a pick to freeze on for reduced motion (box mid-carry)
};
/* ====================================================== */

const NS = "http://www.w3.org/2000/svg";
const STRIPE = 44;

export default function RobotArmBanner() {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const beltsRef = useRef<SVGGElement>(null);
  const robotRef = useRef<SVGGElement>(null);
  const boxesRef = useRef<SVGGElement>(null);
  const lowerPatRef = useRef<SVGPatternElement>(null);
  const upperPatRef = useRef<SVGPatternElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, beltsL = beltsRef.current, R = robotRef.current, boxLayer = boxesRef.current;
    const lowerPat = lowerPatRef.current, upperPat = upperPatRef.current;
    if (!wrap || !beltsL || !R || !boxLayer || !lowerPat || !upperPat) return;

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

    const left = C.view.x - C.beltReach, right = C.view.x + C.view.w + C.beltReach;

    /* ---------- belts ---------- */
    const drawBelt = (x: number, y: number, h: number, patId: string) => {
      const g = el("g", {}, beltsL);
      el("rect", { x, y, width: right - x, height: h, fill: C.colors.ink }, g);
      el("rect", { x, y: y + 8, width: right - x, height: h - 16, fill: `url(#${patId})` }, g);
    };
    drawBelt(left, C.lowerBelt.y, C.lowerBelt.h, lowerPat.id);
    drawBelt(C.upperBelt.x, C.upperBelt.y, C.upperBelt.h, upperPat.id);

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
      const ang = a - b;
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
    const startX = right; // boxes enter far off the right edge
    const travel = (startX - C.pickX) / C.speed; // seconds on lower belt
    const RELEASE = 2.5; // seconds after pick when box is let go
    const exitTime = (right - C.dropX) / C.speed; // seconds on upper belt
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

    /* ---------- boxes ---------- */
    const pool = new Map<number, SVGGElement>();
    const boxNode = (i: number) => {
      const existing = pool.get(i);
      if (existing) return existing;
      const g = el("g", {}, boxLayer);
      el("rect", { fill: C.colors.ink, stroke: C.colors.line, "stroke-width": 3, rx: 3 }, g);
      el("rect", { fill: C.colors.tape }, g);
      pool.set(i, g);
      return g;
    };
    const dropBox = (i: number) => {
      pool.get(i)?.remove();
      pool.delete(i);
    };
    const placeBox = (g: SVGGElement, x: number, y: number) => {
      const [body, tape] = Array.from(g.children);
      set(body, { x, y, width: C.boxW, height: C.boxH });
      set(tape, { x: x + C.boxW / 2 - 7, y, width: 14, height: C.boxH * 0.28 });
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
      return x > right ? null : { x, y: upperTop };
    };

    const render = (t: number) => {
      lowerPat.setAttribute("patternTransform", `translate(${(-C.speed * t) % STRIPE},0) skewX(-35)`);
      upperPat.setAttribute("patternTransform", `translate(${(C.speed * t) % STRIPE},0) skewX(-35)`);
      // arm follows the nearest pick
      const k = Math.round((t + 1.4 - 4.0) / C.cycle + 0.5);
      let u = t - k * C.cycle;
      if (u < -1.4) u = t - (k - 1) * C.cycle;
      drawArm(tipAt(u), !(u > 0.15 && u < RELEASE - 0.2));
      // every box that can be on either belt right now
      const lo = Math.floor((t - RELEASE - exitTime) / C.cycle) - 1;
      const hi = Math.ceil((t + travel) / C.cycle) + 1;
      for (const i of Array.from(pool.keys())) if (i < lo || i > hi) dropBox(i);
      for (let i = lo; i <= hi; i++) {
        const st = boxState(i, t);
        if (st) placeBox(boxNode(i), st.x, st.y);
        else if (pool.has(i)) dropBox(i);
      }
    };

    /* ---------- loop: runs only while on screen and motion is allowed ---------- */
    // Start in steady state (both belts full) with a box about to be picked.
    const warm = Math.ceil((travel + exitTime + RELEASE) / C.cycle) * C.cycle;
    let t = warm - 0.5;
    let raf = 0;
    let last = 0;
    let visible = false;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const frame = (now: number) => {
      t += Math.min((now - last) / 1000, 0.1);
      last = now;
      render(t);
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (mq.matches) {
        render(warm + C.stillFrame);
        return;
      }
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    render(mq.matches ? warm + C.stillFrame : t);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(wrap);
    mq.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mq.removeEventListener("change", update);
      for (const layer of [beltsL, R, boxLayer]) layer.replaceChildren();
    };
  }, []);

  const { view, colors } = CONFIG;
  const stripes = (ref: React.RefObject<SVGPatternElement | null>, id: string) => (
    <pattern ref={ref} id={id} width={STRIPE} height={STRIPE} patternUnits="userSpaceOnUse">
      <rect width={STRIPE} height={STRIPE} fill={colors.stripe} />
      <rect width={STRIPE / 2} height={STRIPE} fill={colors.ink} />
    </pattern>
  );

  return (
    <div ref={wrapRef} aria-hidden="true" className="h-[110px] w-full overflow-hidden md:h-[160px]" style={{ background: colors.bg }}>
      <svg
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
        className="pointer-events-none block h-full w-full select-none"
        style={{ overflow: "visible" }}
      >
        <defs>
          {stripes(lowerPatRef, `${uid}-stripesL`)}
          {stripes(upperPatRef, `${uid}-stripesU`)}
        </defs>
        <g ref={beltsRef} />
        <g ref={robotRef} />
        <g ref={boxesRef} />
      </svg>
    </div>
  );
}
