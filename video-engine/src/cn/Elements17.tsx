import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H7 (perché le marce aerobiche): `why` = parola gigante che arriva elastica, poi due righe battute a macchina ·
   `fuel` = batteria che si carica (i grassi come energia) · `pulse` = tracciato del battito che scorre + due righe ·
   `ramp` = freccia del rischio che scende, poi gradini che salgono piano (carico graduale). Indizi: una parola per riga grande. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
/** numero del vantaggio in un quadrato lime inclinato */
const Tag: React.FC<{ n: number; k: number }> = ({ n, k }) => (
  <div style={{ width: 70, height: 70, borderRadius: 16, background: `linear-gradient(180deg, #C8FF6E, ${BRAND.lime} 50%, #5FA800)`, border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 0 20px rgba(149,255,0,0.5), 0 8px 14px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 52, color: INK, transform: `scale(${k}) rotate(${-8 + (1 - k) * -80}deg)` }}>{n}</div>
);
const Head: React.FC<{ n: number; text: string; local: number; fps: number; serif: boolean }> = ({ n, text, local, fps, serif }) => (
  <div style={{ position: "absolute", left: 0, width: W, top: 0, height: 78, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
    <Tag n={n} k={pop(local, fps)} />
    <div style={{ ...SMALL(serif), opacity: clamp01((local - 2) / 4), transform: `translateX(${(1 - clamp01((local - 2) / 6)) * -20}px)` }}>{text}</div>
  </div>
);

/* ───────── why: la parola gigante arriva schiacciata e si distende (elastica); le righe sotto si scrivono lettera per lettera con il cursore ───────── */
export const Why: React.FC<P<"why">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), fs = fit(el.big, 880, 190), s = spring({ frame: local, fps, config: { damping: 8, stiffness: 210, mass: 0.8 } });
  const fl = Math.min(...el.lines.map((ln) => fit(ln, 900, 96))), all = el.lines.join("\n"), typed = Math.max(0, Math.floor((local - c0) * 1.15));
  let seen = 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: fs + el.lines.length * fl * 1.06 + 10, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, true), opacity: clamp01(local / 2), transform: `scaleY(${0.25 + 0.75 * s}) scaleX(${1.5 - 0.5 * s})`, transformOrigin: "50% 100%" }}>{el.big}</div>
      {el.lines.map((ln, i) => {
        const from = seen; seen += ln.length + 1;
        const n = Math.max(0, Math.min(ln.length, typed - from)), cur = typed >= from && typed < from + ln.length + (i === el.lines.length - 1 ? 999 : 1);
        return (
          <div key={i} style={{ position: "absolute", left: 0, width: W, top: fs + 6 + i * fl * 1.06, textAlign: "center", ...BIG(fl, false) }}>
            <span>{ln.slice(0, n)}</span>
            <span style={{ display: "inline-block", width: fl * 0.09, height: fl * 0.78, marginLeft: 6, background: BRAND.lime, verticalAlign: "-6%", boxShadow: "0 0 14px rgba(149,255,0,0.8)", opacity: cur && (typed < all.length || Math.floor(local / 7) % 2 === 0) ? 1 : 0 }} />
            <span style={{ opacity: 0 }}>{ln.slice(n)}</span>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── fuel: intestazione numerata; batteria accanto alla prima riga; sulla seconda riga la batteria si carica e lampeggia ───────── */
export const Fuel: React.FC<P<"fuel">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.5), c1 = cueF(el, 1, fps, 1.9), l0 = local - c0, l1 = local - c1, s0 = soft(l0, fps), s1 = pop(l1, fps);
  const fa = fit(el.a, 690, 100), fb = fit(el.b, 900, 116), fill = interpolate(l1, [0, 20], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }), full = fill > 0.97, bw = 170, bh = 92;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <Head n={el.n} text={el.small} local={local} fps={fps} serif={serif} />
      <div style={{ position: "absolute", left: 0, width: W, top: 92, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
        <div style={{ position: "relative", width: bw + 14, height: bh, opacity: clamp01(local / 4), transform: `scale(${0.7 + 0.3 * soft(local, fps)})` }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: bh, borderRadius: 20, background: "rgba(11,15,10,0.88)", border: `6px solid ${full ? BRAND.lime : CREAM}`, boxSizing: "border-box", boxShadow: `0 10px 18px rgba(0,0,0,0.6), 0 0 ${full ? 22 + 10 * Math.sin(t * 9) : 0}px rgba(149,255,0,0.75)`, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 6, top: 6, bottom: 6, width: (bw - 24) * fill, borderRadius: 10, background: `linear-gradient(90deg, #5FA800, ${BRAND.lime} 70%, #D9FF9A)` }} />
            <svg width={bw - 12} height={bh - 12} viewBox="0 0 158 80" style={{ position: "absolute", left: 0, top: 0 }}><path d="M88 8 L58 44 H78 L70 72 L102 34 H82 Z" fill={full ? INK : CREAM} opacity={full ? 0.9 : 0.5} /></svg>
          </div>
          <div style={{ position: "absolute", right: 0, top: bh / 2 - 18, width: 12, height: 36, borderRadius: 5, background: full ? BRAND.lime : CREAM, border: `3px solid ${INK}`, boxSizing: "border-box" }} />
        </div>
        <div style={{ ...BIG(fa, false), opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 10}px)` : undefined, transform: `translateX(${(1 - s0) * 60}px)` }}>{el.a}</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 92 + Math.max(bh, fa) + 16, textAlign: "center", ...BIG(fb, true), opacity: clamp01(l1 / 3), filter: l1 < 5 ? `blur(${Math.max(0, 1 - l1 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - s1) * 0.4})` }}>{el.b}</div>
    </div>
  );
};

/* ───────── pulse: intestazione numerata; un tracciato del battito scorre da sinistra a destra; sotto due righe, una per parola ───────── */
export const Pulse: React.FC<P<"pulse">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.5), c1 = cueF(el, 1, fps, 2.5), l0 = local - c0, l1 = local - c1, fa = fit(el.a, 900, 100), fb = fit(el.b, 900, 100);
  const x0 = 110, x1 = W - 110, P0 = 215, head = (t * 300) % (x1 - x0 + 200), mid = 46;
  const ecg = (x: number) => { const p = ((x - x0) % P0) / P0; return p < 0.5 ? 0 : p < 0.58 ? -12 * Math.sin(((p - 0.5) / 0.08) * Math.PI) : p < 0.62 ? 16 : p < 0.67 ? -44 : p < 0.72 ? 30 : p < 0.86 ? -11 * Math.sin(((p - 0.72) / 0.14) * Math.PI) : 0; };
  const pts = Array.from({ length: Math.floor((x1 - x0) / 5) + 1 }, (_, i) => x0 + i * 5).filter((x) => x - x0 <= head).map((x) => `${x},${mid + ecg(x)}`).join(" ");
  const hx = Math.min(x1, x0 + head);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 380, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <Head n={el.n} text={el.small} local={local} fps={fps} serif={serif} />
      <svg width={W} height={84} style={{ position: "absolute", left: 0, top: 86, overflow: "visible", filter: "drop-shadow(0 0 10px rgba(149,255,0,0.6)) drop-shadow(0 6px 8px rgba(0,0,0,0.7))", opacity: clamp01(local / 4) }}>
        {pts ? <polyline points={pts} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /> : null}
        {pts ? <polyline points={pts} fill="none" stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={head > x1 - x0 ? Math.max(0, 1 - (head - (x1 - x0)) / 200) : 1} /> : null}
        {head <= x1 - x0 ? <circle cx={hx} cy={mid + ecg(hx)} r={11} fill={BRAND.white} stroke={INK} strokeWidth={4} /> : null}
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: 176, textAlign: "center", ...BIG(fa, l1 < 0), opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 10}px)` : undefined, transform: `scale(${1 + (1 - pop(l0, fps)) * 0.35})` }}>{el.a}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 176 + fa + 8, textAlign: "center", ...BIG(fb, true), opacity: clamp01(l1 / 3), filter: l1 < 5 ? `blur(${Math.max(0, 1 - l1 / 5) * 10}px)` : undefined, transform: `scale(${1 + (1 - pop(l1, fps)) * 0.35})` }}>{el.b}</div>
    </div>
  );
};

/* ───────── ramp: intestazione numerata; prima riga con la freccia che scende; poi i gradini salgono piano e arriva la seconda riga ───────── */
export const Ramp: React.FC<P<"ramp">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), c1 = cueF(el, 1, fps, 3), l0 = local - c0, l1 = local - c1, fa = fit(el.a, 770, 100), fb = fit(el.b, 900, 112), dn = spring({ frame: l0 - 2, fps, config: { damping: 10, stiffness: 180, mass: 0.8 } });
  const N = 9, bw = 62, gap = 22, tot = N * bw + (N - 1) * gap, yb = 92 + fa + 14;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 390, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <Head n={el.n} text={el.small} local={local} fps={fps} serif={serif} />
      <div style={{ position: "absolute", left: 0, width: W, top: 92, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <svg width={76} height={fa} viewBox="0 0 76 100" style={{ overflow: "visible", opacity: clamp01(l0 / 3), transform: `translateY(${(1 - dn) * -46}px)`, filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.7))" }}>
          <path d="M38 8 V84 M12 58 L38 86 L64 58" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 8 V84 M12 58 L38 86 L64 58" fill="none" stroke={BRAND.lime} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ ...BIG(fa, l1 < 0), opacity: clamp01(l0 / 3), filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 10}px)` : undefined, transform: `translateX(${(1 - soft(l0, fps)) * 50}px)` }}>{el.a}</div>
      </div>
      <div style={{ position: "absolute", left: (W - tot) / 2, top: yb, width: tot, height: 84 }}>
        {Array.from({ length: N }, (_, i) => { const h = 20 + i * 8, s = spring({ frame: l1 - 2 - i * 1.6, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } }); return <div key={i} style={{ position: "absolute", left: i * (bw + gap), bottom: 0, width: bw, height: h * s, borderRadius: 10, background: `linear-gradient(180deg, #C8FF6E, ${BRAND.lime} 50%, #5FA800)`, border: `4px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 6px 10px rgba(0,0,0,0.6)", opacity: clamp01((l1 - 2 - i * 1.6) / 2) }} />; })}
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: yb + 94, textAlign: "center", ...BIG(fb, true), opacity: clamp01(l1 / 3), filter: l1 < 5 ? `blur(${Math.max(0, 1 - l1 / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l1, fps)) * 0.4})` }}>{el.b}</div>
    </div>
  );
};
