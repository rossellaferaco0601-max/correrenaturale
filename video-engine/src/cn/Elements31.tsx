import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, interpolateColors, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J12 (correre solo di sera: meno luce solare e vitamina D).
   `raysdown` = luna + scritta; poi il sole perde i raggi uno alla volta accanto alla riga piccola e alla scritta · `sunbeams` = DIETRO
   Daniele (scontorno a grandezza piena) i fasci di luce che ruotano piano e i gettoni «D» che salgono; sul petto riga piccola e scritta
   lime · `blinds` = scritta con la riga a zig-zag; poi la finestra con le veneziane che si chiudono sul sole + scritta e riga piccola. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── raysdown: a cue 0 la luna e la scritta `lead`; a cue 1 il loro posto è preso dal sole che perde i raggi uno alla volta e si
   spegne, con la riga piccola e la scritta `big` accanto ───────── */
export const RaysDown: React.FC<P<"raysdown">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 2), IC = 124, f0 = fit(el.lead, 900 - IC - 24, 116), w0 = em(el.lead) * f0, a0 = (W - (IC + 24 + w0)) / 2;
  const sw = el.small.length * 31, fs = fit(el.big, 900 - IC - 26, 104), tw = Math.max(em(el.big) * fs, sw), x0 = (W - (IC + 26 + tw)) / 2, dim = interpolate(l1, [6, 34], [0, 1], CL), core = interpolateColors(dim, [0, 1], ["#FFE28A", "#8C8A7C"]);
  return (
    <div key={l1 >= 0 ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IC, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {l1 < 0 ? (
        <>
          <svg width={IC} height={IC} viewBox="0 0 124 124" style={{ position: "absolute", left: a0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(l0 / 3), transform: `rotate(${(1 - pop(l0, fps)) * -50}deg) scale(${pop(l0, fps)})` }}>
            <path d="M78 14 A50 50 0 1 0 110 84 A40 40 0 1 1 78 14 Z" fill={CREAM} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", left: a0 + IC + 24, top: (IC - f0) / 2, ...BIG(f0, false), ...slam(l0 - 2, fps, 0.35), transformOrigin: "0 50%" }}>{el.lead}</div>
        </>
      ) : (
        <>
          <svg width={IC} height={IC} viewBox="0 0 124 124" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(l1 / 3), transform: `scale(${pop(l1, fps)}) rotate(${local * 0.6}deg)` }}>
            {Array.from({ length: 8 }, (_, i) => { const r = clamp01((l1 - 6 - i * 3.2) / 6), L = 24 * (1 - r) + 4; return <g key={i} transform={`rotate(${i * 45} 62 62)`} opacity={1 - r * 0.7}><path d={`M62 ${24 - 4} V${24 - 4 - L}`} stroke={INK} strokeWidth={19} strokeLinecap="round" /><path d={`M62 ${24 - 4} V${24 - 4 - L}`} stroke={core} strokeWidth={10} strokeLinecap="round" /></g>; })}
            <circle cx={62} cy={62} r={32} fill={core} stroke={INK} strokeWidth={9} />
          </svg>
          <div style={{ position: "absolute", left: x0 + IC + 26, top: (IC - 78 - 6 - fs) / 2, ...SMALL(serif), ...rise(l1 - 2) }}>{el.small}</div>
          <div style={{ position: "absolute", left: x0 + IC + 26, top: (IC - 78 - 6 - fs) / 2 + 84, ...BIG(fs, true), ...slam(l1 - 5, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
        </>
      )}
    </div>
  );
};

/* ───────── sunbeams: DIETRO Daniele i fasci di luce partono dall'angolo in alto e ruotano piano; i gettoni «D» salgono. Sul petto la riga
   piccola (cue 0) e la scritta lime (cue 1). `hardOut` = esce sullo stacco ───────── */
export const SunBeams: React.FC<P<"sunbeams">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900, 108), ox = W * (el.bx ?? 0.92), oy = -H * 0.03, grow = interpolate(local, [0, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(200deg, rgba(40,30,6,0.28) 0%, rgba(10,12,8,0.5) 70%)", opacity: k }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
        <g style={{ filter: "blur(7px)" }}>
          {Array.from({ length: 7 }, (_, i) => { const a = (96 + i * 14 + Math.sin(local / 26 + i) * 3.5) * Math.PI / 180, hw = (3.4 + (i % 2) * 1.6) * Math.PI / 180, L = 2300 * grow; return <path key={i} d={`M${ox} ${oy} L${ox + Math.cos(a - hw) * L} ${oy + Math.sin(a - hw) * L} L${ox + Math.cos(a + hw) * L} ${oy + Math.sin(a + hw) * L} Z`} fill="#FFE28A" opacity={0.36 + 0.12 * Math.sin(local / 11 + i * 1.9)} />; })}
        </g>
        <circle cx={ox} cy={oy} r={210} fill="#FFE28A" stroke={INK} strokeWidth={10} />
        {/* gettoni grandi e soprattutto ai LATI: in un primo piano la testa copre il centro dello sfondo */}
        {Array.from({ length: 12 }, (_, i) => { const up = ((local * (2.6 + rnd(i, 2) * 2.6) + rnd(i, 3) * 900) % 900), bx = i % 3 === 0 ? 0.2 + rnd(i, 1) * 0.6 : i % 2 ? 0.02 + rnd(i, 1) * 0.14 : 0.84 + rnd(i, 1) * 0.14, x = W * bx + Math.sin(local / 17 + i) * 14, y = H * 0.6 - up, r = 46 + rnd(i, 4) * 26; return (
          <g key={i} transform={`translate(${x} ${y})`} opacity={clamp01(local / 8) * clamp01(up / 60) * clamp01((900 - up) / 160) * 0.95}>
            <circle r={r} fill="rgba(11,15,10,0.75)" stroke={BRAND.lime} strokeWidth={8} /><text x={0} y={r * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 1.05} fill={BRAND.lime}>D</text>
          </g>
        ); })}
      </svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        <div style={{ ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
        <div style={{ marginTop: 8, ...BIG(fs, true), ...slam(l1, fps, 0.4) }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── blinds: a cue 0 la scritta `lead` con la riga a zig-zag corallo; a cue 1 la finestra: le veneziane si chiudono sul sole,
   accanto la scritta `big` e la riga piccola ───────── */
export const Blinds: React.FC<P<"blinds">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), f0 = fit(el.lead, 900, 116), w0 = em(el.lead) * f0, IW = 150, IH = 132, sw = el.small.length * 31, fs = fit(el.big, 900 - IW - 26, 100), tw = Math.max(em(el.big) * fs, sw), x0 = (W - (IW + 26 + tw)) / 2;
  const zig = Array.from({ length: 13 }, (_, i) => `${i ? "L" : "M"}${(i / 12) * w0} ${i % 2 ? 4 : 22}`).join(" "), dz = interpolate(l0, [4, 16], [0, 1], CL);
  return (
    <div key={l1 >= 0 ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {l1 < 0 ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ ...BIG(f0, false), ...slam(l0, fps, 0.4) }}>{el.lead}</div>
          <svg width={w0} height={26} viewBox={`0 0 ${w0} 26`} style={{ display: "block", margin: "6px auto 0", overflow: "visible", filter: SH }}>
            <path d={zig} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${dz} 1`} /><path d={zig} fill="none" stroke={CORAL} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${dz} 1`} />
          </svg>
        </div>
      ) : (
        <>
          <svg width={IW} height={IH} viewBox="0 0 150 132" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(l1 / 3), transform: `scale(${pop(l1, fps)})` }}>
            <rect x={6} y={6} width={138} height={120} rx={16} fill="#9FD3F2" stroke={INK} strokeWidth={10} />
            <circle cx={98} cy={52} r={26} fill="#FFE28A" stroke={INK} strokeWidth={6} />
            {Array.from({ length: 6 }, (_, i) => { const c = clamp01((l1 - 6 - i * 3.5) / 5); return c > 0 ? <rect key={i} x={12} y={12 + i * 18.4} width={126} height={17 * c} fill={CREAM} stroke={INK} strokeWidth={4} /> : null; })}
            <rect x={6} y={6} width={138} height={120} rx={16} fill="none" stroke={INK} strokeWidth={10} /><rect x={11} y={11} width={128} height={110} rx={12} fill="none" stroke={CREAM} strokeWidth={5} />
          </svg>
          <div style={{ position: "absolute", left: x0 + IW + 26, top: (IH - fs - 6 - 78) / 2, ...BIG(fs, true), ...slam(l1 - 3, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
          <div style={{ position: "absolute", left: x0 + IW + 26, top: (IH - fs - 6 - 78) / 2 + fs + 6, ...SMALL(serif), ...rise(l1 - 8) }}>{el.small}</div>
        </>
      )}
    </div>
  );
};
