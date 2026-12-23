import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { loadFont as loadHand } from "@remotion/google-fonts/NothingYouCouldDo";
import { KIT } from "./Elements57";

/* Serie LC · reel «Leggi la caption» (Ross 21/12, da una reference che spiega il formato): un video muto di circa 7 secondi che gira
   in ciclo, un titolo a schermo con il gancio e la promessa, e tutto il contenuto nella didascalia (lista, errori da evitare,
   consigli, guida passo passo, check-list, domande e risposte, miti da sfatare) con l'invito all'azione.
   · sotto c'è un video di Daniele dalla cartella Drive di Ross: solo tratti senza scritte e in cui non parla (scripts/cap_bg.py);
   · il titolo c'è TUTTO dal fotogramma 0 e resta fino alla fine (il reel riparte da capo senza salti di scritte): righe bianche,
     la riga chiave nel riquadro, la promessa sotto; si muovono solo il riquadro (un respiro) e il cartellino;
   · GRAFICA DEL BRAND KIT di novembre 2026 (Ross 21/12 sera: «usa le nuove indicazioni su font colori»): titoli in Saira Condensed nero
     maiuscolo, riga chiave nel riquadro verde chiaro #D4FFBA con testo verde scuro #183C09 (come «RISCOPRI IL PIACERE DI [CORRERE]»
     del kit), promessa in Barlow, velo verde scuro, cartellino su carta con il nastro adesivo e la freccia a mano verde #49762E.
     Niente più lime acceso né carattere con le grazie;
   · blocco in alto o in basso secondo dove sta Daniele (`pos`): il volto resta sempre libero; scritte da 64 px in su, sotto i
     220 px dall'alto e sopra i 1640 px; niente logo (solo in copertina), niente sottotitoli (non c'è parlato), niente musica. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadBarlow("italic", { weights: ["500", "600"], subsets: ["latin"] });
loadHand("normal", { weights: ["400"], subsets: ["latin"] });

const SAIRA = "'Saira Condensed', sans-serif";
const BARLOW = "'Barlow', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const SHADOW = "0 3px 0 rgba(14,34,8,0.6), 0 6px 22px rgba(0,0,0,0.6)";
const VEIL = "14,36,8";   // verde scuro del kit, più profondo per reggere il bianco

export type CapProps = {
  bg: string;
  lines: string[];        // gancio, righe bianche
  box: string;            // riga chiave nel riquadro verde chiaro
  sub: string;            // promessa; «|» = a capo
  pos: "alto" | "basso";  // dove sta il blocco del titolo
  top?: number;           // y del blocco (se serve spostarlo)
  tagY?: number | "sotto"; // y del cartellino «Leggi la caption» («sotto» = subito sotto il titolo)
  tagX?: number;          // centro del cartellino
  veil?: number;          // forza del velo (0-1)
  bgY?: number;           // px: il video scende (e si ingrandisce quel tanto che basta) per tenere la testa sotto il titolo
};

const fit = (s: string, max: number, px: number) => Math.min(px, Math.floor(max / (s.length * 0.47)));
const SUB = 64, SUB_LH = 74;

/** riquadro della riga chiave, come nel kit: verde chiaro, testo verde scuro, bordo bianco sottile */
const Box: React.FC<{ text: string; size: number; scale?: number }> = ({ text, size, scale = 1 }) => (
  <div style={{ display: "inline-block", background: KIT.mint, color: KIT.deep, fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1, padding: "2px 28px 10px", border: "4px solid rgba(255,255,255,0.9)", textTransform: "uppercase", transform: `rotate(-1.5deg) scale(${scale})`, boxShadow: "0 8px 22px rgba(0,0,0,0.38)", whiteSpace: "nowrap" }}>{text}</div>
);

export const Cap: React.FC<CapProps> = ({ bg, lines, box, sub, pos, top, tagY, tagX, veil = 1, bgY = 0 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const size = Math.min(...lines.map((l) => fit(l, 980, 112)));
  const boxSize = Math.max(64, fit(box, 900, 96));
  const subs = sub ? sub.split("|") : [];
  const blockH = lines.length * size + boxSize + 34 + 24 + subs.length * SUB_LH;
  const y0 = top ?? (pos === "alto" ? 236 : 1464 - blockH);
  // il riquadro «respira» una volta al secondo e mezzo; nel primo e nell'ultimo mezzo secondo sta fermo (giunzione del ciclo pulita)
  const edge = Math.min(1, t / 0.5, (durationInFrames / fps - t) / 0.5);
  const breath = 1 + 0.035 * edge * Math.max(0, Math.sin((t - 0.5) * Math.PI * 1.3));
  // cartellino: entra con un colpetto a 0,4 s, poi la freccia batte verso il basso
  const k = spring({ frame: frame - Math.round(0.4 * fps), fps, config: { damping: 11, stiffness: 170, mass: 0.6 } });
  const bob = 10 * edge * Math.abs(Math.sin(t * Math.PI * 1.3));
  const ty = tagY === "sotto" ? y0 + blockH + 44 : tagY ?? 1508;
  const v = (a: number) => `rgba(${VEIL},${(a * veil).toFixed(3)})`;
  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      <OffthreadVideo src={staticFile(bg)} muted style={{ width: 1080, height: 1920, transform: `translateY(${bgY}px) scale(${1 + (2 * Math.abs(bgY)) / 1920})` }} />
      {pos === "alto" ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: y0 + blockH + 150, background: `linear-gradient(180deg, ${v(0.5)} 0px, ${v(0.72)} 200px, ${v(0.72)} ${y0 + blockH - 40}px, ${v(0)} ${y0 + blockH + 150}px)` }} />
      ) : (
        <div style={{ position: "absolute", left: 0, top: y0 - 170, width: 1080, height: 1920 - y0 + 170, background: `linear-gradient(180deg, ${v(0)} 0px, ${v(0.72)} 190px, ${v(0.78)} 100%)` }} />
      )}
      <div style={{ position: "absolute", left: 0, width: 1080, top: y0, textAlign: "center", fontFamily: SAIRA }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: 1, color: "#fff", textTransform: "uppercase", textShadow: SHADOW, whiteSpace: "nowrap" }}>{l}</div>
        ))}
        <div style={{ marginTop: 12 }}><Box text={box} size={boxSize} scale={breath} /></div>
        <div style={{ marginTop: 24, fontFamily: BARLOW, fontStyle: "italic", fontWeight: 500, fontSize: SUB, lineHeight: `${SUB_LH}px`, color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.8), 0 0 3px rgba(0,0,0,0.65)", whiteSpace: "nowrap" }}>
          {subs.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
      {/* cartellino su carta con il nastro adesivo: c'è dal primo fotogramma (a 0,4 s fa solo un colpetto), la freccia indica la didascalia */}
      <div style={{ position: "absolute", left: (tagX ?? 470) - 300, width: 600, top: ty, display: "flex", justifyContent: "center", transform: `rotate(2deg) scale(${0.94 + 0.06 * k})` }}>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", color: KIT.ink, fontFamily: SAIRA, fontWeight: 900, fontSize: 68, lineHeight: 1, padding: "16px 30px 20px 34px", borderRadius: 8, textTransform: "uppercase", boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 12px 28px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
          <div style={{ position: "absolute", left: 26, top: -17, width: 112, height: 32, transform: "rotate(-5deg)", backgroundColor: "rgba(212,255,186,0.88)", boxShadow: "0 2px 5px rgba(0,0,0,0.18)" }} />
          <span>Leggi la caption</span>
          <svg width={54} height={70} viewBox="0 0 54 70" style={{ transform: `translateY(${bob}px)` }}>
            <path d="M28 6 C 25 22, 29 38, 27 58 M9 40 C 16 46, 22 53, 27 61 C 32 52, 39 45, 46 38" fill="none" stroke={KIT.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Copertina della serie LC nel formato unico (stesse posizioni di CNCover: occhiello a y 1066, logo a y 1478, tutto dentro il
 *  ritaglio 4:5 della griglia) ma con i segni del brand kit di novembre: occhiello scritto a mano, prima riga bianca, seconda riga
 *  nel riquadro verde chiaro, sfumatura verde scuro. */
export type CapCoverProps = { master: string; frame: number; kicker: string; lines: string[]; shiftY?: number };
export const CapCover: React.FC<CapCoverProps> = ({ master, frame, kicker, lines, shiftY }) => {
  const size = Math.min(fit(lines[0], 940, 112), 112);
  const boxSize = Math.max(64, fit(lines[1], 880, 104));
  return (
    <AbsoluteFill style={{ background: "#0E2208" }}>
      <OffthreadVideo src={staticFile(master)} startFrom={frame} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `translateY(${(shiftY ?? 0) * 100}%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,34,8,0) 42%, rgba(24,60,9,0.84) 58%, rgba(14,34,8,0.97) 78%, #0E2208 100%)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1040, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: HAND, fontSize: 62, lineHeight: 1.1, color: KIT.mint, WebkitTextStroke: `1.4px ${KIT.mint}`, transform: "rotate(-2.5deg)", marginBottom: 20, whiteSpace: "nowrap" }}>{kicker.toLowerCase()}</div>
        <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", color: "#fff", whiteSpace: "nowrap", letterSpacing: 1 }}>{lines[0]}</div>
        <div style={{ marginTop: 14 }}><Box text={lines[1]} size={boxSize} /></div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1478, display: "flex", justifyContent: "center" }}>
        <Img src={staticFile("brand/logo-cn-orizzontale-bianco.png")} style={{ height: 128 }} />
      </div>
    </AbsoluteFill>
  );
};
