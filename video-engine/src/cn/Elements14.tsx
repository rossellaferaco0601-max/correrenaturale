import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H4 (perché i saltelli): `rush` = titolo che arriva di corsa con le scie · `load` = bilanciere che si carica ·
   `trio` = tre qualità in colonna con il loro simbolo · `hop` = lettere che saltellano · `coil` = molla che lavora + etichette ·
   `spot` = palla che rimbalza sul posto, a tempo · `gauges` = due barre che si riempiono + titolo · `rebound` = traiettoria dei rimbalzi. */

const BEAT = 175 / 60;
const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });

/* ───────── rush: la riga grande entra da sinistra inclinata, con le scie; la seconda si scopre da sinistra a destra ───────── */
export const Rush: React.FC<P<"rush">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.4), c1 = cueF(el, 1, fps, 1.4), l0 = local - c0, l1 = local - c1;
  const k = interpolate(l0, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) });
  const fs = fit(el.big, 960, 150), fs2 = fit(el.big2, 900, 94), wipe = interpolate(l1, [0, 9], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 300, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 700, fontSize: 62, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), opacity: clamp01((local - 1) / 4), transform: `translateY(${(1 - clamp01((local - 1) / 5)) * 16}px)` }}>{el.small}</div>
      {/* scie: partono con la scritta e la superano */}
      {[0, 1, 2, 3, 4].map((i) => { const li = l0 - i, p = clamp01(li / 13), y = 92 + i * (fs * 0.2); return li < 0 || p >= 1 ? null : <div key={i} style={{ position: "absolute", top: y, left: -200 + p * (W + 200) - 420, width: 420 - i * 40, height: 10 - i, borderRadius: 6, background: `linear-gradient(90deg, rgba(149,255,0,0), ${BRAND.lime})`, opacity: 0.85 * (1 - p) }} />; })}
      <div style={{ position: "absolute", left: 0, width: W, top: 84, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 2), filter: l0 < 8 ? `blur(${(1 - k) * 22}px)` : undefined, transform: `translateX(${(1 - k) * -W * 0.8}px) skewX(${-6 - (1 - k) * 16}deg)` }}>{el.big}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 92 + fs, textAlign: "center", fontWeight: 900, fontSize: fs2, lineHeight: 1.05, color: BRAND.white, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", clipPath: `inset(-30% ${100 - wipe}% -40% -5%)`, transform: `skewX(-6deg) translateX(${(1 - wipe / 100) * -30}px)` }}>{el.big2}</div>
    </div>
  );
};

/* ───────── load: riga piccola, poi «PRONTE» e «AL CARICO»; sotto un bilanciere: sul carico i dischi entrano dai lati e l'asta flette ───────── */
export const Load: React.FC<P<"load">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.5), c1 = cueF(el, 1, fps, 2.6), l0 = local - c0, l1 = local - c1, lm = l0 - Math.round(0.45 * fps);
  const line = `${el.big} ${el.mid} ${el.lime}`, fs = fit(line, 940, 112), rod = clamp01(local / 8);
  const dip = l1 >= 4 ? Math.sin((l1 - 4) / 2.2) * Math.exp(-(l1 - 4) / 7) * 12 : 0;
  const word = (t: string, l: number, lime: boolean) => { const s = pop(l, fps); return <span style={{ display: "inline-block", color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 10}px)` : undefined, transform: `scale(${1 + (1 - s) * 0.45})`, transformOrigin: "50% 70%" }}>{t}</span>; };
  const plates = [{ h: 110, w: 40 }, { h: 88, w: 34 }, { h: 66, w: 28 }];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 300, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 700, fontSize: 62, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), opacity: clamp01(local / 4), transform: `translateY(${(1 - clamp01(local / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 82, display: "flex", justifyContent: "center", gap: "0.24em", fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", ...stroke(Math.max(6, fs * 0.05)) }}>
        {word(el.big, l0, false)}{word(el.mid, lm, false)}{word(el.lime, l1, true)}
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 196, height: 110, transform: `translateY(${dip}px)` }}>
        <div style={{ position: "absolute", left: W / 2 - 390 * rod, width: 780 * rod, top: 45, height: 20, borderRadius: 10, background: `linear-gradient(180deg, ${BRAND.white}, ${CREAM} 55%, #9A9684)`, boxShadow: "0 6px 14px rgba(0,0,0,0.6)", border: `3px solid ${INK}`, boxSizing: "border-box" }} />
        {[-1, 1].map((side) => plates.map((pl, i) => {
          const li = l1 - i * 2, s = spring({ frame: li, fps, config: { damping: 12, stiffness: 240, mass: 0.7 } }), x = W / 2 + side * (296 - i * 46) + side * (1 - s) * 520;
          return li < 0 ? null : <div key={`${side}${i}`} style={{ position: "absolute", left: x - pl.w / 2, top: 55 - pl.h / 2, width: pl.w, height: pl.h, borderRadius: 9, background: i === 1 ? "linear-gradient(180deg, #5C9439, #2F4D1E)" : `linear-gradient(180deg, #C8FF6E, ${BRAND.lime} 45%, #5FA800)`, border: `4px solid ${INK}`, boxSizing: "border-box", boxShadow: i === 1 ? "0 6px 12px rgba(0,0,0,0.6)" : "0 0 22px rgba(149,255,0,0.55), 0 6px 12px rgba(0,0,0,0.6)" }} />;
        }))}
        {[-1, 1].map((side) => <div key={side} style={{ position: "absolute", left: W / 2 + side * 340 - 10, top: 33, width: 20, height: 44, borderRadius: 6, background: CREAM, border: `3px solid ${INK}`, boxSizing: "border-box", opacity: rod }} />)}
      </div>
    </div>
  );
};

/* ───────── trio: tre qualità in colonna, ognuna con il suo simbolo nel cerchio; quella detta adesso è lime, le altre restano bianche ───────── */
const TrioIcon: React.FC<{ kind: "weight" | "spring" | "shield"; t: number }> = ({ kind, t }) => {
  const c = { fill: "none", stroke: BRAND.lime, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "weight") return <svg width={62} height={62} viewBox="0 0 48 48"><line x1={10} y1={24} x2={38} y2={24} {...c} /><rect x={5} y={14} width={7} height={20} rx={2.5} {...c} /><rect x={36} y={14} width={7} height={20} rx={2.5} {...c} /></svg>;
  if (kind === "spring") { const k = 1 + Math.sin(t * 7) * 0.16, pts = Array.from({ length: 9 }, (_, i) => `${24 + (i === 0 || i === 8 ? 0 : i % 2 ? -11 : 11)},${24 + (i - 4) * 4.4 * k}`).join(" "); return <svg width={62} height={62} viewBox="0 0 48 48"><polyline points={pts} {...c} /></svg>; }
  return <svg width={62} height={62} viewBox="0 0 48 48"><path d="M24 5 L40 11 V23 C40 33 33 40 24 44 C15 40 8 33 8 23 V11 Z" {...c} /><path d="M17 24 L22 29 L31 19" {...c} /></svg>;
};
export const Trio: React.FC<P<"trio">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const cues = el.items.map((_, i) => cueF(el, i, fps, 0.2 + i * 0.8));
  const lh = 106, fs = Math.min(...el.items.map((it) => fit(it.text, 700, 100)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: lh * el.items.length, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {/* filo che scende da un cerchio all'altro */}
      <div style={{ position: "absolute", left: 197, top: 50, width: 6, height: Math.max(0, clamp01((local - cues[0]) / Math.max(1, cues[el.items.length - 1] - cues[0] + 6)) * lh * (el.items.length - 1)), background: CREAM, borderRadius: 3, opacity: 0.8, boxShadow: "0 0 8px rgba(0,0,0,0.7)" }} />
      {el.items.map((it, i) => {
        const l = local - cues[i]; if (l < 0) return null;
        const s = pop(l, fps), now = i === el.items.length - 1 || local < cues[i + 1];
        return (
          <div key={i} style={{ position: "absolute", left: 152, top: i * lh, height: lh, display: "flex", alignItems: "center", gap: 26 }}>
            <div style={{ width: 96, height: 96, borderRadius: 48, background: "radial-gradient(circle at 40% 30%, #2A4420 0%, #0B0F0A 100%)", border: `5px solid ${now ? BRAND.lime : CREAM}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: now ? "0 0 26px rgba(149,255,0,0.6), 0 8px 16px rgba(0,0,0,0.6)" : "0 8px 16px rgba(0,0,0,0.6)", transform: `scale(${s}) rotate(${(1 - s) * -160}deg)` }}><TrioIcon kind={it.icon} t={t} /></div>
            <div style={{ fontWeight: 900, fontSize: fs, lineHeight: 1, color: now ? BRAND.lime : BRAND.white, textShadow: now ? GLOW : EDGE, ...stroke(6), whiteSpace: "nowrap", opacity: clamp01(l / 3), filter: l < 5 ? `blur(${(1 - l / 5) * 10}px)` : undefined, transform: `translateX(${(1 - s) * -70}px)` }}>{it.text}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── hop: le lettere della parola saltellano una dopo l'altra (un'onda continua); sotto la seconda parola e la riga piccola ───────── */
export const Hop: React.FC<P<"hop">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c1 = cueF(el, 0, fps, 0.75), c2 = cueF(el, 1, fps, 1.6), l1 = local - c1, l2 = local - c2;
  const fs = fit(el.big, 900, 132), fs2 = fit(el.big2, 900, 96), s1 = pop(l1, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 320, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, display: "flex", justifyContent: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, ...stroke(Math.max(6, fs * 0.05)) }}>
        {[...el.big].map((ch, i) => {
          const li = local - i * 1.5, s = spring({ frame: li, fps, config: { damping: 10, stiffness: 260, mass: 0.6 } }), ph = (t * BEAT * 0.5 - i * 0.16) % 1, p = ph < 0 ? ph + 1 : ph;
          const up = li > 10 ? Math.max(0, 4 * p * (1 - p) * 2 - 1) * 26 : 0, sq = li > 10 && p < 0.12 ? 1 - (0.12 - p) * 1.1 : 1;
          return <span key={i} style={{ display: "inline-block", textShadow: GLOW, opacity: clamp01(li / 2), transform: `translateY(${(1 - s) * -70 - up}px) scaleY(${sq})`, transformOrigin: "50% 100%" }}>{ch}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: fs + 4, textAlign: "center", fontWeight: 900, fontSize: fs2, lineHeight: 1, color: BRAND.white, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", opacity: clamp01(l1 / 3), filter: l1 < 5 ? `blur(${Math.max(0, 1 - l1 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - s1) * 0.4})` }}>{el.big2}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: fs + fs2 + 14, textAlign: "center", fontWeight: 700, fontSize: 60, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 58), opacity: clamp01(l2 / 4), transform: `translateY(${(1 - clamp01(l2 / 5)) * 16}px)` }}>{el.small}</div>
    </div>
  );
};

/* ───────── coil: una molla che si allunga e si accorcia; sulla parola diventa lime e arriva il titolo; poi le etichette, una per parola ───────── */
export const Coil: React.FC<P<"coil">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.75), l0 = local - c0, on = l0 >= 0, inK = soft(local, fps), sb = pop(l0, fps);
  const amp = on ? 150 : 40, len = (560 + amp * Math.sin(t * Math.PI * 2 * 1.15)) * inK, N = 16, xa = W / 2 - len / 2;
  const pts = Array.from({ length: N + 1 }, (_, i) => `${xa + (len * i) / N},${i === 0 || i === N ? 42 : i % 2 ? 10 : 74}`).join(" ");
  const fs = fit(el.big, 900, 110), col = on ? BRAND.lime : CREAM;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 300, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={W} height={90} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: on ? "drop-shadow(0 0 14px rgba(149,255,0,0.55)) drop-shadow(0 6px 8px rgba(0,0,0,0.7))" : "drop-shadow(0 6px 8px rgba(0,0,0,0.7))", opacity: clamp01(local / 3) }}>
        <polyline points={pts} fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts} fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        {[xa, xa + len].map((x, i) => <rect key={i} x={x - 9} y={8} width={18} height={68} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: 94, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 12}px)` : undefined, transform: `scaleX(${1 + (1 - sb) * 0.35}) scaleY(${1 - (1 - sb) * 0.15})` }}>{el.big}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 94 + fs + 14, display: "flex", justifyContent: "center", gap: 16 }}>
        {el.tags.map((tg, i) => { const l = local - cueF(el, i + 1, fps, 2.2 + i * 0.6), s = pop(l, fps); return (
          <div key={i} style={{ height: 88, padding: "0 28px", borderRadius: 44, display: "flex", alignItems: "center", background: "linear-gradient(135deg, #5C9439 0%, #49762E 45%, #2F4D1E 100%)", border: "3px solid rgba(244,241,229,0.6)", boxShadow: "0 14px 30px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.25)", fontWeight: 900, fontSize: 64, color: BRAND.white, whiteSpace: "nowrap", textShadow: "0 4px 0 rgba(11,15,10,0.55)", opacity: clamp01(l / 3), transform: `translateY(${(1 - s) * 50}px) scale(${0.8 + 0.2 * s})` }}>{tg}</div>
        ); })}
      </div>
    </div>
  );
};

/* ───────── spot: una palla rimbalza sul posto a tempo (un salto per battito) sopra un bersaglio; accanto il titolo e la riga piccola ───────── */
export const Spot: React.FC<P<"spot">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.7), c1 = cueF(el, 1, fps, 1.5), l0 = local - c0, l1 = local - c1, inK = soft(local, fps), sb = pop(l0, fps);
  const p = (t * BEAT) % 1, hgt = 4 * p * (1 - p) * 128, sq = p < 0.14 ? (0.14 - p) / 0.14 : p > 0.86 ? (p - 0.86) / 0.14 : 0, fs = fit(el.big, 600, 150);
  const cx = 216, floor = 236, R = 44;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 300, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={420} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: clamp01(local / 3), transform: `scale(${0.6 + 0.4 * inK})`, transformOrigin: `${cx}px ${floor}px` }}>
        <ellipse cx={cx} cy={floor + 8} rx={118} ry={30} fill="rgba(11,15,10,0.55)" stroke={CREAM} strokeWidth={6} />
        <ellipse cx={cx} cy={floor + 8} rx={70 + p * 70} ry={17 + p * 17} fill="none" stroke={BRAND.lime} strokeWidth={6 * (1 - p)} opacity={1 - p} />
        <ellipse cx={cx} cy={floor + 8} rx={46 - (hgt / 128) * 20} ry={11 - (hgt / 128) * 5} fill="rgba(11,15,10,0.75)" />
        <g transform={`translate(${cx} ${floor - hgt}) scale(${1 + sq * 0.22} ${1 - sq * 0.26})`}>
          <circle cx={0} cy={-R} r={R} fill={BRAND.lime} stroke={INK} strokeWidth={6} style={{ filter: "drop-shadow(0 0 16px rgba(149,255,0,0.7))" }} />
          <ellipse cx={-13} cy={-R - 15} rx={13} ry={8} fill="rgba(255,255,255,0.6)" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 388, top: 44, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, lineHeight: 1 }}>
        <div style={{ fontWeight: 900, fontSize: fs, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.45})`, transformOrigin: "0 60%" }}>{el.big}</div>
        <div style={{ fontWeight: 700, fontSize: 60, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 56), whiteSpace: "nowrap", opacity: clamp01(l1 / 4), transform: `translateX(${(1 - clamp01(l1 / 6)) * -24}px)` }}>{el.small}</div>
      </div>
    </div>
  );
};

/* ───────── gauges: riga piccola, due barre che si riempiono ognuna sulla sua parola, poi il titolo grande ───────── */
export const Gauges: React.FC<P<"gauges">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.rows.length, cb = cueF(el, n, fps, 3), lb = local - cb, sb = pop(lb, fps), fs = fit(el.big, 940, 110);
  const lw = 570, tw = 900 - lw - 20, rh = 104;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 380, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.rows.map((r, i) => {
        const l = local - cueF(el, i, fps, i * 1.3), s = soft(l, fps), fill = interpolate(l, [2, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }), done = fill > 0.98, flash = done ? Math.max(0, 1 - (l - 22) / 8) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: 90, width: 900, top: i * rh, height: rh, display: "flex", alignItems: "center", gap: 20, opacity: clamp01(l / 3), transform: `translateX(${(1 - s) * -60}px)` }}>
            <div style={{ width: lw, fontWeight: 900, fontSize: fit(r, lw, 86), lineHeight: 1, color: done ? BRAND.lime : BRAND.white, textShadow: done ? GLOW : EDGE, ...stroke(6), whiteSpace: "nowrap" }}>{r}</div>
            <div style={{ position: "relative", width: tw, height: 46, borderRadius: 23, background: "rgba(11,15,10,0.82)", border: `4px solid ${CREAM}`, boxSizing: "border-box", boxShadow: `0 8px 18px rgba(0,0,0,0.6), 0 0 ${30 * flash}px rgba(149,255,0,${0.8 * flash})`, overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, borderRadius: 16, background: `linear-gradient(90deg, #5FA800, ${BRAND.lime} 70%, #D9FF9A)` }} />
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: W, top: n * rh + 8, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(lb / 3), filter: lb < 5 ? `blur(${Math.max(0, 1 - lb / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.4})` }}>{el.big}</div>
    </div>
  );
};

/* ───────── rebound: una palla attraversa lo schermo a rimbalzi tutti alti uguali (niente energia persa) e lascia la traiettoria; poi il titolo ───────── */
export const Rebound: React.FC<P<"rebound">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.5), l0 = local - c0, sb = pop(l0, fps), fs = fit(el.big, 940, 112);
  const NB = 4, x0 = 110, bw = (W - 2 * x0) / NB, floor = 150, hh = 126, u = Math.min(NB, t * 2.6);
  const at = (v: number) => { const sg = Math.min(NB - 1, Math.floor(v)), p = v - sg; return { x: x0 + bw * (sg + p), y: floor - 4 * p * (1 - p) * hh }; };
  const pts = Array.from({ length: Math.max(2, Math.ceil(u * 16) + 1) }, (_, i) => { const q = at(Math.min(u, i / 16)); return `${q.x},${q.y}`; }).join(" ");
  const b = at(u), R = 30;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 300, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={W} height={190} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.7))" }}>
        <line x1={x0 - 40} y1={floor + 6} x2={x0 - 40 + (W - 2 * x0 + 80) * clamp01(local / 8)} y2={floor + 6} stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
        {Array.from({ length: NB + 1 }, (_, i) => { const hit = u >= i, age = (u - i) / 2.6 * fps; return hit ? <ellipse key={i} cx={x0 + bw * i} cy={floor + 6} rx={16 + Math.min(1, age / 10) * 26} ry={5 + Math.min(1, age / 10) * 7} fill="none" stroke={BRAND.lime} strokeWidth={5} opacity={Math.max(0.25, 1 - age / 14)} /> : null; })}
        <polyline points={pts} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts} fill="none" stroke={BRAND.lime} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 17" />
        <circle cx={b.x} cy={b.y - R} r={R} fill={BRAND.lime} stroke={INK} strokeWidth={6} style={{ filter: "drop-shadow(0 0 14px rgba(149,255,0,0.7))" }} />
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: 178, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.4})` }}>{el.big}</div>
    </div>
  );
};
