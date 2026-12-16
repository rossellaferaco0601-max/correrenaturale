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
const SEG1 = cut([46.3, 94.21], [96.64, 102.05]);
const s1 = (src: number) => fromSrc(src, SEG1);
// v2 (16/12, secondo giro) «dal grigio al colore»: via l'introduzione e «Eh sì, tutto legale»; due mondi: l'umore (sportwatch) e il meccanismo (dentro il corpo)
const N1: ReelDef = {
  id: "N1-felice",
  title: "Corri 30 minuti e sei più felice",
  cover: { kicker: KICKER, lines: ["Corri 30 minuti", "e sei più felice"], accent: "più felice", frame: 129 },
  props: {
    ...base,
    master: master("N1-felice"),
    segments: SEG1,
    elements: [
      { kind: "ewatch", at: 0, dur: 7.3333, y: 0.5, lines: ["30 minuti di corsa", "possono cambiare"], box: "il tuo umore?", answer: "Sì: benessere", hardOut: true, onAt: [4.2, 5.9] },
      // 11,6-15,8 s: primo piano con il mento basso (0,55), niente grafiche
      { kind: "etiles", at: 16.0, dur: 6.0, y: 0.5, tiles: [{ label: "Velocità", viz: "bars", from: 5, to: 1, lines: ["Camminata"] }, { label: "Umore", viz: "trend", lines: ["Migliora"] }], onAt: [0.15, 3.85] },
      { kind: "elab", at: 24.4, dur: 4.6, y: 0.5, draw: "chain", big: "Endorfine", sub: "sensazione di benessere", cut: "ytcn31/cut/N1_endorfine.mov", cutFrom: 24.4, cx: 0.5, cyP: 0.42, hardOut: true, onAt: [0.9, 1.5, 3.1] },
      { kind: "elab", at: 29.9, dur: 3.95, y: 0.5, draw: "eq", big: "Runner's high", bigSerif: true, sub: "= benessere post-corsa", subCaps: true, onAt: [0, 0.3, 1.7] },
      { kind: "elab", at: 37.7, dur: 6.5, y: 0.5, draw: "dock", big: "Endocannabinoidi", sub: "agiscono sui recettori", hardOut: true, onAt: [0.2, 0.85, 2.8] },
      { kind: "elab", at: 44.2, dur: 3.7, y: 0.53, draw: "waves", big: "Benessere e relax", hardIn: true, hardOut: true, onAt: [0.2, 1.9] },
      { kind: "ewords", at: 49.2, dur: 4.0, y: 0.52, a: "Si muove il corpo", b: "vola la mente", maxB: 150, onAt: [0.4, 2.3] },
    ],
    zooms: [{ at: 40.3, dur: 3.9, scale: 1.07, hard: true }],
    sfx: [
      { at: 0.05, file: "bip-start", vol: 0.07 },
      { at: 4.2, file: "brillantini", vol: 0.07 },
      { at: 16.2, file: "click", vol: 0.09 },
      { at: 19.85, file: "pop", vol: 0.08 },
      { at: 24.5, file: "whoosh", vol: 0.06 },
      { at: 41.75, file: "blip", vol: 0.08 },
      { at: 51.5, file: "swish", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Dopo una\u00a0corsa ti\u00a0senti\u00a0davvero di\u00a0umore\u00a0migliore?", ask: { options: ["Sì", "Non ci ho mai fatto caso"], invite: "Raccontacelo nei commenti", action: "comment", typed: "Sì" } },
  },
  didascalia: CAP(`30 minuti di corsa possono cambiare il tuo umore?

Innanzitutto sarai più felice. Secondo gli studi, una corsa di 30 minuti è sufficiente per migliorare l'umore. E non devi correre veloce: anche chi corre a una velocità simile a una camminata può percepire un gran miglioramento.

Durante una corsa prolungata il corpo produce endorfine, che danno una sensazione di benessere nota come runner's high, il cosiddetto sballo da corridore. E produce anche gli endocannabinoidi, che inducono benessere e relax.

Quando corri non è solo il tuo corpo a muoversi: anche la tua mente vola.`, "Dopo una corsa ti senti davvero di umore migliore? Sì, o non ci hai mai fatto caso: raccontacelo nei commenti."),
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
const SEG3 = cut([155.0, 206.2]);
const s3 = (src: number) => fromSrc(src, SEG3);
// v2 (16/12, secondo giro) «la tavola tecnica»: si chiude su «e non subirlo» (via la coda promozionale); impatto → stimolo → adattamento
const N3: ReelDef = {
  id: "N3-ginocchia",
  title: "Correre fa bene alle ginocchia",
  cover: { kicker: KICKER, lines: ["Correre fa bene", "alle ginocchia"], accent: "ginocchia", frame: 422 },
  props: {
    ...base,
    master: master("N3-ginocchia"),
    segments: SEG3,
    elements: [
      { kind: "etech", at: 0, dur: 7.0, y: 0.5, mode: "title", icon: "joint", big: ["Correre fa", "davvero male"], boxT: "alle ginocchia?", max: 78, hardIn: true },
      { kind: "etech", at: 7.3, dur: 5.4, y: 0.5, mode: "note", icon: "down", small: "chi corre bene", big: ["Meno dolori", "al ginocchio"], max: 84, onAt: [0.2, 1.6] },
      { kind: "etech", at: 15.9, dur: 2.4, y: 0.5, mode: "duo", small: "correre rafforza", big: ["Muscoli", "Ossa"], onAt: [0.1, 1.0, 1.1] },
      { kind: "etech", at: 18.4, dur: 1.5, y: 0.5, mode: "note", icon: "print", num: "01", step: [0, 3], big: "Impatto", onAt: [0, 0.1] },
      { kind: "etech", at: 19.9, dur: 4.7, y: 0.5, mode: "note", icon: "pulse", num: "02", step: [1, 3], big: "Stimolo", subs: ["muscoli", "tendini", "legamenti", "ossa"], hardIn: true, onAt: [0, 0, 0.45, 0.95, 1.85, 3.4] },
      { kind: "etech", at: 24.6, dur: 1.7, y: 0.5, mode: "note", icon: "thick", num: "03", step: [2, 3], big: "Adattamento", sub: "molto più forti", hardIn: true, hardOut: true, onAt: [0, 0, 0.3] },
      { kind: "etech", at: 28.6, dur: 4.6, y: 0.5, mode: "note", icon: "cells", small: "il corpo avvia la", big: "Ricostruzione", sub: "di massa ossea", onAt: [0.1, 1.6, 3.2] },
      { kind: "etech", at: 33.5, dur: 5.3, y: 0.5, mode: "note", icon: "g", small: "dopotutto siamo", big: ["Animali", "gravitazionali"], max: 84, onAt: [0, 0.6] },
      // 39,0-45,4 s: primi piani con il mento basso, niente grafiche
      { kind: "etech", at: 46.8, dur: 4.35, y: 0.5, mode: "choice", icon: "up", big: "Sfruttarlo", b: "Non subirlo", onAt: [0, 1.1, 3.4] },
    ],
    zooms: [],
    sfx: [
      { at: 0.1, file: "scatto", vol: 0.07 },
      { at: 7.35, file: "swish", vol: 0.07 },
      { at: 18.55, file: "impatto", vol: 0.08 },
      { at: 19.95, file: "tick", vol: 0.09 },
      { at: 24.65, file: "click", vol: 0.09 },
      { at: 30.2, file: "ding", vol: 0.06 },
      { at: 46.85, file: "whoosh", vol: 0.06 },
    ],
    cta: { word: "NEI COMMENTI", title: "Hai mai evitato di\u00a0correre\u00a0per\u00a0paura delle\u00a0ginocchia?", ask: { invite: "Raccontaci la tua esperienza nei\u00a0commenti", action: "comment", typed: "A me è successo…" } },
  },
  didascalia: CAP(`Correre fa davvero male alle ginocchia? Contrariamente a quanto si pensa, correre fa bene alle ginocchia.

Gli studi dimostrano che i runner, soprattutto se corrono bene, soffrono meno di dolori al ginocchio rispetto a chi non corre. Correre aiuta a mantenere un peso corporeo sano e a rafforzare muscoli e ossa: ogni impatto con il terreno stimola muscoli, tendini e legamenti, oltre che le ossa, rendendoli molto più forti.

Siamo animali gravitazionali: abbiamo bisogno dell'impatto a terra dato dalla camminata e dalla corsa per vivere bene, forti, sani e in forma. Quell'impatto, però, dobbiamo saperlo sfruttare a nostro vantaggio e non subirlo.`, "Hai mai evitato di correre per paura delle ginocchia? Raccontaci la tua esperienza nei commenti."),
};

// N4 · muscolo cardiaco, colesterolo, pressione; bastano 10 minuti al giorno (4:00-5:06)
const SEG4 = cut([248.5, 283.4], [288.24, 306.44]);
const s4 = (src: number) => fromSrc(src, SEG4);
// v2 (16/12, secondo giro) «il battito»: via l'introduzione e «questi sono solo alcuni dei benefici»; il cuore protagonista, quattro etichette dal lato, 10 minuti in grande
const N4: ReelDef = {
  id: "N4-cuore",
  title: "Che cosa fa la corsa al tuo cuore",
  cover: { kicker: KICKER, lines: ["Che cosa fa la corsa", "al tuo cuore"], accent: "cuore", frame: 300 },
  props: {
    ...base,
    master: master("N4-cuore"),
    segments: SEG4,
    elements: [
      { kind: "eheart", at: 0, dur: 6.9333, y: 0.5, mode: "title", lines: ["Cosa succede al tuo cuore"], box: "quando corri?", cut: "ytcn31/cut/N4_apertura.mov", cutFrom: 0, cx: 0.5, cyP: 0.36, hardIn: true, hardOut: true },
      { kind: "eheart", at: 7.1, dur: 4.1, y: 0.52, mode: "tab", num: "1", step: [0, 4], lines: ["Cuore più", "efficiente"] },
      { kind: "eheart", at: 11.5, dur: 2.95, y: 0.52, mode: "tab", num: "2", step: [1, 4], lines: ["Salute", "cardiovascolare"] },
      { kind: "eheart", at: 16.6, dur: 6.5, y: 0.5, mode: "duo", a: ["LDL", "«cattivo»"], b: ["HDL", "«buono»"], onAt: [0.3, 3.6] },
      { kind: "eheart", at: 26.2, dur: 3.05, y: 0.52, mode: "tab", num: "3", step: [2, 4], lines: ["Circolazione"] },
      { kind: "eheart", at: 32.3, dur: 2.55, y: 0.52, mode: "tab", num: "4", step: [3, 4], lines: ["Pressione", "arteriosa"], arrow: "down" },
      { kind: "eheart", at: 36.7, dur: 2.3, y: 0.53, mode: "num", big: "10", box: "minuti al giorno", hideCaps: true, onAt: [0.1, 0.45] },
      { kind: "eheart", at: 40.4, dur: 3.4, y: 0.54, mode: "tab", lines: ["Rischio", "cardiaco"], arrow: "down" },
      { kind: "eheart", at: 44.9, dur: 2.4, y: 0.52, mode: "line", big: "Vita più lunga e sana", onAt: [0.1, 0.4] },
      { kind: "eheart", at: 51.0, dur: 2.1, y: 0.52, mode: "num", size: 230, big: "30", box: "minuti", onAt: [0.1, 0.5] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "battito", vol: 0.1 },
      { at: 7.15, file: "swish", vol: 0.07 },
      { at: 16.9, file: "click", vol: 0.09 },
      { at: 26.25, file: "whoosh-veloce", vol: 0.06 },
      { at: 36.8, file: "impatto", vol: 0.08 },
      { at: 45.0, file: "blip", vol: 0.07 },
      { at: 51.1, file: "pop", vol: 0.08 },
    ],
    cta: { word: "NEI COMMENTI", title: "Qual è il beneficio per\u00a0il\u00a0cuore che\u00a0ti\u00a0ha\u00a0sorpreso\u00a0di\u00a0più?", ask: { invite: "Scrivilo nei commenti", action: "comment", typed: "La pressione" } },
  },
  didascalia: CAP(`Cosa succede al tuo cuore quando corri?

La corsa rafforza il muscolo cardiaco: aumenta il flusso sanguigno e l'efficienza del cuore, rendendolo più forte e più capace di pompare sangue con meno sforzo. Riduce il rischio di malattie cardiovascolari: correre regolarmente abbassa i livelli di colesterolo LDL, quello «cattivo», e aumenta quelli di HDL, quello «buono», migliorando la salute delle arterie. E poi favorisce la circolazione, perché migliora l'elasticità dei vasi sanguigni e riduce la pressione arteriosa.

E sai qual è il bello? Anche solo 10 minuti al giorno di corsa leggera possono portare a una significativa riduzione del rischio di malattie cardiache, promuovendo una vita più lunga e sana. Figurati di quanti benefici potrai godere se inizi a correre per almeno 30 minuti.`, "Qual è il beneficio per il cuore che ti ha sorpreso di più? Scrivilo nei commenti."),
};

// N5 · neuroplasticità, BDNF, ippocampo, memoria e concentrazione (5:12-6:13, senza «Eh sì»)
const SEG5 = cut([312.0, 373.3]);
const s5 = (src: number) => fromSrc(src, SEG5);
// v2 (16/12, secondo giro) «la rete»: rete di neuroni dietro Daniele, sigla BDNF, lenti a capsula; nel finale niente doppioni tra grafica e sottotitoli
const N5: ReelDef = {
  id: "N5-cervello",
  title: "Correre allena anche il tuo cervello",
  cover: { kicker: KICKER, lines: ["Correre allena", "anche il tuo cervello"], accent: "cervello", frame: 1456 },
  props: {
    ...base,
    master: master("N5-cervello"),
    segments: SEG5,
    elements: [
      { kind: "eneuro", at: 0, dur: 7.5, y: 0.5, mode: "open", lines: ["Correre allena anche"], box: "il tuo cervello", cut: "ytcn31/cut/N5_rete.mov", cutFrom: 0, cx: 0.5, cyP: 0.3, hardIn: true, hardOut: true, onAt: [7.1] },
      { kind: "eneuro", at: 7.5, dur: 4.5, y: 0.5, mode: "acro", letters: "BDNF", words: ["Brain", "Derived", "Neurotrophic", "Factor"], cut: "ytcn31/cut/N5_rete.mov", cutFrom: 0, cx: 0.5, cyP: 0.3, hardIn: true, hardOut: true, hideCaps: true, onAt: [0.15, 1.82, 2.26, 2.94, 3.74] },
      // 12,0-18,3 s: mento basso; la formula sta più giù e sostituisce i sottotitoli
      { kind: "eneuro", at: 12.0, dur: 5.25, y: 0.585, mode: "list", big: "BDNF", head: "= proteina fondamentale per", rows: ["Crescita", "Riparazione", "Sopravvivenza"], foot: "dei neuroni", hardIn: true, hideCaps: true, onAt: [1.75, 2.42, 3.36, 4.5] },
      { kind: "eneuro", at: 20.4, dur: 7.3, y: 0.53, mode: "brain", labels: ["Nuovi neuroni", "Ippocampo", "Memoria", "Apprendimento"], onAt: [0.7, 2.86, 0.6, 2.86, 5.38, 6.44] },
      { kind: "eneuro", at: 29.2, dur: 3.8, y: 0.5, mode: "link", small: "connessioni sinaptiche", big: "Più forti", onAt: [0.2, 1.5] },
      { kind: "eneuro", at: 42.4, dur: 2.33, y: 0.5, mode: "duo", a: "Memoria", b: "Concentrazione", hardOut: true, onAt: [0.2, 1.1] },
      { kind: "eneuro", at: 44.9, dur: 3.3, y: 0.5, mode: "mem", big: "Memoria", small: "a breve e a lungo termine", hardOut: true, hideCaps: true, onAt: [0.3, 1.1] },
      { kind: "eneuro", at: 55.5, dur: 3.0, y: 0.52, mode: "focus", big: "Concentrazione", small: "e controllo dell'attenzione", cx: 0.5, cyP: 0.3, r: 330, hardOut: true, hideCaps: true, onAt: [0.1, 0.2, 1.45] },
      { kind: "eneuro", at: 58.5, dur: 2.7, y: 0.52, mode: "focus", cx: 0.5, cyP: 0.3, r: 330, hardIn: true },
    ],
    zooms: [],
    sfx: [
      { at: 0.1, file: "swish", vol: 0.07 },
      { at: 7.65, file: "impatto", vol: 0.1 },
      { at: 13.75, file: "click", vol: 0.1 },
      { at: 23.26, file: "pop", vol: 0.09 },
      { at: 30.7, file: "blip", vol: 0.08 },
      { at: 43.5, file: "ding", vol: 0.07 },
      { at: 55.66, file: "scatto", vol: 0.09 },
    ],
    cta: { word: "NEI COMMENTI", title: "Conoscevi già il\u00a0BDNF?", ask: { options: ["Sì", "No"], invite: "Scrivi «sì» oppure «no» nei\u00a0commenti", action: "comment", typed: "No" } },
  },
  didascalia: CAP(`Correre allena anche il tuo cervello.

Correre stimola la neuroplasticità e la crescita cerebrale. Durante la corsa il cervello aumenta la produzione di BDNF (Brain Derived Neurotrophic Factor), una proteina fondamentale per la crescita, la riparazione e la sopravvivenza dei neuroni.

Non solo: la corsa favorisce la formazione di nuovi neuroni, specialmente nell'ippocampo, una regione chiave per la memoria e per l'apprendimento. E grazie a connessioni sinaptiche più forti diventano più facili l'apprendimento e la capacità di adattarsi a nuove situazioni.

Correre, e farlo nel modo corretto, potenzia la memoria e la concentrazione: la memoria a breve e a lungo termine aumenta grazie all'aumento del flusso sanguigno e alla neurogenesi. E lo stesso succede alla capacità di concentrazione e di controllo dell'attenzione, utile per affrontare compiti complessi.`, "Conoscevi già il BDNF? Scrivi «sì» oppure «no» nei commenti."),
};

// N6 · cortisolo, sonno profondo, ritmi circadiani e luce naturale (6:16-7:35, senza la frase sul sistema nervoso autonomo)
const SEG6 = cut([378.09, 420.42], [426.42, 437.44], [448.2, 455.06]);
const s6 = (src: number) => fromSrc(src, SEG6);
// v2 (16/12, secondo giro) «le tre schermate»: parte da «La corsa infatti…», via la frase sulla luce naturale (ripete i ritmi circadiani);
// apertura tutta in grafica che diventa cartello, poi tre schermate (1 rilassamento · 2 sonno profondo · 3 ritmo circadiano) al posto di tre inquadrature intere
const N6: ReelDef = {
  id: "N6-sonno",
  title: "Correre può aiutarti a dormire meglio",
  cover: { kicker: KICKER, lines: ["Correre può aiutarti", "a dormire meglio"], accent: "dormire meglio", frame: 180 },
  props: {
    ...base,
    master: master("N6-sonno"),
    segments: SEG6,
    elements: [
      { kind: "enight", at: 0, dur: 7.2, y: 0.5, mode: "open", lines: ["Correre può aiutarti a"], box: "dormire meglio", hardIn: true, onAt: [2.3] },
      // 10,8-18,4 s: mento basso (0,55): solo la piccola etichetta, più giù
      { kind: "enight", at: 16.2, dur: 2.23, y: 0.585, mode: "tag", big: "Stress", hardOut: true },
      { kind: "enight", at: 18.43, dur: 4.84, y: 0.5, mode: "screen", tone: "light", num: "1", draw: "breath", lines: ["Rilassamento"], small: "più facile addormentarsi", hardIn: true, hardOut: true, onAt: [1.6, 3.5] },
      { kind: "enight", at: 36.2, dur: 3.17, y: 0.5, mode: "screen", tone: "dark", num: "2", draw: "moon", lines: ["Sonno", "profondo"], boxed: true, small: "recupero fisico e mentale", hardIn: true, hardOut: true, onAt: [0.1, 1.35] },
      { kind: "enight", at: 39.55, dur: 2.78, y: 0.5, mode: "bar", big: "Meno risvegli", hardOut: true, onAt: [1.2] },
      { kind: "enight", at: 47.84, dur: 2.96, y: 0.5, mode: "screen", tone: "light", num: "3", draw: "clock", lines: ["Ritmo", "circadiano"], small: "l'orologio biologico", hardIn: true, hardOut: true, onAt: [0.1, 0.9] },
      { kind: "enight", at: 51.0, dur: 2.3, y: 0.5, mode: "toggle", a: "Sonno", b: "Veglia", hardOut: true, onAt: [0.4, 1.75] },
      { kind: "enight", at: 56.2, dur: 3.9, y: 0.55, mode: "rise", a: "Più energici", b: "e produttivi", onAt: [1.2, 2.35] },
    ],
    zooms: [],
    sfx: [
      { at: 2.3, file: "whoosh", vol: 0.07 },
      { at: 16.25, file: "pop", vol: 0.09 },
      { at: 36.3, file: "brillantini", vol: 0.06 },
      { at: 47.9, file: "tick", vol: 0.09 },
      { at: 52.75, file: "click", vol: 0.1 },
      { at: 57.4, file: "ding", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Tu dormi meglio quando\u00a0corri con\u00a0regolarità?", ask: { invite: "Raccontaci cosa hai\u00a0notato", action: "comment", typed: "Ho notato che…" } },
  },
  didascalia: CAP(`Correre può aiutarti a dormire meglio.

La corsa può migliorare significativamente la qualità del sonno, grazie a una combinazione di benefici fisiologici, neurologici e psicologici. Se ci si allena nel modo corretto, riduce i livelli di cortisolo, l'ormone dello stress, creando una sensazione di rilassamento che facilita l'addormentamento. Correre male e allenarsi male, invece, ha addirittura l'effetto opposto.

Diversi studi scientifici dimostrano che la corsa in modalità aerobica aumenta il tempo trascorso nella fase di sonno profondo, essenziale per il recupero fisico e mentale, e riduce i risvegli notturni.

Una routine di corsa aiuta anche a regolare i ritmi circadiani, l'orologio biologico interno che regola il ciclo sonno-veglia.

Ricorda: dormire meglio significa anche sentirsi più energici e produttivi durante il giorno.`, "Tu dormi meglio quando corri con regolarità? Raccontaci cosa hai notato."),
};

// N7 · difese immunitarie, gambe, addominali e schiena: l'allenamento naturale e completo (7:38-8:29)
const SEG7 = cut([472.85, 508.94]);
const s7 = (src: number) => fromSrc(src, SEG7);
// v2 (16/12, secondo giro) «lo scanner»: via l'apertura su malattie e cancro; la sagoma è il corridore 3D con le zone che si accendono una alla volta
const N7: ReelDef = {
  id: "N7-completo",
  title: "La corsa non allena solo le gambe",
  cover: { kicker: KICKER, lines: ["La corsa non allena", "solo le gambe"], accent: "solo le gambe", frame: 60 },
  props: {
    ...base,
    master: master("N7-completo"),
    segments: SEG7,
    elements: [
      { kind: "escan", at: 0, dur: 3.75, y: 0.5, mode: "title", lines: ["La corsa non allena"], box: "solo le gambe", hardIn: true, hardOut: true },
      { kind: "escan", at: 3.75, dur: 6.25, y: 0.5, mode: "page", lines: ["La corsa non allena"], box: "solo le gambe", small: "i muscoli più grandi del corpo", zones: ["fianchi", "polpacci", "glutei", "gambe"], labels: ["Fianchi", "Polpacci", "Glutei", "Gambe"], turn: [35, 35, 150, 205, 300], hardIn: true, hideCaps: true, onAt: [2.72, 3.24, 4.26, 5.46] },
      { kind: "escan", at: 12.5, dur: 4.51, y: 0.51, mode: "window", zones: ["addominali", "schiena"], labels: ["Addominali", "Schiena"], big: "Stabilità", turn: [20, 20, 200], hardOut: true, hideCaps: true, onAt: [0.43, 1.31, 2.75] },
      { kind: "escan", at: 17.81, dur: 2.33, y: 0.5, mode: "full", lines: ["Un allenamento"], box: "completo", zones: ["gambe", "glutei", "fianchi", "addominali", "schiena", "alto"], turn: [20], hardIn: true, hardOut: true, hideCaps: true, onAt: [0.5] },
      { kind: "escan", at: 21.0, dur: 3.6, y: 0.5, mode: "mini", crop: "alto", zones: ["alto"], big: "+ Snack motori", small: "per la parte alta del corpo", turn: [25], onAt: [0.25, 1.7] },
      { kind: "escan", at: 25.2, dur: 3.58, y: 0.52, mode: "mini", crop: "tutto", zones: ["gambe", "glutei", "fianchi", "addominali", "schiena", "alto"], big: "Naturale e completo", small: "a tua disposizione", turn: [30], hardOut: true, onAt: [0.3, 2.3] },
    ],
    zooms: [{ at: 30.69, dur: 5.4, scale: 1.06 }],
    sfx: [
      { at: 0.05, file: "bip-start", vol: 0.06 },
      { at: 6.47, file: "tick", vol: 0.09 },
      { at: 12.93, file: "blip", vol: 0.08 },
      { at: 18.3, file: "impatto", vol: 0.1 },
      { at: 21.25, file: "pop", vol: 0.09 },
      { at: 25.5, file: "ding", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Secondo te la\u00a0corsa allena solo le\u00a0gambe?", ask: { invite: "Scrivi cosa pensavi prima di\u00a0vedere questo\u00a0Reel", action: "comment", typed: "Pensavo che…" } },
  },
  didascalia: CAP(`La corsa non allena solo le gambe.

Avrai gambe bellissime e migliorerai la tua forma fisica. Correre allena i muscoli più grandi del corpo: fianchi, polpacci, glutei, gambe. Ma non solo: coinvolge anche i muscoli addominali e della schiena, che ti aiutano a stabilizzare il corpo.

Il risultato? Un allenamento completo. Aggiungici qualche snack motorio dedicato alla parte alta del corpo e avrai un allenamento naturale e completo a tua disposizione, ogni volta che lo desideri.

E questi sono solo alcuni dei benefici che la corsa può offrirti fin da subito.`, "Secondo te la corsa allena solo le gambe? Scrivi cosa pensavi prima di vedere questo Reel."),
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
