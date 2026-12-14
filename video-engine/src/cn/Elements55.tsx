import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Secondo giro dei reel dei quattro video lunghi (brief del 14/12): grafiche nuove.
   `opener` = titolo d'apertura forte, leggibile anche senza audio (già pieno al fotogramma 0) · `bignum` = un numero protagonista con la sua
   etichetta · `sprout` = parola grande da cui crescono connessioni (rete che si ramifica: la metafora «fertilizzante del cervello») ·
   `pathsteps` = colonna numerata a lato (il percorso: un nodo per voce, collegati da una linea che scende) ·
   `flow3` = voci in fila unite da frecce (CORSA → CAMMINATA → CORSA): ognuna arriva alla sua parola e resta. */
const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 12, stiffness: 240, mass: 0.7 } });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });

/* ───────── opener: titolo d'apertura su due o tre righe, ognuna larga quanto la colonna (stile manifesto); la riga `lime` è verde lime.
   Al fotogramma 0 è già tutto leggibile (la prima immagine del reel è il titolo), poi le righe si assestano; dietro un velo scuro morbido
   solo nella fascia del titolo, mai sul volto ───────── */
export const Opener: React.FC<P<"opener">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const max = el.max ?? 132, fss = el.lines.map((ln) => fit(ln, 930, max)), limes = el.lime ?? [0], th = fss.reduce((a, b) => a + b * 1.06, 0);
  const o = out8(local, durF);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: o }}>
      <div style={{ position: "absolute", left: 0, width: W, top: -70, height: th + 140, background: "linear-gradient(180deg, rgba(11,15,10,0) 0%, rgba(11,15,10,0.5) 24%, rgba(11,15,10,0.5) 76%, rgba(11,15,10,0) 100%)" }} />
      {el.lines.map((ln, i) => {
        const l = local - i * 3, e = l < 0 ? 0 : pop(l, fps), first = local < 1;
        return <div key={i} style={{ position: "relative", height: fss[i] * 1.06, ...BIG(fss[i], limes.includes(i)), opacity: first ? 1 : clamp01((l + 2) / 3), transform: `scale(${1 + (1 - e) * 0.1})` }}>{ln}</div>;
      })}
    </div>
  );
};

/* ───────── bignum: il numero è il protagonista (gigante, lime, sale contando fino al valore a cue 0); sopra una riga piccola, sotto
   l'etichetta chiara (cue 1). `num` può avere un prefisso/suffisso non numerico («20», «30-40», «26%»): conta solo se è un intero ───────── */
export const BigNum: React.FC<P<"bignum">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.9), NS = Math.min(el.size ?? 250, fit(el.num, 880, el.size ?? 250)), fl = fit(el.label, 900, 104);
  const target = /^\d+$/.test(el.num) ? parseInt(el.num, 10) : null, k = interpolate(l0, [0, 14], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const shown = target === null ? el.num : String(Math.round(target * k)), e = l0 < 0 ? 0 : pop(l0, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      {el.small ? <div style={{ ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div> : null}
      <div style={{ marginTop: el.small ? 6 : 0, height: NS * 0.92, ...BIG(NS, true), fontVariantNumeric: "tabular-nums", opacity: clamp01(l0 / 2), transform: `scale(${0.7 + 0.3 * e})` }}>{shown}</div>
      <div style={{ marginTop: 10, ...BIG(fl, false), ...rise(l1) }}>{el.label}</div>
    </div>
  );
};

/* ───────── sprout: parola grande al centro (cue 0) e, dai suoi lati, una rete che si ramifica verso l'esterno con i nodi che si accendono
   (cresce in ~1,3 s, poi i nodi pulsano piano); sotto la riga chiara (cue 1). Niente disegni figurativi: solo linee e punti ───────── */
type Br = { d: string; len: number; t0: number; tip: [number, number] };
const branches = (side: 1 | -1, x0: number, cy: number): Br[] => {
  // tre rami principali, ognuno con due rametti; coordinate relative al bordo della parola (in larghezza restano dentro la zona sicura)
  const mk = (pts: [number, number][], t0: number): Br => {
    const P2 = pts.map(([x, y]) => [x0 + side * x * 0.85, cy + y] as [number, number]);
    let d = `M${P2[0][0]} ${P2[0][1]}`, len = 0;
    for (let i = 1; i < P2.length; i++) { const [ax, ay] = P2[i - 1], [bx, by] = P2[i]; d += ` Q${ax + (bx - ax) * 0.5} ${ay} ${bx} ${by}`; len += Math.hypot(bx - ax, by - ay) * 1.1; }
    return { d, len, t0, tip: P2[P2.length - 1] };
  };
  return [
    mk([[0, 0], [70, -8], [150, -64]], 0), mk([[70, -8], [128, 6], [186, -10]], 0.28), mk([[150, -64], [172, -112]], 0.55), mk([[150, -64], [214, -84]], 0.6),
    mk([[0, 22], [64, 44], [136, 84]], 0.12), mk([[64, 44], [150, 40], [204, 52]], 0.4), mk([[136, 84], [164, 116]], 0.66), mk([[136, 84], [208, 98]], 0.7),
  ];
};
export const Sprout: React.FC<P<"sprout">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const subs = el.sub ? (Array.isArray(el.sub) ? el.sub : [el.sub]) : [];
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.2), fs = fit(el.big, 430, 190), tw = em(el.big) * fs, fsub = subs.map((t) => fit(t, 900, el.subMax ?? 96));
  const BH = 280, cy = BH / 2, g = interpolate(l0, [2, 40], [0, 1], { ...CL, easing: Easing.out(Easing.quad) }), e = l0 < 0 ? 0 : pop(l0, fps);
  const all = [...branches(-1, (W - tw) / 2 - 16, cy), ...branches(1, (W + tw) / 2 + 16, cy)];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      {el.small ? <div style={{ ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div> : null}
      <div style={{ position: "relative", height: BH, marginTop: el.small ? -30 : 0 }}>
        <svg width={W} height={BH} viewBox={`0 0 ${W} ${BH}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.8))" }}>
          {all.map((b, i) => { const k = clamp01((g - b.t0 * 0.7) / 0.3); return k <= 0 ? null : (
            <g key={i}>
              <path d={b.d} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeDasharray={`${b.len} ${b.len}`} strokeDashoffset={b.len * (1 - k)} />
              <path d={b.d} fill="none" stroke={BRAND.lime} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${b.len} ${b.len}`} strokeDashoffset={b.len * (1 - k)} />
            </g>
          ); })}
          {all.map((b, i) => { const k = clamp01((g - b.t0 * 0.7 - 0.28) / 0.08); if (k <= 0) return null; const pulse = 1 + 0.16 * Math.sin((local + i * 7) * 0.22); return (
            <g key={`n${i}`} transform={`translate(${b.tip[0]} ${b.tip[1]}) scale(${k * pulse})`}>
              <circle r={17} fill={INK} /><circle r={11} fill={i % 3 === 0 ? CREAM : BRAND.lime} style={{ filter: "drop-shadow(0 0 9px rgba(149,255,0,0.9))" }} />
            </g>
          ); })}
        </svg>
        <div style={{ position: "absolute", left: 0, width: W, top: cy - fs / 2 + 6, ...BIG(fs, !el.subLime), opacity: clamp01(l0 / 3), transform: `scale(${0.8 + 0.2 * e})` }}>{el.big}</div>
      </div>
      {subs.map((t, i) => <div key={i} style={{ height: fsub[i] * 1.04, ...BIG(fsub[i], !!el.subLime), ...rise(l1 - i * 4) }}>{t}</div>)}
    </div>
  );
};

/* ───────── pathsteps: colonna NUMERATA spostata di lato (`x`, larghezza testo `w`): ogni voce arriva alla sua parola con il nodo numerato,
   collegato al precedente da una linea che scende; la voce del momento è lime, le precedenti restano chiare. Serve quando il centro
   dell'inquadratura è occupato da un gesto da non coprire (il pugno alzato nel test di M2) ───────── */
export const PathSteps: React.FC<P<"pathsteps">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const X = el.x ?? 440, TW = el.w ?? 456, D = 66, fs = Math.min(...el.items.map((t) => fit(t, TW, 76))), RH = fs + 30;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.15 + i * 1.3)), cur = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1);
  return (
    <div style={{ position: "absolute", left: X, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.items.map((t, i) => {
        const l = ls[i];
        if (l < 0) return <div key={i} style={{ height: RH }} />;
        const e = pop(l, fps), on = i === cur, grow = interpolate(l, [-2, 6], [0, 1], CL);
        return (
          <div key={i} style={{ position: "relative", height: RH, display: "flex", alignItems: "center", gap: 18 }}>
            {i > 0 ? <div style={{ position: "absolute", left: D / 2 - 5, top: -(RH - D) / 2 - 4, width: 10, height: (RH - D + 8) * grow, background: BRAND.lime, border: `3px solid ${INK}`, borderRadius: 6, boxSizing: "border-box" }} /> : null}
            <div style={{ width: D, height: D, borderRadius: D / 2, flexShrink: 0, background: on ? BRAND.lime : CREAM, border: `6px solid ${INK}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 38, color: INK, transform: `scale(${0.4 + 0.6 * e})`, boxShadow: on ? "0 0 22px rgba(149,255,0,0.7), 0 8px 12px rgba(0,0,0,0.6)" : "0 8px 12px rgba(0,0,0,0.6)" }}>{(el.from ?? 1) + i}</div>
            <div style={{ ...BIG(fs, on), opacity: clamp01(l / 3), transform: `translateX(${(1 - e) * 40}px)` }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── flow3: due o tre voci in UNA fila, unite da frecce lime che si disegnano (A → B → C). Ogni voce arriva alla sua parola e resta:
   quella del momento è lime, le precedenti tornano chiare. La misura è unica per tutta la fila (mai sotto 64 px: se non ci sta, accorciare) ───────── */
export const Flow3: React.FC<P<"flow3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.items.length, AW = 58, G = 12, sum = el.items.reduce((a, t) => a + em(t), 0), fs = Math.min(el.max ?? 96, Math.floor((940 - (n - 1) * (AW + 2 * G)) / sum));
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1.1)), cur = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      {el.small ? <div style={{ ...SMALL(serif), marginBottom: 14, ...rise(local - 2) }}>{el.small}</div> : null}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: G, height: fs * 1.1 }}>
        {el.items.map((t, i) => {
          const l = ls[i], e = l < 0 ? 0 : pop(l, fps), k = interpolate(l, [-5, 3], [0, 1], CL);
          return (
            <React.Fragment key={i}>
              {i > 0 ? (
                <svg width={AW} height={44} viewBox="0 0 58 44" style={{ flexShrink: 0, overflow: "visible", opacity: clamp01(k * 3), filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.8))" }}>
                  <path d={`M4 22 H${4 + 44 * k}`} stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={`M4 22 H${4 + 44 * k}`} stroke={BRAND.lime} strokeWidth={8} strokeLinecap="round" />
                  {k > 0.7 ? <><path d="M34 6 L52 22 L34 38" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /><path d="M34 6 L52 22 L34 38" fill="none" stroke={BRAND.lime} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></> : null}
                </svg>
              ) : null}
              <div style={{ ...BIG(fs, i === cur), opacity: clamp01(l / 3), transform: `scale(${0.8 + 0.2 * e})` }}>{t}</div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
