import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K9 (il vasto mediale obliquo).
   `searchbar` = barra di ricerca che si scrive da sola, con il suggerimento che scende sotto · `lensclip` = DIETRO Daniele una lente
   d'ingrandimento con dentro uno spezzone VERO (le gambe della corsa all'indietro) · `settle2` = parola che trema e si ferma («stabilizza»),
   poi viene spinta via dalla seconda · `emg` = schermo con il tracciato dell'attivazione che cresce. */
const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 12, stiffness: 240, mass: 0.7 } });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const PAPER = "#F6F3E8";
const Glass: React.FC<{ s: number; c: string; w: number }> = ({ s, c, w }) => (
  <svg width={s} height={s} viewBox="0 0 60 60" style={{ flex: "none" }}><circle cx={25} cy={25} r={16} fill="none" stroke={c} strokeWidth={w} /><path d="M37 37 L53 53" stroke={c} strokeWidth={w + 1} strokeLinecap="round" /></svg>
);

/* ───────── searchbar: campo di ricerca chiaro (lente a sinistra) dove la domanda si scrive da sola, lettera per lettera, con il cursore
   lime; a `subAt` secondi scende sotto la riga del suggerimento e a `hiAt` l'evidenziatore lime passa dietro `hi` ───────── */
export const SearchBar: React.FC<P<"searchbar">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const CW = 940, FH = 126, e = pop(local, fps), n = Math.max(0, Math.floor(((local - 6) / fps) * (el.cps ?? 11))), done = n >= el.text.length;
  const ls = local - Math.round(el.subAt * fps), lh = local - Math.round(el.hiAt * fps), es = ls < 0 ? 0 : spring({ frame: ls, fps, config: { damping: 13, stiffness: 190, mass: 0.7 } });
  const ft = fit(el.text, CW - 230, 70), fsub = fit(el.sub, CW - 220, 72), i = el.sub.indexOf(el.hi), pre = i < 0 ? el.sub : el.sub.slice(0, i), g = interpolate(lh, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const caret = !done || Math.floor(local / 9) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: (W - CW) / 2, width: CW, top: H * el.y, fontFamily: FONT, opacity: Math.min(clamp01(local / 3), el.hardOut ? 1 : out8(local, durF)) }}>
      <div style={{ height: FH, borderRadius: FH / 2, background: PAPER, border: "5px solid #0B0F0A", boxShadow: "0 22px 40px rgba(0,0,0,0.55), 0 4px 10px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", padding: "0 40px 0 34px", gap: 22, transform: `translateY(${(1 - e) * 40}px) scale(${0.86 + 0.14 * e})` }}>
        <Glass s={66} c="#3E8E00" w={7} />
        <span style={{ fontWeight: 800, fontSize: ft, lineHeight: 1, color: INK, whiteSpace: "nowrap" }}>{el.text.slice(0, n)}</span>
        <span style={{ width: 7, height: ft * 0.95, marginLeft: -12, borderRadius: 3, background: "#3E8E00", opacity: caret ? 1 : 0 }} />
      </div>
      {ls >= 0 ? (
        <div style={{ marginTop: 14, marginLeft: 34, width: CW - 68, height: 116, borderRadius: 30, background: PAPER, border: "5px solid #0B0F0A", boxShadow: "0 20px 34px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", padding: "0 34px", gap: 20, opacity: clamp01(ls / 3), transform: `translateY(${(1 - es) * -46}px) scaleY(${0.6 + 0.4 * es})`, transformOrigin: "center top" }}>
          <Glass s={50} c="#8C917F" w={6} />
          <span style={{ fontWeight: 900, fontSize: fsub, lineHeight: 1, color: INK, whiteSpace: "pre" }}>{pre}</span>
          {i >= 0 ? (
            <span style={{ position: "relative", display: "inline-block", marginLeft: -20 }}>
              <span style={{ position: "absolute", left: -10, right: -12, top: "2%", bottom: "-2%", background: BRAND.lime, borderRadius: "10px 16px 12px 18px", transform: `rotate(-0.8deg) scaleX(${g})`, transformOrigin: "left center" }} />
              <span style={{ position: "relative", fontWeight: 900, fontSize: fsub, lineHeight: 1, color: INK, whiteSpace: "pre" }}>{el.hi}</span>
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

/* ───────── lensclip: dietro la persona (scontorno a grandezza piena) una lente d'ingrandimento con il manico: dentro, lo spezzone vero che
   va. Entra con un rimbalzo e dondola appena. Sul petto riga piccola (subito) e nome lime su una o due righe (cue 0) ───────── */
export const LensClip: React.FC<P<"lensclip">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l1 = local - cueF(el, 0, fps, 1.2), rows = el.big.split("|"), fs = Math.min(...rows.map((t) => fit(t, 920, 124)));
  const LIN = 5, li = local - LIN, e = li < 0 ? 0 : spring({ frame: li, fps, config: { damping: 10, stiffness: 150, mass: 0.8 } }), R = el.r, D = R * 2, RIM = 16, left = el.cx < 0.5;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.6) 0%, rgba(6,10,6,0.44) 55%, rgba(6,10,6,0.24) 100%)", opacity: k }} />
      <div style={{ position: "absolute", left: W * el.cx - R, top: H * el.cy - R, width: D, height: D, opacity: k * clamp01(li / 2), transform: `scale(${0.2 + 0.8 * e}) rotate(${(1 - e) * (left ? -30 : 30) + Math.sin(local * 0.07) * 1.6}deg)` }}>
        <div style={{ position: "absolute", left: R - 22, top: D - 26, width: 44, height: R * 1.25, borderRadius: 22, background: "linear-gradient(90deg, #171C16, #343B31 45%, #10140F)", boxShadow: "0 18px 26px rgba(0,0,0,0.6)", transformOrigin: "50% -" + (R - 26) + "px", transform: `rotate(${left ? 38 : -38}deg)` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: R, background: PAPER, boxShadow: "0 26px 44px rgba(0,0,0,0.62), 0 4px 10px rgba(0,0,0,0.45)" }} />
        <div style={{ position: "absolute", left: RIM, top: RIM, width: D - RIM * 2, height: D - RIM * 2, borderRadius: R, overflow: "hidden", background: "#0B0F0A" }}>
          <Sequence from={start + LIN} layout="none">
            <OffthreadVideo muted src={staticFile(el.clip)} style={{ position: "absolute", left: 0, top: 0, width: D - RIM * 2, height: D - RIM * 2, objectFit: "cover", filter: GRADE }} />
          </Sequence>
          <div style={{ position: "absolute", inset: 0, borderRadius: R, background: "radial-gradient(90% 90% at 28% 20%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.06) 34%, rgba(255,255,255,0) 52%)", boxShadow: "inset 0 0 34px rgba(0,0,0,0.55)" }} />
        </div>
      </div>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: k }}>
        <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local - 6) }}>{el.small}</div>
        {rows.map((t, i) => <div key={i} style={{ marginTop: i ? 4 : 10, textAlign: "center", ...BIG(fs, true), ...slam(l1 - i * 4, fps, 0.5) }}>{t}</div>)}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── settle2: riga piccola (cue 0), poi due coppie «parola grande | riga sotto», una alla volta. La prima (cue 1) arriva tremando e
   si ferma di colpo, con la riga lime sotto che si mette in piano; la seconda (cue 2) entra da destra e la spinge via ───────── */
export const Settle2: React.FC<P<"settle2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), la = local - cueF(el, 1, fps, 1.6), lb = local - cueF(el, 2, fps, 4), [a1, a2 = ""] = el.a.split("|"), [b1, b2 = ""] = el.b.split("|");
  const fs = Math.min(fit(a1, 900, 132), fit(b1, 900, 132)), f2 = Math.min(fit(a2 || "x", 860, 76), fit(b2 || "x", 860, 76)), RH = fs + f2 + 34;
  const dec = Math.exp(-Math.max(0, la) / 7), wob = Math.cos(la * 1.15) * dec, eb = lb < 0 ? 0 : spring({ frame: lb, fps, config: { damping: 13, stiffness: 170, mass: 0.7 } });
  const pair = (t1: string, t2: string, lime: boolean, bar: number, tilt: number) => (
    <>
      <div style={{ textAlign: "center", ...BIG(fs, lime) }}>{t1}</div>
      <div style={{ margin: "10px auto 0", width: 620, height: 10, borderRadius: 5, background: BRAND.lime, boxShadow: "0 5px 0 rgba(11,15,10,0.9), 0 10px 18px rgba(0,0,0,0.6)", transform: `rotate(${tilt}deg) scaleX(${bar})` }} />
      <div style={{ marginTop: 12, textAlign: "center", fontWeight: 800, fontSize: f2, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), whiteSpace: "nowrap" }}>{t2}</div>
    </>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: RH, marginTop: 12 }}>
        {la >= 0 && eb < 0.999 ? (
          <div style={{ position: "absolute", left: 0, width: W, top: 0, opacity: clamp01(la / 3) * (1 - eb), transform: `translateX(${wob * 26 - eb * 420}px) rotate(${wob * 5}deg)` }}>{pair(a1, a2, true, clamp01(la / 8), wob * 7)}</div>
        ) : null}
        {lb >= 0 ? (
          <div style={{ position: "absolute", left: 0, width: W, top: 0, opacity: clamp01(lb / 3), transform: `translateX(${(1 - eb) * 520}px)` }}>{pair(b1, b2, true, clamp01((lb - 4) / 8), 0)}</div>
        ) : null}
      </div>
    </div>
  );
};

/* ───────── emg: riga piccola (subito), sotto uno schermo scuro con il tracciato dell'attivazione che scorre: quasi piatto all'inizio, a
   cue 0 i picchi crescono e arriva la parola lime; a `tagAt` secondi la parola si ribalta nella seconda ───────── */
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
export const Emg: React.FC<P<"emg">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 2), lt = local - Math.round(el.tagAt * fps), MW = 900, MH = 170, N = 150, amp = 0.16 + 0.84 * (l0 < 0 ? 0 : spring({ frame: l0, fps, config: { damping: 16, stiffness: 60, mass: 1 } }));
  const fb = Math.min(fit(el.big, 900, 112), fit(el.tag, 900, 112)), e = pop(local, fps), flip = lt < 0 ? 0 : spring({ frame: lt, fps, config: { damping: 14, stiffness: 200, mass: 0.6 } });
  const pts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const s = i + local * 2, burst = 0.28 + 0.72 * Math.pow(Math.max(0, Math.sin(s * 0.055)), 2), v = (rnd(s) - 0.5) * 2 * burst * amp * (i % 2 ? 1 : -1) * (0.55 + 0.45 * rnd(s + 7));
    pts.push(`${((i / N) * (MW - 40) + 20).toFixed(1)},${(MH / 2 + v * (MH / 2 - 18)).toFixed(1)}`);
  }
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local - 3) }}>{el.small}</div>
      <div style={{ margin: "14px auto 0", width: MW, height: MH, borderRadius: 30, background: "linear-gradient(180deg, rgba(10,16,9,0.94), rgba(5,9,5,0.94))", border: "4px solid rgba(244,241,229,0.9)", boxShadow: "0 24px 40px rgba(0,0,0,0.55), inset 0 0 40px rgba(149,255,0,0.08)", overflow: "hidden", opacity: clamp01(local / 3), transform: `scale(${0.9 + 0.1 * e})` }}>
        <svg width={MW} height={MH} viewBox={`0 0 ${MW} ${MH}`}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => <line key={i} x1={i * 100 - ((local * 2 * (MW - 40)) / N) % 100} y1={0} x2={i * 100 - ((local * 2 * (MW - 40)) / N) % 100} y2={MH} stroke="rgba(244,241,229,0.09)" strokeWidth={2} />)}
          <line x1={0} y1={MH / 2} x2={MW} y2={MH / 2} stroke="rgba(244,241,229,0.16)" strokeWidth={2} />
          <polyline points={pts.join(" ")} fill="none" stroke={BRAND.lime} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ position: "relative", height: fb, marginTop: 16 }}>
        {l0 >= 0 && flip < 0.999 ? <div style={{ position: "absolute", left: 0, width: W, textAlign: "center", ...BIG(fb, true), opacity: clamp01(l0 / 3) * (1 - flip), transform: `scale(${1 + (1 - pop(l0, fps)) * 0.4}) translateY(${-flip * 50}px)` }}>{el.big}</div> : null}
        {lt >= 0 ? <div style={{ position: "absolute", left: 0, width: W, textAlign: "center", ...BIG(fb, true), opacity: clamp01(lt / 3), transform: `translateY(${(1 - flip) * 60}px)` }}>{el.tag}</div> : null}
      </div>
    </div>
  );
};
