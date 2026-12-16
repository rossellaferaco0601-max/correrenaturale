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
// v2 (secondo giro): resta solo la prima domanda («come tieni le mani quando corri?»), via «Ci hai mai fatto caso?» (stacco sul cambio di inquadratura a 62,81)
const SEG1 = cut([58.58, 61.2], [62.81, 99.74]);
const s1 = (src: number) => fromSrc(src, SEG1);
const M1: ReelDef = {
  id: "M1-collegati",
  title: "Mani e piedi sono collegati",
  cover: { frame: 1112, kicker: KICKER, lines: ["Mani e piedi", "sono collegati"], accent: "collegati" },
  props: {
    ...base,
    master: master("M1-collegati"),
    segments: SEG1,
    // v2 (secondo giro, 15/12) · «il collegamento»: apertura su carta VERDE con il muro «mani / piedi», poi cartellini di carta e frecce a mano
    // (`etags`): tre parole in fila, RIGIDITÀ, e al centro del reel MANI → PIEDI con l'inquadratura stretta e i sottotitoli spenti
    elements: [
      { kind: "ehook", at: 0, dur: 6.1, y: 0.458, tone: "green", cut: "ytcn36/cut/M1_apertura.mov", cutFrom: 0, paper: 2.6, wall: ["Mani", "Piedi"], kicker: "facci caso", title: "Le tue", box: "mani", max: 108, sub: "possono influenzare", sub2: "anche i piedi?", under: "piedi?" },
      { kind: "etags", at: 6.2, dur: 3.45, y: 0.48, rows: [{ a: "Equilibrio" }, { a: "Fluidità" }, { a: "Efficienza" }], stagger: 44, max: 92, onAt: [0.05, 0, 1.1, 0, 2.0, 0] },
      { kind: "etags", at: 10.7, dur: 3.85, y: 0.48, rows: [{ b: "Rigidità" }], max: 150, hand: "crea tensione", onAt: [0, 0.08, 1.12] },
      { kind: "etags", at: 15.4, dur: 4.32, y: 0.48, rows: [{ a: "Troppo rilassate" }, { b: "Meno stabilità", arrow: true }, { b: "Meno armonia", arrow: true }], max: 84, onAt: [0.08, 0, 0, 2.4, 0, 3.25] },
      { kind: "etags", at: 26.35, dur: 3.1, y: 0.52, hideCaps: true, center: true, rows: [{ a: "Mani", b: "Piedi", arrow: true }], max: 150, hand: "strettamente collegati", onAt: [0.1, 0.72, 1.5] },
      { kind: "etags", at: 29.65, dur: 4.95, y: 0.48, rows: [{ a: "Mani e polsi rigidi" }, { b: "Piedi e caviglie rigidi", arrow: true }], max: 84, onAt: [0.2, 0, 0, 2.85] },
      { kind: "etags", at: 35.3, dur: 4.12, y: 0.48, rows: [{ a: "Lavori sulle mani" }, { b: "Agisci sui piedi", arrow: true }], max: 92, onAt: [0.2, 0, 0, 2.2] },
    ],
    // inquadratura normale / stretta (brief): spinta lenta su «c'è una cosa ancora più importante», stacco ravvicinato su «mani e piedi sono collegati»
    zooms: [{ at: 19.8, dur: 5.3, scale: 1.07 }, { at: 25.13, dur: 4.44, scale: 1.14, hard: true }],
    sfx: [
      { at: 2.6, file: "whoosh", vol: 0.07 }, // la carta che si sfila
      { at: 6.25, word: "l'equilibrio,", file: "pop", vol: 0.08 },
      { at: 10.78, word: "rigide", file: "scatto", vol: 0.07 },
      { at: 15.48, word: "rilassate", file: "swish", vol: 0.07 },
      { at: 27.08, word: "piedi", file: "click", vol: 0.09 },
      { at: 32.5, word: "piedi", file: "tick", vol: 0.08 },
      { at: 37.5, word: "agire", file: "zip", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Quando corri, le tue mani sono rilassate o tendi a stringerle?", ask: { options: ["Rilassate", "Le stringo"], invite: "Scrivilo nei commenti", action: "comment", typed: "Le stringo…" } },
  },
  didascalia: CAP(`Ti sei mai chiesto come tieni le mani quando corri?

Anche le mani sono importanti nella corsa: influenzano l'equilibrio, la fluidità e l'efficienza del movimento. Se sono troppo rigide creano tensione e peggiorano la postura. Se sono troppo rilassate compromettono la stabilità e l'armonia del corpo.

E c'è una cosa ancora più importante: mani e piedi sono strettamente collegati. Mani e polsi rigidi possono portare a piedi e caviglie rigidi. Per questo, lavorando sulle mani, puoi agire anche sui tuoi piedi.`, "Quando corri, le tue mani sono rilassate o tendi a stringerle? Scrivilo nei commenti."),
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

// M3 · le mani di Kipchoge (2:25-2:55) · v2 del secondo giro: via l'avvio generico «Hai mai osservato i corridori più forti al mondo?»
const SEG3 = cut([144.9, 175.86]);
const M3: ReelDef = {
  id: "M3-kipchoge",
  title: "Guarda le mani di Kipchoge",
  cover: { frame: 821, kicker: KICKER, lines: ["Guarda le mani", "di Kipchoge"], accent: "Kipchoge" },
  props: {
    ...base,
    master: master("M3-kipchoge"),
    segments: SEG3,
    elements: [
      // «scheda sportiva» a tutto schermo (Elements59): da 1,9 a 15,55 s nel sorgente il video è SFOCATO (su YouTube lì sopra c'erano le immagini
      // di Kipchoge, che non abbiamo e che non si possono usare). Daniele è un adesivo finché è nitido, poi la scheda resta: nome dell'atleta in
      // composizione tipografica, primo piano VERO delle mani di Daniele (dal 4K, 5:35) con i due cartellini, e la schermata più importante
      // RILASSATE, MA ATTIVE. La scheda sparisce di colpo esattamente sullo stacco in cui Daniele torna nitido (stacco netto: nessun bordo passa davanti al volto)
      { kind: "eboard", at: 0, dur: 15.54, y: 0.53, cut: "ytcn36/cut/M3_apertura.mov", cutFrom: 0, stickerOut: 1.9, reveal: 15.53, hard: true, wall: ["Eliud", "Kipchoge"], card: 7.9,
        kicker: "quando corri", title: "Come tieni", box: "le mani?", max: 108, sub: "Guarda Kipchoge.", under: "Kipchoge.",
        name: { at: 2.0, to: 8.0, small: "Eliud", big: "Kipchoge", notes: [{ at: 2.05, t: "guarda le sue mani", hand: true }, { at: 4.44, t: "Velocità irraggiungibili" }] },
        clip: { at: 8.0, to: 12.45, src: "ytcn36/cut/M3_mani.mp4", hand: "così", tags: [{ at: 9.3, t: "Non chiuse" }, { at: 10.8, t: "Non completamente aperte", green: true }] },
        big: { at: 12.5, to: 15.54, a: "Rilassate,", b: "ma attive", bAt: 13.56 } },
      // Daniele torna nitido: ritaglio ravvicinato e la «connessione diretta» a cartellini
      { kind: "etags", at: 16.0, dur: 5.5, y: 0.5, max: 92, rows: [{ a: "Connessione diretta" }, { a: "Mani", b: "Armonia", arrow: true }], onAt: [0.25, 0.25, 3.05, 4.12] },
      { kind: "etags", at: 24.5, dur: 3.4, y: 0.5, max: 96, rows: [{ a: "Maratona" }, { b: "Sotto i 3 min/km", arrow: true }], hand: "qualcosa di pazzesco", onAt: [0.1, 0.1, 0.5, 0.5, 2.0] },
      { kind: "etags", at: 29.2, dur: 1.72, y: 0.5, max: 120, rows: [{ b: "Mani rilassate" }], onAt: [0, 0.05] },
    ],
    zooms: [{ at: 15.53, dur: 6.04, scale: 1.12, hard: true }],
    sfx: [
      { at: 1.9, file: "whoosh-veloce", vol: 0.06 }, // l'adesivo esce, resta la scheda
      { at: 9.3, file: "scatto", vol: 0.08 },
      { at: 12.6, file: "impatto", vol: 0.07 }, // RILASSATE,
      { at: 19.05, file: "click", vol: 0.1 },
      { at: 25.0, file: "tick", vol: 0.08 },
    ],
    cta: { word: "SALVA", title: "Quando corri, osserva le tue mani: sono rilassate ma attive?", ask: { invite: "Salva il Reel e controllale alla prossima corsa", action: "save" } },
  },
  didascalia: CAP(`Come tieni le mani quando corri? Guarda Eliud Kipchoge.

Anche quando corre a velocità irraggiungibili per la maggior parte degli esseri umani, le sue mani non sono completamente chiuse e nemmeno completamente aperte: sono rilassate e, allo stesso tempo, attive. C'è una connessione diretta tra il modo in cui muove le mani e l'armonia del suo corpo.

Il punto è questo: i più forti corrono una maratona sotto i 3 minuti al chilometro e ci riescono tenendo le mani rilassate.`, "Quando corri, osserva le tue mani: sono rilassate ma attive? Salva il Reel e controllale alla prossima corsa."),
};

// M4 · i due errori e la soluzione · v2 del secondo giro (accorciato): 2:56-3:11 primo errore, UN solo passaggio sul mito del correre forte
// (3:16-3:21 + «più ti contrai, più consumi energia inutilmente»), poi 4:17-4:44 secondo errore e soluzione. Via il consiglio «osservati» e la promo
const SEG4 = cut([176.56, 190.98], [196.28, 201.49], [208.0, 211.0], [257.26, 284.86]);
const M4: ReelDef = {
  id: "M4-errori",
  title: "Mani: i due errori che vedo spesso",
  cover: { frame: 284, kicker: KICKER, lines: ["I due errori", "che vedo spesso"], accent: "due errori" },
  props: {
    ...base,
    master: master("M4-errori"),
    segments: SEG4,
    elements: [
      // apertura «a confronto»: metà scura RIGIDE (1) e metà di carta MOLLI (2), Daniele adesivo in mezzo
      { kind: "ehook", at: 0, dur: 6.6, y: 0.5, cut: "ytcn36/cut/M4_apertura.mov", cutFrom: 0, paper: 2.6, wall: ["Rigide", "Molli"], split: ["Rigide", "Molli"], kicker: "li vedo spesso", title: "Due", box: "errori", max: 120, sub: "che rovinano la tua gestione", sub2: "delle mani quando corri", under: "mani" },
      // ERRORE 1: stacco ravvicinato e cartellino stretto in morsa
      { kind: "emood", at: 6.7, dur: 4.25, y: 0.5, mood: "rigid", tab: "Errore 1", title: "Mani troppo rigide", hand: "tensione in tutto il corpo", onAt: [0, 0.12, 0, 2.54] },
      { kind: "etags", at: 11.1, dur: 3.3, y: 0.48, max: 80, rows: [{ a: "Spalle alte" }, { a: "Braccia bloccate" }, { b: "Energia sprecata" }], onAt: [0.08, 0.08, 1.1, 1.1, 2.25, 2.25] },
      { kind: "emood", at: 14.5, dur: 5.05, y: 0.5, mood: "rigid", tab: "Il mito", title: "Correre forte", eq: "= contratti e potenti", onAt: [0.1, 2.14, 3.5] },
      { kind: "etags", at: 19.7, dur: 2.8, y: 0.5, max: 92, rows: [{ a: "Più ti contrai" }, { b: "Più energia consumi", arrow: true }], onAt: [0.1, 0.1, 0.83, 0.83] },
      // ERRORE 2: inquadratura larga e cartellino appeso a una puntina, che oscilla senza controllo
      { kind: "emood", at: 22.75, dur: 5.2, y: 0.5, mood: "loose", tab: "Errore 2", title: "Mani troppo rilassate", onAt: [0.04, 1.78] },
      { kind: "emood", at: 28.2, dur: 5.25, y: 0.48, mood: "loose", title: "Troppo molli", eq: "= meno controllo", max: 104, onAt: [0, 0.1, 1.73] },
      { kind: "etags", at: 34.9, dur: 2.2, y: 0.5, max: 92, rows: [{ a: "Né rigide", b: "Né molli" }], onAt: [0.19, 1.15] },
      // LA SOLUZIONE: Daniele adesivo su carta verde per le due inquadrature di «il giusto equilibrio… rilassate ma attive»
      { kind: "esolve", at: 38.2667, dur: 5.2333, y: 0.49, cuts: [{ src: "ytcn36/cut/M4_sol1.mov", from: 38.2667, dur: 2.8333 }, { src: "ytcn36/cut/M4_sol2.mov", from: 41.1, dur: 2.4 }], wall: ["Equilibrio"], small: "la soluzione", title: "Il giusto equilibrio", a: "Rilassate", b: "ma attive", onAt: [1.3, 3.98, 4.1] },
      { kind: "etags", at: 43.65, dur: 6.55, y: 0.5, max: 92, rows: [{ a: "Rilassate", b: "ma attive" }], hand: "come qualcosa di delicato", onAt: [0.05, 0.15, 1.2] },
    ],
    zooms: [{ at: 6.7, dur: 7.72, scale: 1.12, hard: true }],
    sfx: [
      { at: 2.6, file: "whoosh", vol: 0.07 }, // la carta che si sfila
      { at: 6.85, file: "scatto", vol: 0.08 }, // la morsa
      { at: 11.18, file: "tick", vol: 0.08 },
      { at: 20.53, file: "zip", vol: 0.07 },
      { at: 24.53, file: "swish", vol: 0.07 }, // il cartellino che penzola
      { at: 39.6, file: "ding", vol: 0.07 }, // in bolla
    ],
    cta: { word: "NEI COMMENTI", title: "Quale errore riconosci più spesso in te?", ask: { options: ["1 · Mani troppo rigide", "2 · Mani troppo molli"], invite: "Scrivi 1 o 2 nei commenti", action: "comment", typed: "2" } },
  },
  didascalia: CAP(`Ci sono due errori con le mani che Daniele vede spesso nei runner di qualsiasi livello.

Il primo: mani troppo rigide. Una mano rigida crea tensione in tutto il corpo: spalle alte, braccia bloccate ed energia sprecata. Molti runner amatoriali pensano che per correre forte si debba essere più contratti e potenti: in realtà più ti contrai, più consumi energia inutilmente.

Il secondo: mani troppo rilassate, che oscillano senza controllo. Rompono l'equilibrio del corpo e destabilizzano il busto.

La soluzione sta nel giusto equilibrio: mani rilassate ma attive, come se sostenessero qualcosa di delicato, senza stringere troppo e senza lasciarlo cadere.`, "Quale errore riconosci più spesso in te: mani troppo rigide o troppo molli? Scrivi 1 o 2 nei commenti."),
};

// M5 · il dettaglio · v2 del secondo giro (taglio aggressivo): si parte da «le mani» (0:30), via la lunga introduzione e «Ti sembra strano?»;
// restano «il modo in cui tieni le mani può influenzare tutto il tuo corpo», «ogni movimento… è connesso», rigide/rilassate e l'orchestra (4:45-4:55)
const SEG5 = cut([29.86, 37.12], [38.0, 47.1], [284.87, 295.25]);
const M5: ReelDef = {
  id: "M5-dettaglio",
  title: "Il dettaglio che non hai mai considerato",
  cover: { frame: 442, kicker: KICKER, lines: ["Il dettaglio che", "non consideri"], accent: "dettaglio" },
  props: {
    ...base,
    master: master("M5-dettaglio"),
    segments: SEG5,
    elements: [
      // «la pagina»: apertura a pagina di rivista, il video vero in una finestra e sotto il titolo; a 6,3 s la finestra si allarga a tutto schermo
      { kind: "epage", at: 0, dur: 6.85, y: 0.468, open: 6.3, kicker: "Il dettaglio", title: "che potresti stare", box: "trascurando", sub: "quando corri" },
      { kind: "eline", at: 7.4, dur: 3.05, y: 0.5, small: "mentre corri", lines: ["Ogni movimento", "è connesso"], lime: [1], max: 120, onAt: [0.4, 1.9] },
      // due etichette contrapposte ai lati di un filetto
      { kind: "espread", at: 10.65, dur: 5.6, y: 0.5, a: ["Troppa", "tensione"], as: "mani rigide", b: ["Poco", "controllo"], bs: "troppo rilassate", onAt: [0.55, 3.9] },
      // l'orchestra: la parola scorre DIETRO Daniele (scontorno dell'inquadratura 16,36-19,40)
      { kind: "eback", at: 16.46, dur: 2.84, cut: "ytcn36/cut/M5_orchestra.mov", cutFrom: 16.46, cy: 0.2, scroll: true, size: 250, lines: ["Orchestra", "Orchestra"], lime: [0], y: 0.5, sub: ["in movimento"], subMax: 100, onAt: [0.1, 1.9] },
      { kind: "eharmony", at: 19.55, dur: 7.0, y: 0.485, small: "ogni parte del corpo", small2: "le mani: un ruolo essenziale", word: "Armonia", onAt: [0.1, 2.15, 3.14] },
    ],
    sfx: [
      { at: 6.3, file: "swish", vol: 0.06 }, // la pagina si apre
      { at: 9.3, file: "tick", vol: 0.07 },
      { at: 11.2, file: "click", vol: 0.08 },
      { at: 16.56, file: "whoosh", vol: 0.06 },
      { at: 21.7, file: "brillantini", vol: 0.06 }, // le aste entrano in sincronia
    ],
    cta: { word: "CONDIVIDI", title: "Avevi mai pensato che le mani potessero influenzare il modo in cui corri?", ask: { invite: "Condividilo con un runner che cura ogni dettaglio della tecnica", action: "share" } },
  },
  didascalia: CAP(`C'è un dettaglio che potresti stare trascurando quando corri: le mani.

Sì, hai capito bene: il modo in cui tieni le mani può influenzare tutto il tuo corpo. Ogni movimento che fai mentre corri è connesso. Se le mani sono rigide, il resto del corpo si irrigidisce. Se sono troppo rilassate, perdi efficienza.

Pensa alla corsa come a un'orchestra in movimento: ogni parte del corpo deve essere in armonia, e le mani giocano un ruolo essenziale per mantenere questa sinfonia.`, "Avevi mai pensato che le mani potessero influenzare il modo in cui corri? Condividilo con un runner che cura ogni dettaglio della tecnica."),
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
void [s1, s2, s6, CAP, COACH];

export const REELS36: ReelDef[] = [M1, M2, M3, M4, M5, M6];
