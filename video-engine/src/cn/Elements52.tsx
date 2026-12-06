import React from "react";
import { OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K10 (caviglia, piede e schiena).
   `focusin` = riga che va a fuoco parola per parola · `stripclip` = finestra larga con uno spezzone VERO (i piedi che camminano
   all'indietro) e le etichette sul bordo · `weak2` = batteria scarica (segno corallo) con le due parole · `uparrow` = parola che sale con
   le frecce verso l'alto · `stops3` = cursore che scorre su tre fermate. */
const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 12, stiffness: 240, mass: 0.7 } });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const PAPER = "#F6F3E8";

/* ───────── focusin: una riga sola; le parole arrivano una dopo l'altra da fuori fuoco (grandi e sfocate) e si mettono a fuoco; a `hiAt`
   secondi la riga diventa lime ───────── */
export const FocusIn: React.FC<P<"focusin">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const words = el.text.split(" "), fs = fit(el.text, 940, 112), on = el.hiAt !== undefined && local >= Math.round(el.hiAt * fps), step = el.step ?? 5;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", display: "flex", justifyContent: "center", gap: fs * 0.26, opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {words.map((t, i) => { const l = local - 2 - i * step, k = clamp01(l / 7), e = 1 - Math.pow(1 - k, 3); return <span key={i} style={{ ...BIG(fs, on), opacity: clamp01(l / 3), filter: `blur(${((1 - e) * 16).toFixed(1)}px)`, transform: `scale(${1 + (1 - e) * 0.5})` }}>{t}</span>; })}
    </div>
  );
};

/* ───────── stripclip: riga piccola (subito) e sotto una finestra larga, con il bordo chiaro, dove va uno spezzone VERO; sul bordo basso le
   etichette a pillola (tutte insieme a cue 0): lime quella che Daniele sta dicendo (cue 0, 1, …) ───────── */
export const StripClip: React.FC<P<"stripclip">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const SW = 920, SH = el.h ?? 280, IN = 6, li = local - IN, e = li < 0 ? 0 : spring({ frame: li, fps, config: { damping: 13, stiffness: 150, mass: 0.8 } }), ls = el.items.map((_, i) => local - cueF(el, i, fps, 1.6 + i * 1)), ft = Math.min(...el.items.map((t) => fit(t, 380, 70)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local - 3) }}>{el.small}</div>
      <div style={{ position: "relative", margin: "14px auto 0", width: SW, height: SH, opacity: clamp01(li / 3), transform: `scaleX(${0.3 + 0.7 * e}) rotate(${-1.2 + (1 - e) * 3}deg)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: PAPER, boxShadow: "0 26px 44px rgba(0,0,0,0.58), 0 4px 10px rgba(0,0,0,0.42)" }} />
        <div style={{ position: "absolute", left: 12, top: 12, width: SW - 24, height: SH - 24, borderRadius: 20, overflow: "hidden", background: "#0B0F0A" }}>
          <Sequence from={start + IN} layout="none">
            <OffthreadVideo muted playbackRate={0.85} src={staticFile(el.clip)} style={{ position: "absolute", left: 0, top: 0, width: SW - 24, height: SH - 24, objectFit: "cover", filter: GRADE, transform: `scale(${1.04 + local * 0.0006})` }} />
          </Sequence>
          <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 50px rgba(0,0,0,0.5)" }} />
        </div>
      </div>
      <div style={{ marginTop: -(ft + 30) / 2 - 6, position: "relative", display: "flex", justifyContent: "center", gap: 22 }}>
        {el.items.map((t, i) => {
          const l0 = ls[0] - i * 3, s = l0 < 0 ? 0 : spring({ frame: l0, fps, config: { damping: 9, stiffness: 230, mass: 0.6 } }), cur = ls[i] >= 0 && ls.every((x, j) => j <= i || x < 0);
          return <div key={i} style={{ height: ft + 30, padding: "0 32px", borderRadius: (ft + 30) / 2, display: "flex", alignItems: "center", background: cur ? BRAND.lime : "#F1EEDF", border: "5px solid #0B0F0A", boxShadow: "0 12px 18px rgba(0,0,0,0.5)", fontWeight: 900, fontSize: ft, lineHeight: 1, color: INK, whiteSpace: "nowrap", opacity: clamp01(l0 / 2), transform: `rotate(${(i % 2 ? 2 : -2.5) * s}deg) scale(${0.3 + 0.7 * s})` }}>{t}</div>;
        })}
      </div>
    </div>
  );
};

/* ───────── weak2: batteria quasi scarica (una tacca corallo che lampeggia) accanto alla prima parola (cue 0); sotto la seconda, con la
   crocetta corallo (cue 1); in fondo la riga piccola (cue 2) ───────── */
export const Weak2: React.FC<P<"weak2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const la = local - cueF(el, 0, fps, 0.3), lb = local - cueF(el, 1, fps, 1.4), lc = local - cueF(el, 2, fps, 2.4), fa = fit(el.a, 620, 128), fb = fit(el.b, 760, 100), BW = 190, BH = 104, blink = 0.45 + 0.55 * Math.abs(Math.sin(local * 0.22)), xk = clamp01((lb - 2) / 6);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 30, ...slam(la, fps, 0.35) }}>
        <svg width={BW + 20} height={BH} viewBox={`0 0 ${BW + 20} ${BH}`} style={{ flex: "none", overflow: "visible", filter: "drop-shadow(0 8px 9px rgba(0,0,0,0.7))" }}>
          <rect x={5} y={5} width={BW - 10} height={BH - 10} rx={22} fill="rgba(11,15,10,0.78)" stroke="#F4F1E5" strokeWidth={9} />
          <rect x={BW} y={BH / 2 - 18} width={14} height={36} rx={6} fill="#F4F1E5" />
          <rect x={22} y={22} width={34} height={BH - 44} rx={9} fill={CORAL} opacity={blink} />
        </svg>
        <div style={BIG(fa, false)}>{el.a}</div>
      </div>
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, ...slam(lb, fps, 0.35) }}>
        <svg width={fb * 0.8} height={fb * 0.8} viewBox="0 0 60 60" style={{ flex: "none", overflow: "visible", filter: "drop-shadow(0 6px 7px rgba(0,0,0,0.7))" }}>
          <path d="M10 10 L50 50" stroke={CORAL} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(xk * 2)} 1`} />
          <path d="M50 10 L10 50" stroke={CORAL} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(xk * 2 - 1)} 1`} />
        </svg>
        <div style={BIG(fb, false)}>{el.b}</div>
      </div>
      <div style={{ marginTop: 16, textAlign: "center", ...SMALL(serif), ...rise(lc) }}>{el.small}</div>
    </div>
  );
};

/* ───────── uparrow: riga piccola (subito) e parola grande lime (cue 0) che sale dal basso, con due colonne di frecce che scorrono verso
   l'alto ai lati ───────── */
export const UpArrow: React.FC<P<"uparrow">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 1), fs = fit(el.big, 640, 150), e = l0 < 0 ? 0 : spring({ frame: l0, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } }), AH = fs + 30;
  const col = (key: string) => (
    <svg key={key} width={110} height={AH} viewBox={`0 0 100 ${AH}`} style={{ flex: "none", overflow: "visible", filter: "drop-shadow(0 6px 7px rgba(0,0,0,0.75))", opacity: clamp01(l0 / 3) }}>
      {[0, 1, 2].map((i) => { const ph = (((local / 16 + i / 3) % 1) + 1) % 1, y = AH - 30 - (i * (AH - 50)) / 2.4; return <path key={i} d={`M18 ${y + 22} L50 ${y - 10} L82 ${y + 22}`} fill="none" stroke={BRAND.lime} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" opacity={0.3 + 0.7 * Math.max(0, 1 - Math.abs(ph - 0.5) * 3)} />; })}
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local - 3) }}>{el.small}</div>
      <div style={{ marginTop: 10, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
        {col("l")}
        <div style={{ ...BIG(fs, true), opacity: clamp01(l0 / 3), transform: `translateY(${(1 - e) * 120}px)` }}>{el.big}</div>
        {col("r")}
      </div>
    </div>
  );
};

/* ───────── stops3: sopra la voce del momento (grande, lime), sotto un binario con tre fermate: il cursore chiaro scorre da una fermata
   all'altra a ogni cue e la parte già percorsa si colora di lime ───────── */
export const Stops3: React.FC<P<"stops3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1.4)), idx = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1), fs = Math.min(...el.items.map((t) => fit(t, 920, 118))), TW = 760, n = el.items.length;
  const pos = ls.reduce((a, l, i) => (i === 0 || l < 0 ? a : a + spring({ frame: l, fps, config: { damping: 15, stiffness: 150, mass: 0.7 } })), 0) / (n - 1), e0 = pop(local, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: Math.min(clamp01(local / 3), out8(local, durF)) }}>
      <div style={{ position: "relative", height: fs }}>
        {el.items.map((t, i) => (i === idx || (i === idx - 1 && ls[idx] < 6) ? <div key={i} style={{ position: "absolute", left: 0, width: W, textAlign: "center", ...BIG(fs, true), opacity: i === idx ? clamp01(ls[i] / 3) : 1 - clamp01(ls[idx] / 4), transform: i === idx ? `scale(${1 + (1 - pop(ls[i], fps)) * 0.35})` : `translateY(${-clamp01(ls[idx] / 5) * 40}px)` }}>{t}</div> : null))}
      </div>
      <div style={{ position: "relative", margin: "34px auto 0", width: TW, height: 70, transform: `scaleX(${0.6 + 0.4 * e0})` }}>
        <div style={{ position: "absolute", left: 0, top: 25, width: TW, height: 20, borderRadius: 10, background: "rgba(244,241,229,0.92)", border: "4px solid #0B0F0A", boxSizing: "border-box", boxShadow: "0 10px 16px rgba(0,0,0,0.55)" }} />
        <div style={{ position: "absolute", left: 4, top: 29, width: Math.max(0, pos * TW - 8), height: 12, borderRadius: 6, background: BRAND.lime }} />
        {el.items.map((_, i) => <div key={i} style={{ position: "absolute", left: (i / (n - 1)) * TW - 15, top: 20, width: 30, height: 30, borderRadius: 15, background: ls[i] >= 0 ? BRAND.lime : PAPER, border: "5px solid #0B0F0A", boxSizing: "border-box" }} />)}
        <div style={{ position: "absolute", left: pos * TW - 35, top: 0, width: 70, height: 70, borderRadius: 35, background: PAPER, border: "6px solid #0B0F0A", boxSizing: "border-box", boxShadow: "0 12px 18px rgba(0,0,0,0.6)" }}><div style={{ position: "absolute", left: 17, top: 17, width: 24, height: 24, borderRadius: 12, background: "#3E8E00" }} /></div>
      </div>
    </div>
  );
};
