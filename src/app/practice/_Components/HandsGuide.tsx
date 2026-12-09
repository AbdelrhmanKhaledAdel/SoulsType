"use client";

import { useId } from "react";

/* ------------------------------------------------------------------ */
/*  Types & key → finger mapping                                       */
/* ------------------------------------------------------------------ */

export type FingerId =
  | "lp" | "lr" | "lm" | "li" | "lt"
  | "rt" | "ri" | "rm" | "rr" | "rp";

export const FINGER_NAMES: Record<FingerId, string> = {
  lp: "Left pinky",
  lr: "Left ring",
  lm: "Left middle",
  li: "Left index",
  lt: "Left thumb",
  rt: "Right thumb",
  ri: "Right index",
  rm: "Right middle",
  rr: "Right ring",
  rp: "Right pinky",
};

const KEY_MAP: Record<FingerId, string> = {
  lp: "`1qaz",
  lr: "2wsx",
  lm: "3edc",
  li: "45rtfgvb",
  lt: "",
  rt: " ",
  ri: "67yuhjnm",
  rm: "8ik,",
  rr: "9ol.",
  rp: "0p;/-=[]'\\",
};

/** Returns which finger should press a given key (e.g. "f" → "li"). */
export function fingerForKey(key: string): FingerId | null {
  if (key.length !== 1) return null;
  const k = key.toLowerCase();
  for (const id of Object.keys(KEY_MAP) as FingerId[]) {
    if (KEY_MAP[id].includes(k)) return id;
  }
  return null;
}

const HOME_ROW: Record<string, string> = {
  lp: "A", lr: "S", lm: "D", li: "F",
  ri: "J", rm: "K", rr: "L", rp: ";",
};

// ---- geometry:start -------------------------------------------------
/*
  Hand geometry (left hand, back of the hand, fingers up).
  Fingers and thumb are generated from a centre-line + a width profile,
  so they taper naturally and swell slightly at the joints.
*/

type Pt = [number, number];
type Joint = [number, number]; // [position 0..1, extra half-width]

const R = (deg: number) => (deg * Math.PI) / 180;

const bez = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => {
  const a = (1 - t) ** 2;
  const b = 2 * (1 - t) * t;
  const c = t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0],
    a * p0[1] + b * p1[1] + c * p2[1],
  ];
};

const dbez = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => [
  2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]),
  2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]),
];

const widthAt = (s: number, wb: number, wt: number, joints: Joint[]) => {
  let w = wb + (wt - wb) * s;
  for (const [c, a] of joints) w += a * Math.exp(-(((s - c) / 0.055) ** 2));
  return w;
};

const f1 = (n: number) => n.toFixed(1);

function outline(
  p0: Pt, p1: Pt, p2: Pt,
  wb: number, wt: number, joints: Joint[],
  n: number, ext: number,
) {
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const [x, y] = bez(p0, p1, p2, t);
    let [dx, dy] = dbez(p0, p1, p2, t);
    const m = Math.hypot(dx, dy);
    dx /= m; dy /= m;
    const nx = -dy, ny = dx;
    const w = widthAt(Math.max(0, (t - ext) / (1 - ext)), wb, wt, joints);
    left.push([x + nx * w, y + ny * w]);
    right.push([x - nx * w, y - ny * w]);
  }
  const [x, y] = bez(p0, p1, p2, 1);
  let [dx, dy] = dbez(p0, p1, p2, 1);
  const m = Math.hypot(dx, dy);
  dx /= m; dy /= m;
  const nx = -dy, ny = dx;
  const w = widthAt(1, wb, wt, joints);
  const cap: Pt[] = [];
  for (let k = 1; k < 12; k++) {
    const a = (Math.PI * k) / 12;
    cap.push([
      x + nx * w * Math.cos(a) + dx * w * 0.95 * Math.sin(a),
      y + ny * w * Math.cos(a) + dy * w * 0.95 * Math.sin(a),
    ]);
  }
  const pts = [...left, ...cap, ...right.reverse()];
  const d = "M" + pts.map(([px, py]) => `${f1(px)},${f1(py)}`).join(" L") + " Z";
  return { d, dx, dy };
}

type Nail = { x: number; y: number; w: number; ang: number };
type Digit = {
  short: string; // p r m i t
  d: string;
  creases: string[];
  highlight: string;
  nail: Nail;
  /** y range where the active colour fades out into the palm */
  fade: [number, number];
};

const EXT = 42; // fingers extend this far into the palm so they merge with it
const FINGER_JOINTS: Joint[] = [[0.34, 0.9], [0.66, 0.8]];
const THUMB_JOINTS: Joint[] = [[0.3, 1.2], [0.62, 0.9]];

const FINGER_DEFS = [
  { short: "p", b: [58, 246] as Pt, L: 104, rot: -10, wb: 12.5, wt: 9.6 },
  { short: "r", b: [92, 232] as Pt, L: 134, rot: -4, wb: 14.2, wt: 10.8 },
  { short: "m", b: [126, 228] as Pt, L: 146, rot: 0, wb: 14.8, wt: 11.2 },
  { short: "i", b: [160, 234] as Pt, L: 130, rot: 4.5, wb: 14.6, wt: 11.0 },
];

function buildFinger(def: (typeof FINGER_DEFS)[number]): Digit {
  const a = R(def.rot);
  const [bx, by] = def.b;
  const tip: Pt = [bx + def.L * Math.sin(a), by - def.L * Math.cos(a)];
  const start: Pt = [bx - EXT * Math.sin(a), by + EXT * Math.cos(a)];
  const mid: Pt = [(start[0] + tip[0]) / 2, (start[1] + tip[1]) / 2];
  const ext = EXT / (def.L + EXT);
  const { d, dx, dy } = outline(start, mid, tip, def.wb, def.wt, FINGER_JOINTS, 44, ext);

  const at = (v: number) => bez(start, mid, tip, ext + (1 - ext) * v);

  const creases = [0.34, 0.66].map((v) => {
    const [x, y] = at(v);
    const nx = -dy, ny = dx;
    const w = widthAt(v, def.wb, def.wt, FINGER_JOINTS) * 0.62;
    return `M${f1(x + nx * w)},${f1(y + ny * w)} Q${f1(x + dx * 2.5)},${f1(y + dy * 2.5)} ${f1(x - nx * w)},${f1(y - ny * w)}`;
  });

  const h0 = at(0.12);
  const h1 = at(0.84);
  const [nxp, nyp] = at(0.9);
  return {
    short: def.short,
    d,
    creases,
    highlight: `M${f1(h0[0])},${f1(h0[1])} L${f1(h1[0])},${f1(h1[1])}`,
    fade: [by - 6, by + 24],
    nail: {
      x: nxp,
      y: nyp,
      w: widthAt(1, def.wb, def.wt, FINGER_JOINTS) * 0.68,
      ang: (Math.atan2(dy, dx) * 180) / Math.PI + 90,
    },
  };
}

function buildThumb(): Digit {
  const p0: Pt = [140, 356];
  const p1: Pt = [206, 318];
  const p2: Pt = [224, 205];
  const { d, dx, dy } = outline(p0, p1, p2, 25, 12, THUMB_JOINTS, 60, 0.28);
  const [x, y] = bez(p0, p1, p2, 0.93);
  return {
    short: "t",
    d,
    creases: [],
    highlight: "",
    fade: [300, 340],
    nail: {
      x,
      y,
      w: widthAt(1, 25, 12, THUMB_JOINTS) * 0.58,
      ang: (Math.atan2(dy, dx) * 180) / Math.PI + 90,
    },
  };
}

const FINGERS: Digit[] = FINGER_DEFS.map(buildFinger);
const THUMB: Digit = buildThumb();

/** Thin rounded slots that carve the webs between the fingers. */
const SLOTS = FINGER_DEFS.slice(0, -1).map((a, i) => {
  const b = FINGER_DEFS[i + 1];
  const wx = (a.b[0] + b.b[0]) / 2;
  const wy = Math.min(a.b[1], b.b[1]) - 14;
  const ang = R((a.rot + b.rot) / 2);
  return {
    x1: wx, y1: wy,
    x2: wx + 80 * Math.sin(ang),
    y2: wy - 80 * Math.cos(ang),
  };
});

const PALM =
  "M42,244 C38,286 48,322 64,352 C70,366 72,382 72,396 L72,440 L170,440 L170,396 " +
  "C170,376 178,364 190,346 C198,330 198,304 194,288 C190,272 184,256 176,246 Z";

/** Faint tendons on the back of the hand. */
const TENDONS = [
  [62, 262, 84, 340],
  [94, 250, 102, 346],
  [128, 246, 120, 348],
  [160, 252, 142, 344],
].map(([a, b, c, d], k) => `M${a},${b} C${a - 4 + k * 3},${b + 40} ${c},${d - 30} ${c},${d}`);
// ---- geometry:end ---------------------------------------------------

/* ------------------------------------------------------------------ */
/*  Layout: two hands side by side                                     */
/* ------------------------------------------------------------------ */

const LEFT_X = 30; // left hand is shifted right by this much
const MIRROR_X = 940; // right hand = left hand mirrored around x = 285
const VIEW = "40 40 900 380";

const placeX = (side: "left" | "right", x: number) =>
  side === "left" ? x + LEFT_X : MIRROR_X - x;

/* ------------------------------------------------------------------ */
/*  One hand                                                           */
/* ------------------------------------------------------------------ */

type HandProps = {
  side: "left" | "right";
  active: FingerId | null;
  color: string;
  activeColor: string;
  showKeys: boolean;
  uid: string;
};

function Hand({ side, active, color, activeColor, showKeys, uid }: HandProps) {
  const p = side === "left" ? "l" : "r";
  const fadeId = `${uid}-${side}-fade`;
  const fadeMaskId = `${uid}-${side}-fm`;
  const slotMaskId = `${uid}-${side}-sm`;

  const transform =
    side === "left"
      ? `translate(${LEFT_X} 0)`
      : `translate(${MIRROR_X} 0) scale(-1 1)`;

  const nailOpacity = (short: string) =>
    active === (`${p}${short}` as FingerId) ? 0.4 : 0.24;

  const digits = [...FINGERS, THUMB];
  const activeDigit = digits.find((d) => active === (`${p}${d.short}` as FingerId));
  const actGradId = `${uid}-${side}-ag`;
  const actMaskId = `${uid}-${side}-am`;

  return (
    <>
      <g transform={transform}>
        <defs>
          {/* soft fade where the forearm leaves the frame */}
          <linearGradient id={fadeId} gradientUnits="userSpaceOnUse" x1="0" y1="320" x2="0" y2="420">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id={fadeMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="280" height="440">
            <rect width="280" height="440" fill={`url(#${fadeId})`} />
          </mask>
          {/* the active finger's colour fades out into the palm */}
          {activeDigit && (
            <>
              <linearGradient id={actGradId} gradientUnits="userSpaceOnUse" x1="0" y1={activeDigit.fade[0]} x2="0" y2={activeDigit.fade[1]}>
                <stop offset="0" stopColor="#fff" />
                <stop offset="1" stopColor="#000" />
              </linearGradient>
              <mask id={actMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="280" height="440">
                <rect width="280" height="440" fill={`url(#${actGradId})`} />
              </mask>
            </>
          )}
          {/* rounded webs between the fingers */}
          <mask id={slotMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="280" height="440">
            <rect width="280" height="440" fill="#fff" />
            <g stroke="#000" strokeWidth={4.5} strokeLinecap="round">
              {SLOTS.map((s, i) => (
                <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />
              ))}
            </g>
          </mask>
        </defs>

        <g mask={`url(#${fadeMaskId})`}>
          <g mask={`url(#${slotMaskId})`} strokeWidth={4} strokeLinejoin="round">
            <path d={PALM} fill={color} stroke={color} />
            {digits.map((dg) => (
              <path key={dg.short} d={dg.d} fill={color} stroke={color} />
            ))}
            {activeDigit && (
              <g mask={`url(#${actMaskId})`}>
                <path d={activeDigit.d} fill={activeColor} stroke={activeColor} />
              </g>
            )}
          </g>

          {/* tendons */}
          <g fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={3} strokeLinecap="round">
            {TENDONS.map((d, i) => <path key={i} d={d} />)}
          </g>

          {/* roundness highlight along each finger */}
          <g fill="none" stroke="#fff" strokeOpacity={0.06} strokeWidth={5} strokeLinecap="round">
            {FINGERS.map((f) => <path key={f.short} d={f.highlight} />)}
          </g>

          {/* joint creases */}
          <g fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={1.4} strokeLinecap="round">
            {FINGERS.flatMap((f) =>
              f.creases.map((d, i) => <path key={`${f.short}${i}`} d={d} />),
            )}
          </g>

          {/* nails */}
          <g fill="#fff">
            {digits.map((dg) => (
              <rect
                key={dg.short}
                x={-dg.nail.w}
                y={-dg.nail.w * 1.15}
                width={dg.nail.w * 2}
                height={dg.nail.w * 2.1}
                rx={dg.nail.w * 0.8}
                transform={`translate(${f1(dg.nail.x)} ${f1(dg.nail.y)}) rotate(${f1(dg.nail.ang)})`}
                fillOpacity={nailOpacity(dg.short)}
              />
            ))}
          </g>
        </g>
      </g>

      {/* home-row letters, outside the mirrored group so the text isn't flipped */}
      {showKeys &&
        FINGERS.map((f) => {
          const id = `${p}${f.short}`;
          return (
            <text
              key={id}
              x={placeX(side, f.nail.x)}
              y={f.nail.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={12}
              fontWeight={700}
              fill="#fff"
              stroke={color}
              strokeWidth={2.5}
              paintOrder="stroke"
              style={{ pointerEvents: "none", userSelect: "none" }}
            >
              {HOME_ROW[id]}
            </text>
          );
        })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Public component                                                   */
/* ------------------------------------------------------------------ */

export type FingerMapProps = {
  /** The key the user should press next, e.g. "f". Highlights the right finger. */
  activeKey?: string;
  /** Or highlight a finger directly (takes priority over activeKey). */
  activeFinger?: FingerId | null;
  /** Base color of both hands. Try a skin tone like "#d9a47e" for a natural look. */
  color?: string;
  /** Highlight color for the active finger. */
  activeColor?: string;
  /** Show the home-row letter (A S D F / J K L ;) on each nail. */
  showKeys?: boolean;
  className?: string;
};

export default function HandsGuide({
  activeKey,
  activeFinger,
  color = "#334155",
  activeColor = "#f7b722",
  showKeys = true,
  className,
}: FingerMapProps) {
  const uid = useId().replace(/:/g, "");
  const active =
    activeFinger !== undefined
      ? activeFinger
      : activeKey
        ? fingerForKey(activeKey)
        : null;

  return (
    <svg
      viewBox={VIEW}
      className={className}
      role="img"
      aria-label={
        active ? `Use your ${FINGER_NAMES[active].toLowerCase()}` : "Finger mapping"
      }
    >
      <Hand side="left" active={active} color={color} activeColor={activeColor} showKeys={showKeys} uid={uid} />
      <Hand side="right" active={active} color={color} activeColor={activeColor} showKeys={showKeys} uid={uid} />
    </svg>
  );
}
