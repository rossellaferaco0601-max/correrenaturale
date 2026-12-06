import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J5 (i contro di correre al mattino: rigidità e disidratazione, energia bassa).
   `contro` = apertura: segno meno che ruota + «I CONTRO» · `minus2` = righe con il segno meno · `hinge` = snodo che si apre a scatti ·
   `drop` = goccia che si svuota · `warm` = barra del calore che sale (con lo scontorno: frecce di calore DIETRO Daniele) ·
   `lowbars` = barre che scendono · `tank` = serbatoio che cala · `plate` = piatto vuoto con le posate · `downline` = linea che scende sotto due righe. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const Minus: React.FC<{ d: number; style?: React.CSSProperties }> = ({ d, style }) => (
  <svg width={d} height={d} viewBox="0 0 100 100" style={style}><circle cx={50} cy={50} r={44} fill={CORAL} stroke={INK} strokeWidth={8} /><path d="M28 50 H72" stroke={INK} strokeWidth={14} strokeLinecap="round" /></svg>
);

/* ───────── contro: segno meno che entra ruotando + due parole (la seconda lime) + riga piccola. cues: [parole grandi, riga piccola] ───────── */
export const Contro: React.FC<P<"contro">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.1), l1 = local - cueF(el, 1, fps, 0.7), D = 132, fs = fit(`${el.pre} ${el.big}`, 900 - D - 26, 156), inn = pop(l0, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 26 }}>
        <Minus d={D} style={{ filter: SH, opacity: clamp01(l0 / 3), transform: `scale(${inn}) rotate(${(1 - inn) * -180}deg)` }} />
        <div style={{ ...BIG(fs, false), ...slam(l0 - 2, fps, 0.5) }}>{el.pre} <span style={{ color: BRAND.lime, textShadow: GLOW }}>{el.big}</span></div>
      </div>
      <div style={{ marginTop: 8, ...SMALL(serif), ...rise(l1) }}>{el.small}</div>
    </div>
  );
};

/* ───────── minus2: righe con il segno meno; ogni riga entra da sinistra sulla sua parola ───────── */
export const Minus2: React.FC<P<"minus2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const D = 92, fs = Math.min(...el.items.map((t) => fit(t, 760, 92))), tw = Math.max(...el.items.map((t) => em(t) * fs)), x0 = (W - (D + 22 + tw)) / 2, rh = Math.max(D, fs) + 14;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: rh * el.items.length, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.items.map((t, i) => { const l = local - cueF(el, i, fps, 0.3 + i * 1.2), s = soft(l, fps); return (
        <div key={i} style={{ position: "absolute", left: x0, top: i * rh, height: rh, display: "flex", alignItems: "center", gap: 22, opacity: clamp01(l / 3), transform: `translateX(${(1 - s) * -260}px)` }}>
          <Minus d={D} style={{ filter: SH, transform: `scale(${pop(l - 3, fps)}) rotate(${(1 - pop(l - 3, fps)) * -90}deg)` }} />
          <div style={{ ...BIG(fs, i === el.items.length - 1 && l >= 0) }}>{t}</div>
        </div>
      ); })}
    </div>
  );
};

/* ───────── hinge: snodo che prova ad aprirsi e si blocca a scatti; la scritta cambia (cue 1) ───────── */
export const Hinge: React.FC<P<"hinge">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.5), c1 = cueF(el, 1, fps, 2.2), second = local >= c1, txt = second ? el.b : el.a, l = local - (second ? c1 : c0), fs = fit(txt, 900, 104);
  // l'angolo sale a gradini e a ogni gradino rimbalza indietro: non si apre mai del tutto
  const stepF = 11, n = Math.floor(local / stepF), fr = (local % stepF) / stepF, jerk = fr < 0.35 ? Math.sin((fr / 0.35) * Math.PI) * 16 : 0, ang = 30 + (n % 3) * 9 + jerk + Math.sin(local * 1.9) * (fr < 0.35 ? 2.5 : 0);
  const cx = W / 2, cy = 138, L = 190, a1 = (176 * Math.PI) / 180, a2 = (-ang * Math.PI) / 180, p1 = [cx + Math.cos(a1) * L, cy - Math.sin(a1) * L], p2 = [cx + Math.cos(a2) * L, cy + Math.sin(a2) * L];
  const bar = (p: number[], col: string) => (<><path d={`M${cx} ${cy} L${p[0]} ${p[1]}`} stroke={INK} strokeWidth={58} strokeLinecap="round" /><path d={`M${cx} ${cy} L${p[0]} ${p[1]}`} stroke={col} strokeWidth={40} strokeLinecap="round" /></>);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <svg width={W} height={190} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 3), transform: `scale(${0.7 + 0.3 * soft(local, fps)})`, transformOrigin: `${cx}px ${cy}px` }}>
        {bar(p1, CREAM)}
        {bar(p2, CREAM)}
        <circle cx={cx} cy={cy} r={34} fill={BRAND.lime} stroke={INK} strokeWidth={9} />
        <circle cx={cx} cy={cy} r={9} fill={INK} />
        {/* scintille di attrito a ogni scatto */}
        {[0, 1, 2].map((i) => { const a = ((-ang / 2 + 60 + i * 34) * Math.PI) / 180, r1 = 52, r2 = 52 + 34 * (fr < 0.35 ? 1 : 0.4), o = fr < 0.45 ? 1 : 0.25; return (
          <g key={i} opacity={o}><path d={`M${cx + Math.cos(a) * r1} ${cy - Math.sin(a) * r1} L${cx + Math.cos(a) * r2} ${cy - Math.sin(a) * r2}`} stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d={`M${cx + Math.cos(a) * r1} ${cy - Math.sin(a) * r1} L${cx + Math.cos(a) * r2} ${cy - Math.sin(a) * r2}`} stroke={CORAL} strokeWidth={8} strokeLinecap="round" /></g>
        ); })}
      </svg>
      <div key={second ? 1 : 0} style={{ marginTop: 196, ...BIG(fs, second), ...slam(l, fps, 0.35) }}>{txt}</div>
    </div>
  );
};

/* ───────── drop: goccia che si svuota accanto a riga piccola + riga grande (cue 0 = la riga grande, e la goccia cala) ───────── */
export const Drop: React.FC<P<"drop">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1), l0 = local - c0, DW = 150, DH = 196, fs = fit(el.big, 900 - DW - 30, 104), tw = Math.max(em(el.big) * fs, 300), x0 = (W - (DW + 30 + tw)) / 2;
  const lvl = interpolate(local, [4, c0 + 24], [0.86, 0.2], { ...CL, easing: Easing.inOut(Easing.quad) }), yL = 8 + (1 - lvl) * 112, wob = Math.sin(local / 5) * 3;
  const path = "M50 6 C50 6 14 50 14 78 A36 36 0 0 0 86 78 C86 50 50 6 50 6 Z";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: DH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={DW} height={DH} viewBox="0 0 100 124" style={{ position: "absolute", left: x0, top: 0, filter: SH, opacity: clamp01(local / 3), transform: `scale(${0.6 + 0.4 * pop(local, fps)})` }}>
        <defs><clipPath id={`dr${start}`}><path d={path} /></clipPath></defs>
        <path d={path} fill="rgba(11,15,10,0.8)" />
        <g clipPath={`url(#dr${start})`}><path d={`M0 ${yL + wob} Q25 ${yL - 6 - wob} 50 ${yL} T100 ${yL - wob} V124 H0 Z`} fill={BRAND.lime} /></g>
        <path d={path} fill="none" stroke={CREAM} strokeWidth={7} strokeLinejoin="round" />
      </svg>
      {/* goccioline che cadono */}
      {[0, 1].map((i) => { const p = ((local + i * 13) % 26) / 26; return <div key={i} style={{ position: "absolute", left: x0 + DW / 2 - 9 + (i ? 26 : -22), top: DH - 14 + p * 60, width: 18, height: 24, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: BRAND.lime, border: `4px solid ${INK}`, opacity: clamp01(local / 6) * (1 - p) }} />; })}
      <div style={{ position: "absolute", left: x0 + DW + 30, top: (DH - 76 - fs) / 2, ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div>
      <div style={{ position: "absolute", left: x0 + DW + 30, top: (DH - 76 - fs) / 2 + 80, ...BIG(fs, true), ...slam(l0, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
    </div>
  );
};

/* ───────── warm: riga piccola, parola grande (cue 0), barra del calore che si riempie. Con `cut`: frecce di calore che salgono DIETRO Daniele ───────── */
export const Warm: React.FC<P<"warm">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = el.hardOut ? clamp01((local + 1) / 7) : Math.min(clamp01((local + 1) / 7), clamp01((durF - local) / 7)), c0 = cueF(el, 0, fps, 1.2), l0 = local - c0, fs = fit(el.big, 900, 118), bw = 780, bh = 40;
  const fill = interpolate(local, [4, c0, c0 + 16], [0.06, 0.55, 1], { ...CL, easing: Easing.out(Easing.quad) });
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {el.cut ? (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(149,255,0,0.34) 0%, rgba(40,70,10,0.3) 45%, rgba(8,18,6,0.3) 100%)", opacity: k * (0.5 + 0.5 * fill) }} />
          {[110, 300, W - 300, W - 110].map((x, c) => Array.from({ length: 5 }, (_, i) => { const p = (((local + c * 7) / 34 + i / 5) % 1 + 1) % 1, yy = H * 0.86 - p * H * 0.8, sz = c === 0 || c === 3 ? 120 : 84; return (
            <svg key={`${c}-${i}`} width={sz} height={sz * 0.6} viewBox="0 0 100 60" style={{ position: "absolute", left: x - sz / 2, top: yy, opacity: k * fill * Math.sin(p * Math.PI) * (c === 0 || c === 3 ? 0.95 : 0.6), filter: "drop-shadow(0 0 16px rgba(149,255,0,0.7))" }}>
              <path d="M10 50 L50 12 L90 50" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /><path d="M10 50 L50 12 L90 50" fill="none" stroke={BRAND.lime} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ); }))}
          <Sequence from={Math.round((el.cutFrom ?? 0) * fps)} layout="none">
            <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
          </Sequence>
          <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
        </>
      ) : null}
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        <div style={{ ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div>
        <div style={{ marginTop: 10, ...BIG(fs, true), ...slam(l0, fps, 0.4) }}>{el.big}</div>
        <div style={{ margin: "22px auto 0", width: bw, height: bh, borderRadius: bh / 2, background: "rgba(11,15,10,0.8)", border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,0.6)", overflow: "hidden", opacity: clamp01((local - 2) / 4) }}>
          <div style={{ width: `${fill * 100}%`, height: "100%", borderRadius: bh / 2, background: `linear-gradient(90deg, ${CREAM} 0%, ${BRAND.lime} ${Math.max(30, 70 - fill * 40)}%)`, boxShadow: "0 0 20px rgba(149,255,0,0.8)" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── lowbars: barre alte che scendono una dopo l'altra (cue 0) + scritta sotto ───────── */
export const LowBars: React.FC<P<"lowbars">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), l0 = local - c0, fs = fit(el.big, 900, 104), N = 7, bw = 66, gap = 20, AH = 132, x0 = (W - (N * bw + (N - 1) * gap)) / 2;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: AH }}>
        {Array.from({ length: N }, (_, i) => {
          const up = soft(local - i * 2, fps), dn = interpolate(local, [c0 + i * 3, c0 + i * 3 + 9], [0, 1], { ...CL, easing: Easing.in(Easing.quad) }), hi = 0.62 + 0.38 * Math.abs(Math.sin(i * 1.7 + 0.6)), lo = 0.42 + 0.06 * Math.sin(local / 4 + i), h = AH * (hi * (1 - dn) + lo * dn) * up;
          return <div key={i} style={{ position: "absolute", left: x0 + i * (bw + gap), bottom: 0, width: bw, height: Math.max(8, h), borderRadius: 14, background: dn > 0.6 ? CREAM : BRAND.lime, border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: `0 8px 12px rgba(0,0,0,0.55)${dn > 0.6 ? "" : ", 0 0 18px rgba(149,255,0,0.5)"}`, opacity: dn > 0.6 ? 0.85 : 1 }} />;
        })}
      </div>
      <div style={{ marginTop: 20, ...BIG(fs, true), ...slam(l0, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};

/* ───────── tank: parola (cue 0) + coda lime (cue 1) sopra un serbatoio che cala fino alla riserva ───────── */
export const Tank: React.FC<P<"tank">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.4), c1 = cueF(el, 1, fps, 1.4), l0 = local - c0, l1 = local - c1, fs = fit(`${el.big} ${el.tail}`, 900, 104), tw = 700, th = 92;
  const lvl = interpolate(local, [c0, c1, c1 + 20], [0.9, 0.78, 0.2], { ...CL, easing: Easing.inOut(Easing.quad) }), low = lvl < 0.3, blink = low ? 0.6 + 0.4 * Math.sin(local / 2.5) : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...BIG(fs, false) }}>
        <span style={{ display: "inline-block", ...slam(l0, fps, 0.35) }}>{el.big}</span>{" "}
        <span style={{ display: "inline-block", color: BRAND.lime, textShadow: GLOW, ...slam(l1, fps, 0.35) }}>{el.tail}</span>
      </div>
      <div style={{ margin: "20px auto 0", position: "relative", width: tw, height: th, borderRadius: 26, background: "rgba(11,15,10,0.8)", border: `8px solid ${CREAM}`, boxSizing: "border-box", boxShadow: "0 12px 20px rgba(0,0,0,0.6)", overflow: "hidden", opacity: clamp01((local - 1) / 4), transform: `scale(${0.8 + 0.2 * soft(local - 1, fps)})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${lvl * 100}%`, background: low ? CORAL : BRAND.lime, opacity: blink, boxShadow: low ? undefined : "0 0 20px rgba(149,255,0,0.7)" }} />
        {[0.25, 0.5, 0.75].map((f) => <div key={f} style={{ position: "absolute", left: `${f * 100}%`, top: 0, bottom: 0, width: 6, marginLeft: -3, background: INK, opacity: 0.55 }} />)}
      </div>
    </div>
  );
};

/* ───────── plate: piatto vuoto, forchetta e coltello che arrivano dai lati + scritta (cue 0) ───────── */
export const Plate: React.FC<P<"plate">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), l0 = local - c0, IW = 300, IH = 190, fs = fit(el.big, 900 - IW - 26, 116), tw = em(el.big) * fs, x0 = (W - (IW + 26 + tw)) / 2, s = soft(local, fps), sd = soft(local - 4, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={IW} height={IH} viewBox="0 0 300 190" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 3) }}>
        <g transform={`translate(150 95) scale(${0.5 + 0.5 * s})`}>
          <circle r={80} fill={CREAM} stroke={INK} strokeWidth={8} />
          <circle r={52} fill="none" stroke={INK} strokeWidth={5} opacity={0.35} />
          <circle r={30} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="8 12" opacity={0.55} transform={`rotate(${local * 2})`} />
        </g>
        {/* forchetta */}
        <g transform={`translate(${36 - (1 - sd) * 90} 95)`} opacity={clamp01((local - 4) / 3)} stroke={INK} strokeLinecap="round">
          <path d="M0 -70 V70 M-14 -70 V-30 Q-14 -12 0 -12 Q14 -12 14 -30 V-70" fill="none" strokeWidth={20} /><path d="M0 -70 V70 M-14 -70 V-30 Q-14 -12 0 -12 Q14 -12 14 -30 V-70" fill="none" stroke={BRAND.lime} strokeWidth={9} />
        </g>
        {/* coltello */}
        <g transform={`translate(${264 + (1 - sd) * 90} 95)`} opacity={clamp01((local - 4) / 3)} strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 70 V-10 M0 -10 V-70 Q18 -50 14 -10 Z" fill={INK} stroke={INK} strokeWidth={20} /><path d="M0 70 V-10 M0 -10 V-70 Q18 -50 14 -10 Z" fill={BRAND.lime} stroke={BRAND.lime} strokeWidth={9} />
        </g>
      </svg>
      {el.small ? <div style={{ position: "absolute", left: x0 + IW + 26, top: (IH - 76 - fs) / 2, ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div> : null}
      <div style={{ position: "absolute", left: x0 + IW + 26, top: el.small ? (IH - 76 - fs) / 2 + 80 : (IH - fs) / 2, ...BIG(fs, true), ...slam(l0, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
    </div>
  );
};

/* ───────── downline: due righe (cue 0, cue 1) e sotto una linea a gradini che scende con la freccia ───────── */
export const Downline: React.FC<P<"downline">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.4), c1 = cueF(el, 1, fps, 2.4), l0 = local - c0, l1 = local - c1, fa = fit(el.a, 900, 88), fb = fit(el.b, 900, 88), xa = 130, xb = W - 150, LH = 112;
  const pts = [[0, 10], [0.2, 16], [0.34, 44], [0.52, 50], [0.66, 78], [0.84, 84], [1, 108]].map(([f, y]) => [xa + (xb - xa) * f, y]);
  const prog = interpolate(local, [c0 + 2, c0 + 22], [0, 0.5], { ...CL, easing: Easing.out(Easing.quad) }) + interpolate(local, [c1, c1 + 18], [0, 0.5], { ...CL, easing: Easing.out(Easing.quad) });
  const tot = pts.length - 1, upto = prog * tot, seg = Math.min(tot - 1, Math.floor(upto)), ff = upto - seg, tip = [pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * ff, pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * ff];
  const d = pts.slice(0, seg + 1).map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ") + ` L${tip[0]} ${tip[1]}`, ang = (Math.atan2(pts[seg + 1][1] - pts[seg][1], pts[seg + 1][0] - pts[seg][0]) * 180) / Math.PI;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.a}</div>
      <div style={{ marginTop: 8, ...BIG(fb, true), ...slam(l1, fps, 0.3) }}>{el.b}</div>
      <svg width={W} height={LH + 20} style={{ display: "block", marginTop: 14, overflow: "visible", filter: SH, opacity: clamp01((local - c0) / 4) }}>
        <path d={d} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={CORAL} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${ang})`}><path d="M-8 -30 L38 0 L-8 30 Z" fill={CORAL} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>
      </svg>
    </div>
  );
};
