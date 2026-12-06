// YTCN 27 · «Camminata e corsa all'indietro» (Drive, 7:51): serie K.
// Sorgente Full HD già montato a più camere sulla pista di atletica (117 inquadrature: frontale larga, primi piani, una ripresa a figura
// intera di 42 s per la parte pratica, due riprese di copertura senza volto), niente scritte e niente musica.
// Non si usano la presentazione di Daniele (0:15-0:48), la promo della guida («link in descrizione», 4:47-5:14) e il saluto di YouTube.
// words27.json = tempi allineati (cn_align.py) + testo della trascrizione corretta a mano (scripts/j_words_text.py).
// Master con scripts/cn_master_shots.py (mappa in work/ytcn27_shots.json); su OGNI master anche scripts/cn_sidecheck.py (regola del 6/12).
// STILE: `look: "pro"` come le serie H e J, con gli schemi della PRIMA bacheca Pinterest non ancora usati (video-editing/reference/
// pinterest-reel-cn.md): parole giganti che riempiono il fotogramma dietro la persona, parole sparse attorno alla testa, carte a ventaglio
// dietro la testa, schermo diviso. Grafiche in src/cn/Elements40.tsx e seguenti. Niente musica (la mette Ross su Edits), suoni bassi e diversi.
import words27 from "./words27.json";
import type { CNReelProps } from "./types";
import type { ReelDef } from "./reels51";

const SRC = "ytcn27/ytcn27_src.mp4";
const master = (id: string) => `ytcn27/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));

const base = {
  src: SRC,
  words: words27 as CNReelProps["words"],
  blendFrames: 0,
  ctaSeconds: 8,
  wordOffset: -0.06,
  wordFix: {} as Record<string, string>,
  hook: null,
  gfxShift: 150,
  gfxScale: 0.98,
  capShift: 40,
  tailSeconds: 0.1,
  ctaLead: 0.4,
  tailLive: 0,
  look: "pro" as const,
};
const KICKER = "All'indietro";
const PAROLA = "INDIETRO";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #corsaallindietro #allenamento`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA = { word: PAROLA, title: "Vuoi imparare a correre bene?" };

export const REELS27: ReelDef[] = [
  {
    id: "K1-passo",
    title: "Un passo indietro per andare avanti",
    cover: { frame: 300, kicker: KICKER, lines: ["Un passo indietro", "per andare avanti"], accent: "Un passo indietro" },
    props: {
      ...base,
      master: master("K1-passo"),
      // «a volte, per andare avanti più velocemente, bisogna fare qualche passo indietro.» + «In questo video voglio parlarti … della camminata
      // e della corsa all'indietro.» + «La camminata e la corsa all'indietro sono due attività semplici … sottovalutate.»
      segments: cut([50.28, 55.55], [0.1, 14.65], [66.82, 74.9]),
      font2: "serif",
      elements: [
        // apertura (bacheca 1, parole giganti): DIETRO Daniele la fascia di frecce e poi «AVANTI» che scorre in avanti, sempre più veloce
        { kind: "marquee", at: 0, dur: 2.6333, cut: "ytcn27/cut/K1_avanti.mov", cutFrom: 0, big: "Avanti", cy: 0.2, hardOut: true, cues: ["avanti"] },
        // le lettere arrivano dall'ultima alla prima e la parola arretra; resta fin dentro l'inquadratura dopo (ogni scritta almeno un secondo)
        { kind: "backword", at: 3.6, dur: 2.35, y: 0.55, small: "qualche passo", big: "Indietro", cues: ["qualche", "indietro"] },
        { kind: "sparkle", at: 7.15, dur: 2.05, y: 0.53, small: "qualcosa di", big: "Davvero speciale", hardOut: true, cues: ["qualcosa", "davvero"] },
        // la parola entra a specchio e si raddrizza
        { kind: "mirrorflip", at: 10.1, dur: 2.4333, y: 0.55, small: "può sembrare", big: "Controintuitivo", hardOut: true, cues: ["può", "controintuitivo"] },
        { kind: "burst", at: 12.95, dur: 3.4, y: 0.5, small: "incredibilmente", big: "Potente", tail: "per la tua corsa", cues: ["incredibilmente", "potente", "migliorare"] },
        // le due pratiche: resta attraverso lo stacco e ribatte quando le stesse parole vengono ripetute
        { kind: "rewind2", at: 17.55, dur: 4.6, y: 0.575, a: "Camminata", b: "Corsa", big: "All'indietro", cues: ["camminata", "corsa", "all'indietro", "camminata", "corsa", "all'indietro"] },
        { kind: "scribble2", at: 22.85, dur: 2.1, y: 0.56, a: "Semplici", b: "Accessibili a tutti", cues: ["semplici", "accessibili"] },
        { kind: "undervalue", at: 25.15, dur: 2.08, y: 0.5, small: "spesso vengono", big: "Sottovalutate", cues: ["spesso", "davvero"] },
      ],
      // suoni: uno per grafica, tutti diversi, bassi
      sfx: [
        { at: 1.22, word: "avanti", file: "whoosh", vol: 0.1 },
        { at: 4.62, word: "indietro", file: "zip", vol: 0.09 },
        { at: 8.13, word: "davvero", file: "ding", vol: 0.07 },
        { at: 11.6, file: "scatto", vol: 0.09 },
        { at: 13.99, word: "potente", file: "impatto", vol: 0.11 },
        { at: 17.73, word: "camminata", file: "blip", vol: 0.08 },
        { at: 22.97, word: "semplici", file: "tick", vol: 0.09 },
        { at: 26.21, word: "davvero", file: "cassa", vol: 0.1 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`A volte, per andare avanti più velocemente, bisogna fare qualche passo indietro.

La camminata e la corsa all'indietro sembrano controintuitive, ma sono due pratiche semplici, accessibili a tutti e incredibilmente potenti per migliorare la tua corsa. E quasi sempre vengono sottovalutate.`, COACH("Vuoi imparare a correre bene?")),
  },
];
