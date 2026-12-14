import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Blinker";
import { BRAND } from "./types";

loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] });

/* Reel «quaderno» (Ross 14/12: «ricrea questo reel per Correre Naturale con la frase "Metti giù il telefono e torna a correre (bene)"
   e come foto metti quelle di Daniele e di Correre Naturale»). Schema della reference: un quaderno aperto fermo al centro, dietro uno
   sfondo che cambia ogni decimo di secondo, e la frase scritta a matita che compare una parola alla volta (a scatti, come in stop-motion);
   in chiusura una scheda a tutto schermo. I tempi delle otto parole e della scheda sono quelli misurati sulla reference, così l'audio
   del modello su Instagram resta a tempo. Sfondi: 82 foto e fotogrammi VERI (workshop, Daniele), preparati da `scripts/q_bg.py`.
   Niente musica (la mette Ross su Edits): quattro suoni bassi e diversi. */

export const QUAD = { FPS: 30, N_BG: 82, BG_EVERY: 3, CARD: 245, TOTAL: 269 } as const;
export const quadernoFrames = QUAD.TOTAL;

const PENCIL = "#3d3e42";
const HAND = "CabinSketchCN";

let fontReady: Promise<unknown> | null = null;
const useHandFont = () => {
  const [handle] = React.useState(() => delayRender("font Cabin Sketch"));
  React.useEffect(() => {
    if (!fontReady) {
      const ff = new FontFace(HAND, `url(${staticFile("quaderno/CabinSketch-Bold.ttf")})`, { weight: "700" });
      fontReady = ff.load().then((x) => document.fonts.add(x));
    }
    fontReady.then(() => continueRender(handle));
  }, [handle]);
};

// parola, fotogramma in cui compare, posizione nel quaderno (px dal bordo alto-sinistro), corpo, rotazione
type W = { t: string; at: number; x: number; y: number; size: number; rot: number; lime?: boolean };
export const WORDS: W[] = [
  { t: "METTI", at: 0, x: 58, y: 88, size: 112, rot: -2.2 },
  { t: "GIÙ", at: 33, x: 418, y: 74, size: 116, rot: 1.6 },
  { t: "IL", at: 63, x: 70, y: 262, size: 104, rot: -1.2 },
  { t: "TELEFONO", at: 90, x: 196, y: 270, size: 100, rot: 1.1 },
  { t: "E", at: 117, x: 62, y: 500, size: 106, rot: -2 },
  { t: "TORNA", at: 137, x: 168, y: 494, size: 108, rot: 1.4 },
  { t: "A CORRERE", at: 159, x: 84, y: 630, size: 104, rot: -1.3 },
  { t: "(BENE)", at: 191, x: 222, y: 758, size: 144, rot: -6, lime: true },
];
// piccolo spostamento del quaderno a ogni parola nuova (effetto «foto dopo foto»): dx, dy, gradi
const HOP: [number, number, number][] = [[0, 0, 0], [5, -3, 0.5], [-4, 4, -0.4], [3, 2, 0.6], [-5, -2, -0.5], [4, 3, 0.3], [-3, -4, -0.6], [2, 2, 0.4]];

const NB = { W: 700, H: 940, CX: 540, CY: 1000, ROT: -6 } as const;

const Paper: React.FC = () => (
  <>
    <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: "linear-gradient(180deg, #f3eedf 0%, #ece6d4 48%, #e3dcc8 50%, #efe9d8 53%, #ebe5d2 100%)",
      boxShadow: "0 5px 0 #d9d2bd, 0 9px 0 #c4bca6, 0 34px 60px rgba(0,0,0,0.5), 0 8px 18px rgba(0,0,0,0.35)" }} />
    {/* grana della carta */}
    <svg width={NB.W} height={NB.H} style={{ position: "absolute", inset: 0, borderRadius: 22, opacity: 0.16, mixBlendMode: "multiply" }}>
      <filter id="q-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" rx="22" filter="url(#q-grain)" />
    </svg>
    {/* piega tra le due pagine */}
    <div style={{ position: "absolute", left: 0, right: 0, top: NB.H / 2 - 26, height: 26, background: "linear-gradient(180deg, rgba(90,80,50,0) 0%, rgba(90,80,50,0.16) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: NB.H / 2, height: 2, background: "rgba(80,72,48,0.35)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: NB.H / 2 + 2, height: 34, background: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 100%)" }} />
  </>
);

const Word: React.FC<{ w: W; frame: number }> = ({ w, frame }) => {
  const l = frame - w.at;
  if (l < 0) return null;
  const pop = 1 + 0.05 * Math.max(0, 1 - l / 3);
  const wipe = Math.min(1, Math.max(0, (l - 4) / 6));
  return (
    <div style={{ position: "absolute", left: w.x, top: w.y, transform: `rotate(${w.rot}deg) scale(${pop})`, transformOrigin: "left center" }}>
      {w.lime ? (
        // evidenziatore lime sulla parola chiave: passa da sinistra a destra subito dopo la scritta
        <div style={{ position: "absolute", left: -18, right: -22, top: "22%", bottom: "6%", background: BRAND.lime, borderRadius: "14px 30px 18px 26px / 22px 14px 26px 16px",
          clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`, opacity: 0.92 }} />
      ) : null}
      <div style={{ position: "relative", fontFamily: HAND, fontWeight: 700, fontSize: w.size, lineHeight: 1, color: PENCIL, whiteSpace: "nowrap", letterSpacing: 1, opacity: 0.94 }}>{w.t}</div>
    </div>
  );
};

const Card: React.FC<{ l: number }> = ({ l }) => (
  <AbsoluteFill style={{ background: BRAND.ink }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 44%, ${BRAND.green} 0%, rgba(73,118,46,0.35) 38%, rgba(11,15,10,0) 70%)` }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.04 * Math.max(0, 1 - l / 4)})` }}>
      <Img src={staticFile("brand/logo-cn-bianco.png")} style={{ width: 470, marginTop: -150 }} />
      <div style={{ marginTop: 54, fontFamily: "Blinker", fontWeight: 800, fontSize: 66, lineHeight: 1, color: BRAND.lime, textTransform: "uppercase", letterSpacing: 1 }}>Torna a correre bene</div>
      <div style={{ marginTop: 26, fontFamily: "Blinker", fontWeight: 600, fontSize: 48, lineHeight: 1, color: BRAND.cream }}>@correrenaturale</div>
    </AbsoluteFill>
  </AbsoluteFill>
);

export const Quaderno: React.FC<{ cover?: boolean; coverBg?: number }> = ({ cover, coverBg = 2 }) => {
  const f = useCurrentFrame();
  useHandFont();
  const frame = cover ? QUAD.CARD - 1 : f;
  const bg = cover ? coverBg : Math.min(QUAD.N_BG - 1, Math.floor(frame / QUAD.BG_EVERY));
  const k = WORDS.reduce((a, w, i) => (frame >= w.at ? i : a), 0);
  const [dx, dy, dr] = cover ? [0, 0, 0] : HOP[k];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile(`quaderno/bg/${String(bg).padStart(2, "0")}.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.28) 100%)" }} />
      <div style={{ position: "absolute", left: NB.CX - NB.W / 2 + dx, top: NB.CY - NB.H / 2 + dy, width: NB.W, height: NB.H, transform: `rotate(${NB.ROT + dr}deg)` }}>
        <Paper />
        {WORDS.map((w) => <Word key={w.t} w={w} frame={cover ? 999 : frame} />)}
      </div>
      {cover ? (
        <Img src={staticFile("brand/logo-cn-orizzontale-bianco.png")} style={{ position: "absolute", left: 540 - 170, top: 1610, width: 340, filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.7))" }} />
      ) : null}
      {!cover && f >= QUAD.CARD ? <Card l={f - QUAD.CARD} /> : null}
      {!cover ? (
        <>
          <Sequence from={0} layout="none"><Audio src={staticFile("rs/assets/sfx/pop.mp3")} volume={0.1} /></Sequence>
          <Sequence from={90} layout="none"><Audio src={staticFile("rs/assets/sfx/scatto.mp3")} volume={0.1} /></Sequence>
          <Sequence from={194} layout="none"><Audio src={staticFile("rs/assets/sfx/swish.mp3")} volume={0.12} /></Sequence>
          <Sequence from={QUAD.CARD} layout="none"><Audio src={staticFile("rs/assets/sfx/impatto.mp3")} volume={0.1} /></Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
