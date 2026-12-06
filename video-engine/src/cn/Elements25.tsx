import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J6 (correre presto e il sonno; sessioni intense al mattino).
   `slice` = riga piccola, riga grande e una seconda riga che viene TAGLIATA in diagonale (le due metà si staccano) ·
   `hoursbar` = fila di blocchi (le ore): gli ultimi si svuotano · `rings2` = due anelli che si scaricano, ognuno con la sua parola ·
   `capped` = barra che corre e sbatte contro un limite · `flame` = fiamma che non riesce a salire + scritta che cambia ·
   `winter` = buio e neve DIETRO Daniele (scontorno a grandezza piena) + tre scritte in fila sul petto. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── slice: riga piccola (subito), riga grande (cue 0), riga lime (cue 1) che 8 fotogrammi dopo viene tagliata in diagonale ───────── */
export const Slice: React.FC<P<"slice">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.5), l1 = local - cueF(el, 1, fps, 1.4), fa = fit(el.a, 900, 104), fb = fit(el.b, 900, 124), bw = em(el.b) * fb, lc = l1 - 8;
  const cut = interpolate(lc, [0, 4], [0, 1], CL), apart = soft(lc - 3, fps) * (lc >= 3 ? 1 : 0), hgt = fb * 1.12, pad = 60;
  const half = (clip: string, dx: number, dy: number, rot: number) => (
    <div style={{ position: "absolute", left: (W - bw) / 2 - pad, top: 0, width: bw + pad * 2, height: hgt + 40, clipPath: clip, transform: `translate(${dx * apart}px, ${dy * apart}px) rotate(${rot * apart}deg)` }}>
      <div style={{ position: "absolute", left: pad, top: 14, ...BIG(fb, true) }}>{el.b}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      {el.small ? <div style={{ marginBottom: 10, ...SMALL(serif), ...rise(local) }}>{el.small}</div> : null}
      <div style={{ ...BIG(fa, false), ...slam(l0, fps, 0.35) }}>{el.a}</div>
      <div style={{ position: "relative", height: hgt + 40, marginTop: -8, ...slam(l1, fps, 0.4) }}>
        {half("polygon(0 0, 60% 0, 40% 100%, 0 100%)", -12, -9, -1.5)}
        {half("polygon(60% 0, 100% 0, 100% 100%, 40% 100%)", 12, 9, 1.5)}
        {/* la lama: una riga chiara che attraversa in diagonale e sparisce */}
        <svg width={W} height={hgt + 40} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: lc >= 0 ? 1 - clamp01((lc - 5) / 5) : 0 }}>
          {(() => { const x1 = (W - bw) / 2 - pad + (bw + pad * 2) * 0.6 + 26, y1 = -26, x2 = (W - bw) / 2 - pad + (bw + pad * 2) * 0.4 - 26, y2 = hgt + 66; return <path d={`M${x1} ${y1} L${x1 + (x2 - x1) * cut} ${y1 + (y2 - y1) * cut}`} stroke={BRAND.white} strokeWidth={10} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 14px rgba(255,255,255,0.9))" }} />; })()}
        </svg>
      </div>
    </div>
  );
};

/* ───────── hoursbar: fila di blocchi pieni; da cue 0 gli ultimi `lose` si svuotano uno alla volta; cue 1 = scritta sotto ───────── */
export const HoursBar: React.FC<P<"hoursbar">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), l1 = local - cueF(el, 1, fps, 1.4), N = el.n ?? 8, lose = el.lose ?? 3, B = 88, gap = 14, x0 = (W - (N * B + (N - 1) * gap)) / 2, fs = fit(el.big, 900, 100);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: B }}>
        {Array.from({ length: N }, (_, i) => {
          const inn = pop(local - i * 1.5, fps), gi = i - (N - lose), lg = gi >= 0 ? local - c0 - (lose - 1 - gi) * 6 : -1, gone = gi >= 0 ? clamp01(lg / 6) : 0, shake = gi >= 0 && lg >= 0 && lg < 6 ? Math.sin(lg * 2.4) * 6 : 0;
          return (
            <div key={i} style={{ position: "absolute", left: x0 + i * (B + gap) + shake, top: gone * 10, width: B, height: B, borderRadius: 22, background: gone > 0.5 ? "rgba(11,15,10,0.7)" : BRAND.lime, border: `6px ${gone > 0.5 ? "dashed" : "solid"} ${gone > 0.5 ? CREAM : INK}`, boxSizing: "border-box", boxShadow: `0 8px 14px rgba(0,0,0,0.55)${gone > 0.5 ? "" : ", 0 0 18px rgba(149,255,0,0.45)"}`, opacity: clamp01((local - i * 1.5) / 3) * (gone > 0.5 ? 0.75 : 1), transform: `scale(${inn * (1 - 0.08 * gone)})` }}>
              {/* luna dentro ogni blocco */}
              <svg viewBox="0 0 100 100" width={B - 12} height={B - 12} style={{ position: "absolute", left: 0, top: 0, opacity: gone > 0.5 ? 0.25 : 1 }}><path d="M60 22 A30 30 0 1 0 80 62 A24 24 0 1 1 60 22 Z" fill={gone > 0.5 ? CREAM : INK} /></svg>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 22, ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};

/* ───────── rings2: riga piccola (cue 0) + due anelli che si scaricano, ognuno sulla sua parola (cue 1, cue 2) ───────── */
export const Rings2: React.FC<P<"rings2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), ls = [local - cueF(el, 1, fps, 1.2), local - cueF(el, 2, fps, 2.4)], D = 128, R = 50, C = 2 * Math.PI * R, fs = Math.min(fit(el.a, 300, 84), fit(el.b, 300, 84));
  const ws = [el.a, el.b].map((t) => D + 18 + em(t) * fs), gap = 44, x0 = (W - (ws[0] + ws[1] + gap)) / 2;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 84 + D, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      {[el.a, el.b].map((t, i) => {
        const l = ls[i], lv = interpolate(l, [0, 22], [1, 0.34], { ...CL, easing: Easing.out(Easing.quad) }), on = l >= 0, x = x0 + (i ? ws[0] + gap : 0), inn = pop(local - 2 - i * 3, fps);
        return (
          <React.Fragment key={i}>
            <svg width={D} height={D} viewBox="0 0 128 128" style={{ position: "absolute", left: x, top: 84, filter: SH, opacity: clamp01((local - 2 - i * 3) / 3), transform: `scale(${inn})` }}>
              <circle cx={64} cy={64} r={R} fill="rgba(11,15,10,0.75)" stroke={INK} strokeWidth={26} />
              <circle cx={64} cy={64} r={R} fill="none" stroke="rgba(244,241,229,0.35)" strokeWidth={15} />
              <circle cx={64} cy={64} r={R} fill="none" stroke={lv < 0.5 ? CORAL : BRAND.lime} strokeWidth={15} strokeLinecap="round" strokeDasharray={`${C * lv} ${C}`} transform="rotate(-90 64 64)" />
              <path d="M64 44 V78 M50 66 L64 80 L78 66" fill="none" stroke={on ? CREAM : "rgba(244,241,229,0)"} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${on ? Math.min(0, -8 + l) : 0})`} />
            </svg>
            <div style={{ position: "absolute", left: x + D + 18, top: 84 + (D - fs) / 2, ...BIG(fs, on), opacity: clamp01((local - 4 - i * 3) / 4) * (on ? 1 : 0.8), transform: `scale(${on ? 1 + (1 - pop(l, fps)) * 0.2 : 1})`, transformOrigin: "0 50%" }}>{t}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ───────── capped: scritta (cue 0); la barra corre, sbatte contro il limite (cue 1) e rimbalza; cue 2 = riga piccola sotto ───────── */
export const Capped: React.FC<P<"capped">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), c1 = cueF(el, 1, fps, 1.2), l1 = local - c1, l2 = local - cueF(el, 2, fps, 2.2), fs = fit(el.big, 900, 104), bw = 820, bh = 56, lim = 0.62;
  const run = interpolate(local, [4, c1], [0.06, lim], { ...CL, easing: Easing.in(Easing.quad) }), bounce = l1 >= 0 ? Math.exp(-l1 / 7) * Math.sin(l1 * 0.9) * 0.07 : 0, push = l1 >= 12 ? 0.012 * Math.max(0, Math.sin((l1 - 12) / 4)) : 0, f = Math.min(lim, run - Math.abs(bounce) + push), hit = l1 >= 0 ? Math.max(0, 1 - l1 / 8) : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...BIG(fs, true), ...slam(l0, fps, 0.35) }}>{el.big}</div>
      <div style={{ position: "relative", margin: "32px auto 0", width: bw, height: bh, opacity: clamp01((local - 2) / 4) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: bh / 2, background: "rgba(11,15,10,0.8)", border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,0.6)", overflow: "hidden" }}>
          <div style={{ width: `${f * 100}%`, height: "100%", borderRadius: bh / 2, background: BRAND.lime, boxShadow: "0 0 20px rgba(149,255,0,0.8)" }} />
        </div>
        {/* il limite: una sbarra che non si passa */}
        <div style={{ position: "absolute", left: bw * lim - 9 + hit * 8, top: -26, width: 18, height: bh + 52, borderRadius: 9, background: CORAL, border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: `0 6px 10px rgba(0,0,0,0.6)${hit > 0 ? `, 0 0 ${30 * hit}px rgba(255,107,74,0.9)` : ""}`, transform: `scaleY(${1 + hit * 0.12})` }} />
      </div>
      <div style={{ marginTop: 30, ...SMALL(serif), ...rise(l2) }}>{el.small}</div>
    </div>
  );
};

/* ───────── flame: fiamma che prova a salire e ricade; riga piccola + scritta che cambia (cue 0 = a, cue 1 = b lime) ───────── */
export const Flame: React.FC<P<"flame">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), c1 = cueF(el, 1, fps, 2.6), second = local >= c1, shown = local >= c0, txt = second ? el.b : el.a, l = local - (second ? c1 : c0), fs = Math.min(fit(el.a, 700, 100), fit(el.b, 700, 100)), FW = 150, FH = 190;
  const tw = Math.max(em(el.a), em(el.b)) * fs, x0 = (W - (FW + 24 + tw)) / 2, tryUp = second ? Math.max(0, Math.sin(Math.min(Math.PI, (local - c1) / 5))) * 0.5 : 0, lvl = 0.6 + 0.035 * Math.sin(local / 2.3) + 0.025 * Math.sin(local / 1.3) + tryUp * 0.7, FLAME = "M50 6 C62 30 86 46 86 78 A36 36 0 0 1 14 78 C14 60 26 52 30 38 C38 48 44 44 50 6 Z";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: FH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={FW} height={FH} viewBox="0 0 100 126" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 3) }}>
        {/* sagoma della fiamma piena, tratteggiata: dove NON arriva */}
        <path d={FLAME} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" opacity={0.55} /><path d={FLAME} fill="none" stroke={CREAM} strokeWidth={3.5} strokeLinejoin="round" strokeDasharray="7 8" opacity={0.75} />
        <g transform={`translate(50 114) scale(${lvl * (1 + 0.05 * Math.sin(local / 1.7))} ${lvl}) translate(-50 -114)`}>
          <path d={FLAME} fill={second ? BRAND.lime : CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M50 58 C58 72 68 80 68 94 A18 18 0 0 1 32 94 C32 84 40 80 50 58 Z" fill={INK} opacity={0.8} />
        </g>
        <path d="M8 122 H92" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M8 122 H92" stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: x0 + FW + 24, top: (FH - 78 - fs) / 2, ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div>
      <div key={second ? 1 : 0} style={{ position: "absolute", left: x0 + FW + 24, top: (FH - 78 - fs) / 2 + 82, ...BIG(fs, second), ...(shown ? slam(l, fps, 0.3) : { opacity: 0 }), transformOrigin: "0 50%" }}>{txt}</div>
    </div>
  );
};

/* ───────── winter: buio e neve DIETRO Daniele (scontorno a grandezza piena); sul petto tre scritte in fila: a (cue 0), b (cue 1), poi sotto b
   la riga c lime (cue 2) e la crocetta su b ───────── */
export const Winter: React.FC<P<"winter">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), clamp01((durF - local) / 8)), c = [0, 1, 2].map((i) => cueF(el, i, fps, 0.5 + i * 1.6)), st = local >= c[1] ? 1 : 0, l2 = local - c[2];
  const fa = fit(el.a, 900, 104), fb = fit(el.b, 860, 96), fc = fit(el.c, 900, 108);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,12,24,0.72) 0%, rgba(8,16,22,0.5) 60%, rgba(8,18,10,0.42) 100%)", opacity: k }} />
      {Array.from({ length: 34 }, (_, i) => { const sp = 5 + (i % 5) * 1.8, x = ((i * 137.5) % W) + Math.sin(local / 16 + i) * 26, y = ((i * 211 + local * sp) % (H * 0.86)), sz = 10 + (i % 4) * 7; return (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz, borderRadius: "50%", background: CREAM, boxShadow: "0 0 10px rgba(244,241,229,0.8)", opacity: k * (0.4 + (i % 3) * 0.25), filter: i % 4 === 0 ? "blur(3px)" : undefined }} />
      ); })}
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        {st === 0 ? (
          <div style={{ ...BIG(fa, false), ...slam(local - c[0], fps, 0.35) }}>{el.a}</div>
        ) : (
          <>
            <div style={{ display: "inline-block", position: "relative", ...BIG(fb, false), ...slam(local - c[1], fps, 0.35) }}>
              <span style={{ opacity: l2 >= 0 ? 0.8 : 1 }}>{el.b}</span>
              {/* riga corallo che la cancella */}
              <div style={{ position: "absolute", left: "-3%", top: "50%", height: 16, marginTop: -6, width: `${106 * interpolate(l2, [0, 7], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) })}%`, background: CORAL, borderRadius: 8, boxShadow: `0 0 0 5px ${INK}`, transform: "rotate(-2deg)", transformOrigin: "0 50%", opacity: l2 >= 0 ? 1 : 0 }} />
            </div>
            <div style={{ marginTop: 10, ...BIG(fc, true), ...(l2 >= 0 ? slam(l2, fps, 0.4) : { opacity: 0 }) }}>{el.c}</div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
