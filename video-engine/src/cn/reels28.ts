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
const CAPS: Record<number, string> = { 216640: " Se", 376620: " Il" };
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
  ctaLead: -0.1,
  capQuiet: true,
  look: "pro" as const,
  font2: "serif" as const,
};
const KICKER = "In forma a Natale";
const PAROLA = "FESTE";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #natale #benessere`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA_COACH = (title: string) => ({ word: PAROLA, title });

// Q1 · la corsa prima del pasto: 30-40 minuti a ritmo rigenerante (0:40-0:54 + 1:01-1:25)
const SEG1 = cut([40.8, 54.27], [61.48, 85.12]);
const s1 = (src: number) => fromSrc(src, SEG1);
const Q1: ReelDef = {
  id: "Q1-prima",
  title: "Corri prima del pranzo delle feste",
  cover: { kicker: KICKER, lines: ["Corri prima", "del pranzo delle feste"], accent: "Corri prima", frame: 290 },
  props: { ...base, master: master("Q1-prima"), segments: SEG1,
    elements: [
      // aggancio (ripete il parlato: sottotitoli spenti)
      { kind: "power", at: 0, dur: 2.6, y: 0.5, hideCaps: true, a: "Il movimento", mid: "uno strumento", b: "Potentissimo", cues: ["movimento", "potentissimo"] },
      { kind: "balance", at: s1(43.5), dur: 2.65, y: 0.5, small: "mantiene il corpo in", big: "Equilibrio", cues: ["equilibrio"] },
      { kind: "chip", at: s1(47.3), dur: 2.1, y: 0.5, big: "Opportunità unica", cues: ["un'opportunità"] },
      { kind: "swap3", at: s1(49.5), dur: 4.65, y: 0.56, items: ["Resetta il corpo", "Pronto per le feste"], cues: ["resettare", "prepararlo"] },
      // secondo pezzo (dallo stacco di 1:01): il titolo del consiglio, poi i numeri
      { kind: "hilite", at: s1(61.5), dur: 1.5, y: 0.56, hideCaps: true, b: "Correre prima del pasto", hiAt: 0.5, ltr: true },
      { kind: "plate", at: s1(63.5), dur: 2.4, y: 0.5, small: "prima di un", big: "Gran pranzo", cues: ["pranzo"] },
      { kind: "soft2", at: s1(67.3), dur: 4.1, y: 0.55, lines: ["il corpo accoglie", "meglio le calorie"], lime: "calorie", cues: ["corpo", "meglio"] },
      { kind: "burst", at: s1(71.8), dur: 5.0, y: 0.5, small: "non serve una corsa intensa", big: "30-40 min", tail: "a ritmo rigenerante", cues: ["serve", "30-40", "ritmo"] },
      { kind: "cogs", at: s1(77.0), dur: 3.8, y: 0.48, small: "", big: "Metabolismo attivo", cues: ["attivare"] },
      { kind: "uparrow", at: s1(81.6), dur: 3.4, y: 0.5, small: "ancora meglio", big: "Un'ora sulle gambe", cues: ["un'ora"] },
    ],
    zooms: [{ at: s1(65.95), dur: 1.3, scale: 1.07 }],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s1(47.3), word: "un'opportunità", file: "click", vol: 0.1 },
      { at: s1(49.5), word: "resettare", file: "tick", vol: 0.09 },
      { at: s1(61.55), file: "zip", vol: 0.07 },
      { at: s1(63.5), word: "pranzo", file: "ding", vol: 0.07 },
      { at: s1(71.8), word: "30-40", file: "impatto", vol: 0.07 },
      { at: s1(81.6), word: "un'ora", file: "blip", vol: 0.08 },
    ],
    cta: CTA_COACH("Vuoi restare in forma durante le feste?"),
  },
  didascalia: CAP(`Il movimento è uno strumento potentissimo per mantenere il corpo in equilibrio. La corsa in particolare offre un'opportunità unica per resettare il corpo e prepararlo agli stravizi delle feste.

Correre prima del pasto: prima di un pranzo importante, una corsa può aiutarti a predisporre il corpo ad accogliere meglio le calorie del pasto. Non serve fare una corsa intensa: 30-40 minuti a ritmo rigenerante saranno sufficienti per attivare il metabolismo senza stressarlo.

E se riesci a organizzarti per stare un'ora sulle gambe, ancora meglio.`, COACH("Vuoi restare in forma durante le feste?")),
};

// Q2 · la corsa dopo un pasto abbondante: non una punizione, un modo per riattivare il corpo (1:30-1:57)
const SEG2 = cut([90.1, 117.08]);
const s2 = (src: number) => fromSrc(src, SEG2);
const Q2: ReelDef = {
  id: "Q2-dopo",
  title: "Una corsa leggera dopo il pranzo delle feste",
  cover: { kicker: KICKER, lines: ["Una corsa leggera", "dopo il pranzo"], accent: "dopo il pranzo", frame: 226 },
  props: { ...base, master: master("Q2-dopo"), segments: SEG2,
    elements: [
      // aggancio (ripete il parlato: sottotitoli spenti)
      { kind: "kick", at: 0.05, dur: 1.5, y: 0.52, hideCaps: true, small: "dopo un", a: "Pasto", b: "abbondante" },
      { kind: "minus2", at: s2(91.75), dur: 3.15, y: 0.5, items: ["Ore seduto", "Inattivo"], cues: ["seduto", "inattivo"] },
      { kind: "hilite", at: s2(95.08), dur: 1.78, y: 0.56, b: "Una corsa leggera", hiAt: 0.7, ltr: true },
      { kind: "xlist", at: s2(97.0), dur: 4.9, y: 0.5, mode: "check", size: 88, items: ["Smaltire tossine", "Riattivare il corpo", "Circolazione"], cues: ["smaltire", "riattivare", "circolazione"] },
      { kind: "notbut", at: s2(102.1), dur: 5.9, y: 0.5, small: "la corsa", a: "Una punizione", b: "Un detox", cues: ["punizione", "detossificare"] },
      { kind: "charge", at: s2(108.3), dur: 3.6, y: 0.5, a: "Già dopo la corsa", b: "Più energico", cues: ["già", "energico"] },
      { kind: "soft2", at: s2(114.2), dur: 3.2, y: 0.5, lines: ["molto utile", "e appagante"], lime: "appagante", cues: ["molto", "utile"] },
    ],
    zooms: [{ at: s2(112.0), dur: 1.8, scale: 1.07 }],
    sfx: [
      { at: 0.1, file: "impatto", vol: 0.07 },
      { at: s2(91.75), word: "seduto", file: "tick", vol: 0.09 },
      { at: s2(95.78), file: "zip", vol: 0.07 },
      { at: s2(97.0), word: "smaltire", file: "click", vol: 0.1 },
      { at: s2(102.1), word: "punizione", file: "scatto", vol: 0.08 },
      { at: s2(108.3), word: "energico", file: "blip", vol: 0.08 },
      { at: s2(114.2), word: "molto", file: "pop", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi sentirti più energico?"),
  },
  didascalia: CAP(`Dopo un pasto abbondante, dopo aver passato diverse ore seduto o inattivo, una corsa, anche leggera, ti aiuterà a smaltire tossine e a riattivare il corpo e la circolazione.

Non pensare alla corsa come a una punizione per ciò che hai mangiato, ma come un modo per detossificare il corpo e sentirti, già dopo la corsa, un po' più energico.

Non sarà facile correre dopo un pasto impegnativo ma, credimi, sarà molto utile e appagante.`, COACH("Vuoi sentirti più energico anche durante le feste?")),
};

// Q3 · la camminata dopo il pasto: picchi glicemici, digestione, pesantezza (1:57-2:36)
const SEG3 = cut([117.34, 156.76]);
const s3 = (src: number) => fromSrc(src, SEG3);
const Q3: ReelDef = {
  id: "Q3-camminata",
  title: "20 minuti di cammino dopo aver mangiato",
  cover: { kicker: KICKER, lines: ["20 minuti di cammino", "dopo aver mangiato"], accent: "20 minuti", frame: 362 },
  props: { ...base, master: master("Q3-camminata"), segments: SEG3,
    elements: [
      // aggancio (ripete il parlato: sottotitoli spenti)
      { kind: "slab", at: 0, dur: 2.6, y: 0.5, hideCaps: true, small: "oltre alla corsa", big: "Un altro", big2: "strumento", cues: ["oltre", "altro"] },
      { kind: "power", at: s3(120.9), dur: 2.15, y: 0.5, a: "Utile", mid: "e", b: "Potente", cues: ["utile", "potente"] },
      { kind: "sparkle", at: s3(123.2), dur: 3.3, y: 0.5, small: "e questo è", big: "La camminata", cues: ["è", "camminata"] },
      { kind: "droop", at: s3(128.6), dur: 2.9, y: 0.5, a: "Tentato", small: "dal", b: "Divano", cues: ["tentato", "dal", "divano"] },
      { kind: "burst", at: s3(132.2), dur: 2.3, y: 0.5, small: "una breve camminata", big: "Fa miracoli", cues: ["breve", "fare"] },
      { kind: "circled", at: s3(134.65), dur: 2.45, y: 0.5, small: "cammina solo", big: "20 minuti", ring: "20 minuti", cues: ["20"] },
      { kind: "swap3", at: s3(137.2), dur: 7.4, y: 0.56, items: ["Meno picchi glicemici", "Digestione migliore", "Niente pesantezza"], cues: ["ridurre", "migliorare", "evitare"] },
      { kind: "plusburst", at: s3(145.5), dur: 3.6, y: 0.5, small: "regalati", big: "45 minuti", cues: ["regalassi", "45"] },
      { kind: "trend", at: s3(149.3), dur: 3.9, y: 0.48, small: "un piccolo sforzo", big: "Giornata migliore", cues: ["piccolo", "goderti"] },
      { kind: "hilite", at: s3(154.3), dur: 2.75, y: 0.56, b: "Senza sensi di colpa", hiAt: 1.1, ltr: true },
    ],
    zooms: [{ at: s3(126.9), dur: 1.6, scale: 1.07 }],
    sfx: [
      { at: s3(120.9), word: "utile", file: "impatto", vol: 0.07 },
      { at: s3(123.2), word: "camminata", file: "brillantini", vol: 0.06 },
      { at: s3(128.6), word: "tentato", file: "blip", vol: 0.08 },
      { at: s3(134.65), word: "20", file: "tick", vol: 0.09 },
      { at: s3(137.2), word: "ridurre", file: "click", vol: 0.1 },
      { at: s3(145.5), word: "45", file: "pop", vol: 0.09 },
      { at: s3(155.4), file: "zip", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi muoverti meglio ogni giorno?"),
  },
  didascalia: CAP(`Oltre alla corsa c'è un altro strumento che ci viene in soccorso, molto utile e potente: la camminata. La camminata dopo il pasto, ad esempio.

Anche se dopo un pranzo abbondante potresti sentirti tentato dal divano e non vuoi andare a correre, una breve camminata può fare miracoli. Solo 20 minuti di cammino dopo aver mangiato possono ridurre i picchi glicemici, migliorare la digestione ed evitare quella fastidiosa sensazione di pesantezza.

Pensa se ti regalassi una camminata di 45 minuti o un'ora: un piccolo sforzo che ti permetterà di goderti al meglio il resto della giornata, sentendoti meglio e senza sensi di colpa.`, COACH("Vuoi imparare a muoverti nel modo giusto?")),
};

// Q4 · pianificare gli allenamenti: almeno 2-3 uscite a settimana, anche spezzate (2:45-3:36)
const SEG4 = cut([165.55, 216.46]);
const s4 = (src: number) => fromSrc(src, SEG4);
const Q4: ReelDef = {
  id: "Q4-pianifica",
  title: "Pianifica i tuoi allenamenti durante le feste",
  cover: { kicker: KICKER, lines: ["Feste: pianifica", "i tuoi allenamenti"], accent: "pianifica", frame: 1342 },
  props: { ...base, master: master("Q4-pianifica"), segments: SEG4,
    elements: [
      // aggancio: la routine che va in frantumi
      { kind: "glitch", at: 0, dur: 4.1, y: 0.5, small: "durante le feste la routine", big: "In frantumi", cues: ["durante", "frantumi"] },
      { kind: "week", at: s4(171.4), dur: 3.95, y: 0.5, big: "Pianifica in anticipo", tail: "I tuoi allenamenti", cues: ["pianificare", "tuoi"] },
      { kind: "hilite", at: s4(178.7), dur: 2.4, y: 0.56, b: "Non far saltare tutto", hiAt: 0.9, ltr: true },
      { kind: "kin3", at: s4(183.0), dur: 5.6, y: 0.5, small: "almeno 2-3 uscite a settimana", items: ["Corsa", "Camminata", "Corsa-camminata"], cues: ["corsa", "camminata", "corsa-camminata"] },
      { kind: "stampok", at: s4(188.75), dur: 1.95, y: 0.5, small: "per rimanere", big: "Attivo", cues: ["rimanere", "attivo"] },
      { kind: "steady", at: s4(191.9), dur: 4.9, y: 0.49, a: "Non perdi il ritmo", b: "e non ti lasci andare", cues: ["ritmo", "lasciarsi"] },
      { kind: "resize", at: s4(203.3), dur: 2.3, y: 0.5, small: "prediligi", big: "Allenamenti brevi", cues: ["prediligi", "allenamenti"] },
      { kind: "swap3", at: s4(207.6), dur: 4.2, y: 0.56, items: ["2 sessioni da 30 min", "3 sessioni da 20 min"], cues: ["due", "tre"] },
      { kind: "plus", at: s4(213.4), dur: 3.3, y: 0.5, small: "serve", a: "Voglia", b: "Disciplina", cues: ["voglia", "e", "disciplina"] },
    ],
    zooms: [{ at: s4(175.6), dur: 2.0, scale: 1.07 }, { at: s4(197.0), dur: 2.2, scale: 1.07 }],
    sfx: [
      { at: 0.05, word: "frantumi", file: "glitch", vol: 0.06 },
      { at: s4(171.4), word: "pianificare", file: "click", vol: 0.1 },
      { at: s4(179.6), file: "zip", vol: 0.07 },
      { at: s4(183.0), word: "corsa", file: "pop", vol: 0.09 },
      { at: s4(191.9), word: "ritmo", file: "tick", vol: 0.09 },
      { at: s4(207.6), word: "due", file: "scatto", vol: 0.08 },
      { at: s4(213.4), word: "disciplina", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi un piano di corsa su misura?"),
  },
  didascalia: CAP(`Durante le feste la routine può facilmente andare in frantumi. Ecco perché è ancora più importante organizzarsi e pianificare in anticipo i tuoi allenamenti.

Anche se non riesci a mantenere il tuo programma abituale, non devi far saltare tutto. Datti come obiettivo di mantenere almeno 2-3 uscite di corsa, di camminata o di corsa-camminata a settimana per rimanere attivo: è fondamentale per non perdere il ritmo e per evitare di lasciarti andare.

Se proprio non riesci a dedicarti un'ora per te, prediligi allenamenti più brevi. Potresti addirittura spezzare l'allenamento in due sessioni da 30 minuti o in tre da 20 minuti.

Le strategie ci sono: serve la voglia e la disciplina per metterle in pratica.`, COACH("Vuoi un piano di corsa su misura per te?")),
};

// Q5 · niente tempo durante le feste: allenarsi al mattino presto, niente più scuse (3:36-4:21)
const SEG5 = cut([216.65, 260.9]);
const s5 = (src: number) => fromSrc(src, SEG5);
const Q5: ReelDef = {
  id: "Q5-sveglia",
  title: "Non hai tempo? Metti la sveglia presto",
  cover: { kicker: KICKER, lines: ["Non hai tempo?", "Metti la sveglia presto"], accent: "sveglia presto", frame: 398 },
  props: { ...base, master: master("Q5-sveglia"), segments: SEG5,
    elements: [
      // aggancio: la domanda che il reel risolve
      { kind: "ask", at: 0, dur: 3.4, y: 0.5, small: "durante la giornata", big: "Niente tempo?" },
      { kind: "alarm", at: s5(220.2), dur: 3.9, y: 0.5, small: "metti la", big: "Sveglia", tail: "Presto", cues: ["presto"] },
      { kind: "dawn", at: s5(224.5), dur: 2.05, y: 0.5, a: "Al mattino", b: "presto", cues: ["mattino", "presto"] },
      { kind: "plus", at: s5(226.7), dur: 3.8, y: 0.5, small: "prima che inizino", a: "Attività festive", b: "Momenti conviviali", cues: ["attività", "e", "momenti"] },
      { kind: "seal", at: s5(231.4), dur: 2.95, y: 0.5, a: "Costanza", b: "Disciplina", cues: ["costanza", "disciplina"] },
      { kind: "hilite", at: s5(234.5), dur: 2.6, y: 0.56, b: "Non hai più scuse", hiAt: 0.5, ltr: true },
      { kind: "charge", at: s5(237.9), dur: 3.5, y: 0.5, a: "Muovi il corpo", b: "Fatti del bene", cues: ["muovere", "farti"] },
      { kind: "duetto", at: s5(241.9), dur: 3.2, y: 0.48, small: "strumenti strategici", a: "Corsa", b: "Camminata", cues: ["corsa", "camminata"] },
      { kind: "xlist", at: s5(245.3), dur: 7.6, y: 0.5, mode: "check", size: 88, items: ["Pianifica", "Organizza", "Aguzza l'ingegno"], cues: ["pianifica", "organizza", "aguzza"] },
      // ultimo secondo: primo piano stretto (mento a 0,55): una riga sola, in basso
      { kind: "hilite", at: s5(258.4), dur: 2.75, y: 0.575, b: "Il tempo ce l'hai", hiAt: 0.8, ltr: true },
    ],
    zooms: [{ at: s5(253.2), dur: 2.4, scale: 1.07 }],
    sfx: [
      { at: s5(220.2), word: "presto", file: "ding", vol: 0.07 },
      { at: s5(224.5), word: "mattino", file: "brillantini", vol: 0.06 },
      { at: s5(226.7), word: "attività", file: "pop", vol: 0.09 },
      { at: s5(231.4), word: "costanza", file: "scatto", vol: 0.08 },
      { at: s5(235.0), file: "zip", vol: 0.07 },
      { at: s5(245.3), word: "pianifica", file: "click", vol: 0.1 },
      { at: s5(259.2), file: "tick", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi trovare il tempo per correre?"),
  },
  didascalia: CAP(`Se proprio pensi di non riuscire a trovare il tempo durante la giornata, allora metti la sveglia presto e sfrutta le prime ore del giorno.

Allenarsi al mattino presto, prima che inizino le attività festive e i momenti conviviali, ti permetterà di mantenere la costanza e la disciplina.

Ora non hai più scuse per saltare gli allenamenti, e non hai più scuse per non muovere il tuo corpo e farti del bene durante le feste. Usa la corsa e la camminata come strumenti strategici, pianifica e organizza i momenti di allenamento, e aguzza l'ingegno per inserire il movimento nelle tue giornate.

Il tempo ce l'hai eccome, credimi.`, COACH("Vuoi trovare il tempo per correre, anche durante le feste?")),
};

// Q6 · la corsa come momento di festa: nuovi percorsi, luci natalizie, compagnia (4:23-4:57)
const SEG6 = cut([262.94, 296.92]);
const s6 = (src: number) => fromSrc(src, SEG6);
const Q6: ReelDef = {
  id: "Q6-festa",
  title: "Trasforma la corsa in un momento di festa",
  cover: { kicker: KICKER, lines: ["Trasforma la corsa", "in un momento di festa"], accent: "festa", frame: 562 },
  props: { ...base, master: master("Q6-festa"), segments: SEG6,
    elements: [
      // aggancio (ripete il parlato: sottotitoli spenti)
      { kind: "slab", at: 0, dur: 3.95, y: 0.5, hideCaps: true, small: "la corsa e il movimento", big: "Un momento", big2: "di festa", cues: ["trasformare", "momento"] },
      { kind: "notbut", at: s6(268.3), dur: 3.8, y: 0.5, small: "la corsa durante le feste", a: "Un obbligo", b: "Un momento tuo", cues: ["obbligo", "ma"] },
      { kind: "kin3", at: s6(272.22), dur: 3.2, y: 0.5, small: "un momento per", items: ["Staccare", "Riflettere", "Rigenerarti"], cues: ["staccare", "riflettere", "rigenerarti"] },
      { kind: "route", at: s6(277.5), dur: 2.0, y: 0.5, small: "esplora", big: "Nuovi percorsi", lime: "percorsi", cues: ["nuovi"] },
      { kind: "sparkle", at: s6(279.65), dur: 2.7, y: 0.5, small: "corri in mezzo alle", big: "Luci natalizie", cues: ["mezzo", "luci"] },
      { kind: "halves", at: s6(282.5), dur: 3.6, y: 0.5, small: "una corsa in compagnia di", a: "Amici", b: "Familiari", cues: ["compagnia", "amici", "familiari"] },
      { kind: "plus", at: s6(287.4), dur: 4.8, y: 0.5, small: "ritrova il piacere di", a: "Correre", b: "Muovere il corpo", cues: ["correre", "per", "muovere"] },
      { kind: "press", at: s6(293.6), dur: 3.5, y: 0.5, small: "non un momento di", big: "Frustrazione", cues: ["frustrazione"] },
    ],
    zooms: [{ at: s6(275.45), dur: 1.9, scale: 1.07 }],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s6(268.3), word: "obbligo", file: "scatto", vol: 0.08 },
      { at: s6(272.22), word: "staccare", file: "pop", vol: 0.09 },
      { at: s6(277.5), word: "nuovi", file: "whoosh", vol: 0.06 },
      { at: s6(279.65), word: "luci", file: "brillantini", vol: 0.06 },
      { at: s6(282.5), word: "amici", file: "click", vol: 0.1 },
      { at: s6(287.4), word: "correre", file: "tick", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi ritrovare il piacere di correre?"),
  },
  didascalia: CAP(`Trasforma la corsa e il movimento in un momento di festa.

La corsa durante le festività non deve essere vista come un obbligo, ma come un momento per staccare, riflettere e rigenerarti. Sfrutta il periodo natalizio per esplorare nuovi percorsi, per correre in mezzo alle luci natalizie o per fare una corsa in compagnia di amici o familiari.

Questo è il momento ideale per ritrovare il piacere di correre, per ritrovare il piacere di muovere il corpo. Sfruttalo come tale, e non come momento di frustrazione o obbligo.`, COACH("Vuoi ritrovare il piacere di correre?")),
};

// Q7 · il cibo delle feste: scegli i tuoi sgarri e mangia con consapevolezza (5:25-6:15)
const SEG7 = cut([325.5, 374.92]);
const s7 = (src: number) => fromSrc(src, SEG7);
const Q7: ReelDef = {
  id: "Q7-cibo",
  title: "Cibo delle feste: due consigli",
  cover: { kicker: KICKER, lines: ["Cibo delle feste:", "due consigli"], accent: "due consigli", frame: 1392 },
  props: { ...base, master: master("Q7-cibo"), segments: SEG7,
    elements: [
      // aggancio: il tema del reel
      { kind: "ask", at: 0, dur: 2.6, y: 0.5, small: "il cibo delle feste", big: "Come fare?" },
      { kind: "chip", at: s7(328.9), dur: 2.5, y: 0.5, big: "Il cibo", small: "parte della tradizione", cues: ["cibo", "parte"] },
      { kind: "notbut", at: s7(331.7), dur: 4.8, y: 0.5, small: "il segreto", a: "Rinunciare", b: "Equilibrio", cues: ["rinunciare", "trovare"] },
      { kind: "hook5", at: s7(337.85), dur: 1.52, y: 0.5, num: 2, big: "Consigli", cues: ["due"] },
      { kind: "stepn", at: s7(339.5), dur: 2.25, y: 0.5, n: 1, of: 2, lines: ["Scegli", "i tuoi sgarri"], cues: ["scegli", "tuoi"] },
      { kind: "sliderdown", at: s7(343.3), dur: 3.3, y: 0.5, big: "Calorie", small: "nel resto della giornata", cues: ["modera", "calorie"] },
      { kind: "swap3", at: s7(347.3), dur: 5.2, y: 0.56, items: ["Colazione leggera", "Cena più sobria", "Pranzo bilanciato"], cues: ["colazione", "cena", "bilanciare"] },
      { kind: "stepn", at: s7(355.3), dur: 2.6, y: 0.5, n: 2, of: 2, lines: ["Mangia con", "consapevolezza"], cues: ["mangia", "consapevolezza"] },
      { kind: "hilite", at: s7(358.2), dur: 2.55, y: 0.56, b: "Senza fretta", hiAt: 1.5, ltr: true },
      { kind: "soft2", at: s7(361.0), dur: 4.4, y: 0.5, lines: ["moderazione è", "consapevolezza"], lime: "consapevolezza", cues: ["moderazione", "rapporto"] },
      { kind: "kin3", at: s7(365.9), dur: 7.0, y: 0.5, small: "ogni tanto", items: ["Appoggia le posate", "Fai due respiri", "Goditi il cibo"], cues: ["appoggia", "fai", "goditi"] },
    ],
    zooms: [{ at: s7(341.6), dur: 1.6, scale: 1.07 }],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s7(331.7), word: "rinunciare", file: "scatto", vol: 0.08 },
      { at: s7(337.85), word: "due", file: "impatto", vol: 0.07 },
      { at: s7(339.5), word: "scegli", file: "pop", vol: 0.09 },
      { at: s7(347.3), word: "colazione", file: "click", vol: 0.1 },
      { at: s7(355.3), word: "mangia", file: "ding", vol: 0.07 },
      { at: s7(365.9), word: "appoggia", file: "tick", vol: 0.09 },
    ],
    cta: CTA_COACH("Vuoi trovare il tuo equilibrio?"),
  },
  didascalia: CAP(`Le festività sono fatte per essere vissute con gioia, e il cibo è parte della tradizione. Il segreto, a mio avviso, non è rinunciare a tutto, ma trovare un equilibrio. Due consigli.

Il primo: scegli i tuoi sgarri. Se sai che ci sarà un grande pranzo, modera l'assunzione di calorie nel resto della giornata: una colazione leggera e una cena più sobria possono bilanciare l'abbondanza del pranzo.

Il secondo: mangia con consapevolezza. Gustati ogni boccone, senza fretta. Spesso la moderazione nasce da un rapporto più consapevole con ciò che mangiamo. Ogni tanto, dopo qualche boccone, appoggia le posate sul piatto, fai due respiri e goditi l'atto di mangiare.`, COACH("Vuoi trovare il tuo equilibrio tra corsa e vita di tutti i giorni?")),
};

// Q8 · il vero segreto è nella mentalità: contano le abitudini di tutto l'anno (6:16-6:44)
const SEG8 = cut([376.39, 404.14]);
const s8 = (src: number) => fromSrc(src, SEG8);
const Q8: ReelDef = {
  id: "Q8-mentalita",
  title: "Non sono le feste a farti ingrassare",
  cover: { kicker: KICKER, lines: ["Non sono le feste", "a farti ingrassare"], accent: "le feste", frame: 116 },
  props: { ...base, master: master("Q8-mentalita"), segments: SEG8,
    elements: [
      // aggancio (ripete il parlato: sottotitoli spenti)
      { kind: "slab", at: 0, dur: 2.75, y: 0.5, hideCaps: true, small: "il vero segreto", big: "In forma", big2: "a Natale", cues: ["vero", "forma"] },
      { kind: "sparkle", at: s8(379.25), dur: 2.2, y: 0.5, small: "è nella tua", big: "Mentalità", cues: ["tua", "mentalità"] },
      { kind: "seal", at: s8(381.6), dur: 3.5, y: 0.5, a: "Un'occasione", b: "Abitudini sane", cues: ["un'occasione", "abitudini"] },
      { kind: "glitch", at: s8(385.3), dur: 3.0, y: 0.5, small: "non una battaglia contro", big: "I chili in più", cues: ["battaglia", "chili"] },
      { kind: "notbut", at: s8(388.9), dur: 5.7, y: 0.5, small: "a farti ingrassare", a: "Le feste", b: "Le abitudini", cues: ["feste", "abitudini"] },
      { kind: "hilite", at: s8(394.8), dur: 2.0, y: 0.56, b: "Fanno la differenza", hiAt: 1.0, ltr: true },
      { kind: "soft2", at: s8(396.95), dur: 2.95, y: 0.5, lines: ["concediti", "qualche piacere"], lime: "piacere", cues: ["concediti", "qualche"] },
      { kind: "balance", at: s8(400.5), dur: 3.9, y: 0.5, small: "corsa e movimento", big: "Equilibrio", cues: ["mantenere"] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "swish", vol: 0.09 },
      { at: s8(379.25), word: "mentalità", file: "brillantini", vol: 0.06 },
      { at: s8(381.6), word: "un'occasione", file: "scatto", vol: 0.08 },
      { at: s8(385.3), word: "battaglia", file: "glitch", vol: 0.06 },
      { at: s8(388.9), word: "feste", file: "click", vol: 0.1 },
      { at: s8(395.8), file: "zip", vol: 0.07 },
      { at: s8(400.5), word: "mantenere", file: "ding", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi costruire abitudini sane?"),
  },
  didascalia: CAP(`Il vero segreto per restare in forma a Natale è nella tua mentalità. Vedi questo periodo come un'occasione per consolidare abitudini sane, non come una battaglia contro i chili in più.

E ricorda: non sono le feste a farti ingrassare, sono le abitudini quotidiane che coltivi tutto l'anno. Sono quelle a fare la differenza.

Concediti qualche piacere senza sensi di colpa: la corsa e il movimento ti aiuteranno a mantenere l'equilibrio.`, COACH("Vuoi costruire abitudini sane che durano tutto l'anno?")),
};

// Q9 · apertura del video + chiusura: equilibrio tra benessere e convivialità, il detto dell'Epifania (0:00-0:14 + 6:44-7:07)
const SEG9 = cut([0.1, 14.02], [404.41, 427.71]);
const s9 = (src: number) => fromSrc(src, SEG9);
const Q9: ReelDef = {
  id: "Q9-epifania",
  title: "In forma a Natale, senza rinunce",
  cover: { kicker: KICKER, lines: ["In forma a Natale", "senza rinunce"], accent: "senza rinunce", frame: 372 },
  props: { ...base, master: master("Q9-epifania"), segments: SEG9,
    elements: [
      // aggancio: la domanda del video scritta nella barra di ricerca
      { kind: "searchbar", at: 0, dur: 3.0, y: 0.5, text: "Feste in forma", sub: "come fare?", hi: "come fare?", subAt: 1.5, hiAt: 1.9, cps: 13 },
      { kind: "plus", at: s9(3.3), dur: 3.3, y: 0.5, small: "senza compromettere", a: "Forma fisica", b: "Salute", cues: ["forma", "e", "salute"] },
      { kind: "bump3", at: s9(8.2), dur: 3.6, y: 0.5, items: ["Cene", "Dolci"], cues: ["cene", "dolci"] },
      // 11,8-13,9 s: primo piano stretto (mento a 0,56): una parola sola, in basso
      { kind: "typeback", at: s9(11.95), dur: 1.95, y: 0.6, text: "Tentazioni" },
      // secondo pezzo (6:44): la risposta e il detto
      { kind: "xlist", at: s9(406.9), dur: 3.8, y: 0.5, mode: "strike", size: 94, title: "Senza rinunciare a", items: ["Cibo", "Tradizioni"], cues: ["cibo", "tradizioni"] },
      { kind: "duetto", at: s9(410.9), dur: 3.3, y: 0.48, small: "un equilibrio tra", a: "Benessere", b: "Convivialità", cues: ["benessere", "convivialità"] },
      { kind: "seal", at: s9(414.35), dur: 2.2, y: 0.5, a: "La corsa", b: "Tua alleata", cues: ["corsa", "alleata"] },
      { kind: "hilite", at: s9(416.7), dur: 2.3, y: 0.56, b: "Senza compromessi", hiAt: 1.15, ltr: true },
      { kind: "rewrite", at: s9(421.3), dur: 6.38, y: 0.5, small: "fa la differenza", a: ["da Natale", "all'Epifania"], b: ["dall'Epifania", "a Natale"], cues: ["da", "all'epifania", "fai", "dall'epifania"] },
    ],
    zooms: [{ at: s9(6.65), dur: 1.4, scale: 1.07 }, { at: s9(419.05), dur: 1.6, scale: 1.07 }],
    sfx: [
      { at: 0.05, file: "tastiera", vol: 0.07 },
      { at: s9(3.3), word: "forma", file: "pop", vol: 0.09 },
      { at: s9(8.2), word: "cene", file: "tick", vol: 0.09 },
      { at: s9(406.9), word: "cibo", file: "scatto", vol: 0.08 },
      { at: s9(410.9), word: "benessere", file: "click", vol: 0.1 },
      { at: s9(417.85), file: "zip", vol: 0.07 },
      { at: s9(421.3), word: "dall'epifania", file: "impatto", vol: 0.07 },
    ],
    cta: CTA_COACH("Vuoi iniziare l'anno correndo bene?"),
  },
  didascalia: CAP(`Come fare per vivere appieno il periodo natalizio senza compromettere forma fisica e salute? Come si può superare il momento dell'anno in cui le cene si moltiplicano, i dolci abbondano e sembra impossibile resistere alle tentazioni?

Restare in forma durante il periodo natalizio non significa rinunciare al piacere del cibo o alle tradizioni, ma trovare un equilibrio tra benessere e convivialità. Con la corsa come alleata potrai goderti ogni momento senza compromessi.

Dopotutto, come dice un famoso detto, non è ciò che fai da Natale all'Epifania a fare la differenza, ma ciò che fai dall'Epifania a Natale.`, COACH("Vuoi iniziare il nuovo anno correndo nel modo giusto?")),
};
void [s1, s2, s3, s4, s5, s6, s7, s8, s9, CAP, COACH];

export const REELS28: ReelDef[] = [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9];
