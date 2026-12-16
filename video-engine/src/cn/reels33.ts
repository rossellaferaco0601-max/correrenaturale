// YTCN 33 · «Come la corsa cambia il tuo cervello» (Drive, 5:50): serie P.
// Sorgente Full HD a 23,976 fps, stesso giardino della serie N, Daniele con la maglia nera a maniche bianche;
// tre angolazioni e un taglio a ogni frase (120 inquadrature), niente scritte e niente musica.
// Non si usano: la promessa del video (0:12-0:52), le frasi di passaggio («E poi ci sono…», «E poi c'è l'umore»,
// «E poi abbiamo…», «E in ultimo»), la promo della sfida (3:22-3:54, sfocata), «Ok, ora sai…» (3:54-4:05) e il saluto di YouTube.
// words33.json = tempi allineati (cn_align.py) + testo della trascrizione corretta a mano (scripts/j_words_text.py).
// Master con scripts/cn_master_shots.py (mappa in work/ytcn33_shots.json); su OGNI master cn_sidecheck.py e cn_facecheck.py.
// STILE: `look: "pro"` con le regole del 6/12 (reel compiuti che nominano l'argomento, CTA dopo l'ultima parola sulla coda al rallentatore,
// sottotitoli sobri e staccati dalle grafiche). Niente musica, suoni bassi e tutti diversi.
import words33 from "./words33.json";
import type { CNReelProps } from "./types";
import { fromSrc } from "./merge";
import type { ReelDef } from "./reels51";

const SRC = "ytcn33/ytcn33_src.mp4";
const master = (id: string) => `ytcn33/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));

const base = {
  src: SRC,
  words: words33 as CNReelProps["words"],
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
const KICKER = "Corsa e cervello";
const PAROLA = "CERVELLO";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #cervello #benesserementale`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA_COACH = (title: string) => ({ word: PAROLA, title });

// P1 · il vero segreto del runner's high: non le endorfine ma gli endocannabinoidi (1:03-1:44)
const SEG1 = cut([63.47, 96.9]);
const s1 = (src: number) => fromSrc(src, SEG1);
// v2 (16/12, secondo giro) «l'occhio di bue»: una sola conclusione («questo potente meccanismo naturale»), via la frase sulla droga; nessuna grafica sul paragone con la marijuana
const P1: ReelDef = {
  id: "P1-runnershigh",
  title: "Il benessere dopo la corsa ha un protagonista inaspettato",
  cover: { kicker: KICKER, lines: ["Il vero segreto", "del runner's high"], accent: "runner's high", frame: 736 },
  props: { ...base, master: master("P1-runnershigh"), segments: SEG1,
    elements: [
      { kind: "espot", at: 0, dur: 6.47, y: 0.47, mode: "title", lines: ["Il benessere dopo la corsa", "ha un protagonista"], box: "inaspettato", cx: 0.5, cyP: 0.26, r: 400, hardIn: true, hardOut: true },
      { kind: "espot", at: 10.5, dur: 2.86, y: 0.47, mode: "line", small: "il vero protagonista", big: "è un altro", from: 0.42, cx: 0.5, cyP: 0.26, r: 380, hardOut: true, onAt: [0.5, 1.6] },
      { kind: "espot", at: 13.36, dur: 1.75, y: 0.5, mode: "word", pre: "Endo", big: "cannabinoidi", hardIn: true, hardOut: true, hideCaps: true, onAt: [0.05] },
      { kind: "espot", at: 15.9, dur: 2.5, y: 0.51, mode: "equal", pre: "Endo", lines: ["prodotti dal", "tuo corpo"], onAt: [0.35] },
      { kind: "espot", at: 18.45, dur: 2.79, y: 0.51, mode: "brain", small: "agiscono sui", big: "Recettori", hardOut: true, onAt: [0.4] },
      // 23,1-29,5 s: mento più basso (0,57): una parola alla volta, più giù
      { kind: "espot", at: 24.8, dur: 4.3, y: 0.585, mode: "swap", items: ["Euforia", "Relax", "Benessere"], max: 132, onAt: [0.2, 1.15, 2.23] },
      { kind: "espot", at: 30.6, dur: 2.75, y: 0.47, mode: "line", small: "un potente", big: "Meccanismo naturale", cx: 0.5, cyP: 0.26, r: 380, onAt: [0.4, 1.0] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "scatto", vol: 0.08 },
      { at: 11.2, file: "swish", vol: 0.08 },
      { at: 13.4, file: "impatto", vol: 0.1 },
      { at: 16.25, file: "click", vol: 0.1 },
      { at: 18.85, file: "pop", vol: 0.09 },
      { at: 25.0, file: "tick", vol: 0.09 },
      { at: 31.6, file: "ding", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Avevi mai sentito parlare di\u00a0endocannabinoidi?", ask: { invite: "Scrivilo nei commenti", action: "comment", typed: "No, mai!" } },
  },
  didascalia: CAP(`Il benessere dopo la corsa ha un protagonista inaspettato.

Per anni abbiamo pensato che il runner's high fosse causato dalle endorfine. Ma studi recenti, come quello condotto dall'Università di Heidelberg, hanno dimostrato che il vero protagonista è un altro: gli endocannabinoidi.

Sono composti prodotti naturalmente dal nostro corpo, che agiscono su recettori cerebrali. La sensazione di euforia, di relax e di benessere che provi dopo una corsa è il risultato di questo potente meccanismo naturale.`, "Avevi mai sentito parlare di endocannabinoidi? Scrivilo nei commenti."),
};

// P2 · BDNF, il fertilizzante del cervello: una corsa prima di metterti al lavoro (1:49-2:28)
const SEG2 = cut([109.75, 148.1]);
const s2 = (src: number) => fromSrc(src, SEG2);
const P2: ReelDef = {
  id: "P2-boost",
  title: "Un boost per il tuo cervello",
  cover: { kicker: KICKER, lines: ["Un boost", "per il tuo cervello"], accent: "boost", frame: 132 },
  props: { ...base, master: master("P2-boost"), segments: SEG2, 
    elements: [
      // v3 (15/12, corredo elegante di Elements56): titolo a lettere · «BD NF» gigante ai lati della testa con la RETE che si ramifica DIETRO
      // Daniele (solo linee e punti) · nuovi neuroni: la rete si infittisce · il quadrante dei 20 minuti che si disegna dietro di lui · elenco pulito
      { kind: "eline", at: 0, dur: 2.6, y: 0.47, max: 112, lines: ["E se una corsa fosse", "il fertilizzante", "del tuo cervello?"], lime: [1], onAt: [0.1, 0.5, 0.8] },
      { kind: "eback", at: 3.3, dur: 6.2, cut: "ytcn33/cut/P2_rete.mov", cutFrom: 3.3, cy: 0.2, wgap: 430, max: 235, lines: ["BD NF"], net: { cx: 0.5, cy: 0.2, n: 6, seed: 11, grow: 2.6, at: 0.9 }, y: 0.5, sub: ["Il fertilizzante", "del cervello"], subLime: [0], subMax: 100, onAt: [0.1, 3.67, 4.6] },
      { kind: "eback", at: 9.67, dur: 4.1, cut: "ytcn33/cut/P2_rete.mov", cutFrom: 3.3, cy: 0.2, lines: [], net: { cx: 0.5, cy: 0.21, n: 9, seed: 23, reach: 560, grow: 2.4, at: 0.5 }, y: 0.5, small: "crescono", sub: ["Nuovi neuroni", "nell'ippocampo"], subLime: [0], subMax: 104, onAt: [2.26, 2.9] },
      // (inquadratura ravvicinata dall'alto, vedi `zooms`: il mento scende a 0,48, quindi solo le due parole, più in basso)
      { kind: "eline", at: 14.75, dur: 2.5, y: 0.53, lines: ["Memoria", "Apprendimento"], lime: [1], cues: ["memoria", "apprendimento"] },
      // il dato: il quadrante con i 60 minuti dietro Daniele, l'arco lime ne percorre 20; davanti la fonte e il numero
      { kind: "eback", at: 17.5, dur: 5.4, cut: "ytcn33/cut/P2_venti.mov", cutFrom: 17.5, cy: 0.2, lines: [], ring: { cx: 0.44, cy: 0.25, r: 430, to: 1 / 3, draw: 0.9 }, y: 0.5, small: "Journal of Physiology", sub: ["20 minuti", "di corsa"], subLime: [0], subMax: 124, onAt: [3.95, 4.3] },
      { kind: "elist", at: 23.7, dur: 5.2, y: 0.47, small: "dopo la corsa", items: ["Risolvi problemi", "Ricordi dettagli"], then: "Migliorano", thenMax: 96, cues: ["risolvere", "ricordare", "migliora"] },
      // 29,0-32,8 s: primo piano (mento a 0,58): una riga sola, in basso
      { kind: "eline", at: 29.1, dur: 1.6, y: 0.6, max: 88, lines: ["Una nuova lingua"], onAt: [0.1], scrim: false },
      { kind: "eline", at: 30.8, dur: 1.9, y: 0.6, max: 88, lines: ["Un problema complesso"], lime: [0], onAt: [0.05], scrim: false },
      { kind: "eline", at: 32.9, dur: 3.1, y: 0.5, small: "prova a", rule: true, lines: ["Fare una corsa", "Prima del lavoro"], lime: [0], cues: ["fare", "prima"] },
      // ultima grafica: finisce con il parlato (38,4 s), così non resta sopra la CTA che sale
      { kind: "eline", at: 36.15, dur: 2.2, y: 0.55, lines: ["Un boost", "al tuo cervello"], lime: [0], max: 124, onAt: [0.05, 1.1] },
    ],
    // (v3: niente più stacco ravvicinato sul dato: lì c'è il quadrante dietro Daniele, e lo scontorno non si ingrandisce)
    // 13,87-16,87 s: il video di partenza ha una scritta BRUCIATA in basso («APPRENDIMENTO», da 16,0 s a fine inquadratura, tra 0,80 e 0,92
    // dell'altezza): stacco ravvicinato netto per tutta l'inquadratura, fermo sul bordo alto, così la scritta esce dal fotogramma
    zooms: [{ at: 13.87, dur: 3.0, scale: 1.28, hard: true, oy: 0 }],
    sfx: [
      { at: 0.1, file: "whoosh", vol: 0.07 },
      { at: 3.4, file: "brillantini", vol: 0.07 },
      { at: 9.67, word: "nuovi", file: "pop", vol: 0.09 },
      { at: 17.5, word: "20", file: "impatto", vol: 0.07 },
      { at: 23.7, word: "risolvere", file: "click", vol: 0.1 },
      { at: 32.9, word: "fare", file: "scatto", vol: 0.08 },
      { at: 36.15, word: "boost", file: "blip", vol: 0.08 },
    ],
    cta: { word: "SALVA", title: "Lo sapevi che la corsa stimola il BDNF?", ask: { invite: "Salva il Reel per ricordarti questo concetto", action: "save" } },
  },
  didascalia: CAP(`E se una corsa fosse il fertilizzante del tuo cervello?

La corsa stimola la produzione di BDNF, un fattore neurotrofico che possiamo definire il fertilizzante del cervello.

Questo fattore favorisce la crescita di nuovi neuroni nell'ippocampo, la zona del cervello che regola memoria e apprendimento. Uno studio pubblicato sul Journal of Physiology ha dimostrato che dopo 20 minuti di corsa la capacità di risolvere problemi e di ricordare dettagli migliora sensibilmente.

Vuoi imparare una nuova lingua o risolvere un problema complesso? Prova a fare una corsa prima di metterti al lavoro: è come dare un boost al tuo cervello.`, "Lo sapevi che la corsa stimola il BDNF? Salva il Reel per ricordarti questo concetto."),
};

// P3 · 15 minuti al giorno contro ansia e depressione (2:29-2:43)
const SEG3 = cut([149.47, 163.26]);
const s3 = (src: number) => fromSrc(src, SEG3);
// v2 (16/12, secondo giro) «il quarto d'ora»: brevissimo, un solo dato. Titolo dal fotogramma 0 (nessuna introduzione), poi sullo stacco
// una sola pagina numerica: 15 minuti → −26%. Nessuna citazione in grafica (lo studio lo dice Daniele).
const P3: ReelDef = {
  id: "P3-umore",
  title: "15 minuti di corsa possono aiutare il tuo umore",
  cover: { kicker: KICKER, lines: ["15 minuti di corsa", "per il tuo umore"], accent: "15 minuti", frame: 394 },
  props: { ...base, master: master("P3-umore"), segments: SEG3, tailSeconds: 1.1,
    elements: [
      { kind: "equarter", at: 0, dur: 7.52, y: 0.5, mode: "title", lines: ["15 minuti di corsa", "possono aiutare"], box: "il tuo umore", hardIn: true, hardOut: true },
      { kind: "equarter", at: 7.52, dur: 7.4, y: 0.6, mode: "page", clip: master("P3-umore"), fx: 0.5, fy: 0.33, scale: 1, big: "15", unit: "minuti", small: "al giorno", label: "rischio di depressione", num: "−26%", gone: 26, hardIn: true, hardOut: true, onAt: [1.8, 3.4, 5.4] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "tick", vol: 0.09 },
      { at: 7.55, file: "scatto", vol: 0.08 },
      { at: 9.3, file: "click", vol: 0.1 },
      { at: 12.9, file: "impatto", vol: 0.1 },
    ],
    cta: { word: "NEI COMMENTI", title: "Hai notato un miglioramento dell'umore dopo una corsa?", ask: { invite: "Raccontacelo nei commenti", action: "comment", typed: "Sì, ogni volta" } },
  },
  didascalia: CAP(`15 minuti di corsa possono aiutare il tuo umore.

La corsa è uno strumento potente per contrastare ansia e depressione. Uno studio dell'Università di Harvard ha dimostrato che correre solo 15 minuti al giorno può ridurre il rischio di depressione del 26%.`, "Hai notato un miglioramento dell'umore dopo una corsa? Raccontacelo nei commenti."),
};

// P4 · il cervello produce nuove cellule anche in età avanzata: flusso sanguigno, VEGF, ippocampo (2:48-3:22)
const SEG4 = cut([168.39, 202.46]);
const s4 = (src: number) => fromSrc(src, SEG4);
const P4: ReelDef = {
  id: "P4-giovane",
  title: "La corsa tiene giovane il cervello",
  cover: { kicker: KICKER, lines: ["La corsa tiene giovane", "il tuo cervello"], accent: "giovane", frame: 506 },
  props: { ...base, master: master("P4-giovane"), segments: SEG4, 
    elements: [
      // aggancio: la domanda si ribalta in avanti
      { kind: "ask", at: 0, dur: 3.35, y: 0.5, small: "sapevi che il cervello produce", big: "Nuove cellule?" },
      // 3,4-8,2 s: mento più basso, una riga sola più giù
      { kind: "hilite", at: s4(171.95), dur: 1.45, y: 0.56, b: "Anche in età avanzata", hiAt: 0.45, ltr: true },
      { kind: "typeback", at: s4(174.4), dur: 2.2, y: 0.56, text: "Ruolo cruciale" },
      { kind: "rush", at: s4(176.8), dur: 2.4, y: 0.5, small: "migliora il", big: "Flusso sanguigno", big2: "al cervello", cues: ["flusso", "sanguigno"] },
      { kind: "trend", at: s4(179.35), dur: 4.5, y: 0.48, small: "crescita vascolare", big: "Più VEGF", cues: ["stimola", "vegf"] },
      { kind: "guard", at: s4(184.1), dur: 3.7, y: 0.5, items: ["Alzheimer", "Demenza"], onAt: [1.96, 2.65] },
      // 19,4-28,7 s: primo piano (mento fino a 0,59): una riga sola, in basso
      { kind: "swap3", at: s4(189.9), dur: 7.9, y: 0.605, items: ["King's College", "Sei mesi di corsa", "Ippocampo più grande"], cues: ["king's", "sei", "volume"] },
      { kind: "plus", at: s4(197.95), dur: 2.2, y: 0.5, small: "migliorano", a: "Memoria", b: "Capacità cognitive", cues: ["memoria", "e", "capacità"] },
      { kind: "circled", at: s4(200.3), dur: 2.45, y: 0.5, small: "in adulti", big: "Oltre i 60 anni", ring: "Oltre i 60 anni", cues: ["60"] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s4(172.4), file: "zip", vol: 0.07 },
      { at: s4(179.35), word: "vegf", file: "pop", vol: 0.09 },
      { at: s4(184.1), word: "alzheimer", file: "impatto", vol: 0.07 },
      { at: s4(189.9), word: "king's", file: "tick", vol: 0.09 },
      { at: s4(197.95), word: "memoria", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi correre per il tuo cervello?"),
  },
  didascalia: CAP(`Sapevi che il cervello può continuare a produrre nuove cellule anche in età avanzata? La corsa gioca un ruolo cruciale in tutto questo.

Migliora il flusso sanguigno al cervello, stimola la produzione di VEGF, il fattore di crescita vascolare, e aiuta a prevenire malattie come Alzheimer e demenza.

Un esempio? Uno studio condotto dal King's College di Londra ha mostrato che correre regolarmente per sei mesi può aumentare il volume dell'ippocampo, migliorando memoria e capacità cognitive in adulti di età superiore ai 60 anni.`, COACH("Vuoi iniziare a correre nel modo giusto, a qualsiasi età?")),
};

// P5 · quando correre e quanto spesso: il tuo momento, la costanza, un'abitudine sostenibile (4:05-4:42)
const SEG5 = cut([245.3, 282.4]);
const s5 = (src: number) => fromSrc(src, SEG5);
const P5: ReelDef = {
  id: "P5-quando",
  title: "Quando correre e quanto spesso",
  cover: { kicker: KICKER, lines: ["Quando correre", "e quanto spesso"], accent: "Quando correre", frame: 112 },
  props: { ...base, master: master("P5-quando"), segments: SEG5, 
    elements: [
      // aggancio: la domanda si ribalta in avanti (ripete il parlato: sottotitoli spenti)
      { kind: "ask", at: 0, dur: 1.3, y: 0.5, hideCaps: true, small: "le domande più frequenti", big: "Quando correre?" },
      { kind: "notbut", at: s5(246.7), dur: 5.9, y: 0.5, small: "", a: "Giusto per tutti", b: "Giusto per te", cues: ["giusto", "funziona"] },
      { kind: "stampok", at: s5(252.9), dur: 2.2, y: 0.5, small: "rendilo parte della", big: "Tua routine", cues: ["renderlo", "parte"] },
      { kind: "dayline", at: s5(255.2), dur: 7.5, y: 0.5, stops: [{ icon: "rise", text: "Mattino" }, { icon: "sun", text: "Pausa pranzo" }, { icon: "moon", text: "Sera" }], cues: ["mattino", "pausa", "sera"] },
      // 17,4-20,4 s: primo piano (mento fino a 0,57), niente grafiche
      { kind: "searchbar", at: s5(265.8), dur: 2.3, y: 0.5, hideCaps: true, text: "Quanto spesso", sub: "correre?", hi: "correre?", subAt: 1.3, hiAt: 1.65, cps: 13 },
      { kind: "unlock", at: s5(268.4), dur: 2.3, y: 0.49, small: "quanto spesso?", a: "La costanza", b: "È la chiave", cues: ["costanza", "è", "chiave"] },
      { kind: "dotsok", at: s5(270.85), dur: 3.6, y: 0.5, n: 7, on: 3, big: "2-3 volte a settimana", cues: ["due", "settimana"] },
      { kind: "uparrow", at: s5(274.9), dur: 2.6, y: 0.5, small: "se riesci, punta a", big: "4-5 sessioni", cues: ["4-5"] },
      { kind: "soft2", at: s5(277.6), dur: 1.75, y: 0.5, lines: ["ma senza", "stressarti"], lime: "stressarti", cues: ["senza", "stressarti"] },
      { kind: "sustain", at: s5(279.47), dur: 3.3, y: 0.5, a: "Un'abitudine", b: "Sostenibile", cues: ["un'abitudine", "sostenibile"] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s5(246.7), word: "funziona", file: "click", vol: 0.1 },
      { at: s5(255.2), word: "mattino", file: "ding", vol: 0.07 },
      { at: s5(265.85), file: "tastiera", vol: 0.06 },
      { at: s5(268.4), word: "chiave", file: "scatto", vol: 0.08 },
      { at: s5(270.85), word: "due", file: "tick", vol: 0.09 },
      { at: s5(279.47), word: "un'abitudine", file: "pop", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi creare la tua abitudine di corsa?"),
  },
  didascalia: CAP(`Quando correre? Non c'è un momento giusto per tutti: l'importante è trovare il momento che funziona meglio per te e renderlo parte della tua routine. Che sia al mattino per iniziare la giornata con energia, durante la pausa pranzo per ricaricarti o la sera per liberarti dallo stress, trova il tuo spazio e fallo tuo.

Quanto spesso correre? La costanza è la chiave: anche correre due o tre volte a settimana può fare una grande differenza. Poi, se riesci, punta a 4-5 sessioni, ma senza stressarti.

L'obiettivo è creare un'abitudine sostenibile.`, COACH("Vuoi creare la tua abitudine di corsa?")),
};

// P6 · per quanto tempo e a che intensità: da 10 a 30 minuti, zona 2, respiro con il naso (4:42-5:19, senza «E in ultimo»)
const SEG6 = cut([282.46, 294.28], [295.3, 319.58]);
const s6 = (src: number) => fromSrc(src, SEG6);
const P6: ReelDef = {
  id: "P6-intensita",
  title: "Per quanto tempo e a che ritmo correre",
  cover: { kicker: KICKER, lines: ["Per quanto tempo", "e a che ritmo"], accent: "a che ritmo", frame: 530 },
  props: { ...base, master: master("P6-intensita"), segments: SEG6, 
    elements: [
      // aggancio: la clessidra si capovolge (ripete il parlato: sottotitoli spenti)
      { kind: "hourglass", at: 0.05, dur: 1.55, y: 0.48, hideCaps: true, small: "", big: "Per quanto tempo?", cues: ["per", "quanto"] },
      { kind: "burst", at: s6(284.2), dur: 4.85, y: 0.5, small: "anche solo", big: "10 minuti", tail: "effetti positivi sul cervello", cues: ["solo", "10", "effetti"] },
      { kind: "plusburst", at: s6(289.3), dur: 4.9, y: 0.5, small: "almeno", big: "30 minuti", cues: ["puoi", "30"] },
      { kind: "ask", at: s6(295.32), dur: 1.8, y: 0.5, hideCaps: true, small: "a che intensità", big: "Correre?" },
      { kind: "zones3", at: s6(299.0), dur: 5.7, y: 0.5, big: "Corsa rigenerante", items: ["Zona 1", "Zona 2", "Zona 3"], on: [1], cues: ["rigenerante", "zona"] },
      { kind: "xlist", at: s6(304.85), dur: 4.9, y: 0.5, mode: "strike", size: 94, title: "Respiri con il naso", items: ["Fame d'aria", "Affanno"], cues: ["fame", "affanno"] },
      { kind: "balance", at: s6(309.85), dur: 2.4, y: 0.5, small: "all'interno di", big: "Sensazioni comode", cues: ["sensazioni"] },
      { kind: "forge", at: s6(312.4), dur: 4.45, y: 0.5, small: "a ritmo aerobico", a: "Metabolismo", b: "Più BDNF", cues: ["metabolismo", "bdnf"] },
      { kind: "soft2", at: s6(317.0), dur: 2.9, y: 0.5, lines: ["senza stressare", "il corpo"], lime: "corpo", cues: ["senza", "eccessivamente"] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s6(284.2), word: "10", file: "impatto", vol: 0.07 },
      { at: s6(289.3), word: "30", file: "pop", vol: 0.09 },
      { at: s6(295.32), file: "whoosh", vol: 0.07 },
      { at: s6(299.0), word: "zona", file: "click", vol: 0.1 },
      { at: s6(304.85), word: "fame", file: "tick", vol: 0.09 },
      { at: s6(312.4), word: "bdnf", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi imparare a correre al ritmo giusto?"),
  },
  didascalia: CAP(`Per quanto tempo correre? Anche solo 10 minuti di corsa possono avere effetti positivi sul tuo cervello. Ma se puoi, prova a raggiungere almeno 30 minuti per massimizzarne i benefici.

A che intensità? Il ritmo ideale è quello che chiamiamo corsa rigenerante, o corsa aerobica in zona 2: un'intensità aerobica bassa o moderata, in cui riesci a respirare con il naso senza andare in fame d'aria o in affanno. Un'intensità che resti all'interno di sensazioni comode.

Questo stimola il metabolismo aerobico e favorisce la produzione di BDNF senza stressare eccessivamente il corpo.`, COACH("Vuoi imparare a correre al ritmo giusto per te?")),
};

// P7 · l'apertura del video (0:00-0:10) + la corsa come investimento per il cervello e per la vita (5:22-5:38)
const SEG7 = cut([0.0, 10.58], [322.42, 337.98]);
const s7 = (src: number) => fromSrc(src, SEG7);
const P7: ReelDef = {
  id: "P7-investimento",
  title: "La corsa cambia il tuo cervello",
  cover: { kicker: KICKER, lines: ["La corsa cambia", "il tuo cervello"], accent: "cervello", frame: 60 },
  props: { ...base, master: master("P7-investimento"), segments: SEG7, 
    elements: [
      // 0-5,3 s: primo piano (mento fino a 0,59): una riga sola, in basso
      { kind: "typeback", at: 0.9, dur: 1.9, y: 0.61, text: "Dopo una corsa" },
      { kind: "hilite", at: 2.95, dur: 2.25, y: 0.61, b: "Conquistare il mondo", hiAt: 0.75, ltr: true },
      { kind: "soft2", at: 5.4, dur: 2.25, y: 0.51, lines: ["non è solo", "benessere fisico"], lime: "fisico", cues: ["non", "questione"] },
      { kind: "chip", at: 7.8, dur: 2.65, y: 0.5, big: "Cambia il cervello", small: "letteralmente", cues: ["cambia", "letteralmente"] },
      { kind: "notbut", at: s7(322.5), dur: 4.55, y: 0.5, small: "", a: "Attività fisica", b: "Investimento", cues: ["un'attività", "investimento"] },
      { kind: "swap3", at: s7(328.3), dur: 5.4, y: 0.56, items: ["Più concentrato", "Umore migliore", "Mente giovane"], cues: ["più", "umore", "mente"] },
      { kind: "gate", at: s7(333.85), dur: 4.4, y: 0.5, small: "la corsa è", a: "Lo strumento", b: "Per tutto questo", cues: ["strumento", "raggiungere"] },
    ],
    zooms: [],
    sfx: [
      { at: 3.6, file: "zip", vol: 0.07 },
      { at: 7.8, word: "cambia", file: "blip", vol: 0.08 },
      { at: s7(322.5), word: "investimento", file: "click", vol: 0.1 },
      { at: s7(328.3), word: "più", file: "pop", vol: 0.09 },
      { at: s7(333.85), word: "strumento", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi investire sul tuo cervello?"),
  },
  didascalia: CAP(`Ti sei mai chiesto perché dopo una corsa ti senti come se potessi conquistare il mondo? Non è solo una questione di benessere fisico: la corsa cambia letteralmente il tuo cervello.

La corsa non è solo un'attività fisica: è un investimento per il tuo cervello e per la tua vita. Che tu stia cercando di essere più concentrato, di migliorare il tuo umore o di mantenere una mente giovane e brillante, la corsa è lo strumento che può aiutarti a raggiungere tutto questo.`, COACH("Vuoi investire sul tuo cervello e sulla tua vita?")),
};
void [s1, s2, s3, s4, s5, s6, s7, CAP, COACH];

export const REELS33: ReelDef[] = [P1, P2, P3, P4, P5, P6, P7];
