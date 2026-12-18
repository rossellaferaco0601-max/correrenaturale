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
const CAPS: Record<number, string> = { 2501640: " Toglietevi", 2571880: " La", 1553240: " Più", 1562080: " Ci", 1647910: " state", 1902040: " Oggi", 2124610: " Chi", 2186810: " Avete", 2227740: " C'è", 2305930: " Imparare", 2929890: " Software,", 2341350: " L'hardware,", 2728930: " Quanti", 2796950: " Andiamo", 2847190: " La", 2893810: " Noi", 3117540: " Manca", 3136050: " Se", 3224000: " Vi", 1495330: " Se", 5347550: " I", 5644130: " Non", 7037650: " Non", 4691320: " Oggi", 6059700: " Serve", 7267160: " Io", 5291660: " Quanto", 5298760: " Quanto" };
// tempi corretti a mano (inizio in ms → inizio vero): «Il» di «Il terzo esercizio» è quasi muto e l'allineamento lo anticipava sulla parola prima
const TIME: Record<number, [number, number]> = { 2642350: [2643050, 2643450], 1577880: [1578620, 1578900], 1720230: [1721260, 1721420], 2159770: [2160440, 2160480], 2685550: [2687300, 2687400], 2458660: [2459420, 2459580], 3135790: [3135700, 3135780], 3168670: [3168670, 3169100] };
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
const PIP_SX: WebRect = [14, 768, 300, 300], PIP_SX_S: WebRect = [13, 834, 234, 234], PIP_DX: WebRect = [1674, 834, 234, 234], PIP_DX_S: WebRect = [1740, 900, 169, 169];   // PIP_DX_S: in basso a destra ma più piccolo (176 px), es. 33:33-33:41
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
  cover: { kicker: KICKER, lines: ["I tuoi piedi", "sono pronti per correre?"], accent: "pronti per correre?", master: COVER, frame: 98 },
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
  cover: { kicker: KICKER, lines: ["Un pesce si fa male", "nuotando?"], accent: "nuotando?", master: COVER, frame: 274 },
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
  cover: { kicker: KICKER, lines: ["Corri per allenarti?", "Salti la prima fase"], accent: "la prima fase", master: COVER, frame: 340 },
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
const SEG4 = cut([1699.93, 1705.86], [1710.77, 1716.63], [1721.1, 1735.15], [1737.25, 1744.46], [1747.05, 1748.07], [1749.61, 1752.01], [1787.07, 1788.37], [1789.19, 1796.63]);
const s4 = (src: number) => fromSrc(src, SEG4);
const W4: ReelDef = {
  id: "W4-chitarra",
  title: "Suoneresti la chitarra senza impararla? Con la corsa lo facciamo tutti",
  cover: { kicker: KICKER, lines: ["Suoneresti la chitarra", "senza impararla?"], accent: "senza impararla?", master: COVER, frame: 494 },
  props: { ...base, master: master("W4-chitarra"), segments: SEG4,
    web: { pip: PIP_DX, views: [{ at: s4(1710.77), rect: FIN.chitarra }, { at: s4(1721.1), rect: FIN.nuoto }, { at: s4(1737.25) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s4(1710.77), kicker: "pensa alla chitarra", lines: ["La suoneresti", "senza"], box: "impararla?" },
      { kind: "eweb", v: "lines", at: s4(1737.25), dur: s4(1752.0) - s4(1737.25), gap: 20, rows: [{ t: "Con la corsa", s: "serif" }, { t: "Non lo vedi", s: "big" }, { t: "un piede davanti all'altro", s: "serif" }, { t: "e ti sembra di correre", s: "mid" }, { t: "Saltiamo la prima fase", s: "lime" }], max: 150, cues: ["Con", "non", "piede", "sembra", "tutti"] },
      { kind: "eweb", v: "lines", at: s4(1787.07), dur: s4(1796.6) - s4(1787.07), gap: 20, rows: [{ t: "Non funziona così", s: "big" }, { t: "Per questo", s: "serif" }, { t: "Ci si fa male", s: "mid" }, { t: "Non si migliora", s: "mid" }, { t: "Si fa continua fatica", s: "mid" }, { t: "Inefficienti", s: "lime" }], max: 150, cues: ["non", "Per", "male,", "migliora", "fatica,", "inefficienti."] },
    ],
    sfx: [
      { at: s4(1710.77), file: "whoosh", vol: 0.07 },
      { at: s4(1721.1), file: "pop", vol: 0.07 },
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
  cover: { kicker: KICKER, lines: ["Correre male", "ha un prezzo"], accent: "ha un prezzo", master: COVER, frame: 670 },
  props: { ...base, master: master("W5-impatto"), segments: SEG5,
    web: { pip: PIP_DX, views: [{ at: s5(1860.38), rect: FIN.corridori }, { at: s5(1863.98), rect: FIN.nuoto }, { at: s5(1877.32), rect: FIN.corridori }, { at: s5(1880.9) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s5(1845.62), kicker: "la differenza", lines: ["Correre male", "ha un"], box: "prezzo" },
      { kind: "eweb", v: "lines", at: s5(1845.62), dur: s5(1856.6) - s5(1845.62), gap: 20, rows: [{ t: "Con la corsa", s: "serif" }, { t: "Non solo non migliori", s: "mid" }, { t: "Ti fai male", s: "big" }, { t: "perché nella corsa c'è", s: "serif" }, { t: "Impatto", s: "lime" }], max: 200, cues: ["La", "non", "male.", "Perché", "impatto,"] },
      { kind: "eweb", v: "lines", at: s5(1880.9), dur: s5(1897.5) - s5(1880.9), gap: 20, rows: [{ t: "Un grosso problema", s: "big" }, { t: "Prima o poi", s: "serif" }, { t: "Qualcosa si rompe", s: "mid" }, { t: "Lasci perdere", s: "mid" }, { t: "Corri con gli antidolorifici", s: "mid" }, { t: "Il corpo ti abbandona", s: "lime" }], max: 140, cues: ["grosso", "prima", "qualcosa", "lascerete", "ibuprofene,", "corpo"] },
    ],
    sfx: [
      { at: s5(1845.62), file: "swish", vol: 0.07 },
      { at: s5(1853.8), word: "impatto,", file: "impatto", vol: 0.08 },
      { at: s5(1863.98), file: "pop", vol: 0.07 },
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
const TAB = { domande: [1050, 76, 800, 598] as WebRect };
const W6: ReelDef = {
  id: "W6-tabella",
  title: "La tua tabella non ti ha mai visto correre",
  cover: { kicker: KICKER, lines: ["La tua tabella", "non ti ha mai visto correre"], accent: "non ti ha mai visto correre", master: COVER, frame: 780 },
  props: { ...base, master: master("W6-tabella"), segments: SEG6,
    // il riquadro cambia tre volte (guardato fotogramma per fotogramma sul master): a 10,0 s si rimpicciolisce (176 px), a 14,4 s torna a 242 px,
    // a 14,87 s passa da destra a sinistra
    web: { pip: PIP_DX, pips: [{ at: 300 / 30, box: PIP_DX_S }, { at: 432 / 30, box: PIP_DX }, { at: 446 / 30, box: PIP_SX_S }], views: [{ at: s6(2022.59), rect: TAB.domande }, { at: s6(2033.89) }] },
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
const SEG7 = cut([1902.02, 1904.54], [1905.62, 1908.9], [1915.5, 1917.58], [1926.48, 1941.58], [1945.22, 1946.48], [1947.7, 1959.64]);
const s7 = (src: number) => fromSrc(src, SEG7);
const PIANO: WebRect = [820, 206, 1060, 624];
const W7: ReelDef = {
  id: "W7-piano",
  title: "Hai già una tabella di allenamento? Non basta",
  cover: { kicker: KICKER, lines: ["Hai già una tabella?", "Non basta"], accent: "Non basta", master: COVER, frame: 802 },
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

// Slide «Una tabella ti dice quanto correre. Ma chi si occupa di te?» (33:30-37:42): le quattro domande, una per reel (W8, W10, W11, W12)
const DOM: WebRect[] = [[1060, 90, 490, 150], [1105, 235, 530, 150], [1125, 375, 630, 145], [1165, 510, 670, 170]];
const DOM_L = "Una tabella non lo sa";

// W8 · «vi siete mai visti correre?» (34:16-34:44). Tolto l'attacco «Io credo che la maggior parte di voi…»; si chiude su «corre male».
const SEG8 = cut([2056.72, 2074.45], [2075.43, 2082.45], [2083.45, 2084.73]);
const s8 = (src: number) => fromSrc(src, SEG8);
const W8: ReelDef = {
  id: "W8-visto",
  title: "Ti sei mai visto correre? Più del 90% corre male",
  cover: { kicker: KICKER, lines: ["Ti sei mai visto", "correre?"], accent: "correre?", master: COVER, frame: 978 },
  props: { ...base, master: master("W8-visto"), segments: SEG8,
    web: { pip: PIP_SX_S, views: [{ at: s8(2065.61), rect: DOM[0] }, { at: s8(2075.43) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s8(2065.61), kicker: "la domanda", lines: ["Ti sei mai", "visto"], box: "correre?" },
      { kind: "eweb", v: "step", at: s8(2065.61), dur: s8(2074.3) - s8(2065.61), n: 1, of: 4, label: DOM_L, ...stepAt(DOM[0]) },
      { kind: "eweb", v: "lines", at: s8(2075.43), dur: s8(2084.6) - s8(2075.43), rows: [{ t: "Delle migliaia di persone", s: "serif" }, { t: "che abbiamo analizzato", s: "serif" }, { t: "Più del 90%", s: "lime" }, { t: "Corre male", s: "big" }], max: 200, cues: ["delle", "che", "90%", "male."] },
    ],
    sfx: [
      { at: s8(2065.61), file: "whoosh", vol: 0.07 },
      { at: s8(2075.43), file: "swish", vol: 0.07 },
      { at: s8(2080.67), word: "90%", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Ti sei mai visto correre in video?", "Scrivilo nei commenti", "No, mai…", ["Sì", "Solo di sfuggita", "No, mai"]),
  },
  didascalia: CAP(`Ti sei mai visto correre?

Ti hanno mai fatto rivedere mentre corri, con un'analisi che ti dice se corri bene o male, quali sono le problematiche, gli errori? Perché se non l'hai mai fatto e stai correndo, magari è proprio lì che stai facendo danni.

Delle migliaia di persone che abbiamo analizzato, più del 90% non corre bene. O meglio: corre male.`, "Ti sei mai visto correre in video? Scrivilo nei commenti."),
};

// W9 · «non siamo più noi naturali» (34:46-35:22), un pezzo solo. Tolto «Perché siamo esseri umani moderni» (attacco a metà discorso).
const SEG9 = cut([2086.42, 2122.05]);
const s9 = (src: number) => fromSrc(src, SEG9);
const W9: ReelDef = {
  id: "W9-moderni",
  title: "Correre è naturale. Siamo noi a non esserlo più",
  cover: { kicker: KICKER, lines: ["Correre è naturale", "Noi non più"], accent: "Noi non più", master: COVER, frame: 98 },
  props: { ...base, master: master("W9-moderni"), segments: SEG9,
    web: { pip: PIP_SX_S, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s9(2097.89), kicker: "esseri umani moderni", lines: ["Correre", "è naturale"], box: "Noi non più" },
      { kind: "eweb", v: "lines", at: s9(2097.89), dur: s9(2112.07) - s9(2097.89), gap: 20, rows: [{ t: "Non siamo più abili", s: "serif" }, { t: "A correre", s: "mid" }, { t: "A camminare", s: "mid" }, { t: "A respirare", s: "mid" }, { t: "A stare in piedi", s: "lime" }], max: 150, cues: ["Non", "correre:", "camminare", "respirare", "stare"] },
      { kind: "eweb", v: "lines", at: s9(2112.11), dur: s9(2122.0) - s9(2112.11), rows: [{ t: "Abilità naturali", s: "big" }, { t: "in natura si mantengono", s: "serif" }, { t: "Noi le abbiamo perse", s: "lime" }], max: 150, cues: ["abilità", "natura", "noi"] },
    ],
    sfx: [
      { at: s9(2097.89), file: "swish", vol: 0.07 },
      { at: s9(2100.6), word: "camminare", file: "tick", vol: 0.09 },
      { at: s9(2112.11), file: "whoosh", vol: 0.07 },
      { at: s9(2116.8), word: "noi", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Quante ore al giorno stai seduto?", "Scrivilo nei commenti", "Almeno otto…", ["Meno di 4", "Tra 4 e 8", "Più di 8"]),
  },
  didascalia: CAP(`Correre è la nostra forma di locomozione naturale. Ma siamo noi a non essere più naturali.

Abbiamo uno stile di vita che ci vede seduti dieci ore al giorno, indossiamo scarpe che compromettono i nostri piedi. Non siamo più abili: non solo a correre, neanche a camminare bene, a respirare bene, a stare in piedi bene.

Abbiamo perso abilità naturali, e i nostri corpi non sanno più organizzarsi per correre bene.`, "Quante ore al giorno stai seduto? Scrivilo nei commenti."),
};

// W10 · «il vostro corpo è pronto per correre?» (35:24-36:00), un pezzo solo. Tolto «Altra cosa importante:».
const SEG10 = cut([2124.53, 2160.37]);
const s10 = (src: number) => fromSrc(src, SEG10);
const W10: ReelDef = {
  id: "W10-pronto",
  title: "Il tuo corpo è pronto per correre? Chi ti allena se l'è mai chiesto?",
  cover: { kicker: KICKER, lines: ["Il tuo corpo è pronto", "per correre?"], accent: "per correre?", master: COVER, frame: 274 },
  props: { ...base, master: master("W10-pronto"), segments: SEG10,
    web: { pip: PIP_SX_S, views: [{ at: s10(2145.79), rect: DOM[1] }, { at: s10(2150.59) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s10(2130.81), kicker: "chi ti allena lo sa?", lines: ["Il tuo corpo", "è pronto"], box: "per correre?" },
      { kind: "eweb", v: "lines", at: s10(2130.81), dur: s10(2145.75) - s10(2130.81), gap: 20, rows: [{ t: "Si è mai chiesto se", s: "serif" }, { t: "I piedi funzionano", s: "mid" }, { t: "La postura è pronta", s: "mid" }, { t: "Le articolazioni sono mobili", s: "mid" }, { t: "I tendini sono elastici", s: "mid" }], cues: ["Si", "piedi", "muscolatura,", "articolazioni", "tendini"] },
      { kind: "eweb", v: "step", at: s10(2145.79), dur: s10(2150.55) - s10(2145.79), n: 2, of: 4, label: DOM_L, ...stepAt(DOM[1]) },
      { kind: "eweb", v: "lines", at: s10(2150.59), dur: s10(2160.3) - s10(2150.59), rows: [{ t: "Non basta saper correre", s: "big" }, { t: "serve anche", s: "serif" }, { t: "Un corpo pronto", s: "lime" }], max: 170, cues: ["basta", "bisogna", "corpo"] },
    ],
    sfx: [
      { at: s10(2130.81), file: "swish", vol: 0.07 },
      { at: s10(2137.29), word: "articolazioni", file: "tick", vol: 0.09 },
      { at: s10(2145.79), file: "whoosh", vol: 0.07 },
      { at: s10(2150.59), file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Chi ti allena ha mai guardato i tuoi piedi?", "Scrivilo nei commenti", "No, mai…", ["Sì", "No, mai", "Mi alleno da solo"]),
  },
  didascalia: CAP(`Il tuo corpo è pronto per correre?

Chi ti allena si è mai posto il problema? Se i tuoi piedi funzionano, se sono elastici. Se la tua muscolatura e la tua postura sono pronte. Se le articolazioni sono abbastanza mobili da sostenere il gesto della corsa. Se i tendini sono elastici.

Non basta saper correre: bisogna anche avere un corpo che possa permettersi di farlo, e poi allenarlo piano piano.`, "Chi ti allena ha mai guardato i tuoi piedi? Scrivilo nei commenti."),
};

// W11 · «se vi allenate seguendo un passo al chilometro avete già sbagliato tutto» (36:27-37:05). Tolti «Altra cosa:» e le pause lunghe.
const SEG11 = cut([2186.73, 2189.31], [2189.83, 2190.89], [2191.55, 2200.41], [2202.03, 2206.71], [2207.21, 2224.85]);
const s11 = (src: number) => fromSrc(src, SEG11);
const W11: ReelDef = {
  id: "W11-passo",
  title: "Ti alleni seguendo un passo al chilometro? Per me hai già sbagliato tutto",
  cover: { kicker: KICKER, lines: ["Segui un passo", "al chilometro?"], accent: "al chilometro?", master: COVER, frame: 340 },
  props: { ...base, master: master("W11-passo"), segments: SEG11,
    web: { pip: PIP_SX_S, views: [{ at: s11(2194.67), rect: DOM[2] }, { at: s11(2202.03) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s11(2194.67), kicker: "la mia visione della corsa", lines: ["Segui un passo", "al chilometro?"], box: "Sbagli tutto" },
      { kind: "eweb", v: "step", at: s11(2194.67), dur: s11(2200.3) - s11(2194.67), n: 3, of: 4, label: DOM_L, ...stepAt(DOM[2]) },
      { kind: "eweb", v: "lines", at: s11(2202.03), dur: s11(2224.8) - s11(2202.03), gap: 20, rows: [{ t: "Anche la frequenza cardiaca", s: "serif" }, { t: "Non è così precisa", s: "mid" }, { t: "impara ad ascoltare", s: "serif" }, { t: "Le sensazioni", s: "big" }, { t: "Il respiro", s: "mid" }, { t: "Lo sforzo percepito", s: "lime" }], max: 150, cues: ["frequenza", "non", "imparare", "sensazioni,", "respiro,", "sforzo"] },
    ],
    sfx: [
      { at: s11(2194.67), file: "whoosh", vol: 0.07 },
      { at: s11(2202.03), file: "swish", vol: 0.07 },
      { at: s11(2208.6), word: "sensazioni,", file: "brillantini", vol: 0.06 },
      { at: s11(2211.5), word: "sforzo", file: "pop", vol: 0.07 },
    ],
    cta: ASK("Tu come regoli l'intensità?", "Scrivilo nei commenti", "Guardo il passo…", ["Passo al chilometro", "Frequenza cardiaca", "Sensazioni"]),
  },
  didascalia: CAP(`Ti alleni seguendo un passo al chilometro? Per la mia visione della corsa hai già sbagliato tutto.

Gestire le intensità non vuol dire andare a un passo al chilometro. E anche la frequenza cardiaca non è un parametro così preciso da seguire.

Devi imparare ad ascoltare le sensazioni, attraverso il respiro, attraverso lo sforzo percepito. Se non sai fare quello è difficile allenarsi bene ed essere longevi nella corsa.`, "Tu come regoli l'intensità? Scrivilo nei commenti."),
};

// W12 · «le tabelle sanno come avete dormito?» (37:07-37:41). Tolti «Altra cosa:» e la pausa dopo «che».
const SEG12 = cut([2227.72, 2233.58], [2234.46, 2237.1], [2237.76, 2243.1], [2243.3, 2249.0], [2249.38, 2261.58]);
const s12 = (src: number) => fromSrc(src, SEG12);
const W12: ReelDef = {
  id: "W12-dormito",
  title: "La tua tabella sa come hai dormito?",
  cover: { kicker: KICKER, lines: ["La tua tabella sa", "come hai dormito?"], accent: "come hai dormito?", master: COVER, frame: 494 },
  props: { ...base, master: master("W12-dormito"), segments: SEG12,
    web: { pip: PIP_SX_S, views: [{ at: s12(2234.46), rect: DOM[3] }, { at: s12(2243.3) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s12(2234.46), kicker: "chiediglielo", lines: ["La tua tabella", "sa come"], box: "hai dormito?" },
      { kind: "eweb", v: "step", at: s12(2234.46), dur: s12(2243.0) - s12(2234.46), n: 4, of: 4, label: DOM_L, ...stepAt(DOM[3]) },
      { kind: "eweb", v: "lines", at: s12(2243.3), dur: s12(2248.9) - s12(2243.3), rows: [{ t: "Ti danno una tabella", s: "serif" }, { t: "Con un passo al chilometro", s: "mid" }, { t: "Non sa niente di te", s: "big" }], cues: ["tabella", "passo", "non"] },
      { kind: "eweb", v: "lines", at: s12(2249.38), dur: s12(2261.5) - s12(2249.38), gap: 20, rows: [{ t: "E tu la segui anche se", s: "serif" }, { t: "Il corpo non è pronto", s: "mid" }, { t: "Hai dormito poco", s: "mid" }, { t: "Lo stress è alto", s: "lime" }], max: 150, cues: ["seguire", "corpo", "dormito", "stress"] },
    ],
    sfx: [
      { at: s12(2234.46), file: "whoosh", vol: 0.07 },
      { at: s12(2243.3), file: "swish", vol: 0.07 },
      { at: s12(2247.9), word: "non", file: "impatto", vol: 0.08 },
      { at: s12(2249.38), file: "tick", vol: 0.09 },
    ],
    cta: ASK("Ti alleni anche quando hai dormito male?", "Scrivilo nei commenti", "Sì, la tabella è la tabella…", ["Sì, sempre", "Riduco", "Salto"]),
  },
  didascalia: CAP(`La tua tabella sa come hai dormito? Se sei stanco, se hai avuto stress quel giorno?

C'è un mondo che una tabella, un'app, un orologio e spesso anche un coach non ti chiede. L'unica cosa che ti danno è una tabella da seguire, spesso con un passo al chilometro, che non sa niente di te.

E tu sei lì a cercare di seguirla anche quando il corpo non è pronto, hai dormito poco, lo stress è alto.`, "Ti alleni anche quando hai dormito male? Scrivilo nei commenti."),
};

// W13 · «correre è naturale, ma saper correre bene non è scontato» (37:45-38:10), slide con lo stesso titolo. Tolta la ripetizione
// «Ci ha compromesso» con la pausa di tre secondi.
const SEG13 = cut([2265.08, 2275.98], [2277.1, 2279.6], [2282.96, 2290.1]);
const s13 = (src: number) => fromSrc(src, SEG13);
const W13: ReelDef = {
  id: "W13-scontato",
  title: "Correre è naturale, ma saper correre bene non è scontato",
  cover: { kicker: KICKER, lines: ["Correre è naturale", "Correre bene no"], accent: "Correre bene no", master: COVER, frame: 670 },
  props: { ...base, master: master("W13-scontato"), segments: SEG13,
    web: { pip: PIP_SX_S, pips: [{ at: 106 / 30, box: PIP_DX }], views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s13(2277.1), kicker: "voglio farti capire", lines: ["Correre", "è naturale"], box: "Correre bene no" },
      { kind: "eweb", v: "lines", at: s13(2277.1), dur: s13(2290.0) - s13(2277.1), gap: 20, rows: [{ t: "Lo stile di vita moderno", s: "serif" }, { t: "Ci ha compromesso", s: "big" }, { t: "Nell'abilità motoria", s: "mid" }, { t: "Nei corpi", s: "mid" }, { t: "Nell'istinto", s: "lime" }], max: 170, cues: ["stile", "compromesso.", "nell'abilità", "corpi,", "nell'istinto"] },
    ],
    sfx: [
      { at: s13(2277.1), file: "swish", vol: 0.07 },
      { at: s13(2279.0), word: "compromesso.", file: "impatto", vol: 0.08 },
      { at: s13(2286.3), word: "nell'istinto", file: "pop", vol: 0.07 },
    ],
    cta: ASK("Secondo te correre bene si impara?", "Scrivilo nei commenti", "Pensavo fosse istinto…", ["Sì, si impara", "No, è istinto", "Non lo so"]),
  },
  didascalia: CAP(`Correre è naturale. Ma saper correre bene non è scontato.

Siamo noi a non essere più naturali. Lo stile di vita moderno ci ha compromesso: nell'abilità motoria, nei corpi, nell'istinto di conoscere quali sono le intensità.`, "Secondo te correre bene si impara? Scrivilo nei commenti."),
};

// W14 · «la tecnica non si impara una volta sola» (40:58-41:29), un pezzo solo. Slide con una foto: non si mostra, solo scritte nostre.
const SEG14 = cut([2459.4, 2489.3]);   // 18/12: via «E di nuovo come vi ho detto» (pausa vera a 2459,40)
const s14 = (src: number) => fromSrc(src, SEG14);
const W14: ReelDef = {
  id: "W14-tecnica",
  title: "La tecnica non si impara una volta sola: lo fanno anche i campioni olimpici",
  cover: { kicker: KICKER, lines: ["La tecnica non si impara", "una volta sola"], accent: "una volta sola", master: COVER, frame: 780 },
  props: { ...base, master: master("W14-tecnica"), segments: SEG14,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s14(2467.22), kicker: "anche i campioni", lines: ["La tecnica", "non si impara"], box: "una volta sola" },
      { kind: "eweb", v: "lines", at: s14(2467.22), dur: s14(2478.8) - s14(2467.22), gap: 20, rows: [{ t: "Inizi per stare bene", s: "serif" }, { t: "Poi una gara", s: "mid" }, { t: "Poi più veloce", s: "mid" }, { t: "Poi più a lungo", s: "mid" }], cues: ["iniziare", "gara,", "veloce,", "lungo."] },
      { kind: "eweb", v: "lines", at: s14(2478.84), dur: s14(2489.2) - s14(2478.84), gap: 20, rows: [{ t: "Lo fanno anche", s: "serif" }, { t: "I campioni olimpici", s: "big" }, { t: "Ogni giorno", s: "mid" }, { t: "Perché noi no?", s: "lime" }], max: 150, cues: ["Lo", "campioni", "quotidianamente", "perché"] },
    ],
    sfx: [
      { at: s14(2467.22), file: "swish", vol: 0.07 },
      { at: s14(2470.9), word: "gara,", file: "tick", vol: 0.09 },
      { at: s14(2478.84), file: "whoosh", vol: 0.07 },
      { at: s14(2487.3), word: "perché", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Hai mai lavorato sulla tua tecnica di corsa?", "Scrivilo nei commenti", "Mai, corro e basta…", ["Sì, regolarmente", "Qualche volta", "Mai"]),
  },
  didascalia: CAP(`La tecnica non si impara una volta sola.

Bisogna adattarla al percorso che vuoi fare e agli obiettivi che vuoi raggiungere: inizi a correre per stare bene, poi viene voglia di fare una gara, poi di andare più veloce, poi di andare più a lungo.

Lo fanno anche i campioni olimpici: lavorano ogni giorno sulla tecnica, anche se sono i migliori. Perché non dovremmo farlo noi?`, "Hai mai lavorato sulla tua tecnica di corsa? Scrivilo nei commenti."),
};

// W15 · «un conto è correre bene a 8 km orari, un conto a 12» (38:26-38:44), un pezzo solo. Tolto «E» iniziale.
const SEG15 = cut([2305.91, 2323.95]);
const s15 = (src: number) => fromSrc(src, SEG15);
const W15: ReelDef = {
  id: "W15-conto",
  title: "Correre bene a 8 km orari non è come correre bene a 12",
  cover: { kicker: KICKER, lines: ["Correre bene a 8 all'ora", "E a 12?"], accent: "E a 12?", master: COVER, frame: 802 },
  props: { ...base, master: master("W15-conto"), segments: SEG15,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s15(2312.27), kicker: "cresce con te", lines: ["Imparare", "a correre"], box: "non finisce mai" },
      { kind: "eweb", v: "lines", at: s15(2312.27), dur: s15(2323.9) - s15(2312.27), gap: 20, rows: [{ t: "Un conto è correre bene", s: "serif" }, { t: "A 8 km orari", s: "mid" }, { t: "A 12 km orari", s: "big" }, { t: "I primi 5 km", s: "mid" }, { t: "Per 30-40 km", s: "lime" }], max: 150, cues: ["un", "8", "12", "5", "30-40"] },
    ],
    sfx: [
      { at: s15(2312.27), file: "swish", vol: 0.07 },
      { at: s15(2316.59), word: "12", file: "pop", vol: 0.07 },
      { at: s15(2322.53), word: "30-40", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Quando perdi la tecnica?", "Scrivilo nei commenti", "Dopo il decimo chilometro…", ["Quando accelero", "Dopo tanti km", "Non lo so"]),
  },
  didascalia: CAP(`Imparare a correre non lo si fa una volta sola: è qualcosa che cresce con te e con i tuoi obiettivi.

Un conto è correre bene a 8 km orari, un conto è correre bene a 12. Un conto è correre bene i primi 5 km, un conto è continuare a correre bene per 30-40 km.`, "Quando perdi la tecnica? Scrivilo nei commenti."),
};

// W16 · software, hardware, training + «software: come correte» (48:49-48:56 e poi 40:01-40:19: il riepilogo fa da apertura).
const SEG16 = cut([2929.85, 2936.5], [2401.08, 2419.22]);
const s16 = (src: number) => fromSrc(src, SEG16);
const W16: ReelDef = {
  id: "W16-software",
  title: "Software, hardware, training: hai mai imparato a correre?",
  cover: { kicker: KICKER, lines: ["Hai mai imparato", "a correre?"], accent: "a correre?", master: COVER, frame: 978 },
  props: { ...base, master: master("W16-software"), segments: SEG16,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s16(2401.08), kicker: "i tre pilastri", lines: ["Software", "Hardware"], box: "Training" },
      { kind: "eweb", v: "lines", at: s16(2401.08), dur: s16(2410.65) - s16(2401.08), gap: 16, rows: [{ t: "Il software: come corri", s: "serif" }, { t: "Schema motorio", s: "mid" }, { t: "Appoggio del piede", s: "mid" }, { t: "Postura e cadenza", s: "mid" }, { t: "Coordinazione", s: "mid" }, { t: "Uso delle braccia", s: "mid" }], cues: ["Software:", "Schema", "appoggiate", "postura,", "coordinazione,", "l'uso"] },
      { kind: "eweb", v: "lines", at: s16(2410.7), dur: s16(2419.1) - s16(2410.7), rows: [{ t: "Imparare a correre", s: "big" }, { t: "è la base", s: "serif" }, { t: "Mai imparato?", s: "mid" }, { t: "Hai un problema", s: "lime" }], max: 150, cues: ["Imparare", "base", "mai", "problema."] },
    ],
    sfx: [
      { at: s16(2401.08), file: "whoosh", vol: 0.07 },
      { at: s16(2403.3), word: "appoggiate", file: "tick", vol: 0.09 },
      { at: s16(2410.7), file: "swish", vol: 0.07 },
      { at: s16(2416.7), word: "problema.", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Qual è il tuo punto debole?", "Scrivilo nei commenti", "Le braccia…", ["Appoggio", "Postura", "Braccia"]),
  },
  didascalia: CAP(`Software: impariamo a correre. Hardware: prepariamo un corpo da corsa. Training: impariamo ad allenarci.

Il software è come corri: lo schema motorio, come appoggi il piede, la postura, la cadenza, quanti passi fai al minuto, la coordinazione, l'uso delle braccia.

Imparare a correre è la base per poter correre. Se non hai mai imparato a correre, hai un problema. E ce l'avrai per sempre.`, "Qual è il tuo punto debole? Scrivilo nei commenti."),
};

// W17 · l'hardware, il corpo (39:01-39:34), un pezzo solo. Tolto «La seconda cosa è».
const SEG17 = cut([2341.33, 2374.35]);
const s17 = (src: number) => fromSrc(src, SEG17);
const W17: ReelDef = {
  id: "W17-hardware",
  title: "Un corpo da corsa non si costruisce in palestra a fare pesi",
  cover: { kicker: KICKER, lines: ["Un corpo da corsa", "non si fa in palestra"], accent: "non si fa in palestra", master: COVER, frame: 98 },
  props: { ...base, master: master("W17-hardware"), segments: SEG17,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s17(2348.97), kicker: "l'hardware della corsa", lines: ["Un corpo", "da corsa"], box: "non si fa in palestra" },
      { kind: "eweb", v: "lines", at: s17(2348.97), dur: s17(2356.93) - s17(2348.97), gap: 20, rows: [{ t: "Non lo costruisci", s: "serif" }, { t: "In una settimana", s: "mid" }, { t: "In venti giorni", s: "mid" }, { t: "Facendo pesi in palestra", s: "mid" }, { t: "Un corpo da corsa", s: "big" }], max: 130, cues: ["non", "settimana,", "20", "palestra", "corpo"] },
      { kind: "eweb", v: "lines", at: s17(2356.97), dur: s17(2374.2) - s17(2356.97), gap: 20, rows: [{ t: "Bisogna lavorare su", s: "serif" }, { t: "Forza funzionale", s: "mid" }, { t: "Elasticità dei tendini", s: "mid" }, { t: "Mobilità articolare", s: "mid" }, { t: "Il piede", s: "lime" }], max: 170, cues: ["bisogna", "forza", "sull'elasticità", "mobilità", "piede."] },
    ],
    sfx: [
      { at: s17(2348.97), file: "swish", vol: 0.07 },
      { at: s17(2352.9), word: "palestra", file: "errore", vol: 0.06 },
      { at: s17(2356.97), file: "whoosh", vol: 0.07 },
      { at: s17(2363.2), word: "piede.", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Su cosa lavori oltre a correre?", "Scrivilo nei commenti", "Solo corsa…", ["Forza", "Mobilità e piede", "Niente"]),
  },
  didascalia: CAP(`L'hardware è il corpo: in base ai tuoi obiettivi devi costruire un corpo che possa permettersi di raggiungerli.

Non lo si fa in una settimana, in due settimane, in venti giorni, o andando in palestra a fare dei pesi. Bisogna lavorare su un corpo da corsa: forza funzionale alla corsa, elasticità tendinea, mobilità articolare, piede.

Il lavoro sul piede cambia già tutto: è la struttura di vita per la corsa.`, "Su cosa lavori oltre a correre? Scrivilo nei commenti."),
};

// W18 · «i piedi sono le ruote della corsa» (43:19-43:38), un pezzo solo: prima non si può partire («Quindi un lavoro…» è detto senza pausa).
const SEG18 = cut([2599.18, 2618.6]);
const s18 = (src: number) => fromSrc(src, SEG18);
const W18: ReelDef = {
  id: "W18-ruote",
  title: "I piedi sono le ruote della corsa: se sono sgonfie, il ginocchio paga",
  cover: { kicker: KICKER, lines: ["I piedi sono", "le ruote della corsa"], accent: "le ruote della corsa", master: COVER, frame: 274 },
  props: { ...base, master: master("W18-ruote"), segments: SEG18,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s18(2608.68), kicker: "gonfiale prima di partire", lines: ["I piedi", "sono le ruote"], box: "della corsa" },
      { kind: "eweb", v: "lines", at: s18(2608.68), dur: s18(2612.8) - s18(2608.68), rows: [{ t: "Si fa fatica", s: "serif" }, { t: "a correre bene", s: "mid" }, { t: "Il ginocchio", s: "big" }, { t: "avrà sempre problemi", s: "lime" }], max: 140, cues: ["si", "correre", "ginocchio", "sempre"] },
      { kind: "eweb", v: "lines", at: s18(2612.86), dur: s18(2618.5) - s18(2612.86), rows: [{ t: "Il lavoro sul piede", s: "serif" }, { t: "Risolve anche", s: "mid" }, { t: "Le ginocchia", s: "big" }, { t: "Cambia l'appoggio", s: "lime" }], max: 140, cues: ["Il", "risolvere", "ginocchia,", "cambia"] },
    ],
    sfx: [
      { at: s18(2608.68), file: "swish", vol: 0.07 },
      { at: s18(2610.46), word: "ginocchio", file: "impatto", vol: 0.08 },
      { at: s18(2612.86), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Hai mai allenato i tuoi piedi?", "Scrivilo nei commenti", "Mai fatto…", ["Sì, sempre", "Ogni tanto", "Mai"]),
  },
  didascalia: CAP(`I piedi sono le ruote della corsa.

Se prima non li gonfiamo, e non li rendiamo circolari invece che esagonali o triangolari, si fa fatica a correre bene. Il ginocchio avrà sempre problemi.

Il lavoro sul piede va anche a risolvere problematiche alle ginocchia, perché cambia proprio la struttura d'appoggio.`, "Hai mai allenato i tuoi piedi? Scrivilo nei commenti."),
};

// W19 · le scarpe sono al contrario del piede (44:15-44:55). Tolto «Molte.»; il taglio dopo «dietro.» è stretto (ritrascrizione del master).
const SEG19 = cut([2655.71, 2673.26], [2674.12, 2695.1]);
const s19 = (src: number) => fromSrc(src, SEG19);
const W19: ReelDef = {
  id: "W19-contrario",
  title: "Le scarpe sono fatte al contrario del piede: ecco perché i piedi si rovinano",
  cover: { kicker: KICKER, lines: ["Le tue scarpe", "sono al contrario"], accent: "sono al contrario", master: COVER, frame: 340 },
  props: { ...base, master: master("W19-contrario"), segments: SEG19,
    web: { pip: PIP_SX, views: [{ at: s19(2663.63), rect: IT1[0] }, { at: s19(2667.71) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s19(2663.63), kicker: "fin da piccoli", lines: ["Le scarpe", "sono fatte"], box: "al contrario" },
      { kind: "eweb", v: "lines", at: s19(2667.71), dur: s19(2674.15) - s19(2667.71), rows: [{ t: "Le nostre scarpe", s: "serif" }, { t: "Al contrario", s: "lime" }, { t: "Punta davanti", s: "mid" }, { t: "Larghe dietro", s: "mid" }], max: 150, cues: ["Le", "contrario:", "punta", "larghe"] },
      { kind: "eweb", v: "lines", at: s19(2674.19), dur: s19(2687.2) - s19(2674.19), gap: 16, rows: [{ t: "Non è un caso", s: "serif" }, { t: "Piedi che collassano", s: "mid" }, { t: "Alluce valgo", s: "mid" }, { t: "Piede più stretto", s: "mid" }, { t: "Meno forte", s: "mid" }, { t: "Meno elastico e mobile", s: "mid" }], cues: ["non", "collassano", "l'alluce", "stringe,", "forte,", "elastico,"] },
      { kind: "eweb", v: "lines", at: s19(2687.43), dur: s19(2695.0) - s19(2687.43), rows: [{ t: "Con un piede che non funziona", s: "serif" }, { t: "300 euro di scarpe", s: "big" }, { t: "Non servono a niente", s: "lime" }], max: 130, cues: ["guarda", "300", "servirà"] },
    ],
    sfx: [
      { at: s19(2663.63), file: "pop", vol: 0.07 },
      { at: s19(2667.71), file: "whoosh", vol: 0.07 },
      { at: s19(2674.19), file: "swish", vol: 0.07 },
      { at: s19(2680.13), word: "l'alluce", file: "tick", vol: 0.09 },
      { at: s19(2691.33), word: "300", file: "ding", vol: 0.06 },
      { at: s19(2694.15), word: "servirà", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Le tue scarpe sono a punta o larghe davanti?", "Scrivilo nei commenti", "A punta, purtroppo…", ["A punta", "Larghe davanti", "Non ci ho mai fatto caso"]),
  },
  didascalia: CAP(`Il piede ha il tallone dietro e poi si apre a ventaglio: è un triangolo aperto, con la base in avanti e la punta indietro.

Le scarpe che mettiamo fin da piccoli sono al contrario: hanno la punta davanti e sono più larghe dietro.

Non è un caso che i piedi collassano, che l'alluce diventa valgo, che il piede si stringe e non è più forte, elastico, mobile. E con un piede che non funziona puoi spendere anche 300 euro di scarpe: non ti serviranno a niente.`, "Le tue scarpe sono a punta o larghe davanti? Scrivilo nei commenti."),
};

// W20 · «conta quello che ci mettete dentro» (44:55-45:27). Tolta la pausa prima di «Ovvio».
const SEG20 = cut([2695.43, 2712.45], [2713.51, 2727.65]);
const s20 = (src: number) => fromSrc(src, SEG20);
const W20: ReelDef = {
  id: "W20-dentro",
  title: "La scarpa non ti salva: conta il piede che ci metti dentro",
  cover: { kicker: KICKER, lines: ["La scarpa", "non ti salva"], accent: "non ti salva", master: COVER, frame: 494 },
  props: { ...base, master: master("W20-dentro"), segments: SEG20,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s20(2704.73), kicker: "soldi buttati", lines: ["La scarpa", "giusta"], box: "non ti salva" },
      { kind: "eweb", v: "lines", at: s20(2704.73), dur: s20(2712.4) - s20(2704.73), rows: [{ t: "Conta quello che", s: "serif" }, { t: "Ci metti dentro", s: "big" }, { t: "Se il piede non funziona", s: "mid" }, { t: "La scarpa non fa niente", s: "lime" }], max: 150, cues: ["conta", "mettete", "piede", "salva"] },
      { kind: "eweb", v: "lines", at: s20(2713.63), dur: s20(2727.55) - s20(2713.63), gap: 20, rows: [{ t: "Comoda e da corsa", s: "serif" }, { t: "Ma se il piede non funziona", s: "mid" }, { t: "Non ti protegge", s: "big" }, { t: "Puoi solo farci danni", s: "lime" }], max: 150, cues: ["Ovvio,", "Però", "protegge", "Anzi,"] },
    ],
    sfx: [
      { at: s20(2704.73), file: "swish", vol: 0.07 },
      { at: s20(2709.71), word: "salva", file: "impatto", vol: 0.08 },
      { at: s20(2713.63), file: "whoosh", vol: 0.07 },
      { at: s20(2725.53), word: "Anzi,", file: "errore", vol: 0.06 },
    ],
    cta: ASK("Quanto hai speso per le ultime scarpe?", "Scrivilo nei commenti", "Troppo…", ["Meno di 100 euro", "Tra 100 e 200", "Più di 200"]),
  },
  didascalia: CAP(`Siamo tutti qui che pensiamo alla scarpa e buttiamo via soldi dietro alle scarpe.

Certo che servono, e bisogna correre con scarpe buone, da corsa. Ma conta quello che ci metti dentro: se il tuo piede non funziona, la scarpa non ti salva.

Deve essere comoda, deve essere una scarpa da corsa. Però, se il piede non funziona, la scarpa non ti protegge da niente. Anzi, puoi solo farci danni.`, "Quanto hai speso per le ultime scarpe? Scrivilo nei commenti."),
};

// W21 · «quanti di voi si sono mai preoccupati dei piedi?» (45:29-46:00). Tolto «E» iniziale (taglio stretto: ritrascrizione del master).
const SEG21 = cut([2728.93, 2760.7]);
const s21 = (src: number) => fromSrc(src, SEG21);
const W21: ReelDef = {
  id: "W21-preparata",
  title: "Ti sei mai preoccupato dei tuoi piedi? La corsa va preparata",
  cover: { kicker: KICKER, lines: ["La corsa", "va preparata"], accent: "va preparata", master: COVER, frame: 670 },
  props: { ...base, master: master("W21-preparata"), segments: SEG21,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s21(2738.65), kicker: "domanda sincera", lines: ["Ti sei mai", "preoccupato"], box: "dei tuoi piedi?" },
      { kind: "eweb", v: "lines", at: s21(2738.65), dur: s21(2749.5) - s21(2738.65), gap: 20, rows: [{ t: "Usciamo e corriamo", s: "serif" }, { t: "Un piede davanti all'altro", s: "mid" }, { t: "Scarichiamo tabelle", s: "mid" }, { t: "Ci facciamo seguire", s: "mid" }, { t: "«Corri»", s: "big" }], max: 150, cues: ["usciamo", "piede", "Scarichiamo", "facciamo", "corri."] },
      { kind: "eweb", v: "lines", at: s21(2749.63), dur: s21(2760.6) - s21(2749.63), gap: 20, rows: [{ t: "La corsa", s: "serif" }, { t: "Va preparata", s: "lime" }, { t: "Nella tecnica", s: "mid" }, { t: "Nel corpo", s: "mid" }, { t: "I piedi sono le ruote", s: "big" }], max: 150, cues: ["La", "preparata.", "tecnica", "corpo.", "ruote:"] },
    ],
    sfx: [
      { at: s21(2738.65), file: "swish", vol: 0.07 },
      { at: s21(2748.83), word: "corri.", file: "pop", vol: 0.07 },
      { at: s21(2749.63), file: "whoosh", vol: 0.07 },
      { at: s21(2751.03), word: "preparata.", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Ti sei mai preoccupato dei tuoi piedi?", "Scrivilo nei commenti", "Sinceramente no…", ["Sì", "Solo quando fanno male", "Mai"]),
  },
  didascalia: CAP(`Quanti di voi si sono mai preoccupati dei piedi? Io immagino pochi.

La maggior parte di noi esce e corre, pensando di mettere un piede davanti all'altro e che tutto vada bene. Scarichiamo tabelle, ci facciamo seguire, pensando che la corsa sia quella: corri.

No. La corsa va preparata: nella tecnica e nel corpo. I piedi sono le ruote: è come andare in bici e scordarsi di gonfiarle.`, "Ti sei mai preoccupato dei tuoi piedi? Scrivilo nei commenti."),
};

// W22 · l'allenamento non è solo una tabella (46:03-46:44). Tolti «E poi c'è il training.» e «Ci … » con la pausa lunga («Andiamo a fare terapie»).
const SEG22 = cut([2763.44, 2794.09], [2796.65, 2804.05]);
const s22 = (src: number) => fromSrc(src, SEG22);
const W22: ReelDef = {
  id: "W22-ascolto",
  title: "L'allenamento non è solo una tabella: è imparare ad ascoltare il corpo",
  cover: { kicker: KICKER, lines: ["Allenarsi non è", "seguire una tabella"], accent: "seguire una tabella", master: COVER, frame: 780 },
  props: { ...base, master: master("W22-ascolto"), segments: SEG22,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s22(2769.19), kicker: "imparare ad allenarsi", lines: ["L'allenamento", "non è solo"], box: "una tabella" },
      { kind: "eweb", v: "lines", at: s22(2769.19), dur: s22(2781.4) - s22(2769.19), gap: 18, rows: [{ t: "Allenarsi vuol dire", s: "serif" }, { t: "Respirare bene", s: "mid" }, { t: "Gestire l'intensità", s: "mid" }, { t: "Saper recuperare", s: "mid" }, { t: "Ascoltare il corpo", s: "lime" }], max: 130, cues: ["Allenarsi", "respirare", "gestire", "recuperare.", "l'ascolto"] },
      { kind: "eweb", v: "lines", at: s22(2785.07), dur: s22(2803.95) - s22(2785.07), gap: 18, rows: [{ t: "Siamo diventati", s: "serif" }, { t: "Estranei", s: "big" }, { t: "ai nostri corpi", s: "serif" }, { t: "Antidolorifici", s: "mid" }, { t: "Terapie per il sintomo", s: "mid" }, { t: "Nessuno lo ascolta più", s: "lime" }], max: 150, cues: ["Siamo", "estranei", "nostri", "antidolorifici", "terapie", "nessuno"] },
    ],
    sfx: [
      { at: s22(2769.19), file: "swish", vol: 0.07 },
      { at: s22(2779.89), word: "l'ascolto", file: "ding", vol: 0.06 },
      { at: s22(2785.07), file: "whoosh", vol: 0.07 },
      { at: s22(2799.43), word: "nessuno", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Ascolti il tuo corpo o solo l'orologio?", "Scrivilo nei commenti", "Solo l'orologio…", ["Il corpo", "L'orologio", "Tutti e due"]),
  },
  didascalia: CAP(`L'allenamento non è solo una tabella, non è solo una frequenza cardiaca, non è solo un passo al chilometro.

Allenarsi vuol dire imparare a respirare correttamente, a gestire l'intensità attraverso il respiro, a capire quando bisogna recuperare. Deve farti sviluppare l'ascolto del corpo.

Oggi siamo diventati estranei ai nostri corpi: li trattiamo male, prendiamo antidolorifici, facciamo terapie per sistemare il sintomo. E nessuno sa più ascoltare il corpo.`, "Ascolti il tuo corpo o solo l'orologio? Scrivilo nei commenti."),
};

// W23 · più andate forte, peggio è: zona 2 e corsa rigenerante (46:44-47:22), un pezzo solo.
const SEG23 = cut([2804.06, 2842.4]);
const s23 = (src: number) => fromSrc(src, SEG23);
const W23: ReelDef = {
  id: "W23-rigenerante",
  title: "Più vai forte, peggio è: la corsa rigenerante è lo strumento più potente",
  cover: { kicker: KICKER, lines: ["Più vai forte", "peggio è"], accent: "peggio è", master: COVER, frame: 802 },
  props: { ...base, master: master("W23-rigenerante"), segments: SEG23,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s23(2811.5), kicker: "per la forma fisica", lines: ["Più vai", "forte"], box: "peggio è" },
      { kind: "eweb", v: "lines", at: s23(2816.83), dur: s23(2831.8) - s23(2816.83), gap: 18, rows: [{ t: "Zona 2", s: "big" }, { t: "La corsa rigenerante", s: "serif" }, { t: "Ti rigenera", s: "mid" }, { t: "Aumenta l'energia", s: "mid" }, { t: "Una doccia interna", s: "mid" }, { t: "Adatta le strutture", s: "mid" }], max: 170, cues: ["zona", "rigenerante,", "rigenerarvi,", "aumentare", "doccia", "adattare"] },
      { kind: "eweb", v: "lines", at: s23(2831.87), dur: s23(2842.3) - s23(2831.87), rows: [{ t: "Se non impari a farlo", s: "serif" }, { t: "Ti perdi", s: "mid" }, { t: "Lo strumento", s: "big" }, { t: "più potente della corsa", s: "lime" }], max: 140, cues: ["se", "perdete", "strumenti", "potenti"] },
    ],
    sfx: [
      { at: s23(2808.59), word: "peggio", file: "errore", vol: 0.06 },
      { at: s23(2816.83), file: "swish", vol: 0.07 },
      { at: s23(2828.01), word: "doccia", file: "brillantini", vol: 0.06 },
      { at: s23(2831.87), file: "whoosh", vol: 0.07 },
      { at: s23(2835.13), word: "potenti", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Quanto spesso corri davvero piano?", "Scrivilo nei commenti", "Quasi mai…", ["Quasi sempre", "Ogni tanto", "Mai"]),
  },
  didascalia: CAP(`Se vuoi lavorare sulla tua forma fisica, più vai forte, peggio è.

Se non impari a gestire intensità aerobiche e a respirare bene, non otterrai mai i risultati di forma fisica con la corsa.

La zona 2, o corsa rigenerante, come la chiamiamo noi, serve per rigenerarti, aumentare energia, fare una doccia interna al corpo, adattare le strutture in modo corretto. Se non impari a farlo, ti perdi uno degli strumenti più potenti della corsa.`, "Quanto spesso corri davvero piano? Scrivilo nei commenti."),
};

// W24 · correre senza far fatica (47:27-47:46). Tolti «Perché» iniziale (taglio stretto) e la pausa prima di «E lo insegniamo».
const SEG24 = cut([2847.16, 2861.95], [2863.45, 2866.0]);
const s24 = (src: number) => fromSrc(src, SEG24);
const W24: ReelDef = {
  id: "W24-fatica",
  title: "Si può correre un'ora di fila senza far fatica: non è utopia",
  cover: { kicker: KICKER, lines: ["Correre un'ora", "senza far fatica"], accent: "senza far fatica", master: COVER, frame: 978 },
  props: { ...base, master: master("W24-fatica"), segments: SEG24,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s24(2855.13), kicker: "la prima lezione", lines: ["Correre", "un'ora di fila"], box: "senza far fatica" },
      { kind: "eweb", v: "lines", at: s24(2855.13), dur: s24(2865.9) - s24(2855.13), gap: 20, rows: [{ t: "La fatica la scegli tu", s: "serif" }, { t: "Se hai voglia di farla", s: "mid" }, { t: "Si può correre", s: "mid" }, { t: "Senza fatica", s: "big" }, { t: "Non è utopia", s: "lime" }], max: 150, cues: ["Poi", "voglia", "Ma", "senza", "utopia."] },
    ],
    sfx: [
      { at: s24(2855.13), file: "swish", vol: 0.07 },
      { at: s24(2861.47), word: "utopia.", file: "successo", vol: 0.06 },
    ],
    cta: ASK("Riesci a correre un'ora senza far fatica?", "Scrivilo nei commenti", "Dopo dieci minuti sono cotto…", ["Sì", "Non ancora", "Mai provato"]),
  },
  didascalia: CAP(`La prima cosa che ti facciamo fare noi è correre senza far fatica. Imparare a correre per un'ora di fila senza far fatica.

Poi sceglierai tu se vuoi far fatica, perché hai voglia di farla. Ma si può correre senza far fatica: non è utopia. L'abbiamo insegnato a migliaia di persone.`, "Riesci a correre un'ora senza far fatica? Scrivilo nei commenti."),
};

// W25 · il sistema a marce (48:13-48:46), un pezzo solo. Tolto «Come vi dicevo,» (taglio stretto). Slide «Le 5 Running Gears»: si mostra solo il
// tachimetro con le sigle (le schede sotto sono sfocate nel sorgente).
const SEG25 = cut([2893.78, 2926.77]);
const s25 = (src: number) => fromSrc(src, SEG25);
const GEARS: WebRect = [730, 232, 1130, 396];
const W25: ReelDef = {
  id: "W25-marce",
  title: "Allenarsi con le marce: il tachimetro interno della corsa",
  cover: { kicker: KICKER, lines: ["Corri con", "le marce"], accent: "le marce", master: COVER, frame: 98 },
  props: { ...base, master: master("W25-marce"), segments: SEG25,
    web: { pip: PIP_SX, pips: [{ at: 1.0, box: [1607, 768, 300, 300] }, { at: 92 / 30, box: PIP_DX }], views: [{ at: s25(2900.75), rect: GEARS }, { at: s25(2910.73) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s25(2900.75), kicker: "il nostro sistema", lines: ["Allenarsi", "con le"], box: "marce" },
      { kind: "eweb", v: "lines", at: s25(2910.73), dur: s25(2926.7) - s25(2910.73), gap: 16, rows: [{ t: "La frequenza cardiaca", s: "serif" }, { t: "È una bussola", s: "mid" }, { t: "Il tachimetro interno", s: "mid" }, { t: "Impari a usare le marce", s: "serif" }, { t: "Ti cambia l'allenamento", s: "big" }, { t: "E la vita", s: "lime" }], max: 120, cues: ["frequenze", "bussola", "tachimetro", "Quando", "cambia", "vita,"] },
    ],
    sfx: [
      { at: s25(2900.75), file: "whoosh", vol: 0.07 },
      { at: s25(2910.73), file: "swish", vol: 0.07 },
      { at: s25(2916.83), word: "tachimetro", file: "tick", vol: 0.09 },
      { at: s25(2923.61), word: "vita,", file: "successo", vol: 0.06 },
    ],
    cta: ASK("Tu come gestisci l'intensità?", "Scrivilo nei commenti", "A sensazione…", ["Frequenza cardiaca", "Passo al km", "Sensazioni"]),
  },
  didascalia: CAP(`In Correre Naturale usiamo un sistema a marce: rigenerante, gear 1, gear 2, gear 3, gear 4. Gear vuol dire marce, in inglese.

È il sistema che ti insegniamo mano a mano per gestire gli allenamenti. La frequenza cardiaca resta una bussola; le marce sono il tachimetro interno.

Quando impari a usare le marce ti cambia l'allenamento e ti cambia la vita, perché quelle marce te le porti anche in altre attività.`, "Tu come gestisci l'intensità? Scrivilo nei commenti."),
};

// W26 · «questo andrebbe insegnato alle elementari» (49:21-49:48). Tolta la pausa prima di «Questo».
const SEG26 = cut([2960.81, 2982.21], [2983.45, 2988.55]);
const s26 = (src: number) => fromSrc(src, SEG26);
const W26: ReelDef = {
  id: "W26-elementari",
  title: "Perché correndo ci si fa male: si salta la fase più importante",
  cover: { kicker: KICKER, lines: ["Andrebbe insegnato", "alle elementari"], accent: "alle elementari", master: COVER, frame: 274 },
  props: { ...base, master: master("W26-elementari"), segments: SEG26,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s26(2968.93), kicker: "là fuori", lines: ["Perché", "correndo"], box: "ci si fa male?" },
      { kind: "eweb", v: "lines", at: s26(2968.93), dur: s26(2974.55) - s26(2968.93), gap: 16, rows: [{ t: "Oggi la corsa porta", s: "serif" }, { t: "Dolori", s: "mid" }, { t: "Fastidi", s: "mid" }, { t: "Frustrazione", s: "mid" }, { t: "Blocchi", s: "mid" }], cues: ["ma", "dolori,", "fastidi,", "frustrazione,", "blocchi,"] },
      { kind: "eweb", v: "lines", at: s26(2974.63), dur: s26(2988.45) - s26(2974.63), gap: 18, rows: [{ t: "Si salta la fase", s: "serif" }, { t: "Più importante", s: "big" }, { t: "E si sbatte contro un muro", s: "mid" }, { t: "Andrebbe insegnato", s: "serif" }, { t: "Alle elementari", s: "lime" }], max: 140, cues: ["Perché", "importante,", "sbattere", "Questo", "elementari"] },
    ],
    sfx: [
      { at: s26(2968.93), file: "swish", vol: 0.07 },
      { at: s26(2974.63), file: "whoosh", vol: 0.07 },
      { at: s26(2981.83), word: "muro.", file: "impatto", vol: 0.08 },
      { at: s26(2984.77), word: "elementari", file: "ding", vol: 0.06 },
    ],
    cta: ASK("A te qualcuno ha mai insegnato a correre?", "Scrivilo nei commenti", "Mai nessuno…", ["Sì", "No, mai", "Ho imparato da solo"]),
  },
  didascalia: CAP(`Perché ci si fa male, perché non si riesce a godere della corsa, perché la corsa non sta diventando uno strumento che migliora la vita delle persone, ma qualcosa che porta dolori, fastidi, frustrazione, blocchi?

Perché se si salta la fase più importante avremo un mondo di persone che continueranno a sbattere la testa contro un muro.

Questo andrebbe insegnato alle elementari. E vale per tutto, non solo per la corsa.`, "A te qualcuno ha mai insegnato a correre? Scrivilo nei commenti."),
};

// W27 · «che cosa manca oggi al vostro allenamento?» (51:09-52:03). Tolti: «Uno, due, tutti e tre?», la domanda sull'analisi di corsa (ha due
// secondi di pausa in mezzo), le pause lunghe e «Se» (attaccato a «o no?»: resta «Manca anche solo una di queste cose qui, è un problema»).
// Le schede della slide non si ingrandiscono: hanno due refusi («deidicati», «riposo i a come stai»).
const SEG27 = cut([3069.54, 3071.6], [3081.02, 3085.44], [3086.86, 3098.76], [3101.48, 3111.16], [3117.24, 3120.78], [3122.34, 3123.3]);
const s27 = (src: number) => fromSrc(src, SEG27);
const PIP_ADX: WebRect = [1607, 14, 300, 300];
const W27: ReelDef = {
  id: "W27-manca",
  title: "Cosa manca oggi al tuo allenamento? Tre domande per capirlo",
  cover: { kicker: KICKER, lines: ["Cosa manca", "al tuo allenamento?"], accent: "al tuo allenamento?", master: COVER, frame: 340 },
  props: { ...base, master: master("W27-manca"), segments: SEG27,
    web: { pip: PIP_ADX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s27(3085.4), kicker: "fai il test", lines: ["Cosa manca", "al tuo"], box: "allenamento?" },
      { kind: "eweb", v: "lines", at: s27(3086.94), dur: s27(3098.7) - s27(3086.94), gap: 16, rows: [{ t: "Nel tuo programma c'è", s: "serif" }, { t: "Il lavoro sul piede", s: "mid" }, { t: "L'elasticità", s: "mid" }, { t: "La forza funzionale", s: "mid" }, { t: "La mobilità", s: "mid" }, { t: "O no?", s: "lime" }], max: 120, cues: ["Nel", "lavoro", "all'elasticità,", "forza", "mobilità,", "no?"] },
      { kind: "eweb", v: "lines", at: s27(3101.5), dur: s27(3111.1) - s27(3101.5), gap: 18, rows: [{ t: "Stai imparando", s: "serif" }, { t: "Come respirare", s: "mid" }, { t: "Le intensità a sensazione", s: "mid" }, { t: "Le marce", s: "mid" }, { t: "O no?", s: "lime" }], max: 120, cues: ["State", "respirare", "intensità", "marce", "no?"] },
      { kind: "eweb", v: "lines", at: s27(3117.3), dur: s27(3123.2) - s27(3117.3), rows: [{ t: "Ne manca anche solo una?", s: "serif" }, { t: "È un problema", s: "lime" }], max: 150, cues: ["manca", "problema."] },
    ],
    sfx: [
      { at: s27(3086.94), file: "swish", vol: 0.07 },
      { at: s27(3101.5), file: "whoosh", vol: 0.07 },
      { at: s27(3117.3), file: "pop", vol: 0.07 },
      { at: s27(3120.18), word: "problema.", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Cosa manca al tuo allenamento?", "Scrivilo nei commenti", "Il lavoro sul piede…", ["Tecnica", "Preparazione del corpo", "Gestione dell'allenamento"]),
  },
  didascalia: CAP(`Che cosa manca oggi al tuo allenamento?

Ogni settimana lavori sulla tecnica per imparare a correre meglio, o no? Nel tuo programma c'è il lavoro sul piede, sull'elasticità, sulla forza funzionale, sulla mobilità, sulla preparazione del corpo, o no? Stai imparando come respirare nella corsa, come gestire le intensità a sensazione, come usare marce diverse, o no?

Se manca anche solo una di queste cose, è un problema.`, "Cosa manca al tuo allenamento? Scrivilo nei commenti."),
};

// W28 · lavorare sulla tecnica non basta: serve un metodo integrato (52:16-52:50), un pezzo solo. Tolto «Perché» iniziale (taglio stretto).
const SEG28 = cut([3135.95, 3169.2]);   // 18/12: via «Perché» e la frase spezzata finale «Questo è un percorso…»
const s28 = (src: number) => fromSrc(src, SEG28);
const W28: ReelDef = {
  id: "W28-integrato",
  title: "Lavorare sulla tecnica a caso fa male: serve un metodo integrato",
  cover: { kicker: KICKER, lines: ["La tecnica a caso", "ti fa male"], accent: "ti fa male", master: COVER, frame: 494 },
  props: { ...base, master: master("W28-integrato"), segments: SEG28,
    web: { pip: PIP_ADX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s28(3142.95), kicker: "attenzione", lines: ["La tecnica", "fatta a caso"], box: "ti fa male" },
      { kind: "eweb", v: "lines", at: s28(3148.99), dur: s28(3155.1) - s28(3148.99), rows: [{ t: "Lavorare sulla tecnica", s: "serif" }, { t: "Non basta", s: "big" }, { t: "Bisogna farlo bene", s: "mid" }, { t: "Metodo integrato", s: "lime" }], max: 140, cues: ["Quindi", "basta,", "bene.", "integrato."] },
      { kind: "eweb", v: "lines", at: s28(3155.19), dur: s28(3169.15) - s28(3155.19), gap: 16, rows: [{ t: "Altrimenti", s: "serif" }, { t: "Una tabella", s: "mid" }, { t: "Uno per la tecnica", s: "mid" }, { t: "Un altro in palestra", s: "mid" }, { t: "Senza integrarli", s: "big" }, { t: "Senza conoscerti a 360°", s: "lime" }], max: 120, cues: ["altrimenti", "tabella,", "tecnica,", "palestra,", "integrarli,", "conoscervi"] },
    ],
    sfx: [
      { at: s28(3148.39), word: "male.", file: "errore", vol: 0.06 },
      { at: s28(3150.91), word: "basta,", file: "impatto", vol: 0.08 },
      { at: s28(3155.19), file: "whoosh", vol: 0.07 },
      { at: s28(3161.65), word: "integrarli,", file: "tick", vol: 0.09 },
    ],
    cta: ASK("Chi ti segue ti conosce a 360 gradi?", "Scrivilo nei commenti", "Ognuno guarda il suo pezzo…", ["Sì", "Solo in parte", "Faccio da solo"]),
  },
  didascalia: CAP(`Se lavori sulla tecnica a caso, seguendo un programma letto da qualche parte, o seguito da qualcuno che te lo fa fare troppo frettolosamente, ti fai male.

Lavorare sulla tecnica non basta: bisogna farlo bene, in un metodo integrato.

Altrimenti segui una tabella, qualcuno ti dice qualcosa sulla tecnica, poi vai in palestra e qualcun altro ti allena sul corpo: senza integrarli, senza conoscerti a 360 gradi.`, "Chi ti segue ti conosce a 360 gradi? Scrivilo nei commenti."),
};

// W29 · «non è sfiga, è mancanza di metodo» (53:44-54:14). «Se» è attaccato alla frase prima: si parte da «Vi aspettavate la bacchetta magica».
const SEG29 = cut([3223.74, 3237.3], [3238.42, 3247.48], [3248.56, 3253.85]);
const s29 = (src: number) => fromSrc(src, SEG29);
const W29: ReelDef = {
  id: "W29-sfiga",
  title: "Non è sfiga, è mancanza di metodo: la bacchetta magica non c'è",
  cover: { kicker: KICKER, lines: ["Non è sfiga", "è mancanza di metodo"], accent: "è mancanza di metodo", master: COVER, frame: 670 },
  props: { ...base, master: master("W29-sfiga"), segments: SEG29,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s29(3230.68), kicker: "mi dispiace", lines: ["La bacchetta", "magica"], box: "non c'è" },
      { kind: "eweb", v: "lines", at: s29(3230.68), dur: s29(3237.25) - s29(3230.68), gap: 18, rows: [{ t: "Io porto", s: "serif" }, { t: "Education", s: "mid" }, { t: "Culture", s: "mid" }, { t: "Capire come fare", s: "mid" }, { t: "E poi farlo", s: "lime" }], max: 120, cues: ["Io", "education,", "culture,", "capire", "farglielo"] },
      { kind: "eweb", v: "lines", at: s29(3240.52), dur: s29(3253.75) - s29(3240.52), gap: 18, rows: [{ t: "Senza consapevolezza", s: "serif" }, { t: "Dai la colpa alla sfiga", s: "mid" }, { t: "Non è sfiga", s: "big" }, { t: "È mancanza di metodo", s: "lime" }], max: 150, cues: ["senza", "colpa", "sfiga,", "mancanza"] },
    ],
    sfx: [
      { at: s29(3225.32), word: "magica,", file: "brillantini", vol: 0.06 },
      { at: s29(3230.68), file: "swish", vol: 0.07 },
      { at: s29(3240.52), file: "whoosh", vol: 0.07 },
      { at: s29(3249.48), word: "sfiga,", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Sfiga o mancanza di metodo?", "Scrivilo nei commenti", "Mi sa metodo…", ["Sfiga", "Mancanza di metodo", "Un po' tutte e due"]),
  },
  didascalia: CAP(`Ti aspettavi la bacchetta magica, il trucchetto magico? Quello purtroppo non c'è.

Quello che faccio è insegnare alle persone a capire come fare, e poi farglielo fare. Si parte da queste basi.

Altrimenti si continua senza consapevolezza e non si capisce mai perché si sbaglia. Si dà la colpa alla sfiga. Invece no: non è sfiga, è mancanza di metodo.`, "Sfiga o mancanza di metodo? Scrivilo nei commenti."),
};

// ───────── terzo gruppo (W30-W49): la storia di Daniele, le tre storie, la missione, il costo di restare fermi, domande e risposte finali.
// Riquadro di Daniele: 242 px in basso a destra; 310 px in basso a destra sulle slide «Mission» e «Un unico programma»; in basso a sinistra
// nelle domande e risposte (slide con il codice QR dell'offerta: non si mostra MAI, `views: []`).
const PIP_DX_L: WebRect = [1607, 768, 300, 300];

// W30 · la storia di Daniele (17:20-18:14): la corsa gli ha salvato la vita, poi gli hanno detto di smettere. Tolta la frase «Ho scoperto come
// fare per poterla utilizzare…» per stare nel minuto. La slide ha foto di persone: non si mostra.
const SEG30 = cut([1041.84, 1043.44], [1050.03, 1093.5]);
const s30 = (src: number) => fromSrc(src, SEG30);
const W30: ReelDef = {
  id: "W30-salvato",
  title: "La corsa mi ha salvato la vita. Poi mi hanno detto di smettere",
  cover: { kicker: KICKER, lines: ["La corsa mi ha", "salvato la vita"], accent: "salvato la vita", master: COVER, frame: 780 },
  props: { ...base, master: master("W30-salvato"), segments: SEG30,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s30(1054.4), kicker: "la mia storia", lines: ["La corsa", "ha salvato"], box: "la mia vita" },
      { kind: "eweb", v: "lines", at: s30(1054.45), dur: s30(1058.6) - s30(1054.45), rows: [{ t: "La forma fisica", s: "mid" }, { t: "Scaricare lo stress", s: "mid" }, { t: "Una persona migliore", s: "lime" }], cues: ["forma", "scaricare", "persona"] },
      { kind: "eweb", v: "lines", at: s30(1061.7), dur: s30(1072.2) - s30(1061.7), rows: [{ t: "A un certo punto", s: "serif" }, { t: "Non potevo più correre", s: "big" }, { t: "Mi avevano detto", s: "serif" }, { t: "Dovevo smettere", s: "lime" }], max: 150, cues: ["certo", "non", "Mi", "smettere,"] },
      { kind: "eweb", v: "lines", at: s30(1072.4), dur: s30(1087.3) - s30(1072.4), rows: [{ t: "Non ci ho creduto", s: "big" }, { t: "Ho girato il mondo", s: "mid" }, { t: "per tornare a correre", s: "serif" }], cues: ["Non", "girato", "tornare"] },
      { kind: "eweb", v: "lines", at: s30(1087.5), dur: s30(1093.45) - s30(1087.5), rows: [{ t: "Ci sono riuscito", s: "lime" }, { t: "e ho iniziato a trasmetterlo", s: "serif" }], cues: ["Ci", "trasmetterlo"] },
    ],
    sfx: [
      { at: s30(1054.45), file: "swish", vol: 0.07 },
      { at: s30(1065.64), word: "smettere,", file: "impatto", vol: 0.08 },
      { at: s30(1072.4), file: "whoosh", vol: 0.07 },
      { at: s30(1087.8), word: "riuscito,", file: "successo", vol: 0.06 },
    ],
    cta: ASK("La corsa ti ha mai aiutato in un momento difficile?", "Raccontalo nei commenti", "Sì, mi ha salvato…", ["Sì, tanto", "Un po'", "Non ancora"]),
  },
  didascalia: CAP(`La corsa ha salvato la mia vita. Mi ha aiutato nello studio, a uscire dalla depressione, a mantenere la forma fisica, a scaricare lo stress, a essere una persona migliore.

E una volta che ne ho scoperto la potenza, a un certo punto non potevo più correre. Mi avevano detto che dovevo smettere: continui dolori ai piedi, alle tibie, alle ginocchia, alle anche, alla schiena.

Non ci ho creduto. Ho girato il mondo per capire come rimettermi a posto e tornare a correre. Ci sono riuscito, e da lì ho iniziato a capire come trasmetterlo agli altri.`, "La corsa ti ha mai aiutato in un momento difficile? Raccontalo nei commenti."),
};

// W31 · il grande equivoco (24:04-24:38): «per correre meglio devo correre di più». Alla domanda «Il problema qual è?» entra il riquadro verde della slide.
const SEG31 = cut([1445.1, 1478.55]);
const s31 = (src: number) => fromSrc(src, SEG31);
const EQ31: WebRect = [110, 416, 720, 486];
const W31: ReelDef = {
  id: "W31-dipiu",
  title: "Per correre meglio devi correre di più? Il grande equivoco",
  cover: { kicker: KICKER, lines: ["Per correre meglio", "devi correre di più?"], accent: "devi correre di più?", master: COVER, frame: 802 },
  props: { ...base, master: master("W31-dipiu"), segments: SEG31,
    web: { pip: PIP_DX, views: [{ at: s31(1468.59), rect: EQ31 }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s31(1454.29), kicker: "il grande equivoco", lines: ["Per correre meglio", "devo correre"], box: "di più?" },
      { kind: "eweb", v: "lines", at: s31(1454.29), dur: s31(1468.4) - s31(1454.29), gap: 18, rows: [{ t: "Per correre meglio", s: "serif" }, { t: "Correre di più", s: "mid" }, { t: "Fare più fatica", s: "mid" }, { t: "Più esercizi", s: "mid" }, { t: "Più chilometri", s: "mid" }, { t: "Più uscite", s: "mid" }], max: 120, cues: ["pensa", "più,", "fatica,", "esercizi,", "chilometri,", "uscite."] },
    ],
    sfx: [
      { at: s31(1454.29), file: "swish", vol: 0.07 },
      { at: s31(1468.59), file: "whoosh", vol: 0.07 },
      { at: s31(1475.85), word: "problemi,", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Quando non migliori, cosa fai?", "Scrivilo nei commenti", "Aggiungo chilometri…", ["Corro di più", "Mi fermo", "Cambio metodo"]),
  },
  didascalia: CAP(`Il grande equivoco: per correre meglio devo correre di più?

La maggior parte delle persone che corrono pensa che per migliorare deve aumentare: più fatica, più esercizi, più chilometri, più uscite.

Il problema qual è? Che aumentando il carico aumentano i problemi, aumentano le difficoltà. Se il corpo non è preparato e il gesto non è efficiente, aumentare il carico può amplificare i problemi.`, "Quando non migliori, cosa fai? Scrivilo nei commenti."),
};

// W32 · «un ordine sbagliato» (24:55-25:28). Tolto l'inciso confuso («…una volta corso di quando eravamo…»); il «Se» iniziale è attaccato
// alla frase prima, si parte dal secondo «se non state riuscendo a stare bene grazie alla corsa».
const SEG32 = cut([1495.3, 1498.97], [1511.73, 1514.55], [1517.11, 1528.6]);
const s32 = (src: number) => fromSrc(src, SEG32);
const W32: ReelDef = {
  id: "W32-sbagliato",
  title: "Dolori, fiato corto, poca costanza: stai facendo le cose in un ordine sbagliato",
  cover: { kicker: KICKER, lines: ["Stai facendo le cose", "in un ordine sbagliato"], accent: "in un ordine sbagliato", master: COVER, frame: 978 },
  props: { ...base, master: master("W32-sbagliato"), segments: SEG32,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s32(1517.11), kicker: "se correndo non stai bene", lines: ["Hai seguito", "un ordine"], box: "sbagliato" },
      { kind: "eweb", v: "lines", at: s32(1517.19), dur: s32(1524.1) - s32(1517.19), gap: 18, rows: [{ t: "Se soffri di", s: "serif" }, { t: "Dolore al ginocchio", s: "mid" }, { t: "Dolore alla schiena", s: "mid" }, { t: "Fastidi al piede", s: "mid" }, { t: "Fiato corto", s: "mid" }, { t: "Fatica eccessiva", s: "mid" }], max: 120, cues: ["Se", "ginocchio,", "schiena,", "piede,", "fiato", "fatica"] },
      { kind: "eweb", v: "lines", at: s32(1524.15), dur: s32(1528.5) - s32(1524.15), rows: [{ t: "Se non sei costante", s: "serif" }, { t: "Stai facendo le cose", s: "mid" }, { t: "In un ordine sbagliato", s: "lime" }], cues: ["costanti,", "facendo", "ordine"] },
    ],
    sfx: [
      { at: s32(1517.19), file: "swish", vol: 0.07 },
      { at: s32(1524.15), file: "whoosh", vol: 0.07 },
      { at: s32(1527.45), word: "ordine", file: "errore", vol: 0.07 },
    ],
    cta: ASK("Quale di questi segnali hai tu?", "Scrivilo nei commenti", "Il fiato corto…", ["Dolori", "Fiato corto", "Poca costanza"]),
  },
  didascalia: CAP(`Se non stai riuscendo a stare bene grazie alla corsa, vuol dire che hai seguito un ordine sbagliato.

Se soffri di dolore al ginocchio, dolore alla schiena, di fastidi al piede, di fiato corto, di fatica eccessiva, se non sei costante, stai facendo le cose in un ordine sbagliato.`, "Quale di questi segnali hai tu? Scrivilo nei commenti."),
};

// W33 · la prima delle «3 storie» (20:49-21:20): chi ha un obiettivo e finisce nel circolo vizioso. Riquadro «Storia 1» della slide.
const SEG33 = cut([1249.64, 1280.55]);
const s33 = (src: number) => fromSrc(src, SEG33);
const ST33: WebRect = [780, 80, 990, 295];
const W33: ReelDef = {
  id: "W33-circolo",
  title: "Tabella, chilometri, solito fastidio, terapia: il circolo vizioso di chi corre per un obiettivo",
  cover: { kicker: KICKER, lines: ["Corri per un obiettivo?", "Occhio al circolo vizioso"], accent: "Occhio al circolo vizioso", master: COVER, frame: 98 },
  props: { ...base, master: master("W33-circolo"), segments: SEG33,
    web: { pip: PIP_DX, views: [{ at: s33(1258.39), rect: ST33 }, { at: s33(1274.85) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s33(1258.39), kicker: "ti riconosci?", lines: ["Segui una tabella", "e poi arriva"], box: "il solito fastidio" },
      { kind: "eweb", v: "step", at: s33(1258.39), dur: s33(1274.6) - s33(1258.39), n: 1, of: 3, label: "Chi ha un obiettivo", ...stepAt(ST33) },
      { kind: "eweb", v: "lines", at: s33(1274.85), dur: s33(1280.45) - s33(1274.85), rows: [{ t: "Terapia", s: "mid" }, { t: "Stop", s: "mid" }, { t: "Ripartenza", s: "mid" }, { t: "Circolo vizioso", s: "lime" }], cues: ["terapia,", "fermato,", "ripartito,", "circolo"] },
    ],
    sfx: [
      { at: s33(1258.39), file: "whoosh", vol: 0.07 },
      { at: s33(1274.85), file: "swish", vol: 0.07 },
      { at: s33(1279.19), word: "circolo", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Ti riconosci in questa storia?", "Scrivilo nei commenti", "Sono io, purtroppo…", ["Sì, sono io", "In parte", "No"]),
  },
  didascalia: CAP(`Qualcuno di voi ha un obiettivo che vuole raggiungere: una dieci chilometri, una ventuno, la sua prima maratona.

E immagino che chi ha un obiettivo ha iniziato a correre seguendo una tabella, aumentando i chilometri, e a un certo punto si è ritrovato ad avere il solito fastidio.

Magari ha dovuto fare terapia, si è fermato, è ripartito, ed è entrato in questo circolo vizioso.`, "Ti riconosci in questa storia? Scrivilo nei commenti."),
};

// W34 · performance sì, ma sostenibile (14:06-14:41), slide del sondaggio (non si mostra: le opzioni vanno nella CTA).
const SEG34 = cut([846.28, 881.2]);
const s34 = (src: number) => fromSrc(src, SEG34);
const W34: ReelDef = {
  id: "W34-sostenibile",
  title: "Le tue migliori performance, senza mettere a repentaglio salute e benessere",
  cover: { kicker: KICKER, lines: ["La performance", "senza rimetterci la salute"], accent: "senza rimetterci la salute", master: COVER, frame: 274 },
  props: { ...base, master: master("W34-sostenibile"), segments: SEG34,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s34(854.14), kicker: "il nostro modo", lines: ["Le tue migliori", "performance"], box: "in modo diverso" },
      { kind: "eweb", v: "lines", at: s34(854.14), dur: s34(866.6) - s34(854.14), gap: 20, rows: [{ t: "In modo sostenibile", s: "big" }, { t: "senza mettere a repentaglio", s: "serif" }, { t: "Salute e benessere", s: "mid" }, { t: "sono le basi", s: "serif" }, { t: "Della performance", s: "lime" }], max: 150, cues: ["sostenibile,", "senza", "salute", "basi", "performance."] },
      { kind: "eweb", v: "lines", at: s34(866.88), dur: s34(875.6) - s34(866.88), rows: [{ t: "La corsa", s: "serif" }, { t: "Uno strumento potente", s: "big" }, { t: "che ci ha dato madre natura", s: "serif" }], cues: ["corsa:", "potenza", "madre"] },
      { kind: "eweb", v: "lines", at: s34(875.72), dur: s34(881.1) - s34(875.72), rows: [{ t: "Non è solo uno sport", s: "mid" }, { t: "Non è solo bruciare calorie", s: "mid" }], cues: ["Non", "bruciare"] },
    ],
    sfx: [
      { at: s34(854.14), file: "swish", vol: 0.07 },
      { at: s34(869.04), word: "potenza", file: "brillantini", vol: 0.06 },
      { at: s34(875.72), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Cosa vuoi ottenere dalla corsa?", "Scrivilo nei commenti", "Correre senza dolori…", ["Correre senza dolore", "Energia e forma", "Tecnica e performance"]),
  },
  didascalia: CAP(`Correre Naturale vuole portarti alle tue migliori performance, però in un modo diverso da come si fa di solito: in modo sostenibile, senza che la performance metta a repentaglio salute e benessere.

Salute e benessere sono le basi per raggiungere performance.

E la corsa è uno strumento potente, che ci ha dato madre natura fin dalla notte dei tempi. Non è solo uno sport, non è solo un'attività per bruciare calorie.`, "Cosa vuoi ottenere dalla corsa? Scrivilo nei commenti."),
};

// W35 · la nuova missione (1:10:48-1:11:23): un milione di persone entro il 2036. Tolta la frase sulle figlie (età di due bambine) e le pause lunghe.
const SEG35 = cut([4247.59, 4268.19], [4271.37, 4273.11], [4275.63, 4278.77], [4280.23, 4282.05]);
const s35 = (src: number) => fromSrc(src, SEG35);
const MIL35: WebRect = [370, 195, 1180, 420];
const W35: ReelDef = {
  id: "W35-milione",
  title: "Migliorare la vita di un milione di persone entro il 2036: la mia nuova missione",
  cover: { kicker: KICKER, lines: ["Un milione di persone", "entro il 2036"], accent: "entro il 2036", master: COVER, frame: 340 },
  props: { ...base, master: master("W35-milione"), segments: SEG35,
    web: { pip: PIP_DX_L, views: [{ at: s35(4271.4), rect: MIL35 }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s35(4255.27), kicker: "la mia nuova missione", lines: ["Migliorare la vita", "di un milione"], box: "di persone" },
      { kind: "eweb", v: "lines", at: s35(4255.27), dur: s35(4268.1) - s35(4255.27), rows: [{ t: "Molto ambiziosa", s: "serif" }, { t: "Non mi basta più", s: "mid" }, { t: "qualche migliaio l'anno", s: "serif" }, { t: "Un cambiamento nella società", s: "lime" }], max: 150, cues: ["Molto", "basta", "migliaia", "cambiamento"] },
    ],
    sfx: [
      { at: s35(4255.27), file: "swish", vol: 0.07 },
      { at: s35(4267.23), word: "cambiamento", file: "brillantini", vol: 0.06 },
      { at: s35(4271.4), file: "whoosh", vol: 0.07 },
    ],
    cta: { word: "CONDIVIDI", title: "Chi vorresti portare a correre con te?", ask: { invite: "Condividi il Reel con quella persona", action: "share" } },
  },
  didascalia: CAP(`La nuova mission che mi sono dato è quella di migliorare la vita di un milione di persone entro il 2036.

Molto ambiziosa, perché non mi basta più riuscire a migliorarla a centinaia, a qualche migliaio di persone l'anno: voglio portare un cambiamento nella società.

Mi sono reso conto di avere un potere, quello di riuscire a ispirare le persone, e ho deciso di portarla a un altro livello.`, "Chi vorresti portare a correre con te? Condividi il Reel con quella persona."),
};

// W36 · «quanto vi è già costato restare dove siete?» (1:28:11-1:28:36). Tolti «Voglio chiedervi però» e «scrivetemelo in chat».
const SEG36 = cut([5291.65, 5293.72], [5298.74, 5316.46]);
const s36 = (src: number) => fromSrc(src, SEG36);
const W36: ReelDef = {
  id: "W36-costato",
  title: "Quanto ti è già costato restare dove sei?",
  cover: { kicker: KICKER, lines: ["Quanto ti è già costato", "restare dove sei?"], accent: "restare dove sei?", master: COVER, frame: 494 },
  props: { ...base, master: master("W36-costato"), segments: SEG36,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s36(5304.18), kicker: "fatti questa domanda", lines: ["Quanto ti è", "già costato"], box: "restare dove sei?" },
      { kind: "eweb", v: "lines", at: s36(5304.18), dur: s36(5309.4) - s36(5304.18), rows: [{ t: "La palestra fatta a metà", s: "mid" }, { t: "Il personal trainer", s: "mid" }, { t: "La fisioterapia", s: "mid" }], cues: ["palestra", "personal", "fisioterapia,"] },
      { kind: "eweb", v: "lines", at: s36(5309.5), dur: s36(5316.4) - s36(5309.5), rows: [{ t: "Le ecografie", s: "mid" }, { t: "I plantari", s: "mid" }, { t: "Gli antinfiammatori", s: "mid" }, { t: "Le scarpe nuove", s: "lime" }], cues: ["ecografie,", "plantari,", "antinfiammatori", "scarpe"] },
    ],
    sfx: [
      { at: s36(5304.18), file: "swish", vol: 0.07 },
      { at: s36(5309.5), file: "tick", vol: 0.09 },
      { at: s36(5313.28), word: "scarpe", file: "pop", vol: 0.07 },
    ],
    cta: ASK("Quante di queste cose hai già pagato?", "Scrivi il numero nei commenti", "Almeno quattro…", ["Una o due", "Tre o quattro", "Quasi tutte"]),
  },
  didascalia: CAP(`Quanto ti è già costato restare dove sei?

Quanto ti è costata quella tabella gratis, quell'app da 9 euro al mese, quella palestra fatta a metà, quel personal trainer, quelle sedute di fisioterapia, quelle ecografie, quei plantari, quegli antinfiammatori che tieni nel cassetto, quelle scarpe che pensavi risolvessero tutto?`, "Quante di queste cose hai già pagato? Scrivi il numero nei commenti."),
};

// W37 · il costo che non arriva in fattura (1:29:07-1:29:52). Parte da «I soldi…» (tolto «Perché poi», taglio stretto).
const SEG37 = cut([5347.5, 5392.29]);
const s37 = (src: number) => fromSrc(src, SEG37);
const W37: ReelDef = {
  id: "W37-fattura",
  title: "I soldi si rifanno, la salute no: il costo che non arriva in fattura",
  cover: { kicker: KICKER, lines: ["I soldi si rifanno", "la salute no"], accent: "la salute no", master: COVER, frame: 670 },
  props: { ...base, master: master("W37-fattura"), segments: SEG37,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s37(5354.43), kicker: "pensaci", lines: ["I soldi", "si rifanno"], box: "la salute no" },
      { kind: "eweb", v: "lines", at: s37(5354.43), dur: s37(5358.9) - s37(5354.43), rows: [{ t: "Il costo che non hai avuto", s: "serif" }, { t: "In fattura", s: "big" }], cues: ["costo", "fattura?"] },
      { kind: "eweb", v: "lines", at: s37(5359.11), dur: s37(5377.6) - s37(5359.11), gap: 18, rows: [{ t: "Le settimane fermo", s: "mid" }, { t: "La gara mancata", s: "mid" }, { t: "Le uscite saltate", s: "mid" }, { t: "Le energie tolte", s: "mid" }, { t: "Il tempo dal terapista", s: "mid" }, { t: "La frustrazione", s: "lime" }], max: 120, cues: ["settimane", "gara", "uscite", "energie", "tempo", "frustrazione"] },
      { kind: "eweb", v: "lines", at: s37(5378.31), dur: s37(5383.7) - s37(5378.31), rows: [{ t: "Il costo è molto alto", s: "big" }, { t: "soprattutto nella corsa", s: "serif" }], cues: ["costo", "soprattutto"] },
      { kind: "eweb", v: "lines", at: s37(5384.39), dur: s37(5392.2) - s37(5384.39), gap: 20, rows: [{ t: "Quanto costa", s: "serif" }, { t: "La tua longevità", s: "mid" }, { t: "La tua qualità di vita", s: "mid" }, { t: "La tua forma fisica", s: "mid" }, { t: "Prenderti cura di te", s: "lime" }], max: 150, cues: ["Quanto", "longevità,", "qualità", "forma", "cura"] },
    ],
    sfx: [
      { at: s37(5354.43), file: "swish", vol: 0.07 },
      { at: s37(5359.11), file: "whoosh", vol: 0.07 },
      { at: s37(5379.99), word: "alto.", file: "impatto", vol: 0.08 },
      { at: s37(5384.39), file: "pop", vol: 0.07 },
    ],
    cta: ASK("Qual è stato il tuo costo più alto?", "Scrivilo nei commenti", "Tre mesi fermo…", ["Settimane fermo", "Una gara saltata", "La frustrazione"]),
  },
  didascalia: CAP(`I soldi, bene o male, in qualche modo si rifanno. La salute no.

Quanto è stato il costo che non hai avuto in fattura? Le settimane fermo, la gara a cui non sei arrivato, le uscite saltate, le energie che la corsa invece di darti ti ha tolto, il tempo speso dentro l'ufficio di un terapista, la frustrazione.

Fare le cose sbagliate costa molto, soprattutto nella corsa. Quanto costa la tua longevità, la tua qualità di vita, la tua forma fisica, il poterti prendere cura di te? Pensaci.`, "Qual è stato il tuo costo più alto? Scrivilo nei commenti."),
};

// W38 · «non è budget sport, è budget salute» (1:33:37-1:34:59), quattro pezzi; in mezzo si parla dell'offerta (prezzi): tolto. La slide ha il codice QR: mai mostrata.
const SEG38 = cut([5616.89, 5629.89], [5644.03, 5651.91], [5657.19, 5662.95], [5684.6, 5699.17]);
const s38 = (src: number) => fromSrc(src, SEG38);
const W38: ReelDef = {
  id: "W38-budget",
  title: "Non è budget sport: è budget salute",
  cover: { kicker: KICKER, lines: ["Non è budget sport", "è budget salute"], accent: "è budget salute", master: COVER, frame: 780 },
  props: { ...base, master: master("W38-budget"), segments: SEG38,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s38(5623.2), kicker: "fai due conti", lines: ["Quanto vale", "la tua"], box: "salute?" },
      { kind: "eweb", v: "lines", at: s38(5623.23), dur: s38(5629.8) - s38(5623.23), rows: [{ t: "Tanti soldi in tante cose", s: "serif" }, { t: "Non al nostro corpo", s: "big" }], cues: ["spendiamo", "non"] },
      { kind: "eweb", v: "lines", at: s38(5644.1), dur: s38(5651.85) - s38(5644.1), gap: 20, rows: [{ t: "Budget sport", s: "mid", x: true }, { t: "Budget salute", s: "lime" }, { t: "Benessere", s: "mid" }, { t: "Longevità", s: "mid" }, { t: "Qualità di vita", s: "mid" }], max: 150, cues: ["budget", "salute,", "benessere,", "longevità,", "qualità"] },
      { kind: "eweb", v: "lines", at: s38(5657.5), dur: s38(5686.2) - s38(5657.5), rows: [{ t: "Non sono qui per esserti", s: "serif" }, { t: "Simpatico", s: "mid", x: true }, { t: "Utile", s: "lime" }], cues: ["Non", "simpatico,", "utile."] },
      { kind: "eweb", v: "lines", at: s38(5686.25), dur: s38(5699.1) - s38(5686.25), gap: 20, rows: [{ t: "Quanto investi", s: "serif" }, { t: "Su te stesso", s: "big" }, { t: "Sul tuo corpo", s: "mid" }, { t: "la macchina che ti porta", s: "serif" }, { t: "Per la vita", s: "lime" }], max: 150, cues: ["quanto", "stessi,", "corpo", "macchina", "vita,"] },
    ],
    sfx: [
      { at: s38(5623.23), file: "swish", vol: 0.07 },
      { at: s38(5646.11), word: "salute,", file: "pop", vol: 0.07 },
      { at: s38(5657.5), file: "whoosh", vol: 0.07 },
      { at: s38(5689.73), word: "stessi,", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Quanto investi su te stesso?", "Scrivilo nei commenti", "Meno che in scarpe…", ["Quasi niente", "Qualcosa", "È la mia priorità"]),
  },
  didascalia: CAP(`Valuta quanto vale la tua salute e quanto vale tutto il resto. Spendiamo tanti soldi in tante cose e poi non li dedichiamo al nostro corpo e al nostro stile di vita.

Non è budget sport: è budget salute, benessere, longevità, qualità di vita.

Il mio ruolo è quello di educare. Non sono qui per esserti simpatico, sono qui per esserti utile. Inizia a pensare a quanto investi su te stesso, sul tuo corpo, sulla macchina che ti porta da qui in avanti per la vita.`, "Quanto investi su te stesso? Scrivilo nei commenti."),
};

// W39 · la donna è un atleta diverso (1:52:13-1:52:52, domande e risposte). Tolte le esitazioni lunghe dell'inizio e la frase finale ripetuta.
const SEG39 = cut([6734.44, 6735.36], [6738.2, 6739.02], [6740.02, 6743.87], [6744.91, 6751.01], [6751.79, 6771.59]);
const s39 = (src: number) => fromSrc(src, SEG39);
const W39: ReelDef = {
  id: "W39-donna",
  title: "La donna è un atleta diverso: la priorità è raggiungere la performance stando bene",
  cover: { kicker: KICKER, lines: ["La donna è", "un atleta diverso"], accent: "un atleta diverso", master: COVER, frame: 802 },
  props: { ...base, master: master("W39-donna"), segments: SEG39,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s39(6746.97), kicker: "corsa al femminile", lines: ["La donna è", "un atleta"], box: "diverso" },
      { kind: "eweb", v: "lines", at: s39(6751.91), dur: s39(6760.9) - s39(6751.91), rows: [{ t: "Seguiamo moltissime donne", s: "mid" }, { t: "in diverse fasi della vita", s: "serif" }, { t: "Ne teniamo conto", s: "lime" }], cues: ["seguiamo", "fasi", "teniamo"] },
      { kind: "eweb", v: "lines", at: s39(6761.01), dur: s39(6771.5) - s39(6761.01), rows: [{ t: "Il nostro approccio", s: "serif" }, { t: "Il benessere della persona", s: "big" }, { t: "Performance sì", s: "mid" }, { t: "La priorità: stare bene", s: "lime" }], max: 150, cues: ["approccio", "benessere", "performance:", "priorità"] },
    ],
    sfx: [
      { at: s39(6751.91), file: "swish", vol: 0.07 },
      { at: s39(6761.01), file: "whoosh", vol: 0.07 },
      { at: s39(6768.79), word: "priorità", file: "brillantini", vol: 0.06 },
    ],
    cta: ASK("Ti alleni allo stesso modo in ogni fase?", "Scrivilo nei commenti", "Sempre uguale…", ["Sì, sempre uguale", "Mi adatto", "Vorrei capire come"]),
  },
  didascalia: CAP(`La donna è un atleta diverso rispetto all'uomo a livello ormonale, quindi bisogna tenere in considerazione diverse cose.

Seguiamo moltissime donne, anche in diverse fasi della vita, e teniamo in considerazione anche quello, perché è molto importante.

Il nostro approccio è molto basato sul benessere della persona. Non vuol dire che non ti facciamo raggiungere performance: vuol dire che la nostra priorità è fartele raggiungere stando bene.`, "Ti alleni allo stesso modo in ogni fase? Scrivilo nei commenti."),
};

// W40 · alluce valgo (1:52:59-1:53:39, domande e risposte): si può rieducare? Accorciata la pausa dopo «è una…».
const SEG40 = cut([6779.81, 6780.95], [6781.85, 6794.95], [6796.49, 6819.31]);
const s40 = (src: number) => fromSrc(src, SEG40);
const W40: ReelDef = {
  id: "W40-valgo",
  title: "Alluce valgo: si può rieducare? Il piede è plastico e può essere riallenato",
  cover: { kicker: KICKER, lines: ["Alluce valgo", "si può rieducare?"], accent: "si può rieducare?", master: COVER, frame: 978 },
  props: { ...base, master: master("W40-valgo"), segments: SEG40,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s40(6789.79), kicker: "me lo chiedete spesso", lines: ["Alluce valgo", "si può"], box: "rieducare?" },
      { kind: "eweb", v: "lines", at: s40(6789.79), dur: s40(6794.9) - s40(6789.79), rows: [{ t: "Molti riescono a rieducarlo", s: "mid" }, { t: "dipende da quanto è valgo", s: "serif" }], cues: ["riescono", "dipende"] },
      { kind: "eweb", v: "lines", at: s40(6796.49), dur: s40(6802.6) - s40(6796.49), rows: [{ t: "C'è sempre", s: "serif" }, { t: "Un miglioramento", s: "big" }, { t: "Il piede è plastico", s: "lime" }], cues: ["sempre", "miglioramento,", "plastico"] },
      { kind: "eweb", v: "lines", at: s40(6802.73), dur: s40(6819.2) - s40(6802.73), rows: [{ t: "Non vi promettiamo miracoli", s: "serif" }, { t: "Ma ci si può lavorare", s: "big" }, { t: "Per migliorarlo", s: "mid" }, { t: "E compensare bene", s: "mid" }], max: 150, cues: ["promettiamo,", "sicuramente", "migliorarlo", "compensare"] },
    ],
    sfx: [
      { at: s40(6789.79), file: "swish", vol: 0.07 },
      { at: s40(6800.77), word: "plastico", file: "brillantini", vol: 0.06 },
      { at: s40(6802.73), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Hai l'alluce valgo?", "Scrivilo nei commenti", "Sì, da anni…", ["Sì", "Un po'", "No"]),
  },
  didascalia: CAP(`L'alluce valgo è un problema che notiamo in tantissime persone, e per quello facciamo fare dei lavori specifici sul piede.

Molte persone riescono a rieducare l'alluce: dipende da quanto valgo è. Chi non riesce proprio a rieducarlo ha sempre un miglioramento, perché il piede è plastico e può essere riallenato.

Non promettiamo, a chi ha un alluce valgo completamente andato, che tornerà come prima. Ma sicuramente ci si può lavorare per migliorarlo e per compensare bene.`, "Hai l'alluce valgo? Scrivilo nei commenti."),
};

// W41 · «la corsa è un cavallo di Troia» (1:56:13-1:56:41, domande e risposte).
const SEG41 = cut([6973.53, 7000.6]);
const s41 = (src: number) => fromSrc(src, SEG41);
const W41: ReelDef = {
  id: "W41-troia",
  title: "La corsa è un cavallo di Troia: mentre impari a correre, ti rieduchiamo da essere umano",
  cover: { kicker: KICKER, lines: ["La corsa è", "un cavallo di Troia"], accent: "un cavallo di Troia", master: COVER, frame: 98 },
  props: { ...base, master: master("W41-troia"), segments: SEG41,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s41(6979.85), kicker: "con noi", lines: ["Non impari", "solo"], box: "a correre" },
      { kind: "eweb", v: "lines", at: s41(6979.85), dur: s41(6991.1) - s41(6979.85), rows: [{ t: "La corsa è un'esca", s: "mid" }, { t: "Un cavallo di Troia", s: "big" }, { t: "per entrare nelle vostre vite", s: "serif" }, { t: "Vi rieduchiamo da esseri umani", s: "lime" }], max: 150, cues: ["un'esca,", "cavallo", "entrare", "rieduchiamo"] },
      { kind: "eweb", v: "lines", at: s41(6991.45), dur: s41(7000.55) - s41(6991.45), gap: 20, rows: [{ t: "L'abilità motoria", s: "mid" }, { t: "Il corpo", s: "mid" }, { t: "Il piede", s: "mid" }, { t: "La struttura", s: "mid" }, { t: "Un lavoro olistico", s: "lime" }], max: 150, cues: ["sull'abilità", "corpo.", "piede,", "struttura,", "olistico,"] },
    ],
    sfx: [
      { at: s41(6979.85), file: "swish", vol: 0.07 },
      { at: s41(6983.57), word: "cavallo", file: "impatto", vol: 0.08 },
      { at: s41(6991.45), file: "whoosh", vol: 0.07 },
      { at: s41(6999.49), word: "olistico,", file: "pop", vol: 0.07 },
    ],
    cta: ASK("Cosa ti ha insegnato la corsa, oltre a correre?", "Scrivilo nei commenti", "La pazienza…", ["La costanza", "Ad ascoltare il corpo", "Fiducia in me"]),
  },
  didascalia: CAP(`Con noi non impari solo a correre: impari a riprenderti possesso del tuo corpo.

La corsa è un'esca, è un vero e proprio cavallo di Troia che ci permette di entrare nelle vostre vite. E mentre vi insegniamo a correre, vi rieduchiamo da esseri umani.

Il lavoro sull'abilità motoria, sul corpo, sul piede, sulla struttura: è un lavoro olistico, integrato.`, "Cosa ti ha insegnato la corsa, oltre a correre? Scrivilo nei commenti."),
};

// W42 · «non fatevi dire che siete da buttare via» (1:55:56-1:57:21, tre pezzi). Tolto «Quindi» (c'è la pausa) e la frase finale lasciata a metà.
const SEG42 = cut([6958.12, 6973.59], [7025.19, 7034.39], [7037.51, 7041.47]);
const s42 = (src: number) => fromSrc(src, SEG42);
const W42: ReelDef = {
  id: "W42-buttare",
  title: "Non farti dire che ormai sei da buttare via: non crederci",
  cover: { kicker: KICKER, lines: ["Non farti dire che", "sei da buttare via"], accent: "sei da buttare via", master: COVER, frame: 274 },
  props: { ...base, master: master("W42-buttare"), segments: SEG42,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s42(6964.4), kicker: "non crederci", lines: ["Non sei", "da buttare"], box: "via" },
      { kind: "eweb", v: "lines", at: s42(6964.45), dur: s42(6973.5) - s42(6964.45), gap: 20, rows: [{ t: "Un corpo", s: "serif" }, { t: "Forte", s: "mid" }, { t: "Sano", s: "mid" }, { t: "Elastico", s: "mid" }, { t: "Abbiamo la conferma", s: "lime" }], max: 150, cues: ["corpo", "forte,", "sano,", "elastico,", "conferma"] },
      { kind: "eweb", v: "lines", at: s42(7025.27), dur: s42(7034.3) - s42(7025.27), rows: [{ t: "Sembravano impossibili", s: "serif" }, { t: "10 chilometri", s: "mid" }, { t: "oggi ne fanno", s: "serif" }, { t: "100", s: "lime" }], max: 150, cues: ["pensando", "dieci", "oggi", "cento"] },
      { kind: "eweb", v: "lines", at: s42(7037.65), dur: s42(7041.4) - s42(7037.65), rows: [{ t: "Non farti dire che sei", s: "serif" }, { t: "Da buttare via", s: "big", x: true }], cues: ["non", "buttare"] },
    ],
    sfx: [
      { at: s42(6964.45), file: "swish", vol: 0.07 },
      { at: s42(7025.27), file: "whoosh", vol: 0.07 },
      { at: s42(7030.85), word: "cento", file: "impatto", vol: 0.08 },
    ],
    cta: { word: "CONDIVIDI", title: "Conosci qualcuno che pensa di essere da buttare via?", ask: { invite: "Mandagli questo Reel", action: "share" } },
  },
  didascalia: CAP(`Molte persone oggi si stanno limitando perché si sono lasciate andare, e pensano che non sia più possibile tornare ad avere un corpo forte, sano, elastico, che possa correre, che possa stare bene.

Noi ad oggi abbiamo la conferma che questo non è vero. Abbiamo persone che hanno iniziato pensando che i primi dieci chilometri fossero impossibili: oggi stanno facendo cento chilometri, cento miglia.

Non farti dire che ormai sei da buttare via. Non crederci.`, "Conosci qualcuno che pensa di essere da buttare via? Mandagli questo Reel."),
};

// W43 · «il personal best è una conseguenza» (1:57:31-1:58:00).
const SEG43 = cut([7051.41, 7079.9]);
const s43 = (src: number) => fromSrc(src, SEG43);
const W43: ReelDef = {
  id: "W43-conseguenza",
  title: "Non vendo personal best: sono solo la conseguenza di un lavoro fatto bene",
  cover: { kicker: KICKER, lines: ["Il personal best", "è una conseguenza"], accent: "è una conseguenza", master: COVER, frame: 340 },
  props: { ...base, master: master("W43-conseguenza"), segments: SEG43,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s43(7057.64), kicker: "te lo dico chiaro", lines: ["Non sono qui", "per farti fare"], box: "il personal best" },
      { kind: "eweb", v: "lines", at: s43(7057.64), dur: s43(7067.5) - s43(7057.64), rows: [{ t: "In un anno", s: "serif" }, { t: "Un'ora in meno in maratona", s: "mid" }, { t: "In tre mesi", s: "serif" }, { t: "Tre quarti d'ora in meno", s: "mid" }], max: 150, cues: ["anno", "un'ora", "mesi", "quarti"] },
      { kind: "eweb", v: "lines", at: s43(7067.64), dur: s43(7079.8) - s43(7067.64), rows: [{ t: "Non è quello che vendo", s: "mid" }, { t: "È solo una conseguenza", s: "lime" }, { t: "di un lavoro fatto bene", s: "serif" }, { t: "Un'educazione al movimento", s: "mid" }], max: 150, cues: ["vendo,", "conseguenza", "lavoro", "un'educazione"] },
    ],
    sfx: [
      { at: s43(7057.64), file: "swish", vol: 0.07 },
      { at: s43(7060.28), word: "un'ora", file: "pop", vol: 0.07 },
      { at: s43(7067.64), file: "whoosh", vol: 0.07 },
      { at: s43(7070.34), word: "conseguenza", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Cosa cerchi davvero dalla corsa?", "Scrivilo nei commenti", "Stare bene…", ["Il personal best", "Stare bene", "Tutti e due"]),
  },
  didascalia: CAP(`Noi non siamo qui per farti fare i personal best. Non vendo quello, non mi interessa: quella è una conseguenza.

Abbiamo persone che a distanza di un anno hanno tolto un'ora nella loro maratona, a distanza di tre mesi tre quarti d'ora. Ma non è quello che vendo.

È solo la conseguenza di un lavoro fatto bene, di un'educazione al movimento che oggi manca e che nessuno ti ha fatto fin da quando eri alle elementari.`, "Cosa cerchi davvero dalla corsa? Scrivilo nei commenti."),
};

// W44 · perché la corsa viene demonizzata (1:18:11-1:18:50). Parte da «Oggi la corsa…» (tolto «Perché», taglio stretto); tolto «iniziate dalla prima fase».
const SEG44 = cut([4691.22, 4716.76], [4718.14, 4721.52], [4725.1, 4730.24]);
const s44 = (src: number) => fromSrc(src, SEG44);
const W44: ReelDef = {
  id: "W44-demonizzata",
  title: "Perché la corsa viene demonizzata: se non impari a farlo, correre fa male",
  cover: { kicker: KICKER, lines: ["Perché la corsa", "viene demonizzata"], accent: "viene demonizzata", master: COVER, frame: 494 },
  props: { ...base, master: master("W44-demonizzata"), segments: SEG44,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s44(4698.46), kicker: "guardati intorno", lines: ["Oggi la corsa", "toglie energia"], box: "non la dà" },
      { kind: "eweb", v: "lines", at: s44(4703.46), dur: s44(4716.7) - s44(4703.46), rows: [{ t: "La maggior parte di chi corre", s: "serif" }, { t: "Prima o poi si fa male", s: "big" }, { t: "per questo la corsa", s: "serif" }, { t: "Viene demonizzata", s: "lime" }], max: 150, cues: ["maggior", "prima", "quello", "demonizzata."] },
      { kind: "eweb", v: "lines", at: s44(4718.2), dur: s44(4730.15) - s44(4718.2), rows: [{ t: "Corri per allenarti", s: "mid" }, { t: "Non ti alleni per correre", s: "mid" }, { t: "Correre fa male", s: "big" }, { t: "se non impari a farlo", s: "serif" }], max: 150, cues: ["correte", "allenate", "fa", "imparate"] },
    ],
    sfx: [
      { at: s44(4703.46), file: "swish", vol: 0.07 },
      { at: s44(4713.96), word: "demonizzata.", file: "impatto", vol: 0.08 },
      { at: s44(4718.2), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Ti hanno mai detto che correre fa male?", "Scrivilo nei commenti", "Sempre, alle ginocchia…", ["Sì, spesso", "Qualche volta", "Mai"]),
  },
  didascalia: CAP(`Oggi la corsa, per la maggior parte delle persone, toglie energia, non la dà.

Basta che ti guardi intorno: la maggior parte di chi corre magari è gasato lì per lì, ma prima o poi si farà male. Ed è per quello che la corsa viene demonizzata.

Se corri per allenarti e non ti alleni per correre, correre fa male. È vero: se non impari a farlo, se non costruisci il corpo per farlo, farà male.`, "Ti hanno mai detto che correre fa male? Scrivilo nei commenti."),
};

// W45 · «la corsa deve darvi più energia» (1:18:50-1:19:25), slide «La corsa è lo strumento»: i riquadri «Stare meglio nel corpo» e «Allenarsi senza
// compromettere la tua vita» entrano quando Daniele ne parla (il primo, «Più energia», è il titolo).
const SEG45 = cut([4730.44, 4749.54], [4750.54, 4751.4], [4752.26, 4765.34]);
const s45 = (src: number) => fromSrc(src, SEG45);
const BX45: WebRect[] = [[672, 530, 388, 322], [1060, 530, 388, 322], [1452, 530, 410, 298]];
const W45: ReelDef = {
  id: "W45-energia",
  title: "La corsa deve darti più energia, farti stare meglio e non compromettere la tua vita",
  cover: { kicker: KICKER, lines: ["La corsa deve darti", "più energia"], accent: "più energia", master: COVER, frame: 670 },
  props: { ...base, master: master("W45-energia"), segments: SEG45,
    web: { pip: PIP_DX, views: [{ at: s45(4737.5), rect: BX45[1] }, { at: s45(4750.6), rect: BX45[2] }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s45(4737.5), kicker: "primo obiettivo", lines: ["Usare la corsa", "per avere"], box: "più energia" },
      { kind: "eweb", v: "step", at: s45(4737.5), dur: s45(4749.5) - s45(4737.5), n: 2, of: 3, label: "Stare meglio nel corpo", ...stepAt(BX45[1]) },
      { kind: "eweb", v: "step", at: s45(4750.6), dur: s45(4765.25) - s45(4750.6), n: 3, of: 3, label: "Senza compromettere la vita", ...stepAt(BX45[2]) },
    ],
    sfx: [
      { at: s45(4737.5), file: "whoosh", vol: 0.07 },
      { at: s45(4750.6), file: "tick", vol: 0.09 },
    ],
    cta: ASK("Dopo una corsa ti senti carico o spossato?", "Scrivilo nei commenti", "Dipende dai giorni…", ["Carico", "Spossato", "Dipende"]),
  },
  didascalia: CAP(`Vogliamo portarti a usare la corsa per avere più energia, non per averne meno, non per correre e poi sentirti spossato.

Vogliamo portarti a stare meglio nel tuo corpo, non ad alimentare gli acciacchi: dolore alle ginocchia, alla schiena, ai piedi, alle tibie. La corsa deve farti stare meglio, non peggiorarti.

E poi farti allenare senza compromettere la tua vita personale, familiare, lavorativa, integrando il piano su di te e non viceversa. Perché altrimenti non è sostenibile.`, "Dopo una corsa ti senti carico o spossato? Scrivilo nei commenti."),
};

// W46 · «seguiti come una persona, non come un numero» (1:14:23-1:14:56). Tolto «con il vostro preparatore dei piani, con…» (frase lasciata a metà).
const SEG46 = cut([4463.55, 4477.53], [4483.33, 4496.61]);
const s46 = (src: number) => fromSrc(src, SEG46);
const W46: ReelDef = {
  id: "W46-persona",
  title: "Seguito come una persona, non come un numero: non devi più mettere insieme tutto da solo",
  cover: { kicker: KICKER, lines: ["Una persona", "non un numero"], accent: "non un numero", master: COVER, frame: 780 },
  props: { ...base, master: master("W46-persona"), segments: SEG46,
    web: { pip: PIP_DX_L, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s46(4470.69), kicker: "coaching personalizzato", lines: ["Non devi più", "mettere insieme"], box: "tutto da solo" },
      { kind: "eweb", v: "lines", at: s46(4470.69), dur: s46(4485.2) - s46(4470.69), rows: [{ t: "La tecnica", s: "mid" }, { t: "La preparazione atletica", s: "mid" }, { t: "La mobilità", s: "mid" }, { t: "Ci pensiamo noi", s: "lime" }], max: 150, cues: ["tecnica", "atletico,", "mobilità,", "pensiamo"] },
      { kind: "eweb", v: "lines", at: s46(4485.25), dur: s46(4496.5) - s46(4485.25), gap: 20, rows: [{ t: "Seguito come", s: "serif" }, { t: "Una persona", s: "lime" }, { t: "Un numero", s: "mid", x: true }, { t: "Una tabella", s: "mid", x: true }, { t: "un progetto da seguire", s: "serif" }], max: 150, cues: ["seguiti", "persona,", "numero,", "tabella:", "progetto,"] },
    ],
    sfx: [
      { at: s46(4470.69), file: "swish", vol: 0.07 },
      { at: s46(4484.15), word: "pensiamo", file: "pop", vol: 0.07 },
      { at: s46(4485.25), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Ti senti seguito come una persona o come un numero?", "Scrivilo nei commenti", "Come una tabella…", ["Una persona", "Un numero", "Faccio da solo"]),
  },
  didascalia: CAP(`Non devi più mettere insieme tutto da solo. Non devi integrare diverse figure, non devi assumere un project manager che mette d'accordo il tuo allenatore di tecnica con il tuo preparatore atletico, con il tuo insegnante di mobilità. Ci pensiamo a tutto noi.

Nel coaching personalizzato sei seguito come una persona, non come un numero, non come una tabella: come una persona che per noi diventa un progetto da seguire, da aiutare.`, "Ti senti seguito come una persona o come un numero? Scrivilo nei commenti."),
};

// W47 · «vi auguro di iniziare a correre veramente» (1:25:31-1:26:11). Tolte le frasi lasciate a metà e «la scorsa settimana, anzi». La slide ha un refuso: non si mostra.
const SEG47 = cut([5131.64, 5137.5], [5140.9, 5146.34], [5149.98, 5171.16]);
const s47 = (src: number) => fromSrc(src, SEG47);
const W47: ReelDef = {
  id: "W47-veramente",
  title: "Dieci anni di corsa, dieci maratone: «non ho mai corso bene»",
  cover: { kicker: KICKER, lines: ["Corri da anni?", "Inizia a correre bene"], accent: "Inizia a correre bene", master: COVER, frame: 802 },
  props: { ...base, master: master("W47-veramente"), segments: SEG47,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s47(5143.06), kicker: "il mio augurio", lines: ["Da domani", "ti auguro di"], box: "iniziare a correre" },
      { kind: "eweb", v: "lines", at: s47(5152.0), dur: s47(5157.74) - s47(5152.0), rows: [{ t: "Corro da dieci anni", s: "mid" }, { t: "Dieci maratone", s: "mid" }, { t: "Mai corso bene", s: "lime" }], cues: ["corro", "maratone", "mai"] },
      { kind: "eweb", v: "lines", at: s47(5157.76), dur: s47(5166.9) - s47(5157.76), rows: [{ t: "In tre settimane", s: "serif" }, { t: "Più che in vent'anni", s: "big" }, { t: "Mi sta cambiando la vita", s: "lime" }], cues: ["tre", "vent'anni,", "cambiando"] },
      { kind: "eweb", v: "lines", at: s47(5167.1), dur: s47(5171.1) - s47(5167.1), rows: [{ t: "anche se corri da tanto", s: "serif" }, { t: "Inizia a correre bene", s: "big" }], cues: ["anche", "iniziare"] },
    ],
    sfx: [
      { at: s47(5152.0), file: "swish", vol: 0.07 },
      { at: s47(5161.58), word: "vent'anni,", file: "brillantini", vol: 0.06 },
      { at: s47(5167.1), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Da quanti anni corri?", "Scrivilo nei commenti", "Da dieci anni…", ["Meno di 2", "Tra 2 e 10", "Più di 10"]),
  },
  didascalia: CAP(`Da domani ti auguro di iniziare a correre. Anche se corri già: iniziare a correre veramente.

In una consulenza di gruppo, con il gruppo partito tre settimane fa, un signore mi dice: «Corro da dieci anni, ho fatto dieci maratone, ma non ho mai corso bene. In tre settimane penso di aver fatto quello che non ho fatto in vent'anni, e già mi sta cambiando la vita, non solo la corsa».

Quindi, anche se corri da tanto, ti auguro di iniziare a correre bene.`, "Da quanti anni corri? Scrivilo nei commenti."),
};

// W48 · «danni fatti in anni non si risolvono in due settimane» (1:40:47-1:41:08, domande e risposte). Tolto «E» prima di «serve pazienza».
const SEG48 = cut([6046.77, 6054.3], [6055.26, 6058.58], [6059.54, 6067.82]);
const s48 = (src: number) => fromSrc(src, SEG48);
const W48: ReelDef = {
  id: "W48-pazienza",
  title: "I danni fatti in anni non si risolvono in due settimane: serve pazienza",
  cover: { kicker: KICKER, lines: ["Danni fatti in anni", "non si risolvono in 2 settimane"], accent: "non si risolvono in 2 settimane", master: COVER, frame: 978 },
  props: { ...base, master: master("W48-pazienza"), segments: SEG48,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s48(6055.38), kicker: "serve pazienza", lines: ["Con il tuo passato", "bisogna"], box: "farci i conti" },
      { kind: "eweb", v: "lines", at: s48(6055.38), dur: s48(6059.6) - s48(6055.38), rows: [{ t: "Un lavoro mirato", s: "mid" }, { t: "Personalizzato", s: "lime" }], cues: ["mirato,", "personalizzato."] },
      { kind: "eweb", v: "lines", at: s48(6059.7), dur: s48(6067.75) - s48(6059.7), rows: [{ t: "Serve pazienza", s: "mid" }, { t: "Serve costanza", s: "mid" }, { t: "danni fatti in anni", s: "serif" }, { t: "Non in due settimane", s: "lime" }], max: 150, cues: ["pazienza,", "costanza,", "danni", "risolvono"] },
    ],
    sfx: [
      { at: s48(6055.38), file: "swish", vol: 0.07 },
      { at: s48(6059.7), file: "whoosh", vol: 0.07 },
      { at: s48(6066.18), word: "risolvono", file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Da quanto tempo ti porti dietro un fastidio?", "Scrivilo nei commenti", "Da due anni…", ["Settimane", "Mesi", "Anni"]),
  },
  didascalia: CAP(`A seconda di quello che hai combinato nella tua vita fino ad oggi, bisogna farci i conti. Per quello noi lavoriamo in un modo mirato, personalizzato.

Serve pazienza, serve costanza, perché i danni che hai fatto in anni non si risolvono in due settimane.`, "Da quanto tempo ti porti dietro un fastidio? Scrivilo nei commenti."),
};

// W49 · l'augurio finale (2:01:07-2:01:23): «io vi auguro di scoprire la bellezza di cui il vostro corpo è capace».
const SEG49 = cut([7267.06, 7269.02], [7269.92, 7283.44]);
const s49 = (src: number) => fromSrc(src, SEG49);
const W49: ReelDef = {
  id: "W49-augurio",
  title: "Ti auguro di scoprire la bellezza di cui il tuo corpo è capace",
  cover: { kicker: KICKER, lines: ["La bellezza di cui", "il tuo corpo è capace"], accent: "il tuo corpo è capace", master: COVER, frame: 98 },
  props: { ...base, master: master("W49-augurio"), segments: SEG49,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s49(7276.38), kicker: "il mio augurio", lines: ["Scopri la bellezza", "di cui il tuo corpo"], box: "è capace" },
      { kind: "eweb", v: "lines", at: s49(7276.38), dur: s49(7283.38) - s49(7276.38), rows: [{ t: "Correre", s: "serif" }, { t: "Senza fastidi", s: "mid" }, { t: "Senza dolori", s: "mid" }, { t: "E raggiungere i tuoi risultati", s: "lime" }], max: 150, cues: ["correre", "fastidi,", "dolori,", "raggiungere"] },
    ],
    sfx: [
      { at: s49(7276.38), file: "swish", vol: 0.07 },
      { at: s49(7281.22), word: "raggiungere", file: "brillantini", vol: 0.06 },
    ],
    cta: { word: "CONDIVIDI", title: "A chi lo auguri?", ask: { invite: "Condividi il Reel con una persona a cui vuoi bene", action: "share" } },
  },
  didascalia: CAP(`Io ti auguro di scoprire la bellezza di cui il tuo corpo è capace.

Di riprendere possesso del tuo corpo, di riscoprire la bellezza di poter correre senza fastidi, senza dolori, e raggiungere i tuoi risultati.`, "A chi lo auguri? Condividi il Reel con una persona a cui vuoi bene."),
};

// ───────── ANALISI DI CORSA (W50-W63, 18/12, richiesta di Ross: «Daniele ha commentato delle running analysis con il prima e dopo,
// fammi dei reel con quelle parti»). 53:25-1:09:55 del webinar: Enzo (prima 56:00-60:40, dopo 1:01:08-1:04:40, slide prima/dopo
// 1:02:30), Francesco (prima 1:05:00-1:06:40, dopo 1:06:46-1:08:05, slide 1:08:10). Il video condiviso è a tutto schermo con Daniele
// in basso a destra; il pannello (più basso del solito: `zone` ZA) mostra il video ritagliato SENZA la barra in alto (lì c'è il nome
// del file con il cognome dell'allievo) e senza il riquadro di Daniele; nella fascia sopra il pannello la parola appena nominata (`tags`).
// CONSENSO: si vedono Enzo e Francesco (allievi) e Daniele li chiama per nome: prima di pubblicare Ross chiede il loro consenso.
const ZA: [number, number] = [372, 945];
const ENZO: WebRect = [0, 40, 1664, 940];              // video di Enzo (prima e dopo): quasi tutto il fotogramma, a sinistra del riquadro di Daniele
const SL_ENZO_P: WebRect = [368, 196, 584, 754], SL_ENZO_D: WebRect = [970, 196, 584, 754];   // slide «prima e dopo» di Enzo: le due foto
const SL_FR_P: WebRect = [60, 190, 880, 780], SL_FR_D: WebRect = [970, 190, 890, 640];        // slide di Francesco (la DOPO senza l'angolo del riquadro)
const PIP_FULL: WebRect = [620, 0, 920, 920];
const PIP_ADX_S: WebRect = [1674, 12, 234, 234];   // in alto a destra, 242 px          // Daniele a tutto schermo (tra un video e l'altro)
/** Francesco corre lontano: il pannello lo segue (posizioni dal tracciamento del corridore, una ogni secondo; x0 tra 0 e 420 così il
 *  riquadro di Daniele resta fuori) */
const fol = (s: (t: number) => number, y: number, list: [number, number][]) => list.map(([t, x]) => ({ at: s(t), rect: [x, y, 1240, 700] as WebRect, move: 0.9 }));
const TAGS = (s: (t: number) => number, at: number, end: number, items: string[], when: number[], last?: string) =>
  ({ kind: "eweb" as const, v: "tags" as const, at: s(at), dur: s(end) - s(at), items, onAt: when.map((t) => Math.max(0, +(s(t) - s(at)).toFixed(3))), ...(last ? { last } : {}) });
const CAPR = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #tecnicadicorsa #runninganalysis`;

// W50 · accelera o frena? (56:13-57:27). Tolti: «poi magari il movimento del corpo…», «ditemi se notate», «vediamo chi mi risponde. Esatto», «la vedete?».
const SEG50 = cut([3373.62, 3383.3], [3401.0, 3408.55], [3409.95, 3415.5], [3426.5, 3437.1], [3444.6, 3447.4]);
const s50 = (src: number) => fromSrc(src, SEG50);
const W50: ReelDef = {
  id: "W50-frena",
  title: "Stai accelerando o stai frenando a ogni passo? L'analisi di corsa",
  cover: { kicker: KICKER, lines: ["Acceleri", "o freni?"], accent: "o freni?", master: COVER, frame: 274 },
  props: { ...base, master: master("W50-frena"), segments: SEG50,
    web: { pip: PIP_DX, zone: ZA, badge: "Prima", views: [{ at: s50(3401.0), rect: ENZO }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s50(3401.0), kicker: "95 runner su 100", lines: ["Stai accelerando"], box: "o frenando?" },
      TAGS(s50, 3401.0, 3447.3, ["Accelera?", "Frena?", "Frena a ogni passo"], [3404.9, 3406.6, 3427.0], "Frena a ogni passo"),
    ],
    sfx: [
      { at: s50(3401.0), file: "whoosh", vol: 0.07 },
      { at: s50(3404.9), file: "tick", vol: 0.08 },
      { at: s50(3427.0), file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Acceleri o freni a ogni passo?", "Scrivilo nei commenti", "Credo di frenare…", ["Accelero", "Freno", "Non lo so"]),
  },
  didascalia: CAPR(`Su 100 analisi di corsa, 95, forse 98, mostrano la stessa cosa.

Guarda il nostro allievo al rallentatore: sta accelerando o sta frenando a ogni passo? È convinto di accelerare e invece ogni passo è una frenata.

Riesci a vederla?`, "Tu acceleri o freni a ogni passo? Scrivilo nei commenti."),
};

// W51 · cos'è l'overstriding (57:30-58:39). Tolti «mi porto in diversi punti…», «se questo è il baricentro, questa dove è la linea del mio mouse».
const SEG51 = cut([3450.75, 3456.9], [3459.95, 3461.85], [3465.25, 3470.6], [3482.45, 3493.85], [3497.4, 3519.35]);
const s51 = (src: number) => fromSrc(src, SEG51);
const W51: ReelDef = {
  id: "W51-overstriding",
  title: "Cos'è l'overstriding: l'errore che vediamo in quasi tutte le analisi di corsa",
  cover: { kicker: KICKER, lines: ["Cos'è", "l'overstriding?"], accent: "l'overstriding?", master: COVER, frame: 340 },
  props: { ...base, master: master("W51-overstriding"), segments: SEG51,
    web: { pip: PIP_DX, zone: ZA, badge: "Prima", views: [{ at: s51(3459.95), rect: ENZO }, { at: s51(3499.0), rect: [80, 380, 1080, 620], move: 0.9 }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s51(3459.95), kicker: "analisi di corsa", lines: ["Cos'è"], box: "l'overstriding?" },
      TAGS(s51, 3459.95, 3519.3, ["Ginocchio iperesteso", "Piede a martello", "Busto in avanti", "Spalle rigide", "Overstriding"], [3454.7, 3460.83, 3465.74, 3468.62, 3485.98], "Overstriding"),
    ],
    sfx: [
      { at: s51(3459.95), file: "whoosh", vol: 0.07 },
      { at: s51(3465.74), file: "tick", vol: 0.08 },
      { at: s51(3485.98), file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Ti sei mai visto correre al rallentatore?", "Scrivilo nei commenti", "Mai, ho paura di guardare…", ["Sì", "Mai", "Solo in foto"]),
  },
  didascalia: CAPR(`Ginocchio quasi in iperestensione, piede che entra a martello, busto sbilanciato in avanti, rigidità su spalle e braccia.

In gergo si chiama overstriding: è quando appoggi il piede fuori dalla proiezione del tuo baricentro. Quella distanza, quando atterri, non dovrebbe esserci, o deve essere minima.`, "Ti sei mai visto correre al rallentatore? Scrivilo nei commenti."),
};

// W52 · la botta che non senti (58:40-1:00:36). Tolti «quindi» in apertura, «se invece non c'è il cuscino…» e da «Altra cosa» a «uno,».
const SEG52 = cut([3520.98, 3545.75], [3547.5, 3554.75], [3617.45, 3624.05], [3625.55, 3635.75]);
const s52 = (src: number) => fromSrc(src, SEG52);
const W52: ReelDef = {
  id: "W52-botta",
  title: "La botta che non senti: diecimila volte in un'ora di corsa",
  cover: { kicker: KICKER, lines: ["La botta", "che non senti"], accent: "che non senti", master: COVER, frame: 494 },
  props: { ...base, master: master("W52-botta"), segments: SEG52,
    web: { pip: PIP_DX, zone: ZA, badge: "Prima", views: [{ at: s52(3528.0), rect: ENZO }, { at: s52(3536.96) }, { at: s52(3547.5), rect: ENZO }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s52(3528.0), kicker: "10.000 volte in un'ora", lines: ["La botta"], box: "che non senti" },
      TAGS(s52, 3528.0, 3536.96, ["Diecimila volte", "Un'ora di corsa", "Le scarpe ammortizzano"], [3528.2, 3530.5, 3532.7]),
      { kind: "eweb", v: "lines", at: s52(3536.96), dur: s52(3545.7) - s52(3536.96), gap: 12, rows: [{ t: "Ma la botta c'è", s: "serif" }, { t: "Caviglie", s: "mid" }, { t: "Tibie", s: "mid" }, { t: "Ginocchia", s: "mid" }, { t: "Anche e schiena", s: "mid" }, { t: "Cervicale", s: "lime" }], max: 130, onAt: [0.6, 2.4, 3.5, 4.5, 5.5, 7.8].map((x) => +(s52(3536.96 + x) - s52(3536.96)).toFixed(3)) },
      TAGS(s52, 3547.5, 3635.7, ["Testate contro il muro", "Infortuni", "Tallone, tibia, ginocchio", "Testa sul baricentro"], [3547.6, 3617.6, 3626.1, 3631.45]),
    ],
    sfx: [
      { at: s52(3528.0), file: "whoosh", vol: 0.07 },
      { at: s52(3536.96), file: "swish", vol: 0.07 },
      { at: s52(3545.0), file: "impatto", vol: 0.08 },
      { at: s52(3617.6), file: "tick", vol: 0.08 },
    ],
    cta: ASK("Dove senti la botta dopo una corsa?", "Scrivilo nei commenti", "Ginocchia, sempre…", ["Caviglie", "Ginocchia", "Schiena"]),
  },
  didascalia: CAPR(`Busto sbilanciato in avanti, overstriding, ginocchio iperesteso, piede a martello, frenata. Quella botta si ripete diecimila volte in un'ora di corsa.

Le scarpe la ammortizzano, quindi non la senti. Ma la botta c'è: va nelle caviglie, nelle tibie, nelle ginocchia, nelle anche, nella schiena, nella cervicale.

Il tuo corpo non è fatto per atterrare così: la testa deve stare sul baricentro, insieme al piede.`, "Dove senti la botta dopo una corsa? Scrivilo nei commenti."),
};

// W53 · questa non è corsa: la fase di volo (59:22-1:00:13). Tolto «più un momento in cui siete in aria» (ripetuto).
const SEG53 = cut([3562.3, 3579.0], [3582.2, 3612.75]);
const s53 = (src: number) => fromSrc(src, SEG53);
const W53: ReelDef = {
  id: "W53-volo",
  title: "Questa non è corsa: senza fase di volo è una camminata",
  cover: { kicker: KICKER, lines: ["Questa", "non è corsa"], accent: "non è corsa", master: COVER, frame: 670 },
  props: { ...base, master: master("W53-volo"), segments: SEG53,
    web: { pip: PIP_DX, zone: ZA, badge: "Prima", views: [{ at: s53(3569.2), rect: ENZO }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s53(3569.2), kicker: "la differenza", lines: ["Camminata"], box: "o corsa?" },
      TAGS(s53, 3569.2, 3612.7, ["Fase di volo", "Camminare: un piede a terra", "Correre: in aria", "Volo quasi inesistente", "Un'altra biomeccanica"], [3569.3, 3571.8, 3575.9, 3597.5, 3610.7], "Volo quasi inesistente"),
    ],
    sfx: [
      { at: s53(3569.2), file: "whoosh", vol: 0.07 },
      { at: s53(3575.9), file: "swish", vol: 0.07 },
      { at: s53(3597.5), file: "impatto", vol: 0.08 },
    ],
    cta: ASK("La tua corsa ha una fase di volo?", "Scrivilo nei commenti", "Non ci ho mai fatto caso…", ["Sì", "No", "Non lo so"]),
  },
  didascalia: CAPR(`Ciò che distingue la corsa dalla camminata è la fase di volo. Quando cammini un piede è sempre a terra; quando corri c'è un momento in cui nessuna delle due gambe tocca terra.

Guarda: il piede dietro è ancora a terra, si è appena alzato, un minimo momento in aria ed è già a terra. Una fase di volo quasi inesistente: è una camminata con una leggera fase di volo. Un'altra biomeccanica.`, "La tua corsa ha una fase di volo? Scrivilo nei commenti."),
};

// W54 · Enzo qualche settimana dopo (1:00:36-1:02:16). Tolti l'attesa del video, «oh, boom», «ora qui vi faccio vedere il fermo immagine, ma», «guardate che bella la corsa…».
const SEG54 = cut([3635.81, 3641.45], [3679.45, 3697.4], [3699.6, 3703.9], [3706.5, 3719.95], [3733.95, 3736.35]);
const s54 = (src: number) => fromSrc(src, SEG54);
const W54: ReelDef = {
  id: "W54-dopo",
  title: "Stessa persona, qualche settimana dopo: il prima e dopo di un'analisi di corsa",
  cover: { kicker: KICKER, lines: ["Qualche settimana", "dopo"], accent: "dopo", master: COVER, frame: 780 },
  props: { ...base, master: master("W54-dopo"), segments: SEG54,
    web: { pip: PIP_DX, zone: ZA, badge: "Dopo", views: [{ at: s54(3680.9), rect: ENZO }, { at: s54(3706.5) }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s54(3680.9), kicker: "stessa persona", lines: ["Qualche settimana"], box: "dopo" },
      TAGS(s54, 3680.9, 3703.9, ["Stessa persona", "Fase di volo", "Testa, baricentro, piede", "Niente overstriding", "Braccia vicino al corpo", "Il piede non frena", "Forbice chiusa", "Postura perfetta"], [3681.0, 3682.96, 3686.2, 3691.46, 3692.26, 3695.86, 3700.36, 3702.52], "Postura perfetta"),
      { kind: "eweb", v: "lines", at: s54(3706.5), dur: s54(3736.3) - s54(3706.5), gap: 10, rows: [{ t: "Passi al minuto", s: "serif" }, { t: "155", s: "big" }, { t: "pesante, anelastica", s: "serif" }, { t: "170", s: "big" }, { t: "elastica, efficiente", s: "serif" }, { t: "Non frena più: rimbalza", s: "lime" }], max: 200, onAt: [3707.2, 3708.34, 3711.5, 3715.3, 3716.6, 3734.0].map((t) => +(s54(t) - s54(3706.5)).toFixed(3)) },
    ],
    sfx: [
      { at: s54(3680.9), file: "whoosh", vol: 0.07 },
      { at: s54(3702.52), file: "ding", vol: 0.06 },
      { at: s54(3706.5), file: "swish", vol: 0.07 },
      { at: s54(3734.0), file: "brillantini", vol: 0.06 },
    ],
    cta: { word: "CONDIVIDI", title: "Chi deve vedere questo prima e dopo?", ask: { invite: "Condividi il Reel con chi corre con te", action: "share" } },
  },
  didascalia: CAPR(`Stessa persona, qualche settimana dopo aver iniziato ad allenarsi con noi.

Fase di volo, atterraggio, testa, baricentro e piede sulla stessa linea. Niente più overstriding, braccia vicino al corpo, il piede che non frena più. Forbice chiusa, postura perfetta.

E la cadenza: da 155 passi al minuto, pesante e anelastica, a circa 170, elastica ed efficiente. Non frena più: rimbalza.`, "Chi deve vedere questo prima e dopo? Condividi il Reel con chi corre con te."),
};

// W55 · correre così o così (1:02:21-1:03:05, sulla slide «prima e dopo»): il pannello passa dalla foto PRIMA alla DOPO quando lui dice «così».
const SEG55 = cut([3741.6, 3744.75], [3749.45, 3785.25]);
const s55 = (src: number) => fromSrc(src, SEG55);
const W55: ReelDef = {
  id: "W55-cosi",
  title: "Allenarsi correndo così o così: il corpo lavora in modo diverso",
  cover: { kicker: KICKER, lines: ["Correre così", "o così?"], accent: "o così?", master: COVER, frame: 802 },
  props: { ...base, master: master("W55-cosi"), segments: SEG55,
    web: { pip: PIP_DX, views: [{ at: s55(3751.4), rect: SL_ENZO_P }, { at: s55(3756.3), rect: SL_ENZO_D }, { at: s55(3760.9), rect: SL_ENZO_P }, { at: s55(3765.0), rect: SL_ENZO_D }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s55(3751.4), kicker: "prima e dopo", lines: ["Correre così"], box: "o così?" },
    ],
    sfx: [
      { at: s55(3751.4), file: "whoosh", vol: 0.07 },
      { at: s55(3756.3), file: "swish", vol: 0.07 },
      { at: s55(3765.0), file: "ding", vol: 0.06 },
    ],
    cta: ASK("Ti alleni correndo così o così?", "Scrivilo nei commenti", "Più come il prima…", ["Come il prima", "Come il dopo", "Non lo so"]),
  },
  didascalia: CAPR(`La differenza tra correre bene e correre male.

Pensa se ti alleni correndo così e continui ad accumulare chilometri così, o se ti alleni correndo così: il tuo corpo lavora in modo diverso.

Da una parte ti massacri e usi il corpo in modo improprio. Dall'altra ogni passo ti rafforza, diventi più elastico, il tendine d'Achille si carica invece di soffrire, e le ginocchia sono protette dal piede, dai glutei e dagli addominali.`, "Ti alleni correndo così o così? Scrivilo nei commenti."),
};

// W56 · un fotogramma in più in volo (1:03:05-1:03:43). Tolte le pause mentre ricarica il video.
const SEG56 = cut([3785.75, 3788.98], [3789.46, 3790.95], [3795.2, 3823.75]);
const s56 = (src: number) => fromSrc(src, SEG56);
const W56: ReelDef = {
  id: "W56-fotogramma",
  title: "La fase di volo, prima e dopo: un fotogramma in più",
  cover: { kicker: KICKER, lines: ["Un fotogramma", "in più in volo"], accent: "in più in volo", master: COVER, frame: 978 },
  props: { ...base, master: master("W56-fotogramma"), segments: SEG56,
    web: { pip: PIP_DX, pips: [{ at: 88 / 30, box: PIP_FULL }, { at: s56(3795.2), box: PIP_DX }], zone: ZA, badge: "Dopo", views: [{ at: s56(3799.4), rect: ENZO }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s56(3799.4), kicker: "guarda bene", lines: ["La fase di volo"], box: "prima e dopo" },
      TAGS(s56, 3799.4, 3822.8, ["Prima: volo minimo", "In volo", "Un fotogramma in più", "Il gesto accelera"], [3799.5, 3804.13, 3808.13, 3818.31], "Un fotogramma in più"),
    ],
    sfx: [
      { at: s56(3799.4), file: "whoosh", vol: 0.07 },
      { at: s56(3808.13), file: "pop", vol: 0.07 },
      { at: s56(3818.31), file: "swish", vol: 0.07 },
    ],
    cta: ASK("Quanto stai in volo quando corri?", "Scrivilo nei commenti", "Pochissimo, credo…", ["Tanto", "Poco", "Non lo so"]),
  },
  didascalia: CAPR(`Se prima la fase di volo era minima, guardalo ora: in volo, in volo, in volo. C'è già un fotogramma in più.

Stacca il piede da terra, vola, e poi a terra. Qui sta andando pianissimo, quindi la fase di volo è corta, ma il gesto è come se dovesse accelerare: andando più veloce la fase di volo si allungherebbe.`, "Quanto stai in volo quando corri? Scrivilo nei commenti."),
};

// W57 · il motore cresce, serve una carrozzeria diversa (1:03:46-1:04:29). Tolto «a farvici lavorare in un modo molto semplice».
const SEG57 = cut([3826.1, 3860.85], [3864.45, 3868.6]);
const s57 = (src: number) => fromSrc(src, SEG57);
const W57: ReelDef = {
  id: "W57-motore",
  title: "Hai imparato a correre bene: e se vai più veloce?",
  cover: { kicker: KICKER, lines: ["E se vai", "più veloce?"], accent: "più veloce?", master: COVER, frame: 98 },
  props: { ...base, master: master("W57-motore"), segments: SEG57,
    web: { pip: PIP_DX, zone: ZA, badge: "Dopo", views: [{ at: s57(3834.9), rect: ENZO }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s57(3834.9), kicker: "4 al km, 4:30, 5", lines: ["Corre ancora bene"], box: "più veloce?" },
      TAGS(s57, 3834.9, 3868.55, ["Probabilmente no", "Tecnica, corpo, allenamenti", "Il motore aumenta", "Serve una carrozzeria diversa", "E un'abilità diversa", "La tecnica si allena sempre"], [3834.97, 3838.73, 3845.49, 3849.07, 3851.03, 3856.85]),
    ],
    sfx: [
      { at: s57(3834.9), file: "whoosh", vol: 0.07 },
      { at: s57(3845.49), file: "tick", vol: 0.08 },
      { at: s57(3856.85), file: "ding", vol: 0.06 },
    ],
    cta: ASK("A che passo perdi la tecnica?", "Scrivilo nei commenti", "Sotto i 5 al km…", ["Sotto i 5", "Sotto i 6", "Sempre"]),
  },
  didascalia: CAPR(`A queste velocità ha imparato a correre bene. Ma se lo mettiamo a 4 al chilometro, a 4:30, a 5, continua a correre bene? Probabilmente no.

Per questo bisogna continuare a lavorare sulla tecnica mentre si potenzia il corpo e mentre si continuano gli allenamenti. Il motore aumenta: serve una carrozzeria diversa, e un'abilità diversa per gestirli.

La tecnica non si insegna una volta: si allena, integrata negli allenamenti.`, "A che passo perdi la tecnica? Scrivilo nei commenti."),
};

// W58 · più vai veloce, più ti fai male (1:05:09-1:05:53, il «prima» di Francesco). Tolto «l'atteggiamento è lo stesso» (rimanda a Enzo).
const SEG58 = cut([3909.5, 3911.85], [3914.25, 3953.28]);
const s58 = (src: number) => fromSrc(src, SEG58);
const W58: ReelDef = {
  id: "W58-veloce",
  title: "Più vai veloce, più ti fai male: gli errori del 99% dei runner",
  cover: { kicker: KICKER, lines: ["Più vai veloce", "più ti fai male"], accent: "più ti fai male", master: COVER, frame: 274 },
  props: { ...base, master: master("W58-veloce"), segments: SEG58,
    web: { pip: PIP_DX, zone: ZA, badge: "Prima", views: [{ at: s58(3920.0), rect: [680, 470, 900, 516] as WebRect }, { at: s58(3928.2), rect: [770, 470, 900, 516] as WebRect, move: 1.0, lin: true }, { at: s58(3932.8), rect: [722, 470, 900, 516] as WebRect, move: 0.6, lin: true }, { at: s58(3933.4), rect: [638, 470, 900, 516] as WebRect, move: 0.4, lin: true }, { at: s58(3933.8), rect: [474, 470, 900, 516] as WebRect, move: 0.6, lin: true }, { at: s58(3934.4), rect: [366, 470, 900, 516] as WebRect, move: 0.4, lin: true }, { at: s58(3934.8), rect: [236, 470, 900, 516] as WebRect, move: 0.6, lin: true }, { at: s58(3935.4), rect: [190, 470, 900, 516] as WebRect, move: 0.4, lin: true }, { at: s58(3943.0), rect: [228, 470, 900, 516] as WebRect, move: 1.2, lin: true }, { at: s58(3945.4), rect: [270, 470, 900, 516] as WebRect, move: 1.2, lin: true }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s58(3920.0), kicker: "il 99% dei runner", lines: ["Più vai veloce"], box: "più ti fai male" },
      TAGS(s58, 3920.0, 3952.7, ["Piede a martello", "Ginocchio iperesteso", "Forbice", "Spalle rigide", "Busto in avanti", "Overstride", "Frenata"], [3916.37, 3918.57, 3919.95, 3920.73, 3922.63, 3923.87, 3947.27], "Frenata"),
    ],
    sfx: [
      { at: s58(3920.0), file: "whoosh", vol: 0.07 },
      { at: s58(3923.87), file: "tick", vol: 0.08 },
      { at: s58(3947.27), file: "impatto", vol: 0.08 },
    ],
    cta: ASK("Quale di questi errori ti riconosci?", "Scrivilo nei commenti", "Piede a martello…", ["Piede a martello", "Overstride", "Busto avanti"]),
  },
  didascalia: CAPR(`Piede a martello, ginocchio iperesteso, forbice, rigidità su spalle e braccia, busto sbilanciato in avanti, overstride in pieno.

È lo stile di corsa classico: filma le persone al parco o alla partenza di una gara e lo vedrai nel 99% dei runner, forse anche in te.

E più la velocità è alta, più i chilometri sono tanti, più ti fai male.`, "Quale di questi errori ti riconosci? Scrivilo nei commenti."),
};

// W59 · la magia: stessa persona, stesso posto (1:05:54-1:06:40). Tolti «ovvio che si faceva male al ginocchio…» (salute di un allievo), «ve lo zoomo», le attese.
const SEG59 = cut([3953.9, 3962.15], [3971.35, 3976.4], [3985.4, 3987.85], [3997.2, 3999.8], [4004.9, 4006.75], [4008.1, 4013.2], [4014.0, 4015.3], [4022.55, 4027.05], [4036.5, 4039.9]);
const s59 = (src: number) => fromSrc(src, SEG59);
const W59: ReelDef = {
  id: "W59-magia",
  title: "Stessa persona, stesso posto: prima e dopo aver allenato la tecnica",
  cover: { kicker: KICKER, lines: ["Stessa persona", "stesso posto"], accent: "stesso posto", master: COVER, frame: 340 },
  props: { ...base, master: master("W59-magia"), segments: SEG59,
    web: { pip: PIP_DX, zone: ZA, badge: "Prima", views: [{ at: s59(3971.35), rect: [770, 470, 900, 516] as WebRect }, { at: s59(3971.8), rect: [724, 470, 900, 516] as WebRect, move: 1.0, lin: true }, { at: s59(3972.8), rect: [684, 470, 900, 516] as WebRect, move: 0.6, lin: true }, { at: s59(3973.4), rect: [646, 470, 900, 516] as WebRect, move: 0.4, lin: true }, { at: s59(3985.4) }, { at: s59(4012.9), rect: [0, 370, 900, 516] as WebRect, badge: "Dopo" }, { at: s59(4014.0), rect: [670, 370, 900, 516] as WebRect, move: 0, badge: "Dopo" }, { at: s59(4014.05), rect: [770, 370, 900, 516] as WebRect, move: 1.2, lin: true, badge: "Dopo" }, { at: s59(4022.55), rect: [770, 370, 900, 516] as WebRect, move: 0, badge: "Dopo" }, { at: s59(4036.5), rect: [770, 370, 900, 516] as WebRect, move: 0, badge: "Dopo" }, { at: s59(4037.0), rect: [560, 370, 900, 516] as WebRect, move: 0.6, lin: true, badge: "Dopo" }, { at: s59(4037.6), rect: [300, 370, 900, 516] as WebRect, move: 0.6, lin: true, badge: "Dopo" }, { at: s59(4038.2), rect: [190, 370, 900, 516] as WebRect, move: 0.5, lin: true, badge: "Dopo" }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s59(3971.35), kicker: "osservalo bene", lines: ["Prima"], box: "e dopo" },
      TAGS(s59, 3971.35, 3985.4, ["Prima", "Busto in avanti", "Piede a martello"], [3971.4, 3972.27, 3973.53]),
      { kind: "eweb", v: "lines", at: s59(3985.4), dur: s59(4012.9) - s59(3985.4), gap: 14, rows: [{ t: "Ti faccio vedere", s: "serif" }, { t: "Una magia", s: "big" }, { t: "Stessa persona", s: "mid" }, { t: "Stesso posto", s: "mid" }, { t: "Tecnica allenata", s: "lime" }], max: 190, onAt: [3985.45, 3987.0, 3997.3, 4005.0, 4010.9].map((t) => +(s59(t) - s59(3985.4)).toFixed(3)) },
      TAGS(s59, 4012.9, 4039.85, ["Dopo", "Perfetto", "Questo è correre bene"], [4012.9, 4024.02, 4036.6], "Questo è correre bene"),
    ],
    sfx: [
      { at: s59(3971.35), file: "whoosh", vol: 0.07 },
      { at: s59(3987.0), file: "brillantini", vol: 0.06 },
      { at: s59(4012.9), file: "swish", vol: 0.07 },
      { at: s59(4036.6), file: "ding", vol: 0.06 },
    ],
    cta: ASK("Cosa ti colpisce di più del dopo?", "Scrivilo nei commenti", "La fase di volo…", ["La postura", "Il volo", "L'appoggio"]),
  },
  didascalia: CAPR(`Guarda la rigidità su spalle e braccia, il busto sbilanciato in avanti, il piede a martello. Osservalo bene.

Poi la magia: stessa persona, stesso posto, ma uno stile di corsa diverso, dopo aver allenato la tecnica. E qui sta correndo anche abbastanza veloce.

Questo è correre bene.`, "Cosa ti colpisce di più del dopo? Scrivilo nei commenti."),
};

// W60 · le sette fondamenta, prima e dopo (1:07:25-1:08:27). Tolti «lascia tenute dove devono essere» (incomprensibile) e «giusto per, di nuovo, darvi la visuale…».
const SEG60 = cut([4045.5, 4054.45], [4056.2, 4061.6], [4063.5, 4079.85], [4091.7, 4107.5]);
const s60 = (src: number) => fromSrc(src, SEG60);
const W60: ReelDef = {
  id: "W60-fondamenta",
  title: "Prima e dopo: tutte e sette le fondamenta della corsa migliorate",
  cover: { kicker: KICKER, lines: ["Prima e dopo", "7 fondamenta"], accent: "7 fondamenta", master: COVER, frame: 494 },
  props: { ...base, master: master("W60-fondamenta"), segments: SEG60,
    web: { pip: PIP_DX, zone: ZA, badge: "Dopo", views: [{ at: s60(4051.55), rect: [270, 370, 900, 516] as WebRect }, { at: s60(4051.95), rect: [770, 370, 900, 516] as WebRect, move: 0 }, { at: s60(4056.2), rect: [770, 370, 900, 516] as WebRect, move: 0 }, { at: s60(4057.0), rect: [670, 370, 900, 516] as WebRect, move: 2.0, lin: true }, { at: s60(4063.5), rect: [650, 370, 900, 516] as WebRect, move: 0 }, { at: s60(4070.0), rect: [430, 370, 900, 516] as WebRect, move: 1.5, lin: true }, { at: s60(4071.5), rect: [230, 370, 900, 516] as WebRect, move: 1.5, lin: true }, { at: s60(4073.0), rect: [0, 370, 900, 516] as WebRect, move: 1.2, lin: true }, { at: s60(4091.7), rect: SL_FR_P, badge: "" }, { at: s60(4102.45), rect: SL_FR_D, badge: "" }] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s60(4051.55), kicker: "ti ricordi il prima?", lines: ["Guarda"], box: "la differenza" },
      TAGS(s60, 4051.55, 4079.8, ["Testa, baricentro, piede", "Fase di volo", "Niente frenata", "Glutei e addominali", "Il ginocchio è al sicuro", "Rimbalza"], [4051.6, 4057.55, 4065.75, 4067.79, 4070.11, 4071.41], "Rimbalza"),
      TAGS(s60, 4091.7, 4107.4, ["Prima", "Busto in avanti", "Spalle rigide", "Overstride", "Piede a martello", "Ginocchio iperesteso", "Forbice", "Dopo: 7 fondamenta migliorate"], [4091.75, 4092.97, 4095.01, 4096.41, 4097.21, 4097.91, 4098.93, 4102.49], "Dopo: 7 fondamenta migliorate"),
    ],
    sfx: [
      { at: s60(4051.55), file: "whoosh", vol: 0.07 },
      { at: s60(4071.41), file: "pop", vol: 0.07 },
      { at: s60(4091.7), file: "swish", vol: 0.07 },
      { at: s60(4102.49), file: "successo", vol: 0.06 },
    ],
    cta: ASK("Ti sei mai fatto un prima e dopo?", "Scrivilo nei commenti", "Mai, ma vorrei…", ["Sì", "Mai", "Vorrei farlo"]),
  },
  didascalia: CAPR(`Testa, baricentro e piede sulla stessa linea. Fase di volo. Niente più frenata: lavorano glutei e addominali, il piede fa il suo lavoro, il ginocchio non è più in pericolo. Rimbalza.

Stessa persona, stesso posto: finalmente sa correre.

Prima: busto sbilanciato in avanti, rigidità su spalle e braccia, overstride, piede a martello, ginocchio iperesteso, forbice. Dopo: tutte e sette le fondamenta migliorate.`, "Ti sei mai fatto un prima e dopo? Scrivilo nei commenti."),
};

// W61 · non è magia (1:08:28-1:09:00, Daniele a tutto schermo). Tolto «vi fa,» ripetuto.
const SEG61 = cut([4108.5, 4119.97], [4120.92, 4140.33]);
const s61 = (src: number) => fromSrc(src, SEG61);
const W61: ReelDef = {
  id: "W61-magia",
  title: "Non è magia: trova chi ti insegna la tecnica",
  cover: { kicker: KICKER, lines: ["Non è magia", "puoi farlo anche tu"], accent: "puoi farlo anche tu", master: COVER, frame: 670 },
  props: { ...base, master: master("W61-magia"), segments: SEG61,
    web: { pip: PIP_DX, pips: [{ at: 67 / 30, box: PIP_FULL }], views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s61(4118.85), kicker: "non è magia", lines: ["Lo facciamo"], box: "ogni giorno" },
      { kind: "eweb", v: "lines", at: s61(4118.85), dur: s61(4140.25) - s61(4118.85), gap: 16, rows: [{ t: "Trova chi", s: "serif" }, { t: "Ti insegna la tecnica", s: "mid" }, { t: "Lavora sul corpo", s: "mid" }, { t: "dai piedi alla testa", s: "serif" }, { t: "Allenamenti su misura", s: "mid" }, { t: "A 360 gradi", s: "lime" }], max: 150, onAt: [4118.9, 4121.0, 4124.0, 4124.95, 4127.1, 4135.5].map((t) => +(s61(t) - s61(4116.1)).toFixed(3)) },
    ],
    sfx: [
      { at: s61(4118.85), file: "swish", vol: 0.07 },
      { at: s61(4135.5), file: "brillantini", vol: 0.06 },
    ],
    cta: ASK("Chi ti ha insegnato a correre?", "Scrivilo nei commenti", "Nessuno, ho iniziato da solo…", ["Nessuno", "Un coach", "Da solo"]),
  },
  didascalia: CAPR(`Non è magia: è quello che facciamo tutti i giorni, e puoi farlo anche tu. Anzi, devi farlo.

Che sia con noi o in un altro modo, trova chi ti insegna la tecnica e la sa insegnare correttamente, chi la integra con un percorso sul corpo, dai piedi alla testa, e con allenamenti misurati sul tuo stile di vita.

È quello che facciamo noi, a 360 gradi, da tanti anni.`, "Chi ti ha insegnato a correre? Scrivilo nei commenti."),
};

// W62 · la prima cosa che facciamo è analizzarti (55:05-55:43). Tolti «ci servono» ripetuto e «noi da questa» (si riparte da «da questo video»).
const SEG62 = cut([3305.4, 3316.8], [3318.0, 3337.3], [3338.25, 3342.75]);
const s62 = (src: number) => fromSrc(src, SEG62);
const W62: ReelDef = {
  id: "W62-analisi",
  title: "Non iniziamo a seguire nessuno se prima non lo vediamo correre",
  cover: { kicker: KICKER, lines: ["Prima di tutto", "ti vediamo correre"], accent: "ti vediamo correre", master: COVER, frame: 780 },
  props: { ...base, master: master("W62-analisi"), segments: SEG62,
    web: { pip: PIP_DX, pips: [{ at: 352 / 30, box: PIP_ADX_S }, { at: 832 / 30, box: PIP_ADX }], views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s62(3312.0), kicker: "il primo passo", lines: ["Prima di tutto"], box: "ti analizziamo" },
      { kind: "eweb", v: "lines", at: s62(3312.0), dur: s62(3327.4) - s62(3312.0), gap: 18, rows: [{ t: "Settimana di onboarding", s: "mid" }, { t: "Questionario da 5 minuti", s: "mid" }, { t: "Il tuo stile di vita", s: "serif" }, { t: "Running analysis", s: "lime" }], max: 150, onAt: [3313.1, 3315.5, 3319.8, 3326.4].map((t) => +(s62(t) - s62(3312.0)).toFixed(3)) },
      { kind: "eweb", v: "lines", at: s62(3327.4), dur: s62(3342.7) - s62(3327.4), gap: 14, rows: [{ t: "Non iniziamo", s: "serif" }, { t: "se non ti vediamo correre", s: "big" }, { t: "Come corri", s: "mid" }, { t: "Il tuo stile", s: "mid" }, { t: "Gli errori", s: "mid" }, { t: "Come ti muovi", s: "mid" }], max: 120, onAt: [3327.5, 3329.4, 3332.0, 3333.2, 3334.0, 3336.1].map((t) => +(s62(t) - s62(3327.4)).toFixed(3)) },
    ],
    sfx: [
      { at: s62(3312.0), file: "swish", vol: 0.07 },
      { at: s62(3326.4), file: "ding", vol: 0.06 },
      { at: s62(3327.4), file: "whoosh", vol: 0.07 },
    ],
    cta: ASK("Ti sei mai fatto analizzare la corsa?", "Scrivilo nei commenti", "Mai, sarebbe la prima volta…", ["Sì", "Mai", "Solo una volta"]),
  },
  didascalia: CAPR(`Quando iniziamo a seguire qualcuno, la prima cosa che facciamo è analizzarlo.

C'è una settimana di onboarding con un questionario da 5 minuti, per capire la vita della persona e il suo stile di vita. E poi chiediamo una running analysis: non iniziamo a seguire nessuno se prima non lo vediamo correre.

Da quel video capiamo come corre, il suo stile, gli errori che commette, come si muove.`, "Ti sei mai fatto analizzare la corsa? Scrivilo nei commenti."),
};

// W63 · il tuo coach ti ha mai visto correre? (1:09:14-1:09:55). Tolta «Adesso io qui (non) vi ho fatto vedere un'analisi…» (frase ambigua).
const SEG63 = cut([4154.2, 4157.3], [4161.4, 4194.6]);
const s63 = (src: number) => fromSrc(src, SEG63);
const W63: ReelDef = {
  id: "W63-storia",
  title: "Il tuo coach ti ha mai visto correre? Come funziona un'analisi di corsa",
  cover: { kicker: KICKER, lines: ["Il tuo coach ti ha", "mai visto correre?"], accent: "mai visto correre?", master: COVER, frame: 802 },
  props: { ...base, master: master("W63-storia"), segments: SEG63,
    web: { pip: PIP_DX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s63(4165.0), kicker: "domanda sincera", lines: ["Il tuo coach", "ti ha mai visto"], box: "correre?" },
      { kind: "eweb", v: "lines", at: s63(4165.0), dur: s63(4185.0) - s63(4165.0), gap: 16, rows: [{ t: "Il tuo video", s: "mid" }, { t: "Il percorso giusto", s: "mid" }, { t: "Tecnica, corpo, allenamento", s: "mid" }, { t: "Gli errori", s: "mid" }, { t: "dopo qualche settimana", s: "serif" }, { t: "Le differenze", s: "lime" }], max: 140, onAt: [4165.0, 4165.0, 4168.2, 4175.1, 4179.1, 4181.7].map((t) => +(s63(t) - s63(4165.0)).toFixed(3)) },
      { kind: "eweb", v: "lines", at: s63(4185.0), dur: s63(4194.55) - s63(4185.0), gap: 14, rows: [{ t: "Quando corri bene", s: "serif" }, { t: "È un'altra storia", s: "big" }, { t: "Piede forte", s: "mid" }, { t: "Corpo pronto", s: "mid" }, { t: "Ti cambia la vita", s: "lime" }], max: 170, onAt: [4185.1, 4186.2, 4187.7, 4190.5, 4193.7].map((t) => +(s63(t) - s63(4185.0)).toFixed(3)) },
    ],
    sfx: [
      { at: s63(4165.0), file: "swish", vol: 0.07 },
      { at: s63(4181.7), file: "tick", vol: 0.08 },
      { at: s63(4185.0), file: "whoosh", vol: 0.07 },
      { at: s63(4193.7), file: "brillantini", vol: 0.06 },
    ],
    cta: ASK("Il tuo coach ti ha mai visto correre?", "Scrivilo nei commenti", "Mai, nemmeno una volta…", ["Sì", "Mai", "Non ho un coach"]),
  },
  didascalia: CAPR(`Il tuo coach ti ha mai visto correre? Ti ha mai analizzato?

Noi, quando riceviamo il video della tua corsa, lo analizziamo per capire che percorso farti iniziare e come migliorare tecnica, corpo e allenamento. Ti mandiamo l'analisi con gli errori, e dopo qualche settimana la rifacciamo per vedere le differenze.

Perché quando corri bene è tutta un'altra storia: con un piede forte e un corpo pronto ti cambia la corsa, e ti cambia la vita.`, "Il tuo coach ti ha mai visto correre? Scrivilo nei commenti."),
};

// ───────── SLIDE «RUNNING ANALYSIS · PRIMA | DOPO» (18/12, richiesta di Ross: «la parte in cui si vede la running analysis da sola»).
// In W55 e W60 le due foto della slide passavano una alla volta: qui la slide intera (prima e dopo affiancati) resta sempre in vista,
// ripulita dal puntatore (scripts/w_slide.py, immagine in public/web17/ra/), e un riquadro lime va sulla parte che Daniele nomina.
const STILL_E = { src: "web17/ra/enzo.png", w: 1182, h: 708 }, STILL_F = { src: "web17/ra/francesco.png", w: 1316, h: 710 };
const E_P: WebRect = [0, 0, 583, 708], E_D: WebRect = [599, 0, 583, 708];
const F_P: WebRect = [0, 0, 650, 710], F_D: WebRect = [666, 0, 650, 710];

// W64 · correre bene o correre male, la slide di Enzo (1:02:17-1:03:05): dall'inizio della frase «Vi faccio vedere una cosa» (Ross, 18/12: il discorso non va tagliato).
const SEG64 = cut([3737.55, 3739.25], [3740.6, 3745.1], [3749.45, 3785.35]);
const s64 = (src: number) => fromSrc(src, SEG64);
const W64: ReelDef = {
  id: "W64-primadopo",
  title: "Running analysis: correre bene o correre male, il prima e dopo",
  cover: { kicker: KICKER, lines: ["Correre bene", "o correre male?"], accent: "o correre male?", master: COVER, frame: 978 },
  props: { ...base, master: master("W64-primadopo"), segments: SEG64,
    web: { pip: PIP_DX, zone: ZA, still: STILL_E, views: [{ at: 0, rect: [0, 0, 1182, 708] }],
      spots: [
        { at: s64(3752.0), rect: E_P }, { at: s64(3757.6), rect: E_D }, { at: s64(3758.95) },
        { at: s64(3761.25), rect: E_P }, { at: s64(3765.35), rect: E_D },
        { at: s64(3770.85), rect: [800, 520, 150, 170] }, { at: s64(3773.6), rect: [810, 410, 230, 150] },
        { at: s64(3777.0), rect: [795, 595, 140, 95] }, { at: s64(3778.2), rect: [880, 330, 120, 120] }, { at: s64(3778.95), rect: [825, 260, 120, 120] },
        { at: s64(3779.8), rect: [790, 50, 300, 640] }, { at: s64(3781.85), rect: [100, 420, 400, 280] }, { at: s64(3783.9), rect: [790, 420, 300, 270] },
      ] },
    elements: [
      TAGS(s64, 3737.55, 3785.3, ["Correre bene o male?", "Ti massacri", "Ti rafforza", "Tendine d'Achille", "Ginocchia protette", "Piede, glutei, addominali", "La forbice", "Forbice chiusa"], [3737.55, 3761.25, 3767.3, 3770.85, 3773.6, 3777.0, 3781.85, 3783.9], "Forbice chiusa"),
    ],
    sfx: [
      { at: s64(3752.0), file: "tick", vol: 0.08 },
      { at: s64(3757.6), file: "swish", vol: 0.07 },
      { at: s64(3761.25), file: "impatto", vol: 0.08 },
      { at: s64(3770.85), file: "pop", vol: 0.07 },
      { at: s64(3783.9), file: "ding", vol: 0.06 },
    ],
    cta: ASK("Ti alleni come il prima o come il dopo?", "Scrivilo nei commenti", "Più come il prima…", ["Come il prima", "Come il dopo", "Non lo so"]),
  },
  didascalia: CAPR(`Stesso runner, stesso istante: il primo contatto del piede con il terreno. A sinistra prima, a destra dopo qualche settimana di allenamento sulla tecnica.

Se ti alleni correndo come a sinistra ti massacri e usi il corpo in modo improprio. Se corri come a destra ogni passo ti rafforza: diventi più elastico, il tendine d'Achille si carica invece di soffrire, e le ginocchia sono protette dal piede, dai glutei e dagli addominali.

Guarda le gambe: la forbice è chiusa.`, "Ti alleni come il prima o come il dopo? Scrivilo nei commenti."),
};

// W65 · un modo o un altro, la slide di Francesco (1:08:00-1:08:36), da «Giusto per…» a «Anzi, dovete farlo» (frasi intere, Ross 18/12). Tolto «accumulare chilometri in un modo» (frase lasciata a metà).
const SEG65 = cut([4080.1, 4090.07], [4091.7, 4107.45], [4108.5, 4116.57]);
const s65 = (src: number) => fromSrc(src, SEG65);
const W65: ReelDef = {
  id: "W65-unmodo",
  title: "Running analysis: lo stesso runner, due modi di correre",
  cover: { kicker: KICKER, lines: ["Stesso runner", "due modi di correre"], accent: "due modi di correre", master: COVER, frame: 274 },
  props: { ...base, master: master("W65-unmodo"), segments: SEG65,
    web: { pip: PIP_DX, pips: [{ at: 175 / 30, box: PIP_FULL }, { at: 273 / 30, box: PIP_DX }, { at: 840 / 30, box: PIP_FULL }], zone: ZA, still: STILL_F, views: [{ at: 0, rect: [0, 0, 1316, 710] }],
      spots: [
        { at: s65(4087.75), rect: F_P }, { at: s65(4089.05), rect: F_D }, { at: s65(4091.7), rect: F_P },
        { at: s65(4093.95), rect: [245, 75, 210, 340] }, { at: s65(4095.45), rect: [235, 150, 245, 210] },
        { at: s65(4096.6), rect: [195, 380, 210, 310] }, { at: s65(4097.35), rect: [205, 595, 125, 95] },
        { at: s65(4098.3), rect: [220, 440, 145, 195] }, { at: s65(4099.55), rect: [195, 420, 405, 275] },
        { at: s65(4100.3), rect: F_P }, { at: s65(4102.95), rect: F_D }, { at: s65(4108.5) },
      ] },
    elements: [
      TAGS(s65, 4080.1, 4116.55, ["Un modo o un altro?", "Busto in avanti", "Spalle rigide", "Overstride", "Piede a martello", "Ginocchio iperesteso", "Forbice", "Una camminata", "Dopo: perfetto", "7 fondamenta migliorate", "Non è magia", "Potete farlo anche voi"], [4080.1, 4094.3, 4095.4, 4096.45, 4097.4, 4098.4, 4099.5, 4100.9, 4103.3, 4105.4, 4109.0, 4112.1], "7 fondamenta migliorate"),
    ],
    sfx: [
      { at: s65(4091.7), file: "whoosh", vol: 0.07 },
      { at: s65(4097.35), file: "tick", vol: 0.08 },
      { at: s65(4099.55), file: "impatto", vol: 0.08 },
      { at: s65(4102.95), file: "swish", vol: 0.07 },
      { at: s65(4105.4), file: "successo", vol: 0.06 },
    ],
    cta: ASK("Quale di questi errori fai anche tu?", "Scrivilo nei commenti", "Il piede a martello…", ["Busto in avanti", "Piede a martello", "La forbice"]),
  },
  didascalia: CAPR(`La stessa persona, lo stesso percorso, due modi di correre.

Prima: busto sbilanciato in avanti, rigidità su spalle e braccia, overstride, piede a martello, ginocchio iperesteso, forbice. Uno stile di corsa che era una camminata con fase di volo.

Dopo: tutte e sette le fondamenta migliorate. Non è magia: lo facciamo tutti i giorni, e puoi farlo anche tu.`, "Quale di questi errori fai anche tu? Scrivilo nei commenti."),
};

export const REELSW: ReelDef[] = [W1, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11, W12, W13, W14, W15, W16, W17, W18, W19, W20, W21, W22, W23, W24, W25, W26, W27, W28, W29, W30, W31, W32, W33, W34, W35, W36, W37, W38, W39, W40, W41, W42, W43, W44, W45, W46, W47, W48, W49, W50, W51, W52, W53, W54, W55, W56, W57, W58, W59, W60, W61, W62, W63, W64, W65];
