// WHAT IF / IMAGINE - LIVE EVENTS #1 (first non-GTA video) "Imagine You Stood Under the Longest Eclipse of Your Life" -
// bright DAYLIGHT Stick3D look (as approved for What If 1-9: big 3D worlds with sky, sun, haze; Remy = REMY3D puppet +
// beanie; Golden Neon only for HUD). Central motif: a sunny desert temple courtyard (our OWN generic sandstone columns,
// no copy of a real monument) where the day visibly DIMS through the partial phase, goes to TWILIGHT in totality (black
// disc + glowing corona, a few bright planets/stars, orange glow all round the horizon) and SNAPS back to daylight on the
// flash of sunlight.
// SAFETY (RESEARCH.md, NASA): Remy wears eclipse glasses in EVERY shot except totality; they come off exactly on
// "glasses off." and go back on with the shot "Glasses back on, right away."; while the first flash returns (glasses
// still off) he has his back to the Sun with his hands over his closed eyes. He is never shown looking at an uncovered
// or partly covered Sun without glasses.
// Facts (RESEARCH.md): 2 Aug 2027, Luxor ~1 pm; partial phase > 1 h; crescents under trees (pinhole); temperature drops
// several degrees; totality ~6 min 22 s at Luxor (6:23 max); 2017 max 2:40, 2026 max ~2:18; next longer on land 2114.
// Every beat is cue-driven (C(phrase, fallback)) so the picture follows words.json. Real shots with hard cuts; every
// PLACE change = shape morph; one NAMED camera move per shot (comment on each case), never reversing.
// Layout: HUD y 300-1350; figures stay above y 1430 (captions own 1440-1640).
// NO DOUBLE TEXT: on-screen words never repeat what the caption says at that moment (numbers, units, icons only).
import React, { useMemo, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, getInputProps } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import type { Story, SceneProps } from "../../src/engine/EpisodeShort";
import { ShotSpan, cueTime, FPS } from "../../src/engine/timeline";
import type { Word } from "../../src/captions/Captions";
import { EASE, arrive } from "../../src/engine25/motion";
import { NEON, NeonDefs, StrokeWord, ChoiceCards, NeonPath, WI_FONT, drawOn, rnd } from "../../library/whatif/kit";
import { Person, V3, clamp, Grade } from "../../library/stick3d/kit";
import { REMY3D } from "../../src/tests/Stick3DTest";
import { Cam, Key } from "../../library/stick3d/extra";
import { Glb } from "../../library/stick3d/glb";
import { DayGround, disp, DAY } from "../../library/stick3d/daylight";
import { drawPuppet, Look, Pose } from "../../library/stick3d/puppet";
import { N3, Halo, Panel } from "../../library/stick3d/neon";

// ---------------------------------------------------------------- cast
const REMY: Look = { ...REMY3D, beanie: "#2e3658", beanieBand: N3.gold, pom: N3.amber };
/** Remy WITH eclipse glasses on (every shot outside totality) */
const REMY_G: Look = { ...REMY, eclipse: "#ff7a59" };
/** glasses pushed up on the beanie (OFF the eyes) - totality only */
const REMY_UP: Look = { ...REMY_G, eclipseUp: true };
const { gold: GOLD, coral: CORAL, amber: AMBER, text: CREAM, cyan: CYAN } = NEON;

// ---------------------------------------------------------------- shots
type ShotDef = { id: string; cue: string; parent: string; sub: number };
const DEFS: ShotDef[] = [
  { id: "hook", cue: "Imagine standing in", parent: "hook", sub: 0 },
  { id: "hookb", cue: "on the second", parent: "hook", sub: 1 },
  { id: "hookc", cue: "And the Sun", parent: "hook", sub: 2 },
  { id: "glasses", cue: "Eclipse glasses on.", parent: "glasses", sub: 0 },
  { id: "glassesb", cue: "The Moon takes", parent: "glasses", sub: 1 },
  { id: "glassesc", cue: "For more than", parent: "glasses", sub: 2 },
  { id: "strange", cue: "At ninety percent,", parent: "strange", sub: 0 },
  { id: "strangeb", cue: "Shadows get sharp.", parent: "strange", sub: 1 },
  { id: "crescent", cue: "Under the trees,", parent: "crescent", sub: 0 },
  { id: "cool", cue: "The air cools", parent: "cool", sub: 0 },
  { id: "coolb", cue: "Around totality,", parent: "cool", sub: 1 },
  { id: "bead", cue: "Then the last", parent: "bead", sub: 0 },
  { id: "total", cue: "Totality.", parent: "total", sub: 0 },
  { id: "totalb", cue: "Now, and only", parent: "total", sub: 1 },
  { id: "twilight", cue: "Day becomes twilight.", parent: "twilight", sub: 0 },
  { id: "corona", cue: "The Sun's outer", parent: "twilight", sub: 1 },
  { id: "stars", cue: "Bright planets and", parent: "twilight", sub: 2 },
  { id: "birds", cue: "Many birds go", parent: "birds", sub: 0 },
  { id: "long", cue: "And it lasts", parent: "long", sub: 0 },
  { id: "longb", cue: "Many total eclipses", parent: "long", sub: 1 },
  { id: "year", cue: "On land, nothing", parent: "year", sub: 0 },
  { id: "flash", cue: "Then a flash", parent: "flash", sub: 0 },
  { id: "flashb", cue: "Glasses back on,", parent: "flash", sub: 1 },
  { id: "ask", cue: "So, for six", parent: "ask", sub: 0 },
];
const DEF: Record<string, ShotDef> = Object.fromEntries(DEFS.map((d) => [d.id, d]));
const SHOTS = DEFS.map((d) => ({ id: d.id, cue: d.cue }));
const TR_FRAMES = 14;
/** place of each scene (parent): a PLACE change = shape-morph transition, everything else = hard cut */
const PLACE: Record<string, string> = {
  hook: "temple", glasses: "temple", strange: "temple", crescent: "grove", cool: "temple", bead: "temple", total: "temple",
  twilight: "temple", birds: "grove", long: "temple", year: "desert", flash: "temple", ask: "temple",
};
/** background colour of each scene = the flood colour of the morph INTO it */
const BG: Record<string, string> = {
  hook: "#cfe9fb", glasses: "#cfe9fb", strange: "#b9c4cc", crescent: "#c7c3a8", cool: "#aab4bf", bead: "#7d86a0", total: "#1a1d3a",
  twilight: "#1a1d3a", birds: "#24264a", long: "#1a1d3a", year: "#2a2346", flash: "#cfe0ee", ask: "#cfe9fb",
};
/** key object of the OUTGOING shot that becomes the transition shape (screen rect, radius) */
const KEY_DEF = { cx: 540, cy: 900, w: 380, h: 380, r: 190 };
const PLATE_KEY = { cx: 540, cy: 430, w: 600, h: 150, r: 40 };
const KEY_OBJ: Record<string, typeof KEY_DEF> = {
  strangeb: PLATE_KEY,                                           // the sun-covered bar plate
  crescent: { cx: 540, cy: 620, w: 156, h: 156, r: 78 },         // the crescent tile
  stars: PLATE_KEY,                                              // the totality timer plate
  birds: { cx: 540, cy: 640, w: 156, h: 156, r: 78 },            // the muted-speaker tile
  longb: PLATE_KEY,                                              // the timer plate
  year: PLATE_KEY,                                               // the timer plate
};

// ---------------------------------------------------------------- helpers
const k = (u: number, a: number, b: number, from: number, to: number, e = EASE.camera) =>
  interpolate(u, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const lerp3 = (a: V3, b: V3, e: number): V3 => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
/** shot clock -> 0..1 with the house camera ease: FAST first, then slow for longer (cubic ease-out), never reversing */
const shotE = (us: number, ls: number) => { const x = clamp(us / Math.max(1, ls)); return 1 - Math.pow(1 - x, 3); };
type CamPose = { pos: V3; look: V3; fov?: number; roll?: number };
/** one named camera move per shot: `at(e)` gives the camera for progress e (0..1, eased) */
const Move: React.FC<{ us: number; ls: number; at: (e: number) => CamPose }> = ({ us, ls, at }) => {
  const c = at(shotE(us, ls));
  const key: Key = { t: 0, pos: c.pos, look: c.look, fov: c.fov ?? 46, roll: c.roll ?? 0 };
  return <Cam t={us / FPS} keys={[key]} />;
};
/** straight move between two camera poses (push-in, pull back, crane, truck, low angle, top-down) */
const line = (a: CamPose, b: CamPose) => (e: number): CamPose => ({ pos: lerp3(a.pos, b.pos, e), look: lerp3(a.look, b.look, e), fov: (a.fov ?? 46) + ((b.fov ?? 46) - (a.fov ?? 46)) * e, roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * e });
/** ORBIT around `c` from angle a0 to a1 (radians, 0 = camera on +z) at radius r, height h */
const orbit = (c: V3, r: number, h: number, a0: number, a1: number, fov = 44) => (e: number): CamPose => {
  const a = a0 + (a1 - a0) * e; return { pos: [c[0] + r * Math.sin(a), c[1] + h, c[2] + r * Math.cos(a)], look: c, fov };
};
/** DOLLY ZOOM (vertigo): camera travels d0 -> d1 along `dir` while the FOV changes so the subject keeps its size */
const dollyZoom = (subj: V3, dir: V3, d0: number, d1: number, fov0: number) => (e: number): CamPose => {
  const K = d0 * Math.tan((fov0 * Math.PI) / 360), d = d0 + (d1 - d0) * e;
  const n = Math.hypot(dir[0], dir[1], dir[2]);
  return { pos: [subj[0] + (dir[0] / n) * d, subj[1] + (dir[1] / n) * d, subj[2] + (dir[2] / n) * d], look: subj, fov: (2 * Math.atan(K / d) * 180) / Math.PI };
};
const mixHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), q = clamp(t);
  const ch = (s: number) => Math.round(((pa >> s) & 255) + ((((pb >> s) & 255) - ((pa >> s) & 255)) * q));
  return "#" + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, "0")).join("");
};
/** day (0) -> strange 90 % light (0.4) -> twilight (1) */
const mix3 = (a: string, b: string, c: string, t: number) => (t < 0.4 ? mixHex(a, b, t / 0.4) : mixHex(b, c, (t - 0.4) / 0.6));
let mctx: CanvasRenderingContext2D | null = null;
const measure = (w: string, size: number) => {
  if (!mctx) mctx = document.createElement("canvas").getContext("2d");
  if (!mctx) return w.length * size * 0.76;
  mctx.font = `900 ${size}px CaptionSans, Arial, sans-serif`; return mctx.measureText(w).width;
};
/** HUD text (motion-design rules): word by word, each word fades up from soft to sharp with a small rise, 0.08 s
 *  stagger, leaves the same way; ink outline keeps it readable on bright daylight */
const HudText: React.FC<{ f: number; x: number; y: number; size: number; color?: string; at: number; out?: number; children: string; anchor?: "start" | "middle" | "end"; spacing?: number }> =
  ({ f, x, y, size, color = NEON.gold, at, out = Infinity, children, anchor = "middle", spacing = 0 }) => {
    if (f < at) return null;
    const ws = children.split(" "), cw = (w: string) => measure(w, size) + spacing * w.length, gap = size * 0.3;
    const total = ws.reduce((t2, w) => t2 + cw(w), 0) + gap * (ws.length - 1);
    let cx = anchor === "middle" ? x - total / 2 : anchor === "end" ? x - total : x;
    return <g>{ws.map((w, i) => {
      const x0 = cx; cx += cw(w) + gap;
      const p = arrive(f, at + i * 2.4, 11), ex = Number.isFinite(out) ? clamp((f - out - i * 2.4) / 9) : 0;
      const o = p * (1 - ex); if (o <= 0.01) return null;
      const dy = (1 - p) * 16 - ex * 12;
      const c = { x: x0, y: y + dy, fontFamily: WI_FONT, fontWeight: 900, fontSize: size, letterSpacing: spacing };
      return <g key={i} opacity={o}>
        <text {...c} fill="none" stroke={color} strokeWidth={size * 0.35} opacity={0.35 * (1 - p + ex)} strokeLinejoin="round">{w}</text>
        <text {...c} fill={color} stroke="#0b0d1a" strokeWidth={size * 0.13} paintOrder="stroke" strokeLinejoin="round">{w}</text>
      </g>;
    })}</g>;
  };
const leaveO = (f: number, out: number) => (Number.isFinite(out) ? 1 - clamp((f - out) / 9) : 1);
const Plate: React.FC<{ x: number; y: number; w: number; h: number; o: number; r?: number; fill?: string }> = ({ x, y, w, h, o, r = 22, fill = "#0b0d1a" }) => o <= 0 ? null : <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} opacity={0.52 * o} />;
/** a live number (changes every frame, so no word-by-word build) */
const LiveNum: React.FC<{ x: number; y: number; size: number; color?: string; children: string; anchor?: "start" | "middle" | "end" }> = ({ x, y, size, color = GOLD, children, anchor = "start" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={WI_FONT} fontWeight={900} fontSize={size} fill={color} stroke="#0b0d1a" strokeWidth={size * 0.12} paintOrder="stroke" letterSpacing={2}>{children}</text>
);
const mmss = (s: number) => { const v = Math.max(0, Math.floor(s)); return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`; };
const hms = (s: number) => { const v = Math.max(0, Math.floor(s)); const h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), x = v % 60; return `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`; };

// ---------------------------------------------------------------- HUD pieces (icons, numbers - never caption words)
const sunPath = "M 0 -18 A 18 18 0 1 1 -0.1 -18 Z " + Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return `M ${(Math.sin(a) * 28).toFixed(1)} ${(-Math.cos(a) * 28).toFixed(1)} L ${(Math.sin(a) * 42).toFixed(1)} ${(-Math.cos(a) * 42).toFixed(1)}`; }).join(" ");
const ICON: Record<string, string> = {
  sun: sunPath,
  // eclipse glasses: two lenses + bridge + arms
  glasses: "M -46 -14 L -6 -14 L -6 14 L -46 14 Z M 6 -14 L 46 -14 L 46 14 L 6 14 Z M -6 -4 L 6 -4 M -46 -8 L -58 -16 M 46 -8 L 58 -16",
  tick: "M -22 0 L -6 16 L 24 -18",
  crescent: "M 14 -36 A 38 38 0 1 0 14 36 A 30 30 0 1 1 14 -36 Z",
  speaker: "M -40 -14 L -22 -14 L 0 -34 L 0 34 L -22 14 L -40 14 Z M 14 -18 Q 26 0 14 18 M 26 -30 Q 46 0 26 30",
  hourglass: "M -24 -38 L 24 -38 M -24 38 L 24 38 M -20 -38 Q -20 -8 0 0 Q 20 -8 20 -38 M -20 38 Q -20 8 0 0 Q 20 8 20 38",
  thermo: "M -6 -38 L -6 14 A 14 14 0 1 0 6 14 L 6 -38 A 6 6 0 0 0 -6 -38 Z",
};
/** round icon tile; `strike` draws a red line through it, `check` a gold tick badge */
const IconTile: React.FC<{ f: number; x: number; y: number; at: number; kind: string; color?: string; r?: number; out?: number; strike?: number; check?: number }> = ({ f, x, y, at, kind, color = GOLD, r = 78, out = Infinity, strike = Infinity, check = Infinity }) => {
  const p = drawOn(f, at, 12) * leaveO(f, out); if (p <= 0) return null;
  return <g transform={`translate(${x} ${y - (1 - p) * 16})`} opacity={p}>
    <circle r={r} fill="#3a2a0c" opacity={0.8} />
    <circle r={r} fill="none" stroke={color} strokeWidth={4} opacity={0.9} />
    <g transform={`scale(${r / 78})`}><NeonPath d={ICON[kind]} w={5} color={color} hot /></g>
    {f >= strike && <NeonPath d={`M ${-r * 0.7} ${r * 0.7} L ${r * 0.7} ${-r * 0.7}`} w={7} color={NEON.red} p={drawOn(f, strike, 9)} hot />}
    {f >= check && <g transform={`translate(${r * 0.72} ${r * 0.62})`} opacity={drawOn(f, check, 8)}>
      <circle r={30} fill="#0b0d1a" stroke={GOLD} strokeWidth={4} />
      <NeonPath d={ICON.tick} w={6} color={GOLD} hot p={drawOn(f, check, 10)} />
    </g>}
  </g>;
};
/** small eclipsed-sun glyph (bright disc with the Moon's bite, `cov` 0..1; at 1 a black disc with a corona ring) */
const SunGlyph: React.FC<{ x: number; y: number; r: number; cov: number }> = ({ x, y, r, cov }) => {
  const id = `sg${Math.round(x)}${Math.round(y)}`;
  const off = 2 * r * (1 - clamp(cov)) * 1.02;
  if (cov >= 0.999) return <g transform={`translate(${x} ${y})`}><circle r={r * 1.35} fill="none" stroke={CREAM} strokeWidth={5} opacity={0.75} /><circle r={r} fill="#05060d" stroke={CREAM} strokeWidth={3} /></g>;
  return <g transform={`translate(${x} ${y})`}>
    <defs><mask id={id}><rect x={-r * 2} y={-r * 2} width={r * 4} height={r * 4} fill="#fff" /><circle cx={-off * 0.94} cy={-off * 0.33} r={r * 1.03} fill="#000" /></mask></defs>
    <circle r={r} fill={AMBER} mask={`url(#${id})`} />
    <circle r={r} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.6} />
  </g>;
};
/** THE COVER MOTIF: eclipsed-sun glyph + bar that fills with the Sun's covered fraction + a big "%" number */
const SunBar: React.FC<{ f: number; y?: number; at: number; cov: number; out?: number }> = ({ f, y = 430, at, cov, out = Infinity }) => {
  const o = drawOn(f, at, 12) * leaveO(f, out); if (o <= 0) return null;
  const x0 = 240, bw = 330, bx = 360, pct = Math.round(clamp(cov) * 100);
  return <g opacity={o}>
    <Plate x={x0} y={y - 75} w={600} h={150} o={1} r={40} />
    <SunGlyph x={x0 + 62} y={y} r={38} cov={cov} />
    <rect x={bx} y={y - 22} width={bw} height={44} rx={22} fill="#0b0d1a" opacity={0.6} stroke={CREAM} strokeWidth={3} />
    <rect x={bx + 5} y={y - 17} width={Math.max(0, (bw - 10) * clamp(cov))} height={34} rx={17} fill={mixHex(GOLD, CORAL, clamp((cov - 0.6) / 0.4))} />
    <LiveNum x={x0 + 590} y={y + 30} size={78} anchor="end">{`${pct}%`}</LiveNum>
  </g>;
};
/** icon + live readout plate (clock, hourglass, thermometer, totality timer) */
const Readout: React.FC<{ f: number; y?: number; at: number; icon: React.ReactNode; value: string; out?: number; color?: string; size?: number }> = ({ f, y = 430, at, icon, value, out = Infinity, color = GOLD, size = 92 }) => {
  const o = drawOn(f, at, 12) * leaveO(f, out); if (o <= 0) return null;
  return <g opacity={o}>
    <Plate x={240} y={y - 75} w={600} h={150} o={1} r={40} />
    <g transform={`translate(320 ${y})`}>{icon}</g>
    <LiveNum x={810} y={y + 33} size={size} color={color} anchor="end">{value}</LiveNum>
  </g>;
};
const ClockIcon: React.FC<{ secs: number }> = ({ secs }) => {
  const a = ((secs / 3600) % 12) / 12 * 360, m = ((secs / 60) % 60) / 60 * 360;
  return <>
    <NeonPath d="M 0 -40 A 40 40 0 1 1 -0.1 -40 Z" w={5} color={GOLD} hot />
    <g transform={`rotate(${a})`}><NeonPath d="M 0 0 L 0 -22" w={6} color={GOLD} hot /></g>
    <g transform={`rotate(${m})`}><NeonPath d="M 0 0 L 0 -32" w={4} color={AMBER} /></g>
  </>;
};
const IconPath: React.FC<{ kind: string; color?: string; s?: number }> = ({ kind, color = GOLD, s = 1 }) => <g transform={`scale(${s})`}><NeonPath d={ICON[kind]} w={5} color={color} hot /></g>;
/** the totality timer value (seconds), shared by every totality shot: starts at "glasses off." and reaches 6:22 when
 *  the first flash of sunlight returns (faster through the middle, so it reads > 6:00 on "more than six minutes") */
const totalSecs = (f: number, A: (p: string, fb: number) => number) => {
  const t0 = A("glasses off.", 900), t1 = A("And it lasts", 1300), t2 = A("Many total eclipses", 1400), t3 = A("Then a flash", 1700);
  const xs = [t0, Math.max(t0 + 1, t1), Math.max(t0 + 2, t2), Math.max(t0 + 3, t3)];
  return interpolate(f, xs, [0, 170, 362, 382], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
const TotalTimer: React.FC<{ f: number; u: number; at: number; A: (p: string, fb: number) => number; out?: number; y?: number }> = ({ f, u, at, A, out, y = 430 }) => (
  <Readout f={u} y={y} at={at} out={out} icon={<SunGlyph x={0} y={0} r={30} cov={1} />} value={mmss(totalSecs(f, A))} color={CREAM} />
);

// ---------------------------------------------------------------- the sky: day -> strange light -> twilight + the Sun
/** Sun position (stylised ~30 deg high instead of the real ~75 deg so it fits in frame with Remy; ~11 deg right) */
const SUN: V3 = [26, 78, -132];
const skyCache: Record<string, THREE.CanvasTexture> = {};
const skyTexE = (dark: number) => {
  const q = Math.round(clamp(dark) * 24) / 24, key = String(q);
  if (skyCache[key]) return skyCache[key];
  const top = mix3(DAY.skyTop, "#5d7c9f", "#0b1030", q), mid = mix3("#8cc3ee", "#93a8bd", "#2a2c5c", q);
  const hor = mix3(DAY.skyHorizon, "#cdd6dc", "#f0925a", q), glow = mix3("#ffe2b8", "#e6dcc8", "#ffc27a", q);
  const c = document.createElement("canvas"); c.width = 8; c.height = 256; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, top); gr.addColorStop(0.3, mid); gr.addColorStop(0.46, hor); gr.addColorStop(0.5, glow); gr.addColorStop(1, hor);
  g.fillStyle = gr; g.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c); skyCache[key] = t; return t;
};
/** Sun sprite drawn on its own canvas: glow + disc with the Moon's bite (cov), the last BEAD, the black disc + CORONA
 *  (cor) and the DIAMOND RING flash (ring); redrawn only when the state changes */
const SunDisc: React.FC<{ cov: number; cor?: number; ring?: number; bead?: number; s?: number }> = ({ cov, cor = 0, ring = 0, bead = 0, s = 36 }) => {
  const { cv, tex } = useMemo(() => { const cv = document.createElement("canvas"); cv.width = cv.height = 512; const tex = new THREE.CanvasTexture(cv); return { cv, tex }; }, []);
  const last = useRef<string>("");
  const key = `${Math.round(cov * 400)}|${Math.round(cor * 20)}|${Math.round(ring * 30)}|${Math.round(bead * 20)}`;
  if (last.current !== key) {
    last.current = key;
    const g = cv.getContext("2d")!, M = 256, R = 52;
    g.clearRect(0, 0, 512, 512);
    // Moon travels along this direction (from upper-left toward lower-right of the disc); bead = last bit of the limb
    const dx = -0.94, dy = -0.33, off = 2 * R * (1 - clamp(cov)) * 1.02;
    if (cor > 0.01) { // CORONA: soft pearly halo + tapered streamers, then the black disc
      const hg = g.createRadialGradient(M, M, R * 0.95, M, M, R * 4.6);
      hg.addColorStop(0, `rgba(255,255,250,${0.95 * cor})`); hg.addColorStop(0.18, `rgba(235,240,255,${0.55 * cor})`); hg.addColorStop(0.5, `rgba(190,205,255,${0.18 * cor})`); hg.addColorStop(1, "rgba(160,180,255,0)");
      g.fillStyle = hg; g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + rnd(i + 3) * 0.3, L = R * (1.9 + rnd(i + 11) * 2.4), w = 0.07 + rnd(i + 7) * 0.08;
        const sg = g.createLinearGradient(M, M, M + Math.cos(a) * L, M + Math.sin(a) * L);
        sg.addColorStop(0, `rgba(255,255,255,${0.7 * cor})`); sg.addColorStop(1, "rgba(220,230,255,0)");
        g.fillStyle = sg; g.beginPath(); g.moveTo(M + Math.cos(a - w) * R, M + Math.sin(a - w) * R); g.lineTo(M + Math.cos(a) * L, M + Math.sin(a) * L); g.lineTo(M + Math.cos(a + w) * R, M + Math.sin(a + w) * R); g.closePath(); g.fill();
      }
      g.fillStyle = "#04050b"; g.beginPath(); g.arc(M, M, R * 1.02, 0, 7); g.fill();
      if (ring > 0.01) { // DIAMOND RING: the first bead of sunlight on the limb + a big flash
        const bx = M - dx * R, by = M - dy * R;
        const rg = g.createRadialGradient(bx, by, 0, bx, by, R * 3.2 * (0.5 + ring));
        rg.addColorStop(0, `rgba(255,255,255,${ring})`); rg.addColorStop(0.22, `rgba(255,252,235,${0.95 * ring})`); rg.addColorStop(0.5, `rgba(255,245,215,${0.45 * ring})`); rg.addColorStop(1, "rgba(255,240,200,0)");
        g.fillStyle = rg; g.fillRect(0, 0, 512, 512);
        g.fillStyle = `rgba(255,255,255,${ring})`; g.beginPath(); g.arc(bx, by, R * 0.32, 0, 7); g.fill();
        g.strokeStyle = `rgba(255,255,255,${0.9 * ring})`; g.lineWidth = 6; for (const a of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) { const L = a % (Math.PI / 2) ? 1.3 : 2.6; g.beginPath(); g.moveTo(bx + Math.cos(a) * R * L, by + Math.sin(a) * R * L); g.lineTo(bx - Math.cos(a) * R * L, by - Math.sin(a) * R * L); g.stroke(); }
        g.strokeStyle = `rgba(255,250,230,${0.85 * ring})`; g.lineWidth = 5; g.beginPath(); g.arc(M, M, R * 1.04, 0, 7); g.stroke();
      }
    } else {
      const vis = Math.pow(1 - clamp(cov), 0.6);
      const gg = g.createRadialGradient(M, M, R * 0.9, M, M, R * (2.2 + 2.6 * vis));
      gg.addColorStop(0, `rgba(255,252,235,${0.3 + 0.3 * vis})`); gg.addColorStop(0.35, `rgba(255,240,205,${0.28 * vis + 0.06})`); gg.addColorStop(1, "rgba(255,235,200,0)");
      g.fillStyle = gg; g.fillRect(0, 0, 512, 512);
      if (cov > 0.001) { // the Moon's dark limb only shows where it covers the disc (+ a thin rim of glow), never as a disc in the sky
        g.save(); g.beginPath(); g.arc(M, M, R * 1.22, 0, 7); g.clip();
        g.globalCompositeOperation = "destination-out"; g.fillStyle = `rgba(0,0,0,${(0.9 * Math.pow(clamp(cov), 6)).toFixed(3)})`; g.beginPath(); g.arc(M + dx * off, M + dy * off, R * 1.03, 0, 7); g.fill();
        g.restore(); g.globalCompositeOperation = "source-over";
      }
      g.save(); g.beginPath(); g.arc(M, M, R, 0, 7); g.clip();
      g.fillStyle = "#fffbea"; g.fillRect(M - R, M - R, R * 2, R * 2);
      if (cov > 0.001) { g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); g.arc(M + dx * off, M + dy * off, R * 1.03, 0, 7); g.fill(); }
      g.restore(); g.globalCompositeOperation = "source-over";
      if (bead > 0.01) { // the last BEAD of sunlight on the limb
        const bx = M - dx * R * 0.99, by = M - dy * R * 0.99;
        const bg = g.createRadialGradient(bx, by, 0, bx, by, R * 0.9);
        bg.addColorStop(0, `rgba(255,255,255,${bead})`); bg.addColorStop(0.25, `rgba(255,248,220,${0.8 * bead})`); bg.addColorStop(1, "rgba(255,240,200,0)");
        g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
      }
    }
    tex.needsUpdate = true;
  }
  return <sprite position={SUN} scale={[s, s, 1]} renderOrder={-5}>
    <spriteMaterial map={tex} transparent fog={false} depthWrite={false} toneMapped={false} />
  </sprite>;
};
let starT: THREE.CanvasTexture | null = null;
const starTex = () => {
  if (starT) return starT;
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d")!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.2, "rgba(255,255,255,.9)"); r.addColorStop(0.45, "rgba(255,250,230,.25)"); r.addColorStop(1, "rgba(255,250,230,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); starT = new THREE.CanvasTexture(c); return starT;
};
/** a few bright planets (big) and stars (small) that appear in totality - relative to the Sun */
const SKY_PTS: [number, number, number, number][] = [
  [-34, -12, 2.9, 1], [-60, 18, 2.2, 0.9], [22, 30, 1.5, 0.7], [-12, 40, 1.2, 0.6], [44, 8, 1.2, 0.55], [-80, 34, 1.1, 0.5], [60, 36, 1.0, 0.5], [-48, 52, 0.9, 0.45],
];
const Stars: React.FC<{ o: number }> = ({ o }) => o <= 0.01 ? null : <>{SKY_PTS.map(([x, y, s, b], i) => {
  const p: V3 = [SUN[0] + x, SUN[1] + y, SUN[2] + (i % 2 ? 6 : -4)];
  return <sprite key={i} position={p} scale={[s * 4, s * 4, 1]} renderOrder={-6}><spriteMaterial map={starTex()} color={i < 2 ? "#fff4d8" : "#e8efff"} transparent opacity={Math.min(1, o * b * 1.6)} fog={false} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} /></sprite>;
})}</>;
type Ecl = { dark: number; cov: number; cor?: number; ring?: number; bead?: number };
/** sky dome + Sun + stars + fog + lights for the eclipse state. ONE main light (the sun) that fades out, soft fill;
 *  in twilight a warm horizon fill and a cool fill keep the set readable (owner: never murky) */
const EclipseSky: React.FC<Ecl & { target?: V3; fogNear?: number; fogFar?: number; sunS?: number }> = ({ dark, cov, cor = 0, ring = 0, bead = 0, target = [0, 0, 0], fogNear = 40, fogFar = 190, sunS = 36 }) => {
  const d = clamp(dark), day = 1 - d;
  const haze = mix3(DAY.haze, "#c3ccd3", "#4b4468", d);
  const sunK = Math.pow(Math.max(0, 1 - d * 1.08), 1.15) + ring * 0.5;
  return <>
    <fog attach="fog" args={[disp(haze), fogNear, fogFar]} />
    <mesh renderOrder={-10}><sphereGeometry args={[190, 24, 16]} /><meshBasicMaterial map={skyTexE(d)} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} /></mesh>
    <SunDisc cov={cov} cor={cor} ring={ring} bead={bead} s={sunS} />
    <Stars o={clamp((d - 0.75) / 0.25) * (1 - ring)} />
    <ambientLight intensity={0.55 * (0.42 + 0.58 * day)} />
    <hemisphereLight args={[mixHex("#cfe6ff", "#7584c4", d), mixHex("#e0b27e", "#8a6070", d), 1.15 * (0.45 + 0.55 * day)]} />
    <directionalLight position={[target[0] + 6, target[1] + 10, target[2] + 5]} intensity={2.3 * sunK} color={mixHex("#fff1d8", "#eef2f4", clamp(d * 2.5))} castShadow
      shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.03}
      shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-camera-near={0.5} shadow-camera-far={45}>
      <object3D attach="target" position={target} />
    </directionalLight>
    {d > 0.3 && <directionalLight position={[target[0] - 8, target[1] + 3, target[2] + 9]} intensity={1.3 * clamp((d - 0.3) / 0.7)} color="#ffb47a" />}
    {d > 0.3 && <directionalLight position={[target[0] + 7, target[1] + 6, target[2] + 6]} intensity={0.85 * clamp((d - 0.3) / 0.7)} color="#9fb0ff" />}
  </>;
};

// ---------------------------------------------------------------- 3D helpers
const ShadowSetup: React.FC = () => {
  const { scene } = useThree();
  React.useLayoutEffect(() => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const mat = m.material as THREE.Material & { isLineMaterial?: boolean; alphaTest?: number };
      const skip = !!mat.isLineMaterial || mat.blending === THREE.AdditiveBlending || (mat.transparent && !(mat.alphaTest && mat.alphaTest > 0)) || m.geometry?.type === "ConeGeometry";
      const flat = m.geometry?.type === "PlaneGeometry" && Math.abs(m.rotation.x + Math.PI / 2) < 0.01;
      m.castShadow = !skip && !flat;
      m.receiveShadow = !skip && !!(mat as THREE.MeshLambertMaterial).isMeshLambertMaterial || !!(mat as THREE.MeshToonMaterial).isMeshToonMaterial;
    });
  });
  return null;
};
/** soft DROP SHADOW of a standing puppet: its silhouette laid on the floor, stretched away from the sun; `sharp` 0..1
 *  makes it darker and crisper (the "shadows get sharp" beat), `o` fades it with the light */
const SH_YAW = Math.atan2(6, 4.5);
const DropShadow: React.FC<{ p: V3; h: number; look: Look; pose: Omit<Pose, "t">; f: number; o?: number }> = ({ p, h, look, pose, f, o = 0.55 }) => {
  if (o <= 0.02) return null;
  const L = h * 0.94, W = h * 512 / 768;
  return <group position={[p[0], p[1] + 0.035, p[2]]} rotation={[0, SH_YAW, 0]}>
    <Panel p={[0, 0, -L / 2 + 0.06]} s={[W, L]} rot={[-Math.PI / 2, 0, 0]} px={[256, 384]} draw={(c, Wc, Hc) => {
      drawPuppet(c, Wc, Hc, look, { ...pose, t: f, sweat: 0 });
      c.globalCompositeOperation = "source-in";
      const g = c.createLinearGradient(0, Hc, 0, 0); g.addColorStop(0, `rgba(2,3,10,${o})`); g.addColorStop(1, `rgba(2,3,10,${o * 0.35})`);
      c.fillStyle = g; c.fillRect(0, 0, Wc, Hc); c.globalCompositeOperation = "source-over";
    }} />
  </group>;
};
/** puppet + soft halo behind it + contact blob + drop shadow; the halo/shadow fade with the light (dark 0..1) */
const Hero: React.FC<{ p: V3; look: Look; pose: Omit<Pose, "t">; f: number; h?: number; dark?: number; shO?: number }> = ({ p, look, pose, f, h = 2.5, dark = 0, shO }) => (<>
  <Halo p={[p[0], p[1] + h * 0.62, p[2] - 0.25]} r={h * 0.72} color={dark > 0.6 ? "#ffd6a8" : "#ffffff"} o={0.18 + 0.1 * dark} />
  <DropShadow p={p} h={h} look={look} pose={pose} f={f} o={shO ?? 0.55 * (1 - clamp(dark * 1.15))} />
  <Person p={p} h={h} look={look} pose={pose} f={f} sy={p[1]} />
</>);
/** small perching bird (Blender model); `hop` > 0 = a little flutter up and down (still awake), 0 = sits still */
const Bird: React.FC<{ p: V3; rot?: number; s?: number; f: number; hop?: number; i?: number }> = ({ p, rot = 0, s = 1.4, f, hop = 0, i = 0 }) => {
  const y = hop > 0 ? Math.abs(Math.sin(f * 0.21 + i * 1.7)) * 0.18 * hop : 0;
  return <Glb name="small_bird" p={[p[0], p[1] + y, p[2]]} rot={[0, rot, 0]} s={s} line={1.5} />;
};

// ---------------------------------------------------------------- worlds
type WorldP = Ecl & { t: number; hero?: V3; sunS?: number };
/** sun-baked sand ground with the generic sandstone temple courtyard (our own columns), palms, far desert cliffs */
const TempleWorld: React.FC<WorldP> = ({ t, hero = [0, 0, 0.6], sunS, ...e }) => (<>
  <EclipseSky {...e} target={hero} sunS={sunS} />
  <DayGround base={DAY.sand} speck="#c99a62" y={-0.05} z={-40} />
  <mesh position={[0, 0.0, -1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[24, 12]} /><meshLambertMaterial color={disp("#e3c08c")} /></mesh>
  <Glb name="temple_colonnade" p={[0, 0, -10]} line={2} />
  <Glb name="temple_colonnade" p={[-13, 0, -4]} rot={[0, Math.PI / 2, 0]} s={0.9} line={2} />
  <Glb name="temple_colonnade" p={[2, 0, -26]} s={1.15} line={2} />
  <Glb name="stone_column" p={[11.5, 0, -1.5]} line={2} blob={1.0} />
  <Glb name="stone_column" p={[-8.5, 0, 3.5]} s={0.95} line={2} blob={1.0} />
  {[[-18, 0, -14], [19, 0, -12], [-26, 0, -30], [26, 0, -32], [9, 0, -40]].map((p, i) => <Glb key={i} name="palm_tree_day" p={p as V3} rot={[0, i * 1.3, 0]} s={1.3 + (i % 2) * 0.2} line={2} />)}
  <Glb name="desert_mesa" p={[-30, -0.5, -120]} s={[2.4, 0.9, 1.4]} line={0} />
  <Glb name="desert_mesa" p={[45, -0.5, -135]} s={[2.0, 0.7, 1.2]} rot={[0, 0.8, 0]} line={0} />
</>);
/** CRESCENT light spots under a tree: dappled shade with many small images of the Sun (pinhole effect); `cov` shapes
 *  them from discs to thin crescents (inverted like a real pinhole image) */
const CrescentShade: React.FC<{ p: V3; r: number; cov: number; o?: number }> = ({ p, r, cov, o = 1 }) => {
  const q = Math.round(cov * 40) / 40;
  return <>
    <Panel p={[p[0], p[1] + 0.03, p[2]]} s={[r * 2, r * 2]} rot={[-Math.PI / 2, 0, 0]} px={[512, 512]} o={0.62 * o} dep={"sh" + q} draw={(c, W, H) => {
      const g = c.createRadialGradient(W / 2, H / 2, W * 0.2, W / 2, H / 2, W / 2); g.addColorStop(0, "rgba(20,26,12,.8)"); g.addColorStop(0.8, "rgba(20,26,12,.55)"); g.addColorStop(1, "rgba(20,26,12,0)");
      c.fillStyle = g; c.beginPath(); c.arc(W / 2, H / 2, W / 2, 0, 7); c.fill();
    }} />
    <Panel p={[p[0], p[1] + 0.05, p[2]]} s={[r * 2, r * 2]} rot={[-Math.PI / 2, 0, 0]} px={[512, 512]} additive o={o} dep={"cr" + q} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H);
      for (let i = 0; i < 46; i++) {
        const a = rnd(i * 3 + 1) * Math.PI * 2, d = Math.sqrt(rnd(i * 3 + 2)) * W * 0.4, x = W / 2 + Math.cos(a) * d, y = H / 2 + Math.sin(a) * d * 0.95;
        const R = 9 + rnd(i * 3 + 3) * 7, off = 2 * R * (1 - q) * 1.02;
        const sc = document.createElement("canvas"); sc.width = sc.height = 64; const s = sc.getContext("2d")!;
        s.fillStyle = "rgba(255,246,200,1)"; s.beginPath(); s.arc(32, 32, R, 0, 7); s.fill();
        s.globalCompositeOperation = "destination-out"; s.beginPath(); s.arc(32 - 0.94 * off * -1, 32 - 0.33 * off * -1, R * 1.03, 0, 7); s.fill();
        c.drawImage(sc, x - 32, y - 32);
      }
    }} />
  </>;
};
/** GROVE beside the temple: umbrella acacias (hero tree at TREE), palms, a column, the colonnade in the haze */
const TREE: V3 = [0.6, 0, -1.6];
/** where the hero tree's canopy shadow falls (light from +x/+z, canopy ~4.3 high) */
const TREE_SH: V3 = [TREE[0] - 2.4, 0, TREE[2] - 2.0];
const GroveWorld: React.FC<WorldP & { spots?: number }> = ({ t, hero = [0, 0, 0.6], spots = 0, sunS, ...e }) => (<>
  <EclipseSky {...e} target={hero} sunS={sunS} />
  <DayGround base="#dcc490" speck="#b99a62" y={-0.05} z={-40} />
  <Glb name="acacia_tree" p={TREE} line={2} />
  <Glb name="acacia_tree" p={[-8, 0, -7]} s={1.1} rot={[0, 1.2, 0]} line={2} />
  <Glb name="acacia_tree" p={[9, 0, -9]} s={0.95} rot={[0, 2.3, 0]} line={2} />
  {[[-13, 0, -2], [14, 0, -3], [-4, 0, -16], [6, 0, -18]].map((p, i) => <Glb key={i} name="palm_tree_day" p={p as V3} rot={[0, i * 1.1, 0]} s={1.25} line={2} />)}
  <Glb name="temple_colonnade" p={[-2, 0, -30]} s={1.1} line={2} />
  {spots > 0 && <CrescentShade p={[TREE_SH[0] + 1.2, 0, TREE_SH[2] + 2.2]} r={3.6} cov={0.72} o={spots} />}
</>);
/** open DESERT dunes in twilight with one fallen column (the 2114 beat) */
const DUNES: [number, number, number, number, number][] = [[-14, -30, 22, 5, 14], [12, -40, 26, 6.5, 16], [-30, -60, 30, 8, 18], [26, -70, 30, 7, 20], [0, -90, 40, 9, 22]];
const DesertWorld: React.FC<WorldP> = ({ t, hero = [0, 0, 0.6], sunS, ...e }) => (<>
  <EclipseSky {...e} target={hero} sunS={sunS} fogNear={50} fogFar={190} />
  <DayGround base="#e7c08a" speck="#c99a62" y={-0.05} z={-40} />
  {DUNES.map(([x, z, w, h, d], i) => <mesh key={i} position={[x, -0.2, z]} scale={[w, h, d]} receiveShadow><sphereGeometry args={[1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshLambertMaterial color={disp(i % 2 ? "#d6a670" : "#cc9a62")} /></mesh>)}
  <Glb name="stone_column" p={[-3.4, 0, -3]} line={2} blob={1.0} />
  <group position={[9.5, 0.55, -7.5]} rotation={[0, 0.5, Math.PI / 2]}><Glb name="stone_column" s={0.85} line={2} /></group>
  <Glb name="desert_mesa" p={[-40, -0.5, -130]} s={[2.4, 0.9, 1.4]} line={0} />
</>);

// ---------------------------------------------------------------- shot builder
type View = { world: React.ReactNode; hud?: React.ReactNode; dark: number };
type Cue = (p: string, fb: number) => number;
const build = (id: string, f: number, u: number, len: number, C: Cue, sub: number, us: number, ls: number, A: Cue): View => {
  const t = f / FPS;
  const R: V3 = [0, 0, 0.6];
  switch (id) {
    case "hook": {
      // sub 0 = CRANE + LAND: drops over the sunlit sandstone colonnade and lands level on Remy (glasses already on)
      // sub 1 = ORBIT: an arc around Remy in the courtyard; HUD date (numbers) then the local clock from 13:00:00
      // sub 2 = LOW HERO ANGLE: from the sand up at Remy with the full, bright Sun high behind him; cover bar at 0 %
      const ONE = C("One in the afternoon.", 120), SUNC = C("And the Sun", 165);
      const e: Ecl = { dark: 0, cov: 0 };
      const look = REMY_G;
      const pose: Omit<Pose, "t"> = sub === 2 ? { mood: "smile", arms: "down", lookX: 0.4 } : sub === 1 ? { mood: "smile", arms: "point", armK: 0.6, lookX: -0.3 } : { mood: "grin", arms: "up", armK: 0.6 };
      const world = <>
        <TempleWorld t={t} {...e} hero={R} />
        <Hero p={R} look={look} pose={pose} f={f} />
        {sub === 2 ? <Move us={us} ls={ls} at={line({ pos: [0.2, 0.45, 9.2], look: [0.6, 2.0, 0.6], fov: 58 }, { pos: [0.1, 0.4, 8.2], look: [0.6, 2.05, 0.6], fov: 58 })} />
          : sub ? <Move us={us} ls={ls} at={orbit([0, 1.35, 0.6], 9.2, 1.4, -0.45, 0.2, 46)} />
            : <Move us={us} ls={ls} at={line({ pos: [0.5, 13.5, 17.5], look: [0, 1.2, 0.6], fov: 48 }, { pos: [0.4, 2.8, 10.4], look: [0, 1.5, 0.6], fov: 46 })} />}
      </>;
      const wp = k(u, 0, 34, 0.42, 1, EASE.arrive);
      const secs = 13 * 3600 + Math.max(0, (u - ONE) / FPS);
      const hud = <>
        {!sub && <StrokeWord text="WHAT IF" x={540} y={565} h={125} p={wp} />}
        {!sub && <HudText f={u} x={540} y={415} size={56} color={AMBER} at={22}>#1</HudText>}
        {sub === 1 && <>
          <Readout f={u} at={ONE} icon={<ClockIcon secs={secs} />} value={hms(secs)} />
        </>}
        {sub === 2 && <SunBar f={u} y={640} at={SUNC + 8} cov={0} />}
      </>;
      return { world, hud, dark: 0 };
    }
    case "glasses": {
      // sub 0 = PUSH-IN: close on Remy pressing the eclipse glasses onto his nose; glasses tile + gold tick
      // sub 1 = PUSH-IN (tele, sky): slow push on the Sun as the Moon takes its first small bite; bar 0 -> 12 %
      // sub 2 = TRACKING (truck): beside Remy walking the colonnade while > 1 h passes (elapsed counter), the bite
      //         grows (12 -> 80 %) and the light starts to fade
      if (sub === 0) {
        const world = <>
          <TempleWorld t={t} dark={0} cov={0} hero={R} />
          <Hero p={R} look={REMY_G} pose={{ mood: "grin", armR: [0.15, 0.6], armL: [-0.15, 0.6], armRK: 1, armLK: 1, front: true }} f={f} />
          <Move us={us} ls={ls} at={line({ pos: [0.2, 2.2, 6.2], look: [0, 1.75, 0.6], fov: 44 }, { pos: [0.1, 2.15, 4.6], look: [0, 1.8, 0.6], fov: 44 })} />
        </>;
        return { world, hud: <IconTile f={u} x={540} y={470} at={6} kind="glasses" check={20} />, dark: 0 };
      }
      if (sub === 1) {
        const cov = k(us, 6, Math.max(12, ls - 4), 0, 0.12, Easing.inOut(Easing.quad));
        const world = <>
          <TempleWorld t={t} dark={0} cov={cov} hero={R} />
          <Move us={us} ls={ls} at={line({ pos: [-2, 12, 6], look: [SUN[0], SUN[1] - 3.2, SUN[2]], fov: 17 }, { pos: [-2, 12, 6], look: [SUN[0], SUN[1] - 2.8, SUN[2]], fov: 13 })} />
        </>;
        return { world, hud: <SunBar f={u} at={-99} cov={cov} />, dark: 0 };
      }
      const e = shotE(us, ls);
      const cov = 0.12 + 0.68 * e, dark = 0.18 * e;
      const x = -2.6 + 2.6 * e, P: V3 = [x, 0, 1.4];
      const world = <>
        <TempleWorld t={t} dark={dark} cov={cov} hero={P} />
        <Hero p={P} look={REMY_G} pose={{ mood: "smile", arms: "down", walk: u * 0.2, speed: e < 0.97 ? 0.45 : 0, lookX: 0.3 }} f={f} dark={dark} />
        <Move us={us} ls={ls} at={() => ({ pos: [x + 0.9, 2.5, P[2] + 8.2], look: [x - 0.1, 1.7, P[2]], fov: 46 })} />
      </>;
      const el = clamp(us / Math.max(1, ls)) * 72 * 60; // 0 -> 1 h 12 min of eclipse time
      const hud = <>
        <SunBar f={u} at={-99} cov={cov} />
        <Readout f={u} y={600} at={C("For more than", 150) + 4} icon={<IconPath kind="hourglass" />} value={`+${hms(el).slice(0, -3)}`} />
      </>;
      return { world, hud, dark };
    }
    case "strange": {
      // sub 0 = PULL BACK (reveal): from Remy out to the whole courtyard in the strange, steely 90 % light
      // sub 1 = HIGH-ANGLE PUSH-IN: from high above, pushing down onto Remy - his shadow and the columns' now crisp and dark
      const cov = sub ? 0.92 : 0.9, dark = sub ? 0.4 : 0.36;
      if (!sub) {
        const world = <>
          <TempleWorld t={t} dark={dark} cov={cov} hero={R} />
          <Hero p={R} look={REMY_G} pose={{ mood: "worry", arms: "shrug", lookX: 0.4 }} f={f} dark={dark} shO={0.5} />
          <Move us={us} ls={ls} at={line({ pos: [0.4, 2.3, 7.0], look: [0, 1.6, 0.6], fov: 46 }, { pos: [1.2, 5.5, 18.5], look: [0, 2.6, -2.0], fov: 50 })} />
        </>;
        return { world, hud: <SunBar f={u} at={-99} cov={cov} />, dark };
      }
      const world = <>
        <TempleWorld t={t} dark={dark} cov={cov} hero={R} />
        <Hero p={R} look={REMY_G} pose={{ mood: "shock", arms: "point", armK: 0.7, lookX: -0.6 }} f={f} dark={0.2} shO={0.85} />
        <Move us={us} ls={ls} at={line({ pos: [1.2, 9.5, 11.5], look: [-0.4, 0.6, -0.2], fov: 46 }, { pos: [0.9, 7.0, 8.6], look: [-0.4, 0.7, -0.2], fov: 46 })} />
      </>;
      return { world, hud: <SunBar f={u} at={-99} cov={cov} />, dark };
    }
    case "crescent": {
      // TRACKING (low, along the ground) under the acacia: the dappled shade is full of little crescent suns; Remy
      // (glasses on) crouches and points down at them; a crescent tile is the key for the morph out
      const cov = 0.93, dark = 0.42;
      const P: V3 = [-0.3, 0, -0.2];
      const world = <>
        <GroveWorld t={t} dark={dark} cov={cov} hero={P} spots={drawOn(u, 4, 16)} />
        <Hero p={P} look={REMY_G} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.6 }} f={f} dark={0.3} />
        <Move us={us} ls={ls} at={line({ pos: [-2.4, 3.7, 7.4], look: [-0.9, 0.7, -1.0], fov: 48 }, { pos: [0.2, 3.6, 7.0], look: [-0.3, 0.7, -1.0], fov: 48 })} />
      </>;
      return { world, hud: <IconTile f={u} x={540} y={620} at={C("little crescents.", 40) + 2} kind="crescent" color={AMBER} />, dark };
    }
    case "cool": {
      // sub 0 = DOLLY ZOOM (vertigo): on Remy hugging himself as the courtyard stretches away; thermometer 39 -> 36 °C
      // sub 1 = ORBIT: around Remy, rubbing his arms in the fading light; the readout keeps falling to 34 °C
      const cov = sub ? 0.97 : 0.95, dark = sub ? 0.52 : 0.46;
      const temp = sub ? 36 - 2 * shotE(us, ls) : 39 - 3 * shotE(us, ls);
      const world = <>
        <TempleWorld t={t} dark={dark} cov={cov} hero={R} />
        <Hero p={R} look={REMY_G} pose={{ mood: "worry", arms: "chest", nerv: 0.6 }} f={f} dark={dark} />
        {sub ? <Move us={us} ls={ls} at={orbit([0, 1.25, 0.6], 9.6, 1.3, 0.35, -0.3, 46)} />
          : <Move us={us} ls={ls} at={dollyZoom([0, 1.25, 0.6], [0.05, 0.08, 1], 7.5, 16, 50)} />}
      </>;
      const hud = <Readout f={u} at={sub ? -99 : 6} icon={<IconPath kind="thermo" color={temp < 36 ? CYAN : GOLD} />} value={`${temp.toFixed(1)} °C`} color={mixHex("#bfeeff", GOLD, clamp((temp - 33) / 6))} />;
      return { world, hud, dark };
    }
    case "bead": {
      // PUSH-IN (tele, sky): on the last thin sliver of the Sun - it shrinks to one bright bead and goes out; 99 -> 100 %
      const DIS = C("sunlight disappears.", 45);
      const cov = k(u, 0, DIS + 6, 0.985, 1, Easing.in(Easing.quad));
      const bead = clamp((u - (DIS - 18)) / 10) * (1 - clamp((u - DIS - 6) / 6));
      const cor = clamp((u - DIS - 4) / 10) * 0.55;
      const dark = k(u, 0, DIS + 8, 0.6, 0.82);
      const world = <>
        <TempleWorld t={t} dark={dark} cov={cov >= 0.999 ? 1 : cov} cor={cov >= 0.999 ? Math.max(0.02, cor) : 0} bead={bead} hero={R} />
        <Move us={us} ls={ls} at={line({ pos: [-2, 12, 6], look: [SUN[0], SUN[1] - 3, SUN[2]], fov: 15 }, { pos: [-2, 12, 6], look: [SUN[0], SUN[1] - 2.6, SUN[2]], fov: 11 })} />
      </>;
      return { world, hud: <SunBar f={u} at={-99} cov={Math.min(cov, u > DIS + 4 ? 1 : 0.99)} />, dark };
    }
    case "total": {
      // sub 0 = CRANE + LAND: from the black disc and its corona down to Remy in the sudden twilight (glasses still on)
      // sub 1 = PUSH-IN: close on Remy; exactly on "glasses off." he pushes them up onto his beanie - a big grin;
      //         the totality timer starts at 0:00
      const OFF = C("glasses off.", 50);
      const e: Ecl = { dark: 1, cov: 1, cor: 1 };
      if (!sub) {
        const world = <>
          <TempleWorld t={t} {...e} hero={R} />
          <Hero p={R} look={REMY_G} pose={{ mood: "shock", arms: "down", lookX: 0.3 }} f={f} dark={1} />
          <Move us={us} ls={ls} at={line({ pos: [0.6, 7.5, 15.5], look: [8, 26, -50], fov: 60 }, { pos: [0.0, 1.0, 11.0], look: [0.6, 3.1, 0], fov: 62 })} />
        </>;
        return { world, dark: 1 };
      }
      const off = u >= OFF;
      const world = <>
        <TempleWorld t={t} {...e} hero={R} />
        <Hero p={R} look={off ? REMY_UP : REMY_G} pose={off ? { mood: "grin", arms: "up", armK: 0.7, lookX: 0.3 } : { mood: "smile", armR: [0.15, 0.6], armL: [-0.15, 0.6], front: true }} f={f} dark={1} />
        <Move us={us} ls={ls} at={line({ pos: [0.3, 2.3, 6.8], look: [0.2, 1.85, 0.6], fov: 46 }, { pos: [0.2, 2.2, 5.2], look: [0.15, 1.9, 0.6], fov: 46 })} />
      </>;
      return { world, hud: <TotalTimer f={f} u={u} at={OFF} A={A} />, dark: 1 };
    }
    case "twilight": {
      // sub 0 = PULL BACK (reveal): from Remy out to the courtyard in twilight - an orange glow all round the horizon
      // sub 1 = PUSH-IN (tele, sky): on the black disc and the glowing corona
      // sub 2 = TILT-UP REVEAL (dolly out + tilt): from Remy (glasses up) up to the sky with bright planets and stars
      const e: Ecl = { dark: 1, cov: 1, cor: 1 };
      const timer = <TotalTimer f={f} u={u} at={-99} A={A} y={sub === 2 ? 640 : 430} />;
      if (sub === 1) {
        const world = <>
          <TempleWorld t={t} {...e} hero={R} />
          <Move us={us} ls={ls} at={line({ pos: [-2, 12, 6], look: [SUN[0], SUN[1] - 2.0, SUN[2]], fov: 28 }, { pos: [-2, 12, 6], look: [SUN[0], SUN[1] - 1.4, SUN[2]], fov: 19 })} />
        </>;
        return { world, hud: timer, dark: 1 };
      }
      const world = <>
        <TempleWorld t={t} {...e} hero={R} />
        <Hero p={R} look={REMY_UP} pose={sub ? { mood: "shock", arms: "point", armK: 0.9, lookX: 0.5 } : { mood: "grin", arms: "up", armK: 0.9 }} f={f} dark={1} />
        {sub ? <Move us={us} ls={ls} at={line({ pos: [-0.4, 1.2, 8.4], look: [0.2, 1.5, 0.6], fov: 50 }, { pos: [-1.0, 1.0, 11.5], look: [0.8, 3.2, 0], fov: 62 })} />
          : <Move us={us} ls={ls} at={line({ pos: [0.4, 2.3, 7.2], look: [0, 1.6, 0.6], fov: 46 }, { pos: [1.4, 5.0, 19.5], look: [0, 3.4, -2.5], fov: 52 })} />}
      </>;
      return { world, hud: timer, dark: 1 };
    }
    case "birds": {
      // TRACKING (truck) along the hero acacia in twilight: little birds sit still on the branches (one last flutter,
      // then quiet); Remy below, glasses up; a speaker tile goes silent (red strike)
      const e: Ecl = { dark: 1, cov: 1, cor: 1 };
      const Q = C("go quiet,", 18);
      const ee = shotE(us, ls);
      const P: V3 = [0.2, 0, -2.4];
      const hop = 1 - clamp((u - Q) / 12);
      // birds perch along a fallen stone column under the acacia (shaft top ~1.15)
      const bx = [-1.5, -0.6, 0.4, 1.3, 2.2];
      const world = <>
        <GroveWorld t={t} {...e} hero={P} />
        <group position={[3.4, 0.645, 0.3]} rotation={[0, 0, Math.PI / 2]}><Glb name="stone_column" s={0.8} line={2} /></group>
        {bx.map((x, i) => <Bird key={i} p={[x, 1.13, 0.3 + (i % 2) * 0.12]} rot={i % 2 ? -0.5 : Math.PI + 0.5} f={f} hop={hop} i={i} s={1.9} />)}
        <Hero p={P} look={REMY_UP} pose={{ mood: "smile", arms: "point", armK: 0.7, lookX: 0.6 }} f={f} dark={1} />
        <Move us={us} ls={ls} at={() => ({ pos: [-0.9 + 1.1 * ee, 2.4, 7.6], look: [0.0 + 0.3 * ee, 1.5, -0.6], fov: 46 })} />
      </>;
      const hud = <>
        <TotalTimer f={f} u={u} at={-99} A={A} />
        <IconTile f={u} x={540} y={640} at={4} kind="speaker" color={CREAM} strike={Q + 2} />
      </>;
      return { world, hud, dark: 1 };
    }
    case "long": {
      // sub 0 = ORBIT: around Remy under the corona as the timer races past six minutes
      // sub 1 = PUSH-IN (slow, wide): Remy small in the twilight courtyard; bars compare 2027 6:22 with 2017 2:40
      //         and 2026 2:18 (years + numbers only)
      const e: Ecl = { dark: 1, cov: 1, cor: 1 };
      const world = <>
        <TempleWorld t={t} {...e} hero={R} />
        <Hero p={R} look={REMY_UP} pose={sub ? { mood: "laugh", arms: "up", armK: 0.8 } : { mood: "grin", arms: "point", armK: 0.8, lookX: 0.5 }} f={f} dark={1} />
        {sub ? <Move us={us} ls={ls} at={line({ pos: [0.3, 1.25, 17.5], look: [0, 3.0, -1], fov: 46 }, { pos: [0.3, 1.2, 15.8], look: [0, 3.0, -1], fov: 46 })} />
          : <Move us={us} ls={ls} at={orbit([0, 1.25, 0.6], 10, 1.2, -0.4, 0.35, 46)} />}
      </>;
      const rows = [
        { label: "2027", fill: 1, value: "6:22", color: GOLD, at: 4 },
        { label: "2017", fill: 160 / 382, value: "2:40", color: CYAN, at: 12 },
        { label: "2026", fill: 138 / 382, value: "2:18", color: CYAN, at: 20 },
      ];
      const hud = <>
        <TotalTimer f={f} u={u} at={-99} A={A} />
        {sub === 1 && <g>{rows.map((r, i) => {
          const y = 600 + i * 128, p = drawOn(us, r.at, 16), w = 560 * r.fill * p;
          return <g key={i} opacity={drawOn(us, r.at - 4, 10)}>
            <Plate x={110} y={y - 50} w={860} h={100} o={1} r={26} />
            <LiveNum x={140} y={y + 22} size={58} color={r.color}>{r.label}</LiveNum>
            <rect x={300} y={y - 20} width={Math.max(0, w)} height={40} rx={20} fill={r.color} opacity={0.9} />
            <LiveNum x={945} y={y + 22} size={58} color={CREAM} anchor="end">{r.value}</LiveNum>
          </g>;
        })}</g>}
      </>;
      return { world, hud, dark: 1 };
    }
    case "year": {
      // DOLLY ZOOM: Remy in the twilight dunes (glasses up) as the desert stretches away; a gold timeline runs from
      // 2027 to the next marker at 2114 (years only)
      const e: Ecl = { dark: 1, cov: 1, cor: 1 };
      const Y = C("twenty one fourteen.", 40);
      const world = <>
        <DesertWorld t={t} {...e} hero={R} />
        <Hero p={R} look={REMY_UP} pose={{ mood: "deadpan", arms: "shrug", lookX: 0.3 }} f={f} dark={1} />
        <Move us={us} ls={ls} at={dollyZoom([0, 1.25, 0.6], [0.06, 0.1, 1], 7.5, 16, 50)} />
      </>;
      const tl = drawOn(u, 4, 18), q = clamp((u - 8) / Math.max(10, Y - 4));
      const hud = <>
        <TotalTimer f={f} u={u} at={-99} A={A} />
        <g opacity={tl}>
          <Plate x={110} y={560} w={860} h={200} o={1} r={36} />
          <NeonPath d="M 200 640 L 880 640" w={5} color={GOLD} p={q} />
          <SunGlyph x={200} y={640} r={22} cov={1} />
          <HudText f={u} x={200} y={725} size={46} color={CREAM} at={8}>2027</HudText>
          {u >= Y - 2 && <SunGlyph x={880} y={640} r={22} cov={1} />}
          <HudText f={u} x={880} y={725} size={46} color={GOLD} at={Y}>2114</HudText>
        </g>
      </>;
      return { world, hud, dark: 1 };
    }
    case "flash": {
      // sub 0 = PULL BACK: the diamond-ring flash bursts on the edge of the disc; Remy has his BACK to the Sun, eyes
      //         shut, both hands over his eyes (glasses still up - he does not look)
      // sub 1 = PUSH-IN: close on Remy pulling the glasses straight back down - daylight floods back; tile + tick
      if (!sub) {
        const ring = k(us, 2, 12, 0, 1, Easing.out(Easing.cubic));
        const dark = 1 - 0.3 * ring;
        const world = <>
          <TempleWorld t={t} dark={dark} cov={1} cor={1 - 0.5 * ring} ring={ring} hero={R} />
          <Hero p={R} look={REMY_UP} pose={{ mood: "sleep", armR: [0.075, 0.6], armL: [-0.075, 0.6], armRK: 1, armLK: 1, front: true }} f={f} dark={dark} />
          <Move us={us} ls={ls} at={line({ pos: [-0.5, 0.6, 8.4], look: [0.5, 2.0, 0.6], fov: 58 }, { pos: [-0.7, 0.6, 9.8], look: [0.6, 2.2, 0.6], fov: 60 })} />
        </>;
        const fl = clamp((us - 2) / 3) * (1 - clamp((us - 5) / 16));
        return { world, hud: fl > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill="#fffbea" opacity={0.55 * fl} /> : undefined, dark };
      }
      const e = shotE(us, ls), dark = 0.55 - 0.4 * e, cov = 0.985 - 0.04 * e;
      const world = <>
        <TempleWorld t={t} dark={dark} cov={cov} hero={R} />
        <Hero p={R} look={REMY_G} pose={{ mood: "grin", armR: [0.15, 0.6], armL: [-0.15, 0.6], armRK: 1 - clamp((us - 14) / 10), armLK: 1 - clamp((us - 14) / 10), front: us < 20 }} f={f} dark={dark} />
        <Move us={us} ls={ls} at={line({ pos: [0.3, 2.3, 6.9], look: [0.1, 1.8, 0.6], fov: 46 }, { pos: [0.2, 2.2, 5.3], look: [0.1, 1.85, 0.6], fov: 46 })} />
      </>;
      return { world, hud: <IconTile f={u} x={540} y={470} at={2} kind="glasses" check={10} />, dark };
    }
    default: { // ask - CRANE + LAND: drops gently from above and lands level on Remy (glasses on) under a returning
      //          crescent Sun in bright daylight; the question card (A-D)
      const e: Ecl = { dark: 0.1, cov: 0.88 };
      const world = <>
        <TempleWorld t={t} {...e} hero={R} />
        <Hero p={R} look={REMY_G} pose={{ mood: "grin", arms: u > 26 ? "point" : "up", armK: u > 26 ? 1 : 0.8 }} f={f} dark={0.1} />
        <Move us={us} ls={ls} at={line({ pos: [0.8, 10.5, 16.5], look: [0, 1.2, 0.6], fov: 46 }, { pos: [0.4, 3.0, 13.8], look: [0, 2.0, 0.6], fov: 46 })} />
      </>;
      const hud = <>
        <HudText f={u} x={540} y={420} size={60} color={CREAM} at={4} out={len + 30}>COMMENT</HudText>
        <HudText f={u} x={540} y={505} size={76} color={GOLD} at={8} out={len + 30}>A, B, C OR D</HudText>
        <ChoiceCards f={u} y={720} at={12} cw={470} ch={130} cards={[{ letter: "A", text: "LUXOR TEMPLES" }, { letter: "B", text: "SPANISH COAST" }, { letter: "C", text: "SAUDI DESERT" }, { letter: "D", text: "WATCH IT LIVE ONLINE" }]} />
      </>;
      return { world, hud, dark: 0.1 };
    }
  }
};

// ---------------------------------------------------------------- scene: one WebGL canvas per shot + SVG HUD on top
const renderDpr = () => Number((getInputProps() as { dpr?: number }).dpr ?? 0.5);
const cueLocal = (words: Word[], phrase: string, span: ShotSpan, fallback: number) => {
  try { return Math.round(cueTime(words, phrase, span.a / FPS - 0.3) * FPS) - span.a; } catch { return fallback; }
};
const cueAbs = (words: Word[], phrase: string, fallback: number) => {
  try { return Math.round(cueTime(words, phrase, -1) * FPS); } catch { return fallback; }
};
/** SHAPE MORPH (every place change): the outgoing key object squashes ~8%, grows to fill the frame and floods with the
 *  next scene's background colour; the next shot eases in 93% -> 100% while the flood clears. No cross dissolve. */
type MorphProps = { cx: number; cy: number; w: number; h: number; r: number; color: string };
const MorphPres: React.FC<TransitionPresentationComponentProps<MorphProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps: m }) => {
  if (presentationDirection === "exiting") {
    const sq = p < 0.18 ? Math.sin((p / 0.18) * Math.PI) * 0.08 : 0;
    const g = Easing.in(Easing.cubic)(clamp((p - 0.18) / 0.42));
    const sc = 1 + g * (2600 / Math.min(m.w, m.h));
    const w = m.w * sc * (1 + sq), h = m.h * sc * (1 - sq);
    return <AbsoluteFill>{children}<div style={{ position: "absolute", left: m.cx - w / 2, top: m.cy - h / 2, width: w, height: h, borderRadius: m.r * sc, background: m.color, opacity: clamp(p / 0.12) }} /></AbsoluteFill>;
  }
  if (p < 0.6) return <AbsoluteFill style={{ opacity: 0 }}>{children}</AbsoluteFill>;
  const q = Easing.out(Easing.cubic)(clamp((p - 0.6) / 0.4));
  return <AbsoluteFill><AbsoluteFill style={{ transform: `scale(${0.93 + 0.07 * q})` }}>{children}</AbsoluteFill><AbsoluteFill style={{ background: m.color, opacity: 1 - q }} /></AbsoluteFill>;
};
const morph = (m: MorphProps): TransitionPresentation<MorphProps> => ({ component: MorphPres, props: m });
/** one shot = its own WebGL canvas + HUD; animation clock = the parent scene (u), camera clock = this shot (us) */
const ShotView: React.FC<{ span: ShotSpan; pa: number; pb: number; words: Word[] }> = ({ span, pa, pb, words }) => {
  const us = useCurrentFrame();
  const f = span.a + us, u = f - pa, len = pb - pa, ls = span.b - span.a;
  const d = DEF[span.id];
  const parentSpan: ShotSpan = { id: d.parent, a: pa, b: pb, i: span.i };
  const v = build(d.parent, f, u, len, (p, fb) => cueLocal(words, p, parentSpan, fb), d.sub, us, ls, (p, fb) => cueAbs(words, p, fb));
  const dk = clamp(v.dark);
  return (
    <AbsoluteFill style={{ background: N3.bg }}>
      <ThreeCanvas width={1080} height={1920} dpr={renderDpr()} linear flat shadows="soft" gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }}>
        <color attach="background" args={[disp(DAY.skyHorizon)]} />
        <group>{v.world}</group>
        <ShadowSetup />
      </ThreeCanvas>
      <Grade t={f / FPS} shaft={dk < 0.15} tint={dk < 0.5 ? `rgba(120,140,170,${(0.16 * dk).toFixed(3)})` : `rgba(30,24,70,${(0.08 + 0.1 * (dk - 0.5)).toFixed(3)})`} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,14,30,.5) 0%, rgba(10,14,30,.38) 26%, rgba(10,14,30,.16) 40%, rgba(10,14,30,0) 50%)" }} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><NeonDefs />{v.hud || null}</svg>
    </AbsoluteFill>
  );
};
/** the edit: hard cuts on beat changes; a shape morph on every place change (the outgoing shot is extended by the
 *  transition length so every cut still lands on its narration cue) */
const Scene: React.FC<SceneProps> = ({ spans, words }) => {
  const parentOf = (id: string) => DEF[id].parent;
  const range = (p: string) => { const ss = spans.filter((x) => parentOf(x.id) === p); return [ss[0].a, ss[ss.length - 1].b]; };
  const out: React.ReactNode[] = [];
  spans.forEach((sp, i) => {
    const next = spans[i + 1];
    const tr = next && PLACE[DEF[next.id].parent] !== PLACE[DEF[sp.id].parent] ? morph({ ...(KEY_OBJ[sp.id] ?? KEY_DEF), color: BG[DEF[next.id].parent] }) : undefined;
    const [pa, pb] = range(parentOf(sp.id));
    out.push(<TransitionSeries.Sequence key={sp.id} durationInFrames={Math.max(1, sp.b - sp.a + (tr ? TR_FRAMES : 0))}>
      <ShotView span={sp} pa={pa} pb={pb} words={words} />
    </TransitionSeries.Sequence>);
    if (tr) out.push(<TransitionSeries.Transition key={sp.id + "-tr"} presentation={tr} timing={linearTiming({ durationInFrames: TR_FRAMES })} />);
  });
  return <AbsoluteFill style={{ background: N3.bg }}><TransitionSeries>{out}</TransitionSeries></AbsoluteFill>;
};

const story: Omit<Story, "script"> & { script?: string } = {
  id: "wi-eclipse-2027",
  shots: SHOTS,
  Scene,
  flat: true,
  hookFlash: 0,
  background: N3.bg,
};
export default story;
