import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Blinker";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { BRAND } from "./types";
import { CTA } from "./CTA";
import { FONT, INK, CREAM, EDGE, stroke, clamp01 } from "./Elements11";

loadFont("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400"], subsets: ["latin"] });

/* Reel della sola CTA «PERCORSO», generico, da usare con le testimonianze (Ross 9/12: «qualcosa di senso compiuto e d'impatto»).
   Racconto in tre tempi: 1) «Hanno iniziato come te» e cadono, una dopo l'altra, le polaroid VERE delle dieci persone delle testimonianze
   con il loro risultato scritto sotto (lo stesso delle copertine); 2) la bacheca arretra e arriva «Ora tocca a te»; 3) sale il pannello
   «Commenta PERCORSO» (lo stesso dei reel). Niente musica, tre suoni bassi più il clic del pannello. Volti dalle copertine consegnate
   (`public/cta/*.jpg`). */

export const CTAP = { FPS: 30, INTRO: 198, CTA: 240 } as const;
export const ctaPercorsoFrames = CTAP.INTRO + CTAP.CTA;

const PEOPLE: { img: string; name: string; res: string }[] = [
  { img: "T2", name: "Laura", res: "Mai più infortuni" },
  { img: "T9", name: "Luca", res: "La prima ultra" },
  { img: "D1", name: "Daniela", res: "Dal divano alla corsa" },
  { img: "T4", name: "Mattia", res: "Di nuovo in corsa" },
  { img: "T1", name: "Massimiliano", res: "La svolta a 54 anni" },
  { img: "T8", name: "Giulia", res: "Il primo trail" },
  { img: "T5", name: "Franco", res: "La sei ore" },
  { img: "T3", name: "Taddeo", res: "Prima la salute" },
  { img: "T7", name: "Davide", res: "Da 10 a 100" },
  { img: "T6", name: "Giancarlo", res: "Oltre il cronometro" },
];
// posizione del centro (px), rotazione, ordine di caduta: tre file sfalsate tra il titolo e la zona sicura in basso
const SLOT: [number, number, number][] = [
  [255, 695, -5], [545, 680, 3], [830, 700, -3],
  [160, 1005, 4], [412, 995, -4], [665, 1010, 5], [918, 998, -3],
  [255, 1312, -3], [545, 1300, 4], [830, 1318, -5],
];
const PW = 240, PH = 298, PHOTO = 212;

const Polaroid: React.FC<{ i: number; at: number }> = ({ i, at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const l = frame - at;
  if (l < 0) return null;
  const p = PEOPLE[i], [cx, cy, rot] = SLOT[i];
  const e = spring({ frame: l, fps, config: { damping: 14, stiffness: 190, mass: 0.8 } });
  const sc = 1.35 - 0.35 * e;
  return (
    <div style={{ position: "absolute", left: cx - PW / 2, top: cy - PH / 2, width: PW, height: PH, boxSizing: "border-box", background: CREAM, padding: 14, borderRadius: 6,
      boxShadow: `0 ${18 - 10 * e}px ${40 - 16 * e}px rgba(0,0,0,${0.55 - 0.15 * e})`, opacity: clamp01(l / 3), transform: `rotate(${rot + (1 - e) * (i % 2 ? 9 : -9)}deg) scale(${sc})` }}>
      <Img src={staticFile(`cta/${p.img}.jpg`)} style={{ width: PHOTO, height: PHOTO, display: "block", objectFit: "cover", borderRadius: 2 }} />
      <div style={{ marginTop: 10, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 30, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap" }}>{p.name}</div>
      <div style={{ marginTop: 4, textAlign: "center", fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 28, lineHeight: 1, color: BRAND.green, whiteSpace: "nowrap" }}>{p.res}</div>
    </div>
  );
};

export const CtaPercorso: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DROP0 = 14, GAP = 9, BACK = 128; // prima polaroid a 0,47 s, una ogni 0,3 s; a 4,27 s la bacheca arretra
  const back = interpolate(frame, [BACK, BACK + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const t1 = spring({ frame: frame - 2, fps, config: { damping: 16, stiffness: 150 } }), t1b = spring({ frame: frame - 9, fps, config: { damping: 13, stiffness: 220 } });
  const t2 = frame - (BACK + 6), slam = spring({ frame: t2, fps, config: { damping: 11, stiffness: 240, mass: 0.7 } });
  const shake = t2 >= 0 && t2 < 8 ? Math.sin(t2 * 2.4) * (8 - t2) * 1.6 : 0;
  return (
    <AbsoluteFill style={{ background: BRAND.ink, fontFamily: FONT, overflow: "hidden" }}>
      {/* fondo: verde del marchio con una luce morbida al centro */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 95% 70% at 50% 48%, #5C8E3B 0%, ${BRAND.green} 45%, #1E3313 100%)` }} />
      <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
        {/* bacheca delle polaroid: arretra e si scurisce per lasciare il posto alla frase */}
        <AbsoluteFill style={{ transform: `scale(${1 - 0.1 * back})`, filter: `brightness(${1 - 0.55 * back}) blur(${back * 5}px)` }}>
          {PEOPLE.map((_, i) => <Polaroid key={i} i={i} at={DROP0 + i * GAP} />)}
        </AbsoluteFill>
        {/* 1 · «Hanno iniziato / come te» */}
        <div style={{ position: "absolute", top: 190, left: 0, width: 1080, textAlign: "center", textTransform: "uppercase", opacity: 1 - back }}>
          <div style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", textTransform: "none", fontSize: 66, color: CREAM, textShadow: EDGE, opacity: clamp01(t1 * 1.2), transform: `translateY(${(1 - t1) * 24}px)` }}>storie vere</div>
          <div style={{ marginTop: 6, fontWeight: 900, fontSize: 108, lineHeight: 0.95, color: BRAND.white, textShadow: EDGE, ...stroke(6), opacity: clamp01(t1b * 1.3), transform: `scale(${1 + (1 - t1b) * 0.3})` }}>
            Hanno iniziato<br /><span style={{ color: BRAND.lime }}>come te</span>
          </div>
        </div>
        {/* 2 · «Ora tocca a te» */}
        {t2 >= 0 ? (
          <div style={{ position: "absolute", top: 760, left: 0, width: 1080, textAlign: "center", textTransform: "uppercase" }}>
            <div style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", textTransform: "none", fontSize: 72, color: CREAM, textShadow: EDGE, opacity: clamp01(t2 / 5) }}>e adesso?</div>
            <div style={{ marginTop: 10, fontWeight: 900, fontSize: 170, lineHeight: 0.92, color: BRAND.white, textShadow: `${EDGE}, 0 0 60px rgba(149,255,0,0.35)`, ...stroke(9),
              opacity: clamp01((t2 - 4) / 3), transform: `scale(${1 + (1 - slam) * 0.6})`, filter: t2 < 8 ? `blur(${Math.max(0, 1 - (t2 - 4) / 4) * 10}px)` : undefined }}>
              Ora tocca<br /><span style={{ color: BRAND.lime }}>a te</span>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
      {/* suoni: pochi, bassi, tutti diversi */}
      <Sequence from={DROP0} layout="none"><Audio src={staticFile("rs/assets/sfx/swish.mp3")} volume={0.1} /></Sequence>
      <Sequence from={BACK - 20} layout="none"><Audio src={staticFile("rs/assets/sfx/riser.mp3")} volume={0.07} /></Sequence>
      <Sequence from={BACK + 10} layout="none"><Audio src={staticFile("rs/assets/sfx/impatto.mp3")} volume={0.12} /></Sequence>
      {/* 3 · pannello «Commenta PERCORSO» */}
      <Sequence from={CTAP.INTRO} durationInFrames={CTAP.CTA}>
        <CTA frames={CTAP.CTA} clickVol={0.15} cta={{ word: "PERCORSO", title: "Vuoi iniziare il tuo percorso?" }} />
      </Sequence>
    </AbsoluteFill>
  );
};
