import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J8 (i pro di correre la sera).
   `tabs` = scritta + due linguette, la prima viene scelta (riga lime che scorre sotto) · `fillword` = parola vuota che si riempie dal basso
   come un liquido + seconda riga · `daycurve` = la giornata dal sole alla luna: la curva sale fino al picco, il punto la percorre ·
   `kin3` = una parola alla volta, ognuna col suo movimento (si flette, colpisce, sfreccia) · `duelbars` = due barre a confronto ·
   `bolt` = fulmine che cade + scritta · `hourtape` = nastro delle ore che scorre DIETRO Daniele (scontorno a grandezza piena) + scritte sul petto. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── tabs: scritta grande (cue 0) + due linguette; a cue 1 la riga lime scorre sotto la prima, che si accende ───────── */
export const Tabs: React.FC<P<"tabs">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.2), on = l1 >= 0, fb = fit(el.big, 900, 132), ft = 80, gap = 70, wa = em(el.a) * ft, wb = em(el.b) * ft, x0 = (W - (wa + gap + wb)) / 2;
  const sel = on ? soft(l1, fps) : 0, lt = local - 5;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ ...BIG(fb, false), ...slam(l0, fps, 0.4) }}>{el.big}</div>
      <div style={{ position: "relative", height: ft + 34, marginTop: 14 }}>
        <div style={{ position: "absolute", left: x0, top: 0, ...BIG(ft, on), ...rise(lt), transformOrigin: "50% 100%" }}><span style={{ display: "inline-block", transform: `scale(${on ? 1 + (1 - pop(l1, fps)) * 0.3 : 1})` }}>{el.a}</span></div>
        <div style={{ position: "absolute", left: x0 + wa + gap, top: 0, ...BIG(ft, false), ...rise(lt - 3), opacity: clamp01((lt - 3) / 4) * (on ? 0.5 : 0.85) }}>{el.b}</div>
        {/* binario e riga di selezione */}
        <div style={{ position: "absolute", left: x0 - 14, top: ft + 12, width: (wa + gap + wb + 28) * clamp01(lt / 6), height: 12, borderRadius: 6, background: "rgba(244,241,229,0.4)", boxShadow: `0 0 0 4px ${INK}` }} />
        <div style={{ position: "absolute", left: x0 - 14 + (1 - sel) * (wa + gap), top: ft + 8, width: (on ? wa : wb) + 28, height: 20, borderRadius: 10, background: BRAND.lime, boxShadow: `0 0 0 5px ${INK}, 0 0 22px rgba(149,255,0,0.8)`, opacity: on ? 1 : 0 }} />
      </div>
    </div>
  );
};

/* ───────── fillword: la parola vuota si riempie dal basso come un liquido (piena a cue 1); seconda riga: b (cue 0) e c lime (cue 1) ───────── */
export const FillWord: React.FC<P<"fillword">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c1 = cueF(el, 1, fps, 2), l0 = local - cueF(el, 0, fps, 1), l1 = local - c1, fa = fit(el.big, 900, 116), fb = fit(`${el.b} ${el.c}`, 900, 92);
  const lv = interpolate(local, [3, Math.max(10, c1)], [0.04, 1.08], { ...CL, easing: Easing.inOut(Easing.quad) }), full = lv >= 1.04;
  const wave = Array.from({ length: 13 }, (_, i) => `${(i / 12 * 100).toFixed(1)}% ${((1 - lv) * 100 + (full ? 0 : Math.sin(local / 3 + i * 1.1) * 4)).toFixed(1)}%`).join(", ");
  const base: React.CSSProperties = { fontWeight: 900, fontSize: fa, lineHeight: 1.08, whiteSpace: "nowrap", ...stroke(Math.max(6, fa * 0.05)) };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: fa * 1.08, ...slam(local, fps, 0.3) }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, ...base, color: "rgba(244,241,229,0.3)", textShadow: EDGE }}>{el.big}</div>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, ...base, color: BRAND.lime, textShadow: full ? "0 0 40px rgba(149,255,0,0.55)" : undefined, clipPath: `polygon(${wave}, 100% 100%, 0% 100%)`, transform: full ? `scale(${1 + (1 - pop(l1, fps)) * 0.08})` : undefined }}>{el.big}</div>
      </div>
      <div style={{ marginTop: 8, ...BIG(fb, false), ...slam(l0, fps, 0.3) }}>
        {el.b} <span style={{ display: "inline-block", ...(l1 >= 0 ? { color: BRAND.lime, textShadow: GLOW, transform: `scale(${1 + (1 - pop(l1, fps)) * 0.3})` } : {}) }}>{el.c}</span>
      </div>
    </div>
  );
};

/* ───────── daycurve: la giornata dal sole alla luna. A cue 0 si accende la seconda metà e compare la riga piccola; la curva sale e a cue 1
   il punto è sul picco: scritta lime ───────── */
export const DayCurve: React.FC<P<"daycurve">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.4), c1 = cueF(el, 1, fps, 3), l1 = local - c1, SW = 860, SHh = 140, X0 = 84, X1 = SW - 84, BY = 112, PK = 0.7, fs = fit(el.big, 900, 88);
  const yAt = (u: number) => BY - 14 - 80 * Math.exp(-(((u - PK) / 0.24) ** 2));
  const head = l1 < 0 ? interpolate(local, [6, Math.max(12, c1)], [0, PK], { ...CL, easing: Easing.inOut(Easing.quad) }) : PK, tail = l1 < 0 ? head : interpolate(l1, [0, 18], [PK, 1], { ...CL, easing: Easing.out(Easing.quad) });
  const path = (to: number) => Array.from({ length: 61 }, (_, i) => { const u = i / 60 * to; return `${i ? "L" : "M"}${(X0 + (X1 - X0) * u).toFixed(1)} ${yAt(u).toFixed(1)}`; }).join(" ");
  const hx = X0 + (X1 - X0) * head, hy = yAt(head), half = clamp01(l0 / 8), ring = l1 >= 0 ? (l1 % 26) / 26 : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <svg width={SW} height={SHh} viewBox={`0 0 ${SW} ${SHh}`} style={{ display: "block", margin: "0 auto", overflow: "visible", filter: SH, opacity: clamp01(local / 4) }}>
        {/* asse della giornata; la seconda metà si accende */}
        <path d={`M${X0} ${BY} H${X1}`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${X0} ${BY} H${X1}`} stroke="rgba(244,241,229,0.55)" strokeWidth={10} strokeLinecap="round" />
        <path d={`M${(X0 + X1) / 2} ${BY} H${(X0 + X1) / 2 + (X1 - X0) / 2 * half}`} stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" opacity={half > 0 ? 1 : 0} />
        {/* sole a sinistra, luna a destra */}
        <circle cx={38} cy={BY} r={22} fill={CREAM} stroke={INK} strokeWidth={7} />
        {Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 2 * Math.PI + local / 40; return <path key={i} d={`M${38 + Math.cos(a) * 31} ${BY + Math.sin(a) * 31} L${38 + Math.cos(a) * 40} ${BY + Math.sin(a) * 40}`} stroke={CREAM} strokeWidth={6} strokeLinecap="round" />; })}
        <path d="M0 -26 A28 28 0 1 0 24 14 A22 22 0 1 1 0 -26 Z" transform={`translate(${SW - 44} ${BY})`} fill={half > 0.5 ? BRAND.lime : CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* la curva della temperatura */}
        <path d={path(tail)} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" opacity={clamp01((local - 5) / 3)} />
        <path d={path(tail)} fill="none" stroke={BRAND.lime} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={clamp01((local - 5) / 3)} style={{ filter: "drop-shadow(0 0 10px rgba(149,255,0,0.7))" }} />
        {l1 >= 0 ? <circle cx={hx} cy={hy} r={22 + ring * 34} fill="none" stroke={BRAND.lime} strokeWidth={6} opacity={1 - ring} /> : null}
        <circle cx={hx} cy={hy} r={l1 >= 0 ? 22 : 17} fill={BRAND.white} stroke={INK} strokeWidth={8} opacity={clamp01((local - 5) / 3)} />
      </svg>
      <div style={{ position: "relative", height: Math.max(fs, 82) + 6, marginTop: 6 }}>
        {l1 >= 0 ? <div style={{ ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div> : <div style={{ ...SMALL(serif), ...rise(l0) }}>{el.small}</div>}
      </div>
    </div>
  );
};

/* ───────── kin3: riga piccola + una parola alla volta (cue 0-2), ognuna col suo movimento: si flette, colpisce, sfreccia ───────── */
export const Kin3: React.FC<P<"kin3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const cs = [0, 1, 2].map((i) => cueF(el, i, fps, 0.5 + i * 1.4)), cur = local >= cs[2] ? 2 : local >= cs[1] ? 1 : local >= cs[0] ? 0 : -1, l = cur >= 0 ? local - cs[cur] : -1, fs = Math.min(...el.items.map((t) => fit(t, 880, 118))), t = cur >= 0 ? el.items[cur] : "";
  let body: React.ReactNode = null;
  if (cur === 0) { const amp = 26 * Math.exp(-l / 14) + 5, n = t.length; body = (
    <div style={{ ...BIG(fs, true), opacity: clamp01(l / 3) }}>{[...t].map((ch, i) => <span key={i} style={{ display: "inline-block", whiteSpace: "pre", transform: `translateY(${Math.sin(i / Math.max(1, n - 1) * Math.PI * 2 + l / 3.2) * amp}px) rotate(${Math.cos(i / Math.max(1, n - 1) * Math.PI * 2 + l / 3.2) * amp * 0.28}deg)` }}>{ch}</span>)}</div>
  ); }
  if (cur === 1) { const hit = pop(l, fps), ring = clamp01(l / 12), shake = l < 8 ? Math.sin(l * 2.9) * 7 * (1 - l / 8) : 0; body = (
    <>
      <div style={{ position: "absolute", left: W / 2 - 60 - ring * 420, top: fs / 2 - 60 - ring * 100, width: 120 + ring * 840, height: 120 + ring * 200, borderRadius: "50%", border: `${10 * (1 - ring)}px solid ${BRAND.lime}`, boxSizing: "border-box", opacity: (1 - ring) * 0.9 }} />
      <div style={{ ...BIG(fs, true), opacity: clamp01(l / 2), filter: l < 4 ? `blur(${(1 - l / 4) * 14}px)` : undefined, transform: `translate(${shake}px, 0) scale(${1 + (1 - hit) * 0.9})` }}>{t}</div>
    </>
  ); }
  if (cur === 2) { const k = interpolate(l, [0, 9], [0, 1], { ...CL, easing: Easing.out(Easing.exp) }), tw = em(t) * fs; body = (
    <>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: (W - tw) / 2 - 40 - (150 + i * 60) * (1.2 - k * 0.5), top: fs * (0.2 + i * 0.3), width: (120 + i * 50) * (1.3 - k * 0.6), height: 12, borderRadius: 6, background: CREAM, boxShadow: `0 0 0 4px ${INK}`, opacity: clamp01(l / 3) * (0.9 - i * 0.2) * (0.55 + 0.45 * Math.sin(l / 2 + i)) }} />)}
      <div style={{ ...BIG(fs, true), opacity: clamp01(l / 2), filter: l < 6 ? `blur(${(1 - l / 6) * 18}px)` : undefined, transform: `translateX(${(1 - k) * -520}px) skewX(${-16 + k * 9}deg)` }}>{t}</div>
    </>
  ); }
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div key={cur} style={{ position: "relative", height: fs + 10, marginTop: 14 }}>{body}</div>
    </div>
  );
};

/* ───────── duelbars: scritta (cue 0) + due barre a confronto, già a schermo dall'inizio: la seconda (lime) supera la prima ───────── */
export const DuelBars: React.FC<P<"duelbars">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.8), fs = fit(el.big, 900, 100), fl = 66, LWd = Math.max(em(el.a), em(el.b)) * fl + 24, BW = 900 - LWd, RH = 70, x0 = (W - 900) / 2;
  const row = (t: string, i: number, lime: boolean, to: number) => {
    const g = interpolate(local - 3 - i * 4, [0, 22], [0, to], { ...CL, easing: Easing.out(Easing.cubic) });
    return (
      <div style={{ position: "absolute", left: x0, top: i * (RH + 12), width: 900, height: RH, opacity: clamp01((local - i * 4) / 4) }}>
        <div style={{ position: "absolute", left: 0, top: (RH - fl) / 2, ...BIG(fl, lime) }}>{t}</div>
        <div style={{ position: "absolute", left: LWd, top: (RH - 44) / 2, width: BW, height: 44, borderRadius: 22, background: "rgba(11,15,10,0.78)", border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,0.55)", overflow: "hidden" }}>
          <div style={{ width: `${g * 100}%`, height: "100%", borderRadius: 22, background: lime ? BRAND.lime : CREAM, boxShadow: lime ? "0 0 18px rgba(149,255,0,0.8)" : undefined }} />
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: RH * 2 + 12 }}>{row(el.a, 0, false, 0.56)}{row(el.b, 1, true, 1)}</div>
      <div style={{ marginTop: 18, ...BIG(fs, true), ...slam(l0, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};

/* ───────── bolt: un fulmine cade (lampo) e resta acceso accanto alla scritta: a (cue 0) + b lime (cue 1) ───────── */
export const Bolt: React.FC<P<"bolt">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.1), l1 = local - cueF(el, 1, fps, 0.8), fs = fit(`${el.a} ${el.b}`, 800, 100), IW = 92, IH = 132, tw = em(`${el.a} ${el.b}`) * fs, x0 = (W - (IW + 18 + tw)) / 2;
  const fall = interpolate(local, [0, 4], [0, 1], { ...CL, easing: Easing.in(Easing.quad) }), flash = local >= 4 ? Math.max(0, 1 - (local - 4) / 6) : 0, flick = 0.85 + 0.15 * Math.sin(local * 1.7);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: x0 + IW / 2 - 150, top: IH / 2 - 150, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(149,255,0,0.75) 0%, rgba(149,255,0,0) 68%)", opacity: flash }} />
      <svg width={IW} height={IH} viewBox="0 0 92 132" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, clipPath: `inset(0 0 ${(1 - fall) * 100}% 0)` }}>
        <path d="M56 4 L12 76 H42 L32 128 L82 50 H50 Z" fill={flash > 0.5 ? BRAND.white : BRAND.lime} stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={flick} />
      </svg>
      <div style={{ position: "absolute", left: x0 + IW + 18, top: (IH - fs) / 2, ...BIG(fs, false), ...slam(l0, fps, 0.3), transformOrigin: "0 50%" }}>
        {el.a} <span style={{ display: "inline-block", ...(l1 >= 0 ? { color: BRAND.lime, textShadow: GLOW, transform: `scale(${1 + (1 - pop(l1, fps)) * 0.25})` } : {}) }}>{el.b}</span>
      </div>
    </div>
  );
};

/* ───────── hourtape: un nastro con le ore della giornata scorre DIETRO Daniele (scontorno a grandezza piena): le ore entrano da destra,
   gli passano dietro e riescono a sinistra. Sul petto le scritte, una dopo l'altra: a lime + riga piccola (cue 0) · b (cue 1) e c (cue 2)
   su due righe · d lime (cue 3) ───────── */
export const HourTape: React.FC<P<"hourtape">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), clamp01((durF - local) / 8)), cs = [0, 1, 2, 3].map((i) => cueF(el, i, fps, 0.8 + i * 1.6)), st = local >= cs[3] ? 2 : local >= cs[1] ? 1 : 0;
  const TY = H * (el.ty ?? 0.4), TH = 150, STEP = 330, hours = Array.from({ length: 15 }, (_, i) => 7 + i), PX = W * 0.87;
  const scroll = interpolate(local, [0, durF], [0, STEP * 12.6], { ...CL, easing: Easing.out(Easing.quad) }), fa = fit(el.a, 900, 124), fb = Math.min(fit(el.b, 900, 100), fit(el.c, 900, 100)), fd = fit(el.d, 900, 104);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,12,8,0.5) 0%, rgba(8,12,8,0.38) 100%)", opacity: k }} />
      <div style={{ position: "absolute", left: 0, width: W, top: TY, height: TH, background: "rgba(11,15,10,0.82)", borderTop: `7px solid ${CREAM}`, borderBottom: `7px solid ${CREAM}`, boxSizing: "border-box", boxShadow: "0 14px 30px rgba(0,0,0,0.6)", overflow: "hidden", opacity: k, transform: `scaleY(${0.3 + 0.7 * soft(local, fps)})` }}>
        {/* tacche dei quarti d'ora */}
        {Array.from({ length: Math.ceil(W / (STEP / 4)) + 2 }, (_, i) => { const x = i * (STEP / 4) - (scroll % (STEP / 4)); return <div key={i} style={{ position: "absolute", left: x, top: 0, width: 6, height: 26, background: CREAM, opacity: 0.6 }} />; })}
        {hours.map((h, i) => { const x = W + 80 + i * STEP - scroll, hot = Math.abs(x - PX) < STEP * 0.3; return x > -260 && x < W + 260 ? (
          <div key={h} style={{ position: "absolute", left: x - 130, width: 260, top: 44, textAlign: "center", fontWeight: 900, fontSize: 74, lineHeight: 1, color: hot ? BRAND.lime : CREAM, textShadow: hot ? "0 0 26px rgba(149,255,0,0.7)" : undefined }}>{h}:00</div>
        ) : null; })}
      </div>
      {/* il puntatore dell'ora, a destra */}
      <svg width={70} height={56} viewBox="0 0 70 56" style={{ position: "absolute", left: PX - 35, top: TY - 44, opacity: k, filter: SH }}><path d="M6 6 H64 L35 50 Z" fill={BRAND.lime} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div key={st} style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        {st === 0 ? (
          <>
            <div style={{ ...BIG(fa, true), ...slam(local - cs[0], fps, 0.4) }}>{el.a}</div>
            <div style={{ marginTop: 10, ...SMALL(serif), ...rise(local - cs[0] - 5) }}>{el.small}</div>
          </>
        ) : st === 1 ? (
          <>
            <div style={{ ...BIG(fb, local < cs[2]), ...slam(local - cs[1], fps, 0.35) }}>{el.b}</div>
            <div style={{ marginTop: 10, ...BIG(fb, true), ...slam(local - cs[2], fps, 0.35) }}>{el.c}</div>
          </>
        ) : (
          <div style={{ ...BIG(fd, true), ...slam(local - cs[3], fps, 0.4) }}>{el.d}</div>
        )}
      </div>
    </AbsoluteFill>
  );
};
