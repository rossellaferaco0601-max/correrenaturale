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
      { kind: "espot", at: 10.5, dur: 2.83, y: 0.47, mode: "line", small: "il vero protagonista", big: "è un altro", from: 0.42, cx: 0.5, cyP: 0.26, r: 380, hardOut: true, onAt: [0.5, 1.7] },
      { kind: "espot", at: 13.33, dur: 1.77, y: 0.5, mode: "word", pre: "Endo", big: "cannabinoidi", hardIn: true, hardOut: true, hideCaps: true, onAt: [0.05] },
      { kind: "espot", at: 15.8, dur: 2.5, y: 0.51, mode: "equal", pre: "Endo", lines: ["prodotti dal", "nostro corpo"], onAt: [0.33] },
      { kind: "espot", at: 18.45, dur: 2.78, y: 0.51, mode: "brain", small: "agiscono sui", big: "Recettori", hardOut: true, onAt: [0.6] },
      // 23,1-29,5 s: mento più basso (0,57): una parola alla volta, più giù
      { kind: "espot", at: 24.75, dur: 4.3, y: 0.585, mode: "swap", items: ["Euforia", "Relax", "Benessere"], max: 132, onAt: [0.18, 1.15, 2.22] },
      { kind: "espot", at: 30.6, dur: 2.83, y: 0.47, mode: "line", small: "un potente", big: "Meccanismo naturale", cx: 0.5, cyP: 0.26, r: 380, onAt: [0.37, 1.03] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "scatto", vol: 0.08 },
      { at: 11.0, file: "swish", vol: 0.08 },
      { at: 13.35, file: "impatto", vol: 0.1 },
      { at: 16.13, file: "click", vol: 0.1 },
      { at: 19.05, file: "pop", vol: 0.09 },
      { at: 24.93, file: "tick", vol: 0.09 },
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
      { kind: "eback", at: 3.3, dur: 6.2, cut: "ytcn33/cut/P2_rete.mov", cutFrom: 3.3, cy: 0.2, wgap: 430, max: 235, lines: ["BD NF"], net: { cx: 0.5, cy: 0.2, n: 6, seed: 11, grow: 2.6, at: 0.9 }, y: 0.5, sub: ["Il fertilizzante", "del cervello"], subLime: [0], subMax: 100, onAt: [0.1, 3.67, 4.6] },
      // v4 (16/12): apertura «il germoglio» al posto del titolo a lettere; sta DOPO la rete nell'elenco, così il cartello è davanti allo scontorno (regola del 15/12 sera: titolo leggibile dal fotogramma 0, sul suo fondo, a lungo)
      { kind: "esprout", at: 0, dur: 6.9, y: 0.5, lines: ["E se una corsa fosse", "il fertilizzante"], box: "del tuo cervello?", hardIn: true },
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
      { kind: "equarter", at: 0, dur: 7.5, y: 0.5, mode: "title", lines: ["15 minuti di corsa", "possono aiutare"], box: "il tuo umore", hardIn: true, hardOut: true },
      { kind: "equarter", at: 7.5, dur: 7.4, y: 0.6, mode: "page", clip: master("P3-umore"), fx: 0.5, fy: 0.265, scale: 0.7, big: "15", unit: "minuti", small: "al giorno", label: "rischio di depressione", num: "−26%", gone: 26, hardIn: true, hardOut: true, onAt: [2.0, 4.2, 5.7] },
    ],
    zooms: [],
    sfx: [
      { at: 0.05, file: "tick", vol: 0.09 },
      { at: 7.55, file: "scatto", vol: 0.08 },
      { at: 9.3, file: "click", vol: 0.1 },
      { at: 13.2, file: "impatto", vol: 0.1 },
    ],
    cta: { word: "NEI COMMENTI", title: "Hai notato un miglioramento dell'umore dopo una corsa?", ask: { invite: "Raccontacelo nei commenti", action: "comment", typed: "Sì, ogni volta" } },
  },
  didascalia: CAP(`15 minuti di corsa possono aiutare il tuo umore.

La corsa è uno strumento potente per contrastare ansia e depressione. Uno studio dell'Università di Harvard ha dimostrato che correre solo 15 minuti al giorno può ridurre il rischio di depressione del 26%.`, "Hai notato un miglioramento dell'umore dopo una corsa? Raccontacelo nei commenti."),
};

// P4 · il cervello produce nuove cellule anche in età avanzata: flusso sanguigno, VEGF, ippocampo (2:48-3:22)
const SEG4 = cut([168.39, 202.46]);
const s4 = (src: number) => fromSrc(src, SEG4);
// v2 (16/12, secondo giro) «gli anelli»: pagina menta con Daniele nel tondo e gli anelli di crescita; 60 e 6 sono i due numeri del reel.
// Nessuna grafica sulla frase su Alzheimer e demenza (resta nel parlato e nei sottotitoli).
const P4: ReelDef = {
  id: "P4-giovane",
  title: "Il tuo cervello può continuare a cambiare anche dopo i 60 anni",
  cover: { kicker: KICKER, lines: ["La corsa tiene giovane", "il tuo cervello"], accent: "giovane", frame: 506 },
  props: { ...base, master: master("P4-giovane"), segments: SEG4,
    elements: [
      { kind: "ering", at: 0, dur: 7.4, y: 0.6, mode: "open", clip: master("P4-giovane"), fx: 0.5, fy: 0.235, scale: 0.66, shots: [[0, 0.5, 0.235, 0.66], [3.4, 0.53, 0.28, 0.54]], open: 6.8, lines: ["Il tuo cervello può", "continuare a cambiare"], small: "anche dopo i", box: "60", unit: "anni", hardIn: true },
      { kind: "ering", at: 8.3, dur: 2.6, y: 0.5, mode: "flow", big: "Flusso sanguigno", small: "al cervello", onAt: [0.7] },
      { kind: "ering", at: 12.07, dur: 3.33, y: 0.5, mode: "sigla", big: "VEGF", small: "Fattore di crescita vascolare", hardOut: true, onAt: [0.23, 1.63] },
      { kind: "ering", at: 23.85, dur: 4.85, y: 0.62, mode: "page", num: "6", unit: "mesi", n: 6, lines: ["correre regolarmente"], big: "Ippocampo", small: "più volume", hardOut: true, onAt: [1.65, 2.9] },
      { kind: "ering", at: 29.4, dur: 2.2, y: 0.5, mode: "pair", a: "Memoria", b: "Capacità cognitive", onAt: [0.13, 0.87] },
      { kind: "ering", at: 31.65, dur: 2.42, y: 0.5, mode: "badge", small: "adulti", big: "Over 60", onAt: [0.55] },
    ],
    zooms: [],
    sfx: [
      { at: 0.1, file: "swish", vol: 0.07 },
      { at: 9.0, file: "pop", vol: 0.09 },
      { at: 12.3, file: "impatto", vol: 0.09 },
      { at: 25.5, file: "tick", vol: 0.09 },
      { at: 26.6, file: "blip", vol: 0.08 },
      { at: 32.25, file: "ding", vol: 0.07 },
    ],
    cta: { word: "CONDIVIDI", title: "Conoscevi il legame tra corsa e salute del cervello?", ask: { invite: "Condividi il Reel con qualcuno che pensa che correre alleni solo il corpo", action: "share" } },
  },
  didascalia: CAP(`Il tuo cervello può continuare a cambiare anche dopo i 60 anni.

Sapevi che il cervello può continuare a produrre nuove cellule anche in età avanzata? La corsa gioca un ruolo cruciale in tutto questo: migliora il flusso sanguigno al cervello e stimola la produzione di VEGF, il fattore di crescita vascolare.

Un esempio? Uno studio condotto dal King's College di Londra ha mostrato che correre regolarmente per sei mesi può aumentare il volume dell'ippocampo, migliorando memoria e capacità cognitive in adulti di età superiore ai 60 anni.`, "Conoscevi il legame tra corsa e salute del cervello? Condividi il Reel con qualcuno che pensa che correre alleni solo il corpo."),
};

// P5 · quando correre e quanto spesso (4:05-4:42); v2: via «Beh, la costanza è la chiave» (ripetizione: della costanza resta la chiusura sull'abitudine)
const SEG5 = cut([245.3, 268.14], [270.06, 282.4]);
const s5 = (src: number) => fromSrc(src, SEG5);
// v2 (16/12, secondo giro) «la giornata»: l'arco del sole per i tre momenti (luce del cielo DIETRO Daniele) e la settimana a sette tondi per la frequenza.
const P5: ReelDef = {
  id: "P5-quando",
  title: "Quando è meglio andare a correre?",
  cover: { kicker: KICKER, lines: ["Quando correre", "e quanto spesso"], accent: "Quando correre", frame: 112 },
  props: { ...base, master: master("P5-quando"), segments: SEG5,
    elements: [
      { kind: "eday", at: 0, dur: 6.97, y: 0.5, mode: "title", lines: ["Quando è meglio"], box: "andare a correre?", hardIn: true, hardOut: true },
      { kind: "eday", at: 9.8, dur: 3.17, y: 0.51, mode: "slot", phase: 0, big: "Mattina", small: "energia", cut: "ytcn33/cut/P5_giorno.mov", cutFrom: 9.8, hardIn: true, hardOut: true, onAt: [0.45, 2.45] },
      { kind: "eday", at: 12.97, dur: 2.2, y: 0.51, mode: "slot", phase: 1, big: "Pausa pranzo", small: "ricaricarsi", cut: "ytcn33/cut/P5_giorno.mov", cutFrom: 9.8, hardIn: true, hardOut: true, onAt: [0.4, 1.45] },
      { kind: "eday", at: 15.17, dur: 2.23, y: 0.51, mode: "slot", phase: 2, big: "Sera", small: "liberare lo stress", cut: "ytcn33/cut/P5_giorno.mov", cutFrom: 9.8, hardIn: true, hardOut: true, onAt: [0.25, 0.9] },
      { kind: "eday", at: 20.4, dur: 2.43, y: 0.5, mode: "ask", lines: ["Quante volte a settimana?"], hardIn: true, hardOut: true },
      { kind: "eday", at: 22.83, dur: 4.5, y: 0.5, mode: "week", on: [0, 3], maybe: [5], big: "2–3", small: "volte a settimana", hardIn: true, hardOut: true, onAt: [0.85, 0.9] },
      { kind: "eday", at: 27.33, dur: 4.7, y: 0.48, mode: "week", on: [0, 1, 3, 5], maybe: [6], prev: { on: [0, 3], maybe: [5], big: "2–3", small: "volte a settimana" }, big: "4–5", small: "sessioni", note: "se riesci, senza stress", hardIn: true, hardOut: true, onAt: [1.6, 1.64, 3.1] },
      { kind: "eday", at: 32.03, dur: 3.1, y: 0.52, mode: "close", small: "l'obiettivo", big: "Un'abitudine sostenibile", hardIn: true, onAt: [0.05, 1.5] },
    ],
    zooms: [],
    sfx: [
      { at: 0.1, file: "swish", vol: 0.07 },
      { at: 10.25, file: "ding", vol: 0.07 },
      { at: 13.4, file: "pop", vol: 0.09 },
      { at: 15.45, file: "blip", vol: 0.08 },
      { at: 20.45, file: "whoosh-veloce", vol: 0.07 },
      { at: 23.7, file: "tick", vol: 0.09 },
      { at: 28.95, file: "click", vol: 0.1 },
    ],
    cta: { word: "NEI COMMENTI", title: "Tu quando preferisci correre?", ask: { options: ["Mattina", "Pausa pranzo", "Sera"], invite: "Scrivilo nei commenti", action: "comment", typed: "Mattina" } },
  },
  didascalia: CAP(`Quando è meglio andare a correre?

Non c'è un momento giusto per tutti: l'importante è trovare il momento che funziona meglio per te e renderlo parte della tua routine. Che sia al mattino per iniziare la giornata con energia, durante la pausa pranzo per ricaricarti o la sera per liberarti dallo stress, trova il tuo spazio e fallo tuo.

Quanto spesso correre? Anche correre due o tre volte a settimana può fare una grande differenza. Poi, se riesci, punta a 4-5 sessioni, ma senza stressarti: l'obiettivo è creare un'abitudine sostenibile.`, "Tu quando preferisci correre: mattina, pausa pranzo o sera? Scrivilo nei commenti."),
};

// P6 · per quanto tempo e a che ritmo (4:42-5:19); v2: via «E in ultimo» e la ripetizione «Un'intensità che resti all'interno di sensazioni comode»
const SEG6 = cut([282.46, 294.28], [295.3, 309.02], [312.31, 319.58]);   // 312.31 = lo stacco del sorgente (prima c'erano due fotogrammi dell'inquadratura larga)
const s6 = (src: number) => fromSrc(src, SEG6);
// v2 (16/12, secondo giro) «le due barre»: due blocchi riconoscibili, 1 DURATA (barra del tempo) e 2 RITMO (zone e cursore dell'intensità comoda).
const P6: ReelDef = {
  id: "P6-intensita",
  title: "Quanto tempo devi correre per ottenere benefici?",
  cover: { kicker: KICKER, lines: ["Per quanto tempo", "e a che ritmo"], accent: "a che ritmo", frame: 530 },
  props: { ...base, master: master("P6-intensita"), segments: SEG6,
    elements: [
      { kind: "emeter", at: 0, dur: 6.63, y: 0.47, mode: "title", tab: 1, bar: true, lines: ["Quanto tempo devi correre"], box: "per ottenere benefici?", hardIn: true, hardOut: true, onAt: [2.5] },
      { kind: "emeter", at: 6.63, dur: 5.2, y: 0.62, mode: "screen", tab: 1, a: ["10", "minuti", "anche una corsa breve è utile"], b: ["30", "minuti", "l'obiettivo, quando puoi"], hardIn: true, hardOut: true, onAt: [2.3] },
      { kind: "emeter", at: 11.83, dur: 1.87, y: 0.5, mode: "title", tab: 2, lines: ["A che ritmo"], box: "correre?", hardIn: true, hardOut: true },
      { kind: "emeter", at: 14.0, dur: 6.0, y: 0.5, mode: "zone", zone: 2, big: "Zona 2", small: "corsa rigenerante", onAt: [2.1, 4.3] },
      { kind: "emeter", at: 20.2, dur: 5.37, y: 0.5, mode: "ease", a: ["comodo", "affanno"], big: "Bassa o moderata", box: "Respiro comodo", hardOut: true, onAt: [0.1, 1.9] },
      { kind: "emeter", at: 30.02, dur: 2.85, y: 0.52, mode: "end", small: "corsa rigenerante", big: "senza stressare il corpo", onAt: [0.2, 0.6] },
    ],
    zooms: [],
    sfx: [
      { at: 0.1, file: "swish", vol: 0.07 },
      { at: 2.55, file: "tick", vol: 0.09 },
      { at: 9.0, file: "click", vol: 0.1 },
      { at: 11.85, file: "whoosh-veloce", vol: 0.07 },
      { at: 18.3, file: "impatto", vol: 0.08 },
      { at: 22.1, file: "pop", vol: 0.09 },
    ],
    cta: { word: "SALVA", title: "Riesci a respirare comodamente mentre corri?", ask: { q: "Qual è il tuo ritmo?", invite: "Salva il Reel per ricordarti il riferimento della corsa rigenerante", action: "save" } },
  },
  didascalia: CAP(`Quanto tempo devi correre per ottenere benefici?

Anche solo 10 minuti di corsa possono avere effetti positivi sul tuo cervello. Ma se puoi, prova a raggiungere almeno 30 minuti per massimizzarne i benefici.

A che ritmo? Il ritmo ideale è quello che chiamiamo corsa rigenerante, o corsa aerobica in zona 2: un'intensità aerobica bassa o moderata, in cui riesci a respirare con il naso senza andare in fame d'aria o in affanno. Questo stimola il metabolismo aerobico senza stressare eccessivamente il corpo.`, "Qual è il tuo ritmo: riesci a respirare comodamente mentre corri? Salva il Reel per ricordarti il riferimento della corsa rigenerante."),
};

// P7 · l'apertura del video (0:00-0:10) + la corsa come investimento (5:24-5:38); v2: via «La corsa non è solo un'attività fisica» (ripete l'apertura)
const SEG7 = cut([0.0, 10.58], [324.37, 337.98]);
const s7 = (src: number) => fromSrc(src, SEG7);
// v2 (16/12, secondo giro) «il primo piano»: meno schemi, più emozione. Schermo diviso con il volto grande e la domanda, poi parole grandi in corsivo
// sottolineate a mano; stacco ravvicinato sulla frase centrale.
const P7: ReelDef = {
  id: "P7-investimento",
  title: "Perché dopo una corsa ti senti come se potessi conquistare il mondo?",
  cover: { kicker: KICKER, lines: ["La corsa cambia", "il tuo cervello"], accent: "cervello", frame: 60 },
  props: { ...base, master: master("P7-investimento"), segments: SEG7,
    elements: [
      { kind: "eface", at: 0, dur: 5.27, y: 0.62, mode: "open", clip: master("P7-investimento"), fx: 0.5, fy: 0.4, scale: 0.94, small: "Perché dopo una corsa", lines: ["ti senti come se potessi", "conquistare il mondo?"], hardIn: true, hardOut: true, hideCaps: true },
      { kind: "eface", at: 7.73, dur: 2.84, y: 0.5, mode: "big", lines: ["La corsa cambia"], box: "il tuo cervello", hardIn: true, hardOut: true, hideCaps: true, onAt: [0.1, 1.95] },
      { kind: "eface", at: 10.7, dur: 2.63, y: 0.5, mode: "line", small: "un investimento", big: "per la tua vita", hardOut: true, onAt: [0.13, 1.85] },
      { kind: "eface", at: 14.8, dur: 5.0, y: 0.585, mode: "words", items: ["Concentrazione", "Umore", "Mente giovane"], hardOut: true, onAt: [0.2, 1.68, 3.25] },
      { kind: "eface", at: 19.95, dur: 4.2, y: 0.5, mode: "line", small: "la corsa è", big: "lo strumento", onAt: [0.1, 0.75] },
    ],
    zooms: [{ at: 7.73, dur: 2.84, scale: 1.1, hard: true }],
    sfx: [
      { at: 0.1, file: "swish", vol: 0.07 },
      { at: 7.78, file: "impatto", vol: 0.09 },
      { at: 15.0, file: "tick", vol: 0.08 },
      { at: 20.7, file: "ding", vol: 0.07 },
    ],
    cta: { word: "NEI COMMENTI", title: "Qual è il cambiamento che vorresti ottenere correndo?", ask: { options: ["Più energia", "Più concentrazione", "Più benessere"], invite: "Scrivilo nei commenti", action: "comment", typed: "Più energia" } },
  },
  didascalia: CAP(`Perché dopo una corsa ti senti come se potessi conquistare il mondo?

Non è solo una questione di benessere fisico: la corsa cambia letteralmente il tuo cervello. È un investimento per il tuo cervello e per la tua vita.

Che tu stia cercando di essere più concentrato, di migliorare il tuo umore o di mantenere una mente giovane e brillante, la corsa è lo strumento che può aiutarti a raggiungere tutto questo.`, "Qual è il cambiamento che vorresti ottenere correndo: più energia, più concentrazione o più benessere? Scrivilo nei commenti."),
};
void [s1, s2, s3, s4, s5, s6, s7, CAP, COACH];

export const REELS33: ReelDef[] = [P1, P2, P3, P4, P5, P6, P7];
