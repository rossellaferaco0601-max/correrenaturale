import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K7 (il Qi, l'energia vitale).
   `aura` = DIETRO Daniele (scontorno a grandezza piena) anelli lime che si allargano dal busto e particelle che salgono: l'energia;
   sul petto riga piccola e parola · `taiji` = simbolo a due metà che gira + parola gigante, poi sotto due parole che arrivano dai
   lati e si accendono una alla volta · `noexpert` = parola chiara barrata da un tratto corallo, poi sotto la parola lime con la
   spunta · `hourglass` = clessidra che si svuota e si capovolge, riga piccola e parola · `lifeline` = parola + linea della vita che
   cresce con le tacche; poi seconda riga e un battito che percorre la linea. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── aura: DIETRO la persona. Dal busto (`cx`,`cy`) partono anelli lime che si allargano e sfumano, e dal basso salgono
   particelle chiare e lime; fino a cue 1 è tutto tenue, a cue 1 (la parola) l'energia si accende. Davanti, sul petto (`y`): riga
   piccola (cue 0) e parola lime (cue 1). `hardOut` = esce sullo stacco ───────── */
export const Aura: React.FC<P<"aura">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 2), fs = fit(el.big, 900, 128);
  const cx = W * el.cx, cy = H * el.cy, pw = interpolate(l1, [-4, 8], [0.42, 1], CL), burst = l1 >= 0 ? interpolate(l1, [0, 14], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }) : -1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.82) 0%, rgba(6,10,6,0.62) 55%, rgba(6,10,6,0.36) 100%)", opacity: k }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 62% 46% at ${el.cx * 100}% ${el.cy * 100}%, rgba(149,255,0,${0.34 * pw}) 0%, rgba(149,255,0,0) 70%)`, opacity: k }} />
      {el.smoke ? (
        // fumo VERO (ripresa su fondo nero, Mixkit licenza gratuita) che sale ai due lati di Daniele, fuso in «screen» e virato sul lime
        <AbsoluteFill style={{ opacity: k * (0.55 + 0.45 * pw), overflow: "hidden" }}>
          {[1, -1].map((sx) => (
            <Sequence key={sx} from={start + (sx > 0 ? 0 : -40)} layout="none">
              <OffthreadVideo muted src={staticFile(el.smoke as string)} style={{ position: "absolute", left: sx > 0 ? -W * 0.5 : -W * 0.1, top: sx > 0 ? H * 0.02 : H * 0.1, width: W * 1.6, height: W * 0.9, transform: `scaleX(${sx})`, mixBlendMode: "screen", filter: "contrast(1.08) brightness(2.1) sepia(1) hue-rotate(42deg) saturate(1.9)", WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 50%, transparent 98%)", maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 50%, transparent 98%)" }} />
            </Sequence>
          ))}
        </AbsoluteFill>
      ) : (
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: k, filter: "drop-shadow(0 0 12px rgba(149,255,0,0.65))" }}>
            {[0, 1, 2, 3, 4].map((j) => { const p = (((local / 46 + j / 5) % 1) + 1) % 1; return <ellipse key={j} cx={cx} cy={cy} rx={170 + p * 560} ry={230 + p * 760} fill="none" stroke={BRAND.lime} strokeWidth={13 - p * 8} opacity={(1 - p) * clamp01(p * 6) * pw} />; })}
            {burst >= 0 && burst < 1 ? <ellipse cx={cx} cy={cy} rx={150 + burst * 760} ry={200 + burst * 1040} fill="none" stroke={CREAM} strokeWidth={20 * (1 - burst)} opacity={1 - burst} /> : null}
            {Array.from({ length: 30 }, (_, i) => {
              const sp = 0.45 + rnd(i, 1) * 0.6, p = (((local * sp) / 70 + rnd(i, 2)) % 1 + 1) % 1, x = W * (0.04 + rnd(i, 3) * 0.92) + Math.sin(local * 0.07 + i) * 22, y = H * (0.95 - p * 0.95), r = 5 + rnd(i, 4) * 8;
              return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? BRAND.lime : CREAM} opacity={Math.sin(p * Math.PI) * (0.35 + 0.65 * pw)} />;
            })}
          </svg>
      )}
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: k }}>
        <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
        <div style={{ marginTop: 10, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.55) }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── taiji: a cue 0 un simbolo a due metà (lime e chiara) entra girando e continua a girare piano, con accanto la parola
   gigante lime; a cue 1 sotto arrivano dai due lati `a` e `b` (chiare) con una «e» piccola in mezzo; a cue 2 si accende `a`, a
   cue 3 si accende `b` e `a` torna chiara ───────── */
export const Taiji: React.FC<P<"taiji">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0), l1 = local - cueF(el, 1, fps, 1.4), l2 = local - cueF(el, 2, fps, 2.4), l3 = local - cueF(el, 3, fps, 3.1);
  const IW = 168, R = 74, fs = fit(el.big, 900 - IW - 30, 168), tw = em(el.big) * fs, x0 = (W - tw - IW - 30) / 2, e = pop(l0, fps), ang = local * 3.2 + (1 - e) * -300;
  const fw = fit(`${el.a} e ${el.b}`, 880, 104), slide = interpolate(l1, [0, 9], [1, 0], { ...CL, easing: Easing.out(Easing.cubic) });
  const word = (t: string, on: boolean, l: number, sd: number) => <span style={{ display: "inline-block", ...BIG(fw, on), color: on ? BRAND.lime : "#E9E8DC", transform: `translateX(${sd * slide * 260}px) scale(${on ? 1 + (1 - pop(l, fps)) * 0.16 : 1})` }}>{t}</span>;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: IW }}>
        <svg width={IW} height={IW} viewBox={`${-IW / 2} ${-IW / 2} ${IW} ${IW}`} style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, transform: `scale(${e}) rotate(${ang}deg)` }}>
          <circle cx={0} cy={0} r={R} fill={CREAM} stroke={INK} strokeWidth={9} />
          <path d={`M0 ${-R} A${R} ${R} 0 0 1 0 ${R} A${R / 2} ${R / 2} 0 0 1 0 0 A${R / 2} ${R / 2} 0 0 0 0 ${-R} Z`} fill={BRAND.lime} />
          <circle cx={0} cy={-R / 2} r={R / 6} fill={CREAM} /><circle cx={0} cy={R / 2} r={R / 6} fill={BRAND.lime} />
          <circle cx={0} cy={0} r={R} fill="none" stroke={INK} strokeWidth={9} />
        </svg>
        <div style={{ position: "absolute", left: x0 + IW + 30, top: (IW - fs) / 2, ...BIG(fs, true), ...slam(l0 - 2, fps, 0.6), transformOrigin: "left center" }}>{el.big}</div>
      </div>
      <div style={{ marginTop: 10, textAlign: "center", opacity: clamp01(l1 / 4) }}>
        {word(el.a, l2 >= 0 && l3 < 0, l2, -1)}
        <span style={{ display: "inline-block", margin: "0 16px", ...SMALL(serif), fontSize: fw * 0.62, textTransform: "none", opacity: clamp01((l1 - 6) / 4) }}>e</span>
        {word(el.b, l3 >= 0, l3, 1)}
      </div>
    </div>
  );
};

/* ───────── noexpert: riga piccola (cue 0); a cue 1 la parola chiara, e dopo un attimo un tratto corallo la barra da sinistra a
   destra; a cue 2 la parola barrata si spegne un po' e sotto entra la riga lime con la spunta ───────── */
export const NoExpert: React.FC<P<"noexpert">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.9), l2 = local - cueF(el, 2, fps, 2.6), fa = fit(el.a, 900, 122), fb = fit(el.b, 900 - 118, 108), tw = em(el.a) * fa, tb = em(el.b) * fb;
  const sk = interpolate(l1, [7, 13], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), CW = 94, x0 = (W - tb - CW - 24) / 2, ec = pop(l2, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fa, marginTop: 10, opacity: l2 >= 0 ? interpolate(l2, [0, 6], [1, 0.62], CL) : 1 }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fa, false), ...slam(l1, fps, 0.45) }}>{el.a}</div>
        {sk > 0 ? <div style={{ position: "absolute", left: (W - tw) / 2 - 22, top: fa * 0.47, width: (tw + 44) * sk, height: Math.max(14, fa * 0.13), borderRadius: 9, background: CORAL, border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 5px 9px rgba(0,0,0,0.55)", transform: "rotate(-3deg)", transformOrigin: "left center" }} /> : null}
      </div>
      {l2 >= 0 ? (
        <div style={{ position: "relative", height: fb + 8, marginTop: 14 }}>
          <svg width={CW} height={CW} viewBox="-47 -47 94 94" style={{ position: "absolute", left: x0, top: (fb - CW) / 2, overflow: "visible", filter: SH, transform: `scale(${ec})` }}>
            <circle cx={0} cy={0} r={40} fill={BRAND.lime} stroke={INK} strokeWidth={7} />
            <path d="M-19 1 L-6 15 L20 -14" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={64} strokeDashoffset={64 * (1 - clamp01((l2 - 3) / 5))} />
          </svg>
          <div style={{ position: "absolute", left: x0 + CW + 24, top: 0, ...BIG(fb, true), ...slam(l2 - 1, fps, 0.4), transformOrigin: "left center" }}>{el.b}</div>
        </div>
      ) : null}
    </div>
  );
};

/* ───────── hourglass: a cue 0 una clessidra (vetro chiaro, sabbia lime che scende) e la riga piccola; a cue 1 la clessidra si
   CAPOVOLGE (la sabbia riparte) ed entra la parola lime ───────── */
export const Hourglass: React.FC<P<"hourglass">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.1), c1 = cueF(el, 1, fps, 1.6), l0 = local - c0, l1 = local - c1, fs = fit(el.big, 900, 108), IH = 176, e = pop(l0, fps);
  const flip = l1 >= 0 ? spring({ frame: l1, fps, config: { damping: 15, stiffness: 150, mass: 0.8 } }) : 0;
  const p = l1 < 0 ? clamp01(l0 / Math.max(1, c1 - c0)) * 0.9 : clamp01((l1 - 8) / Math.max(1, durF - c1 - 8)) * 0.8;
  const yT = -58 + p * 52, wT = 6 + (36 * -yT) / 62, hB = 8 + p * 44, wB = 14 + p * 24;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={150} height={IH} viewBox="-75 -88 150 176" style={{ display: "block", margin: "0 auto", overflow: "visible", filter: SH, opacity: clamp01(l0 / 3), transform: `scale(${e}) rotate(${flip * 180}deg)` }}>
        <path d="M-44 -70 L44 -70 L7 0 L44 70 L-44 70 L-7 0 Z" fill="rgba(11,15,10,0.88)" stroke={INK} strokeWidth={20} strokeLinejoin="round" />
        <path d="M-44 -70 L44 -70 L7 0 L44 70 L-44 70 L-7 0 Z" fill="rgba(11,15,10,0.88)" stroke={CREAM} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${-wT} ${yT} L${wT} ${yT} L5 -4 L-5 -4 Z`} fill={BRAND.lime} />
        <path d={`M${-wB} 63 L${wB} 63 L0 ${63 - hB} Z`} fill={BRAND.lime} />
        {p > 0 && p < 0.89 ? <path d="M0 -4 L0 60" stroke={BRAND.lime} strokeWidth={5} strokeDasharray="9 7" strokeDashoffset={-local * 4} /> : null}
        <path d="M-56 -78 L56 -78 M-56 78 L56 78" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-56 -78 L56 -78 M-56 78 L56 78" stroke={CREAM} strokeWidth={13} strokeLinecap="round" />
      </svg>
      <div style={{ marginTop: 12, textAlign: "center", ...SMALL(serif), ...rise(l0 - 2) }}>{el.small}</div>
      <div style={{ marginTop: 8, textAlign: "center", ...BIG(fs, true), ...slam(l1 - 2, fps, 0.45) }}>{el.big}</div>
    </div>
  );
};

/* ───────── lifeline: a cue 0 la parola lime e, sotto, la linea della vita che cresce da sinistra a destra con le tacche che spuntano
   al suo passaggio e la punta a freccia; a cue 1 entra la seconda riga lime (la prima torna chiara) e un battito percorre la linea ───────── */
export const LifeLine: React.FC<P<"lifeline">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.2), fa = fit(el.a, 900, 128), fb = fit(el.b, 900, 104), LW = 860, LH = 96;
  const g = interpolate(l0, [3, 24], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), xe = -LW / 2 + g * (LW - 40), q = l1 >= 0 ? -LW / 2 + (((l1 * 26) % (LW + 200)) - 60) : -9999;
  const bump = (x: number) => { const d = (x - q) / 26; return Math.abs(d) > 2.2 ? 0 : (d < -1 ? -10 : d < -0.3 ? 34 : d < 0.4 ? -38 : d < 1.2 ? 16 : 0) * (1 - Math.abs(d) / 2.4); };
  const N = 86, pts = Array.from({ length: N + 1 }, (_, i) => -LW / 2 + (i / N) * (LW - 40)).filter((x) => x <= xe + 0.5), dl = pts.length > 1 ? "M" + pts.map((x) => `${x.toFixed(1)} ${bump(x).toFixed(1)}`).join(" L") : "";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...BIG(fa, l1 < 0), ...slam(l0, fps, 0.5) }}>{el.a}</div>
      <svg width={LW} height={LH} viewBox={`${-LW / 2} ${-LH / 2} ${LW} ${LH}`} style={{ display: "block", margin: "8px auto 0", overflow: "visible", filter: SH, opacity: clamp01((l0 - 2) / 3) }}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = -LW / 2 + 40 + i * 122, on = x < xe - 6; return on ? <path key={i} d={`M${x} -24 L${x} 24`} stroke={INK} strokeWidth={17} strokeLinecap="round" /> : null; })}
        {dl ? <><path d={dl} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /><path d={dl} fill="none" stroke={BRAND.lime} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></> : null}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = -LW / 2 + 40 + i * 122, on = x < xe - 6; return on ? <path key={i} d={`M${x} -24 L${x} 24`} stroke={CREAM} strokeWidth={8} strokeLinecap="round" /> : null; })}
        {l0 >= 3 ? <path d={`M${xe - 6} -30 L${xe + 40} 0 L${xe - 6} 30 Z`} fill={BRAND.lime} stroke={INK} strokeWidth={8} strokeLinejoin="round" /> : null}
      </svg>
      {l1 >= 0 ? <div style={{ marginTop: 6, textAlign: "center", ...BIG(fb, true), ...slam(l1, fps, 0.4) }}>{el.b}</div> : null}
    </div>
  );
};
