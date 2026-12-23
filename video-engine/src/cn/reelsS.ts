import type { CapProps } from "./Cap";
import type { CapReel } from "./reelsCap";
import type { FrasiProps, Frase } from "./Frasi";

/* Serie S · «storie del runner» (Ross 23/12): sette reel con titoli, frasi a schermo, tempi e didascalie SCRITTI DA ROSS (numerazione
   sua: 2, 5, 8, 10 con il testo a schermo; 3, 6, 13 «leggi la caption» da 7 secondi). Qui non si riscrive niente: le frasi a schermo
   sono le sue (divise in righe, con la riga chiave nel riquadro), le didascalie sono le sue parola per parola (solo gli elenchi con
   il trattino). Parole da commentare: DOLORE e CORRO. Sotto ci sono riprese di Daniele; dove Ross chiedeva oggetti che Daniele non
   ha girato (scale, tavola delle feste, tazzina) ci sono clip gratuite di Mixkit SENZA persone (licenza «Mixkit Stock Video Free
   License»: n. 3094, 42150, 100251). Sfondi: scripts/cap_bg.py (src/cn/capBg.json, pezzi con `fot`); consegna: SERIE=S scripts/cap_out.ts. */
export type SReel = Omit<CapReel, "props"> & { comp: "cap" | "frasi"; props: CapProps | FrasiProps; fogli?: number[] };

const bg = (n: number) => `caption/bg/S${n}.mp4`;
const frasi = (n: number, f: Frase[]): FrasiProps => ({ bg: bg(n), frasi: f });
const mid = (f: Frase[], fps: number, end: number) => f.map((x, i) => Math.round(((x.at + (f[i + 1]?.at ?? end)) / 2) * fps));

const F2: Frase[] = [
  { at: 0, pos: "alto", rows: ["Cammino senza problemi.", "Mi fa male", { b: "solo quando corro" }] },
  { at: 3, pos: "alto", rows: ["Quando cammini", "hai sempre", { b: "almeno un piede a terra" }] },
  { at: 6, pos: "alto", rows: ["Quando corri,", "a ogni passo atterri", { b: "su una gamba sola" }] },
  { at: 9, pos: "alto", rows: [{ b: "Migliaia di volte," }, "in una sola uscita"] },
  { at: 12, pos: "alto", rows: ["Quello che camminando", "non si sente,", { b: "correndo si fa sentire" }] },
  { at: 15, pos: "alto", rows: ["Non te lo stai", { b: "inventando" }], tag: true },
];
const F5: Frase[] = [
  { at: 0, pos: "alto", rows: ["Hai detto «sto bene»", "anche oggi.", { b: "Poi hai fatto le scale" }] },
  { at: 4, pos: "alto", rows: ["Lo dici a casa,", "così nessuno ti dice", { b: "di smettere" }] },
  { at: 7, pos: "basso", rows: ["Lo dici al gruppo,", "per non saltare", { b: "la domenica" }] },
  { at: 10, pos: "alto", rows: ["Lo dici a te,", "perché senza corsa", { b: "non sai stare" }] },
  { at: 13, pos: "basso", rows: ["Qui puoi dire", "la verità.", { t: "Scrivici", b: "DOLORE" }] },
];
// S8 v2 (Ross 23/12: «deve essere più dinamico», dieci scene con i commenti classici di familiari e conoscenti, in crescendo):
// uno stacco per frase, sempre più rapidi, poi il tempo si allarga sulle ultime tre scene
const F8: Frase[] = [
  { at: 0, pos: "alto", tilt: -2, rows: ["«Alla tua età,", { b: "poi…»" }] },
  { at: 2, pos: "alto", tilt: 2, rows: ["«Ma chi te lo", { b: "fa fare?»" }] },
  { at: 3.8, pos: "alto", tilt: -2, rows: ["«Con quel ginocchio,", { b: "meglio evitare.»" }] },
  { at: 5.6, pos: "alto", tilt: 2, rows: ["«Non hai più", { b: "vent'anni!»" }] },
  { at: 7.2, pos: "alto", tilt: -2, rows: ["«E se", { b: "ti fai male?»" }] },
  { at: 8.72, pos: "basso", tilt: 2, rows: ["«Non sarebbe meglio", { b: "fare una passeggiata?»" }] },
  { at: 10.32, pos: "basso", tilt: -2, rows: ["«Ma sei sicuro", { b: "che faccia per te?»" }] },
  { at: 11.92, pos: "basso", rows: ["E così, a forza", "di sentirlo dire,", { b: "inizi a dubitare anche tu" }] },
  { at: 15.2, pos: "alto", rows: ["Ma non devi", "dimostrare niente", { b: "a nessuno" }] },
  { at: 18, pos: "alto", rows: ["Correre", { b: "si può imparare" }], sub: ["Con il giusto metodo, rispettando", "i tuoi tempi e il tuo corpo."], tag: true, tagY: 1500 },
];
const F10: Frase[] = [
  { at: 0, pos: "basso", rows: ["Dopo 5 minuti", "hai il fiatone e pensi:", { b: "non fa per me" }] },
  { at: 4, pos: "basso", rows: ["Intorno a te", "sembrano tutti", { b: "a loro agio" }] },
  { at: 7, pos: "alto", rows: ["Tu conti", { b: "i lampioni" }] },
  { at: 10, pos: "basso", rows: ["Non ti manca il talento.", "Molto spesso stai solo", { b: "partendo troppo forte" }] },
  { at: 13, pos: "alto", rows: ["Prova: se non riesci", "a dire una frase intera,", { b: "rallenta" }] },
  { at: 16, pos: "alto", rows: ["Anche fino a camminare.", { b: "Vale lo stesso" }] },
];

export const S_REELS: SReel[] = [
  {
    id: "S2-cammino", comp: "frasi", fps: 25, frames: 450, tipo: "Testo a schermo", giorno: "Mer Problem/Solution", fonte: "testi di Ross", cta: "DOLORE",
    props: frasi(2, F2), fogli: mid(F2, 25, 18),
    cover: { frame: 262, shiftY: -0.1, kicker: "Dolore quando corri", lines: ["Cammino senza problemi.", "Correndo fa male"] },
    tema: "Il problema: «cammino senza problemi, mi fa male solo quando corro». La risposta: camminando c'è sempre almeno un piede a terra, correndo a ogni passo si atterra su una gamba sola, migliaia di volte in una sola uscita; quello che camminando non si sente, correndo si fa sentire. Chiusura: «Non te lo stai inventando», e nella didascalia la prova del video di lato per vedere dove tocca terra il piede.",
    didascalia: `«Ma se cammini bene, cosa vuoi che sia?»

Quante volte te lo sei sentito dire? E un po’ hai iniziato a crederci anche tu.

Invece ha senso. Camminare e correre sono due gesti diversi: quando corri il corpo assorbe un carico più alto, e lo fa a ogni passo.

Una cosa che puoi fare subito: fatti riprendere di lato per 20 secondi, al tuo ritmo normale. Ferma il video quando il piede tocca terra. È sotto il bacino o molto più avanti?

Non serve correggere tutto oggi. Serve iniziare a guardare.

Scrivici DOLORE e dicci dove ti fa male quando corri.

Se il dolore è forte o dura da settimane, senti prima un medico.

#correrenaturale #tecnicadicorsa #corsa #running #doloreginocchio`,
  },
  {
    id: "S5-scale", comp: "frasi", fps: 25, frames: 425, tipo: "Testo a schermo", giorno: "Ven Conversione", fonte: "testi di Ross", cta: "DOLORE",
    props: frasi(5, F5), fogli: mid(F5, 25, 17),
    cover: { frame: 360, kicker: "Dolore quando corri", lines: ["Hai detto «sto bene»", "Poi hai fatto le scale"] },
    tema: "Il problema: dire «sto bene» a casa, al gruppo e a se stessi per non sentirsi dire di smettere, e poi scendere le scale di lato. La risposta: finché si dice «sto bene» nessuno può aiutare; qui non si risponde «smetti e basta», si chiede da quanto va avanti, quando arriva e cosa si è già provato. Chiusura: «Qui puoi dire la verità. Scrivici DOLORE».",
    didascalia: `Scendi di lato, un gradino alla volta. Se qualcuno ti guarda, fai finta di niente.

Non lo nascondi perché sei testardo. Lo nascondi perché sai già cosa ti diranno: «smetti di correre». E tu non vuoi smettere.

Il punto è che, finché dici «sto bene», nessuno può aiutarti.

Scrivici DOLORE. Non ti diremo «smetti e basta». Ti chiederemo da quanto va avanti, quando arriva e cosa hai già provato.

Se fai fatica anche a camminare o il ginocchio è gonfio, il primo passo è il medico.

#correrenaturale #corsa #running #doloreginocchio #runneritalia`,
  },
  {
    id: "S8-famiglia", comp: "frasi", fps: 25, frames: 560, tipo: "Testo a schermo", giorno: "Mer Problem/Solution", fonte: "testi di Ross", cta: "DOLORE",
    props: { ...frasi(8, F8), push: 0.07 }, fogli: mid(F8, 25, 22.4),
    cover: { frame: 470, shiftY: -0.1, kicker: "A tavola, in famiglia", lines: ["«Te l'avevo detto", "che correre fa male»"] },
    tema: "Il problema: i commenti classici di familiari e conoscenti, uno dopo l'altro («Alla tua età, poi…», «Ma chi te lo fa fare?», «Con quel ginocchio, meglio evitare», «Non hai più vent'anni!», «E se ti fai male?», «Non sarebbe meglio fare una passeggiata?», «Ma sei sicuro che faccia per te?»), finché a forza di sentirlo dire inizi a dubitare anche tu. La risposta: non devi dimostrare niente a nessuno. Chiusura: «Correre si può imparare», con il giusto metodo, rispettando i tuoi tempi e il tuo corpo.",
    didascalia: `Con le feste in arrivo, questa frase la sentirai almeno una volta.

La dicono per affetto. E fa male lo stesso, perché arriva proprio quando non hai argomenti per rispondere.

Eccone uno. Per nuotare hai preso lezioni. Per sciare anche. Per correre ti hanno dato un paio di scarpe e ti hanno detto «vai».

Forse il problema non è che corri. È che nessuno ti ha mai insegnato a farlo.

Chi te lo dice sempre? Raccontacelo nei commenti.

E se vuoi capire da dove iniziare, scrivici DOLORE.

#correrenaturale #corsa #running #correrefabene #tecnicadicorsa`,
  },
  {
    id: "S10-fiatone", comp: "frasi", fps: 25, frames: 475, tipo: "Testo a schermo", giorno: "Gio Pratico", fonte: "testi di Ross", cta: "CORRO",
    props: frasi(10, F10), fogli: mid(F10, 25, 19),
    cover: { frame: 40, kicker: "Iniziare a correre", lines: ["Fiatone dopo 5 minuti?", "Non è il talento"] },
    tema: "Il problema: dopo 5 minuti il fiatone e il pensiero «non fa per me», mentre intorno sembrano tutti a loro agio. La risposta: non manca il talento, molto spesso si parte troppo forte; la prova è riuscire a dire una frase intera, altrimenti si rallenta, anche fino a camminare. Nella didascalia lo schema cammino e corsa (5 minuti di cammino, poi 1 minuto di corsa e 2 di cammino per 6 volte).",
    didascalia: `«Io non sono fatto per correre.»

Quasi sempre chi lo dice ha provato così: scarpe ai piedi, via, a tutta. Dopo cinque minuti cuore in gola, e la conferma di quello che già temeva.

Ma quella non era una prova di quanto sei portato. Era una partenza troppo veloce.

La prossima volta fai così:

- cammina 5 minuti
- corri 1 minuto, a un ritmo che ti sembra quasi troppo lento
- cammina 2 minuti
- ripeti per 6 volte

Se riesci a parlare mentre corri, il ritmo è quello giusto.

Scrivici CORRO e ti diciamo come andare avanti da qui.

Se il fiato corto arriva anche a riposo, o insieme a dolore al petto, fermati e senti subito un medico.

#correrenaturale #iniziareacorrere #fiatone #corsa #running`,
  },
  {
    id: "S3-chilometro", comp: "cap", fps: 30, frames: 210, tipo: "Leggi la caption", giorno: "Gio Pratico", fonte: "testi di Ross", cta: "DOLORE",
    props: { bg: bg(3), lines: ["Sai già", "a che chilometro"], box: "inizierà a farti male", sub: "", pos: "alto", tagY: "sotto", tagX: 540 },
    cover: { frame: 60, shiftY: -0.2, kicker: "Dolore quando corri", lines: ["Sai già a che chilometro", "inizierà a farti male"] },
    tema: "Il problema: sapere già a che chilometro arriverà il dolore, correre aspettandolo e organizzarsi attorno (giri vicino a casa, percorsi corti, niente uscite in compagnia). La risposta: quel chilometro è un'informazione; guardare cosa cambia lì (stanchezza, passo che si allunga, ritmo che sale), fermarsi un po' prima, camminare due minuti, ripartire piano e segnarsi com'è andata. Chiusura: «A che chilometro arriva il tuo? Scrivici DOLORE e il numero».",
    didascalia: `Il primo chilometro lo corri bene. Al secondo inizi ad ascoltarti. Al terzo non stai più correndo: stai aspettando.

E quando arriva, quasi ti dici «ecco, lo sapevo».

Intanto hai imparato a organizzarti. Giri vicino a casa, così se serve torni a piedi. Percorsi corti. Niente uscite in compagnia, per non dover spiegare perché ti fermi.

Non è la corsa che volevi.

Però quel chilometro è anche un’informazione. Se il fastidio arriva sempre nello stesso punto, vale la pena guardare cosa cambia lì: sei più stanco? Il passo si allunga? Il ritmo è salito senza che te ne accorgessi?

Alla prossima uscita fermati un po’ prima di quel punto, cammina due minuti e riparti piano. Poi segnati com’è andata.

A che chilometro arriva il tuo? Scrivici DOLORE e il numero.

Se il dolore è forte o resta anche a riposo, fatti vedere da un medico.

#correrenaturale #corsa #running #infortunicorsa #runneritalia`,
  },
  {
    id: "S6-smettere", comp: "cap", fps: 30, frames: 204, tipo: "Leggi la caption", giorno: "Ven Conversione", fonte: "testi di Ross", cta: "DOLORE",
    props: { bg: bg(6), lines: ["Non hai paura", "del dolore.", "Hai paura di"], box: "dover smettere", sub: "", pos: "alto", tagY: 1500, tagX: 540 },
    cover: { frame: 100, shiftY: -0.24, kicker: "Dolore quando corri", lines: ["Non hai paura del dolore.", "Hai paura di smettere"] },
    tema: "Il problema: non è il dolore a fare paura, è l'idea che qualcuno dica «basta così», perché quell'ora di corsa è l'unico momento della giornata in cui nessuno chiede niente; così si rimanda la visita. La risposta: un dolore che torna merita di essere capito, non temuto, e capirlo presto lascia più possibilità. Chiusura: «Cosa ti mancherebbe di più, se dovessi smettere?» e DOLORE per parlarne.",
    didascalia: `Il dolore lo sai gestire. Hai corso con il freddo, con il sonno, con le gambe a pezzi.

Quello che non sai gestire è l’idea che un giorno qualcuno ti dica: «Basta così».

Perché quell’ora non è solo sport. È l’unico momento della giornata in cui nessuno ti chiede niente. È dove metti in ordine i pensieri. È la parte di te che ti piace di più.

Così rimandi la visita. Non cerchi risposte, perché hai paura di quella sbagliata.

Ti diciamo una cosa semplice: un dolore che torna merita di essere capito, non temuto. E capirlo presto ti lascia più possibilità.

Cosa ti mancherebbe di più, se dovessi smettere? Scrivilo nei commenti.

Se invece ci stai già pensando, scrivici DOLORE. Ne parliamo.

#correrenaturale #corsa #running #passionecorsa #runneritalia`,
  },
  {
    id: "S13-cinquanta", comp: "cap", fps: 30, frames: 210, tipo: "Leggi la caption", giorno: "Mar Educativo", fonte: "testi di Ross", cta: "CORRO",
    props: { bg: bg(13), lines: ["A 50 anni", "ti vergogni"], box: "a farti vedere correre", sub: "", pos: "basso", tagX: 540 },
    cover: { frame: 30, kicker: "Iniziare a correre", lines: ["A 50 anni ti vergogni", "a farti vedere correre?"] },
    tema: "Il problema: a 50 anni la vergogna di farsi vedere correre (uscire presto, la strada dietro casa, fingere di camminare se passa qualcuno). La risposta: quasi nessuno guarda, e chi corre si ricorda della sua prima volta; a 50 anni non si è in ritardo, si parte dal proprio punto: due uscite a settimana, cammino e corsa alternati, un giorno di riposo tra un'uscita e l'altra. Chiusura: «A che età hai iniziato, o vorresti iniziare?» e CORRO per una mano a partire.",
    didascalia: `Esci presto, così non c’è nessuno. Scegli la strada dietro casa, quella senza vicini. Se passa qualcuno, smetti di correre e fai finta di camminare.

Hai paura che pensino: «Ma dove va, questo?»

Ti diciamo cosa succede davvero: quasi nessuno ti guarda. E chi corre, quando ti vede, si ricorda della sua prima volta.

A 50 anni non sei in ritardo. Devi solo partire dal tuo punto, e non da quello di chi corre da vent’anni:

- due uscite a settimana, non cinque
- cammino e corsa alternati
- un giorno di riposo tra un’uscita e l’altra

Se sei fermo da tanto o hai qualche problema di salute, fai prima un controllo dal medico.

A che età hai iniziato, o vorresti iniziare? Scrivilo nei commenti: qualcuno ha bisogno di leggerlo.

E se vuoi una mano per partire, scrivici CORRO.

#correrenaturale #correrea50anni #iniziareacorrere #corsa #running`,
  },
];
