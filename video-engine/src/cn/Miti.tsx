import React from "react";
import { AbsoluteFill, Freeze, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { KIT } from "./Elements57";
import { Box, Hand } from "../avvento/Reel25";
import { c01, sp } from "./Tre";

/* REEL-INFOGRAFICA «CORSA: MITI E VERITÀ» (Ross 31/12, con una reference: tabella «Mito → Verità» sopra un video, titolo, riga
   «mandalo a…», banner «Commenta … e ti mando la guida»). Tradotta nel brand kit di novembre: sopra una ripresa VERA di Daniele
   (di profilo in pista: testa e spalle nella fascia libera in alto, il volto resta sempre sopra il titolo), sotto un foglio di carta con cinque righe:
   a sinistra il mito (cartoncino bianco, croce: i cinque miti entrano subito), a destra la verità (una alla volta) (cartoncino menta, fotina vera di Daniele: mai disegni).
   Miti e verità sono SOLO cose dette da Daniele (YTCN 31, 22, 32, 38: vedi le didascalie di LC14, LC8, LC12, LC44).
   Scritte da 64 px in su; niente sopra y 220; banner entro y 1640 e a sinistra dei comandi di Instagram (x 950 da y 1150:
   lì sotto finiscono solo le fotine delle ultime due righe, come nella reference). Muto: niente sottotitoli, niente musica. */
const SAIRA = "'Saira Condensed', sans-serif";
export const MITI = { FPS: 30, FRAMES: 390 };
type Row = { m: [string, string]; v: [string, string]; img: string };
const ROWS: Row[] = [
  { m: ["Correre rovina", "le ginocchia"], v: ["Chi corre bene", "ha meno dolori"], img: "ginocchia" },
  { m: ["Prima o poi", "ti fai male"], v: ["Farsi male non", "è inevitabile"], img: "spalle" },
  { m: ["Devi andare", "sempre forte"], v: ["70-80% di", "corsa facile"], img: "calmo" },
  { m: ["Senza dolori", "non migliori"], v: ["Conta", "la costanza"], img: "pista" },
  { m: ["Basta uscire", "a correre"], v: ["La differenza", "la fa come corri"], img: "piedi" },
];
// ripresa vera di Daniele di profilo in pista (cielo, prato, testa e spalle nella fascia libera): un solo spezzone di 13 s, senza stacchi.
// `top` tiene la testa sopra il titolo per tutta la durata (volto sempre libero: controllato sui fotogrammi)
const BG = { src: "caption/src/mot7_149916/v.mp4", top: -500 };
const TOP = 758, RH = 138, GAP = 8, PAPER = 490;
const MYTH = 8, MSTEP = 7;         // i cinque miti entrano subito, uno dietro l'altro: la tabella è piena dal primo secondo
const FIRST = 62, STEP = 56;      // le verità arrivano una alla volta, con la freccia

const Cross: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 60 60"><circle cx={30} cy={30} r={30} fill={KIT.ink} /><path d="M19 19 L41 41 M41 19 L19 41" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></svg>
);
const Arrow: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 60 60"><circle cx={30} cy={30} r={30} fill={KIT.green} stroke="#fff" strokeWidth={4} /><path d="M17 19 L28 30 L17 41 M31 19 L42 30 L31 41" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const cell: React.CSSProperties = { position: "absolute", height: RH, borderRadius: 26, boxShadow: "0 6px 16px rgba(24,31,34,0.22)", overflow: "hidden", display: "flex", alignItems: "center" };
const txt: React.CSSProperties = { fontFamily: SAIRA, fontWeight: 700, fontSize: 64, lineHeight: 0.98, letterSpacing: -0.6, textAlign: "center", whiteSpace: "nowrap" };

export const Miti: React.FC<{ word?: string; still?: boolean }> = ({ word = "GUIDA", still }) => {
  const f0 = useCurrentFrame();
  const f = still ? MITI.FRAMES - 30 : f0;
  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      {/* ripresa vera di Daniele, di spalle in pista: tre spezzoni a stacco netto */}
      {still ? (
        <Freeze frame={90}><OffthreadVideo src={staticFile(BG.src)} muted style={{ position: "absolute", left: 0, top: BG.top, width: 1080, height: 1920 }} /></Freeze>
      ) : (
        <OffthreadVideo src={staticFile(BG.src)} muted style={{ position: "absolute", left: 0, top: BG.top, width: 1080, height: 1920 }} />
      )}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 300, background: "linear-gradient(180deg, rgba(10,20,6,0.3), rgba(10,20,6,0))" }} />
      {/* foglio di carta posato sul video */}
      <div style={{ position: "absolute", left: -30, top: PAPER, width: 1140, height: 1560, transform: "rotate(-0.6deg)", boxShadow: "0 -10px 30px rgba(0,0,0,0.45)", overflow: "hidden", background: KIT.paper }}>
        <Img src={staticFile("cn/brand/carta.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1140, height: 1560, objectFit: "cover" }} />
      </div>
      {/* titolo a cavallo del bordo del foglio */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 428, textAlign: "center", transform: `scale(${0.9 + 0.1 * sp(f, 0, 12, 170, 0.6)})` }}>
        <Box size={104} green rot={-1.5}>Corsa: miti e verità</Box>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 572, textAlign: "center", }}>
        <Hand size={66} color={KIT.ink} rot={-1.5}>mandalo a chi ha il dubbio</Hand>
      </div>
      {/* intestazioni */}
      {([["Mito", 40, KIT.ink], ["Verità", 568, KIT.green]] as [string, number, string][]).map(([t, x, c], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: 668, width: 472, height: 76, borderRadius: 38, background: c, border: "4px solid #fff", boxSizing: "border-box", boxShadow: "0 5px 12px rgba(24,31,34,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 64, letterSpacing: 2, color: "#fff", textTransform: "uppercase", }}>{t}</div>
      ))}
      {/* cinque righe: prima il mito, poi la freccia e la verità */}
      {ROWS.map((r, i) => {
        const y = TOP + i * (RH + GAP);
        const a = sp(f, MYTH + i * MSTEP, 12, 170, 0.6), b = sp(f, FIRST + i * STEP, 12, 170, 0.6);
        return (
          <React.Fragment key={i}>
            <div style={{ ...cell, left: 40, top: y, width: 472, background: "#fff", opacity: c01(a * 2), transform: `translateX(${-60 * (1 - a)}px)` }}>
              <div style={{ width: 86, display: "flex", justifyContent: "center", flexShrink: 0, paddingLeft: 8 }}><Cross s={58} /></div>
              <div style={{ ...txt, flex: 1, color: KIT.ink, paddingRight: 14 }}>«{r.m[0]}<br />{r.m[1]}»</div>
            </div>
            <div style={{ ...cell, left: 568, top: y, width: 472, background: KIT.mint, opacity: c01(b * 2), transform: `translateX(${60 * (1 - b)}px)` }}>
              <div style={{ ...txt, flex: 1, color: KIT.deep, paddingLeft: 10, paddingRight: 6 }}>{r.v[0]}<br />{r.v[1]}</div>
              <Img src={staticFile(`miti/${r.img}.jpg`)} style={{ width: 112, height: RH, objectFit: "cover", flexShrink: 0 }} />
            </div>
            <div style={{ position: "absolute", left: 540 - 31, top: y + RH / 2 - 31, opacity: c01(b * 3), transform: `scale(${0.5 + 0.5 * b})` }}><Arrow s={62} /></div>
          </React.Fragment>
        );
      })}
      {/* banner della guida */}
      {(() => { const k = sp(f, FIRST + 5 * STEP - 8, 13, 150, 0.7); return (
        <div style={{ position: "absolute", left: 40, top: 1502, width: 890, height: 100, borderRadius: 50, background: KIT.green, border: "5px solid #fff", boxSizing: "border-box", boxShadow: "0 8px 18px rgba(24,31,34,0.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontFamily: SAIRA, fontWeight: 700, fontSize: 64, letterSpacing: -0.8, color: "#fff", whiteSpace: "nowrap", opacity: c01(k * 2), transform: `translateY(${40 * (1 - k)}px) scale(${1 + 0.025 * Math.max(0, Math.sin(((f - FIRST - 5 * STEP - 30) / 30) * Math.PI * 1.3))})` }}>
          <span>Commenta</span>
          <span style={{ background: KIT.mint, color: KIT.deep, fontWeight: 900, padding: "0 12px", borderRadius: 8, lineHeight: 1.12, transform: "rotate(-1.5deg)", display: "inline-block" }}>{word}</span>
          <span>e ricevi la guida</span>
        </div>
      ); })()}
    </AbsoluteFill>
  );
};
