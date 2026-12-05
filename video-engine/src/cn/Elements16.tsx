import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H6 (il motore aerobico e le tre marce): `slab` = righe che cadono su una base · `tacho` = contagiri con la
   lancetta che sale sulla parola · `cogs` = tre ingranaggi che girano insieme · `shifter` = leva del cambio che scende di tacca in tacca
   mentre le marce si aggiungono in colonna. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });

/* ───────── slab: una base lime si stende; le due righe grandi ci cadono sopra una dopo l'altra (la base flette a ogni arrivo) ───────── */
export const Slab: React.FC<P<"slab">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.7), c1 = cueF(el, 1, fps, 1.6), l0 = local - c0, l1 = local - c1;
  const fa = fit(el.big, 900, 124), fb = fit(el.big2, 880, 90), base = interpolate(local, [0, 9], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const drop = (l: number) => spring({ frame: l, fps, config: { damping: 11, stiffness: 240, mass: 0.8 } });
  const thud = (l: number) => (l >= 3 ? Math.sin((l - 3) / 1.8) * Math.exp(-(l - 3) / 5) * 9 : 0), dip = thud(l0) + thud(l1), yb = 100 + fa + fb + 14;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: yb + 40, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01((local - 1) / 4), transform: `translateY(${(1 - clamp01((local - 1) / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 100, textAlign: "center", fontWeight: 900, fontSize: fa, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fa * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 2), transform: `translateY(${(1 - drop(l0)) * -90 + (l1 >= 0 ? thud(l1) : 0) + (l1 < 0 ? fb * (1 - clamp01((l1 + 8) / 8)) : 0)}px)` }}>{el.big}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 100 + fa, textAlign: "center", fontWeight: 900, fontSize: fb, lineHeight: 1.06, color: BRAND.white, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", opacity: clamp01(l1 / 2), transform: `translateY(${(1 - drop(l1)) * -80 + thud(l1)}px)` }}>{el.big2}</div>
      <div style={{ position: "absolute", left: W / 2 - 440 * base, width: 880 * base, top: yb + dip, height: 26, borderRadius: 13, background: `linear-gradient(180deg, #C8FF6E, ${BRAND.lime} 45%, #5FA800)`, border: `4px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 0 26px rgba(149,255,0,0.5), 0 10px 18px rgba(0,0,0,0.6)" }} />
    </div>
  );
};

/* ───────── tacho: contagiri a sinistra (lancetta al minimo che vibra, poi sale a fondo scala sulla parola), tre righe a destra ───────── */
export const Tacho: React.FC<P<"tacho">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.1), l0 = local - c0, inK = soft(local, fps), rev = spring({ frame: l0, fps, config: { damping: 9, stiffness: 150, mass: 0.9 } }), sb = pop(l0, fps);
  const ang = -78 + Math.sin(t * 9) * 3 + rev * 150 + (l0 > 12 ? Math.sin(t * 38) * 1.6 : 0), R = 132, cx = 170, cy = 168;
  const arc = (a0: number, a1: number) => { const p = (a: number) => `${cx + R * Math.sin((a * Math.PI) / 180)} ${cy - R * Math.cos((a * Math.PI) / 180)}`; return `M${p(a0)} A${R} ${R} 0 0 1 ${p(a1)}`; };
  const fs = Math.min(fit(el.a, 560, 90), fit(el.b, 560, 90)), fl = fit(el.lime, 560, 100);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 285, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={340} height={230} style={{ position: "absolute", left: 76, top: 24, overflow: "visible", filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.65))", opacity: clamp01(local / 3), transform: `scale(${0.6 + 0.4 * inK})`, transformOrigin: `${cx}px ${cy}px` }}>
        <path d={arc(-90, 90)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d={arc(-90, 90)} fill="none" stroke={CREAM} strokeWidth={18} strokeLinecap="round" />
        <path d={arc(34, 90)} fill="none" stroke={BRAND.lime} strokeWidth={18} strokeLinecap="round" style={{ filter: l0 > 8 ? "drop-shadow(0 0 10px rgba(149,255,0,0.9))" : undefined }} />
        {Array.from({ length: 9 }, (_, i) => { const a = ((-90 + i * 22.5) * Math.PI) / 180; return <line key={i} x1={cx + (R - 34) * Math.sin(a)} y1={cy - (R - 34) * Math.cos(a)} x2={cx + (R - 20) * Math.sin(a)} y2={cy - (R - 20) * Math.cos(a)} stroke={CREAM} strokeWidth={6} strokeLinecap="round" opacity={0.85} />; })}
        <g transform={`rotate(${ang} ${cx} ${cy})`}><line x1={cx} y1={cy + 16} x2={cx} y2={cy - R + 26} stroke={INK} strokeWidth={17} strokeLinecap="round" /><line x1={cx} y1={cy + 16} x2={cx} y2={cy - R + 26} stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" /></g>
        <circle cx={cx} cy={cy} r={20} fill={CREAM} stroke={INK} strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 428, top: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 0.98 }}>
        {[el.a, el.b].map((tx, i) => { const l = local - 2 - i * 4, s = soft(l, fps); return <div key={i} style={{ fontWeight: 900, fontSize: fs, color: BRAND.white, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", opacity: clamp01(l / 3), transform: `translateX(${(1 - s) * 60}px)` }}>{tx}</div>; })}
        <div style={{ fontWeight: 900, fontSize: fl, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fl * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 2), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.45})`, transformOrigin: "0 60%" }}>{el.lime}</div>
      </div>
    </div>
  );
};

/* ───────── cogs: tre ingranaggi di misura diversa che girano ingranati; sotto il titolo ───────── */
const gear = (n: number, ro: number, ri: number) => Array.from({ length: n * 4 }, (_, i) => { const a = ((i + 0.5) / (n * 4)) * Math.PI * 2, r = i % 4 < 2 ? ro : ri; return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ") + " Z";
export const Cogs: React.FC<P<"cogs">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.7), l0 = local - c0, sb = pop(l0, fps), fs = fit(el.big, 900, 116), w = t * 70;
  const G = [{ x: W / 2 - 86, y: 114, n: 12, r: 88, fill: BRAND.lime, dir: 1 }, { x: W / 2 + 43, y: 67, n: 9, r: 64, fill: CREAM, dir: -1 }, { x: W / 2 + 124, y: 124, n: 7, r: 50, fill: BRAND.lime, dir: 1 }];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={W} height={210} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.65))" }}>
        {G.map((g, i) => { const s = spring({ frame: local - i * 3, fps, config: { damping: 12, stiffness: 200, mass: 0.7 } }); return (
          <g key={i} transform={`translate(${g.x} ${g.y}) scale(${s}) rotate(${g.dir * w * (88 / g.r) + (i === 1 ? 14 : i === 2 ? 4 : 0)})`}>
            <path d={gear(g.n, g.r, g.r - 17)} fill={g.fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <circle r={g.r * 0.32} fill="#17240F" stroke={INK} strokeWidth={5} />
          </g>
        ); })}
      </svg>
      {el.small ? <div style={{ position: "absolute", right: W / 2 + 250, top: 62, ...SMALL(serif), opacity: clamp01((local - 4) / 4) }}>{el.small}</div> : null}
      <div style={{ position: "absolute", left: 0, width: W, top: 214, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.4})` }}>{el.big}</div>
    </div>
  );
};

/* ───────── shifter: riga d'apertura (piccola + numero), poi la leva del cambio scende di una tacca per ogni marcia, che si aggiunge a destra ───────── */
export const Shifter: React.FC<P<"shifter">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.rows.length, ch = cueF(el, 0, fps, 1.2), lh0 = local - ch, cues = el.rows.map((_, i) => cueF(el, i + 1, fps, 2 + i * 1.8));
  const lh = 90, top = 104, fs = Math.min(...el.rows.map((r) => fit(r, 730, 86))), gx = 150, sh = pop(lh0, fps);
  let pos = -0.75; cues.forEach((c, i) => { const s = spring({ frame: local - c, fps, config: { damping: 12, stiffness: 230, mass: 0.7 } }); pos += s * (i === 0 ? 0.75 + 0 : 1); });
  const ky = top + lh / 2 + pos * lh, cur = cues.filter((c) => local >= c).length - 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: top + n * lh, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 22 }}>
        <span style={{ ...SMALL(serif), opacity: clamp01(local / 4), display: "inline-block" }}>{el.small}</span>
        <span style={{ display: "inline-block", fontWeight: 900, fontSize: 104, lineHeight: 0.9, color: BRAND.lime, textShadow: GLOW, ...stroke(6), opacity: clamp01(lh0 / 2), transform: `scale(${1 + (1 - sh) * 0.6})`, transformOrigin: "50% 80%" }}>{el.head}</span>
      </div>
      {/* griglia del cambio: binario verticale con le tacche numerate */}
      <div style={{ position: "absolute", left: gx - 13, top: top - 6, width: 26, height: n * lh + 2, borderRadius: 13, background: "rgba(11,15,10,0.85)", border: `4px solid ${CREAM}`, boxSizing: "border-box", boxShadow: "0 10px 20px rgba(0,0,0,0.6)", opacity: clamp01((local - 3) / 4), transform: `scaleY(${clamp01((local - 3) / 7)})`, transformOrigin: "50% 0" }} />
      <div style={{ position: "absolute", left: gx - 40, top: ky - 40, width: 80, height: 80, borderRadius: 40, background: `radial-gradient(circle at 35% 30%, #E4FFB0, ${BRAND.lime} 45%, #4E8A00)`, border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 0 24px rgba(149,255,0,0.6), 0 8px 14px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 52, color: INK, opacity: clamp01((local - 5) / 4) }}>{cur >= 0 ? cur + 1 : ""}</div>
      {el.rows.map((r, i) => { const l = local - cues[i], s = soft(l, fps), now = i === cur; return l < 0 ? null : (
        <div key={i} style={{ position: "absolute", left: 226, top: top + i * lh, height: lh, display: "flex", alignItems: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: now ? BRAND.lime : BRAND.white, textShadow: now ? GLOW : EDGE, ...stroke(6), whiteSpace: "nowrap", opacity: clamp01(l / 3), filter: l < 5 ? `blur(${(1 - l / 5) * 10}px)` : undefined, transform: `translateX(${(1 - s) * 70}px)` }}>{r}</div>
      ); })}
    </div>
  );
};
