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
  // Ross 6/12: la CTA parte DOPO l'ultima parola e sale su una coda al rallentatore (niente pannello sulla voce)
  tailSeconds: 0.7,
  tailSlow: 3,
  ctaLead: -0.1,
  capQuiet: true,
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
    cover: { frame: 580, kicker: KICKER, lines: ["Un passo indietro", "per andare avanti"], accent: "Un passo indietro" },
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
        { kind: "rewind2", at: 17.55, dur: 4.6, y: 0.556, a: "Camminata", b: "Corsa", big: "All'indietro", cues: ["camminata", "corsa", "all'indietro", "camminata", "corsa", "all'indietro"] },
        { kind: "scribble2", at: 22.85, dur: 2.1, y: 0.52, a: "Semplici", b: "Accessibili a tutti", cues: ["semplici", "accessibili"] },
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
  {
    id: "K2-muscoli",
    title: "I muscoli che lavorano di più",
    cover: { frame: 532, kicker: KICKER, lines: ["I muscoli che", "lavorano di più"], accent: "lavorano di più" },
    props: {
      ...base,
      master: master("K2-muscoli"),
      // «Ma quali sono i benefici di queste pratiche? … perfette per l'adattamento e il rafforzamento tendineo-muscolare.»
      segments: cut([75.13, 99.65]),
      font2: "serif",
      elements: [
        // apertura (bacheca 1, parole attorno alla testa): DIETRO Daniele l'anello che gira e i punti di domanda; sul petto la domanda
        { kind: "qring", at: 0, dur: 3.1333, cut: "ytcn27/cut/K2_domanda.mov", cutFrom: 0, cx: 0.55, cy: 0.27, r: 430, ring: false, y: 0.5, small: "quali sono i", big: "Benefici?", hardOut: true, cues: ["quali", "benefici"] },
        // le lettere partono mescolate e saltano al loro posto
        { kind: "shuffle", at: 4.9, dur: 3.6, y: 0.5, small: "il tuo corpo lavora in modo", big: "Diverso", cues: ["corpo", "diverso"] },
        // due tessere: si accende quella di cui parla
        { kind: "duotile", at: 9.62, dur: 2.5, y: 0.5, a: "Meccanico", b: "Motorio", bAt: 1.83, hardOut: true, cues: ["meccanico"] },
        // tre barre, una per muscolo; a «più intenso» vanno al massimo
        { kind: "muscle3", at: 12.3, dur: 5.9, y: 0.49, items: ["Quadricipiti", "Glutei", "Polpacci"], cues: ["quadricipiti", "glutei", "polpacci", "coinvolti", "più"] },
        { kind: "stampok", at: 18.32, dur: 1.98, y: 0.5, small: "queste attività", big: "Perfette", cues: ["queste", "perfette"] },
        // la linea sotto si ispessisce: il tessuto che si rinforza
        { kind: "forge", at: 20.42, dur: 3.3, y: 0.5, a: "Adattamento", b: "Rafforzamento", small: "di muscoli e tendini", cues: ["l'adattamento", "rafforzamento"] },
      ],
      sfx: [
        { at: 1.03, word: "benefici", file: "pop", vol: 0.09 },
        { at: 7.27, word: "diverso", file: "whoosh-veloce", vol: 0.09 },
        { at: 9.99, word: "meccanico", file: "click", vol: 0.1 },
        { at: 12.91, word: "quadricipiti", file: "swish", vol: 0.08 },
        { at: 17.05, word: "intenso", file: "cassa", vol: 0.1 },
        { at: 19.23, word: "perfette", file: "ding", vol: 0.07 },
        { at: 21.89, word: "rafforzamento", file: "impatto", vol: 0.1 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Quando cammini o corri all'indietro il tuo corpo è costretto a lavorare in modo diverso, dal punto di vista meccanico e da quello motorio.

Quadricipiti, glutei e polpacci sono tra i muscoli coinvolti in modo più intenso: per questo sono attività perfette per l'adattamento e il rafforzamento di muscoli e tendini.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K3-ginocchia",
    title: "Ginocchia allenate senza stressarle",
    cover: { frame: 230, kicker: KICKER, lines: ["Ginocchia allenate", "senza stressarle"], accent: "senza stressarle" },
    props: {
      ...base,
      master: master("K3-ginocchia"),
      // «Le articolazioni, specialmente quelle delle ginocchia, sono meno stressate … allenare, rafforzare e proteggere senza stressarle.»
      // v2 (Ross 6/12, «manca una parte del discorso»): si apre con «Stiamo parlando della camminata e della corsa all'indietro» (0:11)
      segments: cut([11.4, 14.6], [99.74, 118.06]),
      font2: "serif",
      elements: [
        // apertura: l'evidenziatore passa su «All'indietro» quando lo dice (reference «evidenziatore»)
        { kind: "hilite", at: 0.25, dur: 1.6, y: 0.52, b: "Camminata e corsa", hiAt: 0.8, ltr: true },
        // primo piano (mento a 0,56): una riga sola, più in basso
        { kind: "hilite", at: 2.0, dur: 1.2, y: 0.585, b: "All'indietro", hiAt: 0.66, hardOut: true },
        { kind: "joint", at: 3.3, dur: 3.63, y: 0.5, small: "le articolazioni", big: "Ginocchia", cues: ["articolazioni", "ginocchia"] },
        { kind: "relief", at: 7.07, dur: 3.15, y: 0.5, big: "Meno stressate", small: "della camminata tradizionale", cues: ["meno", "stressate", "camminata"] },
        { kind: "toggle", at: 10.5, dur: 5.45, y: 0.5, small: "allo stesso tempo", big: "Lavoro funzionale", cues: ["stesso", "condizione", "funzionale"] },
        { kind: "steps3", at: 17.1, dur: 3.8, y: 0.5, items: ["Allenare", "Rafforzare", "Proteggere"], cues: ["allenare", "rafforzare", "proteggere"] },
      ],
      sfx: [
        { at: 2.66, file: "zip", vol: 0.08 },
        { at: 5.8, word: "ginocchia", file: "scatto", vol: 0.09 },
        { at: 7.44, word: "stressate", file: "whoosh", vol: 0.09 },
        { at: 14.8, word: "funzionale", file: "click", vol: 0.1 },
        { at: 17.52, word: "allenare", file: "tick", vol: 0.09 },
        { at: 19.3, word: "proteggere", file: "ding", vol: 0.07 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Camminando all'indietro le articolazioni, soprattutto le ginocchia, sono meno stressate rispetto alla camminata tradizionale.

Allo stesso tempo vengono messe nella condizione di lavorare in modo funzionale: così le alleni, le rafforzi e le proteggi, senza stressarle.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K4-tecnica",
    title: "Rieduca la tua tecnica di corsa",
    cover: { frame: 302, kicker: KICKER, lines: ["Rieduca la tua", "tecnica di corsa"], accent: "tecnica di corsa" },
    props: {
      ...base,
      master: master("K4-tecnica"),
      // «camminare e correre all'indietro allena il sistema motorio … migliorare la postura e l'appoggio del piede.» (senza «Non solo:»)
      segments: cut([118.88, 134.2]),
      font2: "serif",
      elements: [
        // apertura (v2, Ross 6/12: niente rete di linee, elementi VERI): dietro Daniele quattro schede con gli spezzoni veri della camminata
        // all'indietro in pista (5:26, 5:43, 5:33, 5:56 del sorgente, ritagliati a 480x652 con ffmpeg), che si aprono a ventaglio da dietro la testa
        { kind: "fanclips", at: 0, dur: 4.9667, cut: "ytcn27/cut/K4_rete.mov", cutFrom: 0, clips: ["ytcn27/cut/K4_scheda1.mp4", "ytcn27/cut/K4_scheda2.mp4", "ytcn27/cut/K4_scheda3.mp4", "ytcn27/cut/K4_scheda4.mp4"], y: 0.5, small: "allena il", big: "Sistema motorio", hardOut: true, cues: ["allena", "sistema"] },
        // la base e il blocco che ci cade sopra
        { kind: "foundation", at: 5.9, dur: 3.3, y: 0.49, base: "Le fondamenta", top: "Corretta tecnica", cues: ["fondamenta", "corretta"] },
        // due righe: si accende quella di cui parla
        { kind: "improve2", at: 10.45, dur: 4.1, y: 0.49, small: "in particolare migliori", a: "La postura", b: "L'appoggio del piede", aAt: 2.97, bAt: 3.81, cues: ["particolare", "migliorare"] },
      ],
      sfx: [
        { at: 2.6, word: "sistema", file: "riser", vol: 0.07 },
        { at: 6.14, word: "fondamenta", file: "impatto", vol: 0.1 },
        { at: 7.56, word: "corretta", file: "cassa", vol: 0.09 },
        { at: 13.42, word: "postura", file: "tick", vol: 0.09 },
        { at: 14.26, word: "l'appoggio", file: "blip", vol: 0.08 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Camminare e correre all'indietro allena il sistema motorio e lo rieduca alle fondamenta di una corretta tecnica di corsa in avanti.

In particolare, in questo modo migliori due cose: la postura e l'appoggio del piede.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K5-equilibrio",
    title: "Più equilibrio e coordinazione",
    cover: { frame: 497, kicker: KICKER, lines: ["Più equilibrio", "e coordinazione"], accent: "Più equilibrio" },
    props: {
      ...base,
      master: master("K5-equilibrio"),
      // v2 (6/12): apre con «Quando cammini o corri all'indietro il tuo corpo è costretto a lavorare in modo diverso…» (1:18-1:27)
      // «Per non parlare dell'equilibrio e della coordinazione, che migliorano perché il cervello … l'equilibrio e la stabilità.»
      segments: cut([78.31, 87.2], [134.29, 161.46]),
      font2: "serif",
      elements: [
        // apertura che NOMINA l'argomento (Ross 6/12): «Quando cammini o corri all'indietro il tuo corpo è costretto a lavorare in modo diverso…»
        // nota del telefono che si digita da sola (reference n. 5), poi i due messaggi (n. 6)
        { kind: "notecard", at: 1.5, dur: 3.7, y: 0.5, a: "Il tuo corpo lavora", b: "in modo diverso", hi: "diverso", cues: ["corpo", "lavorare", "diverso"] },
        { kind: "chatpair", at: 5.3, dur: 4.15, y: 0.465, small: "Sotto moltissimi aspetti", a: "Meccanico", b: "Motorio", cues: ["moltissimi", "meccanico", "motorio"] },
        // DIETRO la testa di Daniele il titolo da copertina (reference n. 8) al posto dell'orizzonte disegnato (Ross 6/12: niente disegni piatti dietro)
        { kind: "covertitle", at: 9.6, dur: 2.49, cut: "ytcn27/cut/K5_titolo.mov", cutFrom: 9.6, ty: 0.085, title: "Equilibrio", y: 0.5, b: "Coordinazione", bAt: 1.58, hardOut: true, cues: ["equilibrio"] },
        { kind: "chip", at: 12.89, dur: 2.85, y: 0.5, big: "Il cervello", small: "deve gestire un movimento", cues: ["cervello", "gestire"] },
        // il punto esce dall'anello della routine
        { kind: "offloop", at: 15.86, dur: 2.6, y: 0.5, big: "Fuori routine", outAt: 1.62, cues: ["non"] },
        { kind: "sonar", at: 18.74, dur: 3.95, y: 0.48, small: "prende consapevolezza", big: "Propriocettivo", cues: ["prendere", "propriocettivo"] },
        // le tessere sparse si mettono in fila
        { kind: "regrid", at: 22.94, dur: 4.2, y: 0.5, big: "Si riorganizza", small: "a livello coordinativo", cues: ["riorganizzarsi", "funzionale", "livello"] },
        { kind: "plusstack", at: 28.59, dur: 4.3, y: 0.455, small: "richiede", a: "Coordinazione", b: "Consapevolezza", b2: "spaziale", cues: ["richiede", "maggiore", "migliore"] },
        // le parole dondolano e si fermano in piano, con la livella a bolla
        { kind: "steady2", at: 33.09, dur: 2.28, y: 0.47, a: "Equilibrio", b: "e stabilità", cues: ["migliorare", "l'equilibrio"] },
      ],
      sfx: [
        { at: 3.35, word: "lavorare", file: "tick", vol: 0.08 },
        { at: 6.87, word: "meccanico", file: "zip", vol: 0.08 },
        { at: 9.78, word: "equilibrio", file: "swish", vol: 0.09 },
        { at: 17.48, word: "routine", file: "whoosh-veloce", vol: 0.09 },
        { at: 21.24, word: "propriocettivo", file: "ding", vol: 0.07 },
        { at: 23.08, word: "riorganizzarsi", file: "scatto", vol: 0.09 },
        { at: 29.3, word: "maggiore", file: "pop", vol: 0.09 },
        { at: 34.32, word: "l'equilibrio", file: "click", vol: 0.1 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Camminare e correre all'indietro migliora equilibrio e coordinazione, perché il cervello deve gestire un movimento che non fa parte della routine quotidiana.

Prende consapevolezza a livello propriocettivo e si riorganizza a livello coordinativo. Risultato: più equilibrio e più stabilità.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K6-cina",
    title: "In Cina lo fanno da secoli",
    cover: { frame: 294, kicker: KICKER, lines: ["In Cina lo fanno", "da secoli"], accent: "da secoli" },
    props: {
      ...base,
      master: master("K6-cina"),
      // «Un aspetto interessante è che questa pratica non è nuova … benefici su flessibilità dei tendini … contro i dolori dorsali.»
      segments: cut([11.4, 14.6], [161.56, 183.9]),
      font2: "serif",
      elements: [
        // apertura che NOMINA l'argomento (Ross 6/12): «Stiamo parlando della camminata e della corsa all'indietro»: le righe si scrivono da sole,
        // la seconda dall'ultima lettera alla prima (primo piano, mento a 0,56: riga sola e più bassa)
        { kind: "typeback", at: 0.25, dur: 1.6, y: 0.52, text: "Camminata e corsa" },
        { kind: "typeback", at: 2.0, dur: 1.2, y: 0.585, text: "All'indietro", rev: true, hiAt: 0.66, cps: 34, hardOut: true },
        // la stellina della «novità» cade e davanti entra «Non è»
        { kind: "starfall", at: 3.3, dur: 3.2, y: 0.5, small: "un aspetto interessante", pre: "Non è", big: "Nuova", cues: ["aspetto", "pratica", "non"] },
        { kind: "bulboff", at: 6.7, dur: 1.85, y: 0.52, big: "Non l'ho", big2: "inventata io", offAt: 1.48, cues: ["non"] },
        { kind: "pinmap", at: 8.78, dur: 4.0, y: 0.5, a: "In Oriente", b: "Cina", cues: ["oriente", "cina"] },
        // il contatore degli anni gira all'indietro
        { kind: "yearroll", at: 12.95, dur: 2.85, y: 0.49, big: "Da secoli", small: "una pratica benefica per la salute", cues: ["secoli", "pratica"] },
        { kind: "paperscan", at: 16.1, dur: 3.1, y: 0.52, a: "Diversi studi", b: "Benefici accertati", cues: ["diversi", "accertato"] },
        // elenco con le caselle spuntate a mano; la terza si spunta quando la dice
        { kind: "ticklist", at: 19.35, dur: 5.45, y: 0.5, items: ["Tendini flessibili", "Muscolatura", "Dolori dorsali"], cAt: 5.13, cues: ["flessibilità", "muscolatura", "nonché"] },
      ],
      sfx: [
        { at: 2.66, file: "whoosh-veloce", vol: 0.08 },
        { at: 5.3, word: "non", file: "pop", vol: 0.09 },
        { at: 8.18, word: "io", file: "click", vol: 0.1 },
        { at: 8.82, word: "oriente", file: "impatto", vol: 0.09 },
        { at: 13.0, file: "zip", vol: 0.08 },
        { at: 18.02, word: "accertato", file: "swish", vol: 0.09 },
        { at: 19.44, word: "flessibilità", file: "tick", vol: 0.09 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Camminare all'indietro non è una pratica nuova: in Oriente, in particolare in Cina, è considerata da secoli benefica per la salute.

E oggi diversi studi ne hanno accertato i benefici sulla flessibilità dei tendini delle ginocchia, sulla muscolatura e contro i dolori dorsali.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K7-qi",
    title: "Il Qi: l'energia vitale",
    cover: { frame: 392, kicker: KICKER, lines: ["Il Qi:", "l'energia vitale"], accent: "l'energia vitale" },
    props: {
      ...base,
      master: master("K7-qi"),
      // v1 rimontato (6/12): apre con «In Oriente, in particolare in Cina, camminare all'indietro è considerato da secoli una pratica benefica per la salute.» (2:47-2:54)
      // «Secondo la medicina tradizionale cinese aiuta a stimolare l'energia vitale, il famoso Qi … fin dall'antichità.»
      segments: cut([167.04, 174.26], [184.06, 205.0]),
      font2: "serif",
      elements: [
        // apertura che NOMINA l'argomento (Ross 6/12): «In Oriente, in particolare in Cina, camminare all'indietro è considerato da secoli una pratica benefica»
        // adesivi che spuntano (reference n. 1)
        { kind: "stickers", at: 1.5, dur: 5.6, y: 0.46, items: ["In Cina", "Da secoli", "Pratica benefica"], cues: ["cina", "secoli", "benefica"] },
        // l'energia DIETRO Daniele: fumo VERO che sale (Ross 6/12: niente disegni piatti dietro la persona)
        { kind: "aura", at: 7.2333, dur: 4.7667, cut: "ytcn27/cut/K7_aura.mov", cutFrom: 7.2333, smoke: "ytcn27/cut/K7_fumo.mp4", cx: 0.5, cy: 0.3, y: 0.5, small: "medicina tradizionale cinese", big: "Energia vitale", hardOut: true, cues: ["medicina", "l'energia"] },
        { kind: "taiji", at: 12.12, dur: 4.33, y: 0.5, big: "Il Qi", a: "Corpo", b: "Mente", cues: ["famoso", "riequilibrare", "corpo", "mente"] },
        { kind: "noexpert", at: 16.55, dur: 3.85, y: 0.48, small: "non serve essere", a: "Esperti", b: "I benefici", cues: ["non", "esperti", "apprezzarne"] },
        // la clessidra si capovolge quando entra la parola
        { kind: "hourglass", at: 20.52, dur: 3.9, y: 0.455, small: "è affascinante", big: "Fin dall'antichità", cues: ["affascinante", "attività"] },
        { kind: "lifeline", at: 24.62, dur: 2.88, y: 0.47, a: "Longevità", b: "Benessere fisico", cues: ["longevità", "benessere"] },
      ],
      sfx: [
        { at: 1.86, word: "cina", file: "pop", vol: 0.08 },
        { at: 10.32, file: "riser", vol: 0.07 },
        { at: 12.5, word: "qi", file: "cassa", vol: 0.09 },
        { at: 17.56, file: "scatto", vol: 0.09 },
        { at: 22.18, word: "attività", file: "whoosh", vol: 0.08 },
        { at: 25.9, word: "benessere", file: "ding", vol: 0.08 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`In Cina camminare all'indietro è considerato da secoli una pratica benefica per la salute. Secondo la medicina tradizionale cinese aiuta a stimolare l'energia vitale, il famoso Qi, e a riequilibrare corpo e mente.

Non serve essere esperti di medicina orientale per apprezzarne i benefici: è affascinante vedere come questa attività sia stata usata fin dall'antichità per promuovere longevità e benessere fisico.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K8-avanti",
    title: "Perché serve a chi corre in avanti",
    cover: { frame: 598, kicker: KICKER, lines: ["Perché serve a chi", "corre in avanti"], accent: "corre in avanti" },
    props: {
      ...base,
      master: master("K8-avanti"),
      // «Ma perché camminare o correre all'indietro è utile per chi corre in avanti? Perché aiuta a sviluppare le fondamenta di una corsa più
      // efficiente, consapevole e performante. A partire dal rafforzamento corporeo: muscoli, tendini e articolazioni … migliorano nell'attivazione.»
      segments: cut([205.25, 229.15]),
      font2: "serif",
      elements: [
        // DIETRO Daniele due polaroid che cadono (reference n. 2) con gli spezzoni veri della camminata e della corsa all'indietro
        { kind: "polaroids", at: 0, dur: 3.0667, cut: "ytcn27/cut/K8_polaroid.mov", cutFrom: 0, clips: ["ytcn27/cut/K4_scheda1.mp4", "ytcn27/cut/K4_scheda2.mp4"], labels: ["Cammina", "Corri"], cxs: [0.165, 0.875], y: 0.5, small: "ma perché", big: "All'indietro", hardOut: true, cues: ["camminare", "correre", "all'indietro"] },
        { kind: "askarrow", at: 3.17, dur: 2.1, y: 0.5, small: "è utile per chi corre", big: "In avanti?", hiAt: 1.24, hardOut: true },
        // pagina di agenda (reference n. 9): le tre voci si spuntano
        { kind: "planner", at: 6.7, dur: 5.3, y: 0.425, title: "Una corsa più", items: ["Efficiente", "Consapevole", "Performante"], hardOut: true, cues: ["fondamenta", "efficiente", "consapevole", "performante"] },
        { kind: "tagcloud", at: 12.9, dur: 4.3, y: 0.425, small: "a partire dal", big: "Rafforzamento", items: ["Muscoli", "Tendini", "Articolazioni"], cues: ["rafforzamento", "muscoli", "tendini", "articolazioni"] },
        { kind: "swap3", at: 20.3, dur: 3.56, y: 0.5, items: ["Si rafforzano", "Si adattano", "Si attivano meglio"], cues: ["rafforzano", "adattano", "nell'attivazione"] },
      ],
      sfx: [
        { at: 0.85, word: "camminare", file: "scatto", vol: 0.08 },
        { at: 4.41, word: "avanti", file: "whoosh-veloce", vol: 0.08 },
        { at: 9.09, word: "efficiente", file: "tick", vol: 0.08 },
        { at: 14.95, word: "muscoli", file: "pop", vol: 0.08 },
        { at: 20.53, word: "rafforzano", file: "click", vol: 0.09 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Perché camminare o correre all'indietro è utile per chi corre in avanti? Perché aiuta a sviluppare le fondamenta di una corsa più efficiente, consapevole e performante.

Si parte dal rafforzamento: muscoli, tendini e articolazioni fondamentali per la corsa in avanti si rafforzano, si adattano e si attivano meglio.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K9-vasto",
    title: "Il muscolo che protegge il ginocchio",
    cover: { frame: 546, kicker: KICKER, lines: ["Il muscolo che", "protegge il ginocchio"], accent: "protegge il ginocchio" },
    props: {
      ...base,
      master: master("K9-vasto"),
      // apre la domanda che nomina l'argomento (regola del 6/12), poi l'esempio: «Ma perché camminare o correre all'indietro è utile per chi
      // corre in avanti? Un esempio è il muscolo vasto mediale obliquo, un muscolo del quadricipite adibito a stabilizzare l'articolazione del
      // ginocchio e a prevenire infortuni. Studi dimostrano come la camminata all'indietro permette di migliorare l'attivazione di questo
      // muscolo nella camminata e nella corsa in avanti.»
      segments: cut([205.25, 210.3], [229.27, 246.85]),
      font2: "serif",
      elements: [
        // barra di ricerca che si scrive da sola, con il suggerimento sotto
        { kind: "searchbar", at: 0.15, dur: 4.75, y: 0.5, text: "Correre all'indietro", sub: "È utile in avanti?", hi: "in avanti?", subAt: 2.92, hiAt: 4.18, cps: 11 },
        // DIETRO Daniele una lente con le gambe VERE della corsa all'indietro (spezzone della dimostrazione)
        { kind: "lensclip", at: 5.0667, dur: 3, cut: "ytcn27/cut/K9_lente.mov", cutFrom: 5.0667, clip: "ytcn27/cut/K9_gambe.mp4", cx: 0.82, cy: 0.2, r: 185, y: 0.485, small: "un esempio", big: "Vasto mediale|obliquo", hardOut: true, cues: ["vasto"] },
        { kind: "settle2", at: 8.2, dur: 6.15, y: 0.47, small: "muscolo del quadricipite", a: "Stabilizza|il ginocchio", b: "Previene|gli infortuni", cues: ["quadricipite", "stabilizzare", "prevenire"] },
        { kind: "emg", at: 14.7, dur: 7.2, y: 0.46, small: "studi dimostrano", big: "Più attivazione", tag: "anche in avanti", tagAt: 5.84, cues: ["migliorare"] },
      ],
      sfx: [
        { at: 0.35, word: "perché", file: "click", vol: 0.08 },
        { at: 6.6, word: "vasto", file: "zip", vol: 0.08 },
        { at: 10.2, word: "stabilizzare", file: "scatto", vol: 0.08 },
        { at: 17.64, word: "migliorare", file: "blip", vol: 0.08 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Perché camminare o correre all'indietro è utile per chi corre in avanti? Un esempio: il vasto mediale obliquo, il muscolo del quadricipite che stabilizza il ginocchio e aiuta a prevenire gli infortuni.

Gli studi mostrano che la camminata all'indietro ne migliora l'attivazione, anche quando poi cammini e corri in avanti.`, COACH("Vuoi imparare a correre bene?")),
  },
  {
    id: "K10-caviglia",
    title: "Caviglie, piedi e schiena più forti",
    cover: { frame: 300, kicker: KICKER, lines: ["Caviglie, piedi", "e schiena più forti"], accent: "più forti" },
    props: {
      ...base,
      master: master("K10-caviglia"),
      // apre la frase che nomina l'argomento (regola del 6/12): «Stiamo parlando della camminata e della corsa all'indietro. Così facendo
      // andremo a rafforzare anche i muscoli stabilizzatori della caviglia e del sistema piede, spesso deboli e non preparati nella maggior
      // parte dei corridori. Non per ultimo, anche i muscoli della schiena vengono sollecitati per stabilizzare il movimento in modo non
      // invasivo e quindi utile a un miglioramento.»
      segments: cut([11.4, 14.6], [247.6, 267.3]),
      font2: "serif",
      elements: [
        { kind: "focusin", at: 0.25, dur: 1.6, y: 0.52, text: "Camminata e corsa" },
        { kind: "focusin", at: 2.0, dur: 1.2, y: 0.585, text: "All'indietro", hiAt: 0.66, hardOut: true },
        // finestra con i piedi VERI che camminano all'indietro (spezzone della dimostrazione)
        { kind: "stripclip", at: 3.4, dur: 6.35, y: 0.43, clip: "ytcn27/cut/K10_piedi.mp4", small: "si rafforzano anche", items: ["Caviglia", "Piede"], cues: ["caviglia", "piede"] },
        { kind: "weak2", at: 9.85, dur: 3.25, y: 0.45, a: "Deboli", b: "Non preparati", small: "la maggior parte dei corridori", cues: ["deboli", "preparati", "maggior"] },
        { kind: "uparrow", at: 13.35, dur: 3.35, y: 0.47, small: "non per ultimo", big: "Schiena", cues: ["schiena"] },
        { kind: "stops3", at: 17.4, dur: 4.8, y: 0.49, items: ["Stabilizza", "Non invasivo", "Utile"], cues: ["stabilizzare", "invasivo", "quindi"] },
      ],
      sfx: [
        { at: 2.66, word: "all'indietro", file: "tick", vol: 0.08 },
        { at: 3.6, word: "facendo", file: "pop", vol: 0.08 },
        { at: 9.9, word: "deboli", file: "blip", vol: 0.08 },
        { at: 15.42, word: "schiena", file: "whoosh-veloce", vol: 0.08 },
        { at: 19.74, word: "invasivo", file: "click", vol: 0.09 },
      ],
      cta: CTA,
    },
    didascalia: CAP(`Camminare e correre all'indietro rafforza anche i muscoli stabilizzatori della caviglia e del piede, che nella maggior parte dei corridori sono deboli e poco preparati.

E lavora pure la schiena: stabilizza il movimento in modo non invasivo, quindi utile per migliorare.`, COACH("Vuoi imparare a correre bene?")),
  },
];
