import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { KIT } from "./Elements57";
import { Box, DarkBg, Hand } from "../avvento/Reel25";
import { big, c01, sp } from "./Tre";

/* Y3 · REEL DI FINE ANNO «Grazie per aver corso insieme a noi» (Ross 31/12): «un reel breve con spezzoni di tutte le testimonianze»,
   35 s, con la struttura scritta da lei. Del suo messaggio sono arrivate solo la fine della scena 2 («Un cambiamento nella propria
   corsa.»), la scena 3 e la scena 4: l'apertura e le altre righe della scena 2 sono RICOSTRUITE da me dai racconti veri di ogni
   allievo (schede delle testimonianze) e vanno sostituite con le sue appena le manda (testi in `HOOK` e `GOALS`).
   · scena 1 (0-4 s): nove volti a stacchi veloci + la frase d'apertura;
   · scena 2 (4-24 s): nove allievi da 2,2 s, ognuno con il suo traguardo; l'ultimo è la riga di Ross;
   · scena 3 (24-32 s): due sorrisi e i runner che corrono via sul prato + «Ma il traguardo più bello, anche quest'anno, è stato
     accompagnarvi a raggiungere i vostri» + «traguardi» nel riquadro sotto (correzione di Ross: la parola mancava);
   · scena 4 (32-35 s): logo + «Grazie per aver corso insieme a noi. Ci vediamo nel 2027.»
   Gli spezzoni hanno i sottotitoli dentro (a y≈1440): li copre il velo verde scuro che sale dal basso, pieno da y 1360. Volti sempre
   liberi: le scritte stanno da y 1080 in giù, dentro lo spazio sicuro dei reel (y 220-1480, x 40-940). Muto: niente parlato, niente
   sottotitoli, nessun suono aggiunto; la musica la mette Ross. Niente nomi degli allievi. */
export const GRAZIE = { FPS: 30, FRAMES: 1050, S2: 120, S3: 720, S4: 960 };
const VEIL = "12,30,8", CX = 540;   // scritte CENTRATE sullo schermo (Ross 31/12), larghe al massimo 800 px: così restano entro x 940
const HOOK: [string, string] = ["Nel 2026 avete raggiunto", "tanti traguardi"];
const GOALS: [string, string][] = [
  ["Una sei ore", "da 50 km"], ["Il primo", "trail"], ["Una mezza maratona", "a 60 anni"], ["Niente più", "infortuni"], ["Una gara finita", "stando bene"],
  ["Dagli infortuni", "ad amare la corsa"], ["Correre senza l'ansia", "del cronometro"], ["La costanza", "che mancava"], ["Un cambiamento", "nella propria corsa"],
];
const CLIP = 66;
const SHADOW = "0 4px 18px rgba(0,0,0,0.65)";

const Two: React.FC<{ f: number; at: number; a: string; b: string; size?: number; boxSize?: number }> = ({ f, at, a, b, size = 84, boxSize = 84 }) => {
  const e = sp(f, at, 12, 170, 0.6), e2 = sp(f, at + 4, 12, 170, 0.6);
  return (
    <div style={{ position: "absolute", left: CX - 400, width: 800, top: 1200, textAlign: "center" }}>
      <div style={{ ...big(size, "#fff"), textShadow: SHADOW, opacity: c01(e * 2.5), transform: `translateY(${26 * (1 - e)}px)` }}>{a}</div>
      <div style={{ marginTop: 14, opacity: c01(e2 * 2.5) }}><Box size={boxSize} rot={-1.5} k={0.8 + 0.2 * e2}>{b}</Box></div>
    </div>
  );
};

const Bg: React.FC<{ f: number }> = ({ f }) => {
  // ogni spezzone si avvicina appena (1 → 1,05), ancorato in alto: i volti restano dove sono
  const zoom = (local: number, len: number) => 1 + 0.05 * c01(local / len);
  const v = (src: string, k: number) => <OffthreadVideo src={staticFile(src)} muted style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: "50% 22%" }} />;
  const i2 = Math.min(8, Math.floor((f - GRAZIE.S2) / CLIP)), l2 = f - GRAZIE.S2 - i2 * CLIP;
  const l3 = f - GRAZIE.S3;
  return (
    <>
      <Sequence from={0} durationInFrames={GRAZIE.S2} layout="none">{v("grazie/s1.mp4", 1.02)}</Sequence>
      <Sequence from={GRAZIE.S2} durationInFrames={GRAZIE.S3 - GRAZIE.S2} layout="none">{v("grazie/s2.mp4", zoom(l2, CLIP))}</Sequence>
      <Sequence from={GRAZIE.S3} durationInFrames={GRAZIE.S4 - GRAZIE.S3 + 12} layout="none">{v("grazie/s3.mp4", l3 < 48 ? zoom(l3, 48) : l3 < 96 ? zoom(l3 - 48, 48) : 1 + 0.06 * c01((l3 - 96) / 144))}</Sequence>
    </>
  );
};

export const Grazie: React.FC = () => {
  const f = useCurrentFrame();
  const { S2, S3, S4 } = GRAZIE;
  const end = sp(f, S4, 16, 160, 0.8);                    // il verde sale e copre tutto per la chiusura
  const i2 = Math.min(8, Math.floor((f - S2) / CLIP));
  return (
    <AbsoluteFill style={{ background: `rgb(${VEIL})` }}>
      <Bg f={f} />
      {/* velo verde scuro che sale dal basso: pieno da y 1360 (copre i sottotitoli che gli spezzoni hanno dentro) */}
      <div style={{ position: "absolute", left: 0, top: 960, width: 1080, height: 960, background: `linear-gradient(180deg, rgba(${VEIL},0) 0px, rgba(${VEIL},0.5) 130px, rgba(${VEIL},0.9) 250px, rgba(${VEIL},1) 400px, rgba(${VEIL},1) 100%)` }} />
      {f < S2 ? <Two f={f} at={-30} a={HOOK[0]} b={HOOK[1]} size={76} boxSize={100} /> : null}
      {f >= S2 && f < S3 ? (
        <>
          <Two key={i2} f={f} at={S2 + i2 * CLIP} a={GOALS[i2][0]} b={GOALS[i2][1]} />
          {/* nove trattini: a che punto siamo */}
          <div style={{ position: "absolute", left: CX - 220, top: 1440, width: 440, display: "flex", gap: 8 }}>
            {GOALS.map((_, k) => <div key={k} style={{ flex: 1, height: 8, borderRadius: 4, background: k <= i2 ? KIT.mint : "rgba(255,255,255,0.28)" }} />)}
          </div>
        </>
      ) : null}
      {f >= S3 && f < S4 + 10 ? (() => {
        const e = sp(f, S3, 14, 150, 0.7), e2 = sp(f, S3 + 34, 12, 170, 0.6), e3 = sp(f, S3 + 64, 12, 170, 0.6), e4 = sp(f, S3 + 80, 13, 160, 0.7);
        return (
          <div style={{ position: "absolute", left: CX - 400, width: 800, top: 1022, textAlign: "center", opacity: 1 - c01(end * 3) }}>
            <div style={{ ...big(72, "#fff"), textShadow: SHADOW, opacity: c01(e * 2.5), transform: `translateY(${24 * (1 - e)}px)` }}>Ma il traguardo più bello,</div>
            <div style={{ display: "inline-block", marginTop: 2, opacity: c01(e * 2.5) }}><Hand size={66} color={KIT.mint} rot={-2}>anche quest'anno,</Hand></div>
            <div style={{ ...big(72, "#fff"), textShadow: SHADOW, marginTop: 4, opacity: c01(e2 * 2.5), transform: `translateY(${24 * (1 - e2)}px)` }}>è stato accompagnarvi</div>
            <div style={{ ...big(72, "#fff"), textShadow: SHADOW, marginTop: 2, opacity: c01(e3 * 2.5), transform: `translateY(${24 * (1 - e3)}px)` }}>a raggiungere i vostri</div>
            <div style={{ marginTop: 12, opacity: c01(e4 * 2.5) }}><Box size={96} rot={-1.5} k={0.8 + 0.2 * e4}>traguardi</Box></div>
          </div>
        );
      })() : null}
      {/* chiusura: il verde copre tutto, logo e saluto */}
      {f >= S4 ? (
        <AbsoluteFill style={{ opacity: c01(end * 2.2) }}>
          <div style={{ position: "absolute", left: 0, top: (1 - end) * 500, width: 1080, height: 1920 }}><DarkBg /></div>
          {(() => { const a = sp(f, S4 + 6, 13, 150, 0.7), b = sp(f, S4 + 16, 13, 160, 0.7), c = sp(f, S4 + 28, 12, 170, 0.6); return (
            <>
              <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: CX - 230, top: 470, width: 460, opacity: c01(a * 2), transform: `scale(${0.85 + 0.15 * a})` }} />
              <div style={{ position: "absolute", left: CX - 400, width: 800, top: 800, textAlign: "center" }}>
                <div style={{ ...big(90, "#fff"), opacity: c01(b * 2.5), transform: `translateY(${26 * (1 - b)}px)` }}>Grazie per aver corso<br />insieme a noi</div>
                <div style={{ marginTop: 40, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: c01(c * 2.5) }}>
                  <span style={{ ...big(78, "#fff") }}>Ci vediamo nel</span><Box size={92} rot={-2} k={0.8 + 0.2 * c}>2027</Box>
                </div>
                <div style={{ marginTop: 56, fontFamily: "'Barlow', sans-serif", fontWeight: 600, fontSize: 64, color: KIT.mint, opacity: c01(c * 2) }}>@correrenaturale</div>
              </div>
            </>
          ); })()}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** copertina: un sorriso degli allievi, il saluto e il logo */
export const GrazieCover: React.FC = () => (
  <AbsoluteFill style={{ background: `rgb(${VEIL})` }}>
    <OffthreadVideo src={staticFile("grazie/s3.mp4")} muted startFrom={92} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
    <div style={{ position: "absolute", left: 0, top: 900, width: 1080, height: 1020, background: `linear-gradient(180deg, rgba(${VEIL},0) 0px, rgba(${VEIL},0.5) 150px, rgba(${VEIL},0.9) 300px, rgba(${VEIL},1) 440px, rgba(${VEIL},1) 100%)` }} />
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1110, textAlign: "center" }}>
      <div style={{ ...big(104, "#fff"), textShadow: SHADOW }}>Grazie per aver corso</div>
      <div style={{ marginTop: 14 }}><Box size={104} rot={-1.5}>insieme a noi</Box></div>
      <Img src={staticFile("avvento/logo-bianco.png")} style={{ width: 300, marginTop: 60 }} />
    </div>
  </AbsoluteFill>
);
