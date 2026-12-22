import type { CapProps } from "./Cap";

/* Serie LC · reel «Leggi la caption» (Ross 21/12): video muto di circa 7 secondi + titolo a schermo; il contenuto sta nella didascalia.
   I contenuti vengono SOLO da quello che Daniele dice nei suoi video (trascrizioni in video-editing/consegne/trascrizioni/): nessun
   numero, studio o consiglio che non sia suo. `fonte` dice da quale video. Parola da commentare unica per la serie: PERCORSO
   (FREDDO solo per il riscaldamento, che ha la guida). I file di consegna li scrive scripts/cap_out.ts. */
const CTA = "Commenta PERCORSO e ti mando tutte le info sui percorsi di coaching personalizzato di Correre Naturale®.";

export type CapReel = {
  id: string; fps: number; frames: number; props: CapProps;
  cover: { frame: number; kicker: string; lines: string[]; shiftY?: number };   // lines: riga bianca + riga nel riquadro
  tipo: string; giorno: string; fonte: string; cta: string; tema: string; didascalia: string;
};

const bg = (n: number) => `caption/bg/LC${n}.mp4`;

export const CAP_REELS: CapReel[] = [
  {
    id: "LC1-lento", fps: 30, frames: 210, tipo: "Guida passo passo", giorno: "Gio Pratico", fonte: "YTCN 38", cta: "PERCORSO",
    props: { bg: bg(1), lines: ["Corri troppo forte?"], box: "Come te ne accorgi", sub: "Un test semplice, senza orologio", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.22, frame: 20, kicker: "Guida passo passo", lines: ["Corri troppo forte?", "Scoprilo così"] },
    tema: "Come capire, solo con il naso e le sensazioni, se si sta correndo all'intensità giusta: bocca chiusa, il segnale di quando si esagera, lo sforzo tra 3 e 4 su 10 e la sensazione di poter correre «praticamente all'infinito».",
    didascalia: `Corri troppo forte? Ecco come te ne accorgi: un test semplice, senza orologio.

Per correre meglio, più a lungo e più forte, devi prima imparare a correre più lentamente. Non un lento qualsiasi: una bassa intensità attiva, consapevole e di qualità. La maggior parte delle persone invece corre sempre troppo forte, anche quando dovrebbe rigenerarsi.

Come trovare il tuo ritmo giusto, senza guardare l'orologio:

1. Chiudi la bocca. Se riesci a respirare solo dal naso, in modo fluido e senza sforzo, sei nel range aerobico giusto.
2. Ascolta il segnale. Appena senti il bisogno di aprire la bocca stai chiedendo troppo al tuo corpo: l'intensità si sta alzando.
3. Dai un voto allo sforzo. Su una scala da 1 a 10, la corsa a bassa intensità sta tra 3 e 4.
4. Cerca questa sensazione: poter correre così praticamente all'infinito.

Un cardiofrequenzimetro può aiutarti, ma all'inizio la cosa più importante è l'ascolto del tuo corpo.

Salva il reel e provalo alla prossima uscita. Vuoi un percorso costruito su di te? ${CTA}

#correrenaturale #corsa #running #corsalenta #respirazione`,
  },
  {
    id: "LC2-cervello", fps: 30, frames: 210, tipo: "Lista pratica", giorno: "Lun Scientifico", fonte: "YTCN 33", cta: "PERCORSO",
    props: { bg: bg(2), lines: ["Cosa succede", "al tuo cervello"], box: "quando corri", sub: "6 effetti, nel breve|e nel lungo periodo", pos: "alto", top: 226 },
    cover: { shiftY: -0.22, frame: 200, kicker: "Lista pratica", lines: ["Il cervello", "quando corri"] },
    tema: "Sei effetti della corsa sul cervello, da quelli che si sentono subito a quelli che arrivano negli anni: benessere dopo la corsa, BDNF, lucidità, la corsa prima del lavoro, umore, nuove cellule anche in età avanzata.",
    didascalia: `Cosa succede al tuo cervello quando corri? 6 effetti, nel breve e nel lungo periodo.

1. Il benessere dopo la corsa. Quella sensazione di euforia, di relax e di benessere è il risultato di un potente meccanismo naturale del tuo corpo.
2. Il «fertilizzante» del cervello. La corsa stimola la produzione di BDNF, un fattore che favorisce la crescita di nuovi neuroni nell'ippocampo, la zona che regola memoria e apprendimento.
3. Più lucidità. Uno studio pubblicato sul Journal of Physiology ha mostrato che dopo 20 minuti di corsa la capacità di risolvere problemi e ricordare dettagli migliora sensibilmente.
4. Un boost prima del lavoro. Prova a fare una corsa prima di metterti al lavoro: è come dare una spinta al tuo cervello.
5. L'umore. La corsa è uno strumento potente per l'umore e contro l'ansia.
6. Gli anni. Il cervello può continuare a produrre nuove cellule anche in età avanzata, e la corsa gioca un ruolo cruciale.

Quanto serve? Anche solo 10 minuti possono avere effetti positivi. Se puoi, prova a raggiungere almeno 30 minuti, a un'intensità comoda, in cui riesci a respirare con il naso.

Salva il reel per quando ti manca la voglia di uscire. ${CTA}

#correrenaturale #corsa #running #cervello #benessere`,
  },
  {
    id: "LC3-orario", fps: 30, frames: 210, tipo: "Mito da sfatare", giorno: "Mar Educativo", fonte: "YTCN 30", cta: "PERCORSO",
    props: { bg: bg(3), lines: ["Mattina o sera?"], box: "Non esiste l'ora perfetta", sub: "Come scegliere il momento|più adatto a te", pos: "alto" },
    cover: { shiftY: -0.22, frame: 100, kicker: "Mito da sfatare", lines: ["Mattina o sera?", "L'ora perfetta non esiste"] },
    tema: "Il mito dell'orario perfetto: il momento migliore per correre è quello in cui si può correre. Contano la costanza, un orario proprio, la libertà di cambiarlo e l'ascolto del corpo.",
    didascalia: `Mattina o sera? Non esiste l'ora perfetta per correre. Ecco come scegliere il momento più adatto a te.

Il momento migliore per correre è quello in cui puoi correre. Non c'è una regola universale, perché ciò che conta davvero è far conciliare la corsa con la tua vita personale e professionale.

Come sceglierlo, punto per punto:

1. La costanza. La chiave per migliorare come runner non è l'orario in cui corri, ma la costanza con cui lo fai.
2. Un orario tuo. Se ne hai la possibilità, scegline uno e cerca di rispettarlo: allenarsi sempre alla stessa ora può sincronizzare l'orologio biologico.
3. La libertà di cambiare. Il tuo momento può cambiare da stagione a stagione, o da periodo a periodo della tua vita.
4. L'ascolto. Ascolta il tuo corpo: la corsa non deve essere una forzatura.

Il momento della giornata in cui corri conta meno di quanto pensi. Quello che conta davvero è saper correre bene, prendersi cura del proprio corpo e sapersi allenare correttamente.

E tu quando corri? Scrivilo nei commenti. ${CTA}

#correrenaturale #corsa #running #allenamento #costanza`,
  },
  {
    id: "LC4-feste", fps: 30, frames: 210, tipo: "Check-list", giorno: "Gio Pratico", fonte: "YTCN 28", cta: "PERCORSO",
    props: { bg: bg(4), lines: ["Feste in arrivo?"], box: "Mantieni il tuo ritmo", sub: "Una check-list per restare attivo|anche a Natale", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.22, frame: 30, kicker: "Check-list", lines: ["Feste in arrivo?", "Mantieni il ritmo"] },
    tema: "La check-list per continuare a muoversi durante le feste: un minimo di 2-3 uscite, allenamenti spezzati, la sveglia presto, la corsa come momento di festa.",
    didascalia: `Feste in arrivo? Mantieni il tuo ritmo: una check-list per restare attivo anche a Natale.

Tra pranzi, viaggi e parenti la routine salta. Ma anche se non riesci a mantenere il tuo programma abituale, non devi far saltare tutto. La check-list:

- Tieni un minimo: almeno 2-3 uscite a settimana di corsa, di camminata o di corsa-camminata, per rimanere attivo.
- Spezza l'allenamento: due sessioni da 30 minuti, o tre da 20, vanno benissimo.
- Metti la sveglia presto e sfrutta le prime ore del giorno.
- Rendilo un momento di festa: esplora percorsi nuovi, corri in mezzo alle luci natalizie, esci con amici o familiari.
- Ricorda: non è ciò che fai da Natale all'Epifania a fare la differenza, ma ciò che fai dall'Epifania a Natale.

Il tempo ce l'hai eccome. Buone feste e buone corse!

Salva il reel e tienilo a portata di mano per le prossime settimane. ${CTA}

#correrenaturale #corsa #running #natale #feste`,
  },
  {
    id: "LC5-mani", fps: 30, frames: 210, tipo: "Errori da evitare", giorno: "Mer Problem/Solution", fonte: "YTCN 36", cta: "PERCORSO",
    props: { bg: bg(5), lines: ["2 errori con le mani"], box: "che ti fanno correre contratto", sub: "Come tenerle rilassate|mentre corri", pos: "alto" },
    cover: { frame: 100, kicker: "Errori da evitare", lines: ["2 errori", "con le mani"] },
    tema: "Il problema: mani troppo rigide (tensione, spalle alte, energia sprecata) o troppo molli (busto destabilizzato). La risposta: mani rilassate ma attive, come se sostenessero qualcosa di delicato. Chiusura: osservarsi alla prossima uscita.",
    didascalia: `2 errori con le mani che ti fanno correre contratto, o scomposto. E come tenerle rilassate mentre corri.

1. Mani troppo rigide. Una mano rigida crea tensione in tutto il corpo: spalle alte, braccia bloccate ed energia sprecata. Molti runner pensano che per correre forte si debba essere più contratti e potenti. In realtà più ti contrai, più consumi energia inutilmente.

2. Mani troppo molli. Mani troppo rilassate, che oscillano senza controllo, rompono l'equilibrio del corpo e destabilizzano il busto.

Come tenerle, allora? Rilassate ma attive, come se sostenessero qualcosa di delicato: senza stringere troppo, ma anche senza rischiare di lasciarlo cadere.

Alla prossima uscita osservati: se le tue mani sono rigide, stai sprecando energia.

Salva il reel e riguardalo prima di uscire. ${CTA}

#correrenaturale #corsa #running #tecnicadicorsa #mani`,
  },
  {
    id: "LC6-trenta", fps: 30, frames: 201, tipo: "Lista pratica", giorno: "Lun Scientifico", fonte: "YTCN 31", cta: "PERCORSO",
    props: { bg: bg(6), lines: ["30 minuti di corsa", "al giorno"], box: "Cosa cambia davvero?", sub: "7 effetti sul corpo da conoscere", pos: "basso" },
    cover: { frame: 60, kicker: "Lista pratica", lines: ["30 minuti di corsa", "Cosa cambia?"] },
    tema: "Sette cose che cambiano correndo con regolarità: umore, calorie, ginocchia, cuore, cervello, sonno, forma fisica. Con la condizione che mette Daniele: allenarsi nel modo corretto.",
    didascalia: `30 minuti di corsa al giorno: cosa cambia davvero? 7 effetti sul corpo da conoscere.

1. L'umore. Sarai più felice. E non serve correre veloce: anche chi corre a una velocità simile a una camminata può percepire un gran miglioramento.
2. Le calorie. A parità di tempo la corsa è l'attività che ne fa bruciare di più, seconda solo allo sci di fondo.
3. Le ginocchia. Contrariamente a quanto si pensa, correre fa bene alle ginocchia, soprattutto se corri bene.
4. Il cuore. Rafforza il muscolo cardiaco e lo rende più capace di pompare sangue con meno sforzo.
5. Il cervello. Correre stimola la neuroplasticità.
6. Il sonno. La corsa può migliorarne significativamente la qualità.
7. La forma fisica. Correre allena i muscoli più grandi del corpo: fianchi, polpacci, glutei, gambe.

Ma attenzione: tutto questo vale se ci si allena nel modo corretto. Correre male e allenarsi male ha l'effetto opposto.

Salva il reel per i giorni in cui cerchi una scusa. Vuoi iniziare nel modo giusto? ${CTA}

#correrenaturale #corsa #running #benessere #salute`,
  },
  {
    id: "LC7-fiatone", fps: 30, frames: 229, tipo: "Errori da evitare", giorno: "Mer Problem/Solution", fonte: "YTCN 51", cta: "PERCORSO",
    props: { bg: bg(7), lines: ["Hai il fiatone", "dopo pochi minuti?"], box: "Evita questi 2 errori", sub: "Due errori comuni da riconoscere|prima di mollare", pos: "basso" },
    cover: { frame: 130, kicker: "Errori da evitare", lines: ["Fiatone dopo", "pochi minuti?"] },
    tema: "Il problema: il fiatone dopo pochi minuti, che spesso è il segno di una corsa fuori controllo. La risposta: non partire troppo veloce e imparare a correre più piano, a bocca chiusa. Chiusura: «Non serve spingere di più, serve respirare meglio».",
    didascalia: `Hai il fiatone dopo pochi minuti? Prima di mollare, evita questi 2 errori.

Non è il tuo corpo che non è adatto: è solo che nessuno ti ha mai insegnato a respirare nel modo giusto.

Il fiatone non è solo un segno che non sei ben allenato. Molto spesso è un segno che stai correndo fuori controllo. I due errori comuni da riconoscere:

1. Partire troppo veloce. Il respiro si scompone, il cervello va in allarme e ti ferma. È come voler far girare un motore in quinta appena lo accendi: non regge. Ti serve imparare a usare le marce giuste.

2. Pensare che per migliorare bisogna spingere di più. In realtà bisogna imparare a correre più piano.

Cosa fare alla prossima uscita: chiudi la bocca. Se ti viene voglia di aprirla, rallenta o cammina. Il corpo si allena per gradi, non per forza di volontà.

Non serve spingere di più, serve respirare meglio.

Salva il reel e provaci alla prossima corsa. ${CTA}

#correrenaturale #corsa #running #respirazione #fiatone`,
  },
  {
    id: "LC8-normale", fps: 30, frames: 169, tipo: "Mito da sfatare", giorno: "Mar Educativo", fonte: "YTCN 22", cta: "PERCORSO",
    props: { bg: bg(8), lines: ["Chi corre si fa male?"], box: "Non è inevitabile", sub: "Gli infortuni non sono|una tappa obbligata", pos: "basso" },
    cover: { frame: 40, kicker: "Mito da sfatare", lines: ["Chi corre", "si fa male?"] },
    tema: "Farsi male correndo non è inevitabile: accettare il «prima o poi succede» abbassa gli standard, l'esempio del ciclista che cade a ogni uscita, la corsa che deve migliorare la vita, la prevenzione come investimento.",
    didascalia: `Chi corre si fa male? Non è inevitabile: gli infortuni non sono una tappa obbligata.

«Chi corre prima o poi si fa male», «fa parte del gioco»: lo senti dire ovunque. Ma non è normale farsi male, e non dovrebbe essere accettabile per nessuno. Ecco perché:

1. Accettare fastidi, dolori e infortuni come inevitabili abbassa gli standard: smetti di cercare soluzioni preventive.
2. Se un ciclista cadesse a ogni uscita non diremmo che è normale: diremmo che c'è qualcosa di sbagliato nel modo in cui va in bicicletta. Per la corsa vale lo stesso.
3. La corsa dovrebbe migliorare la tua vita, non danneggiarla.
4. La prevenzione è un investimento: sul tuo benessere e sulla tua longevità come corridore.

Prendiamoci la responsabilità di correre meglio, e di fare della corsa un alleato per la nostra salute e non un nemico.

Mandalo a chi ti dice che «tanto prima o poi succede». ${CTA}

#correrenaturale #corsa #running #infortuni #prevenzione`,
  },
  {
    id: "LC9-veloce", fps: 25, frames: 175, tipo: "Lista pratica", giorno: "Mar Educativo", fonte: "YTCN 32", cta: "PERCORSO",
    props: { bg: bg(9), lines: ["Vuoi correre", "più veloce?"], box: "Lavora su 3 aspetti", sub: "Senza trasformare ogni uscita|in una gara", pos: "alto", top: 226, bgY: 70 },
    cover: { frame: 100, kicker: "Lista pratica", lines: ["3 leve per", "correre più veloce"] },
    tema: "I tre pilastri della velocità secondo il metodo: la tecnica («software»), il corpo («hardware») e il sistema energetico. Niente allenamenti distruttivi: pazienza e metodo.",
    didascalia: `Vuoi correre più veloce? Lavora su 3 aspetti, senza trasformare ogni uscita in una gara.

Non serve spingere al massimo né fare ripetute o allenamenti distruttivi. E non esiste un allenamento magico che ti renda veloce da un giorno all'altro. La velocità si costruisce su tre pilastri:

1. La tecnica di corsa, quello che in Correre Naturale® chiamiamo software. Si basa su 7 fondamenta, e per la velocità ce n'è una essenziale: la cadenza.
2. Il corpo, il tuo hardware: quanto le tue strutture fisiche sono pronte a sostenere la corsa. Significa lavorare su forza, elasticità e resilienza fisica.
3. Il sistema energetico: come il tuo corpo produce e gestisce l'energia per correre. La base è un motore aerobico potente.

Non si tratta di lavorare solo sulla velocità o sulla forza, ma di costruire una sinergia tra i tre. Servono pazienza e metodo.

Correre velocemente non significa solo essere più veloci, ma anche saper correre meglio.

Salva il reel. Vuoi lavorarci con un percorso su misura? ${CTA}

#correrenaturale #corsa #running #correrepiuveloce #tecnicadicorsa`,
  },
  {
    id: "LC10-domande", fps: 25, frames: 175, tipo: "Domande e risposte", giorno: "Mar Educativo", fonte: "YTCN 33", cta: "PERCORSO",
    props: { bg: bg(10), lines: ["Quando, quanto", "e come correre"], box: "per stare bene?", sub: "4 domande, 4 risposte pratiche", pos: "basso" },
    cover: { frame: 60, kicker: "Domande e risposte", lines: ["Quando, quanto", "e come correre"] },
    tema: "Le quattro risposte di Daniele a chi corre per stare bene: quando (il momento che funziona per te), quante volte (2-3, poi 4-5 senza stress), per quanto (da 10 minuti, meglio 30), a che intensità (bassa, respirando con il naso).",
    didascalia: `Quando, quanto e come correre per stare bene? 4 domande, 4 risposte pratiche.

Quando? Non c'è un momento giusto per tutti: l'importante è trovare quello che funziona meglio per te e renderlo parte della tua routine.

Quante volte? Anche due o tre volte a settimana possono fare una grande differenza. Poi, se riesci, punta a 4-5 sessioni, ma senza stressarti: l'obiettivo è creare un'abitudine sostenibile.

Per quanto tempo? Anche solo 10 minuti di corsa possono avere effetti positivi sul tuo cervello. Se puoi, prova a raggiungere almeno 30 minuti.

A che intensità? Bassa o moderata: quella in cui riesci a respirare con il naso senza andare in affanno, restando dentro sensazioni comode.

Hai un'altra domanda? Scrivila nei commenti. ${CTA}

#correrenaturale #corsa #running #benessere #allenamento`,
  },
  {
    id: "LC11-prezzi", fps: 25, frames: 175, tipo: "Lista pratica", giorno: "Mer Problem/Solution", fonte: "YTCN 22", cta: "PERCORSO",
    props: { bg: bg(11), lines: ["Un infortunio", "non costa solo tempo"], box: "5 costi nascosti", sub: "Le conseguenze che spesso|non consideri", pos: "alto", top: 226, tagX: 600, bgY: 50 },
    cover: { frame: 60, kicker: "Lista pratica", lines: ["5 costi nascosti", "di un infortunio"] },
    tema: "Il problema: un infortunio non costa solo tempo, ha cinque costi nascosti (vita quotidiana, testa, forma, progressi, ricadute). La risposta: la prevenzione come investimento. Chiusura: vale anche per i fastidi che ci si porta dietro.",
    didascalia: `Un infortunio non costa solo tempo. I 5 costi nascosti, cioè le conseguenze che spesso non consideri:

1. La vita di tutti i giorni. Può rendere difficili azioni come salire le scale, guidare o anche solo portare a spasso il cane.
2. La testa. Non poter correre per settimane o mesi porta frustrazione, senso di colpa e perdita di motivazione.
3. La forma. Quando ci fermiamo, il benessere che la corsa ci dà viene meno e il corpo inizia a risentirne, perdendo tonicità.
4. I progressi. Fermarsi significa spesso perdere quelli guadagnati con mesi e mesi di allenamento.
5. Il ciclo. Se non viene trattato correttamente, l'infortunio iniziale può diventare una debolezza permanente, e tornare.

E vale anche per quei dolori e quei fastidi che ti porti dietro nella corsa e nella quotidianità.

La via d'uscita è la prevenzione: un investimento sul tuo benessere e sulla tua longevità come corridore.

Salva il reel. Vuoi smettere di rincorrere gli infortuni? ${CTA}

#correrenaturale #corsa #running #infortuni #prevenzione`,
  },
  {
    id: "LC12-regola", fps: 25, frames: 175, tipo: "Consigli strategici", giorno: "Gio Pratico", fonte: "YTCN 32", cta: "PERCORSO",
    props: { bg: bg(12), lines: ["La regola del 70–80%"], box: "per correre più forte", sub: "Perché la corsa facile conta|più di quanto pensi", pos: "alto" },
    cover: { shiftY: -0.1, frame: 60, kicker: "Consigli strategici", lines: ["La regola", "del 70–80%"] },
    tema: "Perché per andare più veloce bisogna passare la maggior parte del tempo a correre piano: le tre marce aerobiche, i tre perché, e come applicare la regola del 70-80 %.",
    didascalia: `La regola del 70–80% per correre più forte: perché la corsa facile conta più di quanto pensi.

La base per sostenere la velocità è un motore aerobico potente. E il motore aerobico si costruisce con le marce basse: la corsa rigenerante, la corsa aerobica in zona 2 e la corsa aerobica intensiva.

Perché funziona:
1. Aumenta la capacità del corpo di usare i grassi come fonte di energia primaria.
2. Migliora l'efficienza cardiovascolare e la resilienza muscolare.
3. Riduce il rischio di infortuni, grazie a un carico di allenamento graduale.

Come applicarla:
- Dedica almeno il 70–80% del tuo allenamento alle marce aerobiche.
- Aumenta progressivamente il volume delle tue uscite, ascoltando il tuo corpo.
- Le sessioni più intense vengono dopo, e solo se il tuo corpo è pronto a sostenerle.

Salva il reel e controlla la tua settimana: quanto del tuo allenamento è davvero lento? ${CTA}

#correrenaturale #corsa #running #corsalenta #allenamento`,
  },
  {
    id: "LC13-cadenza", fps: 25, frames: 180, tipo: "Guida passo passo", giorno: "Gio Pratico", fonte: "YTCN 32", cta: "PERCORSO",
    props: { bg: bg(13), lines: ["Quanti passi fai", "in un minuto?"], box: "Scopri la tua cadenza", sub: "Come misurarla e allenarla|con il metronomo", pos: "alto" },
    cover: { frame: 90, kicker: "Guida passo passo", lines: ["Misura", "la tua cadenza"] },
    tema: "Come misurare la cadenza (i passi in un minuto) e allenarla con un'app metronomo: 170-180 bpm, da uno a tre minuti per sessione, ascolto del ritmo e leggerezza del passo; il metronomo è uno strumento educativo, non va tenuto sempre acceso.",
    didascalia: `Quanti passi fai in un minuto? Scopri la tua cadenza: come misurarla e allenarla con il metronomo.

La velocità dipende da due fattori: la lunghezza del passo e la cadenza, cioè il numero di passi al minuto. Ecco come lavorarci, passo passo:

1. Misurala: conta i passi che fai in un minuto di corsa. Quel numero è la tua cadenza.
2. Scarica un'app metronomo sul telefono.
3. Imposta un ritmo tra 170 e 180 bpm.
4. Usalo per brevi intervalli durante l'allenamento: uno, massimo tre minuti per sessione.
5. Concentrati sull'ascolto del ritmo e sulla leggerezza del passo.
6. Poi spegnilo. Non devi correre sempre con il metronomo acceso: è uno strumento educativo, serve ad allenare la tua percezione del ritmo.

L'obiettivo è trovare un equilibrio che ti permetta di migliorare senza stressare inutilmente il corpo.

Salva il reel e provalo alla prossima uscita. ${CTA}

#correrenaturale #corsa #running #cadenza #tecnicadicorsa`,
  },
  {
    id: "LC14-ginocchia", fps: 25, frames: 150, tipo: "Miti da sfatare", giorno: "Lun Scientifico", fonte: "YTCN 31", cta: "PERCORSO",
    props: { bg: bg(14), lines: ["Correre rovina", "le ginocchia?"], box: "e altri 4 miti", sub: "Cinque convinzioni sulla corsa|da rivedere", pos: "basso" },
    cover: { frame: 60, kicker: "Miti da sfatare", lines: ["Correre rovina", "le ginocchia?"] },
    tema: "Cinque idee sbagliate sulla corsa ribaltate da Daniele: le ginocchia, l'impatto, l'andare forte, la corsa come semplice sport, il «basta uscire a correre».",
    didascalia: `Correre rovina le ginocchia? E altri 4 miti: cinque convinzioni sulla corsa da rivedere.

1. «Correre rovina le ginocchia.» Gli studi dicono il contrario: i runner, soprattutto se corrono bene, soffrono meno di dolori al ginocchio rispetto a chi non corre.
2. «L'impatto fa male.» È proprio nell'impatto con il terreno che il corpo avvia il processo di ricostruzione di massa ossea. A una condizione: quell'impatto bisogna saperlo sfruttare a proprio vantaggio, non subirlo.
3. «Per stare meglio bisogna andare forte.» Non devi correre veloce: anche chi corre a una velocità simile a una camminata può percepire un gran miglioramento dell'umore.
4. «La corsa è solo uno sport.» Prima di essere uno sport è una nostra forma di locomozione naturale.
5. «Basta uscire a correre.» La maggior parte di chi corre non sta godendo di tutti i benefici. A volte usa la corsa non come medicina, ma come veleno.

La differenza la fa come corri.

Mandalo a chi te lo ripete da anni. ${CTA}

#correrenaturale #corsa #running #ginocchia #tecnicadicorsa`,
  },
  {
    id: "LC15-eta", fps: 25, frames: 190, tipo: "Miti da sfatare", giorno: "Lun Scientifico", fonte: "Longevità", cta: "PERCORSO",
    props: { bg: bg(15), lines: ["Invecchiare significa", "smettere di correre?"], box: "5 miti da sfatare", sub: "Cosa cambia davvero nella corsa|con l'età", pos: "basso" },
    cover: { frame: 60, kicker: "Miti da sfatare", lines: ["Corsa ed età", "5 miti da sfatare"] },
    tema: "Cinque miti da sfatare su corsa ed età: la corsa non è uno strumento per bruciare calorie, invecchiare non è solo il tempo che passa, non basta uscire a correre, rallentare è intelligenza, non servono maratone.",
    didascalia: `Invecchiare significa smettere di correre? No. 5 miti da sfatare, per capire cosa cambia davvero nella corsa con l'età:

1. «La corsa serve a bruciare calorie.» Smetti di pensarla come uno strumento per bruciare calorie, o per fare il tempo sulla mezza maratona.
2. «Invecchiare è il tempo che passa.» Non è il tempo che passa: sono le centrali energetiche del corpo, i mitocondri, che smettono di fare il loro lavoro come dovrebbero.
3. «Basta uscire a correre.» Non basta: è la bugia più diffusa nel mondo del running. Conta come corri.
4. «Rallentare è da deboli.» Rallenta o cammina: non è debolezza, è intelligenza biologica.
5. «Servono le maratone.» Bastano 10 minuti al giorno, non una maratona.

Salva il reel e mandalo a chi pensa di essere «troppo vecchio per iniziare». ${CTA}

#correrenaturale #corsa #running #longevita #benessere`,
  },
  {
    id: "LC16-muro", fps: 30, frames: 159, tipo: "Guida passo passo", giorno: "Gio Pratico", fonte: "CCB", cta: "PERCORSO",
    props: { bg: bg(16), lines: ["Il test del muro"], box: "in 20 secondi", sub: "Un modo semplice per osservare|la tua postura", pos: "basso" },
    cover: { frame: 60, kicker: "Guida passo passo", lines: ["Il test", "del muro"] },
    tema: "Il test del muro in quattro passi (talloni al battiscopa, nuca al muro, un passo avanti, corsa sul posto per 20 secondi) per sentire quanto il corpo si è allontanato dalla postura naturale.",
    didascalia: `Il test del muro in 20 secondi: un modo semplice per osservare la tua postura.

Otto ore seduto alla scrivania, il telefono in mano con la testa piegata in avanti, scarpe che costringono i piedi: mano a mano i muscoli si indeboliscono, le articolazioni si irrigidiscono e i tendini perdono elasticità. E il corpo si abitua a una postura che non è la sua.

Il test, passo passo:

1. Mettiti con i talloni contro il battiscopa, la nuca appoggiata al muro, lo sguardo dritto all'orizzonte.
2. Immagina un filo che ti tira verso l'alto dal centro della testa, e rilassati.
3. Fai un passo in avanti senza cambiare niente.
4. Corri sul posto per 20 secondi.

Ti sembra una posizione strana? Ti sembra di stare sbilanciato all'indietro? Quella sensazione è la misura di quanto il tuo corpo si è abituato a qualcos'altro.

La buona notizia: si può tornare indietro.

Provalo e scrivi nei commenti com'è andata. ${CTA}

#correrenaturale #corsa #running #postura #tecnicadicorsa`,
  },
  {
    id: "LC17-riscaldamento", fps: 30, frames: 210, tipo: "Guida passo passo", giorno: "Gio Pratico", fonte: "YTCN 26", cta: "FREDDO (guida «Come scaldarsi quando fa freddo»)",
    props: { bg: bg(17), lines: ["Fuori fa freddo?"], box: "Preparati in casa", sub: "4 esercizi in 5 minuti,|prima di uscire", pos: "alto" },
    cover: { frame: 100, kicker: "Correre al freddo", lines: ["Scaldati in casa", "in 5 minuti"] },
    tema: "Il riscaldamento di cinque minuti da fare in casa prima di uscire al freddo: mountain climber, ponte per i glutei, affondi, jumping jack, poi i primi minuti fuori a intensità molto bassa.",
    didascalia: `Fuori fa freddo? Preparati in casa: 4 esercizi in 5 minuti, prima di uscire.

Fallo già vestito, in casa o in un'area riparata. Il circuito:

1. Mountain climber: 20 secondi, 30 secondi, un minuto. Alza subito il calore interno.
2. Ponte per i glutei: vai in estensione con le anche, e intanto recuperi.
3. Affondi: senza superare il minuto. Lo scopo non è affaticarsi, è solo scaldarsi.
4. Jumping jack: 30 secondi o un minuto, per scaldare anche i tendini.

Poi esci, e fai i primi minuti a un'intensità molto bassa, anche alla stessa velocità della camminata.

Tutto in maniera coordinata e gentile: non devi rischiare di farti male. Così entri nella parte più intensa dell'allenamento già attivo e pronto, senza sprecare energia per scaldarti nei primi chilometri.

Salva il reel per la prossima uscita al freddo. Vuoi la guida completa? Commenta FREDDO e ti mando gratis la guida «Come scaldarsi quando fa freddo».

#correrenaturale #correrealfreddo #corsa #running #riscaldamento`,
  },
  {
    id: "LC18-domani", fps: 30, frames: 210, tipo: "Guida passo passo", giorno: "Gio Pratico", fonte: "Longevità", cta: "PERCORSO",
    props: { bg: bg(18), lines: ["3 cose da fare da domani"], box: "anche se non corri", sub: "Per iniziare a migliorare il fiato,|un passo alla volta", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.2, frame: 30, kicker: "Guida passo passo", lines: ["3 cose da fare", "anche se non corri"] },
    tema: "Tre azioni semplici per cominciare, anche senza correre: dieci minuti di camminata respirando dal naso, qualche minuto di corsa facile, lo squat completo per 30 secondi.",
    didascalia: `3 cose da fare da domani, anche se non corri. Per iniziare a migliorare il fiato, un passo alla volta.

1. Cammina almeno 10 minuti respirando solo dal naso. Dopo pranzo è uno dei momenti migliori. Sembra poco, ma è un segnale potentissimo: stai accendendo il motore aerobico.

2. Aggiungi qualche minuto di corsa facile. Facile vuol dire che respirare dal naso basta. Se il naso non basta, torni a camminare. Senza fretta e senza ascoltare l'ego.

3. Prova uno squat completo: talloni a terra, e restaci per 30 secondi. Se non ci riesci senza dolore, hai appena trovato il tuo primo esercizio di manutenzione quotidiana.

Dieci minuti al giorno, non una maratona.

Salva il reel e comincia domani. ${CTA}

#correrenaturale #corsa #running #longevita #camminata`,
  },
  {
    id: "LC19-inizio", fps: 30, frames: 210, tipo: "Guida passo passo", giorno: "Mar Educativo", fonte: "YTCN 31", cta: "PERCORSO",
    props: { bg: bg(19), lines: ["Vuoi iniziare a correre?"], box: "Parti da questi 7 passi", sub: "Le basi per cominciare|con gradualità", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.22, frame: 60, kicker: "Guida passo passo", lines: ["Vuoi iniziare", "a correre?"] },
    tema: "I sette passi di Daniele per chi parte da zero: imparare a correre, carico graduale, corsa e camminata alternate, nessuna vergogna ad andare piano, cura del corpo partendo dai piedi, mai in affanno, farsi seguire.",
    didascalia: `Vuoi iniziare a correre? Parti da questi 7 passi: le basi per cominciare con gradualità.

1. Per prima cosa, impara a correre.
2. Aumenta il carico gradualmente: non strafare all'inizio. Datti tempo, sii paziente.
3. Alterna qualche minuto di corsa a qualche minuto di camminata, in base al tuo livello di partenza.
4. Non avere né paura né vergogna di andare piano e di migliorare al tuo ritmo.
5. Prenditi cura del corpo: parti dalla salute dei tuoi piedi, poi sali lungo tutto il corpo per recuperare forza, elasticità e mobilità.
6. Corri senza andare mai in affanno. Respira con il naso: se devi rallentare, fallo. Se devi camminare, fallo.
7. Affidati a degli esperti.

Mano a mano anche la tua velocità aumenterà, ma in modo sostenibile e sano. Anche tu sei nato per correre.

Salva il reel e mandalo a chi vuole cominciare. ${CTA}

#correrenaturale #corsa #running #iniziareacorrere #principianti`,
  },
  {
    id: "LC20-sveglio", fps: 30, frames: 210, tipo: "Check-list", giorno: "Gio Pratico", fonte: "YTCN 30", cta: "PERCORSO",
    props: { bg: bg(20), lines: ["Corri appena", "sveglio?"], box: "5 cose da sapere", sub: "La check-list prima della corsa|del mattino", pos: "alto" },
    cover: { shiftY: -0.22, frame: 20, kicker: "Check-list", lines: ["Corri appena", "sveglio?"] },
    tema: "Le cinque cose da sapere per chi corre al mattino presto: riscaldamento più lungo, intensità adattata, niente sedute intense appena svegli, idratazione e pasto dopo, sonno.",
    didascalia: `Corri appena sveglio? 5 cose da sapere: la check-list prima della corsa del mattino.

Appena svegli il corpo è meno predisposto alle attività ad alta intensità. Quindi:

- Riscaldamento più lungo rispetto al resto della giornata.
- Intensità adattata, per un'esperienza più piacevole e meno stressante per il corpo.
- Niente sedute intense appena sveglio: nei mesi più bui e freddi diventano addirittura controproducenti.
- Idratati adeguatamente e pianifica un pasto equilibrato dopo l'allenamento.
- Non sacrificare troppo le ore di sonno.

E ascolta il tuo corpo: la corsa non deve essere una forzatura.

Salva il reel per la prossima sveglia presto. ${CTA}

#correrenaturale #corsa #running #correrealmattino #allenamento`,
  },
  // --- 22/12: tre titoli nuovi dati da Ross (numerazione sua: LC43-LC45); didascalie sempre e solo con parole di Daniele ---
  {
    id: "LC43-stretching", fps: 30, frames: 210, tipo: "Domande e risposte", giorno: "Mar Educativo", fonte: "YTCN 26 e YTCN 30", cta: "PERCORSO",
    props: { bg: bg(43), lines: ["Devi fare stretching"], box: "prima di correre?", sub: "Statico o dinamico: cosa cambia", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.2, frame: 60, kicker: "Domande e risposte", lines: ["Devi fare stretching", "prima di correre?"] },
    tema: "Che cosa fare prima e che cosa dopo la corsa: prima un riscaldamento di movimento (cinque minuti di esercizi mirati, più lungo al mattino e al freddo), dopo il defaticamento e lo stretching, con lo squat naturale per 3-4 minuti. Daniele non usa le parole «statico» e «dinamico».",
    didascalia: `Devi fare stretching prima di correre? Statico o dinamico: ecco cosa cambia tra il prima e il dopo.

Prima di correre il corpo ha bisogno di una preparazione mirata, e non solo di qualche saltello prima di partire: serve a evitare infortuni e a garantire una corsa fluida e piacevole. Il defaticamento e lo stretching, invece, vengono dopo la corsa.

Prima di correre: movimento.
- Bastano 5 minuti di movimenti ed esercizi mirati per riscaldare il corpo dall'interno, aumentare la circolazione e prepararlo al meglio.
- Un circuito di esempio: mountain climber, ponte per i glutei, affondi, jumping jack.
- Lo scopo non è affaticarsi, è solo scaldarsi.
- Al mattino presto fai un riscaldamento più lungo: dopo il riposo notturno muscoli, tendini e articolazioni possono essere più rigidi.
- Poi parti sempre a un'intensità bassa e costante.

Dopo la corsa: defaticamento e stretching.
- Concentrati su esercizi semplici ma potenti. Il movimento post corsa più potente per l'essere umano è lo squat naturale: bastano 3-4 minuti.
- Quando fa molto freddo, fallo in un ambiente chiuso o quantomeno riparato.
- Questo piccolo rituale migliora il recupero e aiuta a prevenire quei fastidiosi indolenzimenti che affliggono molti corridori.

Salva il reel e provalo alla prossima uscita. ${CTA}

#correrenaturale #corsa #running #stretching #riscaldamento`,
  },
  {
    id: "LC44-dolori", fps: 25, frames: 175, tipo: "Mito da sfatare", giorno: "Mar Educativo", fonte: "YTCN 22, YTCN 32, YTCN 38 e YTCN 51", cta: "PERCORSO",
    props: { bg: bg(44), lines: ["Se non hai dolori"], box: "non ti sei allenato?", sub: "Perché la fatica|non misura i progressi", pos: "alto" },
    cover: { shiftY: -0.1, frame: 60, kicker: "Mito da sfatare", lines: ["Se non hai dolori", "non ti sei allenato?"] },
    tema: "L'idea che senza dolori e fatica non ci si sia allenati: una mentalità che abbassa gli standard. Non serve spingere al massimo, correre sempre troppo forte accumula solo stress, senza recupero la fatica rallenta i progressi; conta la costanza.",
    didascalia: `Se non hai dolori non ti sei allenato? No. La fatica non misura i progressi.

Viviamo in una società che ha normalizzato il dolore e l'infortunio, quasi come a dire che se non hai fastidi, dolori o infortuni stai sbagliando qualcosa. Ecco perché questa idea non funziona:

1. Accettare fastidi e dolori come inevitabili abbassa gli standard: smetti di cercare soluzioni preventive.
2. Per migliorare non serve spingere al massimo né fare allenamenti distruttivi.
3. La maggior parte delle persone corre sempre troppo forte, anche quando dovrebbe rigenerarsi. E così il corpo non migliora, anzi accumula solo stress.
4. Se non recuperi, la fatica si accumula e rallenti i progressi.
5. Il corpo si allena per gradi, non per forza di volontà.

Che cosa conta davvero, allora? La costanza. Non importa cosa fai oggi o domani: conta cosa fai ogni settimana, ogni mese e ogni anno.

La corsa dovrebbe migliorare la tua vita, non danneggiarla.

Mandalo a chi misura l'allenamento da quanto è distrutto dopo. ${CTA}

#correrenaturale #corsa #running #allenamento #recupero`,
  },
  {
    id: "LC45-alimentazione", fps: 30, frames: 180, tipo: "Domande e risposte", giorno: "Mar Educativo", fonte: "YTCN 38, YTCN 30 e YTCN 28", cta: "PERCORSO",
    props: { bg: bg(45), lines: ["Devi mangiare"], box: "prima di ogni corsa?", sub: "Dipende da durata,|intensità e obiettivo", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.22, frame: 20, kicker: "Domande e risposte", lines: ["Devi mangiare", "prima di ogni corsa?"] },
    tema: "Non c'è una regola uguale per tutti: dipende da come il corpo usa il carburante. Grassi a bassa intensità e carboidrati quando l'intensità sale, il digiuno al mattino per chi non è abituato, la corsa prima di un pasto importante, la flessibilità metabolica. Daniele non dice mai «devi» o «non devi» mangiare prima.",
    didascalia: `Devi mangiare prima di ogni corsa? Dipende da durata, intensità e obiettivo.

Non c'è una regola uguale per tutti. Quello che aiuta è capire come il corpo usa il carburante.

L'intensità. Nella camminata e nella corsa lenta il corpo dovrebbe usare soprattutto i grassi, la nostra fonte di energia più abbondante e stabile. Mano a mano che l'intensità si alza passa sempre di più ai carboidrati, che danno energia più rapidamente ma sono limitati.

La durata. Un corpo che ha imparato a usare bene i grassi può correre a lungo senza esaurire le scorte energetiche, con meno rischio di crolli improvvisi e di crisi di fame.

L'obiettivo. Se cerchi intensità elevate, attenzione al digiuno: al mattino presto i livelli di glicogeno sono ridotti e, se non sei abituato a correre a digiuno, puoi avere una sensazione di affaticamento precoce o performance inferiori. Se invece vuoi usare la corsa prima di un pasto importante, non serve una corsa intensa: 30-40 minuti a ritmo rigenerante sono sufficienti.

In ogni caso:
- Cura l'alimentazione: se non dai al corpo il carburante giusto, non può funzionare bene.
- Idratati adeguatamente e pianifica un pasto equilibrato dopo l'allenamento.
- Dedica la maggior parte del tempo alla bassa intensità. Non vuol dire rinunciare ai carboidrati: vuol dire migliorare la flessibilità metabolica, cioè la capacità di cambiare marcia tra grassi e zuccheri senza crisi energetiche.

Salva il reel. Vuoi capire cosa funziona per te? ${CTA}

#correrenaturale #corsa #running #alimentazione #energia`,
  },
];
