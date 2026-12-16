// YTCN 31 · «Cosa cambia nel tuo corpo se corri 30 minuti al giorno» (Drive, 11:06): serie N.
// Sorgente Full HD a 23,976 fps, Daniele in un giardino all'italiana (siepi, alberi) con la maglia nera a maniche lunghe con il logo;
// due angolazioni (frontale e di tre quarti) e un taglio a ogni frase (166 inquadrature), niente scritte e niente musica.
// Non si usano: l'invito a guardare fino alla fine (0:40-0:46), la promo del manuale (3:37-3:57 e 9:10-9:25), il libro (8:29-8:35),
// la frase che annuncia i consigli (8:41-8:55) e la scheda finale di YouTube.
// words31.json = tempi allineati (cn_align.py) + testo della trascrizione corretta a mano (scripts/j_words_text.py).
// Master con scripts/cn_master_shots.py (mappa in work/ytcn31_shots.json); su OGNI master cn_sidecheck.py e cn_facecheck.py.
// STILE: `look: "pro"` con le regole del 6/12 (reel compiuti che nominano l'argomento, CTA dopo l'ultima parola sulla coda al rallentatore,
// sottotitoli sobri e staccati dalle grafiche). Niente musica, suoni bassi e tutti diversi.
import words31 from "./words31.json";
import type { CNReelProps } from "./types";
import { fromSrc } from "./merge";
import type { ReelDef } from "./reels51";

const SRC = "ytcn31/ytcn31_src.mp4";
const master = (id: string) => `ytcn31/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));

const base = {
  src: SRC,
  words: words31 as CNReelProps["words"],
  blendFrames: 0,
  ctaSeconds: 8,
  wordOffset: -0.06,
  wordFix: {} as Record<string, string>,
  hook: null,
  gfxShift: 150,
  gfxScale: 0.98,
  capShift: 75,
  tailSeconds: 0.7,
  tailSlow: 3,
  ctaLead: 0,
  capQuiet: true,
  look: "pro" as const,
  font2: "serif" as const,
};
const KICKER = "30 minuti al giorno";
const PAROLA = "INIZIO";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #correrebene #benesseresportivo`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA_COACH = (title: string) => ({ word: PAROLA, title });

// N1 · perché correre migliora l'umore: endorfine, runner's high, endocannabinoidi (domanda del video 0:33-0:40 + 0:46-1:42)
const SEG1 = cut([33.0, 40.62], [46.36, 102.05]);
const s1 = (src: number) => fromSrc(src, SEG1);
const N1: ReelDef = {
  id: "N1-felice",
  title: "Corri 30 minuti e sei più felice",
  cover: { kicker: KICKER, lines: ["Corri 30 minuti", "e sei più felice"], accent: "più felice", frame: 356 },
  props: {
    ...base,
    master: master("N1-felice"),
    segments: SEG1,
    elements: [
      // aggancio: la domanda si ribalta in avanti (ripete il parlato: sottotitoli spenti)
      { kind: "ask", at: 0, dur: 2.6, y: 0.5, hideCaps: true, small: "nel corpo e nella mente", big: "Che cosa cambia?" },
      { kind: "stampok", at: s1(38.35), dur: 2.15, y: 0.5, small: "anche solo", big: "30 minuti al giorno", cues: ["anche", "30"] },
      { kind: "sparkle", at: s1(46.5), dur: 2.05, y: 0.5, small: "innanzitutto", big: "Sarai più felice", cues: ["innanzitutto", "sarai"] },
      { kind: "paperscan", at: s1(48.7), dur: 4.85, y: 0.5, a: "Secondo gli studi", b: "Umore migliore", cues: ["secondo", "migliorare"] },
      // 19,2-23,4 s: primo piano con il mento basso, niente grafiche
      { kind: "sliderdown", at: s1(62.4), dur: 3.4, y: 0.5, big: "Velocità", small: "simile a una camminata", cues: ["corre", "velocità"] },
      { kind: "uparrow", at: s1(65.95), dur: 2.45, y: 0.5, small: "puoi percepire un gran", big: "Miglioramento", cues: ["gran"] },
      { kind: "burst", at: s1(71.1), dur: 4.05, y: 0.5, small: "il tuo corpo produce", big: "Endorfine", tail: "sensazione di benessere", cues: ["produce", "endorfine", "danno"] },
      { kind: "seal", at: s1(75.7), dur: 4.35, y: 0.5, a: "Runner's high", b: "Sballo da corridore", cues: ["runner's", "sballo"] },
      { kind: "typeback", at: s1(84.6), dur: 2.7, y: 0.5, text: "Endocannabinoidi" },
      { kind: "calmline", at: s1(90.6), dur: 4.5, y: 0.55, small: "una sensazione di", a: "Benessere", b: "Relax", cues: ["benessere", "relax"] },
      { kind: "hilite", at: s1(97.9), dur: 4.1, y: 0.52, a: "Si muove il corpo", b: "Vola la mente", hiAt: 2.9, ltr: true },
    ],
    zooms: [{ at: s1(56.3), dur: 1.6, scale: 1.07 }, { at: s1(86.7), dur: 3.7, scale: 1.07 }],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s1(38.35), word: "30", file: "impatto", vol: 0.07 },
      { at: s1(46.5), word: "felice", file: "brillantini", vol: 0.07 },
      { at: s1(48.55), word: "secondo", file: "tick", vol: 0.09 },
      { at: s1(71.1), word: "endorfine", file: "whoosh", vol: 0.07 },
      { at: s1(75.7), word: "runner's", file: "pop", vol: 0.09 },
      { at: s1(100.6), file: "zip", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi iniziare a correre bene?"),
  },
  didascalia: CAP(`Che cosa cambia nel tuo corpo e nella tua mente se inizi a correre con regolarità, anche solo 30 minuti al giorno?

Innanzitutto sarai più felice. Secondo gli studi, una corsa di 30 minuti è sufficiente per migliorare l'umore. E non devi correre veloce: anche chi corre a una velocità simile a una camminata può percepire un gran miglioramento.

Durante una corsa prolungata il corpo produce endorfine, che danno una sensazione di benessere nota come runner's high, il cosiddetto sballo da corridore. E produce anche gli endocannabinoidi, che inducono benessere e relax.

Quando corri non è solo il tuo corpo a muoversi: anche la tua mente vola.`, COACH("Vuoi iniziare a correre nel modo giusto?")),
};

// N2 · correre è l'attività che brucia più calorie a parità di tempo; 366 in 30 minuti; nato per correre (1:45-2:32)
const SEG2 = cut([105.6, 152.1]);
const s2 = (src: number) => fromSrc(src, SEG2);
const N2: ReelDef = {
  id: "N2-calorie",
  title: "Quante calorie bruci correndo",
  cover: { kicker: KICKER, lines: ["Quante calorie", "bruci correndo"], accent: "calorie", frame: 532 },
  props: {
    ...base,
    master: master("N2-calorie"),
    segments: SEG2,
    elements: [
      // aggancio: il fulmine cade sulla scritta (prima inquadratura con il mento basso: grafiche più giù)
      { kind: "bolt", at: 0, dur: 2.15, y: 0.56, a: "Richiede", b: "Molta energia", cues: ["richiede", "molta"], hideCaps: true },
      { kind: "rush", at: s2(108.8), dur: 4.0, y: 0.56, small: "a parità di tempo", big: "Più calorie", big2: "in assoluto", cues: ["bruciare", "assoluto"] },
      { kind: "notecard", at: s2(115.0), dur: 5.6, y: 0.5, a: "Runner di 70 kg", b: "12 calorie al minuto", hi: "12 calorie", cues: ["runner", "bruciare", "12"] },
      { kind: "burst", at: s2(122.7), dur: 4.75, y: 0.5, small: "in soli 30 minuti", big: "366 calorie", cues: ["soli", "366"] },
      { kind: "notbut", at: s2(128.6), dur: 4.75, y: 0.535, small: "", a: "Quante calorie", b: "Come le bruci", cues: ["calorie", "bensì"] },
      { kind: "route", at: s2(133.6), dur: 3.7, y: 0.56, small: "una nostra forma di", big: "Locomozione", lime: "Locomozione", cues: ["locomozione"] },
      { kind: "kin3", at: s2(138.3), dur: 4.3, y: 0.56, small: "uno dei gesti più", items: ["Utili", "Trasformativi", "Potenti"], cues: ["utili", "trasformativi", "potenti"] },
      { kind: "hourglass", at: s2(142.9), dur: 3.5, y: 0.52, small: "", big: "2 milioni di anni", cues: ["disposizione", "2"] },
      { kind: "soft2", at: s2(150.1), dur: 2.3, y: 0.55, lines: ["sei nato", "per correre"], lime: "correre", cues: ["sei", "per"] },
    ],
    zooms: [{ at: s2(146.6), dur: 2.9, scale: 1.07 }],
    sfx: [
      { at: 0.05, word: "molta", file: "scatto", vol: 0.08 },
      { at: s2(108.8), word: "bruciare", file: "whoosh-veloce", vol: 0.07 },
      { at: s2(115.0), word: "12", file: "tick", vol: 0.09 },
      { at: s2(122.7), word: "366", file: "impatto", vol: 0.07 },
      { at: s2(128.6), word: "bensì", file: "click", vol: 0.1 },
      { at: s2(138.3), word: "utili", file: "pop", vol: 0.09 },
      { at: s2(150.1), word: "sei", file: "brillantini", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi imparare a correre nel modo corretto?"),
  },
  didascalia: CAP(`Correre richiede molta energia: è l'attività fisica che, a parità di tempo, fa bruciare più calorie in assoluto. Seconda solo allo sci di fondo.

Un esempio: un runner di 70 chili può bruciare circa 12 calorie al minuto correndo a ritmo moderato. In soli 30 minuti sono 366 calorie.

Ma non conta solo quante calorie bruci: conta come le bruci. Correre è una nostra forma di locomozione e, se fatta correttamente, è uno dei gesti più utili, trasformativi e potenti che la natura ci ha messo a disposizione da circa 2 milioni di anni.

Anche se oggi magari non ti sembra così, credimi: anche tu sei nato per correre.`, COACH("Vuoi imparare a correre nel modo corretto?")),
};

// N3 · l'impatto con il terreno rinforza muscoli, tendini, legamenti e ossa, se lo sai sfruttare (2:35-3:37)
const SEG3 = cut([155.0, 216.92]);
const s3 = (src: number) => fromSrc(src, SEG3);
const N3: ReelDef = {
  id: "N3-ginocchia",
  title: "Correre fa bene alle ginocchia",
  cover: { kicker: KICKER, lines: ["Correre fa bene", "alle ginocchia"], accent: "ginocchia", frame: 422 },
  props: {
    ...base,
    master: master("N3-ginocchia"),
    segments: SEG3,
    elements: [
      // aggancio: la freccia fa inversione (ripete il parlato: sottotitoli spenti)
      { kind: "uturn", at: 0, dur: 1.95, y: 0.5, hideCaps: true, big: "Contrariamente", small: "a quanto si pensa", cues: ["contrariamente", "a"] },
      { kind: "joint", at: s3(157.1), dur: 2.55, y: 0.5, small: "correre", big: "Fa bene alle ginocchia", cues: ["correre", "fa"] },
      { kind: "downline", at: s3(162.3), dur: 5.3, y: 0.5, a: "Chi corre bene", b: "Meno dolori al ginocchio", cues: ["corrono", "meno"] },
      { kind: "plusstack", at: s3(167.9), dur: 5.35, y: 0.48, small: "correre aiuta", a: "Peso sano", b: "Muscoli e ossa", b2: "più forti", cues: ["aiuta", "peso", "rafforzare"] },
      { kind: "muscle3", at: s3(173.5), dur: 7.8, y: 0.485, items: ["Muscoli", "Tendini", "Legamenti"], tail: "e anche le ossa", cues: ["muscoli", "tendini", "legamenti", "ossa", "più"] },
      { kind: "bricks", at: s3(181.6), dur: 6.4, y: 0.5, small: "con il terreno", a: "Nell'impatto", b: "Massa ossea", cues: ["nell'impatto", "ricostruzione"] },
      { kind: "slab", at: s3(188.3), dur: 3.3, y: 0.5, small: "dopotutto siamo", big: "Animali", big2: "gravitazionali", cues: ["animali", "gravitazionali"] },
      // 39,0-45,4 s: primi piani con il mento basso, niente grafiche
      { kind: "tabs", at: s3(200.5), dur: 5.6, y: 0.5, big: "Quell'impatto", a: "Sfruttarlo", b: "Subirlo", cues: ["quell'impatto", "sfruttare"] },
      { kind: "yearroll", at: s3(207.9), dur: 5.4, y: 0.56, from: 2026, to: 2016, big: "Da più di 10 anni", small: "", cues: ["dieci", "insegno"] },
    ],
    zooms: [{ at: s3(159.8), dur: 2.4, scale: 1.07 }],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s3(157.0), word: "fa", file: "scatto", vol: 0.08 },
      { at: s3(162.3), word: "meno", file: "zip", vol: 0.07 },
      { at: s3(173.5), word: "muscoli", file: "pop", vol: 0.09 },
      { at: s3(181.6), word: "ricostruzione", file: "impatto", vol: 0.07 },
      { at: s3(188.3), word: "animali", file: "click", vol: 0.1 },
      { at: s3(207.9), word: "dieci", file: "rullo", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi imparare a correre correttamente?"),
  },
  didascalia: CAP(`Contrariamente a quanto si pensa, correre fa bene alle ginocchia.

Gli studi dimostrano che i runner, soprattutto se corrono bene, soffrono meno di dolori al ginocchio rispetto a chi non corre. Correre aiuta a mantenere un peso corporeo sano e a rafforzare muscoli e ossa: ogni impatto con il terreno stimola muscoli, tendini e legamenti, oltre che le ossa, rendendoli molto più forti. È nell'impatto con il terreno che il corpo avvia il processo di ricostruzione di massa ossea.

Siamo animali gravitazionali: abbiamo bisogno dell'impatto a terra dato dalla camminata e dalla corsa per vivere bene, forti, sani e in forma. Quell'impatto, però, dobbiamo saperlo sfruttare a nostro vantaggio e non subirlo.

Per questo da più di dieci anni, con Correre Naturale, insegniamo alle persone a correre correttamente.`, COACH("Vuoi imparare a correre correttamente?")),
};

// N4 · muscolo cardiaco, colesterolo, pressione; bastano 10 minuti al giorno (4:00-5:06)
const SEG4 = cut([240.76, 306.44]);
const s4 = (src: number) => fromSrc(src, SEG4);
const N4: ReelDef = {
  id: "N4-cuore",
  title: "Che cosa fa la corsa al tuo cuore",
  cover: { kicker: KICKER, lines: ["Che cosa fa la corsa", "al tuo cuore"], accent: "cuore", frame: 1572 },
  props: {
    ...base,
    master: master("N4-cuore"),
    segments: SEG4,
    elements: [
      // aggancio: le due parole si scontrano al centro
      { kind: "kick", at: 0.1, dur: 4.5, y: 0.55, small: "la corsa migliora", a: "La salute", b: "del cuore" },
      { kind: "stepn", at: s4(248.6), dur: 2.4, y: 0.5, n: 1, of: 3, lines: ["Rafforza", "il muscolo cardiaco"], cues: ["rafforza", "muscolo"] },
      { kind: "invest", at: s4(251.2), dur: 5.8, y: 0.48, a: "Flusso sanguigno", b: "Efficienza", big: "Cuore più forte", cues: ["flusso", "l'efficienza", "rendendolo"] },
      { kind: "stepn", at: s4(260.0), dur: 2.9, y: 0.5, n: 2, of: 3, lines: ["Riduce il rischio", "cardiovascolare"], cues: ["riduce", "malattie"] },
      { kind: "sliderdown", at: s4(263.1), dur: 4.6, y: 0.5, big: "Colesterolo LDL", small: "quello «cattivo»", cues: ["abbassa", "colesterolo"] },
      { kind: "uparrow", at: s4(268.0), dur: 3.4, y: 0.5, small: "aumenta quello «buono»", big: "Colesterolo HDL", cues: ["hdl"] },
      { kind: "stepn", at: s4(274.2), dur: 3.5, y: 0.5, n: 3, of: 3, lines: ["Favorisce", "la circolazione"], cues: ["favorisce", "circolazione"] },
      { kind: "relief", at: s4(277.9), dur: 5.4, y: 0.5, big: "Vasi più elastici", small: "pressione più bassa", cues: ["migliora", "l'elasticità", "pressione"] },
      // 42,6-47,4 s: mento basso, niente grafiche; nelle due successive le grafiche stanno più giù
      { kind: "circled", at: s4(289.3), dur: 4.0, y: 0.57, small: "anche solo", big: "10 minuti al giorno", ring: "10 minuti", cues: ["10"] },
      { kind: "tank", at: s4(293.4), dur: 3.7, y: 0.57, big: "Rischio cardiaco", tail: "ridotto", cues: ["riduzione", "rischio"] },
      { kind: "lifeline", at: s4(297.3), dur: 4.2, y: 0.5, a: "Vita più lunga", b: "E più sana", cues: ["vita", "sana"] },
      { kind: "plusburst", at: s4(302.9), dur: 3.7, y: 0.5, small: "figurati con", big: "30 minuti", cues: ["correre", "30"] },
    ],
    zooms: [{ at: s4(257.3), dur: 2.4, scale: 1.07 }],
    sfx: [
      { at: 0.15, file: "battito", vol: 0.1 },
      { at: s4(248.6), word: "rafforza", file: "tick", vol: 0.09 },
      { at: s4(251.2), word: "flusso", file: "pop", vol: 0.09 },
      { at: s4(263.1), word: "abbassa", file: "zip", vol: 0.07 },
      { at: s4(274.2), word: "favorisce", file: "click", vol: 0.1 },
      { at: s4(289.3), word: "10", file: "scatto", vol: 0.08 },
      { at: s4(297.3), word: "vita", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi iniziare a correre per la tua salute?"),
  },
  didascalia: CAP(`La corsa è un'attività eccellente per migliorare la salute del cuore.

1. Rafforza il muscolo cardiaco: aumenta il flusso sanguigno e l'efficienza del cuore, che diventa più forte e più capace di pompare sangue con meno sforzo.

2. Riduce il rischio di malattie cardiovascolari: correre regolarmente abbassa i livelli di colesterolo LDL, quello «cattivo», e aumenta quelli di HDL, quello «buono», migliorando la salute delle arterie.

3. Favorisce la circolazione sanguigna: migliora l'elasticità dei vasi sanguigni e riduce la pressione arteriosa.

E il bello è che anche solo 10 minuti al giorno di corsa leggera possono portare a una significativa riduzione del rischio di malattie cardiache, promuovendo una vita più lunga e sana. Figurati di quanti benefici potrai godere se inizi a correre per almeno 30 minuti.`, COACH("Vuoi iniziare a correre per la tua salute?")),
};

// N5 · neuroplasticità, BDNF, ippocampo, memoria e concentrazione (5:12-6:13, senza «Eh sì»)
const SEG5 = cut([312.0, 373.3]);
const s5 = (src: number) => fromSrc(src, SEG5);
const N5: ReelDef = {
  id: "N5-cervello",
  title: "Se corri il cervello lavora meglio",
  cover: { kicker: KICKER, lines: ["Se corri il cervello", "lavora meglio"], accent: "cervello", frame: 1456 },
  props: {
    ...base,
    master: master("N5-cervello"),
    segments: SEG5,
    elements: [
      // aggancio: il processore con il nucleo che pulsa
      { kind: "chip", at: 0.1, dur: 4.15, y: 0.54, big: "Neuroplasticità", small: "e crescita cerebrale", cues: ["correre", "crescita"] },
      { kind: "trend", at: s5(316.5), dur: 4.5, y: 0.5, small: "durante la corsa", big: "Più BDNF", cues: ["aumenta", "produzione"] },
      { kind: "soft2", at: s5(321.3), dur: 2.55, y: 0.5, size: 100, lines: ["Brain Derived", "Neurotrophic Factor"], lime: "Neurotrophic", cues: ["brain", "neurotrophic"] },
      // 12,0-18,3 s: mento basso; una riga sola, in basso
      { kind: "swap3", at: s5(325.3), dur: 4.0, y: 0.585, items: ["Crescita", "Riparazione", "Sopravvivenza"], cues: ["crescita", "riparazione", "sopravvivenza"] },
      { kind: "plusburst", at: s5(330.5), dur: 3.7, y: 0.56, small: "la corsa forma", big: "Nuovi neuroni", cues: ["favorisce", "nuovi"] },
      { kind: "pinmap", at: s5(334.4), dur: 5.4, y: 0.56, a: "Ippocampo", b: "Memoria", cues: ["nell'ippocampo", "memoria"] },
      { kind: "link2", at: s5(340.8), dur: 9.0, y: 0.5, a: "Sinapsi più forti", b: "Apprendimento", b2: "Adattamento", cues: ["connessioni", "l'apprendimento", "adattarsi"] },
      { kind: "plus", at: s5(352.6), dur: 4.6, y: 0.5, small: "se corri nel modo corretto", a: "Memoria", b: "Concentrazione", cues: ["memoria", "e", "concentrazione"] },
      { kind: "gauges", at: s5(357.4), dur: 3.1, y: 0.5, rows: ["A breve termine", "A lungo termine"], big: "Memoria", cues: ["breve", "lungo", "aumenterà"] },
      { kind: "forge", at: s5(360.6), dur: 3.8, y: 0.5, a: "Flusso sanguigno", b: "Neurogenesi", small: "grazie a", cues: ["flusso", "neurogenesi"] },
      { kind: "toggle", at: s5(365.5), dur: 4.9, y: 0.5, small: "anche la tua capacità di", big: "Concentrazione", cues: ["capacità", "concentrazione", "controllo"] },
      { kind: "regrid", at: s5(370.7), dur: 3.0, y: 0.52, big: "Compiti complessi", small: "più facili da affrontare", cues: ["affrontare", "compiti", "complessi"] },
    ],
    zooms: [],
    sfx: [
      { at: 0.15, file: "blip", vol: 0.08 },
      { at: s5(316.5), word: "bdnf", file: "swish", vol: 0.08 },
      { at: s5(334.4), word: "nell'ippocampo", file: "pop", vol: 0.09 },
      { at: s5(340.8), word: "connessioni", file: "click", vol: 0.1 },
      { at: s5(352.6), word: "concentrazione", file: "ding", vol: 0.07 },
      { at: s5(365.5), word: "controllo", file: "scatto", vol: 0.08 },
      { at: s5(370.7), word: "compiti", file: "tick", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi correre nel modo corretto?"),
  },
  didascalia: CAP(`Correre stimola la neuroplasticità e la crescita cerebrale.

Durante la corsa il cervello aumenta la produzione di BDNF (Brain Derived Neurotrophic Factor), una proteina fondamentale per la crescita, la riparazione e la sopravvivenza dei neuroni. Non solo: la corsa favorisce la formazione di nuovi neuroni, specialmente nell'ippocampo, una regione chiave per la memoria e per l'apprendimento. E grazie a connessioni sinaptiche più forti diventano più facili l'apprendimento e la capacità di adattarsi a nuove situazioni.

Correre, e farlo nel modo corretto, potenzia la memoria e la concentrazione: la memoria a breve e a lungo termine aumenta grazie all'aumento del flusso sanguigno e alla neurogenesi. E lo stesso succede alla capacità di concentrazione e di controllo dell'attenzione, utile per affrontare compiti complessi.`, COACH("Vuoi imparare a correre nel modo corretto?")),
};

// N6 · cortisolo, sonno profondo, ritmi circadiani e luce naturale (6:16-7:35, senza la frase sul sistema nervoso autonomo)
const SEG6 = cut([376.36, 420.42], [426.42, 455.06]);
const s6 = (src: number) => fromSrc(src, SEG6);
const N6: ReelDef = {
  id: "N6-sonno",
  title: "Se corri dormi meglio",
  cover: { kicker: KICKER, lines: ["Se corri", "dormi meglio"], accent: "dormi meglio", frame: 180 },
  props: {
    ...base,
    master: master("N6-sonno"),
    segments: SEG6,
    elements: [
      // 0-1,7 s: primo piano stretto (mento basso), parlano i sottotitoli; la luna arriva sull'inquadratura dopo
      { kind: "zzz", at: s6(378.1), dur: 3.5, y: 0.5, a: "Se corri", b: "Dormi meglio", cues: ["corsa", "migliorare"] },
      { kind: "pills3", at: s6(383.3), dur: 5.6, y: 0.48, items: ["Fisiologici", "Neurologici", "Psicologici"], cues: ["fisiologici", "neurologici", "psicologici"] },
      // 12,5-20,1 s: mento basso, una riga sola in basso
      { kind: "press", at: s6(392.9), dur: 3.5, y: 0.565, small: "l'ormone dello stress", big: "Cortisolo", cues: ["livelli", "cortisolo"] },
      { kind: "balance", at: s6(396.7), dur: 4.45, y: 0.5, small: "una sensazione di", big: "Rilassamento", cues: ["rilassamento"] },
      // 25,0-41,0 s: primi piani con il mento basso; solo una riga, in basso, sul sonno profondo
      { kind: "typeback", at: s6(412.6), dur: 2.9, y: 0.61, text: "Sonno profondo" },
      { kind: "lowbars", at: s6(417.6), dur: 2.75, y: 0.5, big: "Meno risvegli", cues: ["riduce"] },
      { kind: "sync", at: s6(427.0), dur: 4.7, y: 0.5, a: "Routine di corsa", b: "Ritmi circadiani", cues: ["routine", "regolare", "ritmi"] },
      { kind: "loop2", at: s6(432.7), dur: 4.6, y: 0.5, small: "orologio biologico", a: "Sonno", b: "Veglia", cues: ["biologico", "ciclo"] },
      { kind: "dawn", at: s6(443.6), dur: 4.5, y: 0.5, a: "Luce naturale", b: "Equilibrio", cues: ["fattore", "mantenere"] },
      { kind: "charge", at: s6(448.3), dur: 6.4, y: 0.53, a: "Dormi meglio", b: "Più energia", cues: ["dormire", "energici"] },
    ],
    zooms: [],
    sfx: [
      { at: s6(378.1), word: "migliorare", file: "brillantini", vol: 0.06 },
      { at: s6(383.3), word: "fisiologici", file: "pop", vol: 0.09 },
      { at: s6(392.9), word: "cortisolo", file: "zip", vol: 0.07 },
      { at: s6(417.6), word: "riduce", file: "swish", vol: 0.08 },
      { at: s6(427.0), word: "regolare", file: "tick", vol: 0.09 },
      { at: s6(443.6), word: "fattore", file: "ding", vol: 0.07 },
      { at: s6(448.3), word: "energici", file: "blip", vol: 0.08 },
    ],
    cta: CTA_COACH("Vuoi allenarti nel modo corretto?"),
  },
  didascalia: CAP(`Se corri dormirai anche meglio.

La corsa può migliorare significativamente la qualità del sonno, grazie a una combinazione di benefici fisiologici, neurologici e psicologici. Se ci si allena nel modo corretto, riduce i livelli di cortisolo, l'ormone dello stress, creando una sensazione di rilassamento che facilita l'addormentamento. Correre male e allenarsi male, invece, ha addirittura l'effetto opposto.

Diversi studi scientifici dimostrano che la corsa in modalità aerobica aumenta il tempo trascorso nella fase di sonno profondo, essenziale per il recupero fisico e mentale, e riduce i risvegli notturni.

Una routine di corsa aiuta anche a regolare i ritmi circadiani, l'orologio biologico interno che regola il ciclo sonno-veglia. E l'attività fisica all'aperto espone il corpo alla luce naturale, un fattore cruciale per mantenerli equilibrati.

Ricorda: dormire meglio significa anche sentirsi più energici e produttivi durante il giorno.`, COACH("Vuoi allenarti nel modo corretto?")),
};

// N7 · difese immunitarie, gambe, addominali e schiena: l'allenamento naturale e completo (7:38-8:29)
const SEG7 = cut([458.8, 508.94]);
const s7 = (src: number) => fromSrc(src, SEG7);
const N7: ReelDef = {
  id: "N7-completo",
  title: "Correre è un allenamento completo",
  cover: { kicker: KICKER, lines: ["Un allenamento", "completo"], accent: "completo", frame: 830 },
  props: {
    ...base,
    master: master("N7-completo"),
    segments: SEG7,
    elements: [
      // aggancio: i sette giorni che si spuntano
      { kind: "week", at: 0.05, dur: 3.2, y: 0.56, big: "Corri 30 minuti", tail: "Ogni giorno", cues: ["correre", "30"] },
      { kind: "guard", at: s7(462.2), dur: 6.3, y: 0.56, items: ["Rischio di malattie"], cues: ["malattie"] },
      { kind: "stars5", at: s7(472.8), dur: 3.7, y: 0.5, big: "Gambe bellissime", cues: ["gambe", "forma"] },
      { kind: "tags4", at: s7(479.2), dur: 4.2, y: 0.54, items: ["Fianchi", "Polpacci", "Glutei", "Gambe"], cues: ["fianchi", "polpacci", "glutei", "gambe"] },
      { kind: "steady", at: s7(485.3), dur: 4.4, y: 0.52, a: "Addominali", b: "e schiena", cues: ["addominali", "stabilizzare"] },
      // 31,0-34,2 s: mento basso, una riga sola in basso
      { kind: "focusin", at: s7(491.0), dur: 2.0, y: 0.6, text: "Allenamento completo", hiAt: 1.0 },
      { kind: "plusstack", at: s7(493.1), dur: 4.4, y: 0.51, small: "aggiungici", a: "Snack motori", b: "Parte alta", cues: ["aggiungici", "snack", "parte"] },
      { kind: "seal", at: s7(497.8), dur: 3.7, y: 0.56, a: "Naturale", b: "e completo", cues: ["allenamento", "completo"] },
      { kind: "plusburst", at: s7(503.9), dur: 4.9, y: 0.55, small: "sono solo alcuni dei", big: "Benefici della corsa", cues: ["questi", "benefici"] },
    ],
    zooms: [{ at: s7(468.8), dur: 3.9, scale: 1.07 }],
    sfx: [
      { at: 0.1, word: "30", file: "tick", vol: 0.09 },
      { at: s7(462.2), word: "malattie", file: "impatto", vol: 0.07 },
      { at: s7(472.8), word: "forma", file: "brillantini", vol: 0.07 },
      { at: s7(479.2), word: "fianchi", file: "pop", vol: 0.09 },
      { at: s7(485.3), word: "stabilizzare", file: "click", vol: 0.1 },
      { at: s7(493.1), word: "snack", file: "blip", vol: 0.08 },
      { at: s7(497.8), word: "completo", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi un allenamento naturale e completo?"),
  },
  didascalia: CAP(`Correre regolarmente per almeno 30 minuti al giorno rafforza il sistema immunitario e riduce il rischio di malattie.

E se questo non ti ha ancora convinto: avrai gambe bellissime e migliorerai la tua forma fisica. Correre allena i muscoli più grandi del corpo: fianchi, polpacci, glutei, gambe. Ma non solo: coinvolge anche i muscoli addominali e della schiena, che ti aiutano a stabilizzare il corpo.

Il risultato? Un allenamento completo. Aggiungici qualche snack motorio dedicato alla parte alta del corpo e avrai un allenamento naturale e completo a tua disposizione, ogni volta che lo desideri.

E questi sono solo alcuni dei benefici che la corsa può offrirti fin da subito.`, COACH("Vuoi costruire il tuo allenamento naturale e completo?")),
};

// N8 · medicina o veleno; tre consigli: impara a correre, aumenta il carico gradualmente, cura il corpo dai piedi (8:38-10:06, senza la promo del manuale)
const SEG8 = cut([518.33, 521.82], [535.88, 550.8], [565.37, 606.66]);
const s8 = (src: number) => fromSrc(src, SEG8);
const N8: ReelDef = {
  id: "N8-senzamale",
  title: "Come correre senza farti male",
  cover: { kicker: KICKER, lines: ["Come correre", "senza farti male"], accent: "senza farti male", frame: 62 },
  props: {
    ...base,
    master: master("N8-senzamale"),
    segments: SEG8,
    elements: [
      // corpo della v3 (15/12, corredo elegante di Elements56): interruttore medicina/veleno · i tre consigli con il NUMERO GIGANTE
      // dietro Daniele (scontorno) · linea del tempo corsa/camminata · paura e vergogna cancellate · il giro di 360° che si disegna dietro di lui
      // v4 (16/12) · apertura «scheda del tutorial» (`eindex`): il video vero in una cornice di carta, il titolo intero dal fotogramma 0 per 7 s,
      // l'indice 01 · 02 · 03 che si accende; poi la cornice si allarga fino a coincidere con il video
      { kind: "eindex", at: 0, dur: 7.5, y: 0.62, clip: "ytcn31/cut/N8_apertura.mp4", open: 7.0, a: "Vuoi correre", box: "senza farti male?", sub: "Non commettere questi errori", slots: ["01", "02", "03"], onAt: [1.3, 1.75, 2.2] },
      // 3,5-14,1 s: primo piano stretto (mento basso): una riga sola, in basso
      { kind: "etoggle", at: s8(543.4), dur: 3.9, y: 0.615, a: "Medicina", b: "Veleno", cues: ["medicina", "veleno"] },
      // i tre punti numerati del brief: ogni grafica esce prima dello stacco e la successiva entra dopo
      { kind: "eback", at: 15.6, dur: 2.73, cut: "ytcn31/cut/N8_consigli.mov", cutFrom: 15.6, cy: 0.2, gap: 500, max: 430, lines: ["01"], y: 0.5, sub: ["Impara", "a correre"], subLime: [1], onAt: [0.05, 1.3, 1.55] },
      { kind: "eback", at: 18.43, dur: 5.64, cut: "ytcn31/cut/N8_consigli.mov", cutFrom: 15.6, cy: 0.2, gap: 500, max: 430, lines: ["02"], y: 0.5, sub: ["Aumenta il carico", "gradualmente"], subLime: [1], onAt: [0.1, 1.17, 2.57] },
      { kind: "eback", at: 24.17, dur: 5.7, cut: "ytcn31/cut/N8_consigli.mov", cutFrom: 15.6, cy: 0.2, gap: 500, max: 430, lines: ["03"], y: 0.5, sub: ["Rispetta i tempi", "del tuo corpo"], subLime: [1], onAt: [0.1, 0.3, 0.75] },
      { kind: "etrack", at: s8(577.2), dur: 6.3, y: 0.555, small: "all'inizio alterna", a: "Corsa", b: "Camminata", cues: ["corsa", "camminata"] },
      { kind: "elist", at: 37.5, dur: 5.9, y: 0.5, num: false, strike: true, items: ["Paura", "Vergogna"], then: "Al tuo ritmo", cues: ["paura", "vergogna", "migliorare"] },
      // «riprendi in mano la salute del tuo corpo»: solo sottotitoli (respiro), poi il giro completo
      { kind: "eback", at: 47.0, dur: 3.6, cut: "ytcn31/cut/N8_360.mov", cutFrom: 47.0, cy: 0.2, lines: [], ring: { cx: 0.5, cy: 0.235, r: 440, draw: 1.0 }, y: 0.5, small: "prenditi cura del corpo", sub: ["a 360 gradi"], subLime: [0], subMax: 120, onAt: [1.97] },
      // le quattro parole del finale, una dopo l'altra
      { kind: "egrid", at: s8(597.8), dur: 8.3, y: 0.56, max: 76, items: ["Piedi", "Forza", "Elasticità", "Mobilità"], cues: ["piedi", "forza", "elasticità", "mobilità"] },
    ],
    // stacco ravvicinato netto sull'inquadratura di «né paura né vergogna» (da stacco a stacco del video di partenza)
    zooms: [{ at: 37.27, dur: 6.2, scale: 1.1, hard: true }],
    sfx: [
      { at: 7.0, file: "whoosh", vol: 0.06 }, // la cornice si allarga
      { at: s8(543.4), word: "veleno", file: "scatto", vol: 0.08 },
      { at: 15.6, word: "impara", file: "tick", vol: 0.09 },
      { at: 18.43, word: "aumenta", file: "click", vol: 0.1 },
      { at: 24.17, word: "datti", file: "pop", vol: 0.09 },
      { at: s8(577.2), word: "corsa", file: "blip", vol: 0.08 },
      { at: s8(597.8), word: "piedi", file: "ding", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Quale di questi tre consigli ti manca di più?", ask: { options: ["1 · Impara a correre", "2 · Carico graduale", "3 · Tempi del corpo"], invite: "1, 2 o 3? Scrivilo nei commenti", action: "comment", typed: "Il 2" } },
  },
  didascalia: CAP(`Come faccio a correre regolarmente senza farmi male?

Purtroppo la maggior parte di chi corre non sta godendo di tutti i benefici della corsa. Anzi, a volte la sta usando non come medicina, ma come veleno. E allora che cosa fare?

1. Impara a correre.

2. Aumenta il carico gradualmente, non strafare all'inizio.

3. Rispetta i tempi del tuo corpo: datti tempo, sii paziente e goditi il viaggio di miglioramento che il tuo corpo merita. All'inizio alterna qualche minuto di corsa a qualche minuto di camminata, in base al tuo livello di partenza. Non avere né paura né vergogna di andare piano e di migliorare al tuo ritmo.

E poi riprendi in mano la salute del tuo corpo. Prenditene cura a 360 gradi: parti dalla salute dei tuoi piedi per poi salire lungo tutto il corpo e recuperare forza, elasticità e mobilità di ogni distretto corporeo.`, "Quale di questi tre consigli ti manca di più? 1, 2 o 3? Scrivilo nei commenti."),
};

// N9 · corri senza affanno, respira con il naso, impara a correre lentamente (10:06-10:30)
const SEG9 = cut([606.7, 629.95]);
const s9 = (src: number) => fromSrc(src, SEG9);
const N9: ReelDef = {
  id: "N9-lenta",
  title: "Sfrutta la corsa lenta",
  cover: { kicker: KICKER, lines: ["Sfrutta", "la corsa lenta"], accent: "corsa lenta", frame: 36 },
  props: {
    ...base,
    master: master("N9-lenta"),
    segments: SEG9,
    elements: [
      // v2 del secondo giro · «il tachimetro che si calma»: la domanda resta in testa al cartoncino (dal fotogramma 0 a 8,8 s),
      // sotto la lancetta parte in fondo scala e trema, poi scende piano a ogni risposta di Daniele
      { kind: "egauge", at: 0, dur: 8.85, y: 0.5, title: "Stai correndo troppo veloce?", v0: 0.97, ends: ["piano", "forte"],
        rows: [{ t: "Mai in affanno", v: 0.72 }, { t: "Respiro comodo", v: 0.52 }, { t: "Rallenta", v: 0.32 }, { t: "Cammina", v: 0.12, add: true }],
        onAt: [2.8, 4.12, 5.76, 7.46] },
      // «lentamente» si scrive piano, una lettera alla volta, con uno stacco appena più vicino
      { kind: "ewords", at: 9.14, dur: 6.4, y: 0.5, a: "Impara a correre", b: "lentamente", slow: 2, onAt: [0.1, 3.36] },
      // chiusura: lo stesso tachimetro, la lancetta risale piano e si ferma nel verde chiaro
      { kind: "egauge", at: 17.6, dur: 5.3, y: 0.5, title: "Mano a mano", v0: 0.12, enter: true,
        rows: [{ t: "Più velocità", v: 0.46, slow: 70 }, { t: "Sostenibile", v: 0.5, slow: 30 }, { t: "e sano", v: 0.5, add: true }],
        onAt: [1.22, 3.68, 3.8] },
    ],
    zooms: [{ at: 8.97, dur: 4.46, scale: 1.045, hard: true }],
    sfx: [
      { at: 0.05, file: "battito", vol: 0.07 }, // la lancetta in fondo scala
      { at: 5.76, file: "tick", vol: 0.07 },
      { at: 12.5, file: "swish", vol: 0.06 },
      { at: 21.28, file: "ding", vol: 0.06 },
    ],
    cta: { word: "TAGGA", title: "Sei uno che corre sempre troppo forte?", ask: { invite: "Tagga il compagno che\u00a0parte\u00a0a\u00a0tutta", action: "tag", typed: "@iltuocompagno" } },
  },
  didascalia: CAP(`Stai correndo troppo veloce? Sfrutta la corsa lenta.

Corri senza andare mai in affanno. Respira con il naso e, se devi rallentare, fallo. Se devi camminare, fallo. Impara a correre, e impara a correre lentamente.

Solo così potrai sfruttare la potenza della corsa. Poi, mano a mano, anche la tua velocità aumenterà, ma in modo sostenibile e sano.`, "Sei uno che corre sempre troppo forte? Tagga il compagno che parte a tutta."),
};

// N10 · l'apertura del video (0:00-0:31) + il metodo Correre Naturale (10:34-10:57)
const SEG10 = cut([0.04, 31.58], [634.52, 656.7]);
const s10 = (src: number) => fromSrc(src, SEG10);
const N10: ReelDef = {
  id: "N10-inizia",
  title: "Correre può cambiarti la vita",
  cover: { kicker: KICKER, lines: ["Correre può", "cambiarti la vita"], accent: "cambiarti la vita", frame: 1558 },
  props: {
    ...base,
    master: master("N10-inizia"),
    segments: SEG10,
    elements: [
      // 0-9,7 s: primo piano stretto (mento basso): solo una riga, in basso
      { kind: "swap3", at: 1.9, dur: 2.85, y: 0.62, items: ["Uno sport", "Locomozione naturale"], cues: ["sport", "locomozione"] },
      { kind: "hilite", at: s10(7.6), dur: 2.1, y: 0.62, b: "Accessibile a tutti", hiAt: 1.05, ltr: true },
      { kind: "glitch", at: s10(11.95), dur: 2.8, y: 0.57, small: "iniziare può essere", big: "Difficile", cues: ["può", "difficile"] },
      { kind: "circled", at: s10(15.7), dur: 4.3, y: 0.57, small: "a causa di uno", big: "Stile di vita innaturale", ring: "innaturale", cues: ["innaturale"] },
      { kind: "gate", at: s10(21.3), dur: 7.3, y: 0.53, small: "se inizi a correre", a: "I benefici", b: "Valgono ogni sforzo", cues: ["benefici", "renderanno"] },
      { kind: "sparkle", at: s10(28.9), dur: 2.6, y: 0.56, small: "potrebbero addirittura", big: "Cambiarti la vita", cues: ["potrebbero", "addirittura"] },
      { kind: "yearroll", at: s10(634.75), dur: 3.3, y: 0.5, from: 2026, to: 2016, big: "Da più di 10 anni", small: "con il nostro metodo", cues: ["dieci", "metodo"] },
      { kind: "dotsok", at: s10(638.2), dur: 3.7, y: 0.5, big: "Migliaia di persone", cues: ["miglioriamo", "migliaia"] },
      { kind: "invest", at: s10(643.0), dur: 5.0, y: 0.53, a: "Salute", b: "Benessere", big: "Performance di vita", cues: ["salute", "benessere", "performance"] },
      { kind: "ticklist", at: s10(652.1), dur: 4.9, y: 0.53, items: ["Sostenibile", "Concreto", "Risultati garantiti"], cAt: 3.8, cues: ["sostenibile", "concreto", "garantendoti"] },
    ],
    zooms: [],
    sfx: [
      { at: 1.95, word: "locomozione", file: "scatto", vol: 0.08 },
      { at: s10(11.95), word: "difficile", file: "glitch", vol: 0.06 },
      { at: s10(21.3), word: "renderanno", file: "click", vol: 0.1 },
      { at: s10(28.9), word: "addirittura", file: "brillantini", vol: 0.07 },
      { at: s10(634.75), word: "dieci", file: "rullo", vol: 0.07 },
      { at: s10(643.0), word: "salute", file: "pop", vol: 0.09 },
      { at: s10(652.1), word: "sostenibile", file: "tick", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi investire sulla tua salute?"),
  },
  didascalia: CAP(`Lo sapevi che correre, prima di essere uno sport, è una nostra forma di locomozione naturale? È un'attività fisica incredibilmente benefica e accessibile a tutti.

Iniziare a correre regolarmente può essere difficile per molte persone, soprattutto a causa dello stile di vita innaturale che oggi la maggior parte di noi ha. Ma i benefici che otterrai iniziando a correre con regolarità renderanno ogni tuo sforzo più che valido. Potrebbero addirittura cambiarti la vita.

Da più di dieci anni, con il metodo Correre Naturale, miglioriamo la vita di migliaia di persone ogni anno. Se vuoi investire sulla tua salute, sul tuo benessere e sulle tue performance di vita, siamo qui per aiutarti a raggiungere questi obiettivi in modo sostenibile e concreto.`, COACH("Vuoi investire sulla tua salute e sul tuo benessere?")),
};
void [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, CAP, COACH];

export const REELS31: ReelDef[] = [N1, N2, N3, N4, N5, N6, N7, N8, N9, N10];
