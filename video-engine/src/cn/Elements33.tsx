import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J14 (il momento conta meno di quanto pensi: conta correre bene, curare il corpo, sapersi allenare).
   `deflate` = l'etichetta chiara si sgonfia quando arriva la scritta lime · `numroll` = bollino col numero che si ribalta e scritta che
   cambia a ogni voce · `cracks` = DIETRO Daniele (scontorno a grandezza piena) le crepe corallo si allargano a ogni voce; sul petto le
   righe con la croce, poi la scritta · `sameboth` = due etichette (luna e sole) che si accendono e il segno «uguale» in mezzo ·
   `relearn` = freccia circolare che fa un giro + riga piccola e scritta · `sustain` = onde dell'ascolto accanto alla prima scritta, poi
   il nastro infinito con il punto che lo percorre e la seconda scritta. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── deflate: a cue 0 l'etichetta chiara `lead`; a cue 1 si SGONFIA (si stringe e scende di tono) e sotto sbatte la scritta lime
   `big`, poi la riga piccola ───────── */
export const Deflate: React.FC<P<"deflate">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 2), f0 = fit(el.lead, 900 - 90, 84), PW = em(el.lead) * f0 + 84, PH = f0 + 38, fs = fit(el.big, 900, 108);
  const d = interpolate(l1, [0, 9], [0, 1], { ...CL, easing: Easing.in(Easing.quad) }), wob = l1 >= 0 && l1 < 16 ? Math.sin(l1 * 1.1) * 0.05 * (1 - l1 / 16) : 0, e = pop(l0, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {/* con il mento basso (primo piano) lo spazio è poco: l'etichetta e la scritta occupano lo STESSO posto, una dopo l'altra */}
      <div style={{ position: "absolute", left: (W - PW) / 2, top: 0, width: PW, height: PH, borderRadius: PH, boxSizing: "border-box", background: CREAM, border: `7px solid ${INK}`, boxShadow: "0 9px 16px rgba(0,0,0,0.6)", opacity: clamp01(l0 / 3) * (1 - d), transform: `translateY(${d * 46}px) scale(${(0.7 + 0.3 * e) * (1 - d * 0.5 + wob)}, ${(0.7 + 0.3 * e) * (1 - d * 0.7 - wob)})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 0, width: "100%", top: (PH - 14 - f0) / 2 - 3, textAlign: "center", fontWeight: 900, fontSize: f0, lineHeight: 1, whiteSpace: "nowrap", color: INK }}>{el.lead}</div>
      </div>
      <div style={{ textAlign: "center", ...BIG(fs, true), ...slam(l1 - 4, fps, 0.45) }}>{el.big}</div>
      <div style={{ marginTop: 6, textAlign: "center", ...SMALL(serif), ...rise(l1 - 10) }}>{el.small}</div>
    </div>
  );
};

/* ───────── numroll: bollino lime col numero (parte da `from`) che si ribalta a ogni voce, e accanto la scritta che cambia (una per cue).
   Con `small` la riga piccola sopra è il cue 0 e le voci partono dal cue 1. `hardOut` = esce sullo stacco ───────── */
export const NumRoll: React.FC<P<"numroll">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const o = el.small ? 1 : 0, cs = el.items.map((_, i) => cueF(el, i + o, fps, 0.3 + i * 1.2)), l0 = local - cueF(el, 0, fps, 0.2), cur = cs.reduce((a, c, i) => (local >= c ? i : a), -1), BD = 116, fs = Math.min(...el.items.map((t) => fit(t, 900 - BD - 26, 104)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {el.small ? <div style={{ textAlign: "center", marginBottom: 8, ...SMALL(serif), ...rise(l0) }}>{el.small}</div> : null}
      <div style={{ position: "relative", height: BD, perspective: 700 }}>
        {el.items.map((t, i) => {
          if (i !== cur && i !== cur - 1) return null;
          const li = local - cs[i], out = i === cur - 1, lo = out ? local - cs[i + 1] : -1; if (out && lo > 8) return null;
          const tw = em(t) * fs, x0 = (W - (BD + 26 + tw)) / 2, e = pop(li, fps), k = out ? clamp01(1 - lo / 6) : clamp01(li / 3);
          return (
            <div key={i} style={{ position: "absolute", left: 0, top: 0, width: W, height: BD, opacity: k }}>
              <div style={{ position: "absolute", left: x0, top: 0, width: BD, height: BD, borderRadius: BD, boxSizing: "border-box", background: BRAND.lime, border: `9px solid ${INK}`, boxShadow: "0 0 26px rgba(149,255,0,0.6), 0 8px 14px rgba(0,0,0,0.55)", transform: `rotateX(${out ? lo * 14 : (1 - e) * -100}deg)` }}>
                <div style={{ position: "absolute", left: 0, width: "100%", top: (BD - 18 - 84) / 2 - 4, textAlign: "center", fontWeight: 900, fontSize: 84, lineHeight: 1, color: INK }}>{el.from + i}</div>
              </div>
              <div style={{ position: "absolute", left: x0 + BD + 26, top: (BD - fs) / 2, ...BIG(fs, false), transform: `translateY(${out ? -lo * 7 : (1 - clamp01(li / 6)) * 40}px)` }}>{t}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── cracks: DIETRO Daniele tre gruppi di crepe corallo, uno per ognuna delle prime tre voci (cue 0-2); a cue 3 si allargano tutte con
   un lampo. Sul petto le righe con la croce corallo (una per cue), poi a cue 3 la riga piccola e la scritta lime. `hardOut` = esce sullo stacco ───────── */
export const Cracks: React.FC<P<"cracks">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), el.hardOut ? 1 : clamp01((durF - local) / 8)), cs = [0, 1, 2, 3].map((i) => cueF(el, i, fps, 0.3 + i * 1.2)), l3 = local - cs[3], fr = Math.min(...el.items.map((t) => fit(t, 900 - 74, 76))), RH = fr + 14, fs = fit(el.big, 900, 116);
  const ORG = [[W * 0.1, H * 0.1], [W * 0.93, H * 0.22], [W * 0.5, H * 0.015]], flash = l3 >= 0 ? Math.max(0, 1 - l3 / 7) : 0;
  const crack = (g: number) => {
    const lg = local - cs[g], grow = clamp01(lg / 9) * 0.62 + (l3 >= 0 ? clamp01(l3 / 8) * 0.38 : 0); if (lg < 0) return null;
    return Array.from({ length: 5 }, (_, b) => {
      let x = ORG[g][0], y = ORG[g][1], a = (g === 0 ? 0.5 : g === 1 ? 2.5 : 1.57) + (b - 2) * 0.5 + (rnd(g * 9 + b, 1) - 0.5) * 0.3, dd = `M${x} ${y}`;
      // crepa = spezzata a ZIG-ZAG fitto (tratti corti, un colpo di qua e uno di là) attorno a una direzione che devia piano
      for (let s = 0; s < 13; s++) { a += (rnd(g * 31 + b * 7 + s, 2) - 0.5) * 0.3; const z = a + (s % 2 ? 1 : -1) * (0.45 + rnd(g * 17 + b * 3 + s, 4) * 0.45), L = 34 + rnd(g * 13 + b * 5 + s, 3) * 52; x += Math.cos(z) * L; y += Math.sin(z) * L; dd += ` L${x.toFixed(0)} ${y.toFixed(0)}`; }
      return <g key={`${g}-${b}`}><path d={dd} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="miter" strokeLinecap="round" pathLength={1} strokeDasharray={`${grow} 1`} /><path d={dd} fill="none" stroke={CORAL} strokeWidth={10} strokeLinejoin="miter" strokeLinecap="round" pathLength={1} strokeDasharray={`${grow} 1`} /></g>;
    });
  };
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(14,8,6,0.42) 100%)", opacity: k }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k, transform: `translate(${flash * Math.sin(local * 3) * 10}px, ${flash * Math.cos(local * 2.6) * 8}px)` }}>{crack(0)}{crack(1)}{crack(2)}</svg>
      <AbsoluteFill style={{ background: CREAM, opacity: k * flash * 0.4 }} />
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div key={l3 >= 0 ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", opacity: k }}>
        {l3 < 0 ? el.items.map((t, i) => {
          const li = local - cs[i]; if (li < 0) return null;
          const tw = em(t) * fr, x0 = (W - (tw + 74)) / 2, d = clamp01((li - 1) / 5);
          return (
            <div key={i} style={{ position: "absolute", left: x0, top: i * RH, height: RH, opacity: clamp01(li / 3), transform: `translateX(${(1 - clamp01(li / 5)) * (i % 2 ? 40 : -40)}px)` }}>
              <svg width={56} height={56} viewBox="0 0 56 56" style={{ position: "absolute", left: 0, top: (RH - 56) / 2 - 4, overflow: "visible", filter: SH }}>
                <path d="M10 10 L46 46" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M46 10 L10 46" stroke={INK} strokeWidth={20} strokeLinecap="round" />
                <path d="M10 10 L46 46" stroke={CORAL} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(d * 2)} 1`} /><path d="M46 10 L10 46" stroke={CORAL} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(d * 2 - 1)} 1`} />
              </svg>
              <div style={{ position: "absolute", left: 74, top: (RH - fr) / 2 - 4, ...BIG(fr, false) }}>{t}</div>
            </div>
          );
        }) : (
          <div style={{ textAlign: "center" }}>
            {el.small ? <div style={{ ...SMALL(serif), ...rise(l3) }}>{el.small}</div> : null}
            <div style={{ marginTop: 8, ...BIG(fs, true), ...slam(l3, fps, 0.5) }}>{el.big}</div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── sameboth: riga piccola (cue 0) e due etichette spente, luna a sinistra e sole a destra; si accendono a cue 1 e cue 2, poi tra
   loro spunta il segno «uguale» ───────── */
export const SameBoth: React.FC<P<"sameboth">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), l2 = local - cueF(el, 2, fps, 2.2), CW = 396, CH = 112, EQ = 84, gap = 12, x0 = (W - (2 * CW + EQ + 2 * gap)) / 2, fs = Math.min(fit(el.a, CW - 118, 78), fit(el.b, CW - 118, 78)), le = l2 - 5;
  const chip = (t: string, i: number, l: number) => { const on = l >= 0, e = pop(local - 2 - i * 4, fps); return (
    <div key={i} style={{ position: "absolute", left: x0 + i * (CW + EQ + 2 * gap), top: 0, width: CW, height: CH, borderRadius: 26, boxSizing: "border-box", background: on ? BRAND.lime : "rgba(11,15,10,0.85)", border: `7px solid ${INK}`, boxShadow: on ? "0 0 26px rgba(149,255,0,0.6), 0 9px 16px rgba(0,0,0,0.55)" : "0 0 0 4px rgba(244,241,229,0.7), 0 9px 16px rgba(0,0,0,0.55)", opacity: clamp01((local - 2 - i * 4) / 3), transform: `scale(${e * (on ? 1 + (1 - pop(l, fps)) * 0.16 : 1)})` }}>
      <svg width={62} height={62} viewBox="0 0 62 62" style={{ position: "absolute", left: 20, top: (CH - 14 - 62) / 2 }}>
        {i === 0 ? <path d="M40 8 A25 25 0 1 0 56 42 A20 20 0 1 1 40 8 Z" fill={on ? INK : CREAM} /> : <g>{Array.from({ length: 8 }, (_, r) => <path key={r} d="M31 5 V12" stroke={on ? INK : CREAM} strokeWidth={6} strokeLinecap="round" transform={`rotate(${r * 45} 31 31)`} />)}<circle cx={31} cy={31} r={13} fill={on ? INK : CREAM} /></g>}
      </svg>
      <div style={{ position: "absolute", left: 96, top: (CH - 14 - fs) / 2 - 3, fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: on ? INK : CREAM }}>{t}</div>
    </div>
  ); };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: CH, marginTop: 10 }}>
        {chip(el.a, 0, l1)}{chip(el.b, 1, l2)}
        {le >= 0 ? <svg width={EQ} height={EQ} viewBox="0 0 84 84" style={{ position: "absolute", left: x0 + CW + gap, top: (CH - EQ) / 2, overflow: "visible", filter: SH, transform: `scale(${pop(le, fps)}) rotate(${(1 - pop(le, fps)) * 90}deg)` }}>
          <circle cx={42} cy={42} r={36} fill={BRAND.white} stroke={INK} strokeWidth={9} /><path d="M24 33 H60 M24 51 H60" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        </svg> : null}
      </div>
    </div>
  );
};

/* ───────── relearn: freccia circolare (si disegna e a cue 1 fa un giro) con la riga piccola accanto (cue 0); sotto la scritta lime (cue 1) ───────── */
export const Relearn: React.FC<P<"relearn">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), IC = 104, sw = el.small.length * 31, x0 = (W - (IC + 22 + sw)) / 2, fs = fit(el.big, 900, 104);
  const d = interpolate(local, [1, 15], [0, 0.82], { ...CL, easing: Easing.out(Easing.cubic) }), spin = l1 >= 0 ? interpolate(l1, [0, 20], [0, 360], { ...CL, easing: Easing.inOut(Easing.cubic) }) : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ position: "relative", height: IC }}>
        <svg width={IC} height={IC} viewBox="0 0 104 104" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, transform: `rotate(${spin - 90}deg)` }}>
          <circle cx={52} cy={52} r={36} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={`${d} 1`} /><circle cx={52} cy={52} r={36} fill="none" stroke={BRAND.lime} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${d} 1`} />
          <g transform={`rotate(${d * 360} 52 52)`} opacity={d > 0.1 ? 1 : 0}><path d="M88 34 L88 58 L66 50 Z" fill={BRAND.lime} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>
        </svg>
        <div style={{ position: "absolute", left: x0 + IC + 22, top: (IC - 78) / 2, ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      </div>
      <div style={{ marginTop: 10, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};

/* ───────── sustain: a cue 0 le onde dell'ascolto che pulsano accanto alla scritta `a`; a cue 1 il loro posto è preso dal nastro infinito, con
   il punto lime che lo percorre senza fermarsi, e dalla scritta lime `b` ───────── */
export const Sustain: React.FC<P<"sustain">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.8), IC = 110, fa = fit(el.a, 900 - IC - 24, 104), wa = em(el.a) * fa, x0 = (W - (IC + 24 + wa)) / 2, fb = fit(el.b, 900, 104), LW = 250, LH = 96;
  const INF = "M125 48 C95 8 30 8 30 48 C30 88 95 88 125 48 C155 8 220 8 220 48 C220 88 155 88 125 48 Z", dr = interpolate(l1, [0, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), u = ((l1 / 34) % 1 + 1) % 1, th = u * Math.PI * 2, px = 125 + 95 * Math.sin(th), py = 48 + 40 * Math.sin(th * 2) * -1;
  return (
    <div key={l1 >= 0 ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {l1 < 0 ? (
        <div style={{ position: "relative", height: IC }}>
          <svg width={IC} height={IC} viewBox="0 0 110 110" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(l0 / 3) }}>
            <circle cx={22} cy={55} r={12} fill={BRAND.lime} stroke={INK} strokeWidth={7} />
            {[0, 1, 2].map((i) => { const ph = ((local / 12 - i * 0.28) % 1 + 1) % 1, r = 30 + i * 24; return <g key={i} opacity={0.35 + 0.65 * Math.max(0, 1 - Math.abs(ph - 0.5) * 2.6)}><path d={`M${22 + r * 0.6} ${55 - r * 0.8} A${r} ${r} 0 0 1 ${22 + r * 0.6} ${55 + r * 0.8}`} fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" /><path d={`M${22 + r * 0.6} ${55 - r * 0.8} A${r} ${r} 0 0 1 ${22 + r * 0.6} ${55 + r * 0.8}`} fill="none" stroke={BRAND.white} strokeWidth={9} strokeLinecap="round" /></g>; })}
          </svg>
          <div style={{ position: "absolute", left: x0 + IC + 24, top: (IC - fa) / 2, ...BIG(fa, false), ...slam(l0, fps, 0.35), transformOrigin: "0 50%" }}>{el.a}</div>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          <svg width={LW} height={LH} viewBox="0 0 250 96" style={{ display: "block", margin: "0 auto", overflow: "visible", filter: SH }}>
            <path d={INF} fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" pathLength={1} strokeDasharray={`${dr} 1`} /><path d={INF} fill="none" stroke={CREAM} strokeWidth={13} strokeLinejoin="round" pathLength={1} strokeDasharray={`${dr} 1`} />
            {l1 >= 10 ? <circle cx={px} cy={py} r={15} fill={BRAND.lime} stroke={INK} strokeWidth={7} /> : null}
          </svg>
          <div style={{ marginTop: 8, ...BIG(fb, true), ...slam(l1 - 2, fps, 0.35) }}>{el.b}</div>
        </div>
      )}
    </div>
  );
};
