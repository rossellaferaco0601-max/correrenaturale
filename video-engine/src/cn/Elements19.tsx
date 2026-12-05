import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H9 (veloce vuol dire correre meglio): `stretch` = titolo con le lettere larghe che si serrano + riga che scatta sotto ·
   `pills3` = tre pastiglie in colonna, quella detta in quel momento è piena · `silos` = due scomparti separati che si disegnano ·
   `invest` = colonne che crescono a ogni voce + titolo · `levels` = tre gradi (uno, due, tre galloni) · `plus` = riga + riga con il segno più e le stelle. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });

/* ───────── stretch: riga piccola; il titolo arriva con le lettere larghe che si serrano; sotto scatta una riga con la punta; poi la coda ───────── */
export const Stretch: React.FC<P<"stretch">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.3), c1 = cueF(el, 1, fps, 1.2), l0 = local - c0, l1 = local - c1, fs = fit(el.big, 930, 170);
  const k = interpolate(l0, [0, 11], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const bar = interpolate(l0, [6, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) }), bw = 700, bx = (W - bw) / 2, by = 78 + fs + 14;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 350, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 78, textAlign: "center", ...BIG(fs, true), letterSpacing: `${(1 - k) * 0.42}em`, opacity: clamp01(l0 / 3), filter: k < 1 ? `blur(${(1 - k) * 10}px)` : undefined, transform: `skewX(${-(1 - k) * 14 - 4}deg)` }}>{el.big}</div>
      <svg width={W} height={40} style={{ position: "absolute", left: 0, top: by, overflow: "visible", filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.7))", opacity: clamp01(l0 / 3) }}>
        <line x1={bx} y1={14} x2={bx + bw * bar} y2={14} stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <line x1={bx} y1={14} x2={bx + bw * bar} y2={14} stroke={CREAM} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${bx + bw * bar - 4} -6 L${bx + bw * bar + 30} 14 L${bx + bw * bar - 4} 34 Z`} fill={BRAND.lime} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <line key={i} x1={bx - 40 - i * 46} y1={14} x2={bx - 66 - i * 46} y2={14} stroke={CREAM} strokeWidth={8} strokeLinecap="round" opacity={bar >= 1 ? 0.75 * (0.5 + 0.5 * Math.sin(local / 2.2 - i * 1.3)) : 0} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: by + 46, textAlign: "center", ...SMALL(serif), ...rise(l1) }}>{el.tail}</div>
    </div>
  );
};

/* ───────── pills3: tre pastiglie in colonna con il numero; quella detta in quel momento è piena (lime), le precedenti restano a contorno ───────── */
export const Pills3: React.FC<P<"pills3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const cs = el.items.map((_, i) => cueF(el, i, fps, 0.1 + i * 1.1)), fs = Math.min(...el.items.map((t) => fit(t, 640, 84))), ph = 106;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 3 * (ph + 14), fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.items.map((t, i) => {
        const l = local - cs[i], next = i < el.items.length - 1 ? local - cs[i + 1] : -1, act = 1 - clamp01(next / 5), s = pop(l, fps), side = i % 2 ? 1 : -1;
        const bg = `rgba(${Math.round(11 + (149 - 11) * act)},${Math.round(15 + (255 - 15) * act)},${Math.round(10 * (1 - act))},${0.72 + 0.28 * act})`, col = act > 0.5 ? INK : CREAM;
        return (
          <div key={i} style={{ position: "absolute", left: 0, width: W, top: i * (ph + 14), display: "flex", justifyContent: "center", opacity: clamp01(l / 3), transform: `translateX(${(1 - s) * side * 220}px) scale(${0.7 + 0.3 * s})` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, height: ph, padding: "0 44px 0 14px", borderRadius: ph / 2, background: bg, border: `6px solid ${act > 0.5 ? INK : CREAM}`, boxShadow: `0 10px 18px rgba(0,0,0,0.5)${act > 0.5 ? ", 0 0 34px rgba(149,255,0,0.45)" : ""}` }}>
              <div style={{ width: 74, height: 74, borderRadius: 37, background: act > 0.5 ? INK : BRAND.lime, color: act > 0.5 ? BRAND.lime : INK, fontWeight: 900, fontSize: 52, lineHeight: "74px", textAlign: "center" }}>{i + 1}</div>
              <div style={{ fontWeight: 900, fontSize: fs, lineHeight: 1, color: col, whiteSpace: "nowrap" }}>{t}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── silos: riga piccola; due scomparti separati si disegnano e le parole ci cadono dentro; il tratteggio continua a scorrere ───────── */
export const Silos: React.FC<P<"silos">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.2), c1 = cueF(el, 1, fps, 1.4), bw = 446, bh = 156, gap = 34, x0 = (W - bw * 2 - gap) / 2, fs = Math.min(fit(el.a, bw - 60, 100), fit(el.b, bw - 60, 100));
  const box = (i: number, text: string, c: number) => {
    const l = local - c, dr = interpolate(l, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), per = 2 * (bw + bh);
    return (
      <div key={i} style={{ position: "absolute", left: x0 + i * (bw + gap), top: 84, width: bw, height: bh, opacity: clamp01(l / 2) }}>
        <svg width={bw} height={bh} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.6))" }}>
          <rect x={3} y={3} width={bw - 6} height={bh - 6} rx={26} fill="rgba(11,15,10,0.72)" opacity={dr} />
          <rect x={3} y={3} width={bw - 6} height={bh - 6} rx={26} fill="none" stroke={CREAM} strokeWidth={7} strokeDasharray={dr < 1 ? `${per * dr} ${per}` : "26 16"} strokeDashoffset={dr < 1 ? 0 : -local * 1.6 * (i ? -1 : 1)} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: 0, width: bw, top: (bh - fs) / 2 - 2, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.white, whiteSpace: "nowrap", opacity: clamp01((l - 3) / 3), transform: `translateY(${(1 - pop(l - 3, fps)) * -70}px)` }}>{text}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 250, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      {box(0, el.a, c0)}
      {box(1, el.b, c1)}
    </div>
  );
};

/* ───────── invest: a sinistra le colonne crescono a ogni voce (l'ultima è lime, con la freccia); a destra le due voci; sotto il titolo ───────── */
export const Invest: React.FC<P<"invest">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 1.1), c2 = cueF(el, 2, fps, 2.5), l0 = local - c0, l1 = local - c1, l2 = local - c2;
  const fr = Math.min(fit(el.a, 560, 88), fit(el.b, 560, 88)), fb = fit(el.big, 900, 124), hs = [44, 74, 104, 134, 170], at = [l0, l0 - 4, l1, l1 - 4, l2];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 340, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={300} height={200} style={{ position: "absolute", left: 96, top: 0, overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.65))" }}>
        <line x1={0} y1={190} x2={292 * clamp01(local / 6)} y2={190} stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
        {hs.map((h, i) => { const g = soft(at[i], fps), last = i === 4; return <rect key={i} x={8 + i * 58} y={184 - h * g} width={44} height={h * g} rx={10} fill={last ? BRAND.lime : CREAM} stroke={INK} strokeWidth={5} opacity={clamp01(at[i] / 2)} style={last ? { filter: "drop-shadow(0 0 10px rgba(149,255,0,0.8))" } : undefined} />; })}
        <g opacity={clamp01(l2 / 3)} transform={`translate(262 ${184 - 170 * soft(l2, fps) - 22 - 5 * Math.sin(local / 5)})`}><path d="M-22 0 L0 -26 L22 0 M0 -26 V14" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><path d="M-22 0 L0 -26 L22 0 M0 -26 V14" fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
      <div style={{ position: "absolute", left: 430, top: 10, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
        <div style={{ ...BIG(fr, false), opacity: clamp01(l0 / 3), transform: `translateX(${(1 - soft(l0, fps)) * 60}px)` }}>{el.a}</div>
        <div style={{ ...BIG(fr, false), opacity: clamp01(l1 / 3), transform: `translateX(${(1 - soft(l1, fps)) * 60}px)` }}>{el.b}</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 208, textAlign: "center", ...BIG(fb, true), ...slam(l2, fps) }}>{el.big}</div>
    </div>
  );
};

/* ───────── levels: riga piccola; tre righe con i galloni (uno, due, tre): l'ultima è lime con le stelle ───────── */
export const Levels: React.FC<P<"levels">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const cs = el.items.map((_, i) => cueF(el, i, fps, 0.3 + i)), fs = Math.min(...el.items.map((t) => fit(t, 650, 92))), rh = 104, tw = 130 + 24 + fs * 0.6 * Math.max(...el.items.map((t) => t.length)), x0 = Math.max(70, (W - tw) / 2);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 76 + 3 * rh, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      {el.items.map((t, i) => {
        const l = local - cs[i], top = i === el.items.length - 1, s = pop(l, fps);
        return (
          <div key={i} style={{ position: "absolute", left: x0, top: 76 + i * rh, height: rh, display: "flex", alignItems: "center", gap: 24, opacity: clamp01(l / 3) }}>
            <svg width={130} height={rh} viewBox={`0 0 130 ${rh}`} style={{ overflow: "visible", filter: `drop-shadow(0 6px 8px rgba(0,0,0,0.7))${top ? " drop-shadow(0 0 10px rgba(149,255,0,0.7))" : ""}` }}>
              {Array.from({ length: i + 1 }, (_, j) => { const g = pop(l - j * 3, fps), yy = rh / 2 + 22 + (i * 11) - j * 22; return <g key={j} opacity={clamp01((l - j * 3) / 2)} transform={`translate(0 ${(1 - g) * 26})`}><path d={`M26 ${yy} L65 ${yy - 26} L104 ${yy}`} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><path d={`M26 ${yy} L65 ${yy - 26} L104 ${yy}`} fill="none" stroke={top ? BRAND.lime : CREAM} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
            </svg>
            <div style={{ ...BIG(fs, top), transform: `translateX(${(1 - s) * 70}px) scale(${1 + (1 - s) * 0.2})`, transformOrigin: "0 50%" }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── plus: riga piccola; prima riga; il segno più scatta tra le due; seconda riga lime con le stelle che brillano ───────── */
export const Plus: React.FC<P<"plus">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1), c1 = cueF(el, 1, fps, 2.2), c2 = cueF(el, 2, fps, 2.8), l0 = local - c0, l1 = local - c1, l2 = local - c2, fa = fit(el.a, 900, 100), fb = fit(el.b, 900, 132), ty = 78 + fa + 72, half = Math.min(470, fb * 0.3 * el.b.length);
  const star = (x: number, y: number, r: number, ph: number) => { const tw = 0.55 + 0.45 * Math.sin(local / 3.2 + ph), q = r * 0.26; return <path key={ph} d={`M${x} ${y - r} L${x + q} ${y - q} L${x + r} ${y} L${x + q} ${y + q} L${x} ${y + r} L${x - q} ${y + q} L${x - r} ${y} L${x - q} ${y - q} Z`} fill={CREAM} stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={tw * clamp01((l2 - 4) / 4)} transform={`rotate(${local * 1.5 + ph * 40} ${x} ${y})`} />; };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: ty + fb, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 78, textAlign: "center", ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.a}</div>
      <svg width={W} height={72} style={{ position: "absolute", left: 0, top: 78 + fa, overflow: "visible", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.7)) drop-shadow(0 0 10px rgba(149,255,0,0.6))", opacity: clamp01(l1 / 2) }}>
        <g transform={`translate(${W / 2} 36) scale(${pop(l1, fps)}) rotate(${(1 - soft(l1, fps)) * -180})`}><circle r={30} fill={BRAND.lime} stroke={INK} strokeWidth={6} /><path d="M-15 0 H15 M0 -15 V15" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: ty, textAlign: "center", ...BIG(fb, true), ...slam(l2, fps, 0.5) }}>{el.b}</div>
      <svg width={W} height={fb + 40} style={{ position: "absolute", left: 0, top: ty - 20, overflow: "visible", filter: "drop-shadow(0 4px 5px rgba(0,0,0,0.7))" }}>
        {star(W / 2 - half - 26, 26, 24, 0)}{star(W / 2 + half + 30, fb + 6, 20, 2.1)}{star(W / 2 + half + 8, 14, 15, 4.2)}
      </svg>
    </div>
  );
};
