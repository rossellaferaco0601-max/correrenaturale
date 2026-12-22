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
  // --- 22/12: seconda serie, «i dubbi dei runner» (LC21-LC42, titoli dati da Ross). Didascalie sempre e solo con parole di Daniele:
  //     dove nei video non c'è la risposta al titolo (LC27, LC37, LC38, LC39) la didascalia resta vuota e si chiede a Ross una fonte. ---
  {
    id: "LC21-allenato", fps: 30, frames: 210, tipo: "Dubbi di chi inizia", giorno: "Mar Educativo", fonte: "Longevità, YTCN 31 e YTCN 51", cta: "PERCORSO",
    props: { bg: bg(21), lines: ["Devi essere già allenato"], box: "per iniziare a correre?", sub: "Da dove partire|se sei completamente sedentario", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.25, frame: 150, kicker: "Dubbi di chi inizia", lines: ["Devi essere già allenato", "per iniziare a correre?"] },
    tema: "Si parte da dove si è: prima la camminata (10 minuti respirando dal naso), poi qualche minuto di corsa facile alternata alla camminata, carico graduale, cura del corpo a partire dai piedi. Con l'avvertenza di Daniele: non basta uscire a correre, prima ci si allena per correre.",
    didascalia: `Devi essere già allenato per iniziare a correre? No: si parte da dove sei adesso, anche se oggi sei completamente fermo.

Anche se oggi non ti sembra così, anche tu sei nato per correre. Solo che non basta uscire a correre: prima bisogna allenarsi per correre, poi si corre per allenarsi. Ecco da dove partire.

1. Cammina. Esci e cammina almeno 10 minuti respirando solo dal naso. Sembra poco, ma è un segnale potentissimo: stai accendendo il motore aerobico.
2. Se già cammini, inserisci qualche minuto di corsa facile. Facile vuol dire che respirare dal naso basta. Se il naso non basta, torni a camminare. Senza fretta e senza ascoltare l'ego.
3. All'inizio alterna qualche minuto di corsa a qualche minuto di camminata, in base al tuo livello di partenza.
4. Aumenta il carico gradualmente, non strafare all'inizio. Datti tempo e sii paziente.
5. Prenditi cura del tuo corpo a 360 gradi: parti dalla salute dei piedi e recupera forza, elasticità e mobilità.

Non avere né paura né vergogna nell'andare piano e nel migliorare al tuo ritmo. Il corpo si allena per gradi, non per forza di volontà.

Salva il reel per la tua prima uscita. ${CTA}

#correrenaturale #corsa #running #iniziareacorrere #camminata`,
  },
  {
    id: "LC22-primavolta", fps: 30, frames: 210, tipo: "Dubbi di chi inizia", giorno: "Gio Pratico", fonte: "YTCN 51, Longevità, YTCN 31 e YTCN 38", cta: "PERCORSO",
    props: { bg: bg(22), lines: ["Quanto devi correre"], box: "la prima volta?", sub: "Non serve resistere|fino allo sfinimento", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.22, frame: 110, kicker: "Dubbi di chi inizia", lines: ["Quanto devi correre", "la prima volta?"] },
    tema: "Le prime uscite: camminata, qualche minuto di corsa facile, poi 20-30 minuti alternando corsa e camminata con il naso come guida; sforzo 3-4 su 10, carico graduale. Daniele non dà un numero per «la prima volta».",
    didascalia: `Quanto devi correre la prima volta? Non serve resistere fino allo sfinimento: si parte per gradi.

La corsa non è un test di resistenza: è un dialogo tra te e il tuo corpo. Quando inizi il tuo obiettivo non è la velocità, è costruire resistenza e insegnare al corpo a gestire l'energia.

Come fare:
- Se oggi sei fermo, comincia camminando: almeno 10 minuti respirando solo dal naso.
- Poi inserisci qualche minuto di corsa facile. Facile vuol dire che respirare dal naso basta.
- Quando inizi a correre: un'uscita di 20 o 30 minuti respirando solo dal naso. Ogni volta che senti di perdere il controllo, cammina. Quando torni a respirare con calma, riparti.
- Lo sforzo giusto, su una scala da 1 a 10, sta tra 3 e 4: non devi mai avere la sensazione di essere in difficoltà.
- Aumenta il carico gradualmente e non strafare all'inizio.

Questa alternanza di corsa e camminata è l'allenamento perfetto per costruire capacità aerobica. Il corpo si allena per gradi, non per forza di volontà.

Salva il reel e provalo alla prossima uscita. ${CTA}

#correrenaturale #corsa #running #iniziareacorrere #respirazione`,
  },
  {
    id: "LC23-camminare", fps: 30, frames: 210, tipo: "Dubbi di chi inizia", giorno: "Mar Educativo", fonte: "YTCN 38, Longevità, YTCN 51 e YTCN 31", cta: "PERCORSO",
    props: { bg: bg(23), lines: ["Se cammini durante la corsa"], box: "stai sbagliando?", sub: "Quando alternare|corsa e camminata", pos: "alto" },
    cover: { shiftY: -0.18, frame: 100, kicker: "Dubbi di chi inizia", lines: ["Se cammini durante la corsa", "stai sbagliando?"] },
    tema: "La camminata non è una sconfitta ma «uno strumento potentissimo»: si cammina quando il naso non basta più o si perde il controllo del respiro, si riparte quando il respiro torna calmo. «Non è debolezza, è intelligenza biologica».",
    didascalia: `Se cammini durante la corsa stai sbagliando? No. Camminare è uno strumento, non una sconfitta.

Molti considerano la camminata una sconfitta. La verità è che camminare è uno strumento potentissimo per migliorare la resistenza, ridurre il carico e costruire una base solida.

Quando alternare corsa e camminata:
- Quando il naso non basta più. Il naso è il limitatore naturale dell'essere umano: se mentre corri non riesci a respirare solo dal naso, molto probabilmente stai andando troppo forte. Rallenta o cammina.
- Quando senti di perdere il controllo del respiro: cammina, e quando torni a respirare con calma riparti.
- All'inizio: alterna qualche minuto di corsa a qualche minuto di camminata, in base al tuo livello di partenza.
- A inizio uscita: un breve periodo di camminata o di corsa molto leggera prepara tendini, articolazioni e muscoli.

Questa alternanza è l'allenamento perfetto per costruire capacità aerobica. Rallentare o camminare non è debolezza: è intelligenza biologica.

Mandalo a chi si vergogna di camminare. ${CTA}

#correrenaturale #corsa #running #camminata #respirazione`,
  },
  {
    id: "LC24-risultati", fps: 30, frames: 210, tipo: "Dubbi di chi inizia", giorno: "Mar Educativo", fonte: "YTCN 38, YTCN 51, YTCN 30, YTCN 31, YTCN 33 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(24), lines: ["Quanto tempo serve"], box: "per vedere i risultati?", sub: "Le prime settimane|di adattamento", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.25, frame: 60, kicker: "Dubbi di chi inizia", lines: ["Quanto tempo serve", "per vedere i risultati?"] },
    tema: "I tempi dei risultati: alcuni benefici arrivano subito, «in poco tempo» si corre più lontano se si impara a respirare e rallentare, il corpo da corsa non si costruisce in due settimane; contano costanza e regolarità. Daniele non dà un numero di settimane.",
    didascalia: `Quanto tempo serve per vedere i risultati? Alcune cose arrivano subito, altre si costruiscono nel tempo.

Subito. Alcuni benefici della corsa arrivano fin da subito. Gli effetti sul cervello, per esempio, si manifestano in tempi diversi: immediati, a breve termine e a lungo termine.

In poco tempo. Se impari a respirare, a rallentare e ad ascoltare il tuo corpo, in poco tempo correrai più lontano, con più energia e meno sforzo.

Nel tempo. Un corpo pronto per i tuoi obiettivi non si costruisce in una settimana, in due settimane o in 20 giorni. E i danni fatti in anni non si risolvono in due settimane: servono pazienza e costanza. I tendini restano allenabili per tutta la vita, se rispetti i tempi biologici.

Che cosa conta di più? La regolarità. Il nostro corpo è come un orologio: più siamo costanti, più ci adattiamo e miglioriamo. Non importa cosa fai oggi o domani: conta cosa fai ogni settimana, ogni mese e ogni anno.

Datti tempo, sii paziente e goditi il viaggio. La corsa, quella vera, si costruisce nel tempo.

Salva il reel per i giorni in cui hai fretta. ${CTA}

#correrenaturale #corsa #running #costanza #allenamento`,
  },
  {
    id: "LC25-lentamente", fps: 30, frames: 210, tipo: "Dubbi di chi inizia", giorno: "Mar Educativo", fonte: "YTCN 38, YTCN 51, YTCN 32, YTCN 31 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(25), lines: ["Corri troppo lentamente?"], box: "Non è un problema", sub: "Perché il ritmo non è tutto", pos: "alto" },
    cover: { shiftY: -0.12, frame: 30, kicker: "Dubbi di chi inizia", lines: ["Corri troppo lentamente?", "Non è un problema"] },
    tema: "Perché andare piano non è un problema: la maggior parte corre troppo forte, il 70-80 % dell'allenamento va nelle marce aerobiche, la velocità arriva dopo. Con la precisazione di Daniele: un lento «attivo, consapevole e di qualità», non piano tanto per fare.",
    didascalia: `Corri troppo lentamente? Non è un problema. Il ritmo non è tutto.

Molti pensano che per migliorare bisogna spingere di più. In realtà bisogna imparare a correre più piano.

Perché:
1. La maggior parte delle persone corre sempre troppo forte, anche quando dovrebbe rigenerarsi. E così il corpo non migliora, anzi accumula solo stress.
2. Per diventare più efficiente devi dedicare la maggior parte del tempo a intensità basse: almeno il 70-80 % dell'allenamento. Così alleni il motore aerobico e costruisci resistenza vera e duratura.
3. Gestire le intensità non vuol dire andare a un passo al chilometro: quel giorno puoi essere stanco, aver dormito poco, avere lo stress alto.
4. La velocità arriva dopo: mano a mano aumenterà, ma in modo sostenibile e sano.

Attenzione: non si parla di correre piano tanto per fare. Si parla di un lento attivo, consapevole e di qualità, in cui riesci a respirare con il naso senza andare in affanno.

Non avere né paura né vergogna nell'andare piano e nel migliorare al tuo ritmo. Correre bene non significa necessariamente andare forte: significa andare lontano ed essere sostenibili.

Mandalo a chi si sente sempre l'ultimo del gruppo. ${CTA}

#correrenaturale #corsa #running #corsalenta #allenamento`,
  },
  {
    id: "LC26-naso", fps: 25, frames: 170, tipo: "Dubbi durante la corsa", giorno: "Gio Pratico", fonte: "YTCN 51, YTCN 38 e YTCN 26", cta: "PERCORSO",
    props: { bg: bg(26), lines: ["Devi respirare"], box: "solo dal naso?", sub: "Come respirare quando corri", pos: "alto" },
    cover: { shiftY: -0.1, frame: 60, kicker: "Dubbi durante la corsa", lines: ["Devi respirare", "solo dal naso?"] },
    tema: "La respirazione nasale nella corsa facile: perché il naso (filtro e regolatore del ritmo), che cosa fare se viene voglia di aprire la bocca, il «naso bianco» e i tre esercizi con i numeri. Daniele non dice quando è giusto aprire la bocca.",
    didascalia: `Devi respirare solo dal naso? Nella corsa facile sì. Ecco come respirare quando corri.

Il naso è il filtro e il regolatore naturale del respiro: ti obbliga a mantenere un ritmo sostenibile, ti aiuta a usare l'ossigeno in modo efficiente, stimola il diaframma e calma il sistema nervoso.

Come fare:
- Durante la corsa chiudi la bocca. Se ti viene voglia di aprirla, rallenta o cammina: così il corpo impara mano a mano a trovare il suo ritmo naturale.
- Se riesci a respirare esclusivamente dal naso, in modo fluido e senza sforzo, sei nel range aerobico giusto.
- Naso bianco: respira dal naso facendo meno rumore possibile.
- Parti sempre a un'intensità bassa e costante, senza andare in affanno fin da subito.

Tre esercizi per allenare il respiro:
1. Respirazione nasale controllata: bocca chiusa, inspira dal naso per 3 o 4 secondi ed espira dal naso per 4 o 5 secondi. Fai 10 respiri così.
2. Pause respiratorie: dopo una normale espirazione trattieni il respiro per qualche secondo, poi riprendi a respirare dal naso. 5 o 10 volte, senza forzare.
3. Respirazione ritmica: cammina o corri piano respirando dal naso, inspira per 3 passi ed espira per 4.

All'inizio può risultare difficile, soprattutto se non sei abituato. Ma puoi allenare la respirazione proprio come alleni i muscoli. Non serve spingere di più, serve respirare meglio.

Salva il reel e prova gli esercizi oggi. ${CTA}

#correrenaturale #corsa #running #respirazione #respirazionenasale`,
  },
  {
    id: "LC27-fianco", fps: 25, frames: 135, tipo: "Dubbi durante la corsa", giorno: "Mer Problem/Solution", fonte: "nessun video: Daniele non ne parla", cta: "PERCORSO",
    props: { bg: bg(27), lines: ["Ti punge il fianco"], box: "mentre corri?", sub: "Perché succede e cosa puoi fare", pos: "alto" },
    cover: { shiftY: -0.1, frame: 40, kicker: "Dubbi durante la corsa", lines: ["Ti punge il fianco", "mentre corri?"] },
    tema: "DIDASCALIA DA SCRIVERE: in nessuno dei video trascritti Daniele parla della fitta al fianco (né del perché, né di che cosa fare). Video e copertina sono pronti; serve una risposta o un video di Daniele sul tema.",
    didascalia: "",
  },
  {
    id: "LC28-gambe", fps: 25, frames: 140, tipo: "Dubbi durante la corsa", giorno: "Mer Problem/Solution", fonte: "YTCN 51, YTCN 30, YTCN 26, YTCN 38 e YTCN 36", cta: "PERCORSO",
    props: { bg: bg(28), lines: ["Gambe pesanti"], box: "dopo pochi minuti?", sub: "Le possibili cause|da conoscere", pos: "alto" },
    cover: { shiftY: -0.05, frame: 90, kicker: "Dubbi durante la corsa", lines: ["Gambe pesanti", "dopo pochi minuti?"] },
    tema: "Le cause della fatica che arriva nei primi minuti secondo Daniele: partenza troppo veloce, rigidità e riscaldamento, carburante, recupero, sonno e stress, tensione inutile. Daniele non usa mai l'espressione «gambe pesanti»: parla di fatica precoce.",
    didascalia: `Gambe pesanti dopo pochi minuti? Quando la fatica arriva subito, le cause possibili sono diverse. Eccole.

1. Parti troppo veloce. Se parti troppo veloce il respiro si scompone, il cervello va in allarme e ti ferma. È come far girare un motore in quinta appena lo accendi: non regge.
2. Sei rigido. Dopo una notte di riposo muscoli e articolazioni possono essere più rigidi e meno pronti: al mattino serve un riscaldamento più lungo.
3. Salti il riscaldamento. Un breve periodo di camminata o di corsa molto leggera prepara tendini, articolazioni e muscoli, ed eviti di sprecare energia per scaldarti nei primi chilometri.
4. Il carburante. Al mattino presto i livelli di glicogeno sono ridotti: se non sei abituato a correre a digiuno puoi avere una sensazione di affaticamento precoce.
5. Il recupero. Se non recuperi, la fatica si accumula. E contano anche il sonno e lo stress: ci sono giorni in cui sei stanco o hai dormito poco.
6. La tensione inutile. Più ti contrai, più consumi energia inutilmente.

La fatica non è solo una questione di gambe, ma di come gestisci il carburante che hai dentro.

Ti ci ritrovi? Salva il reel e alla prossima uscita parti più piano. ${CTA}

#correrenaturale #corsa #running #fatica #riscaldamento`,
  },
  {
    id: "LC29-bocca", fps: 30, frames: 189, tipo: "Dubbi durante la corsa", giorno: "Mer Problem/Solution", fonte: "YTCN 38, Longevità e YTCN 51", cta: "PERCORSO",
    props: { bg: bg(29), lines: ["Corri sempre"], box: "con la bocca aperta?", sub: "Respirazione e intensità|della corsa", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.3, frame: 100, kicker: "Dubbi durante la corsa", lines: ["Corri sempre", "con la bocca aperta?"] },
    tema: "Il respiro come indicatore dell'intensità: se serve aprire la bocca l'intensità è troppo alta per la zona aerobica; che cosa fare (rallentare o camminare) e lo sforzo percepito 3-4 su 10.",
    didascalia: `Corri sempre con la bocca aperta? Il respiro ti sta dicendo a che intensità stai correndo.

Se durante la corsa riesci a respirare esclusivamente dal naso, in modo fluido e senza sforzo, sei nel range aerobico giusto. Appena senti il bisogno di aprire la bocca, significa che stai chiedendo troppo al tuo corpo: l'intensità si sta alzando troppo.

Che cosa vuol dire, in pratica:
- Il fiatone non è solamente un segno che non sei ben allenato: molto spesso è un segno che stai correndo fuori controllo.
- Correre troppo forte, con la bocca aperta e col fiatone, stressa un sistema che non è pronto.
- Il naso è il limitatore naturale dell'essere umano: ti obbliga a mantenere un ritmo sostenibile.

Che cosa fare:
- Chiudi la bocca. Se ti viene voglia di aprirla, rallenta o cammina.
- Usa anche lo sforzo percepito: su una scala da 1 a 10 la corsa a bassa intensità sta tra 3 e 4. Devi sentire di poter correre così praticamente all'infinito.

Non servono orologi né tabelle complicate: all'inizio la cosa più importante è l'ascolto del tuo corpo.

Mandalo a chi corre sempre col fiatone. ${CTA}

#correrenaturale #corsa #running #respirazione #fiatone`,
  },
  {
    id: "LC30-sudore", fps: 30, frames: 210, tipo: "Dubbi durante la corsa", giorno: "Mer Problem/Solution", fonte: "YTCN 26, YTCN 30, YTCN 32 e YTCN 38", cta: "PERCORSO",
    props: { bg: bg(30), lines: ["Sudi tantissimo"], box: "quando corri?", sub: "Sudare di più significa|allenarsi meglio?", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.2, frame: 20, kicker: "Dubbi durante la corsa", lines: ["Sudi tantissimo", "quando corri?"] },
    tema: "Il sudore visto da Daniele: spesso ci si veste troppo (il brivido iniziale, gli strati che traspirano), l'idratazione; allenarsi meglio non vuol dire fare più fatica. Daniele parla di sudore solo nel video sul freddo e non risponde alla domanda «sudare di più = allenarsi meglio?».",
    didascalia: `Sudi tantissimo quando corri? Prima di tutto guarda come ti vesti.

Troppo spesso ci vestiamo in modo eccessivo, pensando che più strati significhino più calore e più comfort. In realtà è uno degli errori più comuni, e può trasformare la corsa in un incubo di sudore e disagio.

Che cosa fare:
- Parti con una leggera sensazione di freddo: dopo i primi 5-10 minuti il corpo inizia a riscaldarsi naturalmente. Quel piccolo brivido iniziale è il segnale che ti sei vestito nel modo giusto.
- A contatto con la pelle, una base traspirante: mantiene il calore senza bloccare il sudore.
- Sopra, uno strato leggero che trattiene il calore ma permette al corpo di traspirare.
- Idratati adeguatamente, soprattutto al mattino, quando il corpo è naturalmente più disidratato.

E allenarsi meglio? Non vuol dire fare più fatica. Non serve spingere al massimo né fare allenamenti distruttivi: nella corsa a bassa intensità non devi mai avere la sensazione di essere in difficoltà.

Salva il reel per la prossima uscita. ${CTA}

#correrenaturale #corsa #running #allenamento #abbigliamentorunning`,
  },
  {
    id: "LC31-cuore", fps: 25, frames: 123, tipo: "Dubbi durante la corsa", giorno: "Mar Educativo", fonte: "YTCN 38, YTCN 51, YTCN 31 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(31), lines: ["Il cuore batte"], box: "troppo veloce?", sub: "Come interpretare|la frequenza cardiaca", pos: "alto" },
    cover: { shiftY: -0.1, frame: 40, kicker: "Dubbi durante la corsa", lines: ["Il cuore batte", "troppo veloce?"] },
    tema: "La frequenza cardiaca secondo Daniele: «una bussola», non un parametro preciso da seguire; prima vengono il respiro dal naso e lo sforzo percepito; allenandosi bene si tiene lo stesso ritmo con un battito più basso. Daniele non dà numeri né zone in battiti.",
    didascalia: `Il cuore batte troppo veloce? Ecco come interpretare la frequenza cardiaca.

Ti capita di iniziare a correre e dopo pochi minuti senti il cuore in gola e pensi «non sono fatto per correre»? Sbagliato. Non è il tuo corpo che non è adatto: è che nessuno ti ha mai insegnato a respirare nel modo giusto.

Come leggere il battito:
- La frequenza cardiaca è una bussola, non un parametro così preciso da seguire.
- Un cardiofrequenzimetro può aiutarti, ma all'inizio la cosa più importante è l'ascolto del tuo corpo.
- Lo strumento principale è il respiro: se riesci a respirare solo dal naso, in modo fluido e senza sforzo, sei nel range aerobico giusto. Se senti il bisogno di aprire la bocca, l'intensità si sta alzando troppo.
- Il secondo strumento è lo sforzo percepito: su una scala da 1 a 10, la corsa a bassa intensità sta tra 3 e 4.

E con il tempo? La corsa rafforza il muscolo cardiaco e lo rende più capace di pompare sangue con meno sforzo. Allenandoti nel modo giusto puoi mantenere lo stesso ritmo con un battito cardiaco più basso.

Più sviluppi questa capacità di ascolto, più sarà il tuo corpo a guidarti, senza bisogno di numeri o dispositivi esterni.

Salva il reel e alla prossima uscita ascolta il respiro. ${CTA}

#correrenaturale #corsa #running #frequenzacardiaca #respirazione`,
  },
  {
    id: "LC32-quantevolte", fps: 30, frames: 210, tipo: "Dubbi sull'allenamento", giorno: "Gio Pratico", fonte: "YTCN 33, YTCN 28, YTCN 30, YTCN 38 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(32), lines: ["Quante volte a settimana"], box: "dovresti correre?", sub: "La frequenza giusta|per i tuoi obiettivi", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.25, frame: 60, kicker: "Dubbi sull'allenamento", lines: ["Quante volte a settimana", "dovresti correre?"] },
    tema: "Quante uscite a settimana: due o tre fanno già una grande differenza, 4-5 se si riesce e senza stressarsi; anche 10 minuti, meglio almeno 30; conta la regolarità. Daniele non distingue la frequenza in base all'obiettivo.",
    didascalia: `Quante volte a settimana dovresti correre? Ecco la frequenza giusta per creare un'abitudine sostenibile.

La costanza è la chiave: anche correre due o tre volte a settimana può fare una grande differenza. Poi, se riesci, punta a 4-5 sessioni, ma senza stressarti. L'obiettivo è creare un'abitudine sostenibile.

E per quanto tempo?
- Anche solo 10 minuti di corsa possono avere effetti positivi sul tuo cervello.
- Se puoi, prova a raggiungere almeno 30 minuti per massimizzare i benefici.
- Se non riesci a dedicarti un'ora, prediligi allenamenti più brevi: puoi anche spezzare l'allenamento in due sessioni da 30 minuti o in tre da 20.

Attenzione a un errore diffuso: pensare che per correre meglio servano per forza più uscite e più chilometri. Aumentando il carico aumentano anche i problemi. Il volume si aumenta gradualmente, con criterio.

La regolarità è tutto: il nostro corpo è come un orologio, più siamo costanti più ci adattiamo e miglioriamo. Non importa cosa fai oggi o domani: conta cosa fai ogni settimana, ogni mese e ogni anno.

Salva il reel e organizza la tua settimana. ${CTA}

#correrenaturale #corsa #running #costanza #allenamento`,
  },
  {
    id: "LC33-digiorni", fps: 30, frames: 210, tipo: "Dubbi sull'allenamento", giorno: "Gio Pratico", fonte: "YTCN 38, YTCN 33, YTCN 32, YTCN 51 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(33), lines: ["Puoi correre"], box: "due giorni di fila?", sub: "Quando recuperare|e quando allenarti", pos: "alto" },
    cover: { shiftY: -0.2, frame: 10, kicker: "Dubbi sull'allenamento", lines: ["Puoi correre", "due giorni di fila?"] },
    tema: "Recupero e allenamento: più del calendario contano l'intensità e l'ascolto del corpo (sonno, stanchezza, stress), la corsa rigenerante, il carico graduale. Daniele non dice mai sì o no ai due giorni di fila.",
    didascalia: `Puoi correre due giorni di fila? Più del calendario contano l'intensità e l'ascolto del corpo.

Allenarsi vuol dire anche imparare a capire quando bisogna recuperare. Una tabella non sa come hai dormito, se sei stanco, se quel giorno hai avuto stress. Tu sì.

Che cosa guardare:
- L'intensità. La maggior parte delle persone corre sempre troppo forte, anche quando dovrebbe stare in fase di rigenerazione. E così il corpo non migliora, anzi accumula solo stress.
- La corsa rigenerante. Un'intensità bassa, in cui respiri con il naso senza andare in affanno e resti dentro sensazioni comode: serve a rigenerarti e ad aumentare l'energia.
- Come stai dopo. La corsa serve ad avere più energia, non meno: non a correre e poi sentirti spossato.
- Il carico. Aumenta progressivamente il volume delle uscite, ascoltando il tuo corpo.

Se non recuperi, la fatica si accumula e rallenti i progressi. Il corpo si allena per gradi, non per forza di volontà.

Salva il reel per la prossima settimana di allenamenti. ${CTA}

#correrenaturale #corsa #running #recupero #allenamento`,
  },
  {
    id: "LC34-palestra", fps: 30, frames: 210, tipo: "Dubbi sull'allenamento", giorno: "Mar Educativo", fonte: "webinar del 17/11, YTCN 38, YTCN 32 e Longevità", cta: "PERCORSO",
    props: { bg: bg(34), lines: ["Fare palestra"], box: "peggiora la corsa?", sub: "Come combinare|forza e resistenza", pos: "alto" },
    cover: { shiftY: -0.12, frame: 100, kicker: "Dubbi sull'allenamento", lines: ["Fare palestra", "peggiora la corsa?"] },
    tema: "Forza e corsa: serve un «corpo da corsa» (forza funzionale, elasticità dei tendini, mobilità, piede), integrato con tecnica e allenamento; esercizi semplici e attività complementari. Daniele non dice se la palestra peggiora la corsa né come distribuire le sedute.",
    didascalia: `Fare palestra peggiora la corsa? La forza serve: conta che sia pensata per la corsa e integrata con il resto.

Non basta saper correre: bisogna anche avere un corpo che possa permettersi di farlo. E quel corpo non si costruisce semplicemente andando in palestra a fare dei pesi.

Come combinare forza e corsa:
1. Lavora su un corpo da corsa: forza funzionale, elasticità dei tendini, mobilità articolare, piede.
2. Integra. Se segui una tabella, qualcuno ti parla di tecnica e qualcun altro ti allena in palestra senza che i percorsi si parlino, le parti rischiano di andare in contrasto.
3. Usa esercizi semplici. Lo squat completo, talloni a terra, per 30 secondi. I saltelli sul posto con il metronomo, per rendere più elastico il tendine d'Achille.
4. Aggiungi attività complementari come bici e nuoto, che stimolano il sistema aerobico senza sovraccaricare articolazioni e muscoli.

Un corpo forte e libero nei movimenti consuma meno energia per mantenersi stabile e ben allineato. Non parliamo di bodybuilding: parliamo di muscoli che funzionano.

Mandalo a chi alterna corsa e palestra. ${CTA}

#correrenaturale #corsa #running #forza #mobilita`,
  },
  {
    id: "LC35-uguale", fps: 25, frames: 128, tipo: "Dubbi sull'allenamento", giorno: "Mer Problem/Solution", fonte: "YTCN 38, YTCN 32 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(35), lines: ["Corri sempre uguale"], box: "ma non migliori?", sub: "Forse stai ripetendo sempre|lo stesso allenamento", pos: "alto" },
    cover: { shiftY: -0.1, frame: 60, kicker: "Dubbi sull'allenamento", lines: ["Corri sempre uguale", "ma non migliori?"] },
    tema: "Il problema: si corre da anni e non si migliora. La risposta di Daniele: si corre sempre troppo forte, sempre nella stessa marcia, e si è saltata la fase «allenarsi per correre»; servono le marce (70-80 % aerobico) e il lavoro sulla tecnica. Chiusura: prima imparare a correre più lentamente.",
    didascalia: `Corri sempre uguale ma non migliori? Forse stai correndo sempre nella stessa marcia.

Corri da anni, l'orologio ti dice qualsiasi cosa, i miglioramenti ogni tanto ci sono e ogni tanto no. Ecco che cosa può esserci dietro.

1. Corri sempre troppo forte. La maggior parte delle persone lo fa, anche quando dovrebbe rigenerarsi. E così il corpo non migliora, anzi accumula solo stress.
2. Pensi che basti correre per migliorare. Prima bisogna allenarsi per correre: tecnica, preparazione del corpo, gestione delle intensità. Poi si corre per allenarsi.
3. Pensi che per migliorare servano più chilometri, più uscite, più fatica. Aumentando il carico, però, aumentano anche i problemi.

Che cosa fare:
- Impara a usare le marce: corsa rigenerante, corsa aerobica in zona 2, corsa aerobica intensiva.
- Dedica almeno il 70-80 % del tuo allenamento alle marce aerobiche.
- Solo con una base aerobica solida puoi introdurre sessioni più intense, e solo se il tuo corpo è pronto a sostenerle.
- Lavora sulla tecnica: non si impara una volta sola.

Per correre meglio, più a lungo e più forte, devi prima imparare a correre più lentamente.

Mandalo a chi corre da anni sempre allo stesso modo. ${CTA}

#correrenaturale #corsa #running #allenamento #tecnicadicorsa`,
  },
  {
    id: "LC36-riposo", fps: 30, frames: 167, tipo: "Dubbi sull'allenamento", giorno: "Gio Pratico", fonte: "YTCN 38, YTCN 26, YTCN 31, YTCN 33 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(36), lines: ["Il giorno dopo la corsa"], box: "devi riposare?", sub: "Come capire quando recuperare", pos: "alto", tagY: "sotto" },
    cover: { shiftY: -0.15, frame: 60, kicker: "Dubbi sull'allenamento", lines: ["Il giorno dopo la corsa", "devi riposare?"] },
    tema: "Come capire quando recuperare: come si sta dopo la corsa, sonno, stanchezza e stress, respiro e sforzo percepito; che cosa aiuta (corsa rigenerante, squat naturale, sonno). Daniele non dice sì o no al riposo del giorno dopo e non elenca segnali precisi.",
    didascalia: `Il giorno dopo la corsa devi riposare? Ecco come capire quando recuperare.

Più del calendario conta l'ascolto del corpo: allenarsi vuol dire anche imparare a capire quando bisogna recuperare.

Da che cosa capirlo:
- Da come stai dopo la corsa. La corsa serve ad avere più energia, non meno: non a correre e poi sentirti spossato.
- Da come hai dormito, da quanto sei stanco, da quanto stress hai avuto: una tabella non lo sa, tu sì.
- Dal respiro e dallo sforzo percepito: sono loro a dirti a che intensità stai lavorando.

Che cosa aiuta il recupero:
- La corsa rigenerante: bassa intensità, respirando dal naso, dentro sensazioni comode.
- Pochi minuti dopo la corsa: bastano 3-4 minuti di squat naturale.
- Il sonno: la corsa aerobica aumenta il tempo trascorso nel sonno profondo, essenziale per il recupero fisico e mentale.

Se non recuperi, la fatica si accumula e rallenti i progressi.

Salva il reel e chiediti come stai dopo la prossima corsa. ${CTA}

#correrenaturale #corsa #running #recupero #riposo`,
  },
  {
    id: "LC37-scarpe", fps: 30, frames: 210, tipo: "Attrezzatura", giorno: "Gio Pratico", fonte: "nessun video sul «quando»: nel webinar del 17/11 Daniele parla solo di scarpe e piede", cta: "PERCORSO",
    props: { bg: bg(37), lines: ["Quando cambiare"], box: "le scarpe da corsa?", sub: "I segnali da non ignorare", pos: "alto" },
    cover: { shiftY: -0.1, frame: 100, kicker: "Attrezzatura", lines: ["Quando cambiare", "le scarpe da corsa?"] },
    tema: "DIDASCALIA DA SCRIVERE: Daniele non dice mai quando cambiare le scarpe né quali segnali guardare. Sulle scarpe dice solo (webinar) che servono scarpe da corsa buone e comode ma «conta quello che ci mettete dentro»: se il piede non funziona la scarpa non salva. Video e copertina sono pronti.",
    didascalia: "",
  },
  {
    id: "LC38-terreno", fps: 30, frames: 210, tipo: "Dove correre", giorno: "Gio Pratico", fonte: "nessun video: Daniele non confronta mai i terreni", cta: "PERCORSO",
    props: { bg: bg(38), lines: ["Meglio asfalto"], box: "o sterrato?", sub: "Come scegliere dove correre", pos: "alto" },
    cover: { shiftY: -0.2, frame: 60, kicker: "Dove correre", lines: ["Meglio asfalto", "o sterrato?"] },
    tema: "DIDASCALIA DA SCRIVERE: nei video Daniele non nomina mai asfalto, sterrato, erba o tapis roulant e non dà criteri per scegliere dove correre. Dice solo che l'impatto con il terreno va saputo sfruttare e non subito (YTCN 31). Video e copertina sono pronti.",
    didascalia: "",
  },
  {
    id: "LC39-pioggia", fps: 30, frames: 210, tipo: "Condizioni esterne", giorno: "Gio Pratico", fonte: "nessun video: Daniele non parla mai di pioggia (solo di freddo e vento, YTCN 26)", cta: "PERCORSO",
    props: { bg: bg(39), lines: ["Piove e devi correre?"], box: "Puoi farlo in sicurezza", sub: "Le attenzioni da avere|quando piove", pos: "alto" },
    cover: { shiftY: -0.15, frame: 200, kicker: "Condizioni esterne", lines: ["Piove e devi correre?", "Puoi farlo in sicurezza"] },
    tema: "DIDASCALIA DA SCRIVERE: in nessun video Daniele parla di correre con la pioggia o sul bagnato; esiste solo il video sul freddo (strati, antivento e idrorepellente, mani e testa coperte). Il video di sfondo non mostra pioggia. Video e copertina sono pronti.",
    didascalia: "",
  },
  {
    id: "LC40-gps", fps: 30, frames: 210, tipo: "Attrezzatura", giorno: "Mar Educativo", fonte: "YTCN 38 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(40), lines: ["Puoi migliorare"], box: "senza GPS?", sub: "Imparare ad ascoltare|il proprio corpo", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.2, frame: 120, kicker: "Attrezzatura", lines: ["Puoi migliorare", "senza GPS?"] },
    tema: "La «dashboard interna»: non servono orologi o tabelle complicate, all'inizio conta l'ascolto del corpo con due strumenti, respirazione nasale e sforzo percepito (3-4 su 10); la frequenza cardiaca è una bussola. Daniele non dice che l'orologio è inutile.",
    didascalia: `Puoi migliorare senza GPS? Non servono orologi: serve imparare ad ascoltare il proprio corpo.

Non servono orologi, cardiofrequenzimetri o tabelle complicate. All'inizio la cosa più importante è l'ascolto del corpo: nel metodo Correre Naturale si chiama dashboard interna.

I due strumenti:
1. La respirazione nasale. Se riesci a respirare esclusivamente dal naso, in modo fluido e senza sforzo, sei nel range aerobico giusto. Appena senti il bisogno di aprire la bocca, l'intensità si sta alzando troppo.
2. Lo sforzo percepito. Su una scala da 1 a 10, la corsa a bassa intensità sta tra 3 e 4: devi sentire di poter correre così praticamente all'infinito.

Perché non basta un numero:
- Una tabella, un'app o un orologio non sanno come hai dormito, se sei stanco, se hai avuto stress.
- Gestire le intensità non vuol dire andare a un passo al chilometro.
- La frequenza cardiaca è una bussola, non un parametro così preciso da seguire.

Un cardiofrequenzimetro può aiutarti. Ma più sviluppi questa capacità di ascolto, più sarà il tuo corpo a guidarti, senza bisogno di numeri o dispositivi esterni.

Salva il reel e alla prossima uscita prova senza guardare l'orologio. ${CTA}

#correrenaturale #corsa #running #ascoltodelcorpo #respirazione`,
  },
  {
    id: "LC41-digiuno", fps: 30, frames: 210, tipo: "Mito da sfatare", giorno: "Lun Scientifico", fonte: "YTCN 30, YTCN 38, YTCN 32, YTCN 31 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(41), lines: ["Correre a digiuno"], box: "fa dimagrire di più?", sub: "Cosa succede davvero|al tuo organismo", pos: "alto" },
    cover: { shiftY: -0.2, frame: 60, kicker: "Mito da sfatare", lines: ["Correre a digiuno", "fa dimagrire di più?"] },
    tema: "Che cosa succede a digiuno (glicogeno ridotto, affaticamento precoce se non si è abituati) e da che cosa dipende l'uso dei grassi: dall'intensità, non dal digiuno; flessibilità metabolica. Daniele non dice mai se a digiuno si dimagrisce di più.",
    didascalia: `Correre a digiuno fa dimagrire di più? Ecco cosa succede davvero al tuo organismo: il carburante che usi dipende dall'intensità.

A digiuno. Al mattino presto il corpo ha livelli di glicogeno ridotti e potrebbe non avere abbastanza energia disponibile, soprattutto se si corre a digiuno. Se non sei abituato, questo può portare a una sensazione di affaticamento precoce o a performance inferiori, soprattutto se cerchi intensità elevate.

I grassi. Nella camminata e nella corsa lenta il corpo dovrebbe usare soprattutto i grassi, la fonte di energia più abbondante e stabile. Mano a mano che l'intensità si alza passa sempre di più ai carboidrati.

Che cosa vuol dire per te:
- Allenarti nelle marce aerobiche aumenta la capacità del corpo di usare i grassi come fonte di energia primaria.
- Se lavori sulla forma fisica, più vai forte peggio è.
- La corsa brucia molte calorie, ma non è solo il bruciare calorie a essere potente: è come le bruci.
- Non vuol dire rinunciare ai carboidrati: vuol dire migliorare la flessibilità metabolica, cioè la capacità di cambiare marcia tra grassi e zuccheri senza crisi energetiche.

E dopo l'allenamento: idratati adeguatamente e pianifica un pasto equilibrato.

Tu corri a digiuno? Scrivilo nei commenti. ${CTA}

#correrenaturale #corsa #running #corsaadigiuno #energia`,
  },
  {
    id: "LC42-eta", fps: 30, frames: 210, tipo: "Mito da sfatare", giorno: "Lun Scientifico", fonte: "Longevità, YTCN 33, YTCN 31 e webinar del 17/11", cta: "PERCORSO",
    props: { bg: bg(42), lines: ["A 50 anni"], box: "è tardi per iniziare?", sub: "La corsa non ha|un'età di partenza", pos: "alto", tagY: 1532 },
    cover: { shiftY: -0.2, frame: 60, kicker: "Mito da sfatare", lines: ["A 50 anni", "è tardi per iniziare?"] },
    tema: "«Non c'è un limite di età»: non si smette di correre perché si invecchia, si invecchia perché si smette di correre; gli studi citati da Daniele (mitocondri, ippocampo sopra i 60 anni, tendini allenabili a vita), l'allieva tornata a correre a 70 anni e da dove cominciare. Daniele non dice mai «50 anni»: i suoi esempi sono a 60 e 70.",
    didascalia: `A 50 anni è tardi per iniziare? No: non c'è un limite di età.

Non si smette di correre perché si invecchia. Si invecchia perché si smette di correre, e perché si smette di muoversi. Il corpo può restare attivo e in salute molto più a lungo di quanto di solito gli permettiamo.

Che cosa dice la ricerca:
- Gli anziani che avevano mantenuto per anni un'attività di endurance avevano mitocondri paragonabili a quelli dei giovani.
- In adulti sopra i 60 anni, correre regolarmente per sei mesi può aumentare il volume dell'ippocampo, migliorando memoria e capacità cognitive.
- I tendini restano allenabili per tutta la vita, se rispetti i tempi biologici.

E l'esperienza: tra gli allievi di Correre Naturale c'è chi a 70 anni è tornata a correre e oggi prepara una mezza maratona.

Da dove partire:
1. Esci e cammina almeno 10 minuti respirando solo dal naso.
2. Se già cammini, inserisci qualche minuto di corsa facile. Se il naso non basta, torni a camminare.
3. Aumenta il carico gradualmente. Senza fretta e senza ascoltare l'ego.

Non farti dire che ormai sei da buttare via: hai davanti ancora tanto.

Mandalo a chi pensa che sia troppo tardi. ${CTA}

#correrenaturale #corsa #running #longevita #iniziareacorrere`,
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
