import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K1 (un passo indietro per andare avanti).
   `marquee` = DIETRO Daniele (scontorno a grandezza piena) una fascia di frecce e poi la parola gigante che scorre in avanti, sempre più
   veloce · `backword` = riga piccola e parola lime le cui lettere arrivano dall'ULTIMA alla prima, poi la parola arretra a scatti con le
   frecce · `sparkle` = riga piccola + parola con le stelline a quattro punte e il riflesso che la attraversa · `mirrorflip` = la parola
   entra A SPECCHIO (grigia) e si raddrizza diventando lime · `burst` = la parola sbatte e dai lati partono i raggi orizzontali ·
   `rewind2` = due etichette con il tasto «indietro veloce» e sotto la parola lime · `scribble2` = due scritte: sottolineatura a mano
   sotto la prima, parentesi che si allargano attorno alla seconda · `undervalue` = barra del valore piena che viene schiacciata. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const Chev: React.FC<{ s: number; color: string; flip?: boolean; w?: number }> = ({ s, color, flip, w = 0.2 }) => (
  <svg width={s * 0.62} height={s} viewBox="0 0 62 100" style={{ display: "block", overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M10 8 L52 50 L10 92" fill="none" stroke={INK} strokeWidth={100 * w + 12} strokeLinejoin="miter" strokeLinecap="butt" />
    <path d="M10 8 L52 50 L10 92" fill="none" stroke={color} strokeWidth={100 * w} strokeLinejoin="miter" strokeLinecap="butt" />
  </svg>
);

/* ───────── marquee: DIETRO la persona una fascia che scorre verso destra. Da subito le frecce (contorno lime), a cue 0 entra la parola
   gigante `big` (piena, lime) alternata alle frecce; a cue 1 la fascia accelera e lascia la scia. `cy` = centro della fascia (frazione
   dell'altezza). `hardOut` = esce sullo stacco ───────── */
export const Marquee: React.FC<P<"marquee">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), c0 = cueF(el, 0, fps, 1.2), c1 = cueF(el, 1, fps, 1.95), l0 = local - c0, l1 = local - c1;
  const fs = el.size ?? 300, tw = em(el.big) * fs, CH = fs * 0.62 * 3 + 2 * 26, unit = tw + CH + 150, cy = H * (el.cy ?? 0.2);
  // spazio percorso: lento con le sole frecce, deciso con la parola, più veloce da cue 1
  const dist = local * 7 + Math.max(0, l0) * 13 + Math.max(0, l1) * 26, sp = l1 >= 0 ? 46 : l0 >= 0 ? 20 : 7, wordIn = clamp01(l0 / 4);
  const row = (dx: number, o: number, blur: number) => (
    <div style={{ position: "absolute", left: 0, top: cy - fs / 2, height: fs, width: W, opacity: o, filter: blur ? `blur(${blur}px)` : undefined }}>
      {[-2, -1, 0, 1, 2].map((i) => {
        // la parola del giro centrale entra a cue 0 esattamente a sinistra del fotogramma e lo attraversa
        const x = i * unit + ((dist + dx) % unit) - tw * 0.6;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: 0, height: fs, display: "flex", alignItems: "center", gap: 26, whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs, lineHeight: 1, textTransform: "uppercase", color: BRAND.lime, ...stroke(fs * 0.04), opacity: wordIn, width: tw }}>{el.big}</div>
            <div style={{ display: "flex", gap: 26, marginLeft: 60, opacity: 0.55 + 0.45 * wordIn }}>{[0, 1, 2].map((j) => <Chev key={j} s={fs * 0.78} color={l0 >= 0 ? BRAND.lime : "rgba(149,255,0,0.75)"} w={0.17} />)}</div>
          </div>
        );
      })}
    </div>
  );
  // righe piccole sopra e sotto la fascia: la parola INTERA, leggibile ai lati della testa (quella gigante è coperta al centro)
  const fs2 = fs * 0.36, tw2 = em(el.big) * fs2, unit2 = tw2 + fs2 * 1.5;
  const mini = (yy: number, speed: number, phase: number, color: string) => (
    <div style={{ position: "absolute", left: 0, top: yy - fs2 / 2, height: fs2, width: W, opacity: wordIn }}>
      {Array.from({ length: Math.ceil(W / unit2) + 2 }, (_, i) => i - 1).map((i) => (
        <div key={i} style={{ position: "absolute", left: i * unit2 + ((dist * speed + phase * unit2) % unit2), top: 0, height: fs2, display: "flex", alignItems: "center", gap: fs2 * 0.3, whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs2, lineHeight: 1, textTransform: "uppercase", color, ...stroke(fs2 * 0.05), width: tw2 }}>{el.big}</div>
          <Chev s={fs2 * 0.7} color={color} w={0.2} />
        </div>
      ))}
    </div>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,12,8,0.72) 0%, rgba(8,12,8,0.5) 55%, rgba(8,12,8,0.3) 100%)", opacity: k }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, opacity: k, overflow: "hidden" }}>
        {row(-sp * 2.2, 0.16, 10)}{row(-sp, 0.3, 5)}{row(0, 1, 0)}
        {mini(cy - fs * 0.5 - fs2 * 0.75, 0.55, 0.15, CREAM)}{mini(cy + fs * 0.5 + fs2 * 0.75, 0.75, 0.6, CREAM)}
      </div>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ───────── backword: riga piccola (cue 0); a cue 1 la parola lime: le lettere arrivano da destra dall'ULTIMA alla prima; poi tutta la
   parola arretra di due scatti verso sinistra, con tre frecce «indietro» che si accendono a turno alla sua sinistra ───────── */
export const BackWord: React.FC<P<"backword">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  // le tre frecce occupano la LORO larghezza vera (prima la colonna era fissa a 150 px e l'ultima freccia finiva sotto la prima lettera: Ross 7/12)
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900 - 240, 122), cs = fs * 0.62, CW = 3 * cs * 0.62 + 16, GW = 54, ch = [...el.big], n = ch.length, tw = em(el.big) * fs;
  const step = l1 < n * 1.2 + 4 ? 0 : Math.min(2, Math.floor((l1 - n * 1.2 - 4) / 9) + 1), sl = l1 - n * 1.2 - 4 - (step - 1) * 9, shift = step === 0 ? 0 : -(step - 1) * 24 - 24 * interpolate(sl, [0, 5], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), x0 = (W - tw - CW - GW) / 2 + CW + GW + 24;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 10, marginTop: 8 }}>
        <div style={{ position: "absolute", left: x0 - GW - CW + shift, top: (fs - cs) / 2 + 2, display: "flex", gap: 8, opacity: clamp01((l1 - n * 1.2) / 4), filter: SH }}>
          {[0, 1, 2].map((j) => { const on = l1 >= 0 && Math.floor(l1 / 4) % 3 === 2 - j; return <div key={j} style={{ opacity: on ? 1 : 0.45 }}><Chev s={cs} color={on ? BRAND.lime : CREAM} flip w={0.2} /></div>; })}
        </div>
        <div style={{ position: "absolute", left: x0 + shift, top: 0, display: "flex", ...BIG(fs, true) }}>
          {ch.map((c, i) => { const li = l1 - (n - 1 - i) * 1.2; return <span key={i} style={{ display: "inline-block", opacity: clamp01(li / 2), transform: `translateX(${(1 - pop(li, fps)) * 130}px)` }}>{c}</span>; })}
        </div>
      </div>
    </div>
  );
};

/* ───────── sparkle: riga piccola (cue 0), parola (cue 1) con un riflesso chiaro che la attraversa e tre stelline a quattro punte che
   si accendono attorno. `hardOut` = esce sullo stacco ───────── */
export const Sparkle: React.FC<P<"sparkle">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900 - 120, 112), tw = em(el.big) * fs, sweep = interpolate(l1, [4, 20], [-0.2, 1.2], CL);
  const STAR = "M0 -50 C6 -14 14 -6 50 0 C14 6 6 14 0 50 C-6 14 -14 6 -50 0 C-14 -6 -6 -14 0 -50 Z";
  const stars = [[-tw / 2 - 34, 6, 70, 5], [tw / 2 + 30, fs * 0.2, 92, 9], [tw / 2 - 10, fs + 4, 54, 13]];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 16, marginTop: 8 }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div>
        {/* riflesso: la stessa parola in chiaro, visibile solo in una fascia inclinata che scorre */}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: "#F8FFE0", opacity: l1 >= 4 && l1 <= 20 ? 0.95 : 0, WebkitMaskImage: `linear-gradient(105deg, transparent ${(sweep - 0.09) * 100}%, #000 ${sweep * 100}%, transparent ${(sweep + 0.09) * 100}%)`, maskImage: `linear-gradient(105deg, transparent ${(sweep - 0.09) * 100}%, #000 ${sweep * 100}%, transparent ${(sweep + 0.09) * 100}%)` }}>{el.big}</div>
        {stars.map(([x, y, s, d], i) => { const ls = l1 - d, e = pop(ls, fps), tw2 = 0.82 + 0.18 * Math.sin((local + i * 5) * 0.5); if (ls < 0) return null; return (
          <svg key={i} width={s} height={s} viewBox="-60 -60 120 120" style={{ position: "absolute", left: W / 2 + x - s / 2, top: y - s / 2, overflow: "visible", filter: "drop-shadow(0 0 12px rgba(149,255,0,0.8)) drop-shadow(0 5px 6px rgba(0,0,0,0.7))", transform: `scale(${e * tw2}) rotate(${(1 - e) * 90}deg)` }}>
            <path d={STAR} fill={INK} stroke={INK} strokeWidth={16} strokeLinejoin="round" /><path d={STAR} fill={i === 1 ? CREAM : BRAND.lime} />
          </svg>
        ); })}
      </div>
    </div>
  );
};

/* ───────── mirrorflip: riga piccola (cue 0); a cue 1 la parola entra A SPECCHIO, chiara e spenta; dopo mezzo secondo si ribalta attorno
   all'asse verticale e torna leggibile, lime. `hardOut` = esce sullo stacco ───────── */
export const MirrorFlip: React.FC<P<"mirrorflip">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900, 112), lf = l1 - (el.flipAfter ?? 13), a = interpolate(lf, [0, 9], [180, 0], { ...CL, easing: Easing.inOut(Easing.cubic) }), front = a < 90, bump = lf >= 9 ? 1 + (1 - pop(lf - 9, fps)) * 0.12 : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ marginTop: 8, perspective: 1100, opacity: clamp01(l1 / 3) }}>
        <div style={{ textAlign: "center", ...BIG(fs, front), color: front ? BRAND.lime : "#C9CDBF", transform: `translateY(${(1 - clamp01(l1 / 5)) * 26}px) rotateY(${a}deg) scale(${bump})` }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── burst: riga piccola (cue 0); a cue 1 la parola sbatte e dai due lati partono i raggi orizzontali (tre per lato) che si
   allungano e si spengono; a cue 2 la riga di coda. `hardOut` = esce sullo stacco ───────── */
export const Burst: React.FC<P<"burst">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), l2 = local - cueF(el, 2, fps, 2), fs = fit(el.big, 900 - 300, 136), tw = em(el.big) * fs, shake = l1 >= 0 && l1 < 8 ? Math.sin(l1 * 2.4) * (8 - l1) * 1.4 : 0;
  const rays = [0, 1, 2].flatMap((j) => [-1, 1].map((sd) => {
    const lr = l1 - 1 - j, g = interpolate(lr, [0, 7], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), len = [150, 104, 128][j], y = fs * [0.2, 0.5, 0.8][j], x = W / 2 + sd * (tw / 2 + 26 + g * 22), fade = lr > 12 ? Math.max(0.35, 1 - (lr - 12) / 14) : 1;
    return lr < 0 ? null : <div key={`${j}${sd}`} style={{ position: "absolute", left: sd > 0 ? x : x - len * g, top: y - 9, width: len * g, height: 18, borderRadius: 9, background: BRAND.lime, border: `5px solid ${INK}`, boxSizing: "border-box", opacity: fade, boxShadow: "0 0 18px rgba(149,255,0,0.7)" }} />;
  }));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 6, marginTop: 8, transform: `translateX(${shake}px)` }}>
        {rays}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.7) }}>{el.big}</div>
      </div>
      {el.tail ? <div style={{ marginTop: 10, textAlign: "center", ...SMALL(serif), ...rise(l2) }}>{el.tail}</div> : null}
    </div>
  );
};

/* ───────── rewind2: due etichette chiare con il tasto tondo «indietro veloce» (cue 0 e cue 1), sotto la parola lime (cue 2). I cue 3,
   4 e 5 (facoltativi) le fanno ribattere quando le stesse parole vengono ripetute. Nel tasto i due triangoli scattano verso sinistra ───────── */
export const Rewind2: React.FC<P<"rewind2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2, 3, 4, 5].map((i) => cueF(el, i, fps, i < 3 ? 0.2 + i * 1.1 : 999)), PH = el.ph ?? 104, BT = PH - 22, fp = fit(el.a + el.b, 900 - 22 - 2 * (BT + 56), 66), fs = fit(el.big, 900, 104);
  const wa = em(el.a) * fp + BT + 56, wb = em(el.b) * fp + BT + 56, gap = 22, x0 = (W - (wa + wb + gap)) / 2, again = (i: number) => { const l = local - c[i + 3]; return l >= 0 ? 1 + (1 - pop(l, fps)) * 0.14 : 1; };
  const pill = (t: string, i: number, x: number, w: number) => {
    const l = local - c[i], e = pop(l, fps), tick = l >= 0 ? (Math.floor(l / 5) % 2 ? 0 : -5) : 0; if (l < 0) return null;
    return (
      <div key={i} style={{ position: "absolute", left: x, top: 0, width: w, height: PH, borderRadius: PH, boxSizing: "border-box", background: CREAM, border: `7px solid ${INK}`, boxShadow: "0 9px 16px rgba(0,0,0,0.6)", opacity: clamp01(l / 3), transform: `translateX(${(1 - e) * (i ? 60 : -60)}px) scale(${again(i)})` }}>
        <div style={{ position: "absolute", left: 4, top: 4, width: BT, height: BT, borderRadius: BT, background: INK }}>
          <svg width={BT} height={BT} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${tick}px)` }}>
            <path d="M50 26 L50 74 L20 50 Z" fill={BRAND.lime} /><path d="M80 26 L80 74 L50 50 Z" fill={BRAND.lime} />
          </svg>
        </div>
        <div style={{ position: "absolute", left: BT + 22, top: (PH - 14 - fp) / 2 - 3, fontWeight: 900, fontSize: fp, lineHeight: 1, whiteSpace: "nowrap", color: INK }}>{t}</div>
      </div>
    );
  };
  const l2 = local - c[2];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ position: "relative", height: PH }}>{pill(el.a, 0, x0, wa)}{pill(el.b, 1, x0 + wa + gap, wb)}</div>
      <div style={{ marginTop: 10, textAlign: "center", ...BIG(fs, true), ...slam(l2, fps, 0.4), transform: `scale(${(1 + (1 - pop(l2, fps)) * 0.4) * again(2)})`, transformOrigin: "50% 0%" }}>{el.big}</div>
    </div>
  );
};

/* ───────── scribble2: due scritte una sotto l'altra. La prima (cue 0) con la sottolineatura a mano, lime, che si disegna in due passate;
   la seconda (cue 1) tra due parentesi tonde lime che partono strette e si ALLARGANO fino ai lati della scritta ───────── */
export const Scribble2: React.FC<P<"scribble2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.2), fa = fit(el.a, 900, 112), fb = fit(el.b, 900 - 150, 96), wa = em(el.a) * fa, wb = em(el.b) * fb, d = clamp01((l0 - 3) / 9), open = interpolate(l1, [1, 10], [0.25, 1], { ...CL, easing: Easing.out(Easing.back(1.6)) });
  const UL = `M6 16 C ${wa * 0.3} 2, ${wa * 0.7} 4, ${wa - 4} 12 C ${wa * 0.7} 16, ${wa * 0.36} 20, ${wa * 0.14} 34`;
  const br = (sd: number) => (
    <svg width={44} height={fb + 20} viewBox={`0 0 44 ${fb + 20}`} style={{ position: "absolute", left: W / 2 + sd * (wb / 2 + 34) * open - 22, top: -10, overflow: "visible", filter: SH, opacity: clamp01(l1 / 3), transform: sd > 0 ? "scaleX(-1)" : undefined }}>
      <path d={`M34 6 C 6 ${fb * 0.3}, 6 ${fb * 0.75}, 34 ${fb + 14}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M34 6 C 6 ${fb * 0.3}, 6 ${fb * 0.75}, 34 ${fb + 14}`} fill="none" stroke={BRAND.lime} strokeWidth={11} strokeLinecap="round" />
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.a}</div>
      <svg width={wa} height={44} viewBox={`0 0 ${wa} 44`} style={{ display: "block", margin: "-2px auto 0", overflow: "visible", filter: SH }}>
        <path d={UL} fill="none" stroke={INK} strokeWidth={21} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} /><path d={UL} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} />
      </svg>
      <div style={{ position: "relative", height: fb + 6, marginTop: 6 }}>
        {l1 >= 0 ? <>{br(-1)}{br(1)}</> : null}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fb, true), ...slam(l1, fps, 0.3) }}>{el.b}</div>
      </div>
    </div>
  );
};

/* ───────── undervalue: riga piccola e barra del «valore» piena, lime (cue 0); a cue 1 la parola sbatte sopra e la barra viene
   SCHIACCIATA: il pieno si ritira a un quinto, il resto resta vuoto, con la freccia corallo che punta in basso ───────── */
export const Undervalue: React.FC<P<"undervalue">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900, 112), BW = 700, BH = 54, fill = l1 < 0 ? interpolate(l0, [2, 12], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }) : interpolate(l1, [0, 8], [1, 0.2], { ...CL, easing: Easing.in(Easing.quad) }), ar = pop(l1 - 3, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {/* la riga piccola e la parola occupano lo stesso posto, una dopo l'altra */}
      <div style={{ position: "relative", height: fs + 6 }}>
        <div style={{ position: "absolute", left: 0, width: W, top: (fs - 80) / 2, textAlign: "center", ...SMALL(serif), ...rise(l0), opacity: clamp01(l0 / 4) * (1 - clamp01(l1 / 3)) }}>{el.small}</div>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.5) }}>{el.big}</div>
      </div>
      <div style={{ position: "relative", height: BH, marginTop: 14 }}>
        <div style={{ position: "absolute", left: (W - BW) / 2, top: 0, width: BW, height: BH, borderRadius: BH, boxSizing: "border-box", background: "rgba(11,15,10,0.85)", border: `7px solid ${INK}`, boxShadow: "0 0 0 4px rgba(244,241,229,0.75), 0 9px 16px rgba(0,0,0,0.55)", opacity: clamp01(l0 / 3), overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: BRAND.lime, borderRadius: BH, boxShadow: "0 0 20px rgba(149,255,0,0.7)" }} />
        </div>
        {l1 >= 3 ? (
          <svg width={64} height={64} viewBox="0 0 64 64" style={{ position: "absolute", left: (W - BW) / 2 + BW * 0.6 - 32, top: (BH - 64) / 2 + (1 - ar) * -30, overflow: "visible", filter: SH, opacity: clamp01((l1 - 3) / 3) }}>
            <path d="M32 6 L32 50 M12 32 L32 54 L52 32" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><path d="M32 6 L32 50 M12 32 L32 54 L52 32" fill="none" stroke={CORAL} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </div>
    </div>
  );
};
