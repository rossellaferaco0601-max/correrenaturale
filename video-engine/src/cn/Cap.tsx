import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { BRAND } from "./types";
import { KIT } from "./Elements57";

/* Serie LC · reel «Leggi la caption» (Ross 21/12, da una reference che spiega il formato): un video muto di circa 7 secondi che gira
   in ciclo, un titolo a schermo con il gancio e la promessa, e tutto il contenuto nella didascalia (lista, errori da evitare,
   consigli, guida passo passo, check-list, domande e risposte, miti da sfatare) con l'invito all'azione.
   · sotto c'è un video di Daniele dalla cartella Drive di Ross: solo tratti senza scritte e in cui non parla (scripts/cap_bg.py);
   · il titolo c'è TUTTO dal fotogramma 0 e resta fino alla fine (il reel riparte da capo senza salti di scritte): due righe bianche,
     la riga chiave nel riquadro lime, la promessa in corsivo; si muovono solo il riquadro (un respiro) e il cartellino;
   · il cartellino «Leggi la caption» sta su carta, con la freccia verso la didascalia; mai nella colonna dei comandi di Instagram;
   · blocco in alto o in basso secondo dove sta Daniele (`pos`): il volto resta sempre libero; scritte da 64 px in su, sotto i
     220 px dall'alto e sopra i 1640 px; niente logo (solo in copertina), niente sottotitoli (non c'è parlato), niente musica. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400"], subsets: ["latin"] });

const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const SHADOW = "0 3px 0 rgba(24,31,34,0.55), 0 6px 22px rgba(0,0,0,0.6)";

export type CapProps = {
  bg: string;
  lines: string[];        // gancio, righe bianche
  box: string;            // riga chiave nel riquadro lime
  sub: string;            // promessa, in corsivo
  pos: "alto" | "basso";  // dove sta il blocco del titolo
  top?: number;           // y del blocco (se serve spostarlo)
  tagY?: number;          // y del cartellino «Leggi la caption»
  tagX?: number;          // centro del cartellino
  veil?: number;          // forza del velo (0-1)
};

const fit = (s: string, max: number, px: number) => Math.min(px, Math.floor(max / (s.length * 0.47)));

export const Cap: React.FC<CapProps> = ({ bg, lines, box, sub, pos, top, tagY, tagX, veil = 1 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const size = Math.min(...lines.map((l) => fit(l, 980, 112)));
  const boxSize = fit(box, 900, 96);
  const blockH = lines.length * size + boxSize + 34 + 86;
  const y0 = top ?? (pos === "alto" ? 236 : 1464 - blockH);
  // il riquadro lime «respira» una volta al secondo e mezzo; nel primo e nell'ultimo mezzo secondo sta fermo (giunzione del ciclo pulita)
  const edge = Math.min(1, t / 0.5, (durationInFrames / fps - t) / 0.5);
  const breath = 1 + 0.035 * edge * Math.max(0, Math.sin((t - 0.5) * Math.PI * 1.3));
  // cartellino: entra con un colpetto a 0,4 s, poi la freccia batte verso il basso
  const k = spring({ frame: frame - Math.round(0.4 * fps), fps, config: { damping: 11, stiffness: 170, mass: 0.6 } });
  const bob = 10 * edge * Math.abs(Math.sin(t * Math.PI * 1.3));
  const ty = tagY ?? 1508;
  const v = (a: number) => `rgba(24,31,34,${(a * veil).toFixed(3)})`;
  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      <OffthreadVideo src={staticFile(bg)} muted style={{ width: 1080, height: 1920 }} />
      {pos === "alto" ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: y0 + blockH + 150, background: `linear-gradient(180deg, ${v(0.45)} 0px, ${v(0.66)} 200px, ${v(0.66)} ${y0 + blockH - 40}px, ${v(0)} ${y0 + blockH + 150}px)` }} />
      ) : (
        <div style={{ position: "absolute", left: 0, top: y0 - 170, width: 1080, height: 1920 - y0 + 170, background: `linear-gradient(180deg, ${v(0)} 0px, ${v(0.66)} 190px, ${v(0.7)} 100%)` }} />
      )}
      <div style={{ position: "absolute", left: 0, width: 1080, top: y0, textAlign: "center", fontFamily: SAIRA }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: 1, color: BRAND.white, textTransform: "uppercase", textShadow: SHADOW, whiteSpace: "nowrap" }}>{l}</div>
        ))}
        <div style={{ display: "inline-block", marginTop: 12, background: BRAND.lime, color: KIT.ink, fontWeight: 900, fontSize: boxSize, lineHeight: 1, padding: "2px 30px 10px", borderRadius: 14, textTransform: "uppercase", transform: `rotate(-1.5deg) scale(${breath})`, boxShadow: "0 8px 22px rgba(0,0,0,0.4)", whiteSpace: "nowrap" }}>{box}</div>
        <div style={{ marginTop: 22, fontFamily: SERIF, fontStyle: "italic", fontSize: fit(sub, 1900, 70), lineHeight: 1, color: BRAND.white, textShadow: "0 2px 12px rgba(0,0,0,0.75), 0 0 3px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{sub}</div>
      </div>
      {/* cartellino su carta: c'è dal primo fotogramma (a 0,4 s fa solo un colpetto), la freccia indica la didascalia */}
      <div style={{ position: "absolute", left: (tagX ?? 470) - 300, width: 600, top: ty, display: "flex", justifyContent: "center", transform: `rotate(2deg) scale(${0.94 + 0.06 * k})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: KIT.paper, color: KIT.ink, fontFamily: SAIRA, fontWeight: 900, fontSize: 68, lineHeight: 1, padding: "14px 30px 20px 34px", borderRadius: 16, textTransform: "uppercase", boxShadow: "0 10px 26px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
          <span>Leggi la caption</span>
          <svg width={54} height={70} viewBox="0 0 54 70" style={{ transform: `translateY(${bob}px)` }}>
            <path d="M27 6 V56 M8 38 L27 60 L46 38" fill="none" stroke={KIT.green} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
