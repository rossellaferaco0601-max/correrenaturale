import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K4 (rieduca la tecnica: postura e appoggio).
   `nerves` = DIETRO Daniele (scontorno a grandezza piena) una rete di linee che parte dalla testa e si dirama, con gli impulsi che la
   percorrono; sul petto riga piccola + parola · `foundation` = quattro mattoni che si uniscono in una base con la parola sopra; poi
   un blocco con la seconda scritta ci CADE sopra · `improve2` = riga piccola, poi due righe con l'icona (asta che si raddrizza, punto
   che atterra): entrano spente insieme e si accendono una alla volta. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ───────── nerves: DIETRO la persona. Dal centro della testa (`cx`,`cy`) partono i rami (spezzate) che crescono verso i bordi, con un
   nodo in punta; lungo ogni ramo corre un impulso chiaro, a ripetizione. Davanti, sul petto (`y`): riga piccola (cue 0) e parola lime
   (cue 1, i rami lampeggiano). `hardOut` = esce sullo stacco ───────── */
const BR: number[][][] = [
  [[0, 0], [190, -50], [330, -170], [520, -190]],
  [[190, -50], [270, -270], [400, -350]],
  [[0, 0], [210, 60], [350, 40], [450, 160], [560, 170]],
  [[0, 0], [90, -250], [210, -380], [330, -390]],
  [[330, -170], [430, -60], [560, -50]],
  [[350, 40], [430, -10]],
];
export const Nerves: React.FC<P<"nerves">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 1), l1 = local - cueF(el, 1, fps, 1.6), fs = fit(el.big, 900, 118);
  const cx = W * el.cx, cy = H * el.cy, flash = l1 >= 0 && l1 < 10 ? 1 - l1 / 10 : 0;
  const all = [1, -1].flatMap((sd) => BR.map((b, i) => ({ d: b.map(([x, y], j) => `${j ? "L" : "M"}${cx + sd * x * (sd < 0 ? 0.94 : 1)} ${cy + y + (sd < 0 ? 14 : 0)}`).join(" "), end: [cx + sd * b[b.length - 1][0] * (sd < 0 ? 0.94 : 1), cy + b[b.length - 1][1] + (sd < 0 ? 14 : 0)], dl: i * 4 + (sd < 0 ? 2 : 0), i })));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.8) 0%, rgba(6,10,6,0.58) 55%, rgba(6,10,6,0.32) 100%)", opacity: k }} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: k, filter: "drop-shadow(0 0 14px rgba(149,255,0,0.65))" }}>
        {all.map((b, j) => {
          const g = interpolate(local - b.dl, [0, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), ph = ((local + j * 7) % 26) / 26; if (g <= 0) return null;
          return (
            <g key={j}>
              <path d={b.d} fill="none" stroke={`rgba(149,255,0,${0.6 + 0.4 * flash})`} strokeWidth={9 + flash * 6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${g} 1`} />
              {g >= 1 ? <path d={b.d} fill="none" stroke={CREAM} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="0.07 1" strokeDashoffset={-ph * 1.07 + 0.07} /> : null}
              {g >= 1 ? <circle cx={b.end[0]} cy={b.end[1]} r={15 + 5 * Math.sin((local + j * 4) * 0.3) + flash * 10} fill={b.i % 2 ? CREAM : BRAND.lime} stroke={INK} strokeWidth={6} /> : null}
            </g>
          );
        })}
      </svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: k }}>
        <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
        <div style={{ marginTop: 8, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.5) }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── foundation: a cue 0 quattro mattoni arrivano dai due lati e si uniscono in una BASE con la parola `base` (lime); a cue 1
   il blocco scuro con `top` cade sopra, la base cede di qualche pixel e torna su; la parola della base diventa chiara, quella sopra
   lime ───────── */
export const Foundation: React.FC<P<"foundation">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.5), BW = 840, BH = 118, TH = 104, fb = fit(el.base, BW - 90, 86), ft = fit(el.top, 700, 68), TW = Math.min(BW - 60, em(el.top) * ft + 76);
  const drop = l1 < 0 ? 0 : pop(l1, fps), sink = l1 >= 2 && l1 < 12 ? Math.sin(((l1 - 2) / 10) * Math.PI) * 9 : 0, topOn = l1 >= 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: TH + BH + 8, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {topOn ? (
        <div style={{ position: "absolute", left: (W - TW) / 2, top: -(1 - drop) * 220 + sink, width: TW, height: TH, borderRadius: 22, boxSizing: "border-box", background: "rgba(11,15,10,0.92)", border: `6px solid ${INK}`, boxShadow: "0 0 0 3px rgba(149,255,0,0.95), 0 0 30px rgba(149,255,0,0.45), 0 10px 16px rgba(0,0,0,0.6)", opacity: clamp01(l1 / 2), transform: `rotate(${(1 - drop) * -5}deg)` }}>
          <div style={{ position: "absolute", left: 0, width: TW - 12, top: (TH - 12 - ft) / 2 - 2, textAlign: "center", fontWeight: 900, fontSize: ft, lineHeight: 1, whiteSpace: "nowrap", color: BRAND.lime }}>{el.top}</div>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: (W - BW) / 2, top: TH + 8 + sink, width: BW, height: BH }}>
        {[0, 1, 2, 3].map((i) => {
          const l = l0 - i * 2, e = pop(l, fps), from = i < 2 ? -1 : 1; if (l < 0) return null;
          return <div key={i} style={{ position: "absolute", left: (i * BW) / 4 + (1 - e) * from * 260, top: 0, width: BW / 4 + 1, height: BH, boxSizing: "border-box", background: topOn ? "#DAD9CB" : BRAND.lime, borderTop: `7px solid ${INK}`, borderBottom: `7px solid ${INK}`, borderLeft: i === 0 ? `7px solid ${INK}` : `3px solid rgba(11,15,10,0.35)`, borderRight: i === 3 ? `7px solid ${INK}` : undefined, borderRadius: i === 0 ? "20px 0 0 20px" : i === 3 ? "0 20px 20px 0" : 0, opacity: clamp01(l / 2), boxShadow: "0 12px 18px rgba(0,0,0,0.55)" }} />;
        })}
        <div style={{ position: "absolute", left: 0, width: BW, top: (BH - fb) / 2 - 3, textAlign: "center", fontWeight: 900, fontSize: fb, lineHeight: 1, whiteSpace: "nowrap", color: INK, opacity: clamp01((l0 - 7) / 3), transform: `scale(${1 + (1 - pop(l0 - 7, fps)) * 0.25})` }}>{el.base}</div>
      </div>
      {/* polvere dell'urto: tre trattini per lato che si allargano */}
      {topOn && l1 < 14 ? [-1, 1].flatMap((sd) => [0, 1, 2].map((j) => { const g = clamp01((l1 - 2) / 7); return <div key={`${sd}${j}`} style={{ position: "absolute", left: W / 2 + sd * (TW / 2 + 14 + g * (40 + j * 18)) - 11, top: TH - 10 - j * 22 * g, width: 22, height: 9, borderRadius: 9, background: CREAM, border: `3px solid ${INK}`, opacity: l1 < 2 ? 0 : 1 - g, transform: `rotate(${sd * (-18 - j * 14)}deg)` }} />; })) : null}
    </div>
  );
};

/* ───────── improve2: riga piccola (cue 0); a cue 1 entrano INSIEME due righe spente (pastiglia con l'icona + nome chiaro). La prima
   si accende a `aAt` secondi (l'asta storta si raddrizza), la seconda a `bAt` (il punto atterra sulla linea): lime solo su quella
   detta ───────── */
export const Improve2: React.FC<P<"improve2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), la = local - Math.round(el.aAt * fps), lb = local - Math.round(el.bAt * fps), RH = 104, IC = RH - 14, gap = 12, fs = Math.min(fit(el.a, 900 - IC - 70, 70), fit(el.b, 900 - IC - 70, 70));
  const wmax = Math.max(em(el.a), em(el.b)) * fs + IC + 56, x0 = (W - wmax) / 2;
  const row = (t: string, i: number) => {
    const l = l1 - i * 3, lo = i ? lb : la, on = i ? lb >= 0 : la >= 0 && lb < 0, was = !i && lb >= 0, e = pop(l, fps), s = lo >= 0 ? pop(lo, fps) : 0, col = on ? BRAND.lime : CREAM, w = em(t) * fs + IC + 56; if (l < 0) return null;
    return (
      <div key={i} style={{ position: "absolute", left: x0, top: i * (RH + gap), width: w, height: RH, borderRadius: RH, boxSizing: "border-box", background: "rgba(11,15,10,0.9)", border: `6px solid ${INK}`, boxShadow: `0 0 0 3px ${on ? "rgba(149,255,0,0.95)" : "rgba(244,241,229,0.55)"}, 0 10px 16px rgba(0,0,0,0.6)${on ? ", 0 0 30px rgba(149,255,0,0.45)" : ""}`, opacity: clamp01(l / 3), transform: `translateX(${(1 - e) * -60}px) scale(${on ? 1 + (1 - s) * 0.08 : 1})` }}>
        <svg width={IC} height={IC} viewBox="-50 -50 100 100" style={{ position: "absolute", left: 1, top: 1, overflow: "visible" }}>
          <circle r={44} fill={on ? BRAND.lime : was ? "#DAD9CB" : "rgba(244,241,229,0.22)"} />
          {i === 0 ? (
            <g transform={`rotate(${28 * (1 - s)}) translate(0 ${-4 * s})`}><path d="M0 26 L0 -22" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M-13 -12 L0 -27 L13 -12" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>
          ) : (
            <g><path d="M-28 22 L28 22" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><circle cx={0} cy={-26 + 33 * s} r={12} fill={INK} />{lo >= 3 ? [-1, 1].map((sd) => <path key={sd} d={`M${sd * 20} 6 L${sd * 31} -5`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={clamp01(1 - (lo - 3) / 12) + 0.35} />) : null}</g>
          )}
        </svg>
        <div style={{ position: "absolute", left: IC + 18, top: (RH - 12 - fs) / 2 - 2, fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: col, textShadow: on ? "0 0 22px rgba(149,255,0,0.5)" : undefined }}>{t}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: 2 * RH + gap, marginTop: 12 }}>{row(el.a, 0)}{row(el.b, 1)}</div>
    </div>
  );
};
