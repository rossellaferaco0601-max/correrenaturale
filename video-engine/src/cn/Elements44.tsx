import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K5 (equilibrio e coordinazione).
   `levelbar` = DIETRO Daniele (scontorno a grandezza piena) l'orizzonte artificiale: una barra con le tacche che oscilla e poi si ferma
   in piano; sul petto due parole, lime su quella detta · `chip` = processore con i piedini e il nucleo che pulsa + parola, poi riga
   piccola · `offloop` = un punto gira su un anello tratteggiato e a un certo momento ESCE per la tangente · `sonar` = riga piccola,
   poi la parola con due sorgenti che mandano archi ai lati · `regrid` = parola + sette tessere sparse che si mettono in fila e si
   accendono a onda · `plusstack` = due righe con il «+» che entra girando · `steady` = due parole che entrano dondolando e si
   fermano in piano, con la livella a bolla sotto. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── levelbar: DIETRO la persona. Una barra lime da bordo a bordo passa per il centro della testa (`cx`,`cy`) con le tacche
   sopra e sotto (orizzonte artificiale): oscilla, e da cue 0 si smorza fino a fermarsi in piano. Ai bordi due triangoli fissi di
   riferimento. Davanti, sul petto (`y`): `a` (cue 0, lime) e sotto `b`, chiara, che diventa lime a `bAt` secondi mentre `a` torna
   chiara. `hardOut` = esce sullo stacco ───────── */
export const LevelBar: React.FC<P<"levelbar">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.9), lb = local - Math.round(el.bAt * fps), fa = fit(el.a, 900, 122), fb = fit(el.b, 900, 96);
  const cx = W * el.cx, cy = H * el.cy, th = 11 * Math.sin(local * 0.21) * (l0 < 0 ? 1 : Math.exp(-l0 / 9)), level = l0 >= 14;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.8) 0%, rgba(6,10,6,0.58) 55%, rgba(6,10,6,0.32) 100%)", opacity: k }} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: k, filter: "drop-shadow(0 0 14px rgba(149,255,0,0.6))" }}>
        <g transform={`rotate(${th} ${cx} ${cy})`}>
          <path d={`M${cx - 900} ${cy} L${cx + 900} ${cy}`} stroke={BRAND.lime} strokeWidth={level ? 18 : 13} strokeLinecap="round" />
          {[-3, -2, -1, 1, 2, 3].flatMap((j) => [-1, 1].map((sd) => { const len = j % 2 ? 150 : 250, x = cx + sd * 420; return <path key={`${j}${sd}`} d={`M${x - len / 2} ${cy + j * 104} L${x + len / 2} ${cy + j * 104}`} stroke="rgba(244,241,229,0.7)" strokeWidth={8} strokeLinecap="round" />; }))}
          {[-1, 1].map((sd) => <circle key={sd} cx={cx + sd * (455 + th * 5 * sd)} cy={cy} r={26} fill={CREAM} stroke={INK} strokeWidth={7} />)}
        </g>
        {[-1, 1].map((sd) => <path key={sd} d={`M${sd < 0 ? 0 : W} ${cy - 44} L${sd < 0 ? 62 : W - 62} ${cy} L${sd < 0 ? 0 : W} ${cy + 44} Z`} fill={level ? BRAND.lime : CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
      </svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: k }}>
        <div style={{ textAlign: "center", ...BIG(fa, lb < 0), ...slam(l0, fps, 0.5) }}>{el.a}</div>
        <div style={{ marginTop: 10, textAlign: "center", ...BIG(fb, lb >= 0), color: lb >= 0 ? BRAND.lime : "#DAD9CB", opacity: clamp01((l0 - 3) / 4), transform: `translateY(${(1 - clamp01((l0 - 3) / 5)) * 16}px) scale(${lb >= 0 ? 1 + (1 - pop(lb, fps)) * 0.14 : 1})` }}>{el.b}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── chip: a cue 0 un processore (quadrato scuro con i piedini, nucleo lime che pulsa) e accanto la parola lime; a cue 1 la
   riga piccola sotto. Lungo i piedini corrono a turno dei puntini chiari ───────── */
export const Chip: React.FC<P<"chip">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), IW = 170, fs = fit(el.big, 900 - IW - 34, 116), tw = em(el.big) * fs, x0 = (W - tw - IW - 34) / 2, e = pop(l0, fps), pulse = 0.82 + 0.18 * Math.sin(local * 0.5);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ position: "relative", height: IW }}>
        {l0 >= 0 ? (
          <svg width={IW} height={IW} viewBox="-85 -85 170 170" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, transform: `scale(${e}) rotate(${(1 - e) * -40}deg)` }}>
            {[-1, 0, 1].flatMap((j) => [0, 1, 2, 3].map((s) => { const a = s * 90, on = Math.floor(local / 3) % 12 === s * 3 + j + 1; return <path key={`${j}${s}`} d={`M${j * 34} -56 L${j * 34} -80`} transform={`rotate(${a})`} stroke={on ? BRAND.lime : CREAM} strokeWidth={13} strokeLinecap="round" />; }))}
            <rect x={-58} y={-58} width={116} height={116} rx={22} fill="rgb(11,15,10)" stroke={BRAND.lime} strokeWidth={8} />
            <rect x={-26} y={-26} width={52} height={52} rx={11} fill={BRAND.lime} transform={`scale(${pulse})`} style={{ filter: "drop-shadow(0 0 10px rgba(149,255,0,0.9))" }} />
          </svg>
        ) : null}
        <div style={{ position: "absolute", left: x0 + IW + 34, top: (IW - fs) / 2, ...BIG(fs, true), ...slam(l0 - 2, fps, 0.5), transformOrigin: "left center" }}>{el.big}</div>
      </div>
      {el.small ? <div style={{ marginTop: 4, textAlign: "center", ...SMALL(serif), ...rise(l1) }}>{el.small}</div> : null}
    </div>
  );
};

/* ───────── offloop: a cue 0 un anello tratteggiato chiaro con un punto lime che lo percorre (la routine) e accanto la scritta chiara;
   a `outAt` secondi il punto ESCE per la tangente verso destra lasciando la scia, e la scritta diventa lime ───────── */
export const OffLoop: React.FC<P<"offloop">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), lo = local - Math.round(el.outAt * fps), IW = 170, R = 58, fs = fit(el.big, 900 - IW - 30, 112), tw = em(el.big) * fs, x0 = (W - tw - IW - 30) / 2, e = pop(l0, fps), out = lo >= 0;
  // il punto gira in modo da trovarsi in alto (‑90°) esattamente a `outAt`: da lì parte in orizzontale verso destra
  const ang = -90 + Math.min(lo, 0) * 11, rad = (ang * Math.PI) / 180, fly = out ? interpolate(lo, [0, 9], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }) : 0, dx = out ? fly * (tw + 150) : Math.cos(rad) * R, dy = out ? -R - fly * 34 : Math.sin(rad) * R;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IW, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {l0 >= 0 ? (
        <svg width={IW} height={IW} viewBox="-85 -85 170 170" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(l0 / 3), transform: `scale(${0.5 + 0.5 * e})` }}>
          <circle r={R} fill="none" stroke={INK} strokeWidth={24} />
          <circle r={R} fill="none" stroke={out ? "rgba(244,241,229,0.55)" : CREAM} strokeWidth={12} strokeDasharray="20 14" transform={`rotate(${local * 1.5})`} />
          {out ? <path d={`M0 ${-R} L${dx} ${dy}`} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeDasharray="4 22" opacity={0.9} /> : null}
          <circle cx={dx} cy={dy} r={21} fill={BRAND.lime} stroke={INK} strokeWidth={8} style={{ filter: "drop-shadow(0 0 12px rgba(149,255,0,0.9))" }} />
        </svg>
      ) : null}
      <div style={{ position: "absolute", left: x0 + IW + 30, top: (IW - fs) / 2, ...BIG(fs, out), ...slam(l0 - 2, fps, 0.4), transform: `scale(${(1 + (1 - pop(l0 - 2, fps)) * 0.4) * (out ? 1 + (1 - pop(lo, fps)) * 0.12 : 1)})`, transformOrigin: "left center" }}>{el.big}</div>
    </div>
  );
};

/* ───────── sonar: riga piccola (cue 0); a cue 1 la parola lime, e ai suoi due lati una sorgente (punto) che manda archi verso
   l'esterno, a ripetizione: il corpo che «sente» ───────── */
export const Sonar: React.FC<P<"sonar">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900 - 230, 116), tw = em(el.big) * fs;
  const src = (sd: number) => (
    <svg width={110} height={fs} viewBox={`-55 ${-fs / 2} 110 ${fs}`} style={{ position: "absolute", left: W / 2 + sd * (tw / 2 + 62) - 55, top: 0, overflow: "visible", filter: SH, transform: `scaleX(${sd})`, opacity: clamp01((l1 - 3) / 3) }}>
      <circle cx={-30} cy={0} r={13} fill={BRAND.lime} stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((j) => { const p = (((l1 + j * 6) % 18) + 18) % 18 / 18, r = 26 + p * 52; return <g key={j} opacity={1 - p}><path d={`M${-30 + r * Math.cos(-0.75)} ${r * Math.sin(-0.75)} A${r} ${r} 0 0 1 ${-30 + r * Math.cos(0.75)} ${r * Math.sin(0.75)}`} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d={`M${-30 + r * Math.cos(-0.75)} ${r * Math.sin(-0.75)} A${r} ${r} 0 0 1 ${-30 + r * Math.cos(0.75)} ${r * Math.sin(0.75)}`} fill="none" stroke={j % 2 ? CREAM : BRAND.lime} strokeWidth={8} strokeLinecap="round" /></g>; })}
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 6, marginTop: 8 }}>
        {l1 >= 3 ? <>{src(-1)}{src(1)}</> : null}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.45) }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── regrid: a cue 0 la parola e, sotto, sette tessere chiare SPARSE (storte, fuori posto) che in mezzo secondo si mettono in
   fila; a cue 1 un'onda lime le accende una dopo l'altra; a cue 2 la riga piccola ───────── */
const SC: number[][] = [[-40, 34, -24], [26, -30, 18], [-14, 46, 32], [38, 20, -30], [-30, -26, 14], [20, 40, -18], [44, -18, 26]];
export const Regrid: React.FC<P<"regrid">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.6), l2 = local - cueF(el, 2, fps, 2.4), fs = fit(el.big, 900, 108), T = 62, gap = 16, RW = 7 * T + 6 * gap;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...BIG(fs, true), ...slam(l0, fps, 0.45) }}>{el.big}</div>
      <div style={{ position: "relative", height: T + 12, marginTop: 14 }}>
        {SC.map(([dx, dy, rot], i) => {
          const t = interpolate(l0 - 8 - i * 1.5, [0, 9], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), lw = l1 - i * 2, on = lw >= 0, kick = on ? 1 + (1 - pop(lw, fps)) * 0.3 : 1;
          return <div key={i} style={{ position: "absolute", left: (W - RW) / 2 + i * (T + gap) + dx * (1 - t), top: dy * (1 - t), width: T, height: T, borderRadius: 14, boxSizing: "border-box", background: on ? BRAND.lime : CREAM, border: `6px solid ${INK}`, boxShadow: on ? "0 0 22px rgba(149,255,0,0.7), 0 7px 10px rgba(0,0,0,0.6)" : "0 7px 10px rgba(0,0,0,0.6)", opacity: clamp01((l0 - i) / 3), transform: `rotate(${rot * (1 - t)}deg) scale(${kick})` }} />;
        })}
      </div>
      {el.small ? <div style={{ marginTop: 8, textAlign: "center", ...SMALL(serif), ...rise(l2) }}>{el.small}</div> : null}
    </div>
  );
};

/* ───────── plusstack: riga piccola (cue 0); a cue 1 la prima riga: un «+» lime che entra girando e la parola; a cue 2 la seconda
   riga allo stesso modo, e la prima torna chiara: lime solo su quella detta ───────── */
export const PlusStack: React.FC<P<"plusstack">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), l2 = local - cueF(el, 2, fps, 2), PW = 84, fa = fit(el.a, 900 - PW - 16, 100), fb = fit(el.b, 900 - PW - 16, 100);
  const row = (t: string, fs: number, l: number, on: boolean) => {
    const tw = em(t) * fs, e = pop(l, fps), x0 = (W - tw - PW - 16) / 2; if (l < 0) return <div style={{ height: fs + 10 }} />;
    return (
      <div style={{ position: "relative", height: fs + 10 }}>
        <svg width={PW} height={PW} viewBox="-42 -42 84 84" style={{ position: "absolute", left: x0, top: (fs - PW) / 2, overflow: "visible", filter: SH, transform: `rotate(${(1 - e) * -180}deg) scale(${e})` }}>
          <path d="M-28 0 L28 0 M0 -28 L0 28" stroke={INK} strokeWidth={32} strokeLinecap="round" /><path d="M-28 0 L28 0 M0 -28 L0 28" stroke={on ? BRAND.lime : CREAM} strokeWidth={18} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: x0 + PW + 16, top: 0, ...BIG(fs, on), ...slam(l - 2, fps, 0.4), transformOrigin: "left center" }}>{t}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {el.small ? <div style={{ textAlign: "center", marginBottom: 10, ...SMALL(serif), ...rise(l0) }}>{el.small}</div> : null}
      {row(el.a, fa, l1, l2 < 0)}{row(el.b, fb, l2, true)}
    </div>
  );
};

/* ───────── steady: a cue 0 le due parole entrano DONDOLANDO attorno al centro (chiare) con sotto la livella a bolla; a cue 1 il
   dondolio si smorza, tutto si ferma in piano, la bolla va al centro e la prima parola diventa lime ───────── */
export const Steady2: React.FC<P<"steady2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.9), fa = fit(el.a, 900, 116), fb = fit(el.b, 900, 96), th = 6.5 * Math.sin(l0 * 0.42) * (l1 < 0 ? 1 : Math.exp(-l1 / 6)), ok = l1 >= 10, LW = 380, LH = 60;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ transform: `rotate(${th}deg)`, transformOrigin: "50% 100%", opacity: clamp01(l0 / 3) }}>
        <div style={{ textAlign: "center", ...BIG(fa, l1 >= 0), transform: `scale(${1 + (1 - pop(l0, fps)) * 0.3})` }}>{el.a}</div>
        <div style={{ marginTop: 6, textAlign: "center", ...BIG(fb, false), color: "#E9E8DC" }}>{el.b}</div>
      </div>
      <div style={{ position: "relative", height: LH, marginTop: 16, opacity: clamp01((l0 - 3) / 3) }}>
        <div style={{ position: "absolute", left: (W - LW) / 2, top: 0, width: LW, height: LH, borderRadius: LH, boxSizing: "border-box", background: "rgba(11,15,10,0.9)", border: `6px solid ${INK}`, boxShadow: `0 0 0 3px ${ok ? "rgba(149,255,0,0.95)" : "rgba(244,241,229,0.6)"}, 0 9px 14px rgba(0,0,0,0.55)` }}>
          {[-1, 1].map((sd) => <div key={sd} style={{ position: "absolute", left: (LW - 12) / 2 + sd * 44 - 2, top: 6, width: 4, height: LH - 24, background: "rgba(244,241,229,0.75)" }} />)}
          <div style={{ position: "absolute", left: (LW - 12) / 2 - 31 - th * 16, top: 5, width: 62, height: LH - 22, borderRadius: LH, background: ok ? BRAND.lime : CREAM, boxShadow: ok ? "0 0 16px rgba(149,255,0,0.8)" : undefined }} />
        </div>
      </div>
    </div>
  );
};
