import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { BRAND } from "./types";
import { KIT } from "./Elements57";

/* G14 · «Correre al freddo: come vestirsi» (Ross 21/12): reel-infografica sul modello di una reference («Running in inverno, come
   vestirsi bene»: video di un corridore sotto, capi e scritte sopra, riga finale in basso), ma con lo stile Correre Naturale e con
   le informazioni del video sul freddo (YTCN 26, consiglio 1: base termica, secondo strato leggero, strato esterno, mani e testa).
   · sotto c'è il video che ha mandato Ross, solo i pezzi senza scritte e in cui Daniele non parla (scripts/g14_bg.sh), a tutto schermo;
   · i capi sono FOTO di capi veri ritagliate come adesivi (Ross, a lavoro iniziato: «metti dei capi veri, non queste illustrazioni
     brutte»): niente disegni; foto generate qui gratis, senza marchi e senza persone (scripts/g14_capi.py);
   · i capi non si sovrappongono mai tra loro (Ross, a reel visto: «vorrei che gli indumenti non fossero sovrapposti»);
   · quattro righe che entrano una dopo l'altra sotto il titolo, sopra un velo scuro che scende insieme alle righe: Daniele corre
     sempre nella fascia libera tra l'ultima riga e il banner, mai sotto una scritta;
   · niente parlato: niente sottotitoli, niente pannello CTA e niente musica. La CTA è il banner della guida, come in G13;
   · tutte le scritte da 64 px in su; titolo leggibile dal fotogramma 0; banner entro i 1640 px e a sinistra dei comandi di Instagram.
   Composizione a 24 fps come il sorgente (un fotogramma del video per fotogramma: nessun fotogramma ripetuto). */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400"], subsets: ["latin"] });

const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const STICK = "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 12px 14px rgba(0,0,0,0.45))";
const SHADOW = "0 3px 0 rgba(24,31,34,0.55), 0 6px 22px rgba(0,0,0,0.6)";
export const VEST_FPS = 24, VEST_FRAMES = 351;
const ROW_TOP = 446, ROW_H = 156, BAN_TOP = 1466, BAN_H = 174;

export type VestRow = { at: number; img: string | string[]; name: string; note: string; rot: number; grow?: number };
export type VestProps = { title: string; box: string; rows: VestRow[]; word: string; guide: string; bg: string; cover: string; still?: boolean };

export const Vest: React.FC<VestProps> = ({ title, box, rows, word, guide, bg, cover, still }) => {
  const f0 = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = still ? VEST_FRAMES - 1 : f0;
  const sp = (d: number, cfg = { damping: 13, stiffness: 150, mass: 0.7 }) => spring({ frame: frame - d, fps, config: cfg });
  // velo scuro dietro le scritte: arriva fin sotto l'ultima riga entrata (all'inizio copre solo il titolo)
  const veil = rows.reduce((y, r, i) => y + (ROW_TOP + (i + 1) * ROW_H + 24 - y) * Math.min(1, sp(r.at - 3, { damping: 200, stiffness: 120, mass: 1 })), 452);
  const ban = sp(30);   // il banner entra dopo un secondo: all'inizio Daniele è vicino e i piedi sono lì
  const END = VEST_FRAMES - 3 * fps;   // negli ultimi tre secondi la parola da commentare pulsa
  const pulse = frame > END ? 1 + 0.06 * Math.max(0, Math.sin(((frame - END) / fps) * Math.PI * 1.5)) : 1;
  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      <OffthreadVideo src={staticFile(bg)} muted style={{ width: 1080, height: 1920 }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: veil + 70, background: `linear-gradient(180deg, rgba(24,31,34,0.5) 0px, rgba(24,31,34,0.7) 200px, rgba(24,31,34,0.7) ${veil - 30}px, rgba(24,31,34,0) ${veil + 70}px)` }} />
      {/* titolo: c'è dal primo fotogramma (è anche l'anteprima nel feed) */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 226, textAlign: "center", fontFamily: SAIRA }}>
        <div style={{ fontWeight: 900, fontSize: 108, lineHeight: 1, letterSpacing: 1, color: BRAND.white, textTransform: "uppercase", textShadow: SHADOW, whiteSpace: "nowrap" }}>{title}</div>
        <div style={{ display: "inline-block", marginTop: 8, background: BRAND.lime, color: KIT.ink, fontWeight: 900, fontSize: 92, lineHeight: 1, padding: "2px 30px 10px", borderRadius: 14, textTransform: "uppercase", transform: "rotate(-1.5deg)", boxShadow: "0 8px 22px rgba(0,0,0,0.4)", whiteSpace: "nowrap" }}>{box}</div>
      </div>
      {/* le quattro righe: foto del capo come adesivo, numero, nome e una riga in corsivo */}
      {rows.map((r, i) => {
        // il capo entra GRANDE (quasi il doppio, verso il basso dove le righe non ci sono ancora), resta mezzo secondo e poi va al suo posto
        const k = sp(r.at, { damping: 12, stiffness: 190, mass: 0.6 }), set = sp(r.at + 13, { damping: 15, stiffness: 120, mass: 0.8 }), t = sp(r.at + 17, { damping: 16, stiffness: 140, mass: 0.7 });
        if (frame < r.at) return null;
        const imgs = Array.isArray(r.img) ? r.img : [r.img];
        const y = ROW_TOP + i * ROW_H;
        const big = (0.55 + 0.45 * k) * (1 + (r.grow ?? 0.75) * (1 - set));
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: y, width: 1080, height: ROW_H, zIndex: 10 - i }}>
            {/* i capi NON si sovrappongono (Ross 21/12): ognuno sta dentro la sua riga, e nella riga con due capi stanno affiancati */}
            <div style={{ position: "absolute", left: 36, top: 0, width: 236, height: ROW_H, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, opacity: Math.min(1, k * 3), transform: `translate(${(1 - set) * 26}px, ${(1 - set) * 22}px) scale(${big}) rotate(${(1 - k) * 10}deg)`, transformOrigin: "0% 0%" }}>
              {imgs.map((s, j) => (
                <Img key={j} src={staticFile(s)} style={{ height: imgs.length > 1 ? 98 : 132, width: "auto", objectFit: "contain", filter: STICK, transform: `rotate(${(imgs.length > 1 ? (j ? 3 : -3) : r.rot) * set}deg)` }} />
              ))}
            </div>
            <div style={{ position: "absolute", left: 290, top: 9, opacity: Math.min(1, t * 1.6), transform: `translateX(${(1 - t) * 46}px)` }}>
              <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 74, lineHeight: 1, color: BRAND.white, textTransform: "uppercase", textShadow: SHADOW, whiteSpace: "nowrap" }}>
                <span style={{ color: BRAND.lime, marginRight: 18 }}>{i + 1}</span>{r.name}
              </div>
              <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 64, lineHeight: 0.98, color: BRAND.cream, textShadow: SHADOW, whiteSpace: "nowrap", marginTop: -2 }}>{r.note}</div>
            </div>
          </div>
        );
      })}
      {/* banner della guida: cartoncino di carta, entro i 1640 px; le scritte stanno a sinistra dei comandi di Instagram */}
      <div style={{ position: "absolute", left: 36, top: BAN_TOP + (1 - ban) * 80, width: 1008, height: BAN_H, opacity: Math.min(1, ban * 2), backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", borderRadius: 18, boxShadow: "0 3px 0 rgba(24,31,34,0.18), 0 18px 40px rgba(0,0,0,0.5)" }}>
        <Img src={staticFile(cover)} style={{ position: "absolute", left: 26, top: 12, height: 150, borderRadius: 6, transform: `rotate(-5deg) scale(${frame > END ? 1 + (pulse - 1) * 0.8 : 1})`, boxShadow: "0 6px 16px rgba(0,0,0,0.35)" }} />
        <div style={{ position: "absolute", left: 166, top: 8, display: "flex", alignItems: "center", gap: 16, fontFamily: SAIRA }}>
          <div style={{ fontWeight: 700, fontSize: 70, lineHeight: 1, color: KIT.ink }}>Commenta</div>
          <div style={{ background: KIT.green, color: BRAND.white, fontWeight: 900, fontSize: 74, lineHeight: 1, padding: "0 20px 8px", borderRadius: 12, transform: `scale(${pulse})` }}>{word}</div>
        </div>
        <div style={{ position: "absolute", left: 166, top: 92, fontFamily: SERIF, fontStyle: "italic", fontSize: 66, lineHeight: 1, color: KIT.deep, whiteSpace: "nowrap" }}>{guide}</div>
      </div>
    </AbsoluteFill>
  );
};
