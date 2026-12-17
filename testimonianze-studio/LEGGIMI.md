# Testimonianze Studio — Correre Naturale®

Ogni giorno consegna un contenuto pronto (un set di stories o un carosello) costruito sulle testimonianze degli allievi. Solo caroselli e stories, mai reel.

```
scarica il foglio → sceglie le testimonianze → Claude scrive → controlli automatici → grafiche → consegna + notifica
```

## Cosa trovi ogni giorno
`Consegne/AAAA-MM-GG/`
- `carosello-01.png …` oppure `storia-01.png …` — le grafiche (1080×1350 o 1080×1920)
- `carosello.pptx` / `stories.pptx` — la versione modificabile, da aprire in Canva (testi, forme e foto sono elementi separati)
- `caption.txt` — caption pronta; sotto la riga di trattini c'è la CTA
- `scheda.md` — testimonianze usate (ID e nome), stato del consenso, perché sono state scelte, struttura problema → risultato, cose da fare prima di pubblicare
- `ERRORE.txt` — solo se qualcosa è andato storto (foglio non scaricato, nessuna testimonianza valida, scrittura bocciata dai controlli)

## Installazione sul PC (una volta)
1. Copia questa cartella in `Documenti\Testimonianze Studio`.
2. Crea il service account seguendo `GUIDA-SERVICE-ACCOUNT.md` e metti la chiave in `dati\service-account.json`.
3. Tasto destro su `installa.ps1` → «Esegui con PowerShell» (crea l'ambiente Python e le anteprime dei modelli).
4. Prova a mano: `.\.venv\Scripts\python.exe esegui.py`
5. Quando i modelli sono approvati: `attiva.ps1` (ogni giorno alle 10:00; se il PC è spento parte alla prima accensione). Per spegnere: `disattiva.ps1`.

Claude Code deve essere installato e avere fatto l'accesso con l'abbonamento (`claude` una volta nel terminale). Il programma non usa chiavi API: se sul PC esiste `ANTHROPIC_API_KEY`, la toglie dall'ambiente del comando.

## Comandi
```
python esegui.py                      contenuto di oggi
python esegui.py --data 2026-11-26    contenuto di un altro giorno (prova)
python esegui.py --senza-scarico      usa il testimonianze.csv già scaricato
python esegui.py --anteprime          rigenera le anteprime dei modelli (testi di esempio)
python -m unittest discover prove     prove delle regole
```
Rifare lo stesso giorno sostituisce la consegna e non «consuma» altre testimonianze.

## Regole applicate dal codice (non lasciate a Claude)
- Solo righe con Stato «Catalogato»; mai le righe con «Minorenne» nel Consenso; mai Consenso «No»; mai uso «Interno».
- Preferenza a Forza 4–5; si scende a Forza 3 solo se la leva del giorno è a corto.
- Nessun riuso prima di 90 giorni: vale il registro locale `dati/registro_utilizzi.csv` e anche la colonna «Ultimo utilizzo» del foglio.
- Consenso non confermato («Sì» assente): solo nome di battesimo e avviso in cima a `scheda.md`.
- «Da oscurare» compilato: nessun nome nel contenuto, e gli screenshot originali non si usano mai.
- Prima di arrivare a Claude il testo viene ripulito da cognomi, email, telefoni, link, menzioni.
- Citazioni: ogni citazione deve essere fatta solo di parole dell'originale, nello stesso ordine (si può tagliare, non riscrivere). Se non lo è, la risposta viene scartata.
- Salute: niente «guarisce», «cura», «risolve», «garantisce» in nessun punto; sui temi di salute niente frasi che suonano come promessa.
- Storytelling: problema → difficoltà → soluzione → risultato → CTA; il primo elemento non contiene inviti all'azione; stories max 6; caroselli 6–9 slide; parola chiave CORRO, PIANO, GUIDA o SCUOLA.
- Se la scrittura non supera i controlli si riprova (fino a 3 volte), poi `ERRORE.txt`.

## Calendario e configurazione (`config.json`)
- `calendario`: formato e leva/taglio di ogni giorno.
- `leve`: il foglio non ha una colonna con le leve; qui è scritto da quali colonne si ricava ogni leva.
- `stagioni`: i valori di «Stagione / aggancio» e il periodo in cui hanno la precedenza.
- `eventi.elenco`: gare con una data precisa; nei 21 giorni prima hanno la precedenza assoluta.
- `ora_esecuzione`, `selezione` (soglie), `cta`, `grafica.usa_foto`.

## Il formato grafico
Un formato solo, riconoscibile, qualunque sia il modello:
- **Copertina**: il problema nel titolo, con la parola chiave sotto l'evidenziatore, su foto in bicromia scura o su tinta del brand; sotto, la schermata del messaggio di chi l'ha vissuto.
- **Copertina audio**: se la testimonianza scelta ha un audio o un video tra gli allegati, al posto del messaggio c'è il lettore. La grafica è pronta: l'audio originale si monta sopra dopo. `scheda.md` dice quale file serve e dà il link al messaggio su Slack. L'audio sta sempre in prima pagina.
- **Slide interne**: barra di avanzamento in alto, tappa numerata, frase chiave delle citazioni in evidenza, freccia «continua» in basso.
- **Chiusura**: la parola chiave dentro una barra «commento» (nelle stories «Scrivimi in DM», con lo spazio per lo sticker).

| Carosello | Stories |
|---|---|
| `C-schermo` Schermata del messaggio | `S-schermo` Schermata del messaggio |
| `C-virgolette` Virgolette | `S-messaggio` Messaggio e risposta |
| `C-primadopo` Prima / Dopo | `S-virgolette` Virgolette |
| `C-percorso` Il percorso | `S-tappe` Tappe |
| `C-voci` Voci a confronto (solo storia unita) | `S-voci` Voci a confronto (solo storia unita) |

I modelli cambiano solo il modo di mostrare le citazioni nelle slide interne. Copertina e chiusura ruotano fra sei combinazioni (tre con foto, tre a tinta).
Rotazione: mai lo stesso modello dell'ultima uscita di quel formato, mai la stessa famiglia grafica del giorno prima.
Foto: solo quelle in `assets/foto` (nessun volto). Per usarne altre basta sostituire i file in quella cartella; con `grafica.usa_foto: false` le copertine restano a tinta piena.
Le schermate riportano le parole esatte dell'allievo ma sono ricomposte in stile brand: non sono gli screenshot originali.
Le anteprime in `anteprime/` usano testi di esempio inventati: servono solo a vedere l'impaginazione.

## Contenuto su richiesta
```
python esegui.py --id 1772532664 --formato carosello    un contenuto su una testimonianza precisa (cartella Consegne/AAAA-MM-GG-ID)
python serie.py evidenzia     aggiunge la frase in evidenza alle citazioni dei contenuti già scritti
python serie.py ridisegna     rifà PNG e PPTX di tutti i contenuti già scritti (serie e consegne)
```

## Dove sta cosa
- `esegui.py` — il flusso; `ts/dati.py` foglio e pulizia; `ts/selezione.py` regole, punteggio, registro, rotazione; `ts/scrittura.py` istruzioni per Claude; `ts/controlli.py` controlli; `ts/grafica.py` motore PNG + PPTX; `ts/modelli.py` gli 8 modelli; `ts/consegna.py` file di consegna e notifica.
- `dati/` (mai su GitHub): `testimonianze.csv`, `service-account.json`, `registro_utilizzi.csv`, `log.txt`.

## Serie «problemi» (`serie.py`)
Fuori dal calendario quotidiano: trova i problemi più ricorrenti nelle testimonianze e crea, per ognuno, un carosello e un set di stories con **il problema nel titolo di copertina** e le **schermate dei messaggi** (modelli `C-schermo` / `S-schermo`).
```
python serie.py analisi                                   raggruppa i problemi (dati/problemi.json)
python serie.py genera --quanti 12 --salta periodo-buio   contenuti in Serie-problemi/NN-problema/
python serie.py genera --solo 3                           rifà solo il problema n. 3
python serie.py ridisegna                                 rifà solo le grafiche dopo un ritocco ai modelli
```
- Valgono le stesse regole del flusso quotidiano; in più la copertina non può contenere nomi, numeri o risultati e deve avere una citazione breve.
- Ogni testimonianza entra in un solo contenuto e viene scritta nel registro: per 90 giorni il flusso quotidiano non la riusa.
- `python serie.py paure --quanti 9` fa la serie «Le paure dei runner»: le paure stanno in `paure.json` (si possono aggiungere o togliere). Valgono le testimonianze che raccontano la paura (lette da Claude) e quelle che la smentiscono con il loro risultato (colonne «Obiezione che smonta» e «Profilo allievo»); a nessun allievo viene attribuita una paura che non ha scritto. Escono solo caroselli, in `Serie-paure/`.
- `python serie.py audio --voci voci.json` fa caroselli con l'AUDIO in copertina: ogni voce indica la testimonianza con l'audio (obbligatoria, apre il carosello) e le testimonianze compagne sullo stesso tema. Per la copertina audio basta una frase breve dell'allievo. Escono in `Serie-audio/`.
- `--modello opus` usa un altro modello per `claude -p` quando quello predefinito ha finito il limite dell'abbonamento.
- I problemi che riguardano malattie sono esclusi dalla serie (restano utilizzabili solo come esperienza personale).
- Le schermate riportano le parole esatte dell'allievo ma sono ricomposte in stile brand: non sono gli screenshot originali.

## In prova: schermata originale e vocale (non ancora nel flusso quotidiano)
- `ts/schermate.py`: ricerca e copertura di nomi, numeri, email e foto profilo sugli screenshot originali (Claude Code legge l'immagine, i rettangoli sono «bruciati» nei pixel). Non è collegato a nessun modello: servirà se un giorno si useranno gli screenshot veri.
- `ts/vocale.py`: slide video (MP4) con l'audio originale, l'onda che avanza e le parole a tempo. Servono ffmpeg e `pip install -r requirements-audio.txt`. Le parole trascritte si correggono nel file `.parole.json` accanto al video.
- Per entrare nel flusso servono: accesso alla cartella Drive degli allegati (service account come Visualizzatore, «Google Drive API» abilitata) e la decisione sul consenso per voce e schermate.

## Format settimanali «VOCI VERE» e «IL TEMA» (`settimanale.py`)
Due format fissi, uno a settimana ciascuno, con gli SCREEN e gli AUDIO originali inseriti da Ross. Stile: le sue reference Pinterest (board «testimonianze») dentro la nuova identità del restyling di novembre 2026 (vedi `video-editing/brand/NUOVA-IDENTITA-2026-11.md`). I caroselli fatti prima del 17/12 (serie problemi, paure, audio) sono stati bocciati per grafica e copy: non vanno riproposti.
- **VOCI VERE**: testimonianze generiche, 5 a uscita. Sfondo verde sfumato con «VOCI / VERE» gigante inclinato e tagliato, adesivi con gli hashtag; copertina con lettore audio se c'è un audio utilizzabile.
- **IL TEMA**: testimonianze raggruppate per tema (`temi.json`: ginocchia, prima maratona, età, tempi, infortuni, da zero, ultra, crampi), 4 a uscita. Carta, titolo a blocco ripetuto tono su tono con la copia centrale a colori.
- Ogni slide ha il riquadro «INSERISCI LO SCREEN»; `riferimenti.md` e le note del PPTX dicono quale file prendere (scheda Allegati: nome file e link Drive), il link Slack, ID e riga del foglio e cosa oscurare.
- Il testo scritto da noi è fisso; sotto lo screen va la «Citazione chiave» solo se è parola per parola nel messaggio. Accanto al nome solo la gara (mai note private della colonna «Evento / Contesto»).
- Servono `dati/testimonianze.csv` e `dati/allegati.csv`. `--registra` scrive le testimonianze usate nel registro dei 90 giorni (da usare quando le uscite vengono pubblicate). `--esempio screen.png` mette uno screen di prova nei riquadri.
- Nel PPTX la scritta a mano è «Biro Script Plus» (il font del brand in Canva); nei PNG è Reenie Beanie.
```
python settimanale.py --uscite 0            # TUTTE le uscite possibili (17/12: 12 VOCI VERE + 28 IL TEMA, 172 testimonianze)
python settimanale.py --uscite 4            # 4 uscite per format
python settimanale.py --uscite 2 --da 5     # uscite 5 e 6
```
- Con `--uscite 0` i temi girano a rotazione finché un tema ha almeno 3 testimonianze libere; le restanti vanno nelle VOCI VERE. Ogni testimonianza entra in una sola uscita e nessuna uscita ha due messaggi della stessa persona.
- Nei riferimenti le testimonianze di salute sono segnate «Tema salute» (racconto personale, da rileggere).
