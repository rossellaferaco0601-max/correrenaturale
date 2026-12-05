import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H3 (il metronomo): `metro` = metronomo grande che batte accanto al titolo · `appcard` = scheda dell'app con
   quadrante (icona, bpm che sale, timer) e i passi che scorrono · `flip` = interruttore «sempre acceso» che si spegne, poi la frase vera ·
   `steady` = battiti irregolari che si mettono in riga. */

const CARD: React.CSSProperties = { borderRadius: 34, background: "linear-gradient(135deg, #5C9439 0%, #49762E 45%, #2F4D1E 100%)", border: "3px solid rgba(244,241,229,0.55)", boxShadow: "0 22px 50px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.25)" };
const BEAT = 175 / 60; // battiti al secondo
/** metronomo: corpo a trapezio, asta lime che oscilla (un battito per estremo), punto che lampeggia sul battito */
const MetroArt: React.FC<{ t: number; size: number }> = ({ t, size }) => {
  const a = Math.sin(t * Math.PI * BEAT) * 24, hit = Math.pow(Math.abs(Math.sin(t * Math.PI * BEAT)), 8);
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 200 260" style={{ filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.6))" }}>
      <path d="M52 236 L78 26 Q100 10 122 26 L148 236 Z" fill="#17240F" stroke={CREAM} strokeWidth={9} strokeLinejoin="round" />
      <rect x={36} y={226} width={128} height={24} rx={10} fill={CREAM} />
      {[70, 100, 130, 160, 190].map((y) => <line key={y} x1={90} y1={y} x2={110} y2={y} stroke={CREAM} strokeWidth={4} opacity={0.5} />)}
      <g transform={`rotate(${a} 100 214)`}><line x1={100} y1={214} x2={100} y2={34} stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" /><rect x={84} y={78} width={32} height={26} rx={7} fill={BRAND.lime} stroke={INK} strokeWidth={4} /></g>
      <circle cx={100} cy={214} r={9 + 5 * hit} fill={BRAND.lime} opacity={0.6 + 0.4 * hit} />
    </svg>
  );
};

export const Metro: React.FC<P<"metro">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.5), l = local - c0, sp = spring({ frame: local, fps, config: { damping: 11, stiffness: 200, mass: 0.8 } }), sb = spring({ frame: l, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
  const fs = fit(el.big, 640, 150);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 280, fontFamily: FONT, display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: out8(local, durF) }}>
      <div style={{ transform: `scale(${sp}) rotate(${(1 - sp) * -20}deg)`, transformOrigin: "50% 100%" }}><MetroArt t={local / fps} size={196} /></div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6, textTransform: "uppercase", lineHeight: 0.98 }}>
        <div style={{ fontWeight: 700, fontSize: 62, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), opacity: clamp01((local - 3) / 4), transform: `translateX(${(1 - clamp01((local - 3) / 6)) * -24}px)`, whiteSpace: "nowrap" }}>{el.small}</div>
        <div style={{ fontWeight: 900, fontSize: fs, color: BRAND.lime, textShadow: `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.5})`, transformOrigin: "0 60%" }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── appcard: scheda dell'app. A sinistra il quadrante cambia a ogni passo, a destra le due righe del passo salgono a rullo ───────── */
export const AppCard: React.FC<P<"appcard">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const cues = el.steps.map((_, i) => cueF(el, i, fps, i * 2.5));
  let n = 0; cues.forEach((c, i) => { if (local >= c) n = i; });
  const st = el.steps[n], l = local - cues[n], sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 150, mass: 0.9 } }), sw = spring({ frame: l, fps, config: { damping: 14, stiffness: 220, mass: 0.7 } });
  const exit = interpolate(local, [durF - 8, durF], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const cw = 900, ch = 286, D = 216, beat = Math.pow(Math.abs(Math.sin(t * Math.PI * BEAT)), 10);
  // il numero sale solo la prima volta che compare: se anche il passo prima mostrava i bpm resta fermo
  const num = st.dial === "bpm" && !(n > 0 && el.steps[n - 1].dial === "bpm") ? String(Math.round(interpolate(l, [0, 16], [120, Number(st.value)], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }))) : st.value ?? "";
  return (
    <div style={{ position: "absolute", left: (W - cw) / 2, width: cw, top: H * el.y, height: ch, perspective: 1400, fontFamily: FONT }}>
      <div style={{ position: "absolute", inset: 0, ...CARD, opacity: clamp01(local / 4) * (1 - exit), transform: `translateY(${(1 - sp) * 260 + exit * 200 + Math.sin(t * 1.6) * 5}px) rotateX(${(1 - sp) * -35 + Math.cos(t * 1.2) * 2}deg) rotateY(${Math.sin(t * 1.1) * 3}deg)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 30, top: (ch - D) / 2, width: D, height: D, borderRadius: D / 2, background: "radial-gradient(circle at 40% 30%, #22361A 0%, #0B0F0A 100%)", border: `6px solid ${st.dial === "icon" ? CREAM : BRAND.lime}`, boxSizing: "border-box", boxShadow: st.dial === "bpm" ? `0 0 ${14 + 26 * beat}px rgba(149,255,0,${0.35 + 0.5 * beat})` : "0 8px 18px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${0.8 + 0.2 * sw + (st.dial === "bpm" ? 0.03 * beat : 0)})` }}>
          {st.dial === "icon" ? <MetroArt t={t} size={112} /> : (
            <>
              <div style={{ fontWeight: 900, fontSize: st.dial === "bpm" ? 96 : 84, lineHeight: 0.95, color: BRAND.lime }}>{num}</div>
              <div style={{ fontWeight: 800, fontSize: 40, lineHeight: 1, color: CREAM, letterSpacing: 3 }}>{st.dial === "bpm" ? "BPM" : "MIN"}</div>
            </>
          )}
          {st.dial === "timer" ? <svg width={D} height={D} style={{ position: "absolute", inset: -6 }}><circle cx={D / 2} cy={D / 2} r={D / 2 - 12} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(l / 50)} transform={`rotate(-90 ${D / 2} ${D / 2})`} opacity={0.9} /></svg> : null}
        </div>
        <div style={{ position: "absolute", left: 278, right: 26, top: 26, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 50, color: CREAM, letterSpacing: 3, textTransform: "uppercase", ...small2(serif, 46) }}>{st.label}</div>
          <div style={{ display: "flex", gap: 9 }}>{Array.from({ length: el.of }, (_, i) => <div key={i} style={{ width: i + 1 === st.n ? 50 : 20, height: 20, borderRadius: 10, background: i + 1 <= st.n ? BRAND.lime : "rgba(244,241,229,0.35)" }} />)}</div>
        </div>
        <div style={{ position: "absolute", left: 278, right: 20, top: 98, height: 170, overflow: "hidden" }}>
          {st.lines.map((ln, i) => { const li = l - i * 3, s2 = spring({ frame: li, fps, config: { damping: 15, stiffness: 210, mass: 0.7 } }); return (
            <div key={`${n}-${i}`} style={{ fontWeight: 900, fontSize: fit(ln, 590, 76), lineHeight: 1.08, color: i ? BRAND.lime : BRAND.white, textTransform: "uppercase", whiteSpace: "nowrap", textShadow: "0 4px 0 rgba(11,15,10,0.55)", opacity: clamp01(li / 3), transform: `translateY(${(1 - s2) * 80}px)` }}>{ln}</div>
          ); })}
        </div>
      </div>
    </div>
  );
};

/* ───────── flip: riga con interruttore acceso; alla prima parola si spegne e la scritta viene cancellata; alla seconda arriva la frase vera ───────── */
export const Flip: React.FC<P<"flip">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.5), c1 = cueF(el, 1, fps, 3), sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 170, mass: 0.8 } });
  const off = spring({ frame: local - c0, fps, config: { damping: 12, stiffness: 260, mass: 0.6 } }), sk = clamp01((local - c0 - 3) / 6), l1 = local - c1, sb = spring({ frame: l1, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
  const fs = fit(el.big, 900, 110), lfs = fit(el.label, 560, 76);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 90, width: 900, top: 0, height: 124, ...CARD, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px 0 34px", boxSizing: "border-box", opacity: clamp01(local / 4), transform: `translateY(${(1 - sp) * 60}px) scale(${1 - 0.04 * clamp01(l1 / 6)})` }}>
        <div style={{ position: "relative", fontWeight: 900, fontSize: lfs, color: BRAND.white, whiteSpace: "nowrap", opacity: 1 - 0.3 * sk, textShadow: "0 4px 0 rgba(11,15,10,0.55)" }}>{el.label}
          <div style={{ position: "absolute", left: "-2%", top: "48%", height: 8, width: `${104 * sk}%`, background: CORAL, borderRadius: 5 }} />
        </div>
        <div style={{ width: 168, height: 88, borderRadius: 44, background: off > 0.5 ? "#59645A" : BRAND.lime, border: `5px solid ${INK}`, boxSizing: "border-box", position: "relative", boxShadow: off > 0.5 ? "inset 0 4px 10px rgba(0,0,0,0.5)" : "0 0 26px rgba(149,255,0,0.7)" }}>
          <div style={{ position: "absolute", top: 5, left: 5 + 80 * (1 - off), width: 68, height: 68, borderRadius: 34, background: CREAM, boxShadow: "0 4px 8px rgba(0,0,0,0.5)" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 146, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, lineHeight: 0.98 }}>
        <div style={{ fontWeight: 700, fontSize: 62, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), opacity: clamp01(l1 / 4), transform: `translateY(${(1 - clamp01(l1 / 5)) * 16}px)` }}>{el.small}</div>
        <div style={{ fontWeight: 900, fontSize: fs, color: BRAND.lime, textShadow: `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01((l1 - 2) / 3), filter: l1 < 7 ? `blur(${Math.max(0, 1 - (l1 - 2) / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.4})` }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── steady: una fila di battiti sparsi e tremolanti; sulla parola si mettono in riga a distanza uguale e diventano lime ───────── */
export const Steady: React.FC<P<"steady">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 2), c1 = cueF(el, 1, fps, 3.5), l = local - c0, l1 = local - c1;
  const k = spring({ frame: l, fps, config: { damping: 15, stiffness: 120, mass: 0.9 } }), N = 15, bw = 860, x0 = (W - bw) / 2, fs = fit(el.a, 900, 104), sb = spring({ frame: l, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
  const head = ((t * BEAT) % N); // il battito che «suona» adesso
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: x0 - 20, width: bw + 40, top: 0, height: 116, borderRadius: 26, background: "linear-gradient(180deg, rgba(11,15,10,0.88), rgba(47,77,30,0.88))", border: `5px solid ${l >= 8 ? BRAND.lime : CREAM}`, boxSizing: "border-box", boxShadow: "0 14px 30px rgba(0,0,0,0.6)", opacity: clamp01(local / 5), transform: `scaleX(${0.7 + 0.3 * clamp01(local / 7)})` }} />
      {Array.from({ length: N }, (_, i) => {
        const reg = x0 + 30 + (i * (bw - 60)) / (N - 1), jit = Math.sin(i * 12.9898) * 43758.5453, r = jit - Math.floor(jit), wob = Math.sin(t * 6 + i * 2.1) * 9;
        const x = reg + (1 - k) * ((r - 0.5) * 70 + wob), hh = 44 + (1 - k) * (r * 34 - 10) + k * 22, on = Math.abs(head - i) < 0.5 && l >= 0;
        return <div key={i} style={{ position: "absolute", left: x - 7, top: 58 - hh / 2 - (on ? 6 : 0), width: 14, height: hh + (on ? 12 : 0), borderRadius: 7, background: l >= 0 ? BRAND.lime : CREAM, opacity: clamp01((local - i) / 4) * (l >= 0 ? (on ? 1 : 0.55 + 0.45 * (1 - k)) : 0.85), boxShadow: on ? "0 0 18px rgba(149,255,0,0.9)" : "none" }} />;
      })}
      <div style={{ position: "absolute", left: 0, width: W, top: 134, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.lime, textShadow: `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - sb) * 0.4})` }}>{el.a}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 134 + fs + 12, textAlign: "center", fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 58), opacity: clamp01(l1 / 4), transform: `translateY(${(1 - clamp01(l1 / 5)) * 16}px)` }}>{el.b}</div>
    </div>
  );
};
