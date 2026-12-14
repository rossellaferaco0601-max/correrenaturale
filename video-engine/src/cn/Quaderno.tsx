import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Blinker";
import { BRAND } from "./types";

loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] });

/* Reel «quaderno» (Ross 14/12: «ricrea questo reel per Correre Naturale con la frase "Metti giù il telefono e torna a correre (bene)"
   e come foto metti quelle di Daniele e di Correre Naturale»). Schema della reference: un quaderno aperto fermo al centro, dietro uno
   sfondo che cambia ogni decimo di secondo, e la frase scritta a matita che compare una parola alla volta (a scatti, come in stop-motion);
   in chiusura una scheda a tutto schermo. I tempi delle otto parole e della scheda sono quelli misurati sulla reference, così l'audio
   del modello su Instagram resta a tempo. Sfondi: 82 foto e fotogrammi VERI (workshop, Daniele), preparati da `scripts/q_bg.py`.
   v2 (Ross 14/12): SENZA suoni (video muto: l'audio lo mette Ross), scritta a penna a doppio tratto e grande come nell'originale,
   sfondi fatti di stampe di Daniele con la maglia e i loghi di Correre Naturale. */

export const QUAD = { FPS: 30, N_BG: 82, BG_EVERY: 3, CARD: 245, TOTAL: 269 } as const;
export const quadernoFrames = QUAD.TOTAL;

const PEN = "#26262c";

/* Scritta «a mano» come nella reference (Ross 14/12: «il font deve essere identico all'originale e anche la grandezza»): stampatello alto e
   stretto fatto a penna, ogni asta disegnata con DUE linee sottili vicine ripassate (lettere «vuote»), le barre orizzontali riempite a
   tratteggio. Non esiste un font così: le lettere sono disegnate qui, tratto per tratto, con un tremolio fisso (stesso seme = stessa scritta). */
type Pt = [number, number];
type Sk = { p: Pt[]; hatch?: boolean; closed?: boolean; w?: number };
type Glyph = { aw: number; s: Sk[] };
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 16): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Pt; });
const STEM: Sk = { p: [[0.06, 0], [0.06, 1]] };
const GLYPHS: Record<string, Glyph> = {
  M: { aw: 0.8, s: [{ p: [[0.04, 1], [0.08, 0]] }, { p: [[0.08, 0], [0.4, 0.64]] }, { p: [[0.4, 0.64], [0.72, 0]] }, { p: [[0.72, 0], [0.76, 1]] }] },
  E: { aw: 0.52, s: [STEM, { p: [[0.06, 0.03], [0.5, 0]], hatch: true }, { p: [[0.06, 0.5], [0.42, 0.48]], hatch: true }, { p: [[0.06, 0.97], [0.52, 0.95]], hatch: true }] },
  T: { aw: 0.62, s: [{ p: [[0, 0.04], [0.62, 0]], hatch: true }, { p: [[0.31, 0.04], [0.3, 1]] }] },
  I: { aw: 0.2, s: [{ p: [[0.1, 0], [0.1, 1]] }] },
  L: { aw: 0.48, s: [STEM, { p: [[0.06, 0.97], [0.48, 0.95]], hatch: true }] },
  F: { aw: 0.5, s: [STEM, { p: [[0.06, 0.03], [0.5, 0]], hatch: true }, { p: [[0.06, 0.5], [0.4, 0.48]], hatch: true }] },
  O: { aw: 0.62, s: [{ p: arc(0.31, 0.5, 0.27, 0.5, -100, 262, 26), closed: true }] },
  C: { aw: 0.58, s: [{ p: arc(0.33, 0.5, 0.3, 0.5, -52, -306, 22) }] },
  G: { aw: 0.64, s: [{ p: arc(0.33, 0.5, 0.3, 0.5, -52, -338, 24) }, { p: [[0.34, 0.6], [0.66, 0.59]], hatch: true }] },
  U: { aw: 0.56, s: [{ p: [[0.05, 0], [0.05, 0.6], ...arc(0.28, 0.68, 0.23, 0.32, 180, 0, 14), [0.51, 0.6], [0.51, 0]] }] },
  "Ù": { aw: 0.56, s: [{ p: [[0.05, 0], [0.05, 0.6], ...arc(0.28, 0.68, 0.23, 0.32, 180, 0, 14), [0.51, 0.6], [0.51, 0]] }, { p: [[0.2, -0.2], [0.33, -0.07]], w: 0.05 }] },
  N: { aw: 0.62, s: [{ p: [[0.05, 1], [0.06, 0]] }, { p: [[0.06, 0], [0.54, 1]] }, { p: [[0.54, 1], [0.56, 0]] }] },
  R: { aw: 0.58, s: [STEM, { p: [[0.06, 0.03], [0.28, 0.03], ...arc(0.28, 0.27, 0.22, 0.24, -90, 90, 12), [0.06, 0.51]] }, { p: [[0.22, 0.51], [0.56, 1]] }] },
  A: { aw: 0.64, s: [{ p: [[0.02, 1], [0.32, 0]] }, { p: [[0.32, 0], [0.62, 1]] }, { p: [[0.15, 0.66], [0.5, 0.65]], hatch: true }] },
  B: { aw: 0.56, s: [STEM, { p: [[0.06, 0.03], [0.26, 0.03], ...arc(0.26, 0.255, 0.2, 0.225, -90, 90, 12), [0.06, 0.48]] }, { p: [[0.06, 0.48], [0.28, 0.48], ...arc(0.28, 0.73, 0.24, 0.25, -90, 90, 12), [0.06, 0.98]] }] },
  "(": { aw: 0.3, s: [{ p: arc(0.5, 0.5, 0.4, 0.57, 236, 124, 16) }] },
  ")": { aw: 0.3, s: [{ p: arc(-0.2, 0.5, 0.4, 0.57, -56, 56, 16) }] },
  " ": { aw: 0.3, s: [] },
};
const GAP = 0.08;
const rnd = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const resample = (pts: Pt[], step: number): Pt[] => {
  const out: Pt[] = [pts[0]]; let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1]; const [bx, by] = pts[i]; const d = Math.hypot(bx - ax, by - ay); let s = step - carry;
    while (s < d) { out.push([ax + ((bx - ax) * s) / d, ay + ((by - ay) * s) / d]); s += step; }
    carry = d - (s - step);
  }
  const l = pts[pts.length - 1]; const q = out[out.length - 1];
  if (Math.hypot(l[0] - q[0], l[1] - q[1]) > step * 0.35) out.push(l); else out[out.length - 1] = l;
  return out;
};
const f1 = (n: number) => Math.round(n * 10) / 10;
const line = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${f1(x)} ${f1(y)}`).join("");
// un tratto dello scheletro → due linee parallele ripassate, chiuse alle estremità; `hatch` = barra riempita a tratteggio
const stroke = (sk: Sk, h: number, r: () => number): string => {
  const W = Math.max(8, (sk.w ?? 0.078) * h); const c = resample(sk.p.map(([x, y]) => [x * h, y * h] as Pt), 15); const n = c.length;
  const nor: Pt[] = c.map((_, i) => { const a = c[Math.max(0, i - 1)]; const b = c[Math.min(n - 1, i + 1)]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
  const tan = (i: number): Pt => [nor[i][1], -nor[i][0]];
  let d = "";
  for (let pass = 0; pass < 2; pass++) {
    for (const side of [1, -1]) {
      const amp = pass ? 1.9 : 1.1; const off = pass ? (r() - 0.5) * 2.4 : 0; let j = 0;
      const pts: Pt[] = c.map(([x, y], i) => { j = j * 0.55 + (r() - 0.5) * amp; const k = (side * W) / 2 + off + j; return [x + nor[i][0] * k, y + nor[i][1] * k]; });
      if (!sk.closed) {                                   // la penna parte un filo prima e finisce un filo dopo
        const o0 = r() * 3.5; const o1 = r() * 3.5; const t0 = tan(0); const t1 = tan(n - 1);
        pts[0] = [pts[0][0] - t0[0] * o0, pts[0][1] - t0[1] * o0]; pts[n - 1] = [pts[n - 1][0] + t1[0] * o1, pts[n - 1][1] + t1[1] * o1];
      } else pts.push(pts[0]);
      d += line(pass && !sk.closed && r() < 0.35 ? pts.slice(0, Math.max(2, Math.round(n * (0.6 + r() * 0.3)))) : pts);
    }
    if (!sk.closed && (pass === 0 || r() < 0.5)) {
      for (const i of [0, n - 1]) { const e = (r() - 0.5) * 2; d += line([[c[i][0] + nor[i][0] * (W / 2 + 1.5), c[i][1] + nor[i][1] * (W / 2 + 1.5) + e], [c[i][0] - nor[i][0] * (W / 2 + 1.5), c[i][1] - nor[i][1] * (W / 2 + 1.5) - e]]); }
    }
  }
  if (sk.hatch) {
    const hc = resample(sk.p.map(([x, y]) => [x * h, y * h] as Pt), 6.5); const a = hc[0]; const b = hc[hc.length - 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const tx = (b[0] - a[0]) / L; const ty = (b[1] - a[1]) / L; const nx = -ty; const ny = tx;
    for (let i = 1; i < hc.length - 1; i++) { const [x, y] = hc[i]; const s = 2.5 + r() * 2; const e = (r() - 0.5) * 1.6;
      d += line([[x + nx * (W / 2) + tx * s, y + ny * (W / 2) + ty * s + e], [x - nx * (W / 2) - tx * s, y - ny * (W / 2) - ty * s - e]]); }
  }
  return d;
};
export const handWidth = (text: string, h: number) => [...text].reduce((a, ch, i) => a + ((GLYPHS[ch]?.aw ?? 0.5) + (i ? GAP : 0)) * h, 0);
const HandText: React.FC<{ text: string; h: number; seed: number }> = ({ text, h, seed }) => {
  const d = React.useMemo(() => {
    const r = rnd(seed * 7919 + 13); let x = 0; const parts: { d: string; x: number; y: number; rot: number }[] = [];
    [...text].forEach((ch, i) => {
      const g = GLYPHS[ch] ?? GLYPHS.O; if (i) x += GAP * h;
      const k = 1 + (r() - 0.5) * 0.11;                    // ogni lettera un po' più alta o più bassa, storta di un grado: scritta a mano
      parts.push({ d: g.s.map((s) => stroke(s, h * k, r)).join(""), x, y: (1 - k) * h + (r() - 0.5) * 0.04 * h, rot: (r() - 0.5) * 4.6 });
      x += g.aw * h;
    });
    return parts;
  }, [text, h, seed]);
  const w = handWidth(text, h);
  return (
    <svg width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      {d.map((p, i) => <path key={i} d={p.d} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.rot)} 0 ${h})`} fill="none" stroke={PEN} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" opacity={0.93} />)}
    </svg>
  );
};

// parola, fotogramma in cui compare, posizione nel quaderno (px dal bordo alto-sinistro), altezza delle lettere, rotazione.
// Grandezza come nella reference: lettere alte 110-160 px, tre righe per pagina che riempiono il foglio
type W = { t: string; at: number; x: number; y: number; h: number; rot: number; lime?: boolean };
export const WORDS: W[] = [
  { t: "METTI", at: 0, x: 112, y: 16, h: 138, rot: -1.6 },
  { t: "GIÙ", at: 33, x: 140, y: 196, h: 120, rot: 1.2 },
  { t: "IL", at: 63, x: 420, y: 186, h: 126, rot: -1.5 },
  { t: "TELEFONO", at: 90, x: 44, y: 336, h: 114, rot: 0.6 },
  { t: "E", at: 117, x: 50, y: 492, h: 130, rot: -2 },
  { t: "TORNA", at: 137, x: 182, y: 486, h: 132, rot: 1 },
  { t: "A CORRERE", at: 159, x: 42, y: 636, h: 104, rot: -0.8 },
  { t: "(BENE)", at: 191, x: 138, y: 778, h: 142, rot: -5, lime: true },
];
// piccolo spostamento del quaderno a ogni parola nuova (effetto «foto dopo foto»): dx, dy, gradi
const HOP: [number, number, number][] = [[0, 0, 0], [5, -3, 0.5], [-4, 4, -0.4], [3, 2, 0.6], [-5, -2, -0.5], [4, 3, 0.3], [-3, -4, -0.6], [2, 2, 0.4]];

// quaderno grande come nella reference: circa 680x940 px, inclinato di 9 gradi
const NB = { W: 680, H: 940, CX: 540, CY: 1000, ROT: -9 } as const;

const Paper: React.FC = () => (
  <>
    <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: "linear-gradient(180deg, #f3eedf 0%, #ece6d4 48%, #e3dcc8 50%, #efe9d8 53%, #ebe5d2 100%)",
      boxShadow: "0 5px 0 #d9d2bd, 0 9px 0 #c4bca6, 0 34px 60px rgba(0,0,0,0.5), 0 8px 18px rgba(0,0,0,0.35)" }} />
    {/* grana della carta */}
    <svg width={NB.W} height={NB.H} style={{ position: "absolute", inset: 0, borderRadius: 22, opacity: 0.16, mixBlendMode: "multiply" }}>
      <filter id="q-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" rx="22" filter="url(#q-grain)" />
    </svg>
    {/* piega tra le due pagine */}
    <div style={{ position: "absolute", left: 0, right: 0, top: NB.H / 2 - 26, height: 26, background: "linear-gradient(180deg, rgba(90,80,50,0) 0%, rgba(90,80,50,0.16) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: NB.H / 2, height: 2, background: "rgba(80,72,48,0.35)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: NB.H / 2 + 2, height: 34, background: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 100%)" }} />
  </>
);

const Word: React.FC<{ w: W; i: number; frame: number }> = ({ w, i, frame }) => {
  const l = frame - w.at;
  if (l < 0) return null;
  const pop = 1 + 0.05 * Math.max(0, 1 - l / 3);
  const wipe = Math.min(1, Math.max(0, (l - 4) / 6));
  return (
    <div style={{ position: "absolute", left: w.x, top: w.y, transform: `rotate(${w.rot}deg) scale(${pop})`, transformOrigin: "left center" }}>
      {w.lime ? (
        // evidenziatore lime sulla parola chiave: passa da sinistra a destra subito dopo la scritta
        <div style={{ position: "absolute", left: -16, right: -18, top: "6%", bottom: "-2%", background: BRAND.lime, borderRadius: "14px 30px 18px 26px / 22px 14px 26px 16px",
          clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`, opacity: 0.9 }} />
      ) : null}
      <div style={{ position: "relative" }}><HandText text={w.t} h={w.h} seed={i + 1} /></div>
    </div>
  );
};

const Card: React.FC<{ l: number }> = ({ l }) => (
  <AbsoluteFill style={{ background: BRAND.ink }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 44%, ${BRAND.green} 0%, rgba(73,118,46,0.35) 38%, rgba(11,15,10,0) 70%)` }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.04 * Math.max(0, 1 - l / 4)})` }}>
      <Img src={staticFile("brand/logo-cn-bianco.png")} style={{ width: 470, marginTop: -150 }} />
      <div style={{ marginTop: 54, fontFamily: "Blinker", fontWeight: 800, fontSize: 66, lineHeight: 1, color: BRAND.lime, textTransform: "uppercase", letterSpacing: 1 }}>Torna a correre bene</div>
      <div style={{ marginTop: 26, fontFamily: "Blinker", fontWeight: 600, fontSize: 48, lineHeight: 1, color: BRAND.cream }}>@correrenaturale</div>
    </AbsoluteFill>
  </AbsoluteFill>
);

export const Quaderno: React.FC<{ cover?: boolean; coverBg?: number }> = ({ cover, coverBg = 2 }) => {
  const f = useCurrentFrame();
  const frame = cover ? QUAD.CARD - 1 : f;
  const bg = cover ? coverBg : Math.min(QUAD.N_BG - 1, Math.floor(frame / QUAD.BG_EVERY));
  const k = WORDS.reduce((a, w, i) => (frame >= w.at ? i : a), 0);
  const [dx, dy, dr] = cover ? [0, 0, 0] : HOP[k];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile(`quaderno/bg/${String(bg).padStart(2, "0")}.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.28) 100%)" }} />
      <div style={{ position: "absolute", left: NB.CX - NB.W / 2 + dx, top: NB.CY - NB.H / 2 + dy, width: NB.W, height: NB.H, transform: `rotate(${NB.ROT + dr}deg)` }}>
        <Paper />
        {WORDS.map((w, i) => <Word key={w.t} w={w} i={i} frame={cover ? 999 : frame} />)}
      </div>
      {!cover && f >= QUAD.CARD ? <Card l={f - QUAD.CARD} /> : null}
    </AbsoluteFill>
  );
};
