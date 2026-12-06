import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, clamp01, cueF, fit, em, stroke, out8 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · `stickers` = adesivi che spuntano (reference n. 1 delle dieci del 6/12): fino a tre adesivi fustellati (bordo bianco spesso,
   ombra, un riflesso lucido, un po' storti) che si attaccano uno dopo l'altro sul petto, ognuno alla sua parola (cue 0-2). L'adesivo è
   lime finché è quello appena detto, poi torna crema: il lime resta solo sulla parola del momento. */
export const Stickers: React.FC<P<"stickers">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1.1)), fs = Math.min(...el.items.map((t) => fit(t, 640, 96))), RH = fs + 62, ROT = [-5, 4, -3], DX = [-120, 130, -40];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: RH * el.items.length, fontFamily: FONT, opacity: out8(local, durF) }}>
      {el.items.map((t, i) => {
        const l = ls[i]; if (l < 0) return null;
        const e = spring({ frame: l, fps, config: { damping: 9, stiffness: 240, mass: 0.6 } }), last = ls.every((x, j) => j <= i || x < 0), bw = em(t) * fs + 76;
        return (
          <div key={i} style={{ position: "absolute", left: (W - bw) / 2 + DX[i % 3], top: i * (RH - 14), width: bw, height: fs + 44, opacity: clamp01(l / 2), transform: `rotate(${ROT[i % 3] + (1 - e) * (i % 2 ? 14 : -14)}deg) scale(${0.3 + 0.7 * e})`, filter: "drop-shadow(0 12px 14px rgba(0,0,0,0.55))" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: "#FFFFFF" }} />
            <div style={{ position: "absolute", inset: 9, borderRadius: 18, background: last ? BRAND.lime : "#F1EEDF", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {t}
              <div style={{ position: "absolute", left: -40, top: -30, width: "70%", height: "75%", background: "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 60%)", transform: "rotate(-8deg)" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* `typeback` = una riga grande che si scrive da sola, lettera per lettera, con il cursore lime. Con `rev` le lettere compaiono dall'ULTIMA
   alla prima (la parola si scrive «all'indietro») e a `hiAt` secondi, quando Daniele la dice, la riga diventa lime con un colpo di scala.
   `hardOut` = esce sullo stacco. */
export const TypeBack: React.FC<P<"typeback">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.15), T = el.text.toUpperCase(), n = Math.max(0, Math.min(T.length, Math.floor(l0 * (el.cps ?? 26) / fps))), fs = fit(el.text, 900, 124), lh = el.hiAt !== undefined ? local - Math.round(el.hiAt * fps) : -1, on = lh >= 0;
  const k = on ? 1 + (1 - spring({ frame: lh, fps, config: { damping: 12, stiffness: 260, mass: 0.6 } })) * 0.16 : 1, caret = n < T.length || Math.floor(local / 8) % 2 === 0;
  const CAR = <span style={{ display: "inline-block", width: 12, height: fs * 0.82, margin: "0 6px", background: BRAND.lime, borderRadius: 4, verticalAlign: "-0.06em", opacity: caret && !on ? 1 : 0, boxShadow: "0 0 18px rgba(149,255,0,0.7)" }} />;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: on ? BRAND.lime : BRAND.white, textShadow: on ? `${EDGE}, 0 0 44px rgba(149,255,0,0.4)` : EDGE, ...stroke(Math.max(6, fs * 0.05)), opacity: el.hardOut ? 1 : out8(local, durF), transform: `scale(${k})` }}>
      {el.rev ? <><span style={{ opacity: 0 }}>{T.slice(0, T.length - n)}</span>{CAR}<span>{T.slice(T.length - n)}</span></> : <><span>{T.slice(0, n)}</span>{CAR}<span style={{ opacity: 0 }}>{T.slice(n)}</span></>}
    </div>
  );
};
