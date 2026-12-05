import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H5 (come si fanno i saltelli): `ask` = domanda che si ribalta in avanti · `passo` = passo numerato con il suo
   disegno di oggetti (suole che si allargano, contatore dei bpm, palla sui battiti, scarpa che bacia terra con il tallone) ·
   `duetto` = una parola leggera che galleggia e una ferma tra quattro angoli · `power` = parola semplice, poi quella potente che esplode ·
   `firststep` = tre righe a gradini con la freccia che parte. */

const BEAT = 175 / 60;
const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });

/* ───────── ask: riga piccola di contesto, poi la domanda: ogni parola si ribalta in avanti, il punto di domanda rimbalza ───────── */
export const Ask: React.FC<P<"ask">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const words = el.big.replace(/\?$/, "").split(" "), fs = fit(el.big, 940, 150);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 260, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01(local / 3) }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 86, display: "flex", justifyContent: "center", gap: "0.22em", perspective: 900, fontWeight: 900, fontSize: fs, lineHeight: 1, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" }}>
        {words.map((w, i) => { const l = local - 1 - i * 3, s = spring({ frame: l, fps, config: { damping: 12, stiffness: 230, mass: 0.7 } }); return <span key={i} style={{ display: "inline-block", color: BRAND.white, textShadow: EDGE, opacity: clamp01(l / 2), transform: `rotateX(${(1 - s) * 88}deg)`, transformOrigin: "50% 100%" }}>{w}</span>; })}
        {el.big.endsWith("?") ? (() => { const l = local - 1 - words.length * 3, s = spring({ frame: l, fps, config: { damping: 7, stiffness: 240, mass: 0.6 } }); return <span style={{ display: "inline-block", marginLeft: "-0.14em", color: BRAND.lime, textShadow: GLOW, opacity: clamp01(l / 2), transform: `scale(${s * 1.15}) rotate(${(1 - s) * -40 + Math.sin(t * 7) * 5}deg)`, transformOrigin: "50% 90%" }}>?</span>; })() : null}
      </div>
    </div>
  );
};

/* ───────── passo: in alto il disegno del passo, sotto il numero nel cerchio e il titolo. Indizi: [titolo, disegno] ───────── */
const Feet: React.FC<{ k: number }> = ({ k }) => {
  const d = 52 + k * 132, sole = (x: number, rot: number) => (
    <g transform={`translate(${x} 80) rotate(${rot})`}>
      <path d="M-26 -52 Q-30 -76 0 -76 Q30 -76 26 -52 L22 44 Q22 74 0 74 Q-22 74 -22 44 Z" fill={CREAM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[-48, -30, -12, 30, 48].map((y) => <line key={y} x1={-15} y1={y} x2={15} y2={y} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.55} />)}
    </g>
  );
  return (
    <svg width={W} height={160} style={{ overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.65))" }}>
      {sole(W / 2 - d, -5 * k)}{sole(W / 2 + d, 5 * k)}
      {k > 0.05 ? <g opacity={clamp01(k * 2)} stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1={W / 2 - d + 52} y1={80} x2={W / 2 + d - 52} y2={80} stroke={INK} strokeWidth={17} />
        <line x1={W / 2 - d + 52} y1={80} x2={W / 2 + d - 52} y2={80} />
        <polyline points={`${W / 2 - d + 74},62 ${W / 2 - d + 52},80 ${W / 2 - d + 74},98`} /><polyline points={`${W / 2 + d - 74},62 ${W / 2 + d - 52},80 ${W / 2 + d - 74},98`} />
      </g> : null}
    </svg>
  );
};
const Bpm: React.FC<{ l: number; t: number; value: string }> = ({ l, t, value }) => {
  const beat = Math.pow(Math.abs(Math.sin(t * Math.PI * BEAT)), 10), on = l >= 0, dw = 96, dh = 128;
  return (
    <div style={{ position: "absolute", left: W / 2 - 290, top: 6, width: 580, height: 150, borderRadius: 34, background: "linear-gradient(180deg, rgba(11,15,10,0.92), rgba(34,54,26,0.92))", border: `5px solid ${on ? BRAND.lime : CREAM}`, boxSizing: "border-box", boxShadow: `0 14px 30px rgba(0,0,0,0.6), 0 0 ${on ? 12 + 26 * beat : 0}px rgba(149,255,0,${0.3 + 0.5 * beat})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
      <div style={{ width: 30, height: 30, borderRadius: 15, background: on ? BRAND.lime : CREAM, opacity: on ? 0.4 + 0.6 * beat : 0.5, transform: `scale(${1 + 0.3 * beat})` }} />
      <div style={{ display: "flex", height: dh, overflow: "hidden" }}>
        {[...value].map((ch, i) => { const roll = interpolate(l - i * 3, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }), n = Number(ch), turns = 10 + n; return (
          <div key={i} style={{ width: dw, height: dh, overflow: "hidden", position: "relative" }}>
            {on ? <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-roll * turns * dh}px)`, filter: roll < 0.9 ? `blur(${(1 - roll) * 5}px)` : undefined }}>
              {Array.from({ length: turns + 1 }, (_, j) => <div key={j} style={{ width: dw, height: dh, lineHeight: `${dh}px`, textAlign: "center", fontWeight: 900, fontSize: 132, color: BRAND.lime }}>{j % 10}</div>)}
            </div> : <div style={{ width: dw, height: dh, lineHeight: `${dh - 14}px`, textAlign: "center", fontWeight: 900, fontSize: 120, color: CREAM, opacity: 0.45 + 0.25 * Math.sin(t * 6 + i) }}>–</div>}
          </div>
        ); })}
      </div>
      <div style={{ fontWeight: 900, fontSize: 68, color: CREAM, letterSpacing: 3 }}>BPM</div>
    </div>
  );
};
const BeatLine: React.FC<{ t: number }> = ({ t }) => {
  const N = 6, gap = 150, x0 = W / 2 - (gap * (N - 1)) / 2, u = (t * BEAT * 0.5) % N, sg = Math.floor(u), p = u - sg, last = sg === N - 1;
  const bx = x0 + gap * (last ? sg : sg + p), by = 118 - (last ? 0 : 4 * p * (1 - p) * 86), fade = last ? 1 - p : 1;
  return (
    <svg width={W} height={160} style={{ overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.65))" }}>
      <line x1={x0 - 40} y1={132} x2={x0 + gap * (N - 1) + 40} y2={132} stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
      {Array.from({ length: N }, (_, i) => { const hit = i <= sg, age = i === sg ? p : 1; return (
        <g key={i}>
          {i === sg ? <ellipse cx={x0 + gap * i} cy={132} rx={20 + age * 34} ry={7 + age * 9} fill="none" stroke={BRAND.lime} strokeWidth={5} opacity={1 - age} /> : null}
          <circle cx={x0 + gap * i} cy={132} r={hit ? 15 : 11} fill={hit ? BRAND.lime : CREAM} stroke={INK} strokeWidth={5} opacity={hit ? fade * 0.9 + 0.1 : 1} />
        </g>
      ); })}
      <circle cx={bx} cy={by - 30} r={30} fill={BRAND.lime} stroke={INK} strokeWidth={6} opacity={fade} style={{ filter: "drop-shadow(0 0 14px rgba(149,255,0,0.7))" }} />
    </svg>
  );
};
const Heel: React.FC<{ t: number }> = ({ t }) => {
  const p = (t * BEAT * 0.5) % 1, down = p < 0.5 ? Math.sin(p * 2 * Math.PI * 0.5) : Math.sin((1 - p) * 2 * Math.PI * 0.5), a = 17 * (1 - down), touch = Math.max(0, down - 0.9) * 10;
  return (
    <svg width={W} height={160} style={{ overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.65))" }}>
      <line x1={W / 2 - 300} y1={146} x2={W / 2 + 300} y2={146} stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={W / 2 - 122} cy={146} rx={26 + touch * 34} ry={6 + touch * 7} fill="none" stroke={BRAND.lime} strokeWidth={6} opacity={touch} />
      <g transform={`translate(${W / 2 - 150} 0) rotate(${a} 236 142) scale(1.62)`}>
        <path d="M12 72 Q8 44 34 38 L66 32 Q80 6 102 10 L112 38 Q150 46 170 60 Q180 68 176 78 L14 78 Z" fill="#17240F" stroke={CREAM} strokeWidth={5} strokeLinejoin="round" />
        <path d="M70 34 L96 46 M82 26 L106 38" stroke={BRAND.lime} strokeWidth={5} strokeLinecap="round" />
        <path d="M8 76 H176 Q182 88 170 88 H18 Q6 88 8 76 Z" fill={BRAND.lime} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    </svg>
  );
};
export const Passo: React.FC<P<"passo">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 1), l0 = local - c0, l1 = local - c1, inK = soft(local, fps), sb = pop(l0, fps), fs = fit(el.big, 800, 104);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 290, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, height: 160, opacity: clamp01(local / 3), transform: `translateY(${(1 - inK) * 40}px) scale(${0.85 + 0.15 * inK})`, transformOrigin: "50% 100%" }}>
        {el.art === "feet" ? <Feet k={soft(l1, fps)} /> : el.art === "bpm" ? <Bpm l={l1} t={t} value={el.value ?? "175"} /> : el.art === "beat" ? <BeatLine t={t} /> : <Heel t={t} />}
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 176, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <div style={{ width: 92, height: 92, borderRadius: 46, background: `linear-gradient(180deg, #C8FF6E, ${BRAND.lime} 50%, #5FA800)`, border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 0 22px rgba(149,255,0,0.5), 0 8px 16px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 66, color: INK, opacity: clamp01(l0 / 2), transform: `scale(${sb}) rotate(${(1 - sb) * -90}deg)` }}>{el.n}</div>
        <div style={{ fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.white, textShadow: EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 12}px)` : undefined, transform: `translateX(${(1 - sb) * 60}px)` }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── duetto: la prima parola è leggera (lettere larghe che galleggiano), la seconda è ferma, chiusa tra quattro angoli ───────── */
export const Duetto: React.FC<P<"duetto">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.9), c1 = cueF(el, 1, fps, 2), l0 = local - c0, l1 = local - c1, fa = fit(el.a, 820, 104), fb = fit(el.b, 760, 112);
  const lock = interpolate(l1, [0, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(2.2)) }), bw = Math.min(900, fb * el.b.length * 0.66 + 90), bh = fb + 26, now = l1 < 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01(local / 4), transform: `translateY(${(1 - clamp01(local / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 84, display: "flex", justifyContent: "center", fontWeight: 700, fontSize: fa, lineHeight: 1, letterSpacing: "0.07em", color: now ? BRAND.lime : BRAND.white, ...stroke(6) }}>
        {[...el.a].map((ch, i) => { const li = l0 - i * 1.2, k = interpolate(li, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }); return <span key={i} style={{ display: "inline-block", textShadow: now ? GLOW : EDGE, opacity: k, transform: `translateY(${(1 - k) * 46 + Math.sin(t * 2.6 + i * 0.7) * 7 * k}px) rotate(${Math.sin(t * 2.1 + i) * 2.5 * k}deg)` }}>{ch}</span>; })}
      </div>
      <div style={{ position: "absolute", left: (W - bw) / 2, width: bw, top: 84 + fa + 22, height: bh }}>
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([sx, sy], i) => <div key={i} style={{ position: "absolute", [sx ? "right" : "left"]: (1 - lock) * -70, [sy ? "bottom" : "top"]: (1 - lock) * -40, width: 44, height: 44, [sy ? "borderBottom" : "borderTop"]: `9px solid ${BRAND.lime}`, [sx ? "borderRight" : "borderLeft"]: `9px solid ${BRAND.lime}`, borderRadius: 6, boxSizing: "border-box", opacity: clamp01(l1 / 3), filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.8))" } as React.CSSProperties} />)}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: fb, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fb * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l1 / 2), transform: `scale(${1 + (1 - lock) * 0.5})` }}>{el.b}</div>
      </div>
    </div>
  );
};

/* ───────── power: una parola tranquilla; poi la riga piccola e la parola potente, che arriva con uno scoppio di trattini ───────── */
export const Power: React.FC<P<"power">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), c1 = cueF(el, 1, fps, 1.4), l0 = local - c0, l1 = local - c1, fb = fit(el.b, 900, 150), sb = spring({ frame: l1, fps, config: { damping: 12, stiffness: 300, mass: 0.7 } });
  const cy = 108 + fb / 2, burst = interpolate(l1, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 300, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 22 }}>
        <span style={{ fontWeight: 800, fontSize: 92, lineHeight: 1, color: BRAND.white, textShadow: EDGE, ...stroke(6), opacity: clamp01(l0 / 4) * (1 - 0.25 * clamp01(l1 / 5)), transform: `translateY(${(1 - clamp01(l0 / 5)) * 14}px)`, display: "inline-block" }}>{el.a}</span>
        <span style={{ ...SMALL(serif), opacity: clamp01((l1 + 4) / 4), display: "inline-block" }}>{el.mid}</span>
      </div>
      {l1 >= 0 && burst < 1 ? <svg width={W} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {Array.from({ length: 14 }, (_, i) => { const an = (i / 14) * Math.PI * 2, rx = 400 + burst * 110, ry = fb * 0.62 + burst * 46, x = W / 2 + Math.cos(an) * rx, y = cy + Math.sin(an) * ry, x2 = W / 2 + Math.cos(an) * (rx + 46), y2 = cy + Math.sin(an) * (ry + 20); return y < 4 ? null : <line key={i} x1={x} y1={y} x2={x2} y2={Math.max(4, y2)} stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" opacity={1 - burst} />; })}
      </svg> : null}
      <div style={{ position: "absolute", left: 0, width: W, top: 108, textAlign: "center", fontWeight: 900, fontSize: fb, lineHeight: 1, color: BRAND.lime, textShadow: `${EDGE}, 0 0 ${44 + 40 * (1 - burst)}px rgba(149,255,0,${0.4 + 0.4 * (1 - burst)})`, ...stroke(Math.max(6, fb * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l1 / 2), filter: l1 < 4 ? `blur(${Math.max(0, 1 - l1 / 4) * 14}px)` : undefined, transform: `scale(${0.5 + 0.5 * sb})` }}>{el.b}</div>
    </div>
  );
};

/* ───────── firststep: tre righe a gradini (ognuna sale da sinistra), l'ultima lime con la freccia che parte sotto ───────── */
export const FirstStep: React.FC<P<"firststep">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.2), c1 = cueF(el, 1, fps, 2.4), l0 = local - c0, l1 = local - c1, s0 = pop(l0, fps), s1 = pop(l1, fps);
  const fa = fit(el.a, 940, 112), fb = fit(el.b, 920, 98), go = interpolate(l1, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) }), yb = 84 + fa + 8, ya = yb + fb + 16;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01(local / 4), transform: `translate(${(1 - clamp01(local / 6)) * -30}px, ${(1 - clamp01(local / 6)) * 20}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 84, textAlign: "center", fontWeight: 900, fontSize: fa, lineHeight: 1, color: l1 < 0 ? BRAND.lime : BRAND.white, textShadow: l1 < 0 ? GLOW : EDGE, ...stroke(Math.max(6, fa * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 10}px)` : undefined, transform: `translate(${(1 - s0) * -50}px, ${(1 - s0) * 40}px)` }}>{el.a}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: yb, textAlign: "center", fontWeight: 900, fontSize: fb, lineHeight: 1, color: BRAND.lime, textShadow: GLOW, ...stroke(Math.max(6, fb * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l1 / 3), filter: l1 < 5 ? `blur(${Math.max(0, 1 - l1 / 5) * 10}px)` : undefined, transform: `translate(${(1 - s1) * -50}px, ${(1 - s1) * 40}px) skewX(-6deg)` }}>{el.b}</div>
      {l1 >= 2 ? <svg width={W} height={40} style={{ position: "absolute", left: 0, top: ya, overflow: "visible", filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.7))" }}>
        <line x1={110} y1={18} x2={110 + 780 * go} y2={18} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={110} y1={18} x2={110 + 780 * go} y2={18} stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" />
        <polyline points={`${110 + 780 * go - 22},-2 ${110 + 780 * go + 6},18 ${110 + 780 * go - 22},38`} fill="none" stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </svg> : null}
    </div>
  );
};
