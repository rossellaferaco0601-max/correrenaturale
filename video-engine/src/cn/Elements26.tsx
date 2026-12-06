import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J7 (se decidi di correre al mattino: cinque accorgimenti).
   `dawn` = sole che spunta dalla riga dell'orizzonte + scritta · `clockback` = grande cronometro DIETRO Daniele (scontorno a grandezza piena):
   l'arco arriva a un terzo e poi si allunga · `vise` = tre parole morbide che una morsa stringe e blocca · `resize` = la parola dentro il
   riquadro di selezione: il cursore prende l'angolo e la rimpicciolisce · `calmline` = linea a zig-zag che diventa un'onda morbida ·
   `todo3` = tre righe con il loro oggetto animato (bicchiere che si riempie, piatto a spicchi, luna). */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── dawn: il sole spunta dalla riga dell'orizzonte con i raggi; sotto la scritta (cue 0 = a, cue 1 = b lime) ───────── */
export const Dawn: React.FC<P<"dawn">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 1.2), fs = fit(`${el.a} ${el.b}`, 900, 104), up = soft(local - 1, fps), SW = 560, SHh = 152, R = 76, cy = SHh + R * 0.1 + (1 - up) * R * 1.5;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <svg width={SW} height={SHh} viewBox={`0 0 ${SW} ${SHh}`} style={{ display: "block", margin: "0 auto", overflow: "hidden", filter: SH }}>
        {Array.from({ length: 7 }, (_, i) => { const a = (-162 + i * 24) * Math.PI / 180, g = clamp01((local - 6 - i) / 5), r1 = R + 20, r2 = R + 20 + (30 + 12 * Math.sin(local / 5 + i * 1.3)) * g; return (
          <React.Fragment key={i}>
            <path d={`M${SW / 2 + Math.cos(a) * r1} ${cy + Math.sin(a) * r1} L${SW / 2 + Math.cos(a) * r2} ${cy + Math.sin(a) * r2}`} stroke={INK} strokeWidth={20} strokeLinecap="round" opacity={g} />
            <path d={`M${SW / 2 + Math.cos(a) * r1} ${cy + Math.sin(a) * r1} L${SW / 2 + Math.cos(a) * r2} ${cy + Math.sin(a) * r2}`} stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" opacity={g} />
          </React.Fragment>
        ); })}
        <circle cx={SW / 2} cy={cy} r={R} fill={BRAND.lime} stroke={INK} strokeWidth={8} />
      </svg>
      {/* l'orizzonte */}
      <div style={{ margin: "0 auto", width: SW * clamp01(local / 6), height: 18, borderRadius: 9, background: CREAM, border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 6px 10px rgba(0,0,0,0.6)" }} />
      <div style={{ marginTop: 22, ...BIG(fs, false), ...slam(l0, fps, 0.35) }}>
        {el.a} <span style={l1 >= 0 ? { color: BRAND.lime, textShadow: GLOW, display: "inline-block", transformOrigin: "0 60%", transform: `scale(${1 + (1 - pop(l1, fps)) * 0.14})` } : { display: "inline-block" }}>{el.b}</span>
      </div>
    </div>
  );
};

/* ───────── clockback: grande cronometro DIETRO Daniele (scontorno a grandezza piena). L'arco chiaro arriva a un terzo (il resto della giornata),
   poi da cue 1 l'arco lime lo ALLUNGA. Sul petto: a (cue 0) e b lime (cue 1) ───────── */
export const ClockBack: React.FC<P<"clockback">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), clamp01((durF - local) / 8)), c0 = cueF(el, 0, fps, 1.2), c1 = cueF(el, 1, fps, 2), l1 = local - c1;
  const cx = W / 2, cy = H * (el.cy ?? 0.3), R = el.r ?? 410, C = 2 * Math.PI * R, B0 = 0.3;
  const base = interpolate(local, [5, Math.max(12, c1 - 2)], [0, B0], { ...CL, easing: Easing.out(Easing.quad) }), ext = interpolate(l1, [0, 30], [0, 0.44], { ...CL, easing: Easing.out(Easing.cubic) }), tip = (base + ext) * 2 * Math.PI - Math.PI / 2;
  const fa = fit(el.a, 900, 104), fb = fit(el.b, 900, 128), inn = soft(local, fps);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,12,8,0.6) 0%, rgba(8,12,8,0.42) 100%)", opacity: k }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
        <g transform={`translate(${cx} ${cy}) scale(${0.86 + 0.14 * inn}) translate(${-cx} ${-cy})`}>
          {/* corona e pulsante del cronometro */}
          <rect x={cx - 46} y={cy - R - 96} width={92} height={62} rx={16} fill={CREAM} stroke={INK} strokeWidth={8} />
          <circle cx={cx} cy={cy} r={R} fill="rgba(11,15,10,0.35)" stroke={INK} strokeWidth={62} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(244,241,229,0.26)" strokeWidth={40} />
          {Array.from({ length: 60 }, (_, i) => { const a = i / 60 * 2 * Math.PI, big = i % 5 === 0, r1 = R - 34, r2 = R - (big ? 84 : 58); return <path key={i} d={`M${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1} L${cx + Math.cos(a) * r2} ${cy + Math.sin(a) * r2}`} stroke={CREAM} strokeWidth={big ? 9 : 5} strokeLinecap="round" opacity={big ? 0.9 : 0.5} />; })}
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={CREAM} strokeWidth={40} strokeLinecap="round" strokeDasharray={`${C * base} ${C}`} transform={`rotate(-90 ${cx} ${cy})`} />
          {ext > 0 ? <circle cx={cx} cy={cy} r={R} fill="none" stroke={BRAND.lime} strokeWidth={40} strokeLinecap="round" strokeDasharray={`${C * ext} ${C}`} transform={`rotate(${-90 + 360 * B0} ${cx} ${cy})`} style={{ filter: "drop-shadow(0 0 22px rgba(149,255,0,0.85))" }} /> : null}
          {/* tacca dove finirebbe il riscaldamento «normale» */}
          <path d={`M${cx + Math.cos(B0 * 2 * Math.PI - Math.PI / 2) * (R - 40)} ${cy + Math.sin(B0 * 2 * Math.PI - Math.PI / 2) * (R - 40)} L${cx + Math.cos(B0 * 2 * Math.PI - Math.PI / 2) * (R + 40)} ${cy + Math.sin(B0 * 2 * Math.PI - Math.PI / 2) * (R + 40)}`} stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={clamp01((local - 8) / 6)} />
          <circle cx={cx + Math.cos(tip) * R} cy={cy + Math.sin(tip) * R} r={30} fill={l1 >= 0 ? BRAND.lime : CREAM} stroke={INK} strokeWidth={8} opacity={clamp01((local - 5) / 4)} />
        </g>
      </svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        <div style={{ ...BIG(fa, false), ...slam(local - c0, fps, 0.35) }}>{el.a}</div>
        <div style={{ marginTop: 6, ...BIG(fb, true), ...slam(l1, fps, 0.45) }}>{el.b}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── vise: tre parole (cue 0-2) che ondeggiano morbide; a cue 3 due ganasce entrano dai lati, le stringono e le bloccano; sotto la riga piccola ───────── */
export const Vise: React.FC<P<"vise">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const ls = [0, 1, 2].map((i) => local - cueF(el, i, fps, 0.3 + i * 0.7)), l3 = local - cueF(el, 3, fps, 3.6), on = l3 >= 0, gap = 40;
  const fs = Math.min(fit(`${el.items[0]}${el.items[1]}`, 720, 86), fit(el.items[2], 760, 86)), w1 = (em(el.items[0]) + em(el.items[1])) * fs + gap, w2 = em(el.items[2]) * fs, bw = Math.max(w1, w2), RH = fs * 1.08, BH = RH * 2 + 8;
  const grip = on ? pop(l3, fps) : 0, sq = 1 - 0.08 * grip, shake = on && l3 < 9 ? Math.sin(l3 * 2.7) * 5 * (1 - l3 / 9) : 0, JW = 54;
  const word = (i: number) => (
    <span style={{ display: "inline-block", ...BIG(fs, false), opacity: clamp01(ls[i] / 3), transform: on ? "none" : `translateY(${Math.sin(local / 7 + i * 1.9) * 6}px) rotate(${Math.sin(local / 9 + i * 2.3) * 2}deg) scale(${1 + (1 - pop(ls[i], fps)) * 0.35})` }}>{el.items[i]}</span>
  );
  const jaw = (side: number) => (
    <div style={{ position: "absolute", left: W / 2 + side * (bw * sq / 2 + 22 + (1 - grip) * 170) - (side < 0 ? JW : 0) + shake, top: -12, width: JW, height: BH + 24, opacity: clamp01(l3 / 2) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 12, background: BRAND.lime, border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,0.6), 0 0 22px rgba(149,255,0,0.5)" }} />
      {/* la vite che spinge */}
      <div style={{ position: "absolute", top: BH / 2 + 12 - 13, [side < 0 ? "right" : "left"]: JW - 4, width: 74, height: 26, borderRadius: 8, background: CREAM, border: `6px solid ${INK}`, boxSizing: "border-box" }} />
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: BH }}>
        <div style={{ transform: `translateX(${shake}px) scaleX(${sq})` }}>
          <div style={{ height: RH, display: "flex", justifyContent: "center", gap }}>{word(0)}{word(1)}</div>
          <div style={{ height: RH, marginTop: 8 }}>{word(2)}</div>
        </div>
        {jaw(-1)}{jaw(1)}
      </div>
      <div style={{ marginTop: 22, ...SMALL(serif), ...rise(l3 - 5) }}>{el.small}</div>
    </div>
  );
};

/* ───────── resize: riga piccola (cue 0); la parola dentro il riquadro di selezione con le maniglie; a cue 1 il cursore prende l'angolo e la
   rimpicciolisce (la parola diventa lime); cue 2 = riga piccola sotto ───────── */
export const Resize: React.FC<P<"resize">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), c1 = cueF(el, 1, fps, 1), l1 = local - c1, l2 = local - cueF(el, 2, fps, 2.3), F0 = fit(el.big, 860, 120), DR = 16;
  const s = interpolate(l1, [0, DR], [1, 0.74], { ...CL, easing: Easing.inOut(Easing.cubic) }), fs = F0 * s, bw = em(el.big) * fs + 64, bh = fs + 44, BOXH = F0 + 44, done = l1 >= DR;
  // cursore: arriva sull'angolo in basso a destra, lo trascina, poi si stacca
  const cxE = W / 2 + bw / 2, cyE = BOXH / 2 + bh / 2, arr = interpolate(l1, [-9, -1], [1, 0], { ...CL, easing: Easing.out(Easing.cubic) }), away = interpolate(l1, [DR + 3, DR + 12], [0, 1], { ...CL, easing: Easing.out(Easing.quad) }), press = l1 >= -1 && l1 <= DR + 2;
  const handle = (hx: number, hy: number, hot: boolean) => <div key={`${hx}${hy}`} style={{ position: "absolute", left: (hx > 0 ? bw : 0) - 13, top: (hy > 0 ? bh : 0) - 13, width: 26, height: 26, borderRadius: 6, background: hot && press ? BRAND.lime : CREAM, border: `5px solid ${INK}`, boxSizing: "border-box" }} />;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: BOXH, marginTop: 20 }}>
        <div style={{ position: "absolute", left: (W - bw) / 2, top: (BOXH - bh) / 2, width: bw, height: bh, opacity: clamp01((local - 3) / 4) }}>
          <div style={{ position: "absolute", inset: 0, border: `5px solid ${CREAM}`, boxSizing: "border-box", boxShadow: `0 0 0 4px ${INK}, inset 0 0 0 4px ${INK}, 0 8px 16px rgba(0,0,0,0.5)`, background: "rgba(11,15,10,0.28)" }} />
          {handle(0, 0, false)}{handle(1, 0, false)}{handle(0, 1, false)}{handle(1, 1, true)}
          <div style={{ position: "absolute", left: 0, width: bw, top: 22, textAlign: "center", ...BIG(fs, done), transform: done ? `scale(${1 + (1 - pop(l1 - DR, fps)) * 0.12})` : undefined }}>{el.big}</div>
        </div>
        <svg width={64} height={78} viewBox="0 0 64 78" style={{ position: "absolute", left: cxE - 6 + arr * 150 + away * 46, top: cyE - 4 + arr * 110 + away * 40, opacity: clamp01((l1 + 9) / 3) * (1 - clamp01((l1 - DR - 10) / 5)), transform: `scale(${press ? 0.88 : 1})`, transformOrigin: "0 0", filter: SH }}>
          <path d="M6 4 L6 60 L21 47 L31 71 L42 66 L32 43 L52 43 Z" fill={BRAND.white} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        </svg>
      </div>
      {el.tail ? <div style={{ marginTop: 16, ...SMALL(serif), ...rise(l2) }}>{el.tail}</div> : null}
    </div>
  );
};

/* ───────── calmline: una linea a zig-zag (corallo) che a cue 0 diventa un'onda morbida (lime); sotto la scritta a (cue 0, lime) e poi b (cue 1) ───────── */
export const CalmLine: React.FC<P<"calmline">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.4), c1 = cueF(el, 1, fps, 2.7), second = local >= c1, shown = local >= c0, l = local - (second ? c1 : c0), LW = 840, LH = 120, N = 120;
  const m = interpolate(local - c0, [0, 16], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), flat = interpolate(local - c1, [0, 14], [1, 0.55], CL), draw = clamp01(local / 9), fs = Math.min(fit(el.a, 900, 100), fit(el.b, 900, 100));
  const tri = (v: number) => 2 * Math.abs(v - Math.floor(v + 0.5)) * 2 - 1;
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const x = i / N * LW, u = x - local * 5, jag = tri(u / 46) * 46 * (0.55 + 0.45 * Math.abs(Math.sin(Math.floor(u / 46 + 0.5) * 12.9898))), smooth = Math.sin(x / LW * Math.PI * 3 - local / 6) * 30 * flat;
    return `${i ? "L" : "M"}${x.toFixed(1)} ${(LH / 2 + (1 - m) * jag + m * smooth).toFixed(1)}`;
  }).join(" ");
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ display: "block", margin: "0 auto", overflow: "visible", filter: SH }}>
        <path d={pts} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
        <path d={pts} fill="none" stroke={m > 0.5 ? BRAND.lime : CORAL} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} style={m > 0.5 ? { filter: "drop-shadow(0 0 12px rgba(149,255,0,0.7))" } : undefined} />
      </svg>
      <div style={{ position: "relative", height: Math.max(fs, 82) + 8, marginTop: 14 }}>
        {shown ? <div key={second ? 1 : 0} style={{ ...BIG(fs, !second), ...slam(l, fps, 0.3) }}>{second ? el.b : el.a}</div> : el.small ? <div style={{ ...SMALL(serif), ...rise(local - 5) }}>{el.small}</div> : null}
      </div>
    </div>
  );
};

/* ───────── todo3: tre righe, ognuna sulla sua parola (cue 0-2): un disco con l'oggetto animato (bicchiere che si riempie, piatto a spicchi,
   luna) e la scritta; la riga appena detta è lime, le precedenti tornano bianche ───────── */
export const Todo3: React.FC<P<"todo3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const cs = [0, 1, 2].map((i) => cueF(el, i, fps, 0.4 + i * 2)), IC = 84, G = 22, RG = 10, fs = Math.min(...el.items.map((t) => fit(t, 900 - IC - G, 80))), bw = IC + G + Math.max(...el.items.map(em)) * fs, x0 = (W - bw) / 2;
  const cur = local >= cs[2] ? 2 : local >= cs[1] ? 1 : 0;
  const icon = (i: number, l: number, hot: boolean) => {
    const col = hot ? BRAND.lime : CREAM;
    if (i === 0) { const lv = interpolate(l, [4, 26], [0, 0.78], { ...CL, easing: Easing.out(Easing.quad) }), yy = 78 - lv * 54, wv = Math.sin(l / 3) * 3; return (
      <>
        <defs><clipPath id="t3glass"><path d="M30 20 L36 80 H64 L70 20 Z" /></clipPath></defs>
        <path d={`M20 ${yy + wv} Q35 ${yy - wv * 2} 50 ${yy} T80 ${yy - wv} V84 H20 Z`} fill={col} clipPath="url(#t3glass)" />
        <path d="M30 20 L36 80 H64 L70 20" fill="none" stroke={CREAM} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </>
    ); }
    if (i === 1) return (
      <>
        {[0, 1, 2].map((j) => { const a0 = (-90 + j * 120 + 4) * Math.PI / 180, a1 = (-90 + (j + 1) * 120 - 4) * Math.PI / 180, g = pop(l - 5 - j * 5, fps); return <path key={j} d={`M50 50 L${50 + Math.cos(a0) * 26} ${50 + Math.sin(a0) * 26} A26 26 0 0 1 ${50 + Math.cos(a1) * 26} ${50 + Math.sin(a1) * 26} Z`} fill={col} opacity={(l >= 5 + j * 5 ? 1 : 0) * (1 - j * 0.22)} transform={`translate(50 50) scale(${g}) translate(-50 -50)`} />; })}
        <circle cx={50} cy={50} r={33} fill="none" stroke={CREAM} strokeWidth={6} />
      </>
    );
    return (
      <>
        <path d="M58 20 A31 31 0 1 0 80 60 A25 25 0 1 1 58 20 Z" fill={col} transform={`rotate(${interpolate(l, [0, 14], [-40, 0], { ...CL, easing: Easing.out(Easing.cubic) })} 50 50)`} />
        <path d="M72 22 L75 30 L83 33 L75 36 L72 44 L69 36 L61 33 L69 30 Z" fill={CREAM} opacity={clamp01((l - 10) / 4) * (0.6 + 0.4 * Math.sin(l / 4))} />
      </>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IC * 3 + RG * 2, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.items.map((t, i) => {
        const l = local - cs[i]; if (l < 0) return null;
        const hot = cur === i, inn = pop(l, fps);
        return (
          <div key={i} style={{ position: "absolute", left: x0 - (1 - inn) * 60, top: i * (IC + RG), height: IC, width: bw, opacity: clamp01(l / 3) }}>
            <svg width={IC} height={IC} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, filter: SH, transform: `scale(${0.6 + 0.4 * inn})` }}>
              <circle cx={50} cy={50} r={45} fill="rgba(11,15,10,0.86)" stroke={INK} strokeWidth={9} />
              <circle cx={50} cy={50} r={43} fill="none" stroke={hot ? BRAND.lime : "rgba(244,241,229,0.6)"} strokeWidth={4} />
              {icon(i, l, hot)}
            </svg>
            <div style={{ position: "absolute", left: IC + G, top: (IC - fs) / 2, ...BIG(fs, hot), ...(l < 8 ? { filter: `blur(${Math.max(0, 1 - l / 5) * 10}px)` } : {}) }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};
