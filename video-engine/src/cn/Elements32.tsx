import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J13 (c'è un momento migliore? pro e contro in entrambi: la scelta è personale).
   `crownq` = riga piccola + scritta: la corona cade sulla scritta e alla fine spunta il punto di domanda · `poll2` = sondaggio a due
   metà: si accende prima una, poi l'altra, e il riempimento resta indeciso · `proscons2` = due schede affiancate: su ognuna spuntano il
   «più» lime e il «meno» corallo · `tags4` = quattro parole in due righe, ognuna si ribalta in avanti sulla sua parola (lime l'ultima
   arrivata, con la riga sotto). */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── crownq: riga piccola (cue 0), scritta (cue 1) con la corona che le cade sull'angolo e traballa; a cue 2 il punto di domanda lime.
   `hardOut` = esce sullo stacco ───────── */
export const CrownQ: React.FC<P<"crownq">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.1), l1 = local - cueF(el, 1, fps, 0.8), l2 = local - cueF(el, 2, fps, 2), fs = fit(`${el.big}?`, 900, 112), f0 = fit(el.small, 900, 104), tw = em(`${el.big}?`) * fs, x0 = (W - tw) / 2, lc = l1 - 5, drop = Math.min(1, pop(lc, fps)), wob = lc >= 0 && lc < 22 ? Math.sin(lc * 0.8) * 10 * (1 - lc / 22) : 0, CW = 128;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {/* nell'aggancio la prima scritta è GRANDE: la riga piccola arriva solo quando sotto entra la scritta principale */}
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l1) }}>{el.small}</div>
      <div style={{ position: "relative", marginTop: 10, height: fs }}>
        {l1 < 0 ? <div style={{ position: "absolute", left: 0, width: W, top: (fs - f0) / 2, textAlign: "center", ...BIG(f0, false), ...slam(l0, fps, 0.4) }}>{el.small}</div> : null}
        <div style={{ position: "absolute", left: x0, top: 0, ...BIG(fs, false), ...slam(l1, fps, 0.4), transformOrigin: "50% 50%" }}>{el.big}<span style={{ display: "inline-block", color: BRAND.lime, textShadow: GLOW, opacity: clamp01(l2 / 2), transform: `scale(${l2 >= 0 ? 1 + (1 - pop(l2, fps)) * 0.9 : 0}) rotate(${l2 >= 0 ? (1 - pop(l2, fps)) * 30 : 0}deg)`, transformOrigin: "30% 80%" }}>?</span></div>
        <svg width={CW} height={96} viewBox="0 0 128 96" style={{ position: "absolute", left: x0 - 46, top: -72 - (1 - drop) * 170, overflow: "visible", filter: SH, opacity: clamp01(lc / 2), transform: `rotate(${-16 + wob}deg)`, transformOrigin: "50% 100%" }}>
          <path d="M12 84 L6 26 L38 52 L64 12 L90 52 L122 26 L116 84 Z" fill={BRAND.lime} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <circle cx={6} cy={24} r={9} fill={BRAND.lime} stroke={INK} strokeWidth={7} /><circle cx={64} cy={11} r={9} fill={BRAND.lime} stroke={INK} strokeWidth={7} /><circle cx={122} cy={24} r={9} fill={BRAND.lime} stroke={INK} strokeWidth={7} />
        </svg>
      </div>
    </div>
  );
};

/* ───────── poll2: sondaggio a due metà. Riga piccola (cue 0); a cue 1 si accende la metà di sinistra, a cue 2 quella di destra; poi il
   riempimento lime va avanti e indietro, indeciso ───────── */
export const Poll2: React.FC<P<"poll2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 1), c2 = cueF(el, 2, fps, 2), l1 = local - c1, l2 = local - c2, PW = 880, PH = 124, x0 = (W - PW) / 2, fa = Math.min(fit(el.a, PW / 2 - 70, 88), fit(el.b, PW / 2 - 70, 88));
  const p = l1 < 0 ? 0 : l2 < 0 ? interpolate(l1, [0, 10], [0, 0.53], { ...CL, easing: Easing.out(Easing.cubic) }) : 0.5 + 0.03 * Math.cos((l2 / 14) * Math.PI), inn = pop(local - 1, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", left: x0, width: PW, height: PH, marginTop: 12, borderRadius: PH, boxSizing: "border-box", background: CREAM, border: `8px solid ${INK}`, boxShadow: "0 10px 18px rgba(0,0,0,0.6)", overflow: "hidden", opacity: clamp01(local / 3), transform: `scale(${0.8 + 0.2 * inn})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: PW * p, height: PH, background: BRAND.lime, borderRight: p > 0.01 ? `7px solid ${INK}` : undefined, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 0, width: PW / 2, top: (PH - 16 - fa) / 2 - 3, textAlign: "center", fontWeight: 900, fontSize: fa, lineHeight: 1, color: INK, opacity: l1 >= 0 ? 1 : 0.4, transform: `scale(${l1 >= 0 ? 1 + (1 - pop(l1, fps)) * 0.25 : 1})` }}>{el.a}</div>
        <div style={{ position: "absolute", left: PW / 2, width: PW / 2 - 16, top: (PH - 16 - fa) / 2 - 3, textAlign: "center", fontWeight: 900, fontSize: fa, lineHeight: 1, color: INK, opacity: l2 >= 0 ? 1 : 0.4, transform: `scale(${l2 >= 0 ? 1 + (1 - pop(l2, fps)) * 0.25 : 1})` }}>{el.b}</div>
      </div>
    </div>
  );
};

/* ───────── proscons2: due schede affiancate (`a` e `b`). A cue 0 su ognuna spunta il «più» lime, a cue 1 il «meno» corallo; a cue 2 le due
   schede hanno un sussulto insieme ───────── */
export const ProsCons2: React.FC<P<"proscons2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.8), l1 = local - cueF(el, 1, fps, 1.5), l2 = local - cueF(el, 2, fps, 2.4), CW = 446, gap = 18, x0 = (W - (2 * CW + gap)) / 2, BD = 90, fs = Math.min(fit(el.a, CW - 64, 84), fit(el.b, CW - 64, 84)), CH = 24 + fs + 18 + BD + 22, jump = l2 >= 0 && l2 < 10 ? Math.sin((l2 / 10) * Math.PI) * 14 : 0;
  const badge = (plus: boolean, l: number, i: number) => l >= 0 ? (
    <svg width={BD} height={BD} viewBox="0 0 60 60" style={{ position: "absolute", left: CW / 2 - 7 + (plus ? -BD - 14 : 14), top: CH - BD - 22 - 7, overflow: "visible", transform: `scale(${pop(l - i * 3, fps)}) rotate(${(1 - pop(l - i * 3, fps)) * (plus ? -90 : 90)}deg)` }}>
      <circle cx={30} cy={30} r={25} fill={plus ? BRAND.lime : CORAL} stroke={INK} strokeWidth={7} />
      <path d={plus ? "M30 17 V43 M17 30 H43" : "M17 30 H43"} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    </svg>
  ) : null;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: CH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {[el.a, el.b].map((t, i) => {
        const li = local - i * 4, e = pop(li, fps);
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * (CW + gap), top: -jump, width: CW, height: CH, borderRadius: 28, boxSizing: "border-box", background: "rgba(11,15,10,0.86)", border: `7px solid ${INK}`, boxShadow: "0 0 0 4px rgba(244,241,229,0.8), 0 12px 20px rgba(0,0,0,0.6)", opacity: clamp01(li / 3), transform: `translateY(${(1 - e) * 60}px) rotate(${(1 - e) * (i ? 6 : -6)}deg)` }}>
            <div style={{ position: "absolute", left: 0, width: CW - 14, top: 20, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: BRAND.white }}>{t}</div>
            {badge(true, l0, i)}{badge(false, l1, i)}
          </div>
        );
      })}
    </div>
  );
};

/* ───────── tags4: quattro parole in due righe (una per cue): ognuna si ribalta in avanti; l'ultima arrivata è lime con la riga sotto, le
   altre tornano bianche ───────── */
export const Tags4: React.FC<P<"tags4">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const cs = el.items.map((_, i) => cueF(el, i, fps, 0.3 + i * 0.9)), gapX = 44, rows = [el.items.slice(0, 2), el.items.slice(2, 4)], fs = Math.min(...rows.map((r) => fit(r.join(""), 900 - gapX, 92))), RH = fs + 30;
  const cur = cs.reduce((a, c, i) => (local >= c ? i : a), -1);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", perspective: 900, opacity: out8(local, durF) }}>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "flex", justifyContent: "center", gap: gapX, height: RH }}>
          {r.map((t, j) => {
            const i = ri * 2 + j, li = local - cs[i], e = pop(li, fps), on = cur === i, w = em(t) * fs, d = clamp01((li - 4) / 8);
            return (
              <div key={j} style={{ position: "relative", width: w, height: RH, opacity: clamp01(li / 2), transform: `rotateX(${(1 - e) * -88}deg)`, transformOrigin: "50% 100%" }}>
                <div style={{ ...BIG(fs, on) }}>{t}</div>
                <div style={{ position: "absolute", left: 0, top: fs + 6, width: w * d, height: 10, borderRadius: 10, background: BRAND.lime, border: `4px solid ${INK}`, boxSizing: "content-box", opacity: on ? 1 : 0 }} />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
