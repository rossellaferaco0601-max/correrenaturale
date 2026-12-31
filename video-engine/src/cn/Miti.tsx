import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { KIT } from "./Elements57";
import { Box, Hand } from "../avvento/Reel25";
import { c01, sp } from "./Tre";
import mitiBg from "./mitiBg.json";

/* REEL-INFOGRAFICA «CORSA: MITI E VERITÀ» (Ross 31/12, con una reference: tabella «Mito → Verità» sopra un video, titolo, riga
   «mandalo a…», banner «Commenta … e ti mando la guida»). Tradotta nel brand kit di novembre: una ripresa VERA di Daniele
   di profilo in pista fa da sfondo A TUTTO SCHERMO (Ross: «non lasciarmi tutto quel bianco, metti il video come sfondo»: niente
   foglio di carta), con sopra cinque righe: a sinistra il mito (cartoncino bianco, croce), a destra la
   verità (cartoncino menta, mini-video vero di Daniele: mai disegni). Miti e verità sono SOLO cose dette da Daniele
   (YTCN 31, 22, 32, 38: vedi le didascalie di LC14, LC8, LC12, LC44).
   Correzioni di Ross sulla v1 (31/12): «devono esserci più cose in movimento, tipo le frecce tra mito e realtà si devono muovere»,
   «deve comparire tutto insieme», «della guida deve esserci la copertina», «devi rispettare lo spazio sicuro di IG per i reel».
   · TUTTO è a schermo dal fotogramma 0 (niente entrate una alla volta);
   · movimento continuo: frecce che scorrono da sinistra a destra, fotine che sono video, copertina della guida che ondeggia;
     in più un'onda passa riga per riga (la croce gira e il mito si scuote, la freccia scatta, la verità si gonfia con un riflesso
     e prende la spunta sulla fotina) e alla fine tocca al banner;
   · banner con la COPERTINA della guida «Il 2027, corriamolo bene»;
   · spazio sicuro dei reel: niente sopra y 220, niente sotto y 1480 (sotto ci sono nome e didascalia), niente oltre x 940
     (a destra c'è la colonna dei comandi), margine sinistro 40. Scritte da 64 px in su. Muto: nessun suono aggiunto. */
const SAIRA = "'Saira Condensed', sans-serif";
export const MITI = { FPS: 30, FRAMES: 390 };
type Row = { m: [string, string]; v: [string, string]; img: string };
const ROWS: Row[] = [
  { m: ["Correre rovina", "le ginocchia"], v: ["Meno dolori", "se corri bene"], img: "ginocchia" },
  { m: ["Prima o poi", "ti fai male"], v: ["Non è", "inevitabile"], img: "spalle" },
  { m: ["Devi andare", "sempre forte"], v: ["70-80% di", "corsa facile"], img: "calmo" },
  { m: ["Senza dolori", "non migliori"], v: ["Conta", "la costanza"], img: "pista" },
  { m: ["Basta uscire", "a correre"], v: ["La differenza", "è come corri"], img: "piedi" },
];
// sfondo: la ripresa a tutto schermo, ingrandita e AGGANCIATA alla testa di Daniele (punti del corpo misurati con DWPose, src/cn/mitiBg.json:
// posizione del video per fotogramma), così il volto resta sempre nella fascia libera sopra il titolo e la tabella copre solo il corpo
const BG = { src: "caption/src/mot7_149916/v.mp4", s: mitiBg.scale, pos: mitiBg.pos as number[][] };
const X0 = 40, LW = 422, RX = 520, RW = 420, AX = 491;          // colonne: mito 40-462, freccia al centro 491, verità 520-940
const TITLE = 256, HAND = 397, HEAD = 467, TOP = 545, RH = 130, GAP = 6, BAN = 1292;
const WAVE = 22, P = 60;          // l'onda parte a 22 e tocca una riga ogni 2 s; poi il banner

const Cross: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 60 60"><circle cx={30} cy={30} r={30} fill={KIT.ink} /><path d="M19 19 L41 41 M41 19 L19 41" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></svg>
);
const Check: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 60 60"><circle cx={30} cy={30} r={27} fill={KIT.green} stroke="#fff" strokeWidth={5} /><path d="M17 31 L26 40 L43 21" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
/** freccia tra mito e verità: i due segni scorrono senza sosta da sinistra a destra dentro il tondo */
const Arrow: React.FC<{ f: number; s: number; ph: number }> = ({ f, s, ph }) => {
  const u = (((f + ph) % 26) + 26) % 26 / 26;                    // 0 → 1 ogni 26 fotogrammi
  const chev = (dx: number, o: number) => (
    <path d="M-9 -11 L2 0 L-9 11 M5 -11 L16 0 L5 11" transform={`translate(${30 + dx} 30)`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
  );
  return (
    <svg width={s} height={s} viewBox="0 0 60 60">
      <defs><clipPath id={"ac" + ph}><circle cx={30} cy={30} r={27} /></clipPath></defs>
      <circle cx={30} cy={30} r={30} fill="#fff" /><circle cx={30} cy={30} r={27} fill={KIT.green} />
      <g clipPath={`url(#ac${ph})`}>{chev(-4 + u * 56, 1)}{chev(-4 + u * 56 - 56, 1)}</g>
    </svg>
  );
};
const cell: React.CSSProperties = { position: "absolute", height: RH, borderRadius: 24, boxShadow: "0 6px 16px rgba(24,31,34,0.22)", overflow: "hidden", display: "flex", alignItems: "center" };
const txt: React.CSSProperties = { fontFamily: SAIRA, fontWeight: 700, fontSize: 64, lineHeight: 0.98, letterSpacing: -0.6, textAlign: "center", whiteSpace: "nowrap" };
const bump = (t: number, a: number, b: number) => (t < a || t > b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));     // 0 → 1 → 0

export const Miti: React.FC<{ word?: string; still?: boolean }> = ({ word = "GUIDA", still }) => {
  const f0 = useCurrentFrame();
  const f = still ? 372 : f0;
  // nell'immagine fissa ogni video mostra un suo fotogramma scelto (`startFrom`)
  const vid = (src: string, style: React.CSSProperties, frame: number) => <OffthreadVideo src={staticFile(src)} muted startFrom={still ? frame : 0} style={style} />;
  const bt = f - (WAVE + 5 * P);                                 // il turno del banner
  const bob = Math.sin((f / 30) * Math.PI * 0.9);
  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      {/* fondo sfocato (riempie l'ultimo tratto in basso, dove il video ingrandito non arriva) + video agganciato alla testa */}
      {vid(BG.src, { position: "absolute", left: -60, top: -60, width: 1200, height: 2040, objectFit: "cover", filter: "blur(28px)" }, 130)}
      {(() => { const [bx, by] = BG.pos[Math.min(BG.pos.length - 1, still ? 130 : f0)]; return vid(BG.src, { position: "absolute", left: bx, top: by, width: 1080 * BG.s, height: 1920 * BG.s, maxWidth: "none", WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 90%, rgba(0,0,0,0) 99%)", maskImage: "linear-gradient(180deg, #000 0%, #000 90%, rgba(0,0,0,0) 99%)" }, 130); })()}
      {/* velo scuro sotto la tabella: stacca cartoncini e scritte dal video senza nasconderlo */}
      <div style={{ position: "absolute", left: 0, top: 230, width: 1080, height: 1690, background: "linear-gradient(180deg, rgba(10,22,8,0) 0%, rgba(10,22,8,0.5) 9%, rgba(10,22,8,0.56) 80%, rgba(10,22,8,0.72) 100%)" }} />
      {/* titolo sotto la fascia libera con il volto */}
      <div style={{ position: "absolute", left: 0, width: 980, top: TITLE, textAlign: "center" }}>
        <Box size={100} green rot={-1.5} k={1 + 0.02 * Math.sin((f / 30) * Math.PI * 0.8)}>Corsa: miti e verità</Box>
      </div>
      <div style={{ position: "absolute", left: 0, width: 980, top: HAND, textAlign: "center" }}>
        <div style={{ display: "inline-block", filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.7))" }}><Hand size={64} color="#fff" rot={-1.5}>mandalo a chi ha il dubbio</Hand></div>
      </div>
      {/* intestazioni */}
      {([["Mito", X0, LW, KIT.ink], ["Verità", RX, RW, KIT.green]] as [string, number, number, string][]).map(([t, x, w, c], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: HEAD, width: w, height: 72, borderRadius: 36, background: c, border: "4px solid #fff", boxSizing: "border-box", boxShadow: "0 5px 12px rgba(24,31,34,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 64, letterSpacing: 2, color: "#fff", textTransform: "uppercase" }}>{t}</div>
      ))}
      {/* cinque righe, tutte a schermo dall'inizio; l'onda le tocca una alla volta */}
      {ROWS.map((r, i) => {
        const y = TOP + i * (RH + GAP), t = f - (WAVE + i * P);
        const shake = bump(t, 0, 14) * Math.sin(t * 1.9) * 5, pop = bump(t, 16, 40), dart = bump(t, 6, 24);
        const done = sp(f, WAVE + i * P + 24, 11, 190, 0.55);                // la spunta resta dopo il passaggio dell'onda
        const sweep = (t - 16) / 22;                                          // riflesso che attraversa la verità
        return (
          <React.Fragment key={i}>
            <div style={{ ...cell, left: X0, top: y, width: LW, background: "#fff", transform: `translateX(${shake}px)` }}>
              <div style={{ width: 70, display: "flex", justifyContent: "center", flexShrink: 0, paddingLeft: 6, transform: `rotate(${bump(t, 0, 14) * 90}deg) scale(${1 + 0.3 * bump(t, 0, 14)})` }}><Cross s={50} /></div>
              <div style={{ ...txt, flex: 1, color: KIT.ink, paddingRight: 12 }}>«{r.m[0]}<br />{r.m[1]}»</div>
            </div>
            <div style={{ ...cell, left: RX, top: y, width: RW, background: KIT.mint, transform: `scale(${1 + 0.05 * pop})`, boxShadow: `0 6px 16px rgba(24,31,34,0.22), 0 0 0 ${6 * pop}px ${KIT.green}` }}>
              <div style={{ ...txt, flex: 1, color: KIT.deep, paddingLeft: 8 }}>{r.v[0]}<br />{r.v[1]}</div>
              <div style={{ width: 92, height: RH, flexShrink: 0, position: "relative", overflow: "hidden" }}>
                {vid(`miti/${r.img}.mp4`, { position: "absolute", left: 0, top: 0, width: 92, height: RH, objectFit: "cover" }, [70, 20, 60, 100, 100][i])}
              </div>
              {sweep > 0 && sweep < 1 ? <div style={{ position: "absolute", left: -120 + sweep * (RW + 160), top: -20, width: 90, height: RH + 40, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.75), rgba(255,255,255,0))", transform: "skewX(-18deg)" }} /> : null}
            </div>
            <div style={{ position: "absolute", left: RX + RW - 50, top: y + RH - 50, transform: `scale(${done})`, opacity: c01(done * 2) }}><Check s={44} /></div>
            <div style={{ position: "absolute", left: AX - 29, top: y + RH / 2 - 29, transform: `translateX(${dart * 12}px) scale(${1 + 0.28 * dart})` }}><Arrow f={f} s={58} ph={i * 5} /></div>
          </React.Fragment>
        );
      })}
      {/* banner della guida, con la copertina */}
      <div style={{ position: "absolute", left: X0, top: BAN, width: 900, height: 184, borderRadius: 34, background: KIT.green, border: "5px solid #fff", boxSizing: "border-box", boxShadow: "0 8px 18px rgba(24,31,34,0.3)", transform: `scale(${1 + 0.03 * bump(bt, 0, 30)})` }}>
        <div style={{ position: "absolute", left: 216, top: 0, width: 672, height: 174, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 2, fontFamily: SAIRA, fontWeight: 700, fontSize: 64, lineHeight: 1.08, letterSpacing: -0.6, color: "#fff", whiteSpace: "nowrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span>Commenta</span>
            <span style={{ background: KIT.mint, color: KIT.deep, fontWeight: 900, padding: "0 14px", borderRadius: 8, display: "inline-block", transform: `rotate(-1.5deg) scale(${1 + 0.06 * Math.max(0, Math.sin((f / 30) * Math.PI * 1.3)) + 0.12 * bump(bt, 0, 30)})` }}>{word}</span>
          </div>
          <div>e ricevi la guida gratuita</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: X0 + 20, top: BAN - 66, width: 178, height: 251, transform: `translateY(${bob * 4}px) rotate(${-4 + bob * 1.4}deg) scale(${1 + 0.07 * bump(bt, 0, 34)})`, boxShadow: "0 10px 20px rgba(0,0,0,0.4)", border: "5px solid #fff", boxSizing: "border-box", borderRadius: 8, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile("cn/guide/guida2027.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </AbsoluteFill>
  );
};
