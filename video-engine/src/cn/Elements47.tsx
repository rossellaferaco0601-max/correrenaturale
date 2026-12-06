import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, CREAM, GRADE, Vignette, clamp01, cueF, fit, stroke, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Scene DIETRO la persona fatte con ELEMENTI VERI (Ross 6/12: «trova il modo di inserire elementi veri, reali e animati»; niente più
   tracciati a linee piatte dietro Daniele). Reference: `video-editing/reference/dieci-effetti-ross-6-12.md`.
   `fanclips` = foto a ventaglio (reference n. 10): schede con SPEZZONI VERI del video che si aprono da dietro la testa. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });

/* posti delle schede attorno alla testa (centro in frazioni del fotogramma, larghezza in px, rotazione): due in alto ai lati della testa,
   due più in basso che spuntano da dietro le spalle */
const SLOTS = [
  { cx: 0.165, cy: 0.158, w: 318, rot: -7 },
  { cx: 0.835, cy: 0.158, w: 318, rot: 7 },
  { cx: 0.115, cy: 0.392, w: 262, rot: 9 },
  { cx: 0.885, cy: 0.392, w: 262, rot: -9 },
];
const AR = 1.36;   // altezza / larghezza della scheda

/* ───────── fanclips: DIETRO la persona (scontorno a grandezza piena) fino a quattro schede con il bordo crema e l'ombra, ognuna con uno
   spezzone VERO del video (file piccoli GIÀ ritagliati 480x652 in `clips`: mai il sorgente intero, che il render copierebbe sul disco). Partono
   tutte da dietro la testa e si aprono a ventaglio una dopo l'altra, poi galleggiano appena. Lo sfondo si scurisce un po'. Davanti, sul
   petto (`y`): riga piccola (cue 0) e parola lime (cue 1). `hardOut` = esce sullo stacco ───────── */
export const FanClips: React.FC<P<"fanclips">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 2), fs = fit(el.big, 900, 128);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,6,0.66) 0%, rgba(6,10,6,0.5) 55%, rgba(6,10,6,0.28) 100%)", opacity: k }} />
      {el.clips.slice(0, SLOTS.length).map((c, i) => {
        const s = SLOTS[i], li = local - 3 - i * 5; if (li < 0) return null;
        const e = spring({ frame: li, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } }), cw = s.w, chh = s.w * AR;
        const x = W * (0.5 + (s.cx - 0.5) * e) - cw / 2, y = H * (0.24 + (s.cy - 0.24) * e) - chh / 2 + Math.sin(local * 0.09 + i * 1.7) * 7, rot = s.rot * e + Math.sin(local * 0.07 + i) * 1.2;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: cw, height: chh, borderRadius: 30, border: `11px solid ${CREAM}`, boxSizing: "border-box", overflow: "hidden", background: "#0B0F0A", boxShadow: "0 26px 46px rgba(0,0,0,0.6), 0 4px 10px rgba(0,0,0,0.5)", transform: `rotate(${rot}deg) scale(${0.35 + 0.65 * e})`, opacity: k * clamp01(li / 3) }}>
            <Sequence from={start + 3 + i * 5} layout="none">
              <OffthreadVideo muted playbackRate={0.7} src={staticFile(c)} style={{ position: "absolute", left: -11, top: -11, width: cw, height: chh, objectFit: "cover", filter: GRADE }} />
            </Sequence>
          </div>
        );
      })}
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
