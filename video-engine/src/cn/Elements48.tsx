import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · aperture che NOMINANO l'argomento (Ross 6/12: ogni reel deve spiegare il concetto dall'inizio) e grafiche prese dalle dieci
   reference del 6/12 (`video-editing/reference/dieci-effetti-ross-6-12.md`).
   `hilite` = evidenziatore (reference n. 4): due righe chiare, poi un colpo di evidenziatore lime passa DIETRO la seconda, da destra a
   sinistra (all'indietro), e la scritta sopra diventa scura · `notecard` = nota del telefono (n. 5): scheda crema con la frase che si
   digita da sola e l'evidenziatore sull'ultima parola · `chatpair` = messaggi (n. 6): due fumetti che arrivano uno dopo l'altro, con i
   tre puntini prima del secondo · `covertitle` = copertina di rivista (n. 8): titolo enorme DIETRO la testa di Daniele scontornato. */

const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const BIG = (fs: number): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.white, textShadow: EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ───────── hilite: a cue 0 entrano le due righe chiare (`a` più piccola, `b` grande); a `hiAt` secondi l'evidenziatore lime attraversa
   `b` da destra a sinistra in un terzo di secondo: dove è passato la scritta è scura sul lime (si legge come un tratto di pennarello vero:
   bordi irregolari, un filo storto). La riga è lime SOLO da quando Daniele la dice ───────── */
export const Hilite: React.FC<P<"hilite">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), lh = local - Math.round(el.hiAt * fps), fa = fit(el.a || "x", 880, 84), fb = fit(el.b, el.a ? 820 : 900, 124), tw = em(el.b) * fb, PAD = 30, BW = tw + PAD * 2;
  const g = interpolate(lh, [0, 10], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), kick = lh >= 10 ? 1 + (1 - pop(lh - 10, fps)) * 0.06 : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {el.a ? <div style={{ textAlign: "center", marginBottom: 12, ...BIG(fa), color: "#F1EFE2", ...slam(l0, fps, 0.3) }}>{el.a}</div> : null}
      <div style={{ position: "relative", height: fb + 22, opacity: clamp01((l0 - 3) / 3), transform: `scale(${(1 + (1 - pop(l0 - 3, fps)) * 0.4) * kick})` }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 11, textAlign: "center", ...BIG(fb) }}>{el.b}</div>
        {g > 0 ? (
          <>
            <div style={{ position: "absolute", left: (W - BW) / 2 + (el.ltr ? 0 : BW * (1 - g)), width: BW * g, top: 4, height: fb + 14, background: BRAND.lime, borderRadius: "14px 26px 18px 30px / 22px 14px 26px 12px", transform: "rotate(-1.4deg)", boxShadow: "0 8px 16px rgba(0,0,0,0.45), 0 0 34px rgba(149,255,0,0.35)" }} />
            <div style={{ position: "absolute", left: 0, width: W, top: 11, textAlign: "center", fontWeight: 900, fontSize: fb, lineHeight: 1, color: INK, whiteSpace: "nowrap", clipPath: el.ltr ? `inset(-20px ${W - (W - BW) / 2 - BW * g}px -20px 0)` : `inset(-20px 0 -20px ${(W - BW) / 2 + BW * (1 - g)}px)` }}>{el.b}</div>
          </>
        ) : null}
      </div>
    </div>
  );
};

const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });

/* ───────── notecard: scheda crema con gli angoli tondi e l'ombra (una nota del telefono, senza scritte finte: solo tre pallini in alto).
   A cue 0 entra e si digita la riga `a`, lettera per lettera, con il cursore lime; a cue 1 si digita `b`; a cue 2 l'evidenziatore lime
   passa dietro `hi` (le ultime parole di `b`). Testo scuro, minuscolo: è una nota, non un titolo ───────── */
export const NoteCard: React.FC<P<"notecard">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.6), l2 = local - cueF(el, 2, fps, 2.6), CW = 900, fs = Math.min(fit(el.a, CW - 60, 82), fit(el.b, CW - 60, 82)), LH = Math.round(fs * 1.2);
  const na = Math.max(0, Math.floor((l0 - 4) * 1.7)), nb = Math.max(0, Math.floor(l1 * 1.7)), e = pop(l0, fps), cut = el.b.length - el.hi.length, g = interpolate(l2, [0, 8], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const cur = (on: boolean) => (on && Math.floor(local / 8) % 2 === 0 ? <span style={{ display: "inline-block", width: 7, height: fs * 0.86, marginLeft: 5, background: "#5FA800", verticalAlign: "-0.08em", borderRadius: 3 }} /> : null);
  const TXT: React.CSSProperties = { fontWeight: 800, fontSize: fs, lineHeight: `${LH}px`, height: LH, color: INK, whiteSpace: "nowrap", letterSpacing: "-0.005em" };
  const tb = el.b.slice(0, Math.min(nb, cut)), th = nb > cut ? el.b.slice(cut, nb) : "";
  return (
    <div style={{ position: "absolute", left: (W - CW) / 2, width: CW, top: H * el.y, fontFamily: FONT, opacity: Math.min(clamp01(l0 / 3), out8(local, durF)), transform: `translateY(${(1 - e) * 60}px) rotate(${(1 - e) * -3 - 1}deg)` }}>
      <div style={{ background: "#F6F3E8", borderRadius: 30, padding: "22px 46px 30px", boxShadow: "0 26px 44px rgba(0,0,0,0.55), 0 4px 10px rgba(0,0,0,0.4)" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>{["#5FA800", "#C9C5B4", "#C9C5B4"].map((c, i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}</div>
        <div style={TXT}>{el.a.slice(0, na)}{cur(l1 < 0)}</div>
        <div style={TXT}>
          {tb}
          {th ? <span style={{ position: "relative", display: "inline-block" }}><span style={{ position: "absolute", left: -8, right: -10, top: LH * 0.1, bottom: LH * 0.06, background: BRAND.lime, borderRadius: "10px 16px 12px 18px", transform: `rotate(-1deg) scaleX(${g})`, transformOrigin: "left center" }} /><span style={{ position: "relative" }}>{th}</span></span> : null}
          {cur(l1 >= 0 && l2 < 0)}
        </div>
      </div>
    </div>
  );
};

/* ───────── chatpair: riga piccola (cue 0); a cue 1 da sinistra arriva il fumetto crema con `a`; subito dopo, a destra, il fumetto lime
   con i tre puntini che ballano («sta scrivendo»), che a cue 2 diventa `b`. Testo scuro dentro i fumetti; lime solo su quello detto ───────── */
export const ChatPair: React.FC<P<"chatpair">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.2), l2 = local - cueF(el, 2, fps, 2.4), fs = Math.min(fit(el.a, 560, 84), fit(el.b, 560, 84)), BH = fs + 44, ld = l1 - 9;
  const bub = (side: number, bg: string, l: number, child: React.ReactNode, w?: number): React.ReactNode => {
    const e = pop(l, fps);
    return (
      <div style={{ display: "flex", justifyContent: side < 0 ? "flex-start" : "flex-end", height: BH, marginTop: 14, padding: "0 70px" }}>
        <div style={{ height: BH, minWidth: w, boxSizing: "border-box", padding: "0 44px", display: "flex", alignItems: "center", justifyContent: "center", background: bg, borderRadius: side < 0 ? `${BH / 2}px ${BH / 2}px ${BH / 2}px 16px` : `${BH / 2}px ${BH / 2}px 16px ${BH / 2}px`, boxShadow: "0 16px 28px rgba(0,0,0,0.5), 0 3px 8px rgba(0,0,0,0.4)", opacity: clamp01(l / 3), transform: `translateX(${side * (1 - e) * 90}px) scale(${0.7 + 0.3 * e})`, transformOrigin: side < 0 ? "0% 100%" : "100% 100%", fontWeight: 900, fontSize: fs, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap" }}>{child}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", textTransform: "uppercase", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      {l1 >= 0 ? bub(-1, "#F6F3E8", l1, el.a) : <div style={{ height: BH, marginTop: 14 }} />}
      {l2 >= 0 ? bub(1, BRAND.lime, l2, el.b) : ld >= 0 ? bub(1, "#DCD8C6", ld, <div style={{ display: "flex", gap: 14 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 20, height: 20, borderRadius: 10, background: "#5B6052", transform: `translateY(${Math.sin(local * 0.5 - i * 0.9) * 7}px)` }} />)}</div>, 150) : null}
    </div>
  );
};

/* ───────── covertitle: DIETRO la persona (scontorno a grandezza piena) un titolo da copertina: la parola `title` enorme, da bordo a bordo,
   all'altezza della fronte (la testa ne copre il centro in basso, le lettere restano leggibili sopra e ai lati), che sale da dietro le
   spalle lettera per lettera; sotto il titolo un filetto. Lo sfondo si scurisce. Davanti, sul petto (`y`): la stessa parola in piccolo
   NON serve (si legge dietro: il titolo SCORRE piano di lato, così ogni lettera esce da dietro la testa); c'è `b`, che entra spenta e diventa lime a `bAt` secondi, quando il titolo torna chiaro ───────── */
export const CoverTitle: React.FC<P<"covertitle">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.2), lb = local - Math.round(el.bAt * fps), fs = fit(el.title, 860, 260), fb = fit(el.b, 900, 112), on = lb < 0, drift = interpolate(local, [0, durF], [150, -150], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.78) 0%, rgba(6,10,6,0.56) 50%, rgba(6,10,6,0.3) 100%)", opacity: k }} />
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.ty, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: fs, lineHeight: 1, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: "-0.01em", opacity: k, transform: `translateX(${drift}px)` }}>
        {el.title.split("").map((ch, i) => { const li = l0 - i * 1.2, e = li < 0 ? 0 : spring({ frame: li, fps, config: { damping: 14, stiffness: 170, mass: 0.7 } }); return <span key={i} style={{ display: "inline-block", color: on ? BRAND.lime : "#EFEDE0", textShadow: on ? "0 0 50px rgba(149,255,0,0.45), 0 10px 22px rgba(0,0,0,0.5)" : "0 10px 22px rgba(0,0,0,0.5)", opacity: clamp01(li / 3), transform: `translateY(${(1 - e) * 170}px)` }}>{ch}</span>; })}
        <div style={{ margin: "14px auto 0", height: 9, borderRadius: 5, background: on ? BRAND.lime : "#EFEDE0", width: 860 * interpolate(l0, [8, 22], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }) }} />
      </div>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", fontFamily: FONT, textTransform: "uppercase", opacity: k * clamp01((l0 - 6) / 4), transform: `translateY(${(1 - clamp01((l0 - 6) / 5)) * 16}px) scale(${lb >= 0 ? 1 + (1 - pop(lb, fps)) * 0.14 : 1})` }}>
        <span style={{ ...BIG(fb), color: lb >= 0 ? BRAND.lime : "#DAD9CB", textShadow: lb >= 0 ? `${EDGE}, 0 0 44px rgba(149,255,0,0.4)` : EDGE }}>{el.b}</span>
      </div>
    </AbsoluteFill>
  );
};
