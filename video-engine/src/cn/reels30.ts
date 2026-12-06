// YTCN 30 · «C'è davvero un momento migliore per correre? Mattina o sera» (Drive, versione «NOSCRITTE», 9:44): serie J.
// Sorgente Full HD già montato a tre camere all'aperto (141 inquadrature: una frontale larga, due laterali strette, una in forte controluce),
// niente scritte. Non si usano l'introduzione (0:07-0:21), la promo della guida («link in descrizione», 8:18-8:47) e i saluti di YouTube.
// Whisper qui ha tolto punteggiatura e maiuscole: words30.json = tempi allineati + testo della trascrizione scritta a mano
// (scripts/j_words_text.py). Master con scripts/cn_master_shots.py (mappa in work/ytcn30_shots.json).
// STILE: `look: "pro"` come la serie H, ma con gli schemi della SECONDA bacheca Pinterest («Reel CN 2», video-editing/reference/
// pinterest-reel-cn.md) non ancora usati: parola ripetuta dietro la testa, schede a tutto schermo con un oggetto, cerchio a mano su una
// parola, widget sul petto. Grafiche in src/cn/Elements20.tsx e seguenti. Niente musica (la mette Ross su Edits), suoni bassi e diversi.
import words30 from "./words30.json";
import type { CNReelProps, Element } from "./types";
import { carry, fromSrc } from "./merge";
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
  // Ross 6/12 (sera): la CTA parte DOPO l'ultima parola e sale su una coda al rallentatore (prima partiva 0,3 s prima della fine: pannello sulla voce)
  tailSeconds: 0.7,
  tailSlow: 3,
  ctaLead: -0.1,
  tailLive: 0,
  look: "pro" as const,
};
const KICKER = "Mattina o sera?";
const PAROLA = "ROUTINE";
const CAP = (testo: string, chiusa: string, tag = "correrealmattino") => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #${tag} #allenamento`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;
const CTA = { word: PAROLA, title: "Vuoi una routine di corsa su misura per te?" };

const RAW30: ReelDef[] = [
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
  {
    id: "J2-uguali",
    title: "Non siamo tutti uguali",
    cover: { frame: 454, kicker: KICKER, lines: ["Non siamo", "tutti uguali"], accent: "tutti uguali" },
    props: {
      ...base,
      master: master("J2-uguali"),
      // «Non siamo tutti uguali e la corsa è un viaggio personale. … ma un momento di connessione con te stesso.» (senza «D'altronde»)
      segments: cut([58.9, 89.3]),
      font2: "serif",
      capFrom: 3.88,
      capShift: 75,
      // Ross 6/12 sera: «animazioni e sottotitoli sono troppo vicini e si affollano e poi hanno esattamente stessi colori e stile»:
      // mentre c'è una grafica i sottotitoli stanno sulla targhetta scura, senza lime, e più in basso (150 px di aria sotto ogni grafica)
      capQuiet: true,
      elements: [
        // apertura (bacheca 2, schema 3): parolone morbide in minuscolo sul petto, al posto dei sottotitoli
        { kind: "soft2", at: 0, dur: 1.7, y: 0.575, lines: ["non siamo", "tutti uguali"], lime: "uguali", cues: ["non", "tutti"], hideCaps: true },
        { kind: "route", at: 1.8, dur: 2.07, y: 0.58, small: "la corsa è un", big: "Viaggio personale", lime: "personale", cues: ["viaggio"], hideCaps: true },
        // schema 8: il cursore della giornata (primo piano con il mento fino a 0,56: grafica da 0,585)
        { kind: "dayline", at: 5.5, dur: 7.6, y: 0.565, stops: [{ icon: "rise", text: "Mattino" }, { icon: "sun", text: "Pomeriggio" }, { icon: "moon", text: "Sera tardi" }], cues: ["mattino", "pomeriggio", "sera"] },
        // schema 10: la barra passa, cancella e riscrive
        { kind: "rewrite", at: 14.6, dur: 4.9, y: 0.5, small: "può cambiare", a: ["da stagione", "a stagione"], b: ["da periodo", "a periodo"], cues: ["da", "a", "da", "a"] },
        { kind: "alarm", at: 20.3, dur: 2.88, y: 0.5, small: "correre", big: "all'alba", tail: "Impossibile?", cues: ["impossibile"] },
        { kind: "press", at: 25.45, dur: 2.3, y: 0.5, small: "non deve essere una", big: "Forzatura", cues: ["forzatura"] },
        // schema 11: fondo chiaro con il disco dietro Daniele (scontorno largo); si apre a cerchio, finisce sullo stacco (fotogramma 886)
        { kind: "halo", at: 27.9, dur: 1.6333, cut: "ytcn30/cut/J2_halo.mov", cutW: 1728, cutFrom: 27.9, small: "un momento di", big: "Connessione", cues: ["connessione"] },
      ],
      zooms: [],
      sfx: [
        { at: 0.06, file: "whoosh", vol: 0.1 },
        { at: 2.64, word: "viaggio", file: "zip", vol: 0.08 },
        { at: 7.02, word: "mattino", file: "tick", vol: 0.1 },
        { at: 17.18, word: "da", file: "swish", vol: 0.09 },
        { at: 20.3, file: "blip", vol: 0.08 },
        { at: 26.54, word: "forzatura", file: "scatto", vol: 0.12 },
        { at: 27.9, file: "pop", vol: 0.09 },
      ],
      cta: { word: "NEI COMMENTI", title: "E tu quando dai il meglio: mattina o sera?", sub: "", offer: ["Com'è la tua esperienza?"], label: "Raccontacelo", typed: "Io corro meglio…", dm: "Grazie, ti leggiamo!" },
    },
    didascalia: CAP(`Non siamo tutti uguali, e la corsa è un viaggio personale.

C'è chi si sente pieno di energia al mattino e chi dà il meglio di sé nel pomeriggio o la sera tardi. E può cambiare da stagione a stagione, o da un periodo all'altro della vita.

Se correre all'alba ti sembra un'impresa impossibile, ascolta il tuo corpo: la corsa non deve essere una forzatura, ma un momento di connessione con te stesso.`, "E tu quando dai il meglio: mattina o sera? Com'è la tua esperienza? Raccontacelo nei commenti."),
  },
  {
    id: "J3-regolarita",
    title: "La regolarità è tutto",
    cover: { frame: 1004, kicker: KICKER, lines: ["La regolarità", "è tutto"], accent: "è tutto" },
    props: {
      ...base,
      master: master("J3-regolarita"),
      // «La regolarità è tutto. … Ecco, se ne hai la possibilità, scegli un orario e cerca di rispettarlo.» (con lo studio del Journal of Physiology)
      segments: cut([89.3, 141.68]),
      font2: "serif",
      elements: [
        // apertura in sola grafica (prima bacheca, pin del 5/12): pannello scuro, linea lime, le parole del parlato; lampo e si passa al volto
        { kind: "gopen", at: 0, dur: 2.5, small: "la", lines: ["Regolarità", "è tutto."], cues: ["regolarità", "è"], hideCaps: true },
        { kind: "notbut", at: 4.5, dur: 5.7, y: 0.5, small: "la chiave", a: "L'orario", b: "La costanza", cues: ["l'orario", "costanza"] },
        { kind: "beatline", at: 12.5, dur: 3.9, y: 0.5, small: "il corpo è come un", big: "Orologio", tail: "Ritmi regolari", cues: ["orologio", "ritmi"] },
        { kind: "link2", at: 16.6, dur: 5.15, y: 0.5, a: "Più costanti", b: "Più ci adattiamo", b2: "E miglioriamo", cues: ["più", "più", "e"] },
        { kind: "loop2", at: 24.0, dur: 4.5, y: 0.555, small: "circolo virtuoso", a: "Allenamento", b: "Recupero", cues: ["allenamento", "recupero"] },
        { kind: "balance", at: 28.9, dur: 3.4, y: 0.52, small: "routine coerente", big: "Equilibrio", cues: ["equilibrio"] },
        // lo studio (bacheca 2, schema 5): fogli in profondità DIETRO Daniele (scontorno dal master, alla sua grandezza) e scheda davanti
        { kind: "study", at: 35.1, dur: 2.85, y: 0.515, cut: "ytcn30/cut/J3_study.mov", cutFrom: 35.0, tag: "Studio", small: "pubblicato sul", big: "Journal of Physiology", cues: ["journal"] },
        { kind: "sync", at: 38.7, dur: 4.3, y: 0.52, a: "Sempre alla stessa ora", b: "Orologio biologico", cues: ["sempre", "sincronizzare", "l'orologio"] },
        { kind: "xlist", at: 43.4, dur: 4.3, y: 0.5, mode: "check", size: 94, items: ["Più efficacia", "Più adattamento"], cues: ["l'efficacia", "l'adattamento"] },
        { kind: "week", at: 49.7, dur: 2.1, y: 0.5, big: "Scegli un orario", tail: "E rispettalo", cues: ["scegli", "e"] },
      ],
      zooms: [{ at: 10.55, dur: 0.95, scale: 1.07 }, { at: 32.4, dur: 2.5, scale: 1.06 }],
      sfx: [
        { at: 0.06, file: "cassa", vol: 0.12 },
        { at: 8.68, word: "costanza", file: "ding", vol: 0.07 },
        { at: 12.72, word: "orologio", file: "tick", vol: 0.1 },
        { at: 16.6, file: "swish", vol: 0.09 },
        { at: 24.0, file: "whoosh", vol: 0.09 },
        { at: 31.16, word: "equilibrio", file: "pop", vol: 0.09 },
        { at: 35.1, file: "zip", vol: 0.08 },
        { at: 40.9, word: "sincronizzare", file: "scatto", vol: 0.11 },
        { at: 49.82, word: "scegli", file: "blip", vol: 0.08 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`La regolarità è tutto.

La chiave per migliorare come runner non è l'orario in cui corri, ma la costanza con cui lo fai. Il nostro corpo è come un orologio: è programmato per rispondere a ritmi regolari.

Uno studio pubblicato sul Journal of Physiology ha evidenziato che allenarsi sempre alla stessa ora può sincronizzare l'orologio biologico, migliorando l'efficacia dell'allenamento e facilitando l'adattamento del corpo.

Se ne hai la possibilità, scegli un orario e cerca di rispettarlo.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },
  {
    id: "J4-mattino",
    title: "5 vantaggi di correre al mattino",
    cover: { frame: 1200, kicker: KICKER, lines: ["5 vantaggi", "di correre", "al mattino"], accent: "al mattino" },
    props: {
      ...base,
      master: master("J4-mattino"),
      // «Correre al mattino offre freschezza fisica e freschezza mentale … per affrontare sfide sia sportive che personali.»
      segments: cut([151.22, 209.02]),
      font2: "serif",
      elements: [
        // bacheca 2, schema 6: intestazione a passi «1 — 2 — 3 — 4 — 5» (il pallino salta sul passo in corso) + numero gigante accanto al titolo
        { kind: "hook5", at: 0, dur: 1.75, y: 0.54, num: 5, big: "Vantaggi", cues: ["correre"] },
        { kind: "stepn", at: 1.85, dur: 2.25, y: 0.54, n: 1, lines: ["Freschezza", "fisica e mentale"], cues: ["freschezza", "fisica"] },
        { kind: "charge", at: 4.5, dur: 3.3, y: 0.5, a: "Corpo riposato", b: "Pronto a partire", cues: ["corpo", "pronto"] },
        { kind: "stepn", at: 7.9, dur: 2.7, y: 0.53, n: 2, lines: ["Boost", "alla tua giornata"], cues: ["boost", "alla"] },
        { kind: "dial", at: 11.4, dur: 4.1, y: 0.515, a: "Più energico", b: "Più produttivo", cues: ["più", "produttivo"] },
        // inquadratura stretta (mento a 0,59): solo i pallini e una riga
        { kind: "stepn", at: 16.3, dur: 2.4, y: 0.612, n: 3, compact: true, lines: ["Maggiore costanza"], cues: ["maggiore"] },
        { kind: "guard", at: 20.2, dur: 5.6, y: 0.57, items: ["Impegni imprevisti", "Stanchezza serale"], cues: ["impegni", "stanchezza"] },
        { kind: "seal", at: 29.3, dur: 4.1, y: 0.525, a: "Routine", b: "Costante", small: "elemento chiave", cues: ["routine", "costante", "elemento"] },
        { kind: "stepn", at: 35.85, dur: 2.6, y: 0.52, n: 4, lines: ["Ritmi", "circadiani"], cues: ["ritmi", "circadiani"] },
        // giorno e notte DIETRO Daniele (scontorno dal master, alla sua grandezza): il sole scende, la luna sale; esce sullo stacco (fotogramma 1252)
        { kind: "swave", at: 38.6, dur: 3.1333, y: 0.5, big: "Ritmo sonno-veglia", cut: "ytcn30/cut/J4_notte.mov", cutFrom: 38.6, cues: ["sonno-veglia"] },
        { kind: "zzz", at: 42.4, dur: 4.2, y: 0.505, a: "Addormentamento rapido", b: "Sonno di qualità", cues: ["addormentamento", "sonno"] },
        { kind: "stepn", at: 47.1, dur: 2.9, y: 0.58, n: 5, compact: true, lines: ["Più disciplina"], cues: ["disciplina"] },
        { kind: "bricks", at: 50.3, dur: 4.1, y: 0.5, a: "Disciplina", b: "Mentalità", cues: ["disciplina", "mentalità"] },
        { kind: "halves", at: 54.6, dur: 2.6, y: 0.54, small: "sfide", a: "Sportive", b: "Personali", cues: ["sfide", "sportive", "personali"] },
      ],
      zooms: [{ at: 25.95, dur: 1.15, scale: 1.06 }, { at: 33.8, dur: 1.85, scale: 1.07 }],
      sfx: [
        { at: 0.04, file: "cassa", vol: 0.12 },
        { at: 1.86, word: "freschezza", file: "pop", vol: 0.08 },
        { at: 6.76, word: "pronto", file: "ding", vol: 0.07 },
        { at: 8.38, word: "boost", file: "whoosh-veloce", vol: 0.08 },
        { at: 17.4, word: "maggiore", file: "click", vol: 0.09 },
        { at: 20.86, word: "impegni", file: "impatto", vol: 0.08 },
        { at: 36.92, word: "ritmi", file: "blip", vol: 0.08 },
        { at: 38.6, file: "swish", vol: 0.08 },
        { at: 48.54, word: "disciplina", file: "scatto", vol: 0.1 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Cinque vantaggi di correre al mattino.

1. Freschezza fisica e mentale: hai appena dormito, il corpo è riposato ed è pronto a partire.
2. Un boost alla tua giornata: dopo una corsa mattutina ti senti più energico e produttivo per molte ore.
3. Maggiore costanza: impegni imprevisti e stanchezza serale non interferiscono con l'allenamento.
4. Ritmi circadiani regolati: ti addormenti più in fretta e dormi meglio.
5. Più disciplina: svegliarsi presto per correre rafforza la mentalità con cui affronti le sfide, sportive e personali.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },  {
    id: "J5-contro",
    title: "I contro di correre al mattino",
    cover: { frame: 1184, kicker: KICKER, lines: ["I contro", "di correre", "al mattino"], accent: "I contro" },
    props: {
      ...base,
      master: master("J5-contro"),
      // «I contro di correre al mattino. Innanzitutto la rigidità muscolare e articolare … soprattutto se si ricercano intensità elevate.»
      segments: cut([211.19, 257.93]),   // fine prima dello stacco di 257,97 (con la coda al rallentatore un fotogramma dell'inquadratura dopo si vedrebbe)
      font2: "serif",
      elements: [
        { kind: "contro", at: 0, dur: 1.8167, y: 0.58, pre: "I", big: "Contro", small: "di correre al mattino", cues: ["contro", "di"], hideCaps: true },
        { kind: "minus2", at: 2.4667, dur: 4.7, y: 0.575, items: ["Rigidità", "Disidratazione"], cues: ["rigidità", "disidratazione"] },
        { kind: "hinge", at: 8.6667, dur: 4.9, y: 0.5, a: "Muscoli e articolazioni", b: "Più rigidi", cues: ["muscoli", "più"] },
        { kind: "drop", at: 14.1167, dur: 2.95, y: 0.52, small: "il corpo è", big: "Più disidratato", cues: ["più"] },
        // la soluzione: frecce di calore che salgono DIETRO Daniele (scontorno dal master, alla sua grandezza); esce sullo stacco (fotogramma 672)
        { kind: "warm", at: 17.9667, dur: 4.4333, y: 0.52, small: "ancora più importante", big: "Riscaldamento", cut: "ytcn30/cut/J5_caldo.mov", cutFrom: 17.9667, hardOut: true, cues: ["gran"] },
        { kind: "lowbars", at: 23.3667, dur: 3.3, y: 0.535, big: "Energia più bassa", cues: ["energia"] },
        { kind: "tank", at: 27.5667, dur: 4.3, y: 0.575, big: "Glicogeno", tail: "ridotto", cues: ["glicogeno", "ridotti"] },
        { kind: "plate", at: 34.2667, dur: 3.4, y: 0.58, big: "A digiuno", cues: ["digiuno"] },
        { kind: "downline", at: 38.9667, dur: 5.6, y: 0.51, a: "Affaticamento precoce", b: "Performance inferiori", cues: ["affaticamento", "performance"] },
      ],
      zooms: [{ at: 31.0667, dur: 2.1, scale: 1.06 }],
      sfx: [
        { at: 0.1, file: "cassa", vol: 0.12 },
        { at: 2.75, word: "rigidità", file: "scatto", vol: 0.09 },
        { at: 8.97, word: "muscoli", file: "click", vol: 0.08 },
        { at: 15.81, word: "più", file: "blip", vol: 0.08 },
        { at: 20.79, word: "gran", file: "whoosh", vol: 0.08 },
        { at: 24.43, word: "energia", file: "swish", vol: 0.08 },
        { at: 29.09, word: "ridotti", file: "zip", vol: 0.07 },
        { at: 34.87, word: "digiuno", file: "ding", vol: 0.07 },
        { at: 40.15, word: "affaticamento", file: "pop", vol: 0.08 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Correre al mattino ha anche dei contro.

Rigidità e disidratazione: dopo una notte di riposo muscoli e articolazioni possono essere più rigidi e meno pronti, e il corpo è naturalmente più disidratato. Per questo diventa ancora più importante fare un gran bel riscaldamento.

Livelli di energia più bassi: al mattino presto il corpo ha livelli di glicogeno ridotti, soprattutto se corri a digiuno. Se non ci sei abituato, puoi sentire un affaticamento precoce o avere performance inferiori, soprattutto alle intensità elevate.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },  {
    id: "J6-sonno",
    title: "Correre presto può toglierti sonno",
    cover: { frame: 418, kicker: KICKER, lines: ["Correre presto", "può toglierti", "sonno"], accent: "sonno" },
    props: {
      ...base,
      master: master("J6-sonno"),
      // «Un contro è la possibile interferenza con il sonno … fare sessioni intense al mattino diventa addirittura controproducente.»
      segments: cut([258.79, 287.64]),
      font2: "serif",
      elements: [
        // la seconda riga viene tagliata in diagonale: le due metà si staccano
        { kind: "slice", at: 0, dur: 4.3, y: 0.535, a: "Interferenza", b: "con il sonno", cues: ["interferenza", "sonno"] },
        { kind: "hoursbar", at: 4.9, dur: 3.2, y: 0.535, big: "Meno ore di sonno", cues: ["ridurre", "ore"] },
        { kind: "rings2", at: 8.5, dur: 4.45, y: 0.55, small: "qualità del recupero", a: "Fisico", b: "Mentale", cues: ["qualità", "fisico", "mentale"] },
        { kind: "capped", at: 13.1, dur: 3.4, y: 0.545, big: "Performance limitata", small: "per sessioni intense", cues: ["performance", "limitata", "sessioni"] },
        { kind: "flame", at: 17.3, dur: 4.6, y: 0.5, small: "appena svegli", a: "Meno predisposto", b: "Alta intensità", cues: ["meno", "alta"] },
        // buio e neve DIETRO Daniele (scontorno dal master, alla sua grandezza), tre scritte in fila sul petto; passa sopra due stacchi
        { kind: "winter", at: 22.0, dur: 6.22, y: 0.52, cut: "ytcn30/cut/J6_inverno.mov", cutFrom: 22.0, a: "Mesi bui e freddi", b: "Sessioni intense", c: "Controproducente", cues: ["mesi", "sessioni", "addirittura"] },
      ],
      // lento avvicinamento nella prima inquadratura (torna a posto prima dello stacco al fotogramma 92)
      zooms: [{ at: 0.1, dur: 2.9, scale: 1.07 }],
      sfx: [
        { at: 2.77, file: "impatto", vol: 0.09 },
        { at: 5.65, word: "ridurre", file: "tick", vol: 0.08 },
        { at: 10.37, word: "fisico", file: "blip", vol: 0.07 },
        { at: 14.25, word: "limitata", file: "scatto", vol: 0.09 },
        { at: 20.95, word: "alta", file: "whoosh-veloce", vol: 0.07 },
        { at: 22.0, file: "swish", vol: 0.08 },
        { at: 26.89, word: "addirittura", file: "pop", vol: 0.08 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Un contro di correre al mattino: la possibile interferenza con il sonno.

Svegliarsi troppo presto per correre potrebbe ridurre le ore totali di sonno, influendo negativamente sulla qualità del recupero fisico e mentale.

E le sessioni intense? Appena svegli il corpo è meno predisposto per le attività ad alta intensità. Nei mesi più bui e freddi, fare sessioni intense al mattino diventa addirittura controproducente.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },  {
    id: "J7-accorgimenti",
    title: "Se corri al mattino, fai così",
    cover: { frame: 720, kicker: KICKER, lines: ["Se corri", "al mattino", "fai così"], accent: "fai così" },
    props: {
      ...base,
      master: master("J7-accorgimenti"),
      // «Se decidi di correre al mattino è importante fare un riscaldamento più lungo … e di non sacrificare troppo le ore di sonno.»
      segments: cut([288.3, 320.05]),
      font2: "serif",
      elements: [
        { kind: "dawn", at: 0, dur: 2.2, y: 0.5, a: "Correre al", b: "mattino", cues: ["decidi", "mattino"], lightFrom: 1 },
        // grande cronometro DIETRO Daniele (scontorno dal master, alla sua grandezza): l'arco si allunga su «più lungo»
        { kind: "clockback", at: 2.5, dur: 4.7, y: 0.55, cy: 0.29, cut: "ytcn30/cut/J7_crono.mov", cutFrom: 2.5, a: "Riscaldamento", b: "più lungo", cues: ["riscaldamento", "più"] },
        { kind: "vise", at: 7.5, dur: 5.8, y: 0.547, items: ["Muscoli", "Tendini", "Articolazioni"], small: "più rigidi dopo la notte", cues: ["muscoli", "tendini", "articolazioni", "rigidi"] },
        { kind: "resize", at: 13.9, dur: 3.4, y: 0.565, small: "adatta", big: "L'intensità", cues: ["adatta", "intensità"] },
        { kind: "calmline", at: 17.6, dur: 4.4, y: 0.565, small: "un'esperienza", a: "Più piacevole", b: "Meno stressante", cues: ["più", "meno"] },
        { kind: "todo3", at: 23.3, dur: 7.7, y: 0.56, items: ["Idratati bene", "Pasto equilibrato", "Ore di sonno intatte"], cues: ["idratarti", "pasto", "sacrificare"] },
      ],
      zooms: [],
      sfx: [
        { at: 0.9, word: "correre", file: "swish", vol: 0.08 },
        { at: 4.56, word: "più", file: "tick", vol: 0.08 },
        { at: 11.58, word: "rigidi", file: "scatto", vol: 0.09 },
        { at: 14.98, word: "intensità", file: "zip", vol: 0.07 },
        { at: 19.28, word: "piacevole", file: "whoosh", vol: 0.07 },
        { at: 23.7, word: "idratarti", file: "pop", vol: 0.08 },
        { at: 26.54, word: "pasto", file: "click", vol: 0.07 },
        { at: 29.56, word: "sacrificare", file: "ding", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Se decidi di correre al mattino, cinque accorgimenti.

1. Fai un riscaldamento più lungo rispetto al resto della giornata: muscoli, tendini e articolazioni potrebbero essere più rigidi dopo il riposo notturno.
2. Adatta l'intensità delle sessioni mattutine, per un'esperienza più piacevole e meno stressante per il corpo.
3. Idratati adeguatamente.
4. Pianifica un pasto equilibrato post allenamento.
5. Non sacrificare troppo le ore di sonno.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },  {
    id: "J8-sera",
    title: "I pro di correre la sera",
    cover: { frame: 774, kicker: KICKER, lines: ["I pro", "di correre", "la sera"], accent: "I pro" },
    props: {
      ...base,
      master: master("J8-sera"),
      // «La sera. Quali sono i pro? Innanzitutto una temperatura corporea ottimale … di essere ben idratati e ben nutriti.»
      segments: cut([323.69, 359.08]),
      font2: "serif",
      elements: [
        // esce sullo stacco (fotogramma 54)
        { kind: "tabs", at: 0, dur: 1.8, y: 0.49, big: "La sera", a: "Pro", b: "Contro", hardOut: true, cues: ["sera", "quali"], lightFrom: 1 },
        { kind: "fillword", at: 2.6, dur: 3.15, y: 0.585, big: "Temperatura", b: "corporea", c: "ottimale", cues: ["corporea", "ottimale"], lightFrom: 1 },
        { kind: "daycurve", at: 6.0, dur: 5.6, y: 0.58, small: "seconda parte della giornata", big: "Picco naturale", cues: ["seconda", "picco"] },
        { kind: "kin3", at: 11.75, dur: 5.55, y: 0.555, small: "migliora", items: ["Flessibilità", "Potenza", "Velocità di reazione"], cues: ["flessibilità", "potenza", "velocità"] },
        { kind: "duelbars", at: 17.75, dur: 3.35, y: 0.5, a: "Mattina", b: "Sera", big: "Prestazioni migliori", cues: ["prestazioni"] },
        { kind: "bolt", at: 22.6, dur: 1.7, y: 0.588, a: "Sessioni", b: "più intense", cues: ["sessioni", "più"] },
        // nastro delle ore che scorre DIETRO Daniele (scontorno dal master, alla sua grandezza); sul petto le scritte, una dopo l'altra
        { kind: "hourtape", at: 24.6, dur: 10.0, y: 0.56, ty: 0.3, cut: "ytcn30/cut/J8_ore.mov", cutFrom: 24.6, a: "Più tempo", small: "per prepararsi", b: "Fisicamente", c: "Mentalmente", d: "Idratati e nutriti", cues: ["più", "fisicamente", "mentalmente", "essere"] },
      ],
      zooms: [{ at: 21.2, dur: 1.33, scale: 1.06 }],
      sfx: [
        { at: 0.29, word: "sera", file: "swish", vol: 0.08 },
        { at: 5.07, word: "ottimale", file: "blip", vol: 0.07 },
        { at: 10.39, word: "picco", file: "ding", vol: 0.07 },
        { at: 14.57, word: "potenza", file: "impatto", vol: 0.09 },
        { at: 15.77, word: "velocità", file: "whoosh-veloce", vol: 0.07 },
        { at: 18.91, word: "prestazioni", file: "pop", vol: 0.08 },
        { at: 22.61, word: "sessioni", file: "zip", vol: 0.08 },
        { at: 26.89, word: "più", file: "tick", vol: 0.07 },
        { at: 32.79, word: "essere", file: "click", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Correre la sera: quali sono i pro?

Una temperatura corporea ottimale: nella seconda parte della giornata è al suo picco naturale, e questo migliora la flessibilità muscolare, la potenza e la velocità di reazione. Per questo le prestazioni sono migliori rispetto alla mattina, soprattutto nelle sessioni più intense.

In più, durante il giorno hai più tempo per prepararti fisicamente e mentalmente all'allenamento, e puoi assicurarti di essere ben idratato e ben nutrito.`, COACH("Vuoi una routine di corsa su misura per te?"), "correrelasera"),
  },  {
    id: "J9-tensioni",
    title: "Corri la sera e dormi meglio",
    cover: { frame: 290, kicker: KICKER, lines: ["Corri la sera", "e dormi", "meglio"], accent: "meglio" },
    props: {
      ...base,
      master: master("J9-tensioni"),
      // revisione del 6/12 sera: sottotitoli sobri sotto le grafiche e un po' più in basso (più aria tra grafica e sottotitoli)
      capQuiet: true,
      capShift: 75,
      // «Correre alla sera, inoltre, un ottimo modo per scaricare le tensioni … allenamenti aerobici e a media, bassa intensità.»
      segments: cut([359.32, 388.26]),
      font2: "serif",
      elements: [
        // la tensione DIETRO Daniele (scontorno dal master, alla sua grandezza) = nuvole vere di temporale (Mixkit n. 21576, licenza gratuita)
        // che si illuminano da dentro; su «scaricare» si aprono e torna la scena vera. Ross 6/12 sera: via le saette rosse disegnate. Esce sullo stacco
        { kind: "release", at: 0, dur: 3.7667, y: 0.622, cx: 0.45, cy: 0.3, cut: "ytcn30/cut/J9_tensioni.mov", cutFrom: 0, small: "correre la sera", big: "Scarica le tensioni", hardOut: true, hideCaps: true, cues: ["correre", "scaricare"], storm: "ytcn30/cut/J9_nubi.mp4", flashAt: [0.55, 1.75] },
        { kind: "seesaw", at: 5.75, dur: 6.5, y: 0.548, a: "Umore", b: "Ansia", big: "Mente rilassata", small: "prima di dormire", cues: ["umore", "ansia", "rilassarsi", "prima"] },
        { kind: "plusburst", at: 12.6, dur: 2.55, y: 0.53, small: "molti", big: "Benefici per il sonno", cues: ["molti", "benefici"] },
        { kind: "uturn", at: 15.4, dur: 2.9, y: 0.495, big: "Contrariamente", small: "a quanto si crede", cues: ["contrariamente", "quanto"] },
        { kind: "stars5", at: 18.6, dur: 1.8, y: 0.54, big: "Qualità del sonno", cues: ["migliorare", "qualità"], lightFrom: 1 },
        { kind: "deep", at: 21.2, dur: 2.45, y: 0.548, a: "Più profondo", b: "e riposante", cues: ["sonno", "profondo"] },
        // inquadratura stretta (mento fino a 0,60): scritta e fasce compatte, entrano insieme su «allenamenti»
        { kind: "zones3", at: 25.3, dur: 2.95, y: 0.618, big: "Allenamenti aerobici", items: ["Bassa", "Media", "Alta"], on: [1, 0], cues: ["allenamenti", "media", "bassa"], lightFrom: 1 },
      ],
      zooms: [{ at: 3.85, dur: 1.6, scale: 1.06 }, { at: 23.9, dur: 1.3, scale: 1.05 }],
      sfx: [
        { at: 2.56, word: "scaricare", file: "whoosh", vol: 0.08 },
        { at: 6.62, word: "umore", file: "pop", vol: 0.08 },
        { at: 7.66, word: "ansia", file: "tick", vol: 0.07 },
        { at: 9.2, word: "rilassarsi", file: "swish", vol: 0.07 },
        { at: 13.96, word: "benefici", file: "ding", vol: 0.07 },
        { at: 15.6, file: "zip", vol: 0.07 },
        { at: 19.52, word: "qualità", file: "blip", vol: 0.07 },
        { at: 21.72, word: "più", file: "cassa", vol: 0.1 },
        { at: 27.16, word: "media", file: "click", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Correre la sera è un ottimo modo per scaricare le tensioni accumulate durante la giornata.

Può migliorare l'umore, ridurre l'ansia e aiutarti a rilassarti mentalmente prima di andare a dormire.

E ci sono molti benefici per il sonno: contrariamente a quanto si crede, l'esercizio serale può migliorare la qualità del sonno e favorire un sonno più profondo e riposante.

Questo vale per gli allenamenti aerobici a media e bassa intensità.`, COACH("Vuoi una routine di corsa su misura per te?"), "correrelasera"),
  },  {
    id: "J10-tardi",
    title: "Correre troppo tardi disturba il sonno",
    cover: { frame: 392, kicker: KICKER, lines: ["Correre", "troppo tardi", "disturba il sonno"], accent: "troppo tardi" },
    props: {
      ...base,
      master: master("J10-tardi"),
      // «Se abbiamo detto che correre la sera aiuta a migliorare il sonno, attenzione a come lo fai … dopo una corsa serale intensa.»
      segments: cut([390.79, 415.05]),
      font2: "serif",
      elements: [
        // prima la promessa (due righe), poi su «attenzione» cade il triangolo corallo
        { kind: "caution", at: 0.1, dur: 5.4, y: 0.475, lead: "Correre la sera", a: "Migliora il sonno", b: "Attenzione", tail: "a come lo fai", cues: ["correre", "migliorare", "attenzione", "come"] },
        { kind: "swap", at: 5.75, dur: 1.55, y: 0.595, big: "Anche il contrario", cues: ["anche"] },
        { kind: "lagword", at: 7.85, dur: 3.0, y: 0.575, a: "Troppo", b: "tardi", small: "con sessioni intense", cues: ["troppo", "tardi", "sessioni"] },
        // battito che accelera, calore e scintille DIETRO Daniele (scontorno dal master, alla sua grandezza); esce sullo stacco
        { kind: "surge", at: 11.0, dur: 7.3667, y: 0.577, ey: 0.36, cut: "ytcn30/cut/J10_battito.mov", cutFrom: 11.0, big: "Disturba il sonno", items: ["Ritmo cardiaco", "Temperatura", "Adrenalina"], hardOut: true, cues: ["disturbare", "ritmo", "temperatura", "adrenalina"], lightFrom: 2 },
        { kind: "buffer", at: 18.7, dur: 3.6, y: 0.525, small: "difficoltà ad", big: "Addormentarti", cues: ["difficoltà", "addormentarti"] },
      ],
      zooms: [{ at: 22.45, dur: 1.2, scale: 1.05 }],
      sfx: [
        { at: 2.09, word: "migliorare", file: "pop", vol: 0.08 },
        { at: 3.37, word: "attenzione", file: "impatto", vol: 0.09 },
        { at: 5.93, word: "anche", file: "swish", vol: 0.07 },
        { at: 8.25, word: "tardi", file: "whoosh-veloce", vol: 0.08 },
        { at: 11.11, word: "disturbare", file: "cassa", vol: 0.1 },
        { at: 14.19, word: "ritmo", file: "tick", vol: 0.07 },
        { at: 15.41, word: "temperatura", file: "blip", vol: 0.07 },
        { at: 17.55, word: "adrenalina", file: "zip", vol: 0.07 },
        { at: 20.39, word: "addormentarti", file: "scatto", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Correre la sera aiuta a migliorare il sonno, ma attenzione a come lo fai: è vero anche il contrario.

Correre troppo tardi, specialmente con sessioni intense, può disturbare il sonno: aumentano il ritmo cardiaco, la temperatura corporea e i livelli di adrenalina.

Così potresti avere difficoltà ad addormentarti o a rilassarti dopo una corsa serale intensa.`, COACH("Vuoi una routine di corsa su misura per te?"), "correrelasera"),
  },  {
    id: "J11-serali",
    title: "I contro di allenarsi la sera",
    cover: { frame: 1250, kicker: KICKER, lines: ["I contro", "di allenarsi", "la sera"], accent: "I contro" },
    props: {
      ...base,
      master: master("J11-serali"),
      // i primi due fotogrammi del master erano la coda della ripresa prima (stacco nel sorgente proprio sull'attacco di «Quali»): sostituiti col fermo del terzo
      // «Quali sono i contro dell'allenarsi la sera?» + «Dopo una giornata lavorativa o di studio … interferire con la tua routine.» + «Nonostante questi svantaggi … una routine che funziona per loro.»
      segments: cut([388.35, 390.68], [421.05, 454.24], [473.68, 484.08]),
      font2: "serif",
      elements: [
        { kind: "askcon", at: 0, dur: 2.3333, y: 0.505, lead: "Allenarsi la sera", big: "I contro?", hardOut: true, cues: ["contro"] },
        { kind: "droop", at: 5.9, dur: 3.1, y: 0.525, a: "Stanco", small: "mentalmente", b: "Svuotato", cues: ["stanco", "mentalmente", "svuotato"] },
        { kind: "sliderdown", at: 9.15, dur: 2.05, y: 0.525, big: "Qualità", small: "dell'allenamento", cues: ["ridurre", "qualità"] },
        // il sole che scende DIETRO Daniele (scontorno dal master, alla sua grandezza); esce sullo stacco
        { kind: "dusk", at: 11.3, dur: 6.2333, y: 0.48, sx: 0.8, cut: "ytcn30/cut/J11_sera.mov", cutFrom: 11.3, big: "Motivazione", small: "cala verso sera", hardOut: true, cues: ["motivazione", "calare"] },
        { kind: "slots", at: 17.7, dur: 2.9, y: 0.555, small: "difficoltà a", big: "Pianificare", cues: ["difficoltà", "pianificare"] },
        { kind: "bump3", at: 23.4, dur: 3.3, y: 0.49, items: ["Impegni sociali", "Cene", "Obblighi familiari"], hardOut: true, cues: ["impegni", "cene", "obblighi"] },
        { kind: "snip", at: 26.85, dur: 3.65, y: 0.612, big: "Ritagliarsi del tempo", accent: "tempo", cues: ["difficile", "ritagliarsi"] },
        { kind: "notif", at: 30.75, dur: 2.25, y: 0.49, big: "Imprevisti", small: "dell'ultimo minuto", cues: ["imprevisti"] },
        { kind: "glitch", at: 33.2, dur: 2.2, y: 0.47, small: "possono interferire con", big: "La tua routine", cues: ["possono", "interferire"] },
        { kind: "dotsok", at: 37.3, dur: 3.95, y: 0.555, big: "Con successo", cues: ["molte", "successo"] },
        { kind: "morphfit", at: 41.45, dur: 3.8, y: 0.515, small: "adattandosi", big: "Routine che funziona", cues: ["adattandosi", "trovando"] },
      ],
      zooms: [{ at: 2.45, dur: 2.2, scale: 1.06 }, { at: 20.9, dur: 2.3, scale: 1.06 }, { at: 35.6, dur: 1.6, scale: 1.05 }],
      sfx: [
        { at: 0.59, word: "contro", file: "impatto", vol: 0.09 },
        { at: 6.04, word: "stanco", file: "blip", vol: 0.07 },
        { at: 12.66, word: "calare", file: "whoosh", vol: 0.08 },
        { at: 18.56, word: "difficoltà", file: "tick", vol: 0.07 },
        { at: 24.48, word: "cene", file: "pop", vol: 0.08 },
        { at: 28.3, word: "ritagliarsi", file: "scatto", vol: 0.07 },
        { at: 31.5, word: "imprevisti", file: "ding", vol: 0.07 },
        { at: 33.74, word: "interferire", file: "whoosh-veloce", vol: 0.07 },
        { at: 40.12, word: "successo", file: "click", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Quali sono i contro dell'allenarsi la sera?

Dopo una giornata di lavoro o di studio potresti sentirti stanco o mentalmente svuotato, e questo può ridurre la qualità dell'allenamento. La motivazione può calare verso sera, specialmente dopo una giornata stressante o impegnativa.

Poi c'è la difficoltà a pianificare: la sera spesso coincide con impegni sociali, cene o altri obblighi familiari, ed è più difficile ritagliarsi del tempo. E gli imprevisti dell'ultimo minuto possono interferire con la tua routine.

Nonostante questi svantaggi, molte persone riescono ad allenarsi con successo la sera, adattandosi alle proprie esigenze e trovando una routine che funziona per loro.`, COACH("Vuoi una routine di corsa su misura per te?"), "correrelasera"),
  },  {
    id: "J12-luce",
    title: "Corri solo di sera? Occhio alla vitamina D",
    cover: { frame: 374, kicker: KICKER, lines: ["Corri solo di sera?", "Occhio alla", "vitamina D"], accent: "vitamina D" },
    props: {
      ...base,
      master: master("J12-luce"),
      // «Correre esclusivamente di sera riduce l'esposizione alla luce solare … durante il giorno.»
      segments: cut([458.25, 473.48]),
      font2: "serif",
      elements: [
        { kind: "raysdown", at: 0.05, dur: 4.85, y: 0.455, lead: "Solo di sera", small: "meno esposizione alla", big: "Luce solare", cues: ["correre", "riduce"] },
        // fasci di luce e gettoni «D» DIETRO Daniele (scontorno dal master, alla sua grandezza): attraversa lo stacco
        { kind: "sunbeams", at: 5.0333, dur: 4.5, y: 0.6, bx: 0.92, cut: "ytcn30/cut/J12_luce.mov", cutFrom: 5.0333, small: "produzione naturale di", big: "Vitamina D", cues: ["produzione", "vitamina"] },
        { kind: "blinds", at: 10.4, dur: 4.1, y: 0.505, lead: "Un problema", big: "Poca luce solare", small: "durante il giorno", cues: ["problema", "espone"] },
      ],
      zooms: [],
      sfx: [
        { at: 0.09, word: "correre", file: "swish", vol: 0.07 },
        { at: 2.49, word: "riduce", file: "zip", vol: 0.07 },
        { at: 7.71, word: "vitamina", file: "ding", vol: 0.07 },
        { at: 10.57, word: "problema", file: "impatto", vol: 0.09 },
        { at: 11.81, word: "espone", file: "scatto", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Correre esclusivamente di sera riduce l'esposizione alla luce solare, importante per la produzione naturale di vitamina D.

Può essere un problema per chi non si espone abbastanza alla luce del sole durante il giorno.`, COACH("Vuoi una routine di corsa su misura per te?"), "correrelasera"),
  },  {
    id: "J13-scelta",
    title: "Mattina o sera? La scelta è personale",
    cover: { frame: 294, kicker: KICKER, lines: ["La scelta", "è personale"], accent: "è personale" },
    props: {
      ...base,
      master: master("J13-scelta"),
      // «C'è davvero un momento migliore per correre? E tu preferisci correre la sera o al mattino?» + «Come tutte le cose, troviamo dei pro e dei contro … stile di vita personale.»
      segments: cut([0, 6.46], [484.24, 498.3]),
      font2: "serif",
      elements: [
        { kind: "crownq", at: 0, dur: 3.2, y: 0.545, small: "c'è davvero un", big: "Momento migliore", hardOut: true, cues: ["c'è", "momento", "correre"], lightFrom: 2 },
        { kind: "poll2", at: 3.35, dur: 3.1, y: 0.545, small: "e tu preferisci?", a: "Sera", b: "Mattino", hardOut: true, cues: ["preferisci", "sera", "mattino"], lightFrom: 1 },
        { kind: "proscons2", at: 7.5, dur: 4.0, y: 0.475, a: "Mattina", b: "Sera", cues: ["pro", "contro", "entrambi"] },
        { kind: "tags4", at: 15.2, dur: 4.7, y: 0.515, items: ["Personale", "Strategica", "Stagione", "Stile di vita"], cues: ["personale", "strategica", "stagione", "allo"] },
      ],
      zooms: [{ at: 11.75, dur: 2.4, scale: 1.06 }],
      sfx: [
        { at: 1.14, word: "momento", file: "impatto", vol: 0.09 },
        { at: 5.02, word: "sera", file: "blip", vol: 0.07 },
        { at: 5.94, word: "mattino", file: "tick", vol: 0.07 },
        { at: 8.24, word: "pro", file: "pop", vol: 0.08 },
        { at: 8.92, word: "contro", file: "click", vol: 0.07 },
        { at: 15.4, word: "personale", file: "swish", vol: 0.07 },
        { at: 18.06, word: "stagione", file: "whoosh-veloce", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`C'è davvero un momento migliore per correre? E tu preferisci correre la sera o al mattino?

Come tutte le cose, ci sono dei pro e dei contro in entrambi i momenti della giornata.

La scelta se allenarsi la sera o la mattina diventa puramente personale, strategica e relativa alla stagione e al tuo stile di vita.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },  {
    id: "J14-conta",
    title: "Mattina o sera? Conta come corri",
    cover: { frame: 60, kicker: KICKER, lines: ["Conta", "come corri"], accent: "come corri" },
    props: {
      ...base,
      master: master("J14-conta"),
      // revisione del 6/12 sera: sottotitoli sobri sotto le grafiche e un po' più in basso (più aria tra grafica e sottotitoli)
      capQuiet: true,
      capShift: 75,
      // «Perché alla fine il momento della giornata in cui corri conta meno di quanto pensi … creare una routine di allenamento sostenibile.»
      segments: cut([530.58, 564.26]),
      font2: "serif",
      elements: [
        { kind: "deflate", at: 0.05, dur: 5.1, y: 0.61, lead: "Quando corri", big: "Conta meno", small: "di quanto pensi", cues: ["perché", "conta"] },
        { kind: "numroll", at: 5.4, dur: 2.5, y: 0.56, from: 1, small: "quello che conta davvero", items: ["Correre bene"], hardOut: true, cues: ["quello", "saper"] },
        { kind: "numroll", at: 8.0, dur: 4.4, y: 0.6, from: 2, items: ["Cura del corpo", "Sapersi allenare"], cues: ["prendersi", "sapersi"] },
        // DIETRO Daniele (scontorno dal master, alla sua grandezza) lo sfondo vero è una lastra di VETRO: tre colpi, tre ragnatele di crepe,
        // poi va in frantumi (Ross 6/12: via le crepe rosse disegnate). `plate` = sfondo senza la persona (scripts/ai/plate.py)
        { kind: "cracks", at: 13.15, dur: 5.6, y: 0.525, cut: "ytcn30/cut/J14_crepe.mov", cutFrom: 13.15, plate: "ytcn30/cut/J14_lastra.jpg", items: ["Corri male", "Corpo non preparato", "Non ti sai allenare"], small: "rischi di", big: "Infortunarti", cues: ["corri", "corpo", "non", "rischi"] },
        { kind: "sameboth", at: 18.9, dur: 3.35, y: 0.525, small: "a prescindere", a: "Sera", b: "Mattina", hardOut: true, cues: ["prescindere", "sera", "mattina"], lightFrom: 1 },
        { kind: "relearn", at: 25.65, dur: 2.95, y: 0.515, small: "la cosa più importante", big: "Reimparare a correre", cues: ["cosa", "reimparare"] },
        { kind: "sustain", at: 29.6, dur: 3.4, y: 0.545, a: "Ascolta il corpo", b: "Routine sostenibile", cues: ["corpo", "routine"] },
      ],
      zooms: [{ at: 22.45, dur: 3.0, scale: 1.06 }],
      sfx: [
        { at: 3.28, word: "conta", file: "pop", vol: 0.08 },
        { at: 6.72, word: "saper", file: "tick", vol: 0.07 },
        { at: 7.98, word: "prendersi", file: "blip", vol: 0.07 },
        { at: 17.44, word: "rischi", file: "impatto", vol: 0.09 },
        { at: 18.86, word: "prescindere", file: "swish", vol: 0.07 },
        { at: 27.02, word: "reimparare", file: "whoosh", vol: 0.08 },
        { at: 31.42, word: "routine", file: "ding", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Alla fine il momento della giornata in cui corri conta meno di quanto pensi.

Quello che conta davvero è saper correre bene, prenderti cura del tuo corpo e saperti allenare correttamente. Perché se corri male, non hai un corpo preparato per correre e non ti sai allenare, rischi di infortunarti a prescindere che tu corra la sera o la mattina.

Che tu sia un corridore mattutino o serale, la cosa più importante è reimparare a correre correttamente, ascoltare il tuo corpo e creare una routine di allenamento sostenibile.`, COACH("Vuoi una routine di corsa su misura per te?")),
  },
];

/* ───────── Revisione di Ross (6/12 sera) ─────────
   J6 «manca riferimento al soggetto del video, ovvero alla corsa al mattino»: in testa la frase «I contro di correre al mattino.» (211,19-213,0),
   poi il reel com'era (grafiche e suoni portati avanti con `carry`).
   J13 «non ha senso così: fanne un video più lungo attaccando la parte su pro e contro di allenarsi la mattina o la sera»: tra la domanda
   d'apertura e la chiusura («la scelta è personale») entra un riassunto dei pro e dei contro, una frase per voce, con le schede `verdict`. */
const old30 = (id: string) => RAW30.find((r) => r.id === id)!;

const SEG6 = cut([211.19, 213.0], [258.79, 287.64]);
const j6 = carry(old30("J6-sonno"), SEG6);
const J6: ReelDef = {
  ...old30("J6-sonno"),
  title: "Un contro di correre al mattino: il sonno",
  cover: { ...old30("J6-sonno").cover!, frame: Math.round(fromSrc(258.79 + 418 / 30, SEG6) * 30), lines: ["Correre al mattino", "può toglierti", "sonno"], accent: "sonno" },
  props: {
    ...old30("J6-sonno").props,
    segments: SEG6,
    capQuiet: true,
    capShift: 75,
    elements: [
      // apertura nuova: dice l'argomento (ripete il parlato, sottotitoli nascosti); esce prima dello stacco tra i due pezzi
      { kind: "slab", at: 0, dur: 1.7, y: 0.56, hideCaps: true, small: "I contro di", big: "Correre", big2: "al mattino", onAt: [0.75, 1.1] },
      ...j6.elements,
    ],
    sfx: [{ at: 0, file: "cassa", vol: 0.1 }, ...j6.sfx],
    zooms: j6.zooms,
  },
  didascalia: old30("J6-sonno").didascalia,
};

// J13: i pezzi (inizio nel silenzio dopo lo stacco, fine nel silenzio prima dello stacco dopo)
const SEG13 = cut(
  [0, 6.46],            // C'è davvero un momento migliore per correre? E tu preferisci correre la sera o al mattino?
  [148.03, 166.74],     // Iniziamo con i pro, con i vantaggi di correre la mattina … freschezza … boost alla tua giornata …
  [211.19, 218.32],     // I contro di correre al mattino. Innanzitutto la rigidità muscolare e articolare, nonché la disidratazione.
  [320.13, 329.5],      // Andiamo a vedere ora i pro e i contro di allenarsi la sera. Quali sono i pro? … temperatura corporea ottimale:
  [341.32, 347.74],     // Questo favorisce prestazioni migliori rispetto alla mattina, soprattutto per le sessioni più intense.
  [359.38, 364.8],      // Correre alla sera è inoltre un ottimo modo per scaricare le tensioni accumulate durante la giornata
  [388.33, 390.66],     // Quali sono i contro dell'allenarsi la sera?
  [398.27, 408.96],     // correre troppo tardi, specialmente con sessioni intense, può disturbare il sonno …
  [415.2, 419.86],      // Altro contro è il maggior rischio di distrazioni e stanchezza.
  [484.24, 498.3],      // Come tutte le cose, troviamo dei pro e dei contro in entrambi i momenti … la scelta … personale …
);
const s13 = (src: number) => fromSrc(src, SEG13);
const j13 = carry(old30("J13-scelta"), SEG13);
const V13 = (src: number, dur: number, side: string, sign: "pro" | "contro", rest: { big: string; lime?: string; small?: string; cues: string[]; y: number; bare?: boolean }): Element =>
  ({ kind: "verdict", at: s13(src), dur, y: rest.y, side, sign, big: rest.big, lime: rest.lime, small: rest.small, bare: rest.bare, cues: rest.cues });
const J13: ReelDef = {
  ...old30("J13-scelta"),
  title: "Mattina o sera? I pro e i contro",
  cover: { ...old30("J13-scelta").cover!, frame: Math.round(s13(487.57) * 30), lines: ["Mattina o sera?", "Pro e contro"], accent: "Pro e contro" },
  props: {
    ...old30("J13-scelta").props,
    segments: SEG13,
    capQuiet: true,
    capShift: 75,
    elements: [
      ...j13.elements.slice(0, 2),
      // `y` = appena sotto il mento di ogni inquadratura (scripts/f_facecheck.ts); dove il mento è basso la scheda è su una riga sola
      // (o senza targhetta, `bare`) per restare ad almeno 150 px dai sottotitoli
      V13(148.17, 2.85, "Mattina", "pro", { y: 0.5, big: "I vantaggi", lime: "vantaggi", cues: ["vantaggi"] }),
      V13(151.33, 5.0, "Mattina", "pro", { y: 0.53, big: "Freschezza", lime: "Freschezza", small: "fisica e mentale", cues: ["freschezza", "fisica"] }),
      V13(159.1, 7.2, "Mattina", "pro", { y: 0.51, big: "Boost alla giornata", lime: "Boost", small: "più energico e produttivo", cues: ["boost", "energico"] }),
      V13(211.24, 1.7, "Mattina", "contro", { y: 0.56, big: "I contro", lime: "contro", cues: ["contro"] }),
      V13(213.14, 4.9, "Mattina", "contro", { y: 0.55, big: "Rigidità e disidratazione", lime: "disidratazione", cues: ["rigidità"] }),
      V13(320.3, 4.9, "Sera", "pro", { y: 0.5, big: "I pro", lime: "pro", cues: ["pro"] }),
      V13(325.6, 3.65, "Sera", "pro", { y: 0.565, big: "Temperatura ottimale", lime: "ottimale", cues: ["temperatura"] }),
      V13(341.45, 5.9, "Sera", "pro", { y: 0.55, big: "Prestazioni migliori", lime: "migliori", cues: ["prestazioni"] }),
      V13(359.48, 5.0, "Sera", "pro", { y: 0.607, bare: true, big: "Scarichi le tensioni", lime: "tensioni", cues: ["scaricare"] }),
      V13(388.4, 2.0, "Sera", "contro", { y: 0.5, big: "I contro", lime: "contro", cues: ["contro"] }),
      V13(398.38, 5.6, "Sera", "contro", { y: 0.55, big: "Tardi disturba il sonno", lime: "sonno", cues: ["tardi"] }),
      V13(415.3, 4.45, "Sera", "contro", { y: 0.56, big: "Distrazioni e stanchezza", lime: "stanchezza", cues: ["rischio"] }),
      ...j13.elements.slice(2),
    ],
    zooms: [{ at: s13(155.6), dur: 3.0, scale: 1.06 }, { at: s13(404.2), dur: 4.4, scale: 1.06 }, ...j13.zooms],
    sfx: [
      ...j13.sfx.filter((s) => s.at < 6.4),
      { at: s13(148.1), file: "whoosh", vol: 0.08 },
      { at: s13(151.9), word: "freschezza", file: "pop", vol: 0.08 },
      { at: s13(159.6), word: "boost", file: "zip", vol: 0.08 },
      { at: s13(211.25), file: "scatto", vol: 0.09 },
      { at: s13(320.35), file: "whoosh", vol: 0.08 },
      { at: s13(326.2), word: "temperatura", file: "ding", vol: 0.07 },
      { at: s13(360.9), word: "scaricare", file: "swish", vol: 0.07 },
      { at: s13(388.42), file: "cassa", vol: 0.1 },
      { at: s13(399.0), word: "tardi", file: "zip", vol: 0.07 },
      ...j13.sfx.filter((s) => s.at >= 6.4),
    ],
  },
  didascalia: CAP(`C'è davvero un momento migliore per correre? Mattina o sera, ecco i pro e i contro.

Mattina, i pro: freschezza fisica e mentale, e un boost alla giornata (più energico e produttivo per molte ore).
Mattina, i contro: rigidità muscolare e articolare, e disidratazione.

Sera, i pro: temperatura corporea ottimale, quindi prestazioni migliori nelle sessioni più intense, e scarichi le tensioni della giornata.
Sera, i contro: correre troppo tardi, con sessioni intense, può disturbare il sonno; e c'è più rischio di distrazioni e stanchezza.

Come tutte le cose, ci sono pro e contro in entrambi i momenti: la scelta diventa personale, strategica e relativa alla stagione e al tuo stile di vita.`, COACH("Vuoi una routine di corsa su misura per te?")),
};

/** serie J dopo la revisione */
export const REELS30: ReelDef[] = RAW30.map((r) => (r.id === "J6-sonno" ? J6 : r.id === "J13-scelta" ? J13 : r));

