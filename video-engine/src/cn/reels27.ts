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
import { carry, fromSrc } from "./merge";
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

const RAW27: ReelDef[] = [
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

La camminata e la corsa all'indietro sembrano controintuitive, ma sono due pratiche semplici, accessibili a tutti e incredibilmente potenti per migliorare la tua corsa. E spesso vengono davvero sottovalutate.`, COACH("Vuoi imparare a correre bene?")),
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

/* ───────── REVISIONE DEL 6/12 SERA (Ross: «K1 … rimane un po' sconclusionato come discorso quindi attaccaci K5 e fanne un video più lungo»;
   «tutti gli altri della serie K sono un po' sconclusionati quindi combinali per farne meno reel ma che abbiano più senso») ─────────
   Dieci reel corti diventano quattro reel completi (più i tre nuovi della seconda metà del video):
   K1-passo   = K1 + K5  (l'idea + come lavora il corpo + equilibrio e coordinazione)
   K2-muscoli = K2 + K3 + K4  (i benefici: muscoli, ginocchia, tecnica)
   K6-cina    = K6 + K7  (in Cina da secoli + il Qi)
   K8-avanti  = K8 + K9 + K10 + il seguito fino a 4:47  (perché serve a chi corre in avanti: rafforzamento, vasto mediale, caviglia e schiena,
                consapevolezza, prevenzione)
   Le grafiche già approvate si portano con `carry` (src/cn/merge.ts) passando dal tempo del sorgente. */
const old27 = (id: string) => RAW27.find((r) => r.id === id)!;
type Sfx27 = NonNullable<CNReelProps["sfx"]>;
/** toglie i suoni legati a certe parole (un suono per grafica al massimo, pochi e diversi) */
const senza = (sfx: Sfx27, ...parole: string[]) => sfx.filter((x) => !parole.includes((x as { word?: string }).word ?? ""));
const suono = (sfx: Sfx27, parola: string, file: string) => sfx.map((x) => ((x as { word?: string }).word === parola ? { ...x, file } : x));

// K1 + K5
const SEG1 = cut([50.28, 55.55], [0.1, 14.65], [66.82, 74.9], [78.31, 87.2], [134.29, 161.46]);
const k1a = carry(old27("K1-passo"), SEG1), k1b = carry(old27("K5-equilibrio"), SEG1);
const K1: ReelDef = {
  ...old27("K1-passo"),
  title: "Un passo indietro per andare avanti",
  props: {
    ...old27("K1-passo").props,
    segments: SEG1,
    elements: [...k1a.elements, ...k1b.elements],
    sfx: [...k1a.sfx, ...senza(k1b.sfx, "lavorare")],
    cta: { word: "NEI COMMENTI", title: "Hai mai provato a correre all'indietro?", sub: "", offer: ["Com'è andata?"], label: "Raccontacelo", typed: "Io ci ho provato e…", dm: "Grazie, ti leggiamo!" },
  },
  didascalia: CAP(`A volte, per andare avanti più velocemente, bisogna fare qualche passo indietro.

La camminata e la corsa all'indietro sembrano controintuitive, ma sono due pratiche semplici, accessibili a tutti e incredibilmente potenti per migliorare la tua corsa. E spesso vengono davvero sottovalutate.

Quando cammini o corri all'indietro il corpo è costretto a lavorare in modo diverso, dal punto di vista meccanico e da quello motorio. E migliorano equilibrio e coordinazione, perché il cervello deve gestire un movimento che non fa parte della routine quotidiana: prende consapevolezza a livello propriocettivo e si riorganizza a livello coordinativo.`, "Hai mai provato a correre all'indietro? Com'è andata? Raccontacelo nei commenti."),
};

// K2 + K3 + K4 (apertura di K3: «Stiamo parlando della camminata e della corsa all'indietro»)
const SEG2 = cut([11.4, 14.6], [75.13, 99.65], [99.74, 118.06], [118.88, 134.2]);
const k2a = carry(old27("K2-muscoli"), SEG2), k2b = carry(old27("K3-ginocchia"), SEG2), k2c = carry(old27("K4-tecnica"), SEG2);
const K2: ReelDef = {
  ...old27("K2-muscoli"),
  title: "I benefici: muscoli, ginocchia e tecnica",
  cover: { ...old27("K2-muscoli").cover!, frame: Math.round(fromSrc(75.13 + 532 / 30, SEG2) * 30), lines: ["Corsa all'indietro:", "i benefici"], accent: "i benefici" },
  props: {
    ...old27("K2-muscoli").props,
    segments: SEG2,
    // la seconda riga dell'apertura esce un attimo prima dello stacco: sullo stacco parte la domanda con l'anello dietro Daniele
    elements: [...k2b.elements.filter((e) => e.kind === "hilite").map((e) => (e.at > 1 ? { ...e, dur: 1.1, hardOut: false } : e)), ...k2a.elements, ...k2b.elements.filter((e) => e.kind !== "hilite"), ...k2c.elements],
    sfx: [...senza(k2a.sfx, "intenso"), ...senza(k2b.sfx, "proteggere"), ...senza(k2c.sfx, "corretta", "l'appoggio")].sort((a, b) => a.at - b.at),
  },
  didascalia: CAP(`Quali sono i benefici della camminata e della corsa all'indietro? Il corpo è costretto a lavorare in modo diverso, dal punto di vista meccanico e da quello motorio.

I muscoli: quadricipiti, glutei e polpacci sono tra i più coinvolti, per questo sono attività perfette per l'adattamento e il rafforzamento di muscoli e tendini.

Le articolazioni: le ginocchia sono meno stressate rispetto alla camminata tradizionale, ma lavorano in modo funzionale. Così le alleni, le rafforzi e le proteggi.

La tecnica: allena il sistema motorio e lo rieduca alle fondamenta di una corretta corsa in avanti, a partire dalla postura e dall'appoggio del piede.`, COACH("Vuoi imparare a correre bene?")),
};

// K6 + K7 (di K7 solo dal Qi in poi: il primo pezzo è già dentro K6)
const SEG6 = cut([11.4, 14.6], [161.56, 183.9], [184.06, 205.0]);
const k6a = carry(old27("K6-cina"), SEG6), k6b = carry(old27("K7-qi"), SEG6, (el) => el.at >= 7.2);
const K6: ReelDef = {
  ...old27("K6-cina"),
  title: "In Cina lo fanno da secoli",
  props: {
    ...old27("K6-cina").props,
    segments: SEG6,
    elements: [...k6a.elements, ...k6b.elements],
    sfx: [...k6a.sfx, ...senza(k6b.sfx, "cina")],
  },
  didascalia: CAP(`Camminare all'indietro non è una pratica nuova: in Oriente, in particolare in Cina, è considerata da secoli benefica per la salute. E oggi diversi studi ne hanno accertato i benefici sulla flessibilità dei tendini delle ginocchia, sulla muscolatura e contro i dolori dorsali.

Secondo la medicina tradizionale cinese aiuta a stimolare l'energia vitale, il famoso Qi, e a riequilibrare corpo e mente. Non serve essere esperti di medicina orientale per apprezzarne i benefici: è affascinante vedere come questa attività sia stata usata fin dall'antichità per promuovere longevità e benessere fisico.`, COACH("Vuoi imparare a correre bene?")),
};

// K8 + K9 + K10 + il seguito: un solo pezzo del sorgente, da «Ma perché … è utile per chi corre in avanti?» a «… nella corsa in avanti.»
const SEG8 = cut([205.25, 286.9]);
const s8 = (src: number) => fromSrc(src, SEG8);
const k8a = carry(old27("K8-avanti"), SEG8), k8b = carry(old27("K9-vasto"), SEG8, (el) => el.at >= 5.05), k8c = carry(old27("K10-caviglia"), SEG8, (el) => el.at >= 3.2);
const K8: ReelDef = {
  ...old27("K8-avanti"),
  title: "Perché serve a chi corre in avanti",
  props: {
    ...old27("K8-avanti").props,
    segments: SEG8,
    elements: [
      ...k8a.elements,
      ...k8b.elements,
      // K10 non era mai stato montato: tempi rimessi sulle parole («spesso deboli» arriva subito dopo «piede»)
      ...k8c.elements.map((e) => (e.kind === "stripclip" ? { ...e, dur: 6.2, y: 0.445, h: 270 } : e.kind === "weak2" ? { ...e, at: s8(254.12), dur: 3.35, cues: ["e", "preparati", "maggior"] } : e)),
      // seguito nuovo · «E poi abbiamo tutta la parte di attivazione e consapevolezza: … impari a sentire meglio il tuo corpo»
      { kind: "stickers", at: s8(268.85), dur: 3.4, y: 0.47, items: ["Attivazione", "Consapevolezza"], cues: ["attivazione", "consapevolezza"] },
      { kind: "focusin", at: s8(272.45), dur: 4.55, y: 0.54, text: "Senti meglio il tuo corpo", hiAt: 2.05, cues: [] },
      // «C'è anche una parte di prevenzione degli infortuni: rafforzando tendini e legamenti in modo mirato riduci il rischio …»
      { kind: "seal", at: s8(277.85), dur: 4.75, y: 0.5, a: "Prevenzione", b: "degli infortuni", small: "tendini e legamenti più forti", cues: ["prevenzione", "infortuni", "rafforzando"] },
      { kind: "guard", at: s8(282.85), dur: 3.4, y: 0.54, items: ["Problematiche", "Infortuni"], cues: ["problematiche", "infortuni"] },
    ],
    sfx: [
      ...k8a.sfx,
      ...senza(k8b.sfx, "perché"),
      ...suono(senza(k8c.sfx, "all'indietro"), "deboli", "swish").map((x) => ((x as { word?: string }).word === "deboli" ? { at: s8(254.12), file: "swish", vol: 0.08 } : x)),
      { at: s8(269.26), word: "attivazione", file: "ding", vol: 0.07 },
      { at: s8(278.22), word: "prevenzione", file: "riser", vol: 0.07 },
      { at: s8(284.06), word: "problematiche", file: "impatto", vol: 0.1 },
    ],
  },
  didascalia: CAP(`Perché camminare o correre all'indietro è utile per chi corre in avanti? Perché aiuta a sviluppare le fondamenta di una corsa più efficiente, consapevole e performante.

Si parte dal rafforzamento: muscoli, tendini e articolazioni fondamentali per la corsa in avanti si rafforzano, si adattano e si attivano meglio. Un esempio è il vasto mediale obliquo, il muscolo del quadricipite che stabilizza il ginocchio e aiuta a prevenire gli infortuni. Si rafforzano anche i muscoli stabilizzatori della caviglia e del piede, spesso deboli, e la schiena.

Poi c'è la consapevolezza: impari a sentire meglio il tuo corpo. E la prevenzione: rafforzando tendini e legamenti in modo mirato riduci il rischio di infortuni nella corsa in avanti.`, COACH("Vuoi imparare a correre bene?")),
};

// ───────── Seconda metà del video (da 5:14): la parte pratica, i due accorgimenti e la conclusione. Tre reel nuovi, ognuno con l'argomento
// detto all'inizio (Ross 6/12) e con grafiche che gli altri reel della serie non usano.
const base2 = { ...base, capShift: 75, font2: "serif" as const };

// K11 · come inserirla negli allenamenti: riscaldamento, dentro l'allenamento, defaticamento (una sola ripresa di 42 s, Daniele cammina
// all'indietro verso la camera che lo segue)
const SEG11 = cut([11.4, 14.6], [314.56, 366.36]);
const s11 = (src: number) => fromSrc(src, SEG11);
const K11: ReelDef = {
  id: "K11-pratica",
  title: "Tre modi per inserirla nei tuoi allenamenti",
  cover: { frame: 300, kicker: KICKER, lines: ["Come inserirla", "nei tuoi allenamenti"], accent: "Come inserirla" },
  props: {
    ...base2,
    master: master("K11-pratica"),
    segments: SEG11,
    elements: [
      // apertura che nomina l'argomento: la base lime si stende e le due righe ci cadono sopra
      { kind: "slab", at: 0.2, dur: 1.65, y: 0.5, small: "stiamo parlando di", big: "Camminata e corsa", big2: "all'indietro", onAt: [0.25, 0.7] },
      { kind: "plus", at: s11(316.36), dur: 4.5, y: 0.47, small: "nei tuoi allenamenti", a: "Semplice", b: "Efficace", cues: ["semplice", "e", "incredibilmente"] },
      { kind: "hook5", at: s11(321.3), dur: 2.35, y: 0.5, num: 3, big: "Modi pratici", cues: ["ti"] },
      // i tre modi: stessa intestazione a passi, il pallino salta e il numero gira
      { kind: "stepn", at: s11(324.3), dur: 7.3, y: 0.47, n: 1, of: 3, lines: ["Riscaldamento", "1-2 minuti"], cues: ["inserisci", "uno"] },
      { kind: "warm", at: s11(332.2), dur: 3.75, y: 0.5, small: "per scaldare", big: "Fasce e tendini", cues: ["fasce"] },
      { kind: "route", at: s11(336.2), dur: 2.2, y: 0.5, small: "e avviare", big: "Il movimento", lime: "movimento", cues: ["movimento"] },
      { kind: "stepn", at: s11(340.36), dur: 5.5, y: 0.47, n: 2, of: 3, lines: ["Corsa all'indietro", "in allenamento"], cues: ["inserisci", "all'interno"] },
      { kind: "levels", at: s11(346.06), dur: 4.9, y: 0.47, small: "ogni tanto bastano", items: ["10 secondi", "20 secondi", "30 secondi"], cues: ["10", "20", "30"] },
      { kind: "capped", at: s11(351.14), dur: 2.2, y: 0.5, big: "Non esagerare", small: "", cues: ["raccomando", "non"] },
      { kind: "stepn", at: s11(353.56), dur: 6.45, y: 0.47, n: 3, of: 3, lines: ["Defaticamento", "a fine allenamento"], cues: ["utilizzo", "finito"] },
      { kind: "link2", at: s11(360.26), dur: 5.5, y: 0.5, a: "1-2 minuti di camminata", b: "Qualche secondo di corsa", cues: ["uno", "qualche"] },
    ],
    sfx: [
      { at: s11(318.88), word: "incredibilmente", file: "pop", vol: 0.09 },
      { at: s11(324.36), file: "whoosh-veloce", vol: 0.07 },
      { at: s11(334.2), word: "fasce", file: "riser", vol: 0.07 },
      { at: s11(340.42), file: "swish", vol: 0.08 },
      { at: s11(346.7), word: "10", file: "tick", vol: 0.09 },
      { at: s11(352.22), word: "non", file: "impatto", vol: 0.08 },
      { at: s11(353.62), file: "zip", vol: 0.07 },
      { at: s11(363.22), word: "qualche", file: "ding", vol: 0.08 },
    ],
    cta: { word: "QUESTO REEL", title: "Vuoi provarla al prossimo allenamento?", sub: "Così la ritrovi", offer: ["quando esci a correre"], label: "Salva", typed: "Corsa all'indietro: 3 modi", save: true, dm: "Lo ritrovi tra i tuoi salvati" },
  },
  didascalia: CAP(`Come si inseriscono la camminata e la corsa all'indietro negli allenamenti? È semplice e incredibilmente efficace. Tre modi pratici:

1. Nel riscaldamento: uno o due minuti di camminata all'indietro proprio quando inizi a correre. Scaldi fasce plantari e tendine d'Achille e avvii il movimento nel migliore dei modi.

2. Dentro l'allenamento: bastano 10, 20 o 30 secondi di corsa all'indietro ogni tanto. Mi raccomando, non esagerare.

3. Nel defaticamento: finito l'allenamento, uno o due minuti di camminata all'indietro e qualche secondo di corsetta all'indietro.`, "Salva il reel: ti servirà al prossimo allenamento."),
};

// K12 · i due accorgimenti. Apertura: «La camminata e la corsa all'indietro sono due attività semplici e accessibili a tutti,» + «ma come tutte
// le cose semplici bisogna fare attenzione a non cadere in alcuni errori.» Dentro ci sono le due riprese a figura intera (grafiche a lato).
const SEG12 = cut([66.82, 72.06], [370.6, 423.2]);
const s12 = (src: number) => fromSrc(src, SEG12);
const K12: ReelDef = {
  id: "K12-errori",
  title: "Due errori da evitare",
  cover: { frame: 60, kicker: KICKER, lines: ["Due errori", "da evitare"], accent: "Due errori" },
  props: {
    ...base2,
    master: master("K12-errori"),
    segments: SEG12,
    elements: [
      { kind: "halves", at: 0.1, dur: 4.95, y: 0.56, small: "due attività semplici", a: "Camminata", b: "Corsa", cues: ["la", "camminata", "corsa"] },
      { kind: "caution", at: s12(370.72), dur: 4.7, y: 0.48, lead: "Le cose semplici", a: "Attenzione", b: "Agli errori", tail: "", cues: ["cose", "attenzione", "non"] },
      { kind: "pulse", at: s12(375.7), dur: 7.35, y: 0.47, n: 1, small: "primo accorgimento", a: "Fai attenzione", b: "a dove metti i piedi", cues: ["attenzione", "dove"] },
      // ripresa a figura intera: Daniele cammina all'indietro nel terzo destro, l'elenco sta a sinistra
      { kind: "sidelist", at: s12(385.5), dur: 9.2, y: 0.4, small: "meglio farlo con", items: ["Strade sicure", "Fondo regolare", "Occhio ai veicoli"], cues: ["strade", "superfici", "veicoli"] },
      { kind: "minus2", at: s12(395.95), dur: 3.45, y: 0.5, items: ["Non cadere", "Non farti investire"], cues: ["cadere", "farvi"] },
      { kind: "resize", at: s12(399.76), dur: 3.9, y: 0.5, small: "secondo accorgimento", big: "Non esagerare", tail: "con la corsa all'indietro", cues: ["secondo", "esagerare", "corsa"] },
      { kind: "swap", at: s12(403.8), dur: 4.1, y: 0.5, big: "Muscoli diversi", cues: ["muscolatura"] },
      { kind: "flip", at: s12(408.32), dur: 3.45, y: 0.47, label: "Strumento benefico", small: "può diventare", big: "Un veleno", cues: ["trasformare", "benefico"] },
      { kind: "dial", at: s12(412.02), dur: 3.0, y: 0.5, a: "È la dose", b: "Che fa il veleno", cues: ["dose", "che"] },
      // corsa all'indietro a figura intera: i gradini salgono uno alla volta
      { kind: "sidesteps", at: s12(415.36), dur: 7.25, y: 0.38, small: "non subito:", big: "Mano a mano", tail: "Il corpo si adatta", cues: ["mano", "adattarsi"] },
    ],
    sfx: [
      { at: s12(373.26), word: "attenzione", file: "impatto", vol: 0.08 },
      { at: s12(375.76), file: "blip", vol: 0.08 },
      { at: s12(386.2), word: "strade", file: "tick", vol: 0.09 },
      { at: s12(396.7), word: "cadere", file: "scatto", vol: 0.08 },
      { at: s12(401.62), word: "esagerare", file: "zip", vol: 0.07 },
      { at: s12(405.24), word: "muscolatura", file: "swish", vol: 0.08 },
      { at: s12(408.8), word: "trasformare", file: "click", vol: 0.1 },
      { at: s12(417.92), word: "mano", file: "pop", vol: 0.09 },
    ],
    cta: CTA,
  },
  didascalia: CAP(`La camminata e la corsa all'indietro sono due attività semplici e accessibili a tutti. Ma, come tutte le cose semplici, bisogna fare attenzione a non cadere in alcuni errori.

Primo accorgimento: fai attenzione a dove metti i piedi e all'ambiente circostante. Meglio strade o percorsi non a rischio, con superfici prevedibili e non accidentate, e occhio ai veicoli.

Secondo accorgimento: non esagerare. Usi una muscolatura diversa dal solito: è la dose che fa il veleno. Inserisci la corsa all'indietro mano a mano, così il corpo si adatta positivamente.`, COACH("Vuoi imparare a correre bene?")),
};

// K13 · la conclusione del video: perché funzionano e «ora tocca a te» (Daniele chiede di raccontarlo nei commenti: la CTA fa lo stesso)
const SEG13 = cut([11.4, 14.6], [423.36, 460.8]);
const s13 = (src: number) => fromSrc(src, SEG13);
const K13: ReelDef = {
  id: "K13-tocca",
  title: "Perché funzionano: ora tocca a te",
  cover: { frame: 300, kicker: KICKER, lines: ["Perché funziona", "davvero"], accent: "Perché funziona" },
  props: {
    ...base2,
    master: master("K13-tocca"),
    segments: SEG13,
    elements: [
      { kind: "circled", at: 0.2, dur: 1.65, y: 0.5, small: "camminata e corsa", big: "All'indietro", ring: "All'indietro", onAt: [0.5] },
      { kind: "kin3", at: s13(423.46), dur: 4.1, y: 0.5, small: "due pratiche", items: ["Potenti", "Utili", "Per tutti"], cues: ["potenti", "utili", "applicabili"] },
      { kind: "pills3", at: s13(428.22), dur: 4.7, y: 0.47, items: ["Concentrazione", "Equilibrio", "Forza"], cues: ["concentrazione", "equilibrio", "forza"] },
      { kind: "stars5", at: s13(433.04), dur: 1.2, y: 0.5, big: "Così efficaci", onAt: [0.05, 0.15] },
      { kind: "unlock", at: s13(434.92), dur: 4.8, y: 0.49, small: "esci dalla", a: "Zona di comfort", b: "Nuove capacità", cues: ["zona", "sviluppare", "nuove"] },
      { kind: "route", at: s13(439.92), dur: 2.85, y: 0.5, small: "da trasferire alla", big: "Corsa in avanti", lime: "avanti", cues: ["corsa"] },
      { kind: "firststep", at: s13(442.96), dur: 6.9, y: 0.47, small: "servono per", a: "La tua tecnica", b: "Un corpo più forte", cues: ["tecnica", "corpo"] },
      { kind: "sync", at: s13(450.16), dur: 5.3, y: 0.5, a: "Mente e corpo", b: "Più consapevole", cues: ["connessione", "costruisci", "corridore"] },
      { kind: "gate", at: s13(455.76), dur: 4.2, y: 0.48, small: "ora tocca a te", a: "Cammina e corri", b: "All'indietro", cues: ["camminare", "all'indietro"] },
    ],
    sfx: [
      { at: s13(424.74), word: "potenti", file: "cassa", vol: 0.08 },
      { at: s13(429.54), word: "concentrazione", file: "tick", vol: 0.09 },
      { at: s13(434.14), word: "efficaci", file: "ding", vol: 0.08 },
      { at: s13(437.74), word: "sviluppare", file: "scatto", vol: 0.08 },
      { at: s13(441.86), word: "corsa", file: "whoosh", vol: 0.07 },
      { at: s13(448.02), word: "corpo", file: "pop", vol: 0.09 },
      { at: s13(452.24), word: "costruisci", file: "blip", vol: 0.08 },
    ],
    cta: { word: "NEI COMMENTI", title: "Come sta andando la tua corsa all'indietro?", sub: "", offer: ["Faccelo sapere"], label: "Raccontacelo", typed: "La sto provando e…", dm: "Grazie, ti leggiamo!" },
  },
  didascalia: CAP(`Camminata e corsa all'indietro: due pratiche potenti, utili e applicabili per tutti fin da subito.

Richiedono concentrazione, equilibrio e forza, ed è proprio questo a renderle così efficaci: ti costringono a uscire dalla tua zona di comfort e a sviluppare nuove capacità, che poi trasferisci alla corsa in avanti.

Servono per migliorare la tecnica di corsa e per costruire un corpo più forte e preparato. E la connessione mente-corpo che costruisci ti rende un corridore più consapevole.`, "Ora tocca a te: prova a camminare e a correre all'indietro e raccontaci nei commenti come sta andando."),
};
const NUOVI = [K11, K12, K13];

const UNITI: Record<string, ReelDef> = { "K1-passo": K1, "K2-muscoli": K2, "K6-cina": K6, "K8-avanti": K8 };
const CONFLUITI = ["K3-ginocchia", "K4-tecnica", "K5-equilibrio", "K7-qi", "K9-vasto", "K10-caviglia"];
export const REELS27: ReelDef[] = [...RAW27.filter((r) => !CONFLUITI.includes(r.id)).map((r) => UNITI[r.id] ?? r), ...NUOVI];
