// YTCN 36 · «Le mani nella corsa» (Drive, 6:39): serie M.
// Sorgente 4K a 23,976 fps, una sola ripresa frontale in esterna (prato, edificio chiaro sullo sfondo) con un taglio a ogni frase
// (100 «inquadrature» della stessa camera), niente scritte e niente musica. Non si usano la promessa del video (0:12-0:17, 0:47-0:58),
// la promo del manuale (3:44-4:17) e il saluto di YouTube.
// words36.json = tempi allineati (cn_align.py) + testo della trascrizione corretta a mano (scripts/j_words_text.py).
// Master con scripts/cn_master_shots.py (mappa in work/ytcn36_shots.json); su OGNI master cn_sidecheck.py e cn_facecheck.py.
// STILE: `look: "pro"` con le regole del 6/12 (reel compiuti che nominano l'argomento, CTA dopo l'ultima parola sulla coda al rallentatore,
// sottotitoli sobri e staccati dalle grafiche, dietro la persona solo elementi veri). Niente musica, suoni bassi e tutti diversi.
import words36 from "./words36.json";
import type { CNReelProps } from "./types";
import { fromSrc } from "./merge";
import type { ReelDef } from "./reels51";

const SRC = "ytcn36/ytcn36_src.mp4";
const master = (id: string) => `ytcn36/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));

const base = {
  src: SRC,
  words: words36 as CNReelProps["words"],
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
const KICKER = "Le mani nella corsa";
const PAROLA = "MANI";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #tecnicadicorsa #correrebene`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA_COACH = (title: string) => ({ word: PAROLA, title });

// M1 · perché le mani contano: equilibrio, fluidità, efficienza; mani e piedi collegati (0:58-1:39)
const SEG1 = cut([58.58, 99.74]);
const s1 = (src: number) => fromSrc(src, SEG1);
const M1: ReelDef = {
  id: "M1-collegati",
  title: "Mani e piedi sono collegati",
  cover: { frame: 1155, kicker: KICKER, lines: ["Mani e piedi", "sono collegati"], accent: "collegati" },
  props: {
    ...base,
    master: master("M1-collegati"),
    segments: SEG1,
    elements: [
      // aggancio: la domanda si ribalta in avanti (ripete il parlato: sottotitoli spenti)
      { kind: "ask", at: 0, dur: 2.7, y: 0.5, hideCaps: true, small: "Ti sei mai chiesto", big: "Come tieni le mani?" },
      { kind: "pills3", at: s1(62.9), dur: 6.9, y: 0.48, items: ["Equilibrio", "Fluidità", "Efficienza"], cues: ["l'equilibrio,", "fluidità", "l'efficienza"] },
      { kind: "vise", at: s1(70.1), dur: 4.7, y: 0.49, items: ["Mani", "rigide", "Tensione"], small: "e la postura peggiora", cues: ["sono", "rigide", "creano", "tensione"] },
      { kind: "droop", at: s1(75.0), dur: 4.86, y: 0.49, a: "Rilassate", small: "meno stabilità", b: "Meno armonia", cues: ["rilassate", "stabilità", "l'armonia"] },
      { kind: "puzzle", at: s1(86.4), dur: 3.3, y: 0.5, small: "strettamente collegati", a: ["le", "Mani"], b: ["i", "Piedi"], cues: ["mani", "piedi"] },
      { kind: "link2", at: s1(89.85), dur: 5.0, y: 0.5, a: "Mani e polsi rigidi", b: "Piedi rigidi", b2: "Caviglie rigide", cues: ["mani", "piedi", "caviglie"] },
      { kind: "hilite", at: s1(95.6), dur: 3.7, y: 0.5, a: "Lavori sulle mani", b: "Agisci sui piedi", hiAt: 2.2, ltr: true },
    ],
    zooms: [{ at: s1(80.0), dur: 5.2, scale: 1.08 }],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s1(66.4), word: "l'equilibrio,", file: "pop", vol: 0.09 },
      { at: s1(72.0), word: "tensione", file: "scatto", vol: 0.08 },
      { at: s1(75.7), word: "rilassate", file: "whoosh", vol: 0.07 },
      { at: s1(87.3), word: "piedi", file: "click", vol: 0.1 },
      { at: s1(92.7), word: "piedi", file: "tick", vol: 0.09 },
      { at: s1(97.8), file: "zip", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi correre bene, dalle mani ai piedi?"),
  },
  didascalia: CAP(`Ti sei mai chiesto come tieni le mani quando corri?

Anche le mani sono importanti nella corsa: influenzano l'equilibrio, la fluidità e l'efficienza del movimento. Se sono troppo rigide creano tensione e peggiorano la postura. Se sono troppo rilassate compromettono la stabilità e l'armonia del corpo.

E c'è una cosa ancora più importante: mani e piedi sono strettamente collegati. Mani e polsi rigidi possono portare a piedi e caviglie rigidi. Per questo, lavorando sulle mani, puoi agire anche sui tuoi piedi.`, COACH("Vuoi imparare a correre bene, dalle mani ai piedi?")),
};

// M2 · il test del pugno: l'aggancio del video (0:00-0:12) + la tensione che sale dal pugno alla mascella e il test (1:44-2:22)
// v2 (secondo giro, 14/12): via la ripetizione «Stringi un pugno.» (113,14-114,58: da stacco a stacco del video di partenza); resta «Stringi un pugno in questo momento» con la sua pausa
const SEG2 = cut([0.0, 12.7], [104.11, 113.14], [114.58, 142.22]);
const s2 = (src: number) => fromSrc(src, SEG2);
const M2: ReelDef = {
  id: "M2-pugno",
  title: "Il test del pugno",
  cover: { frame: 564, kicker: KICKER, lines: ["Il test", "del pugno"], accent: "pugno" },
  props: {
    ...base,
    master: master("M2-pugno"),
    segments: SEG2,
    // v3 (15/12, parere di Ross sul pilota: «più eleganti e professionali, più rappresentazioni, parole spettacolari»): corredo elegante di
    // Elements56. Titolo a lettere · conseguenze in elenco · «TENSIONE» che scorre DIETRO la testa con il percorso che si compone sul petto ·
    // il test con la linea di energia agganciata al braccio vero di Daniele · durata che cresce · misuratori finali
    elements: [
      // v4 (15/12 sera, Ross: «titolo poco leggibile, scompare subito, serve qualcosa di identitario»): apertura «adesivo su carta» del
      // restyling di novembre (Elements57): Daniele ritagliato su carta con il muro di parole, titolo su cartoncino leggibile dal fotogramma 0,
      // la carta si sfila a 2,9 s e il cartoncino resta fino a 7,4 s (prima: 3,6 s)
      { kind: "ehook", at: 0, dur: 7.4, y: 0.515, cut: "ytcn36/cut/M2_apertura.mov", cutFrom: 0, paper: 2.9, kicker: "fai questo test", title: "Stringi il", box: "pugno.", sub: "Cosa succede al tuo corpo?", under: "corpo?", wall: ["Stringi", "il pugno"] },
      { kind: "elist", at: 8.2, dur: 4.4, y: 0.5, items: ["Ti rallenta", "Più fatica", "Infortuni"], cues: ["rallentarti", "fatica", "persino"] },
      // la parola gigante scorre dietro Daniele (scontorno) e sul petto si compone il percorso; «Mascella» entra su «fino alla» (resta 1 s)
      { kind: "eback", at: 14.5, dur: 5.73, cut: "ytcn36/cut/M2_tensione.mov", cutFrom: 14.5, cy: 0.2, scroll: true, size: 250, lines: ["Tensione", "Tensione"], lime: [0], y: 0.5, sub: ["Avambraccio", "Spalla", "Mascella"], subCur: true, subMax: 100, onAt: [0.47, 1.73, 2.63, 4.7], hardOut: true },
      { kind: "eline", at: 20.4, dur: 1.3, y: 0.5, small: "fallo con me", rule: true, lines: ["Il test"], lime: [0], max: 150, onAt: [0.1] },
      // il test: la linea di energia sale lungo il braccio VERO (punti seguiti con scripts/ai/pose.py), ogni tappa alla sua parola
      { kind: "ebody", at: 21.85, dur: 13.6, y: 0.47, pose: "M2_test", items: ["Pugno", "Avambraccio", "Spalla", "Collo"], anchors: ["mano", "avambraccio", "spalla", "collo"], cues: ["pugno", "l'avambraccio", "spalla", "collo"] },
      { kind: "elist", at: 39.2, dur: 4.65, y: 0.475, num: false, grow: true, max: 82, items: ["Un'ora", "Una maratona", "Ore e ore"], cues: ["un'ora", "maratona", "ore"] },
      { kind: "ebars", at: 43.97, dur: 5.4, y: 0.47, rows: [{ label: "Fatica", dir: "up" }, { label: "Efficienza", dir: "down" }, { label: "Rigidità", dir: "up" }, { label: "Energia", dir: "down" }], cues: ["fatica", "efficienza", "rigidità", "perdita"] },
    ],
    // stacco ravvicinato netto dentro l'inquadratura lunga del test (22 s): da «immagina di mantenere questa tensione» allo stacco successivo
    // (parte DOPO la grafica agganciata al corpo: i punti seguiti sono nelle coordinate del master non ingrandito)
    zooms: [{ at: s2(128.4), dur: s2(136.74) - s2(128.4), scale: 1.1, hard: true }],
    sfx: [
      { at: 2.9, file: "whoosh", vol: 0.07 }, // la carta che si sfila
      { at: 8.2, word: "rallentarti", file: "pop", vol: 0.08 },
      { at: 14.5, word: "tensione", file: "swish", vol: 0.07 },
      { at: 21.85, word: "pugno", file: "impatto", vol: 0.07 },
      { at: 21.85, word: "l'avambraccio", file: "blip", vol: 0.08 },
      { at: 39.2, word: "maratona", file: "tick", vol: 0.08 },
      { at: 43.97, word: "fatica", file: "zip", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Hai provato il test?", ask: { q: "Dove hai sentito tensione?", options: ["Avambraccio", "Spalla", "Collo"], invite: "Raccontacelo nei commenti", action: "comment", typed: "Io nella spalla…" } },
  },
  didascalia: CAP(`Lo sai che se stringi troppo le mani mentre corri stai sabotando la tua corsa senza neanche accorgertene?

È un errore che fanno in tanti: può rallentarti, aumentare la fatica e persino causare infortuni. Se stringi un pugno mentre corri, la tensione sale lungo l'avambraccio, lungo la spalla e può arrivare fino alla mascella.

Fai il test del pugno insieme a Daniele: stringi un pugno, adesso. Noti come si tende tutto l'avambraccio? Se continui a tenerlo stretto, dopo un po' anche la spalla si alza e senti tensione nel collo. Ora immagina di mantenere questa tensione per tutta la corsa, per un'ora o per una maratona intera: più fatica, meno efficienza, più rigidità e perdita di energia.`, "Hai provato il test? Dove hai sentito tensione: avambraccio, spalla o collo? Raccontacelo nei commenti."),
};

// M3 · le mani di Kipchoge (2:22-2:55)
const SEG3 = cut([142.2, 175.86]);
const s3 = (src: number) => fromSrc(src, SEG3);
const M3: ReelDef = {
  id: "M3-kipchoge",
  title: "Guarda le mani di Kipchoge",
  cover: { frame: 902, kicker: KICKER, lines: ["Guarda le mani", "di Kipchoge"], accent: "Kipchoge" },
  props: {
    ...base,
    master: master("M3-kipchoge"),
    segments: SEG3,
    elements: [
      // aggancio: la corona cade sulla scritta
      { kind: "crownq", at: 0, dur: 2.75, y: 0.5, small: "hai mai osservato", big: "I più forti al mondo", cues: ["hai", "osservato", "corridori"] },
      { kind: "seal", at: s3(145.4), dur: 2.65, y: 0.5, a: "Eliud Kipchoge", b: "Guarda le sue mani", cues: ["eliud", "guarda"] },
      // 4,6-17,0 s: nel sorgente il video è SFOCATO (su YouTube lì sopra c'erano le immagini di Kipchoge, che non abbiamo). Lo sfondo sfocato
      // resta sfondo (ripulito dalla riga centrale: vedi REGOLE 14/12) e davanti va un primo piano VERO delle mani di Daniele, dal 4K (5:35)
      { kind: "capped", at: s3(148.2), dur: 4.5, y: 0.5, big: "Velocità irraggiungibili", small: "per quasi tutti noi", cues: ["velocità", "irraggiungibili", "maggior"] },
      { kind: "stripclip", at: s3(152.85), dur: 4.4, y: 0.33, h: 480, clip: "ytcn36/cut/M3_mani.mp4", small: "le mani: così", items: ["Né chiuse", "Né aperte"], cues: ["completamente", "neanche"] },
      { kind: "taiji", at: s3(157.4), dur: 3.0, y: 0.5, big: "Mani", a: "Rilassate", b: "Attive", cues: ["sono", "rilassate", "ma", "tempo"] },
      { kind: "loop2", at: s3(161.1), dur: 5.3, y: 0.5, small: "connessione diretta", a: "Mani", b: "Armonia del corpo", cues: ["mani", "l'armonia"] },
      { kind: "burst", at: s3(169.2), dur: 3.75, y: 0.5, small: "una maratona", big: "Sotto i 3 min/km", tail: "qualcosa di pazzesco", cues: ["maratona", "sotto", "pazzesco"] },
      { kind: "soft2", at: s3(173.4), dur: 2.45, y: 0.5, lines: ["mani", "rilassate"], lime: "rilassate", cues: ["farlo", "tenendo"] },
    ],
    sfx: [
      { at: 0, word: "corridori", file: "brillantini", vol: 0.07 },
      { at: s3(145.4), word: "eliud", file: "pop", vol: 0.09 },
      { at: s3(148.2), word: "velocità", file: "whoosh-veloce", vol: 0.07 },
      { at: s3(152.85), file: "scatto", vol: 0.08 },
      { at: s3(161.1), word: "mani", file: "click", vol: 0.1 },
      { at: s3(169.2), word: "sotto", file: "impatto", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi correre rilassato anche quando spingi?"),
  },
  didascalia: CAP(`Hai mai osservato le mani dei corridori più forti al mondo?

Pensa a Eliud Kipchoge. Anche quando corre a velocità irraggiungibili per la maggior parte degli esseri umani, le sue mani non sono completamente chiuse e nemmeno completamente aperte: sono rilassate e, allo stesso tempo, attive. C'è una connessione diretta tra il modo in cui muove le mani e l'armonia del suo corpo.

Il punto è questo: i più forti corrono una maratona sotto i 3 minuti al chilometro e ci riescono tenendo le mani rilassate.`, COACH("Vuoi imparare a correre rilassato, anche quando spingi?")),
};

// M4 · i due errori e la soluzione (2:56-3:44 senza la frase sui principianti ripetuta, poi 4:17-4:44; in mezzo c'è la promo del manuale)
const SEG4 = cut([176.56, 211.0], [214.35, 224.63], [257.26, 284.86]);
const s4 = (src: number) => fromSrc(src, SEG4);
const M4: ReelDef = {
  id: "M4-errori",
  title: "Mani: i due errori che vedo spesso",
  cover: { frame: 284, kicker: KICKER, lines: ["I due errori", "che vedo spesso"], accent: "due errori" },
  props: {
    ...base,
    master: master("M4-errori"),
    segments: SEG4,
    elements: [
      // aggancio che nomina l'argomento: «2 errori con le mani»
      { kind: "hook5", at: 0, dur: 3.9, y: 0.5, num: 2, big: "Errori con le mani", cues: ["due"] },
      { kind: "stepn", at: s4(180.85), dur: 3.3, y: 0.5, n: 1, of: 2, lines: ["Troppo rigide"], cues: ["mani"] },
      { kind: "bump3", at: s4(187.5), dur: 3.48, y: 0.5, items: ["Spalle alte", "Braccia bloccate", "Energia sprecata"], hardOut: true, cues: ["spalle", "braccia", "ed"] },
      { kind: "glitch", at: s4(193.95), dur: 2.3, y: 0.5, small: "deriva dal mito del", big: "Correre forte", cues: ["mito", "correre"] },
      { kind: "lowbars", at: s4(207.98), dur: 2.98, y: 0.52, big: "Consumi energia", cues: ["consumi"] },
      { kind: "uparrow", at: s4(221.2), dur: 3.4, y: 0.5, small: "correggi le mani", big: "Più efficienza", cues: ["migliorare"] },
      { kind: "stepn", at: s4(257.32), dur: 5.1, y: 0.5, n: 2, of: 2, lines: ["Troppo rilassate"], cues: ["mani"] },
      { kind: "minus2", at: s4(264.4), dur: 3.75, y: 0.52, items: ["Equilibrio del corpo", "Stabilità del busto"], cues: ["l'equilibrio", "destabilizza"] },
      { kind: "seesaw", at: s4(269.5), dur: 6.2, y: 0.52, a: "Rigide", b: "Molli", big: "La soluzione?", small: "il giusto equilibrio", cues: ["rigide", "molli", "soluzione", "trovare"] },
      { kind: "steady", at: s4(276.05), dur: 2.7, y: 0.5, a: "Rilassate", b: "ma attive", cues: ["rilassate", "attive"] },
      { kind: "relief", at: s4(278.86), dur: 4.85, y: 0.5, big: "Qualcosa di delicato", small: "senza stringere troppo", cues: ["qualcosa", "delicato", "stringere"] },
    ],
    zooms: [{ at: s4(196.4), dur: 5.05, scale: 1.07 }, { at: s4(215.3), dur: 5.6, scale: 1.07 }],
    sfx: [
      { at: 0, word: "due", file: "pop", vol: 0.09 },
      { at: s4(180.85), word: "primo", file: "tick", vol: 0.09 },
      { at: s4(187.5), word: "spalle", file: "impatto", vol: 0.07 },
      { at: s4(193.95), word: "correre", file: "glitch", vol: 0.07 },
      { at: s4(257.32), word: "secondo", file: "click", vol: 0.1 },
      { at: s4(269.5), word: "soluzione", file: "swish", vol: 0.08 },
      { at: s4(276.05), word: "attive", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi correggere i tuoi errori di corsa?"),
  },
  didascalia: CAP(`Ci sono due errori con le mani che Daniele vede spesso nei runner di qualsiasi livello.

Il primo: mani troppo rigide. Una mano rigida crea tensione in tutto il corpo: spalle alte, braccia bloccate ed energia sprecata. È un errore molto comune tra i principianti e nasce dal mito del correre forte: si pensa che per andare forte serva essere più contratti e potenti. In realtà più ti contrai, più consumi energia inutilmente. Il consiglio pratico: osservati durante la corsa.

Il secondo: mani troppo rilassate, che oscillano senza controllo. Rompono l'equilibrio del corpo e destabilizzano il busto.

La soluzione sta nel giusto equilibrio: mani rilassate ma attive, come se sostenessero qualcosa di delicato, senza stringere troppo e senza lasciarlo cadere.`, COACH("Vuoi correggere gli errori che ti fanno sprecare energia?")),
};

// M5 · il dettaglio che non hai mai considerato (0:17-0:47, da «parliamo di un dettaglio») + la corsa come un'orchestra (4:44-4:55)
const SEG5 = cut([17.69, 47.1], [284.87, 295.25]);
const s5 = (src: number) => fromSrc(src, SEG5);
const M5: ReelDef = {
  id: "M5-dettaglio",
  title: "Il dettaglio che non hai mai considerato",
  cover: { frame: 834, kicker: KICKER, lines: ["Il dettaglio che", "non consideri"], accent: "dettaglio" },
  props: {
    ...base,
    master: master("M5-dettaglio"),
    segments: SEG5,
    elements: [
      // aggancio: la nota del telefono si scrive da sola
      { kind: "notecard", at: 0.05, dur: 5.0, y: 0.5, a: "Nella tua corsa c'è", b: "un dettaglio mai considerato", hi: "mai considerato", cues: ["parliamo", "dettaglio", "considerato"] },
      { kind: "kin3", at: s5(23.9), dur: 5.9, y: 0.5, small: "una differenza enorme", items: ["Tecnica", "Efficienza", "Piacere"], cues: ["tecnica", "efficienza", "piacere"] },
      { kind: "sparkle", at: s5(29.9), dur: 2.7, y: 0.5, small: "il dettaglio?", big: "Le mani", cues: ["le", "mani"] },
      { kind: "regrid", at: s5(38.15), dur: 3.1, y: 0.5, big: "Tutto è connesso", cues: ["ogni", "corri"] },
      { kind: "rewrite", at: s5(41.4), dur: 5.6, y: 0.5, small: "le mani", a: ["Mani rigide", "Corpo rigido"], b: ["Mani molli", "Meno efficienza"], cues: ["mani", "resto", "sono", "rilassate"] },
      { kind: "beatline", at: s5(284.92), dur: 3.5, y: 0.5, small: "la corsa è", big: "Un'orchestra", tail: "In movimento", cues: ["un'orchestra", "movimento"] },
      { kind: "sustain", at: s5(288.57), dur: 6.5, y: 0.5, a: "Tutto in armonia", b: "Le mani: essenziali", cues: ["corpo", "mani"] },
    ],
    zooms: [{ at: s5(32.7), dur: 4.4, scale: 1.08 }],
    sfx: [
      { at: 0.1, file: "tastiera", vol: 0.07 },
      { at: s5(23.9), word: "tecnica", file: "pop", vol: 0.09 },
      { at: s5(29.9), word: "mani", file: "brillantini", vol: 0.07 },
      { at: s5(38.15), word: "connesso", file: "tick", vol: 0.09 },
      { at: s5(41.4), word: "sono", file: "swish", vol: 0.08 },
      { at: s5(284.92), word: "un'orchestra", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi curare ogni dettaglio della tua corsa?"),
  },
  didascalia: CAP(`C'è un dettaglio che probabilmente non hai mai considerato nella tua corsa, ma che può fare una differenza enorme nella tua tecnica, nella tua efficienza e persino nel piacere che provi mentre corri: le mani.

Sì, hai capito bene: il modo in cui tieni le mani può influenzare tutto il tuo corpo. Ogni movimento che fai mentre corri è connesso. Se le mani sono rigide, il resto del corpo si irrigidisce. Se sono troppo rilassate, perdi efficienza.

Pensa alla corsa come a un'orchestra in movimento: ogni parte del corpo deve essere in armonia, e le mani giocano un ruolo essenziale per mantenere questa sinfonia.`, COACH("Vuoi curare ogni dettaglio della tua tecnica di corsa?")),
};

// M6 · tre esercizi: l'uovo, le farfalle, la foglia, fino a «scrivimi nei commenti quale ti ha aiutato di più» (4:55-6:20).
// Parte da «vediamo» (via «E ora»: un reel non comincia a metà discorso, regola del 6/12)
// v2 (15/12, brief del secondo giro): via l'introduzione (il titolo d'apertura la sostituisce: si parte dal primo esercizio), via «Voglio
// condividere con te anche un terzo esercizio» (lo dice il capitolo 03), «Hai capito il concetto», «E ora, ora tocca a te» e la ripetizione
// «nelle tue prossime corse». Tagli da stacco a stacco, tranne l'ultimo (dentro l'inquadratura: coperto da uno stacco ravvicinato)
const SEG6 = cut([302.72, 349.05], [351.94, 358.64], [359.66, 370.70], [371.92, 376.12], [377.72, 380.80]);
const s6 = (src: number) => fromSrc(src, SEG6);
const M6: ReelDef = {
  id: "M6-esercizi",
  title: "Tre esercizi per le mani",
  cover: { frame: 2108, kicker: KICKER, lines: ["Tre esercizi", "per le mani"], accent: "Tre esercizi" },
  props: {
    ...base,
    master: master("M6-esercizi"),
    segments: SEG6,
    // v2 (secondo giro, 15/12) · «quaderno degli esercizi»: apertura su carta a quadretti con il 3 gigante e i tre disegni dietro Daniele,
    // un capitolo su cartoncino per esercizio (numero, nome, disegno a matita, riga a mano → linguetta + una nota alla volta) e il riepilogo dei tre.
    // Prova della reference di Ross del 15/12 (il bicchiere che non si riempie mai): un uovo VERO in 3D sta in bilico sul bordo dei cartoncini
    // dal primo fotogramma, più volte sta per cadere e non cade mai; si ferma dritto su «giusto equilibrio».
    elements: [
      { kind: "ehook", at: 0, dur: 6.5, y: 0.5104, cut: "ytcn36/cut/M6_apertura.mov", cutFrom: 0, paper: 2.6, grid: true, num: "3", stickers: ["egg", "butterfly", "leaf"], wall: [], kicker: "quando corri", title: "3 esercizi", box: "semplici", max: 88, sub: "per rilassare le mani", under: "mani" },
      { kind: "eprop", at: 0, dur: 16.55, y: 0.4177, x: 880, h: 170, hops: [6.22], ok: 14.15, keys: [
        [0, -12], [0.5, 14], [1.0, -12], [1.5, 22], [2.0, -16], [2.45, 28], [2.95, -18], [3.75, 40], [4.3, 43], [4.95, -22], [5.4, 15], [5.85, -11], [6.25, 7], [6.8, -9],
        [7.3, 9], [7.8, -7], [8.3, 6], [8.72, -5], [8.8, 7], [8.88, -7], [8.96, 7], [9.04, -6], [9.12, 5], [9.2, -4], [9.32, 3], [9.8, -9], [10.3, 10], [10.8, -13],
        [11.75, 41], [12.45, 44], [13.1, -16], [13.5, 9], [13.9, -4], [14.25, 2], [14.6, 0], [16.55, 0]] },
      { kind: "echap", at: 6.6, dur: 9.95, y: 0.5104, rot: -0.6, right: true, n: "01", name: "L'uovo", hand: "non romperlo", big: 1.7, onAt: [2.15, 2.2, 3.4, 4.7, 7.15, 8.5],
        notes: [{ t: "Troppo stretto: si rompe" }, { t: "Troppo molle: lo perdi" }, { t: "Giusto equilibrio", r: "controllo + rilassamento" }] },
      { kind: "echap", at: 24.8, dur: 21.4, y: 0.47, n: "02", name: "La farfalla", icon: "butterfly", hand: "non schiacciarla", big: 1.7, onAt: [3.3, 3.3, 7.65, 10.3, 11.6, 11.6, 14.1, 15.4, 17.45, 19.7],
        notes: [{ t: "Gioca con l'immaginazione" }, { t: "Chiudi quanto basta", r: "non vola via", fx: "flap" }, { t: "Senza schiacciarla", fx: "ok" }, { t: "Sensibilità", r: "leggerezza", fx: "flap" }, { t: "Più delicatezza", r: "più fluidità" }] },
      { kind: "echap", at: 46.4, dur: 17.55, y: 0.47, n: "03", name: "La foglia", icon: "leaf", hand: "non romperla", big: 1.7, onAt: [3.3, 4.2, 4.67, 6.0, 8.4, 8.4, 14.1, 14.1],
        notes: [{ t: "Troppo stretta: si rompe", fx: "crack" }, { t: "Troppo libera: vola via", fx: "fly" }, { t: "Raccogli una foglia vera", fx: "ok" }, { t: "Più consapevolezza" }] },
      { kind: "etrio", at: 64.1, dur: 7.3, y: 0.47, items: [{ icon: "egg", name: "Uovo" }, { icon: "butterfly", name: "Farfalla" }, { icon: "leaf", name: "Foglia" }], hand: "quale ti ha aiutato di più?", onAt: [0.22, 1.95, 2.4, 5.6] },
    ],
    // la battuta della frittata si stringe (stacco netto), e lo stacco a 68,27 dentro la stessa frase diventa un cambio di campo
    zooms: [{ at: 16.67, dur: 6.2, scale: 1.1, hard: true }, { at: 68.27, dur: 3.76, scale: 1.08, hard: true }],
    sfx: [
      { at: 2.6, file: "whoosh", vol: 0.07 }, // la carta che si sfila
      { at: 6.6, file: "pop", vol: 0.08 },
      { at: 13.9, word: "giusto", file: "ding", vol: 0.06 },
      { at: 24.8, word: "le", file: "swish", vol: 0.07 },
      { at: 46.4, word: "La", file: "zip", vol: 0.07 },
      { at: 50.6, word: "romperà.", file: "scatto", vol: 0.07 },
      { at: 64.32, word: "uno", file: "blip", vol: 0.08 },
    ],
    cta: { word: "NEI COMMENTI", title: "Quale proverai alla prossima corsa?", ask: { options: ["Uovo", "Farfalla", "Foglia"], invite: "Scrivilo nei commenti", action: "comment", typed: "La foglia" } },
  },
  didascalia: CAP(`Tre esercizi pratici per allenare la giusta posizione e il corretto utilizzo delle mani nella corsa.

1. L'uovo. Immagina di tenere un uovo in ogni mano: se stringi troppo accumuli tensione e rischi di romperlo, se lo tieni troppo molle rischi di perderlo. Ti aiuta a trovare il giusto equilibrio tra controllo e rilassamento.

2. Le farfalle. Immagina di avere una farfalla in ogni mano: chiudi la mano quel tanto che basta per non farla volare via, senza schiacciarla. Allena la sensibilità e la leggerezza delle mani: più delicatezza significa più fluidità nella tua corsa.

3. La foglia. Immagina di tenere una foglia secca in ogni mano: stringila troppo e si romperà, lasciala troppo libera e volerà via. Per un feedback immediato raccogli una foglia vera durante la prossima corsa e prova a tenerla in mano.`, "Quale proverai alla prossima corsa: uovo, farfalla o foglia? Scrivilo nei commenti."),
};
void [s1, s2, s3, s4, s5, s6, CAP, COACH];

export const REELS36: ReelDef[] = [M1, M2, M3, M4, M5, M6];
