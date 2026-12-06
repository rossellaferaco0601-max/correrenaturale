import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K3 (ginocchia allenate senza stressarle).
   `joint` = riga piccola, poi la parola lime con accanto una CERNIERA (due aste e un perno) che si piega e si distende ·
   `relief` = due frecce chiare stringono la parola da destra e da sinistra, poi mollano: la parola si allarga e diventa lime ·
   `toggle` = riga piccola, poi un interruttore spento con la sua etichetta chiara; alla parola chiave scatta su ACCESO, lime ·
   `steps3` = tre gradini che salgono da sinistra a destra, uno per parola; sull'ultimo scatta lo scudo. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── joint: riga piccola (cue 0); a cue 1 la parola lime e, alla sua sinistra, la cerniera: asta ferma in alto, perno, asta
   sotto che si piega e si distende di continuo (un'articolazione che lavora) ───────── */
export const Joint: React.FC<P<"joint">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), IW = 190, fs = fit(el.big, 900 - IW - 30, 124), tw = em(el.big) * fs, x0 = (W - tw - IW - 30) / 2, e = pop(l1, fps);
  const ang = l1 < 0 ? 0 : 38 + 34 * Math.sin((l1 - 4) * 0.2), bar = (len: number) => `M0 0 L0 ${len}`;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 26, marginTop: 10 }}>
        {l1 >= 0 ? (
          <svg width={IW} height={fs + 26} viewBox={`-95 -${(fs + 26) / 2 + 6} 190 ${fs + 26}`} style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, transform: `scale(${e})` }}>
            {[INK, CREAM].map((c, j) => <path key={`a${j}`} d={bar(-78)} transform="rotate(-14)" fill="none" stroke={c} strokeWidth={j ? 34 : 54} strokeLinecap="round" />)}
            <g transform={`rotate(${-ang})`}>{[INK, BRAND.lime].map((c, j) => <path key={`b${j}`} d={bar(84)} fill="none" stroke={c} strokeWidth={j ? 34 : 54} strokeLinecap="round" />)}</g>
            <circle r={33} fill={INK} /><circle r={22} fill={BRAND.lime} /><circle r={9} fill={INK} />
          </svg>
        ) : null}
        <div style={{ position: "absolute", left: x0 + IW + 30, top: 8, ...BIG(fs, true), ...slam(l1, fps, 0.5), transformOrigin: "left center" }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── relief: a cue 0 la parola `a` (chiara) entra STRETTA tra due frecce che la schiacciano dai lati; a cue 1 le frecce mollano
   e si allontanano, la scritta si allarga, diventa lime; a cue 2 la riga piccola sotto ───────── */
export const Relief: React.FC<P<"relief">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.9), l2 = local - cueF(el, 2, fps, 1.8), fs = fit(el.big, 900 - 220, 118), tw = em(el.big) * fs;
  const rel = pop(l1, fps), sq = l1 < 0 ? 0.8 + 0.03 * Math.sin(l0 * 1.3) : 0.8 + 0.2 * rel, push = l1 < 0 ? Math.sin(l0 * 1.3) * 5 : 0, away = l1 < 0 ? 0 : rel * 46, AR = "M4 0 L44 0 M26 -20 L46 0 L26 20";
  const arrow = (sd: number) => (
    <svg width={70} height={70} viewBox="-10 -35 70 70" style={{ position: "absolute", left: W / 2 + sd * (tw * sq / 2 + 20 + away + push) - 35, top: (fs - 70) / 2, overflow: "visible", filter: SH, transform: `scaleX(${sd > 0 ? -1 : 1})${l1 >= 0 ? ` scaleX(${1 - 2 * clamp01(l1 / 4)})` : ""}`, opacity: clamp01(l0 / 3) }}>
      <path d={AR} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><path d={AR} fill="none" stroke={l1 >= 0 ? BRAND.lime : CREAM} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ position: "relative", height: fs + 8 }}>
        {arrow(-1)}{arrow(1)}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, l1 >= 0), opacity: clamp01(l0 / 3), transform: `scaleX(${sq}) scale(${1 + (1 - pop(l0, fps)) * 0.3})` }}>{el.big}</div>
      </div>
      {el.small ? <div style={{ marginTop: 10, textAlign: "center", ...SMALL(serif), ...rise(l2) }}>{el.small}</div> : null}
    </div>
  );
};

/* ───────── toggle: riga piccola (cue 0); a cue 1 entra l'interruttore SPENTO con l'etichetta chiara accanto/sotto; a cue 2 il pomello
   scatta a destra, la pista diventa lime e l'etichetta pure ───────── */
export const Toggle: React.FC<P<"toggle">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), l2 = local - cueF(el, 2, fps, 2), TW = 230, TH = 118, fs = fit(el.big, 900, 104), on = l2 >= 0, t = on ? pop(l2, fps) : 0, e1 = pop(l1, fps), kick = on ? 1 + (1 - pop(l2, fps)) * 0.1 : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: TH, marginTop: 14, opacity: clamp01(l1 / 3), transform: `scale(${0.6 + 0.4 * e1})` }}>
        <div style={{ position: "absolute", left: (W - TW) / 2, top: 0, width: TW, height: TH, borderRadius: TH, boxSizing: "border-box", background: on ? BRAND.lime : "rgba(11,15,10,0.9)", border: `7px solid ${INK}`, boxShadow: `0 0 0 4px ${on ? "rgba(149,255,0,0.9)" : "rgba(244,241,229,0.7)"}, 0 10px 18px rgba(0,0,0,0.6)${on ? ", 0 0 36px rgba(149,255,0,0.6)" : ""}` }}>
          <div style={{ position: "absolute", left: 6 + t * (TW - TH), top: 6, width: TH - 26, height: TH - 26, borderRadius: TH, background: on ? INK : CREAM, boxShadow: "0 4px 8px rgba(0,0,0,0.5)" }} />
        </div>
      </div>
      <div style={{ marginTop: 12, textAlign: "center", ...BIG(fs, on), ...slam(l1 - 2, fps, 0.3), transform: `scale(${(1 + (1 - pop(l1 - 2, fps)) * 0.3) * kick})` }}>{el.big}</div>
    </div>
  );
};

/* ───────── steps3: tre gradini scuri che salgono da sinistra a destra, uno per cue; la parola è lime sul gradino appena detto, poi
   chiara. Sull'ultimo gradino scatta lo scudo con la spunta ───────── */
export const Steps3: React.FC<P<"steps3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2].map((i) => cueF(el, i, fps, 0.2 + i * 0.9)), SHh = 96, rise3 = 14, fs = Math.min(...el.items.map((t) => fit(t, 520, 66))), cur = local >= c[2] ? 2 : local >= c[1] ? 1 : 0;
  const ws = el.items.map((t) => em(t) * fs + 64), SHIFT = 150, total = Math.max(...ws.map((w, i) => w + i * SHIFT)), x0 = (W - total - (el.shield === false ? 0 : 60)) / 2, ls = local - c[2] - 5, es = pop(ls, fps);
  const SHD = "M0 -46 L38 -32 L38 4 C38 26 20 40 0 48 C-20 40 -38 26 -38 4 L-38 -32 Z";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 3 * SHh + 2 * rise3, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.items.map((t, i) => {
        const l = local - c[i], e = pop(l, fps), on = cur === i; if (l < 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * SHIFT, top: (2 - i) * (SHh + rise3), width: ws[i], height: SHh, borderRadius: 20, boxSizing: "border-box", background: "rgba(11,15,10,0.9)", border: `6px solid ${INK}`, boxShadow: `0 0 0 3px ${on ? "rgba(149,255,0,0.95)" : "rgba(244,241,229,0.6)"}, 0 10px 16px rgba(0,0,0,0.6)${on ? ", 0 0 30px rgba(149,255,0,0.45)" : ""}`, opacity: clamp01(l / 3), transform: `translateY(${(1 - e) * 46}px)` }}>
            <div style={{ position: "absolute", left: 0, width: ws[i] - 12, top: (SHh - 12 - fs) / 2 - 2, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: on ? BRAND.lime : BRAND.white }}>{t}</div>
          </div>
        );
      })}
      {el.shield !== false && ls >= 0 ? (
        <svg width={110} height={120} viewBox="-55 -60 110 120" style={{ position: "absolute", left: x0 + 2 * SHIFT + ws[2] - 30, top: -38, overflow: "visible", filter: SH, transform: `scale(${es}) rotate(${(1 - es) * -30 + 8}deg)` }}>
          <path d={SHD} fill={BRAND.lime} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-17 2 L-4 15 L19 -13" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${interpolate(ls, [3, 9], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) })} 1`} />
        </svg>
      ) : null}
    </div>
  );
};
