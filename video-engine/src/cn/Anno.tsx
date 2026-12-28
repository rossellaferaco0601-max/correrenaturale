import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { KIT } from "./Elements57";

/* Y2 «Il 2027 sta arrivando» (Ross 28/12, da una reference: «2027 is coming. delete negative people. forget your past. accept your
   mistake. restart your life.», scritte bianche piccole e pulite sopra una persona di spalle che corre, in penombra).
   Ross: «il format del reel deve essere quello originale ma in italiano» → stessa impaginazione e stesse frasi tradotte, niente titoli
   grandi del brand kit: una riga in alto con l'anno in grassetto, poi quattro righe «verbo in grassetto + resto leggero» che entrano
   una alla volta. In più, chiesto da Ross, il banner «scarica la guida» in fondo (cartoncino del brand kit, a sinistra dei pulsanti di
   Instagram, entro i 1640 px). Sfondo: Daniele di spalle dal drone, scurito (scripts/anno_bg.sh). Muto: la musica la mette Ross. */
loadBarlow("normal", { weights: ["400", "800"], subsets: ["latin"] });
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
const BARLOW = "'Barlow', sans-serif", SAIRA = "'Saira Condensed', sans-serif";
export const ANNO = { FRAMES: 300, FPS: 30 };
// v2 (Ross: «le scritte sulle cose da fare devono essere inerenti alla guida»): le quattro righe vengono dal «manifesto del runner
// naturale» della guida «Il 2027, corriamolo bene» (pag. 10), messe all'imperativo come nell'originale
const ROWS: [string, string][] = [["corri", "meglio, non più forte."], ["ascolta", "il corpo."], ["rispetta", "i tuoi tempi."], ["affidati", "a un metodo."]];
const AT = [36, 72, 108, 144], BAN = 186;                    // una riga ogni 1,2 s; banner a 6,2 s, resta 3,8 s
const SH = "0 2px 14px rgba(0,0,0,0.75), 0 0 4px rgba(0,0,0,0.6)";
const fade = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Texts: React.FC<{ f: number }> = ({ f }) => (
  <>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 300, textAlign: "center", fontFamily: BARLOW, fontSize: 72, lineHeight: "96px", fontWeight: 400, color: "#fff", textShadow: SH, whiteSpace: "nowrap" }}>
      Il <span style={{ fontWeight: 800, fontSize: 92 }}>2027</span> sta arrivando.
    </div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 480, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: BARLOW, fontSize: 64, lineHeight: "88px", color: "#fff", textShadow: SH, whiteSpace: "nowrap" }}>
        {ROWS.map(([v, r], i) => {
          const k = fade(f, AT[i]);
          return (
            <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
              <span style={{ fontWeight: 800 }}>{v}</span> <span style={{ fontWeight: 400 }}>{r}</span>
            </div>
          );
        })}
      </div>
    </div>
  </>
);

// v3 (Ross: «scritte più in alto e la copertina della guida molto più grande»): titolo a y 300 e righe a y 480 (sotto i 220 px della
// zona sicura); la copertina è larga 380 px (prima 124) e sporge sopra il cartoncino, che ora ha tre righe a destra della copertina.
const Banner: React.FC<{ f: number; word: string }> = ({ f, word }) => {
  const k = fade(f, BAN, 12);
  const pulse = 1 + 0.045 * Math.max(0, Math.sin(((f - BAN - 20) / 30) * Math.PI * 1.4)) * (f > BAN + 20 && f < ANNO.FRAMES - 12 ? 1 : 0);
  return (
    <div style={{ position: "absolute", left: 40, top: 1050 + (1 - k) * 70, width: 900, height: 570, opacity: k }}>
      <div style={{ position: "absolute", left: 0, top: 292, width: 900, height: 278, backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", borderRadius: 18, boxShadow: "0 3px 0 rgba(24,31,34,0.18), 0 18px 40px rgba(0,0,0,0.55)" }} />
      <Img src={staticFile("cn/guide/guida2027.jpg")} style={{ position: "absolute", left: 34, top: 8, width: 380, height: 538, borderRadius: 10, border: "6px solid #fff", boxSizing: "border-box", transform: "rotate(-4deg)", boxShadow: "0 14px 34px rgba(0,0,0,0.55)" }} />
      <div style={{ position: "absolute", left: 444, top: 310, fontFamily: SAIRA, whiteSpace: "nowrap" }}>
        <div style={{ fontWeight: 900, fontSize: 64, lineHeight: "76px", color: KIT.ink, textTransform: "uppercase" }}>Scarica la guida</div>
        <div style={{ fontWeight: 900, fontSize: 64, lineHeight: "76px", color: KIT.green, textTransform: "uppercase" }}>gratuita</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
          <div style={{ fontWeight: 700, fontSize: 64, lineHeight: "76px", color: KIT.deep }}>Commenta</div>
          <div style={{ background: KIT.green, color: "#fff", fontWeight: 900, fontSize: 66, lineHeight: "76px", padding: "0 16px 4px", borderRadius: 12, transform: `scale(${pulse})` }}>{word}</div>
        </div>
      </div>
    </div>
  );
};

export const Anno: React.FC<{ word?: string }> = ({ word = "GUIDA" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("flex/anno_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.28)" }} />
      <Texts f={f} />
      <Banner f={f} word={word} />
    </AbsoluteFill>
  );
};

/** copertina: tutte le scritte e il banner, con il logo in alto */
export const AnnoCover: React.FC<{ word?: string }> = ({ word = "GUIDA" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("flex/anno_bg.mp4")} muted startFrom={250} style={{ width: 1080, height: 1920 }} />
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.28)" }} />
    <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: 415, top: 870, width: 250, height: (250 * 398) / 900 }} />
    <Texts f={ANNO.FRAMES} />
    <Banner f={BAN + 12} word={word} />
  </AbsoluteFill>
);
