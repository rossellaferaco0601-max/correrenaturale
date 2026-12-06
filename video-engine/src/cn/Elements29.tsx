import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J10 (correre troppo tardi può disturbare il sonno).
   `caution` = riga piccola + scritta lime; poi il triangolo d'avviso cade e la scritta cambia · `swap` = due frecce opposte che si
   scambiano di posto + scritta · `lagword` = la prima parola arriva subito, la seconda IN RITARDO con la scia · `surge` = DIETRO Daniele
   (scontorno a grandezza piena) il tracciato del battito che accelera, poi il calore che sale e le scintille; sul petto la scritta e poi
   tre righe con la freccia in su · `buffer` = la rotella di caricamento che non finisce mai + riga piccola e scritta. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── caution: prima `small` (cue 0) e `a` lime (cue 1); a cue 2 cade il triangolo d'avviso e resta `b`, a cue 3 la riga `tail` ───────── */
export const Caution: React.FC<P<"caution">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.9), c2 = cueF(el, 2, fps, 2.2), l2 = local - c2, l3 = local - cueF(el, 3, fps, 3), f0 = fit(el.lead, 900, 92), fa = fit(el.a, 900, 108), TW = 112, fb = fit(el.b, 900 - TW - 22, 116), tw = em(el.b) * fb, x0 = (W - (TW + 22 + tw)) / 2;
  const drop = pop(l2, fps), wob = l2 >= 0 && l2 < 16 ? Math.sin(l2 * 0.9) * 9 * (1 - l2 / 16) : 0, blink = 0.8 + 0.2 * Math.sin(local / 2.2);
  return (
    <div key={l2 >= 0 ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 230, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {l2 < 0 ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ ...BIG(f0, false), ...slam(l0, fps, 0.35) }}>{el.lead}</div>
          <div style={{ marginTop: 10, ...BIG(fa, true), ...slam(l1, fps, 0.35) }}>{el.a}</div>
        </div>
      ) : (
        <>
          <svg width={TW} height={TW} viewBox="0 0 112 112" style={{ position: "absolute", left: x0, top: 4 - (1 - drop) * 150, overflow: "visible", filter: SH, opacity: clamp01(l2 / 2), transform: `rotate(${wob}deg)`, transformOrigin: "50% 100%" }}>
            <path d="M56 10 L104 98 H8 Z" fill={CORAL} stroke={INK} strokeWidth={10} strokeLinejoin="round" opacity={blink} />
            <path d="M56 40 V68" stroke={INK} strokeWidth={12} strokeLinecap="round" /><circle cx={56} cy={84} r={7} fill={INK} />
          </svg>
          <div style={{ position: "absolute", left: x0 + TW + 22, top: 4 + (TW - fb) / 2, ...BIG(fb, false), ...slam(l2 - 2, fps, 0.4), transformOrigin: "0 50%" }}>{el.b}</div>
          <div style={{ position: "absolute", left: 0, width: W, top: TW + 22, textAlign: "center", ...SMALL(serif), ...rise(l3) }}>{el.tail}</div>
        </>
      )}
    </div>
  );
};

/* ───────── swap: due frecce opposte (una lime verso destra, una corallo verso sinistra) sulla stessa riga si incrociano e si scambiano di posto; sotto la scritta (cue 0) ───────── */
export const Swap: React.FC<P<"swap">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), fs = fit(el.big, 900, 116), AW = 360, AH = 66, k = interpolate(local, [3, 15], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const arrow = (col: string, flip: boolean, y: number, dx: number) => (
    <svg width={AW} height={AH} viewBox="0 0 300 54" style={{ position: "absolute", left: W / 2 - AW / 2 + dx, top: y, overflow: "visible", filter: SH, transform: flip ? "scaleX(-1)" : undefined, opacity: clamp01(local / 3) }}>
      <path d="M14 27 H268 M236 6 L276 27 L236 48" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><path d="M14 27 H268 M236 6 L276 27 L236 48" fill="none" stroke={col} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: AH }}>
        {arrow(BRAND.lime, false, 0, -230 + k * 460)}
        {arrow(CORAL, true, 0, 230 - k * 460)}
      </div>
      <div style={{ marginTop: 14, ...BIG(fs, false), ...slam(l0, fps, 0.4) }}>{el.big}</div>
    </div>
  );
};

/* ───────── lagword: `a` arriva subito (cue 0); `b` arriva IN RITARDO (cue 1) da destra, con le copie della scia che la raggiungono; sotto
   la riga piccola (cue 2) ───────── */
export const LagWord: React.FC<P<"lagword">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.6), l2 = local - cueF(el, 2, fps, 1.8), fs = fit(`${el.a} ${el.b}`, 900, 122), wa = em(el.a) * fs, wb = em(el.b) * fs, sp = fs * 0.26, x0 = (W - (wa + sp + wb)) / 2;
  const pos = (lag: number) => interpolate(l1 - lag, [0, 12], [1, 0], { ...CL, easing: Easing.out(Easing.exp) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: fs + 8 }}>
        <div style={{ position: "absolute", left: x0, top: 0, ...BIG(fs, false), ...slam(l0, fps, 0.35), transformOrigin: "0 50%" }}>{el.a}</div>
        {[4, 3, 2, 1].map((g) => <div key={g} style={{ position: "absolute", left: x0 + wa + sp + pos(-g * 2.2) * 560 + g * 26 * pos(0), top: 0, fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: `rgba(149,255,0,${0.34 - g * 0.06})`, opacity: l1 >= 0 ? clamp01(1 - (l1 - 14) / 8) : 0, transform: "skewX(-12deg)" }}>{el.b}</div>)}
        <div style={{ position: "absolute", left: x0 + wa + sp + pos(0) * 560, top: 0, ...BIG(fs, true), opacity: clamp01(l1 / 2), filter: l1 < 8 ? `blur(${Math.max(0, 1 - l1 / 8) * 14}px)` : undefined, transform: `skewX(${-12 * pos(0) - (l1 >= 0 && l1 < 20 ? 4 * (1 - l1 / 20) : 0)}deg)` }}>{el.b}</div>
      </div>
      <div style={{ marginTop: 16, textAlign: "center", ...SMALL(serif), ...rise(l2) }}>{el.small}</div>
    </div>
  );
};

/* ───────── surge: DIETRO Daniele (scontorno a grandezza piena) il tracciato del battito scorre e accelera (da cue 1), il calore sale dal
   basso (da cue 2), le scintille partono (da cue 3). Sul petto: `big` (cue 0), poi le tre righe con la freccia in su, già a schermo da
   cue 1 e accese una alla volta (cue 1-3). `hardOut` = esce sullo stacco ───────── */
export const Surge: React.FC<P<"surge">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), el.hardOut ? 1 : clamp01((durF - local) / 8)), cs = [0, 1, 2, 3].map((i) => cueF(el, i, fps, 0.4 + i * 1.6)), st = local >= cs[1] - 12 ? 1 : 0, cur = local >= cs[3] ? 2 : local >= cs[2] ? 1 : local >= cs[1] ? 0 : -1;
  const EY = H * (el.ey ?? 0.36), speed = 9 + 12 * clamp01((local - cs[1]) / 60), phase = local * speed, PER = 300, heat = clamp01((local - cs[2]) / 20), fb = fit(el.big, 900, 108), RH = 82, fr = Math.min(...el.items.map((t) => fit(t, 900 - 70, 76)));
  const beat = (u: number) => { const m = ((u % PER) + PER) % PER / PER; return m < 0.34 ? 0 : m < 0.4 ? -34 * Math.sin((m - 0.34) / 0.06 * Math.PI) : m < 0.46 ? 150 * ((m - 0.4) / 0.06) * -1 : m < 0.54 ? -150 + 250 * ((m - 0.46) / 0.08) : m < 0.6 ? 100 - 100 * ((m - 0.54) / 0.06) : m < 0.72 ? -46 * Math.sin((m - 0.6) / 0.12 * Math.PI) : 0; };
  const pts = Array.from({ length: 181 }, (_, i) => { const x = i / 180 * W; return `${i ? "L" : "M"}${x.toFixed(0)} ${(EY + beat(x + phase) * (0.75 + 0.25 * clamp01((local - cs[1]) / 40))).toFixed(1)}`; }).join(" ");
  const lp = local - cs[3];
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.56) 0%, rgba(8,12,8,0.4) 100%)", opacity: k }} />
      {/* il calore che sale dal basso */}
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(255,107,74,0.62) 0%, rgba(255,107,74,0.36) 50%, rgba(255,107,74,0.1) 88%)", opacity: k * heat * (0.8 + 0.2 * Math.sin(local / 5)) }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
        {/* griglia leggera del monitor */}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M0 ${EY - 200 + i * 100} H${W}`} stroke="rgba(244,241,229,0.12)" strokeWidth={3} />)}
        <path d={pts} fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" opacity={clamp01(local / 5)} />
        <path d={pts} fill="none" stroke={CORAL} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" opacity={clamp01(local / 5)} style={{ filter: "drop-shadow(0 0 14px rgba(255,107,74,0.9))" }} />
        {/* scintille */}
        {lp >= 0 ? Array.from({ length: 22 }, (_, i) => { const a = rnd(i, 1) * Math.PI * 2, d = 240 + ((lp * (7 + rnd(i, 2) * 8) + rnd(i, 3) * 300) % 420), x = W / 2 + Math.cos(a) * d, y = H * 0.3 + Math.sin(a) * d * 1.05, L = 44 + rnd(i, 4) * 44; return <path key={i} d={`M${x} ${y} L${x + Math.cos(a) * L} ${y + Math.sin(a) * L}`} stroke={i % 2 ? CREAM : CORAL} strokeWidth={13} strokeLinecap="round" opacity={clamp01(lp / 4) * (1 - (d - 240) / 420) * 0.9} />; }) : null}
      </svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div key={st} style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", opacity: k }}>
        {st === 0 ? (
          <div style={{ textAlign: "center", ...BIG(fb, false), ...slam(local - cs[0], fps, 0.4) }}>{el.big}</div>
        ) : el.items.map((t, i) => {
          const hot = cur === i, li = local - (cs[1] - 12) - i * 3, tw = em(t) * fr, x0 = (W - (tw + 70)) / 2, lh = local - cs[1 + i];
          return (
            <div key={i} style={{ position: "absolute", left: x0, top: i * RH, height: RH, opacity: clamp01(li / 4) * (hot ? 1 : lh >= 0 ? 0.9 : 0.6), transform: `translateX(${(1 - clamp01(li / 5)) * -30}px)` }}>
              <svg width={54} height={64} viewBox="0 0 54 64" style={{ position: "absolute", left: 0, top: (RH - 64) / 2 - 4, overflow: "visible", filter: SH, transform: `translateY(${hot ? -6 * Math.abs(Math.sin(lh / 4)) : 0}px)` }}>
                <path d="M27 58 V12 M8 30 L27 8 L46 30" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><path d="M27 58 V12 M8 30 L27 8 L46 30" fill="none" stroke={lh >= 0 ? CORAL : "rgba(244,241,229,0.7)"} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div style={{ position: "absolute", left: 70, top: (RH - fr) / 2 - 4, ...BIG(fr, hot), transform: `scale(${hot ? 1 + (1 - pop(lh, fps)) * 0.18 : 1})`, transformOrigin: "0 50%" }}>{t}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── buffer: la rotella di caricamento che gira e non finisce mai; accanto la riga piccola (cue 0) e la scritta (cue 1) ───────── */
export const Buffer: React.FC<P<"buffer">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), D = 150, fs = fit(el.big, 900 - D - 26, 104), tw = Math.max(em(el.big) * fs, 420), x0 = (W - (D + 26 + tw)) / 2, R = 52, C = 2 * Math.PI * R;
  const arc = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(local / 7)), rot = local * 11 + Math.sin(local / 7) * 60, inn = pop(local - 1, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: D, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={D} height={D} viewBox="0 0 150 150" style={{ position: "absolute", left: x0, top: 0, filter: SH, opacity: clamp01(local / 3), transform: `scale(${inn})` }}>
        <circle cx={75} cy={75} r={R} fill="rgba(11,15,10,0.6)" stroke={INK} strokeWidth={30} />
        <circle cx={75} cy={75} r={R} fill="none" stroke="rgba(244,241,229,0.3)" strokeWidth={16} />
        <circle cx={75} cy={75} r={R} fill="none" stroke={CORAL} strokeWidth={16} strokeLinecap="round" strokeDasharray={`${C * arc} ${C}`} transform={`rotate(${rot} 75 75)`} />
        {/* luna al centro: il sonno che aspetta */}
        <path d="M80 54 A23 23 0 1 0 97 84 A18 18 0 1 1 80 54 Z" fill={CREAM} opacity={0.85} />
      </svg>
      <div style={{ position: "absolute", left: x0 + D + 26, top: (D - 78 - fs) / 2, ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "absolute", left: x0 + D + 26, top: (D - 78 - fs) / 2 + 84, ...BIG(fs, true), ...slam(l1, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
    </div>
  );
};
