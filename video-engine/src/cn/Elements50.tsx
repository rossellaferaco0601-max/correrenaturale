import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K8 (perché serve a chi corre in avanti), dalle dieci reference di Ross del 6/12.
   `polaroids` = polaroid che cadono (n. 2) DIETRO Daniele, con dentro spezzoni VERI · `askarrow` = riga piccola + parola con le frecce
   che scorrono in avanti · `planner` = pagina di agenda (n. 9) con le voci che si spuntano · `tagcloud` = titolo + etichette che spuntano ·
   `swap3` = una riga sola che si ribalta da una parola alla successiva, con i pallini del passo. */
const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 12, stiffness: 240, mass: 0.7 } });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const PAPER = "#F6F3E8";

/* ───────── polaroids: dietro la persona (scontorno a grandezza piena) fino a due polaroid che cadono dall'alto ai lati della testa, una per
   cue (0, 1): cornice chiara, dentro lo spezzone vero che va, sotto l'etichetta scura. Dondolano appena. Sul petto riga piccola (subito) e
   parola lime (cue 2). `hardOut` = esce sullo stacco ───────── */
export const Polaroids: React.FC<P<"polaroids">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l2 = local - cueF(el, 2, fps, 1.6), fs = fit(el.big, 900, 128), PW = 300, PH = 410, SLOT = [{ cx: el.cxs?.[0] ?? 0.165, rot: -6 }, { cx: el.cxs?.[1] ?? 0.835, rot: 5 }];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.62) 0%, rgba(6,10,6,0.46) 55%, rgba(6,10,6,0.26) 100%)", opacity: k }} />
      {el.clips.slice(0, 2).map((c, i) => {
        const cf = cueF(el, i, fps, 0.3 + i * 0.6), li = local - cf; if (li < 0) return null;
        const e = spring({ frame: li, fps, config: { damping: 10, stiffness: 130, mass: 0.9 } }), lf = fit(el.labels[i], PW - 44, 66);
        return (
          <div key={i} style={{ position: "absolute", left: W * SLOT[i].cx - PW / 2, top: 150 + (1 - e) * -760, width: PW, height: PH, background: PAPER, borderRadius: 10, boxShadow: "0 28px 46px rgba(0,0,0,0.6), 0 4px 10px rgba(0,0,0,0.45)", transform: `rotate(${SLOT[i].rot + (1 - e) * (i ? -16 : 16) + Math.sin(local * 0.08 + i * 2) * 1.1}deg)`, opacity: k }}>
            <div style={{ position: "absolute", left: 18, top: 18, width: PW - 36, height: PH - 118, overflow: "hidden", background: "#0B0F0A" }}>
              <Sequence from={start + cf} layout="none">
                <OffthreadVideo muted playbackRate={0.8} src={staticFile(c)} style={{ position: "absolute", left: 0, top: 0, width: PW - 36, height: PH - 118, objectFit: "cover", filter: GRADE }} />
              </Sequence>
            </div>
            <div style={{ position: "absolute", left: 0, width: PW, bottom: 18, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: lf, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.labels[i]}</div>
          </div>
        );
      })}
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: k }}>
        <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local - 6) }}>{el.small}</div>
        <div style={{ marginTop: 10, textAlign: "center", ...BIG(fs, true), ...slam(l2, fps, 0.55) }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── askarrow: riga piccola e parola grande (chiara) con tre frecce che scorrono verso destra; a `hiAt` secondi la parola diventa lime
   e le frecce scattano in avanti ───────── */
export const AskArrow: React.FC<P<"askarrow">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - 3, lh = local - Math.round(el.hiAt * fps), on = lh >= 0, fs = fit(el.big, 700, 124), tw = em(el.big) * fs, AW = 150, kick = on ? (1 - pop(lh, fps)) * 60 : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs, marginTop: 12, ...slam(l0 - 3, fps, 0.3) }}>
        <div style={{ position: "absolute", left: (W - tw - AW) / 2, top: 0, ...BIG(fs, on) }}>{el.big}</div>
        <svg width={AW} height={fs} viewBox={`0 0 ${AW} 100`} style={{ position: "absolute", left: (W - tw - AW) / 2 + tw + 14 + kick, top: 0, overflow: "visible", filter: "drop-shadow(0 6px 7px rgba(0,0,0,0.75))" }}>
          {[0, 1, 2].map((i) => { const ph = (((local / 14 - i / 3) % 1) + 1) % 1; return <path key={i} d={`M${10 + i * 40} 22 L${40 + i * 40} 50 L${10 + i * 40} 78`} fill="none" stroke={on ? BRAND.lime : "#EFEDE0"} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * Math.max(0, 1 - Math.abs(ph - 0.5) * 3)} />; })}
        </svg>
      </div>
    </div>
  );
};

/* ───────── planner: pagina di agenda (carta chiara, sei fori in alto, un po' storta) che scivola su dal basso: titolo scuro (cue 0) e sotto
   le voci, una per cue: la casella si spunta a penna verde e l'evidenziatore lime passa dietro la voce appena detta (solo quella) ───────── */
export const Planner: React.FC<P<"planner">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), ls = el.items.map((_, i) => local - cueF(el, i + 1, fps, 1 + i * 0.9)), CW = 800, fi = Math.min(...el.items.map((t) => fit(t, CW - 190, 74))), RH = fi + 18, ft = fit(el.title, CW - 110, 68), e = pop(l0, fps);
  return (
    <div style={{ position: "absolute", left: (W - CW) / 2, width: CW, top: H * el.y, fontFamily: FONT, opacity: Math.min(clamp01(l0 / 3), el.hardOut ? 1 : out8(local, durF)), transform: `translateY(${(1 - e) * 90}px) rotate(${-1.5 + (1 - e) * 4}deg)` }}>
      <div style={{ background: PAPER, borderRadius: 22, padding: "44px 50px 22px", boxShadow: "0 26px 44px rgba(0,0,0,0.55), 0 4px 10px rgba(0,0,0,0.4)", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, width: CW, top: 12, display: "flex", justifyContent: "center", gap: 74 }}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: "#1B211A", boxShadow: "inset 0 3px 4px rgba(0,0,0,0.6)" }} />)}</div>
        <div style={{ fontWeight: 900, fontSize: ft, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap", borderBottom: "5px solid #1B211A", paddingBottom: 10, marginBottom: 6 }}>{el.title}</div>
        {el.items.map((t, i) => {
          const l = ls[i], cur = l >= 0 && ls.every((x, j) => j <= i || x < 0), ck = clamp01((l - 1) / 6), g = interpolate(l, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ position: "relative", height: RH, display: "flex", alignItems: "center", gap: 22, opacity: l >= 0 ? 1 : 0.34 }}>
              <svg width={58} height={58} viewBox="0 0 58 58" style={{ flex: "none", overflow: "visible" }}><rect x={5} y={5} width={48} height={48} rx={10} fill="none" stroke="#1B211A" strokeWidth={6} /><path d="M14 30 L26 42 L50 8" fill="none" stroke="#3E8E00" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ck} 1`} /></svg>
              <span style={{ position: "relative", display: "inline-block" }}>
                {cur ? <span style={{ position: "absolute", left: -10, right: -14, top: "8%", bottom: "4%", background: BRAND.lime, borderRadius: "10px 16px 12px 18px", transform: `rotate(-0.8deg) scaleX(${g})`, transformOrigin: "left center" }} /> : null}
                <span style={{ position: "relative", fontWeight: 900, fontSize: fi, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap" }}>{t}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── tagcloud: riga piccola (subito) e titolo (lime da cue 0 finché non arriva la prima etichetta), poi le etichette a pillola, una
   per cue (1…): spuntano con un rimbalzo, un po' storte; lime quella appena detta, le altre crema ───────── */
export const TagCloud: React.FC<P<"tagcloud">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), ls = el.items.map((_, i) => local - cueF(el, i + 1, fps, 1.4 + i * 0.6)), fb = fit(el.big, 900, 104), ftag = Math.min(...el.items.map((t) => fit(t, 520, 70))), ROT = [-3, 2.5, -1.5, 3];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local - 3) }}>{el.small}</div>
      <div style={{ marginTop: 8, textAlign: "center", ...BIG(fb, l0 >= 0 && ls[0] < 0), ...slam(l0, fps, 0.4) }}>{el.big}</div>
      <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px 18px", padding: "0 70px" }}>
        {el.items.map((t, i) => {
          const l = ls[i], e = l < 0 ? 0 : spring({ frame: l, fps, config: { damping: 9, stiffness: 230, mass: 0.6 } }), cur = l >= 0 && ls.every((x, j) => j <= i || x < 0);
          return <div key={i} style={{ height: ftag + 30, padding: "0 30px", borderRadius: (ftag + 30) / 2, display: "flex", alignItems: "center", background: cur ? BRAND.lime : "#F1EEDF", border: "5px solid #0B0F0A", boxShadow: "0 12px 18px rgba(0,0,0,0.5)", fontWeight: 900, fontSize: ftag, lineHeight: 1, color: INK, whiteSpace: "nowrap", opacity: clamp01(l / 2), transform: `rotate(${ROT[i % 4] * e}deg) scale(${0.3 + 0.7 * e})` }}>{t}</div>;
        })}
      </div>
    </div>
  );
};

/* ───────── swap3: una riga grande sola che si ribalta (come un tabellone) da una voce alla successiva, una per cue; sotto, i pallini del passo
   (pieno lime = voce del momento). La voce è lime quando Daniele la dice ───────── */
export const Swap3: React.FC<P<"swap3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1)), idx = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1), fs = Math.min(...el.items.map((t) => fit(t, 900, 122)));
  if (idx < 0) return null;
  const l = ls[idx], e = spring({ frame: l, fps, config: { damping: 14, stiffness: 200, mass: 0.7 } });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF), perspective: 900 }}>
      <div style={{ position: "relative", height: fs + 10 }}>
        {idx > 0 && l < 6 ? <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, false), opacity: 1 - l / 6, transform: `rotateX(${(l / 6) * -80}deg) translateY(${(l / 6) * 40}px)`, transformOrigin: "50% 100%" }}>{el.items[idx - 1]}</div> : null}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fs, true), opacity: clamp01(l / 3), transform: `rotateX(${(1 - e) * 80}deg) translateY(${(1 - e) * -40}px)`, transformOrigin: "50% 0%" }}>{el.items[idx]}</div>
      </div>
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 18 }}>
        {el.items.map((_, i) => <div key={i} style={{ width: i === idx ? 70 : 26, height: 26, borderRadius: 13, background: i === idx ? BRAND.lime : i < idx ? "#EFEDE0" : "rgba(239,237,224,0.35)", border: "5px solid #0B0F0A", boxShadow: "0 6px 8px rgba(0,0,0,0.5)" }} />)}
      </div>
    </div>
  );
};
