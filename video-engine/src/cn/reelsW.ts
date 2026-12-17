// WEBINAR «Il nuovo coaching Correre Naturale» del 17 novembre 2026 (Drive, 2 h 02 min, Full HD a 25 fps): serie W.
// Il sorgente è ORIZZONTALE: slide del brand con Daniele in un riquadro piccolo (in basso a destra 242 px, in basso a sinistra 304 px,
// a volte in alto a destra); a tutto schermo solo da 7:14 a 10:56. I reel sono «a pannello» (src/cn/Web.tsx, prop `web`): slide in alto,
// Daniele in una finestra sotto, sottotitoli sotto la finestra. Master orizzontale: scripts/w_master.py.
// Non si usano: il filmato iniziale (0:00-6:20, persone terze), prezzi, scadenze e codice QR dell'offerta (scaduta), le slide con il QR.
// wordsW.json = testo scritto a mano frase per frase (Whisper qui non mette punteggiatura) + tempi allineati (scripts/w_text.py, work/web17/testi.json).
import wordsW from "./wordsW.json";
import type { CNReelProps, WebRect } from "./types";
import { fromSrc } from "./merge";
import type { ReelDef } from "./reels51";
import { webPanel } from "./Web";

const SRC = "web17/web17_src.mp4";
const master = (id: string) => `web17/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));
// reel che partono a frase iniziata: la prima parola prende la maiuscola
const CAPS: Record<number, string> = { 2501640: " Toglietevi", 2571880: " La", 1553240: " Più", 1562080: " Ci", 1647910: " state", 1902040: " Oggi" };
// tempi corretti a mano (inizio in ms → inizio vero): «Il» di «Il terzo esercizio» è quasi muto e l'allineamento lo anticipava sulla parola prima
const TIME: Record<number, [number, number]> = { 2642350: [2643050, 2643450], 1577880: [1578620, 1578900] };
const WORDS = (wordsW as CNReelProps["words"]).map((w) => ({ ...w, ...(CAPS[w.startMs] ? { text: CAPS[w.startMs] } : {}), ...(TIME[w.startMs] ? { startMs: TIME[w.startMs][0], endMs: TIME[w.startMs][1] } : {}) }));

const base = {
  src: SRC,
  words: WORDS,
  blendFrames: 0,
  ctaSeconds: 8,
  wordOffset: -0.06,
  wordFix: {} as Record<string, string>,
  hook: null,
  gfxShift: 0,
  gfxScale: 1,
  capShift: 62,
  tailSeconds: 0.7,
  tailSlow: 3,
  ctaLead: 0,
  look: "pro" as const,
  font2: "serif" as const,
};
const KICKER = "Dal webinar";
const COVER = "web17/masters/W-cover.mp4";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #corsanaturale #tecnicadicorsa`;
const ASK = (title: string, invite: string, typed: string, options?: string[]) => ({ word: "NEI COMMENTI", title, ask: { ...(options ? { options } : {}), invite, action: "comment" as const, typed } });
// riquadro di Daniele nel sorgente (senza il bordo): in basso a sinistra e in basso a destra
const PIP_SX: WebRect = [14, 768, 300, 300], PIP_SX_S: WebRect = [13, 834, 234, 234], PIP_DX: WebRect = [1674, 834, 234, 234];
/** numero e nome del passo sopra il pannello, avanzamento sotto: posizioni ricavate dalla vista */
const stepAt = (r: WebRect) => { const b = webPanel(r); return { y: Math.round(b.y - 138), y2: Math.round(b.y + b.h + 44) }; };

// W1 · il test dei tre movimenti del piede (slide «Quanto è pronto il tuo corpo?», 41:36-46:00). Tolti: l'invito ad alzarsi, le pause lunghe,
// «non vorrei mandarvi a dormire delusi», la parte sul piede che «scende in giù»; si chiude su «un tripode per natura».
// Il pezzo del terzo esercizio parte a 2642,92: fino a 2642,5 c'è ancora la coda di «instabile» della frase prima.
const SEG1 = cut([2501.56, 2504.42], [2505.13, 2509.48], [2538.17, 2543.28], [2544.26, 2547.52], [2549.26, 2552.96], [2554.08, 2563.34], [2571.72, 2584.24], [2642.92, 2646.86], [2649.94, 2654.1]);
const s1 = (src: number) => fromSrc(src, SEG1);
const IT1: WebRect[] = [[1105, 30, 706, 320], [1105, 356, 706, 320], [1105, 695, 706, 320]];
const W1: ReelDef = {
  id: "W1-alluce",
  title: "I tuoi piedi sono pronti per correre? Il test dei tre movimenti",
  cover: { kicker: KICKER, lines: ["I tuoi piedi", "sono pronti per correre?"], accent: "pronti per correre?", master: COVER, frame: 382 },
  props: { ...base, master: master("W1-alluce"), segments: SEG1,
    // nei primi tre secondi il riquadro viene spostato da destra a sinistra e poi ingrandito (tempi esatti: scripts/w_pip.py sul master)
    web: { pip: PIP_DX, pips: [{ at: 52 / 30, box: PIP_SX_S }, { at: 93 / 30, box: PIP_SX }], views: [{ at: s1(2538.17), rect: IT1[0] }, { at: s1(2549.26), rect: IT1[1] }, { at: s1(2571.72) }, { at: s1(2642.92), rect: IT1[2] }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s1(2538.17), kicker: "fai il test", lines: ["I tuoi piedi", "sono pronti"], box: "per correre?" },
      { kind: "eweb", v: "step", at: s1(2538.17), dur: s1(2549.26) - s1(2538.17), n: 1, of: 3, label: "Primo esercizio", ...stepAt(IT1[0]) },
      { kind: "eweb", v: "step", at: s1(2549.26), dur: s1(2571.72) - s1(2549.26), n: 2, of: 3, label: "Il più importante", ...stepAt(IT1[1]) },
      { kind: "eweb", v: "key", at: s1(2571.72), dur: s1(2642.92) - s1(2571.72), small: "La struttura più importante", small2: "per la locomozione umana", big: "L'alluce", note: "se non funziona, niente", items: ["Stare in piedi", "Camminare", "Correre"], cross: true, cues: ["locomozione", "l'alluce.", "funziona,", "piedi,", "camminare", "correre"] },
      { kind: "eweb", v: "step", at: s1(2642.92), dur: s1(2654.1) - s1(2642.92), n: 3, of: 3, label: "Il più difficile", ...stepAt(IT1[2]) },
    ],
    sfx: [
      { at: s1(2538.17), file: "whoosh", vol: 0.07 },
      { at: s1(2549.26), file: "tick", vol: 0.09 },
      { at: s1(2576.9), word: "l'alluce.", file: "impatto", vol: 0.08 },
      { at: s1(2642.92), file: "swish", vol: 0.07 },
    ],
    cta: ASK("Quale dei tre movimenti ti è riuscito?", "Scrivilo nei commenti", "Il primo sì, il tripode…", ["Tutti e tre", "Solo il primo", "Nessuno"]),
  },
  didascalia: CAP(`I tuoi piedi sono pronti per correre? Fai il test dei tre movimenti.

Togliti le scarpe e i calzini. Primo: spingi con le dita a terra e solleva solo gli alluci. Secondo, il più importante: alza le altre dita e spingi con l'alluce a terra. Terzo, il più difficile: il tripode, alluce e mignolo a terra e le altre dita sollevate.

L'alluce è la struttura più importante per la locomozione umana: se non funziona, non puoi stare in piedi, camminare e correre correttamente.`, "Quale dei tre movimenti ti è riuscito? Scrivilo nei commenti."),
};

// W2 · «un pesce che si infortuna nuotando» (25:53-26:36): la corsa è la nostra forma di locomozione eppure è lo sport con più traumi.
// Niente slide (quella a schermo parla d'altro): solo frasi nella zona del pannello. Parte da «Più persone corrono…» (tolto «sempre», attaccato alla parola prima).
const SEG2 = cut([1553.18, 1560.34], [1561.92, 1572.6], [1578.6, 1586.04], [1586.84, 1596.3]);
const s2 = (src: number) => fromSrc(src, SEG2);
const W2: ReelDef = {
  id: "W2-pesce",
  title: "Un pesce si fa male nuotando? La corsa è lo sport con più traumi",
  cover: { kicker: KICKER, lines: ["Un pesce si fa male", "nuotando?"], accent: "nuotando?", master: COVER, frame: 86 },
  props: { ...base, master: master("W2-pesce"), segments: SEG2,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s2(1561.92), kicker: "pensaci", lines: ["Un pesce", "si fa male"], box: "nuotando?" },
      { kind: "eweb", v: "lines", at: s2(1561.92), dur: s2(1569.2) - s2(1561.92), rows: [{ t: "Ci sarà un motivo se", s: "serif" }, { t: "La nostra locomozione", s: "mid" }, { t: "Oggi ci fa male", s: "big" }], cues: ["ci", "nostra", "oggi"] },
      { kind: "eweb", v: "lines", at: s2(1569.2), dur: s2(1579.1) - s2(1569.2), rows: [{ t: "La corsa è lo sport", s: "serif" }, { t: "con il più alto tasso di", s: "serif" }, { t: "Traumi", s: "lime" }], cues: ["La", "con", "traumi."] },
      { kind: "eweb", v: "lines", at: s2(1579.1), dur: s2(1586.0) - s2(1579.1), gap: 30, rows: [{ t: "Pesce|nuotando", s: "pair" }, { t: "Uccello|volando", s: "pair" }, { t: "Canguro|saltando", s: "pair" }], cues: ["pesce", "uccello", "canguro"] },
      { kind: "eweb", v: "lines", at: s2(1586.84), dur: s2(1596.25) - s2(1586.84), rows: [{ t: "Correre sta all'uomo", s: "mid" }, { t: "come volare sta all'uccello", s: "serif" }, { t: "E ci facciamo male", s: "mid" }, { t: "con qualcosa che, in teoria, è", s: "serif" }, { t: "Naturale", s: "lime" }], cues: ["Correre", "volare", "male", "qualcosa", "teoria,"] },
    ],
    sfx: [
      { at: s2(1561.92), file: "swish", vol: 0.07 },
      { at: s2(1571.8), word: "traumi.", file: "impatto", vol: 0.08 },
      { at: s2(1579.18), word: "pesce", file: "pop", vol: 0.08 },
      { at: s2(1595.08), word: "teoria,", file: "brillantini", vol: 0.06 },
    ],
    cta: ASK("Ti sei mai fatto male correndo?", "Raccontalo nei commenti", "Sì, il ginocchio…", ["Sì, più volte", "Una volta", "Mai"]),
  },
  didascalia: CAP(`Un pesce si fa male nuotando? Un uccello volando? Un canguro saltando?

Più persone corrono e più centri di terapia ci sono per rimettere a posto chi si fa male correndo. La corsa è lo sport con il più alto tasso di traumi.

Eppure correre sta all'uomo come volare sta all'uccello: è la nostra forma di locomozione. Ci stiamo facendo male con qualcosa che, in teoria, è naturale.`, "Ti sei mai fatto male correndo? Raccontalo nei commenti."),
};

// W3 · «allenarsi per correre, poi correre per allenarsi» (26:47-28:03), slide «L'ordine giusto». Tolti: «si sta,» (ripetizione), l'elenco di tabelle
// e app (va nel reel W7), «stanno,» (ripetizione), «Che cosa vuol dire allenarsi per correre?»; si chiude sulle due fasi, con la slide intera.
const SEG3 = cut([1607.42, 1611.4], [1613.28, 1615.28], [1631.76, 1637.1], [1639.37, 1644.27], [1646.03, 1647.1], [1647.95, 1653.69], [1657.11, 1683.15]);
const s3 = (src: number) => fromSrc(src, SEG3);
const ORD = { g1: [264, 575, 688, 290] as WebRect, g2: [968, 440, 676, 425] as WebRect, tutto: [270, 100, 1380, 770] as WebRect };
const W3: ReelDef = {
  id: "W3-ordine",
  title: "Corri per allenarti? Stai saltando la prima fase",
  cover: { kicker: KICKER, lines: ["Corri per allenarti?", "Salti la prima fase"], accent: "la prima fase", master: COVER, frame: 584 },
  props: { ...base, master: master("W3-ordine"), segments: SEG3,
    web: { pip: PIP_DX, views: [{ at: s3(1633.4), rect: ORD.g2 }, { at: s3(1639.37) }, { at: s3(1646.03), rect: ORD.g1 }, { at: s3(1657.11) }, { at: s3(1677.81), rect: ORD.tutto }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s3(1633.4), kicker: "l'ordine giusto", lines: ["Corri per", "allenarti?"], box: "Salti un pezzo" },
      { kind: "eweb", v: "lines", at: s3(1639.37), dur: s3(1644.2) - s3(1639.37), rows: [{ t: "Mai bugia e mai problema", s: "serif" }, { t: "Fu più grande", s: "big" }], cues: ["Mai", "fu"] },
      { kind: "eweb", v: "lines", at: s3(1657.11), dur: s3(1677.81) - s3(1657.11), gap: 22, rows: [{ t: "Fin quando non hai", s: "serif" }, { t: "Imparato l'abilità", s: "mid" }, { t: "Preparato il corpo", s: "mid" }, { t: "Capito come allenarti", s: "mid" }, { t: "non puoi", s: "serif" }, { t: "Correre per allenarti", s: "lime" }], max: 150, cues: ["Fin", "imparato", "preparato", "sapete", "non", "correre"] },
    ],
    sfx: [
      { at: s3(1633.4), file: "whoosh", vol: 0.07 },
      { at: s3(1643.31), word: "fu", file: "impatto", vol: 0.08 },
      { at: s3(1646.03), file: "swish", vol: 0.07 },
      { at: s3(1659.37), word: "imparato", file: "tick", vol: 0.09 },
      { at: s3(1677.81), file: "pop", vol: 0.07 },
    ],
    cta: ASK("Tu da quale fase sei partito?", "Scrivilo nei commenti", "Dalla seconda…", ["Dalla prima", "Dalla seconda"]),
  },
  didascalia: CAP(`Corri per allenarti? Probabilmente stai saltando la prima fase.

La maggior parte delle persone esce, corre e pensa che basti correre per migliorare. Mai bugia fu più grande: prima ci si allena per correre, poi si corre per allenarsi.

Finché non hai imparato l'abilità, preparato il corpo e capito come allenarti, gestire le intensità e ascoltarti, non puoi correre per allenarti.`, "Tu da quale fase sei partito? Scrivilo nei commenti."),
};

// Slide «Finché non impari, non puoi migliorare facendo.» (28:14-29:38 e 30:26-31:38): riquadri del sorgente
const FIN = { chitarra: [330, 240, 400, 300] as WebRect, nuoto: [790, 240, 400, 300] as WebRect, corridori: [600, 770, 720, 300] as WebRect };

// W4 · la chitarra e il nuoto (28:20-29:57). Tolti: «ed è la fase due, il correre per allenarsi» (rimanda alla slide prima), la pausa dentro
// «davanti l'altro e… ci sembra di correre», l'esempio dell'inglese, «Capite da questi esempi…»; si chiude su «per quello si è inefficienti».
const SEG4 = cut([1699.93, 1705.86], [1710.77, 1716.63], [1719.89, 1735.15], [1737.25, 1744.46], [1747.05, 1748.07], [1749.61, 1752.01], [1787.07, 1788.37], [1789.19, 1796.63]);
const s4 = (src: number) => fromSrc(src, SEG4);
const W4: ReelDef = {
  id: "W4-chitarra",
  title: "Suoneresti la chitarra senza impararla? Con la corsa lo facciamo tutti",
  cover: { kicker: KICKER, lines: ["Suoneresti la chitarra", "senza impararla?"], accent: "senza impararla?", master: COVER, frame: 600 },
  props: { ...base, master: master("W4-chitarra"), segments: SEG4,
    web: { pip: PIP_DX, views: [{ at: s4(1710.77), rect: FIN.chitarra }, { at: s4(1719.89), rect: FIN.nuoto }, { at: s4(1737.25) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s4(1710.77), kicker: "pensa alla chitarra", lines: ["La suoneresti", "senza"], box: "impararla?" },
      { kind: "eweb", v: "lines", at: s4(1737.25), dur: s4(1752.0) - s4(1737.25), gap: 20, rows: [{ t: "Con la corsa", s: "serif" }, { t: "Non lo vedi", s: "big" }, { t: "un piede davanti all'altro", s: "serif" }, { t: "e ti sembra di correre", s: "mid" }, { t: "Saltiamo la prima fase", s: "lime" }], max: 150, cues: ["Con", "non", "piede", "sembra", "saltiamo"] },
      { kind: "eweb", v: "lines", at: s4(1787.07), dur: s4(1796.6) - s4(1787.07), gap: 20, rows: [{ t: "Non funziona così", s: "big" }, { t: "Per questo", s: "serif" }, { t: "Ci si fa male", s: "mid" }, { t: "Non si migliora", s: "mid" }, { t: "Si fa continua fatica", s: "mid" }, { t: "Inefficienti", s: "lime" }], max: 150, cues: ["non", "Per", "male,", "migliora", "fatica,", "inefficienti."] },
    ],
    sfx: [
      { at: s4(1710.77), file: "whoosh", vol: 0.07 },
      { at: s4(1719.89), file: "pop", vol: 0.07 },
      { at: s4(1737.25), file: "swish", vol: 0.07 },
      { at: s4(1750.37), word: "saltiamo", file: "impatto", vol: 0.08 },
      { at: s4(1787.07), file: "tick", vol: 0.09 },
    ],
    cta: ASK("Tu hai mai imparato a correre?", "Scrivilo nei commenti", "No, ho sempre corso e basta…", ["Sì, me l'hanno insegnato", "No, mai", "Ci sto provando"]),
  },
  didascalia: CAP(`Suoneresti la chitarra senza averla mai imparata? Con la corsa lo facciamo tutti.

Se non impari prima a suonare, non puoi suonare per migliorare. Se non impari a nuotare, nuotando non migliorerai mai. Nel nuoto e nella chitarra lo vedi subito. Con la corsa no: basta mettere un piede davanti all'altro e ci sembra di correre. E così saltiamo la prima fase.

Per questo ci si fa male, non si migliora, si fa continua fatica.`, "Tu hai mai imparato a correre? Scrivilo nei commenti."),
};

// W5 · «nella corsa c'è impatto» (30:28-31:37). Tolti: «Non imparerete mai a suonare…» e «Se pensate di migliorare solo strimpellando» (già nel W4),
// «e tra poco vi mostrerò che cosa vuol dire correre male», la ripetizione dei 25 metri; si chiude su «il vostro corpo non vi abbandonerà».
const SEG5 = cut([1828.42, 1832.36], [1840.19, 1844.86], [1845.62, 1848.99], [1850.96, 1856.64], [1860.38, 1870.8], [1874.92, 1876.9], [1877.32, 1879.12], [1880.9, 1897.52]);
const s5 = (src: number) => fromSrc(src, SEG5);
const W5: ReelDef = {
  id: "W5-impatto",
  title: "Correre male ha un prezzo: nella corsa c'è impatto",
  cover: { kicker: KICKER, lines: ["Correre male", "ha un prezzo"], accent: "ha un prezzo", master: COVER, frame: 296 },
  props: { ...base, master: master("W5-impatto"), segments: SEG5,
    web: { pip: PIP_DX, views: [{ at: s5(1850.96), rect: FIN.corridori }, { at: s5(1860.38), rect: FIN.nuoto }, { at: s5(1877.32), rect: FIN.corridori }, { at: s5(1880.9) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s5(1845.62), kicker: "la differenza", lines: ["Correre male", "ha un"], box: "prezzo" },
      { kind: "eweb", v: "lines", at: s5(1845.62), dur: s5(1850.96) - s5(1845.62), rows: [{ t: "Con la corsa", s: "serif" }, { t: "Non solo", s: "mid" }, { t: "Non migliori", s: "big" }], cues: ["La", "non", "migliorate:"] },
      { kind: "eweb", v: "lines", at: s5(1880.9), dur: s5(1897.5) - s5(1880.9), gap: 20, rows: [{ t: "Un grosso problema", s: "big" }, { t: "Prima o poi", s: "serif" }, { t: "Qualcosa si rompe", s: "mid" }, { t: "Lasci perdere", s: "mid" }, { t: "Corri con gli antidolorifici", s: "mid" }, { t: "Il corpo ti abbandona", s: "lime" }], max: 140, cues: ["grosso", "prima", "qualcosa", "lascerete", "ibuprofene,", "abbandonerà."] },
    ],
    sfx: [
      { at: s5(1845.62), file: "swish", vol: 0.07 },
      { at: s5(1853.8), word: "impatto,", file: "impatto", vol: 0.08 },
      { at: s5(1860.38), file: "pop", vol: 0.07 },
      { at: s5(1880.9), file: "whoosh", vol: 0.07 },
      { at: s5(1884.54), word: "rompe,", file: "scatto", vol: 0.08 },
    ],
    cta: ASK("Hai mai corso sopra a un dolore?", "Raccontalo nei commenti", "Sì, per mesi…", ["Sì, spesso", "Qualche volta", "Mai"]),
  },
  didascalia: CAP(`Correre male ha un prezzo: nella corsa c'è impatto.

Con la chitarra, male che va, strimpelli. Con il nuoto e con l'inglese, male che va, non migliori. Con la corsa non solo non migliori: ti fai anche male. Perché se quell'impatto non lo sai gestire, fai dei danni.

Prima o poi qualcosa si rompe, prima o poi lasci perdere, prima o poi ti ritrovi a correre grazie agli antidolorifici e alle sedute di terapia.`, "Hai mai corso sopra a un dolore? Raccontalo nei commenti."),
};

// W6 · «una tabella si occupa di te al 5%» (33:33-34:10), slide «Una tabella ti dice quanto correre. Ma chi si occupa di te?».
// Solo le pause lunghe tolte; si chiude sulla domanda «come faccio?».
const SEG6 = cut([2013.17, 2021.29], [2022.59, 2033.04], [2033.89, 2042.93], [2043.39, 2049.95]);
const s6 = (src: number) => fromSrc(src, SEG6);
const TAB = { domande: [1060, 90, 780, 500] as WebRect };
const W6: ReelDef = {
  id: "W6-tabella",
  title: "La tua tabella non ti ha mai visto correre",
  cover: { kicker: KICKER, lines: ["La tua tabella", "non ti ha mai visto correre"], accent: "non ti ha mai visto correre", master: COVER, frame: 640 },
  props: { ...base, master: master("W6-tabella"), segments: SEG6,
    web: { pip: PIP_DX, views: [{ at: s6(2022.59), rect: TAB.domande }, { at: s6(2033.89) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s6(2022.59), kicker: "la tua tabella", lines: ["Non ti ha", "mai visto"], box: "correre" },
      { kind: "eweb", v: "lines", at: s6(2033.89), dur: s6(2049.9) - s6(2033.89), gap: 20, rows: [{ t: "Dal migliore al mondo", s: "serif" }, { t: "La tabella per il nuoto", s: "mid" }, { t: "Ma non so nuotare", s: "big" }, { t: "Il piano del miglior tennista", s: "mid" }, { t: "Ma non so giocare", s: "lime" }], max: 150, cues: ["migliore", "tabella", "non", "tennista", "non"] },
    ],
    sfx: [
      { at: s6(2020.45), word: "al", file: "impatto", vol: 0.08 },
      { at: s6(2022.59), file: "whoosh", vol: 0.07 },
      { at: s6(2033.89), file: "swish", vol: 0.07 },
      { at: s6(2040.29), word: "non", file: "tick", vol: 0.09 },
    ],
    cta: ASK("Qualcuno ti ha mai visto correre?", "Scrivilo nei commenti", "No, seguo una tabella…", ["Sì, un coach", "Solo in video", "No, mai"]),
  },
  didascalia: CAP(`La tua tabella non ti ha mai visto correre.

Una tabella, un piano di allenamento, si occupa di te al 5%: non sa come corri. A volte nemmeno i coach che ti seguono ti hanno visto correre, figuriamoci le tabelle.

È come andare dal migliore al mondo e chiedergli una tabella per il nuoto: te la dà, entri in acqua e non sai nuotare. E quindi?`, "Qualcuno ti ha mai visto correre? Scrivilo nei commenti."),
};

// W7 · «oggi un piano lo trovi ovunque» (31:42-32:39), slide con il tablet. Tolti: «C'è un altro problema: che», gli elenchi lunghi di tabelle
// e di app; si chiude su «per poter correre per allenarsi».
const SEG7 = cut([1902.02, 1904.54], [1905.62, 1909.04], [1915.5, 1917.58], [1926.48, 1941.58], [1945.22, 1946.48], [1947.7, 1959.64]);
const s7 = (src: number) => fromSrc(src, SEG7);
const PIANO: WebRect = [820, 170, 1060, 660];
const W7: ReelDef = {
  id: "W7-piano",
  title: "Hai già una tabella di allenamento? Non basta",
  cover: { kicker: KICKER, lines: ["Hai già una tabella?", "Non basta"], accent: "Non basta", master: COVER, frame: 216 },
  props: { ...base, master: master("W7-piano"), segments: SEG7,
    web: { pip: PIP_DX, views: [{ at: s7(1905.62), rect: PIANO }, { at: s7(1945.22) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s7(1905.62), kicker: "tabelle, app, orologi", lines: ["Hai già", "una tabella?"], box: "Non basta" },
      { kind: "eweb", v: "step", at: s7(1905.62), dur: s7(1915.5) - s7(1905.62), n: 1, of: 5, label: "Tabelle", ...stepAt(PIANO) },
      { kind: "eweb", v: "step", at: s7(1915.5), dur: s7(1926.48) - s7(1915.5), n: 2, of: 5, label: "App", ...stepAt(PIANO) },
      { kind: "eweb", v: "step", at: s7(1926.48), dur: s7(1930.6) - s7(1926.48), n: 3, of: 5, label: "Orologi", ...stepAt(PIANO) },
      { kind: "eweb", v: "step", at: s7(1930.6), dur: s7(1936.22) - s7(1930.6), n: 4, of: 5, label: "Intelligenza artificiale", ...stepAt(PIANO) },
      { kind: "eweb", v: "step", at: s7(1936.22), dur: s7(1941.5) - s7(1936.22), n: 5, of: 5, label: "Coach", ...stepAt(PIANO) },
      { kind: "eweb", v: "lines", at: s7(1945.22), dur: s7(1959.6) - s7(1945.22), gap: 20, rows: [{ t: "Non basta", s: "big" }, { t: "Una tabella non serve a niente", s: "serif" }, { t: "se prima non fai", s: "serif" }, { t: "Tutto quello che serve", s: "mid" }, { t: "Per correre", s: "lime" }], max: 170, cues: ["non", "tabella", "se", "tutto", "correre"] },
    ],
    sfx: [
      { at: s7(1905.62), file: "whoosh", vol: 0.07 },
      { at: s7(1915.5), file: "tick", vol: 0.09 },
      { at: s7(1930.6), file: "blip", vol: 0.07 },
      { at: s7(1945.22), file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Tu da dove prendi il tuo piano?", "Scrivilo nei commenti", "Da un'app…", ["Tabella o app", "Orologio o AI", "Un coach"]),
  },
  didascalia: CAP(`Hai già una tabella di allenamento? Non basta.

Oggi un piano lo trovi ovunque: tabelle da scaricare a centinaia, app nate come funghi, orologi che ti danno già i piani, l'intelligenza artificiale, i coach.

Il problema è che avere una tabella non ti serve a niente se prima non fai tutto quello che serve per poter correre per allenarti.`, "Tu da dove prendi il tuo piano? Scrivilo nei commenti."),
};

export const REELSW: ReelDef[] = [W1, W2, W3, W4, W5, W6, W7];
