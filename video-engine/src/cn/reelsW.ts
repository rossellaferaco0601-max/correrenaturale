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
const CAPS: Record<number, string> = { 2501640: " Toglietevi", 2571880: " La", 1553240: " Più", 1562080: " Ci", 1647910: " state", 1902040: " Oggi", 2124610: " Chi", 2186810: " Avete", 2227740: " C'è", 2305930: " Imparare", 2929890: " Software,", 2341350: " L'hardware,", 2728930: " Quanti", 2796950: " Andiamo", 2847190: " La", 2893810: " Noi", 3117540: " Manca", 3136050: " Se", 3224000: " Vi" };
// tempi corretti a mano (inizio in ms → inizio vero): «Il» di «Il terzo esercizio» è quasi muto e l'allineamento lo anticipava sulla parola prima
const TIME: Record<number, [number, number]> = { 2642350: [2643050, 2643450], 1577880: [1578620, 1578900], 1720230: [1721260, 1721420], 2159770: [2160440, 2160480], 2685550: [2687300, 2687400] };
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
const SEG4 = cut([1699.93, 1705.86], [1710.77, 1716.63], [1721.1, 1735.15], [1737.25, 1744.46], [1747.05, 1748.07], [1749.61, 1752.01], [1787.07, 1788.37], [1789.19, 1796.63]);
const s4 = (src: number) => fromSrc(src, SEG4);
const W4: ReelDef = {
  id: "W4-chitarra",
  title: "Suoneresti la chitarra senza impararla? Con la corsa lo facciamo tutti",
  cover: { kicker: KICKER, lines: ["Suoneresti la chitarra", "senza impararla?"], accent: "senza impararla?", master: COVER, frame: 600 },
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
  cover: { kicker: KICKER, lines: ["Correre male", "ha un prezzo"], accent: "ha un prezzo", master: COVER, frame: 328 },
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
  cover: { kicker: KICKER, lines: ["La tua tabella", "non ti ha mai visto correre"], accent: "non ti ha mai visto correre", master: COVER, frame: 640 },
  props: { ...base, master: master("W6-tabella"), segments: SEG6,
    // a 14,87 s il riquadro passa da destra a sinistra (scripts/w_pip.py sul master)
    web: { pip: PIP_DX_S, pips: [{ at: 432 / 30, box: PIP_DX }, { at: 446 / 30, box: PIP_SX_S }], views: [{ at: s6(2022.59), rect: TAB.domande }, { at: s6(2033.89) }] },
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
  cover: { kicker: KICKER, lines: ["Hai già una tabella?", "Non basta"], accent: "Non basta", master: COVER, frame: 586 },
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
  cover: { kicker: KICKER, lines: ["Ti sei mai visto", "correre?"], accent: "correre?", master: COVER, frame: 382 },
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
  cover: { kicker: KICKER, lines: ["Correre è naturale", "Noi non più"], accent: "Noi non più", master: COVER, frame: 82 },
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
  cover: { kicker: KICKER, lines: ["Il tuo corpo è pronto", "per correre?"], accent: "per correre?", master: COVER, frame: 88 },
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
  cover: { kicker: KICKER, lines: ["Segui un passo", "al chilometro?"], accent: "al chilometro?", master: COVER, frame: 328 },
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
  cover: { kicker: KICKER, lines: ["La tua tabella sa", "come hai dormito?"], accent: "come hai dormito?", master: COVER, frame: 586 },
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
  cover: { kicker: KICKER, lines: ["Correre è naturale", "Correre bene no"], accent: "Correre bene no", master: COVER, frame: 642 },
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
const SEG14 = cut([2458.34, 2489.3]);
const s14 = (src: number) => fromSrc(src, SEG14);
const W14: ReelDef = {
  id: "W14-tecnica",
  title: "La tecnica non si impara una volta sola: lo fanno anche i campioni olimpici",
  cover: { kicker: KICKER, lines: ["La tecnica non si impara", "una volta sola"], accent: "una volta sola", master: COVER, frame: 328 },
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
  cover: { kicker: KICKER, lines: ["Correre bene a 8 all'ora", "E a 12?"], accent: "E a 12?", master: COVER, frame: 640 },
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
  cover: { kicker: KICKER, lines: ["Hai mai imparato", "a correre?"], accent: "a correre?", master: COVER, frame: 586 },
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
  cover: { kicker: KICKER, lines: ["Un corpo da corsa", "non si fa in palestra"], accent: "non si fa in palestra", master: COVER, frame: 584 },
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
  cover: { kicker: KICKER, lines: ["I piedi sono", "le ruote della corsa"], accent: "le ruote della corsa", master: COVER, frame: 382 },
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
  cover: { kicker: KICKER, lines: ["Le tue scarpe", "sono al contrario"], accent: "sono al contrario", master: COVER, frame: 82 },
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
  cover: { kicker: KICKER, lines: ["La scarpa", "non ti salva"], accent: "non ti salva", master: COVER, frame: 88 },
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
  cover: { kicker: KICKER, lines: ["La corsa", "va preparata"], accent: "va preparata", master: COVER, frame: 328 },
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
  cover: { kicker: KICKER, lines: ["Allenarsi non è", "seguire una tabella"], accent: "seguire una tabella", master: COVER, frame: 586 },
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
  cover: { kicker: KICKER, lines: ["Più vai forte", "peggio è"], accent: "peggio è", master: COVER, frame: 642 },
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
  cover: { kicker: KICKER, lines: ["Correre un'ora", "senza far fatica"], accent: "senza far fatica", master: COVER, frame: 600 },
  props: { ...base, master: master("W24-fatica"), segments: SEG24,
    web: { pip: PIP_SX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s24(2855.13), kicker: "la prima cosa che insegniamo", lines: ["Correre", "un'ora di fila"], box: "senza far fatica" },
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
  cover: { kicker: KICKER, lines: ["Corri con", "le marce"], accent: "le marce", master: COVER, frame: 328 },
  props: { ...base, master: master("W25-marce"), segments: SEG25,
    web: { pip: PIP_SX, views: [{ at: s25(2900.75), rect: GEARS }, { at: s25(2910.73) }] },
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
  cover: { kicker: KICKER, lines: ["Andrebbe insegnato", "alle elementari"], accent: "alle elementari", master: COVER, frame: 586 },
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
  cover: { kicker: KICKER, lines: ["Cosa manca", "al tuo allenamento?"], accent: "al tuo allenamento?", master: COVER, frame: 584 },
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
const SEG28 = cut([3135.92, 3170.25]);
const s28 = (src: number) => fromSrc(src, SEG28);
const W28: ReelDef = {
  id: "W28-integrato",
  title: "Lavorare sulla tecnica a caso fa male: serve un metodo integrato",
  cover: { kicker: KICKER, lines: ["La tecnica a caso", "ti fa male"], accent: "ti fa male", master: COVER, frame: 640 },
  props: { ...base, master: master("W28-integrato"), segments: SEG28,
    web: { pip: PIP_ADX, views: [] },
    elements: [
      { kind: "eweb", v: "title", at: 0, dur: s28(3142.95), kicker: "attenzione", lines: ["La tecnica", "fatta a caso"], box: "ti fa male" },
      { kind: "eweb", v: "lines", at: s28(3148.99), dur: s28(3155.1) - s28(3148.99), rows: [{ t: "Lavorare sulla tecnica", s: "serif" }, { t: "Non basta", s: "big" }, { t: "Bisogna farlo bene", s: "mid" }, { t: "Metodo integrato", s: "lime" }], max: 140, cues: ["Quindi", "basta,", "bene.", "integrato."] },
      { kind: "eweb", v: "lines", at: s28(3155.19), dur: s28(3170.15) - s28(3155.19), gap: 16, rows: [{ t: "Altrimenti", s: "serif" }, { t: "Una tabella", s: "mid" }, { t: "Uno per la tecnica", s: "mid" }, { t: "Un altro in palestra", s: "mid" }, { t: "Senza integrarli", s: "big" }, { t: "Senza conoscerti a 360°", s: "lime" }], max: 120, cues: ["altrimenti", "tabella,", "tecnica,", "palestra,", "integrarli,", "conoscervi"] },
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
  cover: { kicker: KICKER, lines: ["Non è sfiga", "è mancanza di metodo"], accent: "è mancanza di metodo", master: COVER, frame: 382 },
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

export const REELSW: ReelDef[] = [W1, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11, W12, W13, W14, W15, W16, W17, W18, W19, W20, W21, W22, W23, W24, W25, W26, W27, W28, W29];
