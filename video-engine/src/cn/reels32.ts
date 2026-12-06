// YTCN 32 · «Il segreto per correre più veloce senza stancarti» (Drive, 5/12/2026, 5:55): serie H.
// Sorgente Full HD già montato a tre camere nel parco (130 inquadrature, niente musica: pause a −56 dB, niente scritte). Un tratto in bianco
// e nero (3:25-4:00, promo del manuale con «link in descrizione») non si usa. Master con scripts/cn_master_shots.py (mappa da
// scripts/h_shotmap.py + g_unify.py in work/ytcn32_shots.json), parole allineate in words32.json.
// STILE NUOVO (bacheca Pinterest «Reel CN» di Ross, video-editing/reference/pinterest-reel-cn.md): `look: "pro"` = sottotitoli cinetici a due
// pesi senza scatola, colore e vignetta, schede-parola a tutto schermo, carte che galleggiano attorno a Daniele, colpi di camera e suoni
// (niente musica: la mette Ross su Edits). Grafiche in src/cn/Elements11.tsx.
import words32 from "./words32.json";
import type { CNReelProps, Element } from "./types";
import { carry, remapTime } from "./merge";
import type { ReelDef } from "./reels51";

const SRC = "ytcn32/ytcn32_src.mp4";
const master = (id: string) => `ytcn32/masters/${id}.mp4`;
const cut = (...a: [number, number][]) => a.map(([f, t]) => ({ from: f, to: +(f + Math.round((t - f) * 30) / 30).toFixed(4) }));

const base = {
  src: SRC,
  words: words32 as CNReelProps["words"],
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
  tailLive: 0,
  look: "pro" as const,
};
const KICKER = "Correre più veloce";
const PAROLA = "VELOCE";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #correrepiuveloce #tecnicadicorsa`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;

const RAW32: ReelDef[] = [
  {
    id: "H1-segreto",
    title: "Il segreto per correre più veloce",
    cover: { frame: 104, kicker: KICKER, lines: ["Più veloce", "senza stancarti"], accent: "senza stancarti" },
    props: {
      ...base,
      master: master("H1-segreto"),
      // «Vuoi sapere il segreto per correre più veloce senza stancarti? … come il tuo corpo produce e gestisce l'energia per correre.» (tratto intero)
      segments: cut([0.0, 54.34]),
      // hook: le parole di Daniele a due livelli nella fascia bassa (primo piano: mento fino a 0,64), al posto dei sottotitoli
      elements: [
        { kind: "tier", at: 0, dur: 3.8, y: 0.665, hideCaps: true, max: 170, cues: ["Vuoi", "per", "senza"], pages: [{ small: "Vuoi sapere il", big: "SEGRETO", lime: true }, { small: "per correre", big: "PIÙ VELOCE" }, { small: "senza", big: "STANCARTI?", lime: true }] },
        { kind: "tier", at: 4.04, word: "No", dur: 1.75, y: 0.515, hideCaps: true, max: 200, cues: ["No"], pages: [{ big: "NO, NO", small: "non è quello che pensi", below: true, smallAt: 0.62 }] },
        { kind: "xlist", at: 5.92, word: "Non", dur: 4.55, y: 0.495, title: "Non serve", items: ["Spingere al massimo", "Ripetute", "Allenamenti distruttivi"], cues: ["spingere", "ripetute", "allenamenti"], strikeAfter: 0.55 },
        { kind: "xlist", at: 10.9, dur: 3.85, y: 0.505, mode: "check", size: 88, items: ["Semplice", "Efficace", "Alla portata di tutti"], cues: ["semplice", "efficace", "alla"] },
        // palco: Daniele scontornato (scripts/ai/cutout.py dal master, da 16,4 s) su fondo verde, titolo dietro la testa; finisce sullo stacco di 19,33 s
        { kind: "stagepro", at: 16.9, dur: 2.4333, cut: "ytcn32/cut/H1_palco.mov", cutW: 1728, cutFrom: 16.4, kicker: "Preparati a", lines: ["Rivoluzionare", "la tua corsa"], cues: ["rivoluzionare"], scale: 0.7 },
        { kind: "tier", at: 19.5, word: "Non", dur: 3.5, y: 0.49, max: 190, cues: ["Non"], pages: [{ small: "Non esiste un allenamento", big: "MAGICO", bigAt: 1.3, strike: true, strikeAt: 2.05 }] },
        { kind: "tier", at: 23.74, word: "metodi", dur: 2.35, y: 0.49, fx: "track", max: 150, cues: ["metodi"], pages: [{ big: "METODI CONCRETI", lime: true, small: "scientificamente provati", below: true, smallAt: 1.15 }] },
        { kind: "miles", at: 27.4, dur: 6.6, y: 0.47, title: "Abbassare il tempo", items: [{ n: "5", label: "km" }, { n: "10", label: "km" }, { n: "21", label: "mezza" }, { n: "42", label: "maratona" }], cues: ["5", "10", "mezza", "ad"] },
        { kind: "tier", at: 34.24, word: "devi", dur: 2.95, y: 0.53, max: 190, cues: ["devi"], pages: [{ small: "Concentrati su", big: "3 PILASTRI", lime: true, bigAt: 1.38 }] },
        { kind: "pillar", at: 37.75, dur: 4.85, y: 0.47, n: 1, of: 3, title: "Tecnica", sub: "il tuo software", icon: "chip", cues: ["tecnica", "software"] },
        { kind: "pillar", at: 42.8, dur: 5.9, y: 0.47, n: 2, of: 3, title: "Corpo", sub: "il tuo hardware", icon: "gear", cues: ["corpo", "hardware"] },
        { kind: "pillar", at: 48.95, dur: 4.85, y: 0.47, n: 3, of: 3, title: "Energia", sub: "produrla e gestirla", icon: "bolt", cues: ["energetico", "produce"] },
      ],
      zooms: [{ at: 14.75, dur: 2.15, scale: 1.07 }],
      // suoni (correzione di Ross 5/12: «troppo alti, troppi, sempre gli stessi»): uno per grafica, ognuno diverso, 15-20 dB sotto la voce
      sfx: [
        { at: 0, file: "cassa", vol: 0.14 },
        { at: 4.04, word: "No", file: "whoosh-veloce", vol: 0.12 },
        { at: 6.76, word: "spingere", file: "zip", vol: 0.1 },
        { at: 13.66, word: "alla", file: "pop", vol: 0.1 },
        { at: 15.25, file: "riser", vol: 0.1 }, { at: 16.9, file: "impatto", vol: 0.18 },
        { at: 20.8, word: "magico", off: 0.75, file: "scatto", vol: 0.16 },
        { at: 23.74, word: "metodi", file: "ding", vol: 0.07 },
        { at: 29.14, word: "5", file: "blip", vol: 0.08 },
        { at: 35.62, word: "tre", file: "cassa", vol: 0.14 },
        { at: 37.75, file: "whoosh", vol: 0.12 },
        { at: 42.8, file: "swish", vol: 0.11 },
        { at: 48.95, file: "tick", vol: 0.1 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`Il segreto per correre più veloce senza stancarti non è quello che pensi: non serve spingere al massimo, né fare ripetute o allenamenti distruttivi.

Non esiste un allenamento magico che ti renda veloce da un giorno all'altro, ma ci sono metodi concreti e scientificamente provati per migliorare. Che tu voglia abbassare il tempo sui 5 o sui 10 km, o puntare a una mezza o a una maratona più veloce, i pilastri sono tre: la tecnica di corsa (il tuo software), il sistema corpo (il tuo hardware, cioè quanto le tue strutture sono pronte a sostenere la corsa) e il sistema energetico, cioè come il corpo produce e gestisce l'energia.`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
  {
    id: "H2-cadenza",
    title: "La velocità dipende da due fattori",
    cover: { frame: 394, kicker: KICKER, lines: ["La velocità dipende", "da due fattori"], accent: "da due fattori" },
    props: {
      ...base,
      master: master("H2-cadenza"),
      // «La tecnica di corsa, che è la base per la velocità. … trovando un equilibrio che permetta di migliorare senza stressare inutilmente il corpo.» (tratto intero)
      segments: cut([56.8, 88.9]),
      font2: "serif",
      elements: [
        { kind: "tier", at: 0, dur: 2.65, y: 0.5, hideCaps: true, fx: "roll", max: 160, cues: ["La"], pages: [{ small: "La tecnica di corsa", big: "È LA BASE", big2: "PER LA VELOCITÀ", big2At: 1.45 }] },
        { kind: "blocks", at: 4.4, dur: 7.75, y: 0.47, n: 7, pick: 4, small: "La tecnica si basa su", big: "7 FONDAMENTA", small2: "Oggi un elemento", big2: "ESSENZIALE", cues: ["7", "elemento"] },
        // palco tra due stacchi del girato (fotogrammi 370-424): scontorno fatto sul solo tratto, con mezzo secondo di primo fotogramma ripetuto in testa
        { kind: "stagepro", at: 12.3333, dur: 1.8, cut: "ytcn32/cut/H2_palco.mov", cutW: 1728, cutFrom: 11.8333, kicker: "L'elemento essenziale", lines: ["Cadenza", "di corsa"], onAt: [0.05], scale: 0.7, bg: "rings", hardIn: true },
        { kind: "formula", at: 15.06, word: "velocità", dur: 11.55, y: 0.48, top: "Velocità", a: "Lunghezza del passo", b: "Cadenza", bSub: "passi al minuto", top2: "Ottimizza entrambi", cues: ["velocità", "lunghezza", "cadenza", "numero", "ottimizzare"] },
        { kind: "level", at: 26.9, dur: 4.6, y: 0.47, big: "Equilibrio", sub: "senza stressare il corpo", cues: ["equilibrio", "senza"] },
      ],
      zooms: [{ at: 2.85, dur: 1.5, scale: 1.05 }],
      sfx: [
        { at: 0, file: "cassa", vol: 0.14 }, { at: 5.72, word: "7", file: "pop", vol: 0.1 }, { at: 9.44, word: "elemento", file: "whoosh-veloce", vol: 0.1 },
        { at: 12.3333, file: "impatto", vol: 0.16 }, { at: 15.06, word: "velocità", file: "swish", vol: 0.11 },
        { at: 24.96, word: "ottimizzare", file: "ding", vol: 0.07 }, { at: 27.38, word: "equilibrio", off: 1.3, file: "tick", vol: 0.1 },
      ],
      cta: { word: "NEI COMMENTI", title: "E tu hai mai lavorato sulla tua cadenza?", sub: "", offer: ["Com'è andata?"], label: "Raccontacelo", typed: "Io ci ho provato e…", dm: "Grazie, ti leggiamo!" },
    },
    didascalia: CAP(`La base per la velocità è la tecnica di corsa. Nel metodo Correre Naturale® la tecnica si basa su 7 fondamenta, ma per migliorare la velocità ce n'è una essenziale: la cadenza.

La velocità dipende da due fattori: la lunghezza del passo e la cadenza, cioè il numero di passi al minuto. Per correre più veloce vanno ottimizzati entrambi, trovando un equilibrio che permetta di migliorare senza stressare inutilmente il corpo.`, "E tu hai mai lavorato sulla tua cadenza? Com'è andata? Raccontacelo nei commenti."),
  },
  {
    id: "H3-metronomo",
    title: "Il metronomo per la cadenza",
    cover: { frame: 1160, kicker: KICKER, lines: ["Migliora la cadenza", "con il metronomo"], accent: "con il metronomo" },
    props: {
      ...base,
      master: master("H3-metronomo"),
      // «…come migliorare la cadenza. Per iniziare il modo più semplice ed efficace è utilizzare un metronomo. … una cadenza più stabile e a ottimizzare il tuo movimento.» (tratto intero)
      segments: cut([90.16, 131.75]),
      font2: "serif",
      elements: [
        { kind: "tier", at: 0, dur: 1.72, y: 0.5, hideCaps: true, fx: "track", max: 190, cues: ["come"], pages: [{ small: "Come migliorare la", big: "CADENZA", lime: true }] },
        { kind: "metro", at: 2.0, dur: 5.6, y: 0.53, small: "Il modo più semplice", big: "METRONOMO", cues: ["metronomo"] },
        { kind: "appcard", at: 7.84, word: "Scarica", dur: 14.6, y: 0.53, of: 3, cues: ["Scarica", "imposta", "usa", "Uno"], steps: [
          { n: 1, label: "Passo 1", lines: ["Scarica un'app", "metronomo"], dial: "icon" },
          { n: 2, label: "Passo 2", lines: ["Imposta", "170-180 bpm"], dial: "bpm", value: "175" },
          { n: 3, label: "Passo 3", lines: ["Usalo per", "brevi intervalli"], dial: "bpm", value: "175" },
          { n: 3, label: "Passo 3", lines: ["1-3 minuti", "per sessione"], dial: "timer", value: "1-3" },
        ] },
        { kind: "tier", at: 23.02, word: "concentrati", dur: 4.2, y: 0.47, fx: "roll", max: 120, cues: ["concentrati", "sulla"], pages: [{ small: "Concentrati su", big: "ASCOLTO DEL RITMO", bigAt: 0.7 }, { small: "e sulla", big: "LEGGEREZZA DEL PASSO", lime: true }] },
        { kind: "flip", at: 27.7, word: "non", dur: 4.7, y: 0.47, label: "Sempre acceso", small: "usalo come", big: "STRUMENTO EDUCATIVO", cues: ["acceso", "usarlo"] },
        // palco tra due stacchi del girato (fotogrammi 975-1057)
        { kind: "stagepro", at: 32.5, dur: 2.7333, cut: "ytcn32/cut/H3_palco.mov", cutW: 1728, cutFrom: 32.0, kicker: "Allena la tua", lines: ["Percezione", "del ritmo"], onAt: [0.05], scale: 0.7, bg: "bars", hardIn: true },
        { kind: "steady", at: 36.5, dur: 4.5, y: 0.49, a: "Cadenza più stabile", b: "e ottimizzi il tuo movimento", cues: ["cadenza", "ottimizzare"] },
      ],
      sfx: [
        { at: 0, file: "cassa", vol: 0.14 }, { at: 6.12, word: "metronomo", file: "tick", vol: 0.1 }, { at: 7.84, word: "Scarica", file: "whoosh", vol: 0.11 },
        { at: 10.42, word: "imposta", file: "blip", vol: 0.08 }, { at: 23.02, word: "concentrati", file: "swish", vol: 0.1 }, { at: 29.62, word: "acceso", file: "scatto", vol: 0.14 },
        { at: 32.5, file: "impatto", vol: 0.16 }, { at: 38.48, word: "cadenza", file: "ding", vol: 0.07 },
      ],
      cta: { word: "QUESTO REEL", title: "Vuoi provarlo al prossimo allenamento?", sub: "Così lo ritrovi", offer: ["quando esci a correre"], label: "Salva", typed: "Metronomo: 170-180 bpm", save: true, dm: "Lo ritrovi tra i tuoi salvati" },
    },
    didascalia: CAP(`Come migliorare la cadenza? Il modo più semplice ed efficace per iniziare è usare un metronomo.

1. Scarica un'app metronomo sul telefono.
2. Imposta un ritmo tra 170 e 180 bpm.
3. Usalo per brevi intervalli durante i tuoi allenamenti: uno, massimo tre minuti per sessione.

Concentrati sull'ascolto del ritmo e sulla leggerezza del passo. Non devi correre sempre con il metronomo acceso: è uno strumento educativo per allenare la tua percezione del ritmo, sviluppare una cadenza più stabile e ottimizzare il tuo movimento.`, "Vuoi provarlo al prossimo allenamento? Salva questo reel: così lo ritrovi quando esci a correre."),
  },
  {
    id: "H4-saltelli",
    title: "I saltelli con il metronomo",
    cover: { frame: 60, kicker: KICKER, lines: ["L'esercizio per", "il tendine d'Achille"], accent: "il tendine d'Achille" },
    props: {
      ...base,
      master: master("H4-saltelli"),
      // «Per correre più velocemente senza stancarti, le tue strutture fisiche devono essere pronte… il rimbalzo naturale del corpo.» (tratto intero)
      segments: cut([137.56, 176.24]),
      font2: "serif",
      elements: [
        { kind: "rush", at: 0, dur: 2.5, y: 0.47, hideCaps: true, small: "Per correre", big: "Più velocemente", big2: "senza stancarti", cues: ["più", "senza"] },
        { kind: "load", at: 2.66, word: "strutture", dur: 4.4, y: 0.53, small: "Le tue strutture fisiche", big: "Pronte", mid: "al", lime: "carico", cues: ["pronte", "carico"] },
        { kind: "trio", at: 7.3, dur: 3.2, y: 0.49, cues: ["forza", "elasticità", "resilienza"], items: [{ icon: "weight", text: "Forza" }, { icon: "spring", text: "Elasticità" }, { icon: "shield", text: "Resilienza" }] },
        { kind: "hop", at: 12.56, word: "saltelli", dur: 3.14, y: 0.52, big: "Saltelli", big2: "pliometrici", small: "con il metronomo", cues: ["pliometrici", "con"] },
        { kind: "coil", at: 16.72, dur: 4.25, y: 0.53, big: "Elasticità", tags: ["Tendini", "Fascia plantare"], cues: ["elasticità", "tendini", "fasce"] },
        { kind: "spot", at: 23.08, word: "saltellando", dur: 2.95, y: 0.48, big: "Sul posto", small: "a tempo di metronomo", cues: ["sul", "utilizzando"] },
        // palco: il verde si apre a cerchio su «più sicuro» e si chiude sullo stacco del girato (fotogramma 908)
        { kind: "stagepro", at: 27.9, dur: 2.3667, cut: "ytcn32/cut/H4_palco.mov", cutW: 1728, cutFrom: 27.4, kicker: "Tra tutti gli esercizi", lines: ["Il più sicuro", "ed efficace"], onAt: [0.5], scale: 0.7, bg: "dots" },
        { kind: "gauges", at: 32.4, word: "rafforzare", dur: 3.2, y: 0.48, rows: ["Più forte", "Più elastico"], big: "Tendine d'Achille", cues: ["rafforzare", "elastico", "tendine"] },
        { kind: "rebound", at: 36.3, dur: 1.87, y: 0.5, big: "Rimbalzo naturale", cues: ["rimbalzo"] },
      ],
      zooms: [{ at: 10.2, dur: 2.2, scale: 1.06 }, { at: 21.0, dur: 2.0, scale: 1.06 }],
      // un suono per grafica, tutti diversi, bassi sotto la voce
      sfx: [
        { at: 0.5, word: "più", file: "whoosh-veloce", vol: 0.12 }, { at: 5.4, word: "carico", file: "impatto", vol: 0.13 }, { at: 7.48, word: "forza", file: "pop", vol: 0.1 },
        { at: 12.56, word: "saltelli", file: "zip", vol: 0.1 }, { at: 17.48, word: "elasticità", file: "swish", vol: 0.1 }, { at: 23.82, word: "sul", file: "tick", vol: 0.1 },
        { at: 27.9, file: "cassa", vol: 0.15 }, { at: 32.4, word: "rafforzare", file: "blip", vol: 0.08 }, { at: 36.82, word: "rimbalzo", file: "ding", vol: 0.07 },
      ],
      cta: { word: "NEI COMMENTI", title: "Hai mai provato questo esercizio?", sub: "", offer: ["Lo conoscevi già?"], label: "Raccontacelo", typed: "Io l'ho provato e…", dm: "Grazie, ti leggiamo!" },
    },
    didascalia: CAP(`Per correre più veloce senza stancarti, le tue strutture fisiche devono essere pronte a sostenere il carico: vuol dire lavorare su forza, elasticità e resilienza.

Uno degli esercizi che consiglio sono i saltelli pliometrici con il metronomo: saltelli sul posto, a ritmo. Nel metodo Correre Naturale® servono ad allenare l'elasticità e ad adattare tendini e fascia plantare. È l'esercizio più sicuro ed efficace per tutti i livelli: rafforza e rende più elastico il tendine d'Achille e sviluppa il rimbalzo naturale del corpo.`, "Hai mai provato questo esercizio? Lo conoscevi già? Raccontacelo nei commenti."),
  },
  {
    id: "H5-eseguirli",
    title: "Come si fanno i saltelli",
    cover: { frame: 278, kicker: KICKER, lines: ["Saltelli con il metronomo:", "come si fanno"], accent: "come si fanno" },
    props: {
      ...base,
      master: master("H5-eseguirli"),
      // «Come eseguirli? Posizionati in piedi… un corpo elastico e pronto alla velocità.» (tratto intero, prima della parte promozionale)
      segments: cut([176.3, 205.8]),
      font2: "serif",
      elements: [
        { kind: "ask", at: 0, dur: 1.1, y: 0.47, hideCaps: true, small: "Saltelli con il metronomo", big: "Come eseguirli?" },
        { kind: "passo", at: 1.2, dur: 3.2, y: 0.49, n: 1, art: "feet", big: "Larghezza spalle", cues: ["con", "larghezza"] },
        { kind: "passo", at: 4.7, word: "imposta", dur: 4.3, y: 0.49, n: 2, art: "bpm", value: "175", big: "Metronomo", cues: ["metronomo", "175"] },
        { kind: "passo", at: 9.5, word: "salta", dur: 3.7, y: 0.49, n: 3, art: "beat", big: "Salta a ritmo", cues: ["salta", "salta"] },
        { kind: "passo", at: 13.4, dur: 2.75, y: 0.5, n: 4, art: "heel", big: "Tallone a terra", cues: ["baciare"] },
        { kind: "duetto", at: 16.3, dur: 3.4, y: 0.48, small: "Concentrati su", a: "Leggerezza", b: "Controllo", cues: ["leggerezza", "controllo"] },
        // palco: il verde si apre a cerchio su «soprattutto» e si chiude sullo stacco del girato (fotogramma 675)
        { kind: "stagepro", at: 19.9, dur: 2.6, cut: "ytcn32/cut/H5_palco.mov", cutW: 1728, cutFrom: 19.4, kicker: "Usa soprattutto", lines: ["L'elasticità", "dei tuoi piedi"], onAt: [0.5], scale: 0.7, bg: "waves" },
        { kind: "power", at: 23.52, word: "semplice", dur: 1.78, y: 0.47, a: "Semplice", mid: "ma", b: "Potentissimo", cues: ["semplice", "potentissimo"] },
        { kind: "firststep", at: 25.42, dur: 3.48, y: 0.47, small: "Il primo passo per un", a: "Corpo elastico", b: "Pronto alla velocità", onAt: [1.42, 2.45] },
      ],
      // un suono per grafica (non su tutte), tutti diversi, bassi sotto la voce
      sfx: [
        { at: 0.05, file: "whoosh", vol: 0.11 }, { at: 3.36, word: "larghezza", file: "pop", vol: 0.1 }, { at: 6.38, word: "175", file: "tick", vol: 0.1 },
        { at: 17.32, word: "leggerezza", file: "swish", vol: 0.1 }, { at: 19.9, file: "impatto", vol: 0.15 }, { at: 24.24, word: "potentissimo", file: "cassa", vol: 0.14 },
        { at: 27.87, file: "zip", vol: 0.09 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`Saltelli con il metronomo: come si fanno?

1. Mettiti in piedi, con i piedi alla larghezza delle spalle.
2. Imposta un metronomo a 175 bpm.
3. Salta sul posto mantenendo il ritmo del metronomo.
4. A ogni salto bacia terra con il tallone.

Concentrati sulla leggerezza e sul controllo, usando soprattutto l'elasticità dei tuoi piedi. È un esercizio semplice ma potentissimo: il primo passo per sviluppare un corpo elastico e pronto alla velocità.`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
  {
    id: "H6-motore",
    title: "Il motore aerobico e le tre marce",
    cover: { frame: 312, kicker: KICKER, lines: ["Il motore aerobico:", "le tre marce di corsa"], accent: "le tre marce di corsa" },
    props: {
      ...base,
      master: master("H6-motore"),
      // «La base per sostenere la velocità nella corsa è proprio un motore aerobico potente. … e la marcia di corsa aerobica intensiva.»
      segments: cut([244.93, 271.22]),
      font2: "serif",
      elements: [
        { kind: "slab", at: 0, dur: 3.05, y: 0.52, hideCaps: true, small: "La base per sostenere", big: "La velocità", big2: "nella corsa", onAt: [1.5, 2.0] },
        { kind: "tacho", at: 3.73, word: "motore", dur: 2.25, y: 0.535, a: "Motore", b: "aerobico", lime: "potente", cues: ["potente"] },
        // palco tra due stacchi del girato (fotogrammi 317-407)
        { kind: "stagepro", at: 10.5667, dur: 3.0, cut: "ytcn32/cut/H6_palco.mov", cutW: 1728, cutFrom: 10.0667, kicker: "Nel metodo le chiamiamo", lines: ["Marce", "di corsa"], onAt: [0.9], scale: 0.7, bg: "chevrons", hardIn: true },
        { kind: "cogs", at: 13.7, dur: 3.6, y: 0.48, small: "", big: "Diverse marce", cues: ["marce"] },
        { kind: "shifter", at: 17.43, word: "Oggi", dur: 8.2, y: 0.47, small: "Oggi te ne propongo", head: "3", rows: ["Rigenerante", "Aerobica zona 2", "Aerobica intensiva"], onAt: [1.4, 1.98, 3.9, 6.34] },
      ],
      zooms: [{ at: 6.1, dur: 4.3, scale: 1.06 }],
      // un suono per grafica, tutti diversi, bassi sotto la voce
      sfx: [
        { at: 1.5, file: "cassa", vol: 0.13 }, { at: 4.81, word: "potente", file: "whoosh-veloce", vol: 0.11 }, { at: 10.5667, file: "impatto", vol: 0.15 },
        { at: 14.47, word: "marce", file: "scatto", vol: 0.1 }, { at: 19.41, file: "tick", vol: 0.1 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`La base per sostenere la velocità nella corsa è un motore aerobico potente.

Vuol dire lavorare soprattutto in quelle che nel metodo Correre Naturale® chiamiamo marce di corsa. Le marce sono diverse, oggi te ne propongo tre:

1. la marcia di corsa rigenerante
2. la marcia di corsa aerobica, zona 2
3. la marcia di corsa aerobica intensiva`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
  {
    id: "H7-perche",
    title: "Perché allenarsi nelle marce aerobiche",
    cover: { frame: 350, kicker: KICKER, lines: ["Perché allenarsi", "nelle marce aerobiche"], accent: "nelle marce aerobiche" },
    props: {
      ...base,
      master: master("H7-perche"),
      // «Perché utilizzare marce aerobiche? Perché allenarsi nelle marce aerobiche permette di… grazie ad un carico di allenamento graduale.»
      segments: cut([271.3, 292.98]),
      font2: "serif",
      elements: [
        { kind: "why", at: 0, dur: 2.6, y: 0.48, hideCaps: true, big: "Perché", lines: ["utilizzare", "marce aerobiche?"], onAt: [0.6] },
        // palco tra due stacchi del girato (fotogrammi 81-199)
        { kind: "stagepro", at: 2.7, dur: 3.9333, cut: "ytcn32/cut/H7_palco.mov", cutW: 1728, cutFrom: 2.2, kicker: "Perché allenarsi nelle", lines: ["Marce", "aerobiche"], onAt: [1.2], scale: 0.7, bg: "stripes", hardIn: true },
        { kind: "fuel", at: 6.75, dur: 4.5, y: 0.5, n: 1, small: "Aumenta la capacità di", a: "Usare i grassi", b: "come energia", cues: ["utilizzare", "come"] },
        { kind: "pulse", at: 11.45, dur: 4.2, y: 0.47, n: 2, small: "Permette di migliorare", a: "Efficienza del cuore", b: "Resilienza dei muscoli", cues: ["efficienza", "resilienza"] },
        { kind: "ramp", at: 15.85, dur: 5.1, y: 0.47, n: 3, small: "Permette di ridurre", a: "Rischio infortuni", b: "Carico graduale", cues: ["ridurre", "carico"] },
      ],
      // un suono per grafica, tutti diversi, bassi sotto la voce
      sfx: [
        { at: 0.05, file: "cassa", vol: 0.13 }, { at: 2.7, file: "impatto", vol: 0.15 }, { at: 9.46, word: "come", file: "ding", vol: 0.07, off: 0.5 },
        { at: 11.88, word: "efficienza", file: "pop", vol: 0.1 }, { at: 19.42, word: "carico", file: "swish", vol: 0.1 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`Perché utilizzare le marce aerobiche (corsa rigenerante, aerobica zona 2, aerobica intensiva)?

1. Aumentano la capacità del corpo di usare i grassi come fonte di energia primaria.
2. Migliorano l'efficienza cardiovascolare e la resilienza muscolare.
3. Riducono il rischio di infortuni, grazie a un carico di allenamento graduale.`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
  {
    id: "H8-quota",
    title: "Il 70-80 % in marce aerobiche",
    cover: { frame: 700, kicker: KICKER, lines: ["Dedica il 70-80 %", "alle marce aerobiche"], accent: "alle marce aerobiche" },
    props: {
      ...base,
      master: master("H8-quota"),
      // «Come fare per iniziare a lavorare a questa intensità? Dedica almeno il 70-80 %… solo se il tuo corpo è pronto a sostenerle.»
      segments: cut([293.03, 323.8]),
      font2: "serif",
      elements: [
        { kind: "kick", at: 0, dur: 3.3, y: 0.545, small: "Marce aerobiche", a: "Come", b: "iniziare?" },
        { kind: "donut", at: 3.42, dur: 4.83, y: 0.48, min: 70, max: 80, b: "in marce aerobiche", onAt: [0.79, 3.51] },
        // palco tra due stacchi del girato (fotogrammi 251-379): le tre marce entrano sulle parole
        { kind: "stagepro", at: 8.3667, dur: 4.2667, cut: "ytcn32/cut/H8_palco.mov", cutW: 1728, cutFrom: 7.8667, kicker: "Quindi corsa", lines: ["Rigenerante", "Aerobica zona 2", "Aerobica intensiva"], onAt: [0.62], lineAt: [1.52, 2.82], scale: 0.7, bg: "bubbles", hardIn: true },
        { kind: "trend", at: 12.75, dur: 3.37, y: 0.47, small: "Aumenta progressivamente", big: "Il volume", onAt: [0.5, 2.0] },
        { kind: "listen", at: 16.25, dur: 3.15, y: 0.51, a: "Ascolta", b: "il tuo corpo", onAt: [0.05, 1.14] },
        { kind: "unlock", at: 19.6, dur: 5.7, y: 0.49, small: "Con una solida", a: "Base aerobica", b: "Sessioni più intense", onAt: [1.41, 2.65, 3.75] },
        { kind: "gate", at: 27.28, dur: 2.87, y: 0.48, small: "Ma solo se", a: "Il tuo corpo", b: "è pronto", onAt: [0.83, 1.77] },
      ],
      zooms: [{ at: 25.4, dur: 1.8, scale: 1.06 }],
      // un suono per grafica, tutti diversi, bassi sotto la voce
      sfx: [
        { at: 0.38, file: "impatto", vol: 0.12 }, { at: 4.21, file: "zip", vol: 0.08 }, { at: 8.37, file: "whoosh", vol: 0.1 }, { at: 14.75, file: "blip", vol: 0.08 },
        { at: 16.3, file: "ding", vol: 0.07 }, { at: 22.25, file: "scatto", vol: 0.11 }, { at: 29.05, file: "pop", vol: 0.1 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`Marce aerobiche: come iniziare?

1. Dedica almeno il 70-80 % del tuo allenamento alle marce aerobiche: corsa rigenerante, corsa aerobica zona 2 e corsa aerobica intensiva.
2. Aumenta progressivamente il volume delle tue uscite, ascoltando il tuo corpo.
3. Una volta consolidata una solida base aerobica potrai introdurre sessioni più intense, a velocità più alte: ma solo se il tuo corpo è pronto a sostenerle.`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
  {
    id: "H9-meglio",
    title: "Veloce vuol dire correre meglio",
    cover: { frame: 840, kicker: KICKER, lines: ["Correre veloce", "è correre meglio"], accent: "è correre meglio" },
    props: {
      ...base,
      master: master("H9-meglio"),
      // «Migliorare la velocità nella corsa richiede pazienza, metodo e un approccio olistico… ma anche saper correre meglio.» (senza «Come hai capito,»)
      segments: cut([324.6, 354.63]),
      font2: "serif",
      elements: [
        { kind: "stretch", at: 0, dur: 2.27, y: 0.48, hideCaps: true, small: "Migliorare", big: "La velocità", tail: "nella corsa richiede", onAt: [0.2, 1.25] },
        { kind: "pills3", at: 2.38, dur: 3.4, y: 0.47, items: ["Pazienza", "Metodo", "Approccio olistico"], onAt: [0.02, 1.14, 2.04] },
        { kind: "silos", at: 5.9, dur: 3.15, y: 0.49, small: "Non si tratta solo di", a: "Velocità", b: "Forza", onAt: [1.26, 1.6] },
        // palco tra due stacchi del girato (fotogrammi 275-444), scontorno a figura intera: le tre voci entrano sulle parole
        { kind: "stagepro", at: 9.1667, dur: 5.6333, cut: "ytcn32/cut/H9_palco.mov", cutW: 1728, cutFrom: 8.6667, kicker: "Costruire una", lines: ["Sinergia", "Tecnica", "Preparazione fisica", "Capacità energetica"], onAt: [1.15], lineAt: [2.13, 2.91, 4.19], lineSize: 96, titleY: 0.09, scale: 0.64, bg: "orbits", hardIn: true },
        { kind: "invest", at: 14.9, dur: 4.05, y: 0.47, a: "Ogni passo", b: "Ogni esercizio", big: "Un investimento", onAt: [0.1, 0.86, 2.42] },
        { kind: "levels", at: 19.08, dur: 4.4, y: 0.48, small: "Per diventare un runner", items: ["Più veloce", "Più resistente", "Più consapevole"], onAt: [0.22, 1.04, 3.38] },
        { kind: "plus", at: 23.62, dur: 5.8, y: 0.455, small: "Correre velocemente", a: "Non solo più veloci", b: "Correre meglio", onAt: [1.62, 4.08, 4.72] },
      ],
      // un suono per grafica (non tutte), tutti diversi, bassi sotto la voce
      sfx: [
        { at: 0.2, file: "swish", vol: 0.1 }, { at: 2.36, file: "tick", vol: 0.09 }, { at: 9.17, file: "cassa", vol: 0.13 },
        { at: 17.32, file: "ding", vol: 0.07 }, { at: 22.46, file: "blip", vol: 0.08 }, { at: 28.34, file: "pop", vol: 0.1 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`Migliorare la velocità nella corsa richiede pazienza, metodo e un approccio olistico.

Non si tratta di lavorare solo sulla velocità o sulla forza, ma di costruire una sinergia tra tecnica, preparazione fisica e capacità energetica.

Ogni passo che fai, ogni esercizio che pratichi è un investimento per diventare un runner più veloce, più resistente e soprattutto più consapevole.

Ricorda: correre velocemente non significa solo essere più veloci, ma anche saper correre meglio.`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
];

/* ───────── Revisione di Ross (6/12 sera) ─────────
   H5 «manca il contesto»: riparte da «Uno degli esercizi che ti consiglio di fare sono i saltelli pliometrici con il metronomo» (la parte
   di H4 che spiega a cosa servono) e prosegue con il come si fanno. H6 + H7 diventano un video solo (le tre marce e perché usarle).
   Le grafiche già approvate si portano nei tempi nuovi con `carry` (src/cn/merge.ts). */
const old32 = (id: string) => RAW32.find((r) => r.id === id)!;
const stage = (file: string) => (el: Element): Element => (el.kind === "stagepro" ? { ...el, cut: `ytcn32/cut/${file}.mov` } : el);
const frameIn = (id: string, segs: ReturnType<typeof cut>) => Math.round((remapTime((old32(id).cover?.frame ?? 0) / 30, old32(id).props.segments, segs) ?? 0) * 30);

const SEG5 = cut([147.72, 205.8]);   // fine a 205,79: da 205,82 il sorgente passa al bianco e nero (promo), la voce finisce a 205,78
const h5a = carry(old32("H4-saltelli"), SEG5), h5b = carry(old32("H5-eseguirli"), SEG5);
const H5: ReelDef = {
  ...old32("H5-eseguirli"),
  title: "Saltelli con il metronomo: a cosa servono e come si fanno",
  cover: { frame: frameIn("H5-eseguirli", SEG5), kicker: KICKER, lines: ["Saltelli con il metronomo:", "perché e come si fanno"], accent: "perché e come si fanno" },
  props: {
    ...old32("H5-eseguirli").props,
    segments: SEG5,
    elements: [
      { kind: "slab", at: 0, dur: 2.3, y: 0.52, hideCaps: true, small: "Uno degli esercizi", big: "Che ti", big2: "consiglio", onAt: [0.9, 1.25] },
      ...h5a.elements.map(stage("H5_palcoA")),
      ...h5b.elements,
    ],
    sfx: [{ at: 0, file: "whoosh-veloce", vol: 0.12 }, ...h5a.sfx, ...h5b.sfx],
    zooms: [...h5a.zooms, ...h5b.zooms],
  },
  didascalia: CAP(`Uno degli esercizi che consiglio sono i saltelli pliometrici con il metronomo: allenano l'elasticità e adattano tendini e fascia plantare. È l'esercizio più sicuro ed efficace per tutti i livelli: rafforza e rende più elastico il tendine d'Achille e sviluppa il rimbalzo naturale del corpo.

Come si fanno?
1. In piedi, con i piedi alla larghezza delle spalle.
2. Metronomo a 175 bpm.
3. Salta sul posto a ritmo.
4. Assicurati di baciare terra con il tallone.

Concentrati sulla leggerezza e sul controllo, usando soprattutto l'elasticità dei tuoi piedi.`, COACH("Vuoi correre più veloce senza stancarti?")),
};

const SEG6 = cut([244.93, 292.98]);
const h6a = carry(old32("H6-motore"), SEG6), h6b = carry(old32("H7-perche"), SEG6);
const H6: ReelDef = {
  ...old32("H6-motore"),
  title: "Il motore aerobico: le tre marce e perché usarle",
  cover: { frame: frameIn("H6-motore", SEG6), kicker: KICKER, lines: ["Il motore aerobico:", "le tre marce di corsa"], accent: "le tre marce di corsa" },
  props: {
    ...old32("H6-motore").props,
    segments: SEG6,
    elements: [...h6a.elements.map((el) => (el.kind === "cogs" ? { ...el, dur: 3.55 } : el)), ...h6b.elements.map(stage("H6_palcoB"))],   // «cogs» 0,05 s più corta: 0,1 s di stacco prima della grafica dopo
    sfx: [...h6a.sfx, ...h6b.sfx],
    zooms: [...h6a.zooms, ...h6b.zooms],
  },
  didascalia: CAP(`La base per sostenere la velocità nella corsa è un motore aerobico potente. Nel metodo Correre Naturale® si lavora con le marce di corsa. Oggi te ne propongo tre:
1. la marcia di corsa rigenerante
2. la marcia di corsa aerobica zona 2
3. la marcia di corsa aerobica intensiva

Perché allenarsi nelle marce aerobiche?
1. Aumentano la capacità del corpo di usare i grassi come fonte di energia primaria.
2. Migliorano l'efficienza cardiovascolare e la resilienza muscolare.
3. Riducono il rischio di infortuni, grazie a un carico di allenamento graduale.`, COACH("Vuoi correre più veloce senza stancarti?")),
};

/** serie H dopo la revisione: H5 e H6 nella versione nuova, H7 confluito in H6 */
export const REELS32: ReelDef[] = RAW32.filter((r) => r.id !== "H7-perche").map((r) => (r.id === "H5-eseguirli" ? H5 : r.id === "H6-motore" ? H6 : r));
