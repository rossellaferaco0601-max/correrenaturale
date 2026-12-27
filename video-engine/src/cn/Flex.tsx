import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { KIT } from "./Elements57";

/* Y1 «Il vero traguardo» (Ross 27/12, da una reference: una frase grande sopra un video, «The real flex is knowing how many people are
   happier and healthier because of your hard work this year»). Per Correre Naturale lo sfondo sono gli ALLIEVI delle testimonianze:
   nove volti che sorridono, 1,1 s l'uno, stacchi netti (scripts/flex_bg.sh → public/flex/bg.mp4).
   · la frase è la traduzione della reference, tutta a schermo dal fotogramma 0 alla fine (il reel riparte da capo senza salti);
   · volti SEMPRE liberi: i volti stanno nella metà alta, il titolo nella metà bassa su un pannello verde scuro del brand kit che sale
     in sfumatura (e copre i sottotitoli che gli spezzoni hanno dentro);
   · grafica del brand kit di novembre: Saira Condensed nero maiuscolo, parole chiave nel riquadro verde chiaro, riga piccola in Barlow
     corsivo; niente logo nel reel (solo in copertina), niente musica (la mette Ross), niente sottotitoli (non c'è parlato). */
loadSaira("normal", { weights: ["900"], subsets: ["latin"] });
loadBarlow("italic", { weights: ["500"], subsets: ["latin"] });
const SAIRA = "'Saira Condensed', sans-serif", BARLOW = "'Barlow', sans-serif";
const VEIL = "14,36,8";
export const FLEX = { CLIP: 33, CLIPS: 9, FRAMES: 297, FPS: 30 };
const LINES = ["Il vero traguardo", "è sapere quante", "persone sono"], BOX = ["più felici", "e più in salute"], SUB = ["grazie al lavoro", "di quest'anno"];
const SIZE = 96, LH = 100, BOXS = 92, SUBS = 64, SUB_LH = 74, CX = 520;      // centro a 520: a destra, da y 1150 in giù, ci sono i pulsanti di Instagram
const BLOCK_H = LINES.length * LH + 16 + (BOX.length * BOXS + 26) + 26 + SUB.length * SUB_LH;

const Title: React.FC<{ breath: number; cover?: boolean }> = ({ breath, cover = false }) => {
  const y0 = 1622 - BLOCK_H;
  return (
    <>
      {/* pannello verde scuro che sale in sfumatura: sotto y 1320 è pieno */}
      <div style={{ position: "absolute", left: 0, top: 800, width: 1080, height: 1120, background: `linear-gradient(180deg, rgba(${VEIL},0) 0px, rgba(${VEIL},0.5) 130px, rgba(${VEIL},0.9) 300px, rgba(${VEIL},1) 500px, rgba(${VEIL},1) 100%)` }} />
      <div style={{ position: "absolute", left: 0, top: 1100, width: 1080, height: 820, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "soft-light", opacity: 0.35, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, #000 220px)", maskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, #000 220px)" }} />
      <div style={{ position: "absolute", left: CX - 540, width: 1080, top: y0, textAlign: "center", fontFamily: SAIRA }}>
        {LINES.map((l, i) => (
          <div key={i} style={{ fontWeight: 900, fontSize: SIZE, lineHeight: `${LH}px`, letterSpacing: 1, color: "#fff", textTransform: "uppercase", textShadow: "0 3px 14px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>{l}</div>
        ))}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "inline-block", background: KIT.mint, color: KIT.deep, fontWeight: 900, fontSize: BOXS, lineHeight: `${BOXS}px`, padding: "4px 34px 14px", border: "4px solid rgba(255,255,255,0.9)", textTransform: "uppercase", transform: `rotate(-1.5deg) scale(${breath})`, boxShadow: "0 8px 22px rgba(0,0,0,0.38)", whiteSpace: "nowrap" }}>
            {BOX.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </div>
        {cover ? (
          <Img src={staticFile("avvento/logo-bianco.png")} style={{ display: "block", margin: "44px auto 0", width: 250, height: (250 * 398) / 900 }} />
        ) : (
          <div style={{ marginTop: 26, fontFamily: BARLOW, fontStyle: "italic", fontWeight: 500, fontSize: SUBS, lineHeight: `${SUB_LH}px`, color: "#fff", whiteSpace: "nowrap" }}>
            {SUB.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        )}
      </div>
    </>
  );
};

export const Flex: React.FC = () => {
  const f = useCurrentFrame();
  const p = (f % FLEX.CLIP) / FLEX.CLIP;                                   // dentro ogni spezzone: avvicinamento lento sul volto
  const breath = 1 + 0.03 * Math.max(0, Math.sin((f / FLEX.FRAMES) * Math.PI * 12));   // sei respiri, fermo all'inizio e alla fine
  return (
    <AbsoluteFill style={{ background: KIT.deep }}>
      <OffthreadVideo src={staticFile("flex/bg.mp4")} muted style={{ width: 1080, height: 1920, transformOrigin: "540px 460px", transform: `scale(${(1.01 + 0.035 * p).toFixed(4)})` }} />
      <Title breath={breath} />
    </AbsoluteFill>
  );
};

/** copertina: il primo allievo che sorride, stessa frase, logo al posto della riga piccola */
export const FlexCover: React.FC<{ frame?: number }> = ({ frame = 20 }) => (
  <AbsoluteFill style={{ background: KIT.deep }}>
    <OffthreadVideo src={staticFile("flex/bg.mp4")} muted startFrom={frame} style={{ width: 1080, height: 1920, transformOrigin: "540px 460px", transform: "scale(1.02)" }} />
    <Title breath={1} cover />
  </AbsoluteFill>
);
