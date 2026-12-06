// YTCN 30 · «C'è davvero un momento migliore per correre? Mattina o sera» (Drive, versione «NOSCRITTE», 9:44): serie J.
// Sorgente Full HD già montato a tre camere all'aperto (141 inquadrature: una frontale larga, due laterali strette, una in forte controluce),
// niente scritte. Non si usano l'introduzione (0:07-0:21), la promo della guida («link in descrizione», 8:18-8:47) e i saluti di YouTube.
// Whisper qui ha tolto punteggiatura e maiuscole: words30.json = tempi allineati + testo della trascrizione scritta a mano
// (scripts/j_words_text.py). Master con scripts/cn_master_shots.py (mappa in work/ytcn30_shots.json).
// STILE: `look: "pro"` come la serie H, ma con gli schemi della SECONDA bacheca Pinterest («Reel CN 2», video-editing/reference/
// pinterest-reel-cn.md) non ancora usati: parola ripetuta dietro la testa, schede a tutto schermo con un oggetto, cerchio a mano su una
// parola, widget sul petto. Grafiche in src/cn/Elements20.tsx e seguenti. Niente musica (la mette Ross su Edits), suoni bassi e diversi.
import words30 from "./words30.json";
import type { CNReelProps } from "./types";
import type { ReelDef } from "./reels51";

const SRC = "ytcn30/ytcn30_src.mp4";
const master = (id: string) => `ytcn30/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));

const base = {
  src: SRC,
  words: words30 as CNReelProps["words"],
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
const KICKER = "Mattina o sera?";
const PAROLA = "ROUTINE";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #correrealmattino #allenamento`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA = { word: PAROLA, title: "Vuoi una routine di corsa su misura per te?" };

export const REELS30: ReelDef[] = [
  {
    id: "J1-momento",
    title: "Il momento migliore per correre",
    cover: { frame: 408, kicker: KICKER, lines: ["Il momento migliore", "per correre"], accent: "Il momento migliore" },
    props: {
      ...base,
      master: master("J1-momento"),
      // «Il momento migliore per correre è quello in cui puoi correre. … ti porterà a migliorare in modo sostenibile e senza stress.»
      segments: cut([28.48, 58.05]),
      font2: "serif",
      elements: [
        // apertura (bacheca 2, schema 1): la parola ripetuta su due righe DIETRO la testa, Daniele scontornato davanti alla sua grandezza
        { kind: "echo", at: 0, dur: 4.9, cut: "ytcn30/cut/J1_eco.mov", cutFrom: 0, pages: [{ rows: ["Migliore", "Migliore"] }, { rows: ["Puoi correre", "Puoi correre"] }], cues: ["momento", "puoi"] },
        // due tessere che si incastrano: resta fin dentro l'inquadratura dopo (ogni scritta almeno un secondo)
        { kind: "puzzle", at: 7.8, dur: 2.78, y: 0.525, small: "si adatta", a: ["alla tua", "Vita"], b: ["al tuo", "Corpo"], cues: ["vita", "corpo"] },
        // schema 7: cerchio a mano attorno alle parole (primo piano stretto: mento a 0,54)
        { kind: "circled", at: 10.95, dur: 2.65, y: 0.585, small: "Sembra banale,", big: "ma è così.", ring: "è così", cues: ["ma"], hideCaps: true },
        // schema 2: scheda piena con una parola e un oggetto; finisce sullo stacco di 16,0 s
        { kind: "scard", at: 14.3, dur: 1.7, small: "Non esiste una", lines: ["Regola", "Universale"], strike: true, cues: ["universale"], hideCaps: true },
        // schema 8: tre cerchi con icona, accesi uno alla volta
        { kind: "icons3", at: 19.0, dur: 4.05, y: 0.52, items: [{ icon: "shoe", text: "Corsa" }, { icon: "home", text: "Vita" }, { icon: "case", text: "Lavoro" }], cues: ["corsa", "personale", "professionale"] },
        // schema 4: luce spenta + insegna al neon sopra la testa; entra sullo stacco (fotogramma 695), scontorno largo (scripts/h_stage.py)
        { kind: "neon", at: 23.1667, dur: 5.8, cut: "ytcn30/cut/J1_neon.mov", cutW: 1728, cutFrom: 23.1667, titles: ["Regolarità", "Migliorare"], kickers: ["è questa", "passo dopo passo"], cues: ["regolarità", "passo", "dopo", "passo", "migliorare"] },
      ],
      zooms: [{ at: 16.2, dur: 2.6, scale: 1.06 }],
      // suoni: uno per grafica, tutti diversi, 15-20 dB sotto la voce
      sfx: [
        { at: 0.22, file: "cassa", vol: 0.13 },
        { at: 9.5, word: "corpo", file: "click", vol: 0.12 },
        { at: 12.36, word: "ma", file: "swish", vol: 0.1 },
        { at: 14.3, file: "whoosh-veloce", vol: 0.1 },
        { at: 19.98, word: "corsa", file: "pop", vol: 0.09 },
        { at: 23.1667, file: "impatto", vol: 0.15 },
        { at: 26.68, word: "migliorare", file: "ding", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Qual è il momento migliore per correre? Quello in cui puoi correre.

Non esiste una regola universale: conta riuscire a conciliare la corsa con la tua vita personale e professionale. È questa regolarità che, passo dopo passo, ti fa migliorare in modo sostenibile e senza stress.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },
];
