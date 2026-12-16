// YTCN 28 · «Come restare in forma a Natale con la corsa» (Drive «CNYT28», 7:20): serie Q.
// Sorgente Full HD a 23,976 fps, pista di atletica al tramonto, Daniele con la maglia nera a maniche lunghe;
// tre angolazioni e un taglio a ogni frase (130 inquadrature), niente scritte e niente musica.
// Non si usano: la promessa del video (0:14-0:35), le frasi di passaggio («Iniziamo subito…», «Non solo…», «Ora, dopo la corsa…»,
// «E sai cos'altro potresti fare?», «Vediamo ora…»), la promo del manuale (4:57-5:15), il saluto e la scheda finale di YouTube.
// words28.json = tempi allineati (cn_align.py) + testo della trascrizione corretta a mano (scripts/j_words_text.py).
// Master con scripts/cn_master_shots.py (mappa in work/ytcn28_shots.json); su OGNI master cn_sidecheck.py e cn_facecheck.py.
// STILE: `look: "pro"` con le regole del 6/12 (reel compiuti che nominano l'argomento, CTA dopo l'ultima parola sulla coda al rallentatore,
// sottotitoli sobri e staccati dalle grafiche). Niente musica, suoni bassi e tutti diversi.
import words28 from "./words28.json";
import type { CNReelProps } from "./types";
import { fromSrc } from "./merge";
import type { ReelDef } from "./reels51";

const SRC = "ytcn28/ytcn28_src.mp4";
const master = (id: string) => `ytcn28/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));
// due reel partono a frase iniziata (tolti «E» e «Ma alla fine di tutto,»): la prima parola prende la maiuscola
const CAPS: Record<number, string> = { 216640: " Se", 376620: " Il", 114280: " Credimi,", 356040: " Mangia" };
const WORDS = (words28 as CNReelProps["words"]).map((w) => (CAPS[w.startMs] ? { ...w, text: CAPS[w.startMs] } : w));

const base = {
  src: SRC,
  words: WORDS,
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
const KICKER = "In forma a Natale";
const PAROLA = "FESTE";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #natale #benessere`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA_COACH = (title: string) => ({ word: PAROLA, title });

// ───────────── SECONDO GIRO (16/12): brief in video-editing/memoria/feedback-secondo-giro-reel-14-12.md, righe 469-613 ─────────────
// Identità della serie: calda, quotidiana, Natale appena accennato; pochi testi. Grafiche `efesta` (src/cn/Elements79.tsx), un motivo per reel.
// Niente B-roll: nell'archivio non ce n'è (il brief li vuole solo «se disponibili»). CTA a domanda, niente parola chiave.
const ASK = (title: string, invite: string, typed: string, options?: string[]) => ({ word: "NEI COMMENTI", title, ask: { ...(options ? { options } : {}), invite, action: "comment" as const, typed } });

// Q1 · «la strada con le luci»: tolto «predisporre il corpo ad accogliere meglio le calorie» e la coda sull'ora sulle gambe
// via anche «per resettare il corpo e prepararlo agli stravizi delle feste» (brief: «se possibile, eliminarlo dal montaggio»): lo stacco che c'era già a 54,27 è anticipato a 48,99, dopo «unica»
const SEG1 = cut([40.8, 48.99], [61.48, 62.94], [71.65, 80.96]);
const s1 = (src: number) => fromSrc(src, SEG1);
const Q1: ReelDef = {
  id: "Q1-prima",
  title: "Prima del pranzo di Natale, un momento per te",
  cover: { kicker: KICKER, lines: ["Prima del pranzo,", "un momento per te"], accent: "per te", frame: 223 },
  props: { ...base, master: master("Q1-prima"), segments: SEG1,
    elements: [
      { kind: "efesta", mode: "title", motif: "luci", tone: "paper", at: 0, dur: 6.6, y: 0.46, hardIn: true, lines: ["Prima del pranzo", "di Natale, ritagliati"], box: "un momento per te" },
      { kind: "efesta", mode: "word", at: 6.72, dur: 1.44, y: 0.48, small: "la corsa", big: "un'opportunità unica", onAt: [0.03, 0.2] },
      { kind: "efesta", mode: "caps", at: s1(61.48), dur: 1.46, y: 0.47, hideCaps: true, hardIn: true, hardOut: true, lines: ["Correre"], box: "prima del pasto", onAt: [0.03, 0.25] },
      { kind: "efesta", mode: "word", at: s1(71.72), dur: 2.2, y: 0.47, small: "non serve", big: "una corsa intensa", onAt: [0.05, 0.6] },
      { kind: "efesta", mode: "road", at: s1(73.95), dur: 3.84, y: 0.6, hideCaps: true, hardIn: true, hardOut: true, big: "30–40", unit: "minuti", note: "a ritmo rigenerante", onAt: [0.1, 0.85, 1.5] },
      { kind: "efesta", mode: "roadcard", at: s1(77.95), dur: 2.95, y: 0.47, big: "senza stress", onAt: [1.5] },
    ],
    sfx: [
      { at: 0.1, file: "brillantini", vol: 0.07 },
      { at: s1(61.5), file: "swish", vol: 0.08 },
      { at: s1(74.0), file: "impatto", vol: 0.08 },
      { at: s1(74.8), file: "click", vol: 0.09 },
    ],
    cta: ASK("Tu preferisci correre prima o dopo il pranzo delle feste?", "Diccelo nei commenti", "Prima", ["Prima", "Dopo"]),
  },
  didascalia: CAP(`Prima del pranzo di Natale, ritagliati un momento per te.

Il movimento è uno strumento potentissimo per mantenere il corpo in equilibrio, e la corsa in particolare offre un'opportunità unica.

Correre prima del pasto: non serve fare una corsa intensa. 30-40 minuti a ritmo rigenerante saranno sufficienti per attivare il metabolismo senza stressarlo.`, "Tu preferisci correre prima o dopo il pranzo delle feste? Prima o dopo: diccelo nei commenti."),
};

// Q2 · «il bigliettino»: tolti «smaltire tossine e a», «detossificare il corpo e» e «Non sarà facile correre dopo un pasto impegnativo ma,»
const SEG2 = cut([90.1, 97.27], [99.06, 106.85], [108.22, 111.53], [114.26, 117.08]);
const s2 = (src: number) => fromSrc(src, SEG2);
const Q2: ReelDef = {
  id: "Q2-dopo",
  title: "Dopo il pranzo delle feste, rimettiti in movimento",
  cover: { kicker: KICKER, lines: ["Dopo il pranzo,", "rimettiti in movimento"], accent: "in movimento", frame: 624 },
  props: { ...base, master: master("Q2-dopo"), segments: SEG2,
    elements: [
      { kind: "efesta", mode: "title", motif: "tag", tone: "ink", at: 0, dur: 6.9, y: 0.47, hardIn: true, lines: ["Dopo il pranzo delle feste,", "hai voglia di rimetterti"], box: "in movimento?" },
      { kind: "efesta", mode: "word", at: s2(99.1), dur: 2.6, y: 0.47, small: "riattivare", big: "corpo e circolazione", onAt: [0.05, 0.8] },
      { kind: "efesta", mode: "tag", at: s2(102.0), dur: 3.85, y: 0.49, lines: ["Il movimento", "una punizione"], box: "non è", onAt: [0.2] },
      { kind: "efesta", mode: "glow", at: s2(108.22), dur: 3.31, y: 0.47, hardIn: true, hardOut: true, cut: "ytcn28/cut/Q2_calore.mov", cutFrom: s2(108.22), small: "già dopo la corsa", big: "più energico", onAt: [2.3, 0.6] },
      { kind: "efesta", mode: "word", at: s2(114.4), dur: 2.65, y: 0.5, small: "molto utile e", big: "appagante", onAt: [0.6, 1.6] },
    ],
    zooms: [{ at: s2(99.06), dur: 2.75, scale: 1.08, hard: true }],
    sfx: [
      { at: 0.1, file: "pop", vol: 0.08 },
      { at: s2(102.2), file: "scatto", vol: 0.08 },
      { at: s2(108.25), file: "riser", vol: 0.06 },
    ],
    cta: ASK("Dopo un pranzo importante preferisci riposarti o fare due passi?", "Raccontacelo nei commenti", "Due passi", ["Riposarmi", "Fare due passi"]),
  },
  didascalia: CAP(`Dopo il pranzo delle feste, hai voglia di rimetterti in movimento?

Dopo un pasto abbondante, dopo aver passato diverse ore seduto o inattivo, una corsa, anche leggera, ti aiuterà a riattivare il corpo e la circolazione.

Il movimento non è una punizione per ciò che hai mangiato: è un modo per sentirti, già dopo la corsa, un po' più energico. Sarà molto utile e appagante.`, "Dopo un pranzo importante preferisci riposarti o fare due passi? Raccontacelo nei commenti."),
};

// Q3 · «i passi e il cronometro»: nessun taglio; i numeri sono i protagonisti
const SEG3 = cut([117.34, 156.76]);
const s3 = (src: number) => fromSrc(src, SEG3);
const Q3: ReelDef = {
  id: "Q3-camminata",
  title: "20 minuti di cammino dopo aver mangiato",
  cover: { kicker: KICKER, lines: ["20 minuti di cammino", "dopo aver mangiato"], accent: "20 minuti", frame: 358 },
  props: { ...base, master: master("Q3-camminata"), segments: SEG3,
    elements: [
      { kind: "efesta", mode: "title", motif: "passi", tone: "paper", at: 0, dur: 6.9, y: 0.492, hardIn: true, lines: ["Dopo aver mangiato", "non hai voglia di correre?"], box: "Cammina." },
      { kind: "efesta", mode: "caps", at: s3(124.42), dur: 2.29, y: 0.47, hideCaps: true, hardIn: true, hardOut: true, lines: ["Camminata"], box: "post-pasto", onAt: [0.1, 0.55] },
      { kind: "efesta", mode: "word", at: s3(132.2), dur: 2.2, y: 0.46, small: "una breve camminata", big: "può fare miracoli", onAt: [0.05, 1.1] },
      { kind: "efesta", mode: "timer", at: s3(134.47), dur: 2.8, y: 0.6, hideCaps: true, hardIn: true, big: "20", unit: "minuti", small: "di cammino dopo aver mangiato", frac: 1 / 3, onAt: [0.15, 0.7, 1.15] },
      { kind: "efesta", mode: "stops", at: s3(137.4), dur: 7.1, y: 0.46, items: ["Picchi glicemici", "Digestione", "Pesantezza"], dirs: ["down", "up", "down"], onAt: [0.35, 2.05, 4.4] },
      { kind: "efesta", mode: "timer3", at: s3(146.9), dur: 4.1, y: 0.47, lines: ["20, 45 o 60 minuti?"], marks: ["20", "45", "60"], note: "inizia da quello che riesci a fare", onAt: [0.1, 0.25, 1.85, 2.6] },
      { kind: "efesta", mode: "word", at: s3(153.85), dur: 2.92, y: 0.47, small: "sentendoti meglio", big: "senza sensi di colpa", onAt: [0.05, 1.5] },
    ],
    sfx: [
      { at: 0.1, file: "passi-corsa", vol: 0.06 },
      { at: s3(124.45), file: "swish", vol: 0.08 },
      { at: s3(134.5), file: "tick", vol: 0.1 },
      { at: s3(137.75), file: "click", vol: 0.09 },
      { at: s3(147.0), file: "pop", vol: 0.08 },
    ],
    cta: ASK("Dopo i pasti ti capita di fare una passeggiata?", "Vota nei commenti", "Sì, spesso", ["Sì, spesso", "Quasi mai"]),
  },
  didascalia: CAP(`Dopo aver mangiato non hai voglia di correre? Cammina.

Oltre alla corsa c'è un altro strumento che ci viene in soccorso, molto utile e potente: la camminata. La camminata post-pasto, ad esempio.

Solo 20 minuti di cammino dopo aver mangiato possono ridurre i picchi glicemici, migliorare la digestione ed evitare quella fastidiosa sensazione di pesantezza.

20, 45 o 60 minuti? Inizia da quello che riesci a fare: ti godrai al meglio il resto della giornata, senza sensi di colpa.`, "Dopo i pasti ti capita di fare una passeggiata? Sì, spesso o quasi mai: vota nei commenti."),
};

// Q4 · «il calendario»: tolta la ripetizione «Questo è fondamentale per non perdere il ritmo… lasciarsi andare»
const SEG4 = cut([165.55, 190.32], [200.45, 216.46]);
const s4 = (src: number) => fromSrc(src, SEG4);
const Q4: ReelDef = {
  id: "Q4-pianifica",
  title: "Come non perdere la routine di allenamento durante le feste",
  cover: { kicker: KICKER, lines: ["Feste: pianifica", "i tuoi allenamenti"], accent: "pianifica", frame: 778 },
  props: { ...base, master: master("Q4-pianifica"), segments: SEG4,
    elements: [
      { kind: "efesta", mode: "title", motif: "calendario", tone: "paper", at: 0, dur: 6.9, y: 0.48, hardIn: true, lines: ["Come non perdere la tua", "routine di allenamento"], box: "durante le feste" },
      { kind: "efesta", mode: "caps", at: s4(172.55), dur: 2.4, y: 0.48, lines: ["Pianifica"], box: "in anticipo", onAt: [0.05, 0.8] },
      { kind: "efesta", mode: "word", at: s4(178.9), dur: 2.0, y: 0.48, small: "non devi", big: "far saltare tutto", onAt: [0.05, 0.7] },
      { kind: "efesta", mode: "week", at: s4(182.2), dur: 2.35, y: 0.49, on: [1, 3, 5], big: "2–3", small: "uscite a settimana", onAt: [0.15, 1.15] },
      { kind: "efesta", mode: "tags", at: s4(184.6), dur: 5.4, y: 0.5, items: ["Corsa", "Camminata", "Corsa-camminata"], onAt: [0.05, 0.6, 1.85] },
      { kind: "efesta", mode: "caps", at: s4(203.62), dur: 2.04, y: 0.53, hardIn: true, hardOut: true, lines: ["Allenamenti"], box: "più brevi", onAt: [0.45, 0.95] },
      { kind: "efesta", mode: "times", at: s4(208.4), dur: 3.48, y: 0.6, hideCaps: true, hardOut: true, small: "allenamenti più brevi", rows: [["2", "30", "minuti"], ["3", "20", "minuti"]], onAt: [0.4, 2.4] },
      { kind: "efesta", mode: "word", at: s4(213.6), dur: 2.8, y: 0.47, small: "serve", big: "voglia e disciplina", onAt: [0.05, 0.4] },
    ],
    sfx: [
      { at: 0.1, file: "scatto", vol: 0.08 },
      { at: s4(172.6), file: "swish", vol: 0.08 },
      { at: s4(183.35), file: "click", vol: 0.09 },
      { at: s4(208.8), file: "tick", vol: 0.1 },
      { at: s4(210.8), file: "pop", vol: 0.08 },
    ],
    cta: ASK("Durante le feste riesci a mantenere la tua routine?", "Scrivi qual è l'ostacolo più grande", "Il tempo", ["Tempo", "Organizzazione", "Motivazione"]),
  },
  didascalia: CAP(`Come non perdere la tua routine di allenamento durante le feste.

Durante le feste la routine può facilmente andare in frantumi. Ecco perché è ancora più importante organizzarsi e pianificare in anticipo i tuoi allenamenti.

Anche se non riesci a mantenere il tuo programma abituale, non devi far saltare tutto: datti come obiettivo almeno 2-3 uscite a settimana di corsa, di camminata o di corsa-camminata.

Se non riesci a dedicarti un'ora, prediligi allenamenti più brevi: due sessioni da 30 minuti o tre da 20.`, "Durante le feste riesci a mantenere la tua routine? Scrivi qual è l'ostacolo più grande: tempo, organizzazione o motivazione."),
};

// Q5 · «la sveglia»: tolte le ripetizioni «non hai più scuse» e la coda sulla mancanza di tempo; si chiude su «nelle tue giornate»
const SEG5 = cut([216.65, 233.9], [241.7, 254.57]);
const s5 = (src: number) => fromSrc(src, SEG5);
const Q5: ReelDef = {
  id: "Q5-sveglia",
  title: "Non riesci a trovare il tempo per correre?",
  cover: { kicker: KICKER, lines: ["Non hai tempo?", "Metti la sveglia presto"], accent: "sveglia presto", frame: 542 },
  props: { ...base, master: master("Q5-sveglia"), segments: SEG5,
    elements: [
      { kind: "efesta", mode: "title", motif: "sveglia", tone: "paper", at: 0, dur: 7.4, y: 0.46, hardIn: true, lines: ["Non riesci", "a trovare il tempo"], box: "per correre?", onAt: [4.15] },
      { kind: "efesta", mode: "dawn", at: s5(224.47), dur: 3.1, y: 0.6, hardIn: true, lines: ["Prime ore"], box: "del giorno", onAt: [0.2, 0.6] },
      { kind: "efesta", mode: "tags", at: s5(232.15), dur: 1.9, y: 0.5, items: ["Costanza", "Disciplina"], onAt: [0.05, 0.8] },
      { kind: "efesta", mode: "word", at: s5(242.2), dur: 3.1, y: 0.49, small: "corsa e camminata", big: "strumenti strategici", onAt: [0.05, 1.6] },
      { kind: "efesta", mode: "caps", at: s5(245.4), dur: 2.3, y: 0.5, lines: ["Pianifica"], box: "e organizza", onAt: [0.05, 0.8] },
      { kind: "efesta", mode: "word", at: s5(252.4), dur: 2.15, y: 0.47, small: "inserisci il movimento", big: "nelle tue giornate", onAt: [0.05, 0.9] },
    ],
    sfx: [
      { at: 4.15, file: "notifica", vol: 0.08 },
      { at: s5(224.5), file: "brillantini", vol: 0.06 },
      { at: s5(245.45), file: "click", vol: 0.09 },
    ],
    cta: ASK("Tu sei team corsa all'alba o team corsa quando capita?", "Scrivilo nei commenti", "All'alba", ["All'alba", "Quando capita"]),
  },
  didascalia: CAP(`Non riesci a trovare il tempo per correre?

Se proprio pensi di non riuscire a trovare il tempo durante la giornata, metti la sveglia presto e sfrutta le prime ore del giorno. Allenarsi al mattino presto, prima che inizino le attività festive e i momenti conviviali, ti permetterà di mantenere la costanza e la disciplina.

Usa la corsa e la camminata come strumenti strategici, pianifica e organizza i momenti di allenamento e aguzza l'ingegno per inserire il movimento nelle tue giornate.`, "Tu sei team corsa all'alba o team corsa quando capita? Scrivilo nei commenti."),
};

// Q6 · «il regalo»: reel emozionale, pochi testi; le atmosfere (percorsi, lucine, compagnia) stanno DIETRO Daniele
// si chiude su «ritrovare il piacere di muovere il corpo» (il brief: «conservare la conclusione sul piacere di muovere il corpo»); resta fuori «Sfruttalo come tale e non come momento di frustrazione o obbligo»
const SEG6 = cut([262.94, 291.9]);
const s6 = (src: number) => fromSrc(src, SEG6);
const Q6: ReelDef = {
  id: "Q6-festa",
  title: "E se la corsa fosse un regalo che fai a te stesso?",
  cover: { kicker: KICKER, lines: ["La corsa:", "un regalo per te"], accent: "un regalo", frame: 278 },
  props: { ...base, master: master("Q6-festa"), segments: SEG6,
    elements: [
      { kind: "efesta", mode: "title", motif: "regalo", tone: "paper", at: 0, dur: 6.0, y: 0.46, hardIn: true, lines: ["E se durante le feste", "la corsa fosse un regalo"], box: "che fai a te stesso?" },
      { kind: "efesta", mode: "caps", at: 6.15, dur: 2.2, y: 0.47, lines: ["Non è"], box: "un obbligo", onAt: [0.05, 1.0] },
      { kind: "efesta", mode: "scene", variant: "percorsi", at: s6(275.23), dur: 4.34, y: 0.55, hardIn: true, hardOut: true, cut: "ytcn28/cut/Q6_scene.mov", cutFrom: s6(275.23), big: "nuovi percorsi", onAt: [2.6] },
      { kind: "efesta", mode: "scene", variant: "luci", at: s6(279.57), dur: 2.67, y: 0.47, hardIn: true, hardOut: true, cut: "ytcn28/cut/Q6_scene.mov", cutFrom: s6(275.23), big: "luci natalizie", onAt: [1.2] },
      { kind: "efesta", mode: "scene", variant: "insieme", at: s6(282.24), dur: 3.71, y: 0.47, hardIn: true, hardOut: true, cut: "ytcn28/cut/Q6_scene.mov", cutFrom: s6(275.23), big: "in compagnia", onAt: [1.3] },
      { kind: "efesta", mode: "word", at: s6(287.5), dur: 4.4, y: 0.46, small: "ritrova", big: "il piacere di correre", onAt: [0.05, 0.9] },
    ],
    sfx: [
      { at: 0.1, file: "brillantini", vol: 0.07 },
      { at: s6(275.3), file: "whoosh", vol: 0.06 },
      { at: s6(279.6), file: "ding", vol: 0.06 },
    ],
    cta: ASK("Qual è il tuo modo preferito di vivere la corsa durante le feste?", "Raccontacelo nei commenti", "In compagnia", ["Da solo", "In compagnia", "In un posto nuovo"]),
  },
  didascalia: CAP(`E se durante le feste la corsa fosse un regalo che fai a te stesso?

La corsa durante le festività non deve essere vista come un obbligo, ma come un momento per staccare, riflettere e rigenerarti.

Sfrutta il periodo natalizio per esplorare nuovi percorsi, per correre in mezzo alle luci natalizie o per fare una corsa in compagnia di amici o familiari. È il momento ideale per ritrovare il piacere di correre e di muovere il corpo.`, "Qual è il tuo modo preferito di vivere la corsa durante le feste: da solo, in compagnia o esplorando un posto nuovo? Raccontacelo nei commenti."),
};

// Q7 · «il piatto»: tolti il primo consiglio (moderare le calorie nel resto della giornata) e «il secondo consiglio che mi sento di darti è»
const SEG7 = cut([325.5, 336.45], [356.0, 374.92]);
const s7 = (src: number) => fromSrc(src, SEG7);
const Q7: ReelDef = {
  id: "Q7-cibo",
  title: "Come goderti i pasti delle feste senza perdere l'equilibrio",
  cover: { kicker: KICKER, lines: ["I pasti delle feste:", "mangia con consapevolezza"], accent: "consapevolezza", frame: 796 },
  props: { ...base, master: master("Q7-cibo"), segments: SEG7,
    elements: [
      { kind: "efesta", mode: "title", motif: "piatto", tone: "paper", at: 0, dur: 7.0, y: 0.455, hardIn: true, lines: ["Come goderti i pasti", "delle feste senza perdere"], box: "l'equilibrio" },
      { kind: "efesta", mode: "word", at: s7(334.6), dur: 1.8, y: 0.47, small: "trovare", big: "un equilibrio", onAt: [0.45, 0.8] },
      { kind: "efesta", mode: "caps", at: s7(356.0), dur: 1.99, y: 0.46, hideCaps: true, hardIn: true, small: "mangia con", lines: ["Consapevolezza"], onAt: [0.6] },
      { kind: "efesta", mode: "caps", at: s7(358.05), dur: 2.55, y: 0.48, hideCaps: true, lines: ["Gusta"], box: "senza fretta", onAt: [0.05, 1.6] },
      { kind: "efesta", mode: "word", at: s7(362.6), dur: 2.85, y: 0.5, small: "un rapporto", big: "più consapevole", onAt: [0.05, 0.9] },
      { kind: "efesta", mode: "plate", at: s7(365.95), dur: 5.3, y: 0.48, lines: ["Appoggia", "le posate"], small: "fai due respiri", onAt: [1.9, 4.0] },
      { kind: "efesta", mode: "word", at: s7(371.4), dur: 3.4, y: 0.48, small: "goditi", big: "l'atto di mangiare", onAt: [0.05, 0.8] },
    ],
    sfx: [
      { at: 0.1, file: "pop", vol: 0.08 },
      { at: s7(356.0), file: "swish", vol: 0.08 },
      { at: s7(367.9), file: "tick", vol: 0.09 },
    ],
    cta: ASK("Anche tu a tavola fai fatica a goderti il momento senza pensare a cosa dovresti mangiare?", "Se ti va, raccontacelo nei commenti", "Sì, a volte"),
  },
  didascalia: CAP(`Come goderti i pasti delle feste senza perdere l'equilibrio.

Le festività sono fatte per essere vissute con gioia e il cibo è parte della tradizione. Il segreto non è rinunciare a tutto, ma trovare un equilibrio.

Mangia con consapevolezza. Gustati ogni boccone, senza fretta: spesso la moderazione nasce da un rapporto più consapevole con ciò che mangiamo. Ogni tanto, dopo qualche boccone, appoggia le posate sul piatto. Fai due respiri, goditi l'atto di mangiare, prendendone consapevolezza.`, "Anche tu a tavola fai fatica a goderti il momento? Se ti va, raccontacelo nei commenti."),
};

// Q8 · «le due righe»: reel di posizionamento, la frase centrale occupa lo schermo
const SEG8 = cut([376.39, 404.14]);
const s8 = (src: number) => fromSrc(src, SEG8);
const Q8: ReelDef = {
  id: "Q8-mentalita",
  title: "Non sono le feste a definire la tua forma fisica",
  cover: { kicker: KICKER, lines: ["Non sono le feste:", "sono le abitudini"], accent: "le abitudini", frame: 63 },
  props: { ...base, master: master("Q8-mentalita"), segments: SEG8,
    elements: [
      { kind: "efesta", mode: "title", motif: "righe", tone: "deep", at: 0, dur: 7.0, y: 0.52, hardIn: true, lines: ["Non sono le feste", "a definire"], box: "la tua forma fisica" },
      { kind: "efesta", mode: "word", at: 7.25, dur: 1.7, y: 0.5, small: "un'occasione per", big: "abitudini sane", onAt: [0.05, 0.3] },
      { kind: "efesta", mode: "blocks", at: s8(388.93), dur: 5.96, y: 0.6, hardIn: true, hardOut: true, clip: master("Q8-mentalita"), fx: 0.5, fy: 0.25, scale: 1.0, lines: ["Non sono", "le feste."], items: ["Sono le", "abitudini", "quotidiane."], hi: "abitudini", onAt: [0.15, 2.6] },
      { kind: "efesta", mode: "word", at: s8(394.95), dur: 1.9, y: 0.51, small: "sono quelle", big: "a fare la differenza", onAt: [0.05, 0.3] },
      { kind: "efesta", mode: "scene", variant: "luci", at: s8(396.9), dur: 3.37, y: 0.46, hardIn: true, hardOut: true, cut: "ytcn28/cut/Q8_luci.mov", cutFrom: s8(396.9), big: "senza sensi di colpa", onAt: [1.7] },
      { kind: "efesta", mode: "word", at: s8(401.3), dur: 2.75, y: 0.47, small: "corsa e movimento", big: "l'equilibrio", onAt: [0.05, 1.75] },
    ],
    sfx: [
      { at: 0.1, file: "scatto", vol: 0.08 },
      { at: s8(389.0), file: "impatto", vol: 0.08 },
      { at: s8(391.55), file: "cassa", vol: 0.08 },
      { at: s8(396.95), file: "brillantini", vol: 0.06 },
    ],
    cta: ASK("Quale abitudine vuoi portare con te anche dopo le feste?", "Scrivila nei commenti", "Muovermi ogni giorno"),
  },
  didascalia: CAP(`Non sono le feste a definire la tua forma fisica.

Il vero segreto per restare in forma a Natale è nella tua mentalità. Vedi questo periodo come un'occasione per consolidare abitudini sane.

E ricorda: non sono le feste a farti ingrassare, sono le abitudini quotidiane che coltivi tutto l'anno. Sono quelle a fare la differenza. Concediti qualche piacere senza sensi di colpa: la corsa e il movimento ti aiuteranno a mantenere l'equilibrio.`, "Quale abitudine vuoi portare con te anche dopo le feste? Scrivila nei commenti."),
};

// Q9 · «i due cerchi e l'anno»: via la domanda introduttiva (la fa il titolo), si parte da «Restare in forma…»
const SEG9 = cut([404.41, 427.71]);
const s9 = (src: number) => fromSrc(src, SEG9);
const Q9: ReelDef = {
  id: "Q9-epifania",
  title: "Come vivere le feste senza rinunciare al piacere e al benessere",
  cover: { kicker: KICKER, lines: ["In forma a Natale", "senza rinunce"], accent: "senza rinunce", frame: 306 },
  props: { ...base, master: master("Q9-epifania"), segments: SEG9,
    elements: [
      { kind: "efesta", mode: "title", motif: "anno", tone: "paper", at: 0, dur: 6.17, y: 0.46, hardIn: true, hardOut: true, lines: ["Come vivere le feste", "senza rinunciare al piacere"], box: "e al benessere?" },
      { kind: "efesta", mode: "venn", at: s9(410.58), dur: 3.54, y: 0.46, hardIn: true, a: "Benessere", b: "Convivialità", big: "Equilibrio", onAt: [1.4, 0.75] },
      { kind: "efesta", mode: "word", at: s9(414.9), dur: 3.7, y: 0.5, small: "la corsa come alleata", big: "senza compromessi", onAt: [0.05, 2.7] },
      { kind: "efesta", mode: "year", at: s9(421.0), dur: 6.6, y: 0.52, a: "da Natale all'Epifania", b: "dall'Epifania a Natale", onAt: [1.15, 4.95] },
    ],
    sfx: [
      { at: 0.1, file: "pop", vol: 0.08 },
      { at: s9(411.3), file: "ding", vol: 0.06 },
      { at: s9(425.95), file: "click", vol: 0.09 },
    ],
    cta: ASK("Qual è la cosa a cui non vuoi rinunciare durante le feste?", "Scrivilo nei commenti", "La corsa", ["Corsa", "Convivialità", "Tempo per te"]),
  },
  didascalia: CAP(`Come vivere le feste senza rinunciare al piacere e al benessere?

Restare in forma durante il periodo natalizio non significa rinunciare al piacere del cibo o alle tradizioni, ma trovare un equilibrio tra benessere e convivialità. Con la corsa come alleata potrai goderti ogni momento senza compromessi.

Dopotutto, come dice un famoso detto, non è ciò che fai da Natale all'Epifania a fare la differenza, ma ciò che fai dall'Epifania a Natale.`, "Qual è la cosa a cui non vuoi rinunciare durante le feste: corsa, convivialità o tempo per te? Scrivilo nei commenti."),
};

void [s1, s2, s3, s4, s5, s6, s7, s8, s9, CAP, COACH, CTA_COACH, PAROLA];

export const REELS28: ReelDef[] = [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9];
