// YTCN 32 · «Il segreto per correre più veloce senza stancarti» (Drive, 5/12/2026, 5:55): serie H.
// Sorgente Full HD già montato a tre camere nel parco (130 inquadrature, niente musica: pause a −56 dB, niente scritte). Un tratto in bianco
// e nero (3:25-4:00, promo del manuale con «link in descrizione») non si usa. Master con scripts/cn_master_shots.py (mappa da
// scripts/h_shotmap.py + g_unify.py in work/ytcn32_shots.json), parole allineate in words32.json.
// STILE NUOVO (bacheca Pinterest «Reel CN» di Ross, video-editing/reference/pinterest-reel-cn.md): `look: "pro"` = sottotitoli cinetici a due
// pesi senza scatola, colore e vignetta, schede-parola a tutto schermo, carte che galleggiano attorno a Daniele, colpi di camera e suoni
// (niente musica: la mette Ross su Edits). Grafiche in src/cn/Elements11.tsx.
import words32 from "./words32.json";
import type { CNReelProps } from "./types";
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
  tailSeconds: 0.1,
  ctaLead: 0.4,
  tailLive: 0,
  look: "pro" as const,
};
const KICKER = "Correre più veloce";
const PAROLA = "VELOCE";
const CAP = (testo: string, chiusa: string) => `${testo}\n\n${chiusa}\n\n#correrenaturale #corsa #running #correrepiuveloce #tecnicadicorsa`;
const COACH = (domanda: string) => `${domanda} Commenta ${PAROLA} e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.`;

export const REELS32: ReelDef[] = [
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
        { kind: "stagepro", at: 16.9, dur: 2.4333, cut: "ytcn32/cut/H1_palco.mov", cutFrom: 16.4, kicker: "Preparati a", lines: ["Rivoluzionare", "la tua corsa"], cues: ["rivoluzionare"], scale: 0.7 },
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
      segments: cut([56.8, 88.87]),
      font2: "serif",
      elements: [
        { kind: "tier", at: 0, dur: 2.65, y: 0.5, hideCaps: true, fx: "roll", max: 160, cues: ["La"], pages: [{ small: "La tecnica di corsa", big: "È LA BASE", big2: "PER LA VELOCITÀ", big2At: 1.45 }] },
        { kind: "blocks", at: 4.4, dur: 7.75, y: 0.47, n: 7, pick: 4, small: "La tecnica si basa su", big: "7 FONDAMENTA", small2: "Oggi un elemento", big2: "ESSENZIALE", cues: ["7", "elemento"] },
        // palco tra due stacchi del girato (fotogrammi 370-424): scontorno fatto sul solo tratto, con mezzo secondo di primo fotogramma ripetuto in testa
        { kind: "stagepro", at: 12.3333, dur: 1.8, cut: "ytcn32/cut/H2_palco.mov", cutFrom: 11.8333, kicker: "L'elemento essenziale", lines: ["Cadenza", "di corsa"], onAt: [0.05], scale: 0.7, bg: "rings", hardIn: true },
        { kind: "formula", at: 15.06, word: "velocità", dur: 11.55, y: 0.48, top: "Velocità", a: "Lunghezza del passo", b: "Cadenza", bSub: "passi al minuto", top2: "Ottimizza entrambi", cues: ["velocità", "lunghezza", "cadenza", "numero", "ottimizzare"] },
        { kind: "level", at: 26.9, dur: 4.6, y: 0.47, big: "Equilibrio", sub: "senza stressare il corpo", cues: ["equilibrio", "senza"] },
      ],
      zooms: [{ at: 2.85, dur: 1.5, scale: 1.05 }],
      sfx: [
        { at: 0, file: "cassa", vol: 0.14 }, { at: 5.72, word: "7", file: "pop", vol: 0.1 }, { at: 9.44, word: "elemento", file: "whoosh-veloce", vol: 0.1 },
        { at: 12.3333, file: "impatto", vol: 0.16 }, { at: 15.06, word: "velocità", file: "swish", vol: 0.11 },
        { at: 24.96, word: "ottimizzare", file: "ding", vol: 0.07 }, { at: 27.38, word: "equilibrio", off: 1.3, file: "tick", vol: 0.1 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`La base per la velocità è la tecnica di corsa. Nel metodo Correre Naturale® la tecnica si basa su 7 fondamenta, ma per migliorare la velocità ce n'è una essenziale: la cadenza.

La velocità dipende da due fattori: la lunghezza del passo e la cadenza, cioè il numero di passi al minuto. Per correre più veloce vanno ottimizzati entrambi, trovando un equilibrio che permetta di migliorare senza stressare inutilmente il corpo.`, COACH("Vuoi correre più veloce senza stancarti?")),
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
        { kind: "stagepro", at: 32.5, dur: 2.7333, cut: "ytcn32/cut/H3_palco.mov", cutFrom: 32.0, kicker: "Allena la tua", lines: ["Percezione", "del ritmo"], onAt: [0.05], scale: 0.7, bg: "bars", hardIn: true },
        { kind: "steady", at: 36.5, dur: 4.5, y: 0.49, a: "Cadenza più stabile", b: "e ottimizzi il tuo movimento", cues: ["cadenza", "ottimizzare"] },
      ],
      sfx: [
        { at: 0, file: "cassa", vol: 0.14 }, { at: 6.12, word: "metronomo", file: "tick", vol: 0.1 }, { at: 7.84, word: "Scarica", file: "whoosh", vol: 0.11 },
        { at: 10.42, word: "imposta", file: "blip", vol: 0.08 }, { at: 23.02, word: "concentrati", file: "swish", vol: 0.1 }, { at: 29.62, word: "acceso", file: "scatto", vol: 0.14 },
        { at: 32.5, file: "impatto", vol: 0.16 }, { at: 38.48, word: "cadenza", file: "ding", vol: 0.07 },
      ],
      cta: { word: PAROLA, title: "Vuoi correre più veloce senza stancarti?" },
    },
    didascalia: CAP(`Come migliorare la cadenza? Il modo più semplice ed efficace per iniziare è usare un metronomo.

1. Scarica un'app metronomo sul telefono.
2. Imposta un ritmo tra 170 e 180 bpm.
3. Usalo per brevi intervalli durante i tuoi allenamenti: uno, massimo tre minuti per sessione.

Concentrati sull'ascolto del ritmo e sulla leggerezza del passo. Non devi correre sempre con il metronomo acceso: è uno strumento educativo per allenare la tua percezione del ritmo, sviluppare una cadenza più stabile e ottimizzare il tuo movimento.`, COACH("Vuoi correre più veloce senza stancarti?")),
  },
];
