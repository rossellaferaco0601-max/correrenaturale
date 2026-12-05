import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, Check, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H2 (ogni reel della serie ha animazioni sue): `blocks` = le fondamenta come mattoni, uno si accende ·
   `formula` = velocità = passo × cadenza, costruita sulle parole, poi «ottimizza entrambi» · `level` = livella a bolla che trova l'equilibrio. */

const CARD: React.CSSProperties = { borderRadius: 30, background: "linear-gradient(135deg, #5C9439 0%, #49762E 45%, #2F4D1E 100%)", border: "3px solid rgba(244,241,229,0.55)", boxShadow: "0 22px 50px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.25)" };
const Two: React.FC<{ small: string; big: string; l: number; lBig: number; lime?: boolean; max?: number }> = ({ small, big, l, lBig, lime, max = 150 }) => {
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const sp = spring({ frame: lBig, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } }), fs = fit(big, 900, max);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, textTransform: "uppercase", lineHeight: 0.98 }}>
      <div style={{ fontWeight: 700, fontSize: 66, color: CREAM, letterSpacing: 1, textShadow: EDGE, ...stroke(5), ...small2(serif, 66), opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` }}>{small}</div>
      <div style={{ fontWeight: 900, fontSize: fs, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? `${EDGE}, 0 0 44px rgba(149,255,0,0.4)` : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(lBig / 3), filter: lBig < 5 ? `blur(${Math.max(0, 1 - lBig / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sp) * 0.5})` }}>{big}</div>
    </div>
  );
};

/* ───────── blocks: n mattoni numerati cadono in fila sotto il titolo; alla seconda parola uno solo si alza e si accende, gli altri si spengono ───────── */
export const Blocks: React.FC<P<"blocks">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.2), c1 = cueF(el, 1, fps, 4), two = local >= c1;
  const bw = 112, gap = 14, x0 = (W - el.n * bw - (el.n - 1) * gap) / 2, swap = clamp01((local - c1) / 5);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 350, fontFamily: FONT, opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, opacity: two ? swap : 1 }}>
        {two ? <Two small={el.small2} big={el.big2} l={local - c1} lBig={local - c1 - 3} lime /> : <Two small={el.small} big={el.big} l={local} lBig={local - c0} />}
      </div>
      {Array.from({ length: el.n }, (_, i) => {
        const l = local - c0 - 4 - i * 2; if (l < 0) return null;
        const sp = spring({ frame: l, fps, config: { damping: 11, stiffness: 230, mass: 0.7 } }), on = two && i + 1 === el.pick, k = two ? spring({ frame: local - c1, fps, config: { damping: 12, stiffness: 200, mass: 0.7 } }) : 0;
        const pulse = on ? 1 + 0.05 * Math.sin((local - c1) / 4.5) : 1;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * (bw + gap), top: 258 - (1 - sp) * 200 - (on ? 12 * k : 0), width: bw, height: 84, borderRadius: 18, background: on ? BRAND.lime : "linear-gradient(160deg, #F4F1E5 0%, #D9D4BF 100%)", border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: on ? "0 0 34px rgba(149,255,0,0.8), 0 10px 20px rgba(0,0,0,0.6)" : "0 10px 20px rgba(0,0,0,0.6)", opacity: clamp01(l / 3) * (two && !on ? 1 - 0.6 * k : 1), transform: `scale(${pulse * (on ? 1 + 0.12 * k : 1)}) rotate(${(1 - sp) * (i % 2 ? 9 : -9)}deg)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 60, color: INK }}>{i + 1}</div>
        );
      })}
    </div>
  );
};

/* ───────── formula: «VELOCITÀ =» poi due carte a tutta larghezza unite da «×»; all'ultima parola la riga in alto cambia e su tutte e due sale una freccia ───────── */
const Ruler: React.FC<{ t: number }> = ({ t }) => { const w = 34 + 14 * (0.5 + 0.5 * Math.sin(t * 3.2)); return (
  <svg width={110} height={84} viewBox="0 0 110 84"><path d={`M${55 - w} 42 L${55 + w} 42 M${55 - w} 22 L${55 - w} 62 M${55 + w} 22 L${55 + w} 62 M${55 - w + 14} 30 L${55 - w} 42 L${55 - w + 14} 54 M${55 + w - 14} 30 L${55 + w} 42 L${55 + w - 14} 54`} fill="none" stroke={BRAND.lime} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg>
); };
const Metro: React.FC<{ t: number }> = ({ t }) => { const a = Math.sin(t * Math.PI * 3) * 26; return (
  <svg width={110} height={84} viewBox="0 0 110 84"><path d="M38 78 L48 8 L62 8 L72 78 Z" fill={INK} stroke={CREAM} strokeWidth={6} strokeLinejoin="round" /><g transform={`rotate(${a} 55 70)`}><line x1={55} y1={70} x2={55} y2={14} stroke={BRAND.lime} strokeWidth={7} strokeLinecap="round" /><circle cx={55} cy={30} r={8} fill={BRAND.lime} /></g></svg>
); };
const Up: React.FC<{ l: number }> = ({ l }) => (l < 0 ? null : (
  <svg width={70} height={84} viewBox="0 0 70 84" style={{ opacity: clamp01(l / 4), transform: `translateY(${-6 * Math.sin(l / 3.5)}px)` }}><path d="M35 76 L35 14 M12 38 L35 12 L58 38" fill="none" stroke={BRAND.lime} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></svg>
));
export const Formula: React.FC<P<"formula">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2, 3, 4].map((i) => cueF(el, i, fps, 0.2 + i * 1.5)), cw = 900, ch = 112, x = (W - cw) / 2;
  const opt = local >= c[4], lo = local - c[4], sw = spring({ frame: lo, fps, config: { damping: 13, stiffness: 240, mass: 0.7 } });
  const card = (i: number, top: number, cue: number, body: React.ReactNode) => { const l = local - cue; if (l < 0) return null; const sp = spring({ frame: l, fps, config: { damping: 14, stiffness: 170, mass: 0.8 } }); return (
    <div style={{ position: "absolute", left: x, width: cw, top, height: ch, ...CARD, border: opt ? `3px solid ${BRAND.lime}` : CARD.border, boxShadow: opt ? `0 0 30px rgba(149,255,0,${0.35 + 0.2 * Math.sin(lo / 5)}), 0 22px 50px rgba(0,0,0,0.55)` : CARD.boxShadow, display: "flex", alignItems: "center", gap: 18, padding: "0 26px", boxSizing: "border-box", opacity: clamp01(l / 4), transform: `translateX(${(i ? 1 : -1) * (1 - sp) * 420}px) scale(${opt ? 1 + 0.03 * sw * Math.max(0, 1 - lo / 14) : 1})` }}>{body}</div>
  ); };
  const topSize = fit(el.top, 760, 104), top2Size = fit(el.top2, 900, 104), l0 = local - c[0];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 370, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, height: 100, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 900, fontSize: topSize, lineHeight: 1, color: BRAND.white, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", opacity: clamp01(l0 / 3) * (opt ? 1 - clamp01(lo / 4) : 1), transform: `translateY(${opt ? -sw * 100 : (1 - spring({ frame: l0, fps, config: { damping: 13, stiffness: 220, mass: 0.7 } })) * 90}px)` }}>{el.top} <span style={{ color: BRAND.lime }}>=</span></div>
        {opt ? <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 900, fontSize: top2Size, lineHeight: 1, color: BRAND.lime, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", transform: `translateY(${(1 - sw) * 100}px)` }}>{el.top2}</div> : null}
      </div>
      {card(0, 108, c[1], <><Ruler t={t} /><div style={{ flex: 1, fontWeight: 900, fontSize: fit(el.a, 640, 70), color: BRAND.white, whiteSpace: "nowrap", textShadow: "0 4px 0 rgba(11,15,10,0.55)" }}>{el.a}</div><Up l={opt ? lo - 3 : -1} /></>)}
      {local >= c[2] ? <div style={{ position: "absolute", left: W / 2 - 34, top: 108 + ch - 16, width: 68, height: 68, borderRadius: 34, background: BRAND.lime, border: `5px solid ${INK}`, boxSizing: "border-box", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 56, lineHeight: 1, color: INK, transform: `scale(${spring({ frame: local - c[2], fps, config: { damping: 9, stiffness: 260, mass: 0.6 } })})` }}>×</div> : null}
      {card(1, 108 + ch + 36, c[2], <><Metro t={t} /><div style={{ fontWeight: 900, fontSize: 70, color: BRAND.white, whiteSpace: "nowrap", textShadow: "0 4px 0 rgba(11,15,10,0.55)" }}>{el.b}</div><div style={{ flex: 1, fontWeight: 800, fontSize: 56, color: BRAND.lime, whiteSpace: "nowrap", opacity: clamp01((local - c[3]) / 5), transform: `translateX(${(1 - clamp01((local - c[3]) / 6)) * -24}px)` }}>{el.bSub}</div><Up l={opt ? lo - 7 : -1} /></>)}
    </div>
  );
};

/* ───────── level: livella a bolla. La bolla oscilla e si ferma al centro sulla parola; la cornice diventa lime, sotto arriva la riga piccola ───────── */
export const Level: React.FC<P<"level">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.4), c1 = cueF(el, 1, fps, 2.4), l = local - c0, t = Math.max(0, l) / fps;
  const sp = spring({ frame: l, fps, config: { damping: 13, stiffness: 260, mass: 0.7 } }), fs = fit(el.big, 900, 136);
  // oscillazione smorzata: parte larga e in ~1,3 s è ferma al centro
  const amp = 250 * Math.exp(-t * 2.6), bx = (l < 0 ? 250 * Math.sin(local / 6) : amp * Math.cos(t * 7.5)), ok = l >= 0 && amp < 8, okK = ok ? clamp01((t - 1.33) * 6) : 0;
  const bw = 760, bh = 84, inK = clamp01(local / 6);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: ok ? BRAND.lime : BRAND.white, textShadow: ok ? `${EDGE}, 0 0 44px rgba(149,255,0,0.4)` : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sp) * 0.5})` }}>{el.big}</div>
      <div style={{ position: "absolute", left: (W - bw) / 2, top: 150, width: bw, height: bh, borderRadius: bh / 2, background: "linear-gradient(180deg, rgba(11,15,10,0.92), rgba(47,77,30,0.92))", border: `6px solid ${ok ? BRAND.lime : CREAM}`, boxSizing: "border-box", boxShadow: ok ? "0 0 30px rgba(149,255,0,0.6), 0 14px 30px rgba(0,0,0,0.6)" : "0 14px 30px rgba(0,0,0,0.6)", opacity: inK, transform: `scaleX(${0.6 + 0.4 * inK})`, overflow: "hidden" }}>
        {[-1, 1].map((d) => <div key={d} style={{ position: "absolute", left: bw / 2 - 6 + d * 62 - 3, top: 8, width: 6, height: bh - 28, background: CREAM, opacity: 0.8, borderRadius: 3 }} />)}
        <div style={{ position: "absolute", left: bw / 2 - 6 - 46 + bx, top: 7, width: 92, height: bh - 26, borderRadius: 40, background: "radial-gradient(circle at 35% 30%, #D8FF8A 0%, #95FF00 55%, #5CA800 100%)", boxShadow: "0 0 18px rgba(149,255,0,0.7)" }} />
      </div>
      {ok ? <div style={{ position: "absolute", left: (W + bw) / 2 - 30, top: 150 + bh / 2 - 34 }}><Check k={okK} size={68} /></div> : null}
      <div style={{ position: "absolute", left: 0, width: W, top: 252, textAlign: "center", fontWeight: 700, fontSize: 66, lineHeight: 1, color: CREAM, letterSpacing: 1, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), opacity: clamp01((local - c1) / 4), transform: `translateY(${(1 - clamp01((local - c1) / 5)) * 16}px)` }}>{el.sub}</div>
    </div>
  );
};
