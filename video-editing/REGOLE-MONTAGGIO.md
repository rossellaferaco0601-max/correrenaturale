# REGOLE DI MONTAGGIO — Reel Correre Naturale®

Da leggere prima di ogni montaggio. Ogni correzione ricevuta va aggiunta in fondo con la data.

## Regole base (brief del 2026-11-03)

### Contenuto
- Ogni reel si capisce da solo: un'idea sola, inizio forte, chiusura con un pensiero completo.
- Mai tagliare una frase a metà.
- Numeri e dati solo se li dice Daniele. Non inventare nulla.

### Hook (primi 3 s)
- Copertina animata stile "Parliamo di…", non una semplice scritta.
- Max 7-8 parole, UNA sola parola evidenziata.
- Hook verbale + scritto + visivo insieme (molti guardano senza audio).

### Volto e inquadratura
- 9:16, 1080×1920, 30 fps.
- Per ogni pezzo: Volto (crop), Intero (grafiche originali da non tagliare) o Diviso.
- Sticker, emoji, schede, scritte MAI sul volto: trovare prima la zona del volto, grafiche sopra/sotto.
- Parole a comparsa/titoloni sul volto solo per max 1,5 s.

### Sottotitoli e parole chiave
- Sottotitoli sempre presenti, sincronizzati, corretti a mano (termini tecnici della corsa).
- Evidenziate le parole di senso: numeri, errori, parti del corpo, risultati.
- Alcune parole chiave compaiono GRANDI a comparsa: in quel momento sottotitoli nascosti.

### Audio e tagli
- Controllare ogni punto di taglio: niente parole doppie o mozzate. Whisper è in ritardo di 0,1-0,3 s → aggiustare di 0,1 s alla volta.
- Togliere silenzi e respiri lunghi, mantenendo ritmo nelle pause.
- SFX: max 1 ogni 7 s, solo 1-2 momenti chiave per reel, niente whoosh sull'hook, volume 0,5-0,6.
- Musica (se presente) in ducking sotto la voce.

### Dinamismo
- Un elemento visivo ogni 3-4 s, sincronizzato con la parola giusta.
- Alternare punch-in, parola a comparsa, scheda, emoji, B-roll.
- Mai due grafiche grandi nello stesso momento.

### CTA finale
- Schermata finale di 4 s DOPO la fine del video.
- Una sola parola chiave da scrivere in DM (CORRO, PIANO, GUIDA, SCUOLA).

### Brand
- Verde #49762E, azzurro #B8D7EA, crema #F4F1E5. Font Blinker.
- Logo mai ruotato, deformato o azzurro.
- Niente watermark di altre app/piattaforme. La reference non va mai inserita nel reel.

### Consegna
- MP4 1080×1920, copertina con volto libero, didascalia (tema → approfondimento non detto nel video → conclusione → CTA con parola chiave → pochi hashtag; niente engagement bait), checklist ✓.
- Prima di consegnare: estrarre e controllare 6-8 fotogrammi (volto libero, sottotitoli leggibili, colori brand).

## Note tecniche (scoperte durante il montaggio, non sono correzioni)
- 2026-11-03 — Le schede grafiche del video YouTube a volte riportano numeri diversi dal parlato (es. 58 vs «60», ~23 vs «20 anni»): in quei punti sostituire l'immagine con B-roll e rifare la scheda col numero detto.
- 2026-11-03 — Nel sorgente ci sono animazioni che imitano altre piattaforme (barra di ricerca "Search" stile Google, popup "Subscribe" di YouTube): mai usarle, coprire con B-roll.
- 2026-11-03 — Whisper sbaglia gli attacchi anche di 0,4 s: ogni taglio va agganciato al silenzio reale (RMS) e poi verificato ritrascrivendo il reel montato (scripts/qa_audio.py).
- 2026-11-03 — Pipeline: scripts/build.py (montaggio), scripts/qa_audio.py (tagli), scripts/qa_frames.py (fotogrammi + volto), scripts/make_covers.py (copertine).

- 2026-11-04 — Video «YTCN 38» (correre con meno fatica): un'unica inquadratura fissa in esterna, 4K 29,97 fps, senza schede né B-roll. Pipeline dedicata: scripts/reels_ytcn38.py (definizione dei 9 reel), scripts/ytcn38_build.py (progetti ReelStudio), scripts/ytcn38_qa.py (ritrascrizione + fotogrammi), scripts/ytcn38_covers.py, scripts/ytcn38_didascalie.py. Sorgente in ReelStudio/progetti/cn-ytcn38-src (hardlink al file in Download).
- 2026-11-04 — Stile preso dai reel già pubblicati su @correrenaturale (cartella «Reel CN già pubblicati»): Daniele a tutto schermo, sottotitoli maiuscoli bianchi con la parola detta in verde lime #95FF00, handle @correrenaturale in alto a destra, nessun riquadro; hook come scritta animata sopra Daniele (hook.style «boxed», visibile dal primo fotogramma) invece della copertina piena «Parliamo di…»; basta mettere hook.style «talk» per tornare alla copertina.
- 2026-11-04 — Volto molto in alto nel sorgente (capelli vicini al bordo): zona volto y 0,06-0,42, sottotitoli a y 0,80, parole a comparsa spostate al petto (tf.y 0,30).
- 2026-11-04 — Il video YouTube originale contiene già dei jump cut (33 in 7:46): dentro un pezzo apparirebbero come salti di posa. Il builder li rileva (framediff > 18 sul proxy) e divide il pezzo lì con `blend`, così la dissolvenza di 5 fotogrammi copre anche quelli.

## Correzioni ricevute
<!-- formato: - AAAA-MM-GG — regola -->
- 2026-11-03 — Se un dato (numero, parola) compare in una scheda/animazione, NON va ripetuto nei sottotitoli in quello stesso momento: togliere quelle parole dai sottotitoli (o nasconderli) finché la scheda è a schermo.
- 2026-11-03 — Reel troppo statici/noiosi: servono animazioni, effetti e montaggio molto più coinvolgenti (vedi reference "WhatsApp Video 2026-11-03 at 01.34.11 (1).mp4"). Tagli e struttura invece vanno bene.
- 2026-11-03 · Daniele sempre **a fuoco e in alta definizione**: usare il sorgente 4K (`video4k.mp4`, ricavato da `originale.webm`), non la copia 1080p. Niente sfocature su di lui.
- 2026-11-03 · **Pochi B-roll**: mai stock di altre persone come riempitivo. Dove il sorgente ha schede: riprese di Daniele da altri suoi video, suoi fermi immagine nitidi, o scene grafiche con Daniele in finestra. Riprese con la bocca che parla solo se il labiale non si legge.
- 2026-11-03 · **Transizioni fluide**: niente flash, zoom-through, glitch o salti di zoom tra i tagli. Dissolvenza di 5 fotogrammi tra i pezzi (`style.cutBlend`), B-roll in dissolvenza, `cutZoom` spento.
- 2026-11-03 · Reel pubblicati in sequenza: **ogni reel ha animazioni firma diverse** (glass widget, documentary, orbit, bento, prompt bar, jiggle delete, swipe, gravity drop…). Ogni reel ha la sua parola da commentare per il coaching.

- 2026-11-05 — Vlog del workshop (v1 vista da Ross): **niente icona Instagram** in alto, al suo posto il **logo Correre Naturale**; **niente musica**;
  montaggio **stile vlog dinamico** con sticker (forme e pillole brand, niente emoji), **foto della cartella come polaroid**, **orario e attività in evidenza**
  (non pillole piccole), **etichette che spiegano** cosa si vede, sottotitoli anche nelle parti di video; **spazio tra le parole dei sottotitoli non troppo largo**;
  **migliorare la qualità del girato** e correggere i bagliori di luce; hook iniziale «Ti portiamo in una giornata di workshop con Correre Naturale»;
  usare gli effetti caricati (skill `effects`, effetti ReelStudio) e grafiche motion per movimentare. Font e colori sempre del brand.

- 2026-11-05 — **Sottotitoli sempre presenti e precisi**, anche quando una parola o una frase viene animata a schermo (kinetic, palco, titolo
  dietro la persona): c'è chi legge solo i sottotitoli. Vale per tutti i reel futuri. Sostituisce la regola del 3/11 «nascondere i sottotitoli quando
  una scheda mostra lo stesso dato» (i numeri in scheda restano, ma il sottotitolo non si toglie).
- 2026-11-05 — Vlog: foto in polaroid solo se ci sono persone; hook iniziale con **effetto macchina da scrivere** e il suono dei tasti.

## Note tecniche 5/11/2026 — stile «reference» (Y9 v2) e nuovi strumenti
- **Scontorno di Daniele sul PC**: `scripts/rvm_cutout.py <video> <cartella> a-b …` (RobustVideoMatting ONNX in `ReelStudio/tools/rvm`, ¼ s a fotogramma senza GPU, bordi e capelli puliti). Scrive i PNG in `progetti/cn-ytcn38-src/scontorni/<secondi×30>.png`, lo stesso formato dell'effetto «scritta dietro la persona» della dashboard (che usava MediaPipe a 720 px). Scontornare solo i tratti in cui serve (2-4 s l'uno).
- **Titolo dietro la persona** (`behindTitle`): riga piccola in corsivo serif («Sono», «ed è», «con») + parola gigante in lime che passa dietro Daniele. Va in alto (y 0,07) così il volto copre solo la base delle lettere, come «ABDUL» nel reel di zeeuiux; a metà altezza la testa nasconde tutto. L'handle @correrenaturale si spegne mentre il titolo occupa la parte alta. Chi registra la clip di presentazione deve lasciare aria sopra la testa (testa a ⅓ dall'alto).
- Altri effetti stile reference in `src/remotion/effects_cn3.tsx`: `rolePill` (FONDATORE · di Correre Naturale®), `kinetic` (parole grandi una alla volta o che si accumulano, max 2 righe), `togglePills` (pillole nere con levetta lime), `stageCard` (palco crema con titolo evidenziato in lime, grafico che cresce e Daniele in finestrella). Niente effetti sonori anche se il reference li usa.
- **Voce di Daniele clonata** (Chatterbox multilingue, MIT, gira sul PC): `ReelStudio/tools/venv_tts/Scripts/python.exe scripts/voce_test.py <riferimento.wav> <out.wav> "<testo>"`. Riferimento pulito: `work/voce/ref_daniele.wav`. Genera spesso una coda spuria («Grazie»): tagliare al primo silenzio (`silencedetect`). Usarla solo con il consenso di Daniele; nel reel va dichiarata come voce fuori campo della CTA.
- `audio.voiceovers` nel project.json: `[{src, at, dur, volume}]`; la musica scende a metà sotto la voce. La CTA coaching ha ora il bottone «Pubblica» che diventa «✓ Pubblicato» con coriandoli.
- `scripts/rs_render.js` ora passa gli scontorni al render (prima li ignorava: la scritta dietro la persona usciva davanti).
- 2026-11-05 — Y9 v2: **niente clip di presentazione** («Sono Daniele Vecchioni…») e **niente voce clonata** sulla CTA. **Suoni sì** sugli effetti (whoosh, click, pop, impatto, swish; volume 0,45) e nella CTA (tastiera, invio, coriandoli, notifica, successo): la regola «niente effetti sonori» del 3/11 non vale per i reel in stile reference. CTA coaching più animata e interattiva: dito che tocca, commento che si pubblica con coriandoli, notifica DM che arriva, cuoricini, aeroplanino, bottone «+ Segui → ✓ Segui già».
- 2026-11-05 — Bug corretto in `Reel.tsx` (CTA coaching, variante «video»): il clip di Daniele che corre non era dentro una `Sequence`, quindi partiva da `from` + i secondi già trascorsi nel reel (oltre la fine del file → nero; nei reel v1 Y3, Y6 e Y9 la CTA mostrava un punto a caso del clip o il nero: vanno ri-renderizzati). Ora parte esattamente da `cta.video.from`. Nuovo prop facoltativo `cta.overlay` (CSS) per regolare la velatura sopra il clip.

## Note tecniche 5/11/2026 — vlog del workshop dal vivo (materiale da telefono, più clip)
- Materiale dell'evento del 24/10 in `input/evento/` (36 clip iPhone verticali + foto, dal telefono di Paola); inventario in `PROPOSTE-VLOG-evento.md`.
  Le clip con audio spaziale Apple (`apac`: 0600, 0621, 0625, 0626) non si decodificano con ffmpeg: solo B-roll muto.
- **Pipeline C (più sorgenti)**: `scripts/vlog_master.py` normalizza i pezzi scelti (1080×1920, 30 fps, parlato a −16 LUFS, ambiente a −24) e li concatena
  in un master unico; `scripts/vlog_build.py` scrive il progetto ReelStudio `cn-vlog_workshop` (un cut per pezzo con dissolvenza di 5 fotogrammi,
  parole rimappate sul master, effetti ancorati alle parole, CTA coaching con clip dal master); render con `scripts/rs_render.js`; controlli con
  `scripts/vlog_qa.py audio|frames`; copertina con `scripts/vlog_cover.py`.
- Whisper large-v3 su una clip di 6 minuti con `condition_on_previous_text=True` si è bloccato: trascrivere solo i tratti che servono con
  `scripts/transcribe_ranges.py` (VAD, senza condizionamento). Attenzione ai processi di trascrizione in background che sovrascrivono i `_words.json`.
- Ross (5/11): consenso di Daniela e liberatorie ricevuti; musica a scelta mia (`acustica-calma`); solo materiale della cartella; nome «Workshop Correre Naturale».
  La chiusura di Daniele a camera non esiste: usata la sua frase al gruppo in IMG_0650 (133-143 s).

- **5/11/2026 (tecnica, dalla verifica dei finali)** — Whisper chiude le parole 0,05-0,15 s prima del vero: la fine dell'ultimo pezzo di ogni reel va misurata sull'inviluppo audio del sorgente (RMS a 20 ms) e fissata a mano (`tail_end`), non calcolata dalle parole. Mai più di 2 render Remotion in parallelo: con 3 il proxy del 4K va in timeout e può uscire un fotogramma nero singolo su un taglio (controllo `scripts/qa_black.py`).

- **5/11/2026 (Ross)** — Il volto di Daniele deve essere SEMPRE libero: nessuna animazione, box, card, titolo o parola sopra il viso, in nessun fotogramma. Misurare la zona del volto prima di piazzare qualsiasi grafica (sopra la testa o sotto il mento, con margine) e ricontrollare i fotogrammi dove Daniele si muove.
- 2026-11-05 — `Reel.tsx`: con `style.captions.alwaysOn: true` i sottotitoli non vengono più nascosti sotto kinetic/stageCard/behindTitle e non vengono
  tolte le parole già mostrate nelle grafiche (regola «sottotitoli sempre presenti»). Backup in `Reel.tsx.bak-20261105-vlog`. L'hook `typewriter` usa il font
  del brand se `hook.font` è impostato. Vlog v2: `scripts/vlog_build2.py` (capitoli, polaroid da `vlog_polaroid.py`, effetti skill via `fxClip`).

- **2026-11-05 sera (Ross, correzioni sul vlog v2 → v3)** — «Non si vede niente»: le clip iPhone sono **HDR (HLG / Dolby Vision, 10 bit, BT.2020)**:
  senza tone mapping escono piatte e scure. Da ora ogni sorgente HDR passa dal `TONEMAP` di `scripts/vlog_master.py` (Hable → BT.709) prima di qualsiasi
  correzione; controllare `ffprobe … color_transfer` su ogni materiale nuovo, anche per copertine e fotogrammi. Altre regole ricevute:
  logo **circolare** in alto a destra su un disco a contrasto (crema) se serve; hook più lungo e più grande, su righe separate con le parole chiave
  (WORKSHOP, CORRERE NATURALE) grandi; sticker «la sera prima» grande; **sottotitoli senza sovrapposizioni** (parola attiva poco ingrandita,
  `wordGap` 0,3, font Blinker anche nei sottotitoli); **tagli larghi** (0,25 s prima / 0,35 s dopo la parola, ridotti solo se c'è una parola vicina) e
  nessuna parola mozzata; orari con **cifre tonde** (9:30, 10:00, 12:30, 16:00…); didascalie delle polaroid in **maiuscolo** («LA SQUADRA»);
  programma della giornata **prima** del check-in; più girato su piedi e postura con targhette brevi; **data e luogo** sì (24 ottobre · Vicenza);
  CTA più lunga (10 s) con testi più grandi e leggibili; usare anche il materiale della pagina del sito (video Vimeo delle testimonianze), tagliando
  frasi di senso compiuto, anche se il video si allunga. Patch in ReelStudio: `hook.lines` per il typewriter a righe, `cta.textScale/titleTop/subTop/noteTop`,
  `captions.activeBase/activeScale`, `stageCard.kickerFont: "brand"`. Script: `scripts/vlog_build3.py`.
- **2026-11-05 notte (Ross, correzioni sul vlog v3)** — Le «parole tagliate» erano tutte a fine frase, dove chi parla attacca subito la parola dopo:
  Whisper chiude le parole 0,05-0,15 s in anticipo e un taglio secco sull'ambiente fa sentire la parola troncata anche quando è intera. Regola:
  **ogni pezzo parlato ha una dissolvenza audio** (0,12 s in entrata, 0,28 s in uscita) e il margine finale entra di proposito ~0,3 s nella parola
  successiva, che sfuma; quando una frase deve chiudere il reel, coda più lunga (0,9 s) con fade di 0,5 s prima della CTA. Verifica: ritrascrizione +
  inviluppo RMS sui tagli. Altre: gli effetti della skill `effects` vanno resi sul pezzo **già corretto** (tone mapping), altrimenti l'effetto porta
  dentro il girato scuro; freccia/etichette brevi (≤1,5 s) quando indicano una cosa sola; capitolo 12:30 = «ANALISI TECNICA DELLA CORSA»;
  «Programma della giornata»; via le testimonianze del sito dal vlog (erano del percorso online).
- **2026-11-05 notte — CAUSA VERA delle parole tagliate nel vlog (v1, v2, v3)**: il master era fatto con `ffmpeg -f concat -c copy` di pezzi H.264+AAC;
  ogni pezzo porta ~25 ms di priming AAC che il concat in copia non toglie, quindi audio E video del master slittavano in avanti di ~25 ms a pezzo
  (mezzo secondo dopo 30 pezzi) rispetto ai tempi calcolati (n fotogrammi / 30): ogni taglio in ReelStudio cadeva mezzo secondo prima della vera fine
  del pezzo e mozzava l'ultima parola. Misurato con la cross-correlazione tra audio del pezzo e audio del master (`ritardo +230 … +545 ms`).
  Ora `vlog_master.build_master` scrive `duration n/FPS` per ogni file nella lista del concat (timestamp video esatti) e ricostruisce l'audio come
  un unico flusso PCM a lunghezza esatta per pezzo, codificato una volta sola: scarto 0 ms. **Regola: dopo ogni master, verificare che la durata del
  file sia uguale alla somma n/FPS e che la cross-correlazione audio dia 0 ms** (lo fa il controllo in `vlog_build3.py`/QA). Le dissolvenze audio
  sui pezzi parlati restano comunque (tagli morbidi).

### 6/11/2026 — revisione marketing (Paola) e Ross
- Sottotitoli: spazio tra le parole più compatto (come il reference); le parole mostrate grandi nelle grafiche devono
  comunque comparire nei sottotitoli (c'è chi legge solo quelli); mai frasi mozze; i sottotitoli non devono mai
  sovrapporsi a box o widget (spostare il widget, non il sottotitolo sul volto).
- Volto di Daniele sempre libero: nessun box, scheda o animazione sopra, in nessun fotogramma (ribadito).
- Logo: via l'icona Instagram sopra l'handle; usare il logo circolare del brand (`assets/brand`, variante circolare).
- Stacchi di camera: non devono sembrare errori di montaggio (punch-in alternato sugli stacchi, tagli ricontrollati).
- Hook visivo: partire subito forte e diretto nei primissimi secondi.
- **2026-11-06 (Ross, condensato)** — Reference «a day in my life» (17 s) + il suo progetto CapCut (timeline dei testi). Due versioni bocciate:
  v1 «si è perso completamente il ritmo della reference», v2 «la struttura deve essere questa, devi replicare applicando le cose del brand,
  la prima parte deve essere così, poi magari allunghi». Quindi, quando Ross dà una reference, **misurarla** (ffmpeg: scene detection, inviluppo
  audio, contact sheet a 4 fps; se c'è la timeline del progetto, leggere lì le durate dei testi) e **replicare lo schema esatto**, non solo lo stile:
  titolo impilato su 5 righe con l'ultima parola che cambia font 9 volte in 1,5 s e 9 inquadrature da 5 fotogrammi sotto; poi etichette piccole
  e centrate (crema, ~1 s, 0,2 s di vuoto tra l'una e l'altra), stacco secco ogni 34 fotogrammi, nessun parlato nella prima parte.
  I tratti parlati, dopo, devono avere senso (frasi intere) ma brevi; se la frase intera è lunga (Daniela, 5 s) scena muta con etichetta.
  Il logo va **sempre scontornato** (logo circolare bianco con ombra morbida, non su disco). La sessione del pomeriggio è «postura piedi e squat».
  Niente musica (scelta di Ross): i B-roll in cui si sente parlare vanno **muti**. Etichette al centro esatto finivano sui volti: y 0,585.
  L'effetto `obj` ha ombre `morbida / dura / bagliore`, animazioni `inA/outA` anche `none`; ReelStudio carica Blinker nei pesi 400/600/700/800.
  v3 → v4 (Ross, 6/11 sera): il logo PNG scontornato con `shadow` di `obj` sembra su un cartiglio (box-shadow rettangolare) → ombra cotta nel PNG
  e `shadow "no"`; sotto il titolo velo del **verde del brand** (non scuro), «con Correre Naturale» grande; i cambi di stile dell'ultima parola
  devono essere **molti** e negli stili della reference (serif, corsivi, script, condensati: i font di `FONT_FILES`), non solo pesi di Blinker;
  niente inquadrature della sola location; le targhette orario+descrizione in **box verde con testo bianco** che abbraccia il testo (w calcolata
  dal numero di lettere: `obj` con `bg` riempie tutta la `w`).
  7/11 (Ross: «puoi metterci suoni e musica che sono nella reference?»): la musica di una reference Instagram è quasi sempre una canzone con diritti
  (qui «Shankar-Ehsaan-Loy, Benny Dayal»): mai estrarla dalla registrazione; dirlo a Ross e proporre la stessa traccia dalla libreria audio di Instagram
  alla pubblicazione. Nel file: musica libera di ReelStudio con il bpm giusto, tagliata sul primo colpo e ritmata (`atempo`) così che una battuta
  cada esattamente su un numero intero di fotogrammi, stacchi su multipli di battuta e B-roll dopo il parlato «agganciato» alla battuta seguente.
  Script: `scripts/vlog_build60.py`, progetto `cn-vlog_workshop60`.

### 6/11/2026 pomeriggio — seconda revisione di Ross (dopo la consegna)
- **Toccare solo i punti elencati**: ogni altra cosa resta com'è (niente «miglioramenti» non richiesti).
- Sottotitoli ancora troppo distanti: spazio tra le parole 0,26 em con parola detta ingrandita al massimo del 7 %
  (`wordGap 0.26, activeBase 1.03, activeScale 0.04`). A 0,2 em la parola ingrandita toccava la vicina: controllare sempre
  un fotogramma con una parola lunga evidenziata (es. «SALUTE METABOLICA»).
- Stacchi tra due inquadrature diverse (Y1 0:15, Y2 0:07): **taglio netto**, non dissolvenza (la dissolvenza tra due
  posizioni diverse del volto sembra un errore di montaggio). Nel builder `hard_cuts`, nel project `cut.hard`.
- **Niente logo** in alto a destra in nessun reel (video più pulito). Nei reel resta solo il logo in copertina e nella CTA.
- Le glass box devono stare «un po' più distanti» dai sottotitoli: ridurle (prop `scale`, origine in alto) piuttosto che alzarle sul mento.
- CTA: sempre almeno 7 s; testo «percorsi di coaching **personalizzato**» (non «personalizzati»).
- Y2: la lancetta dello specchietto si muove prima nella zona delle basse intensità, poi sale.
- Y4: la parola è **«scorte» metaboliche** (Ross), non «scorie»: tolta la correzione a Whisper.
- Frasi da evidenziare «in alto» (Y4 «a parità di sforzo», Y6 «l'ascolto del tuo corpo», Y9 v2 «ed è la costanza»): misurare la testa
  sugli scontorni (`alpha` dei PNG) e tenere il testo **tutto sopra la testa**, anche a costo di farlo più piccolo; un titolo dietro
  la testa a metà non si legge.
- Y6: icone (SVG) di orologio, cardiofrequenzimetro e tabelle che si cancellano, come nella prima versione; Y8: un pittogramma
  per ognuna delle 5 strategie, nello stesso stile di bici e nuoto, sotto la scheda del capitolo (mai sovrapposti).
- Y7: l'infinito deve chiudersi (era un errore di lunghezza del tratto).
- **2026-11-07 (Ross, condensato con brano)** — «Usa questo audio [Jalen Ngonda, *If You Don't Want My Love*], il video deve durare 1 minuto al
  massimo, usa le riprese migliori, togli ogni altro tipo di audio o suono». Quindi: quando Ross dà un brano, nel reel c'è **solo quello** (clip mute,
  niente pop, niente sfx, niente parlato), durata totale con la CTA sotto il minuto, più inquadrature scelte sui fogli di fotogrammi di tutte le clip
  (`scripts/clip_sheets.py` → `work/evento/clipsheets`).
  Tecnica: il tempo di una band dal vivo oscilla (qui 121-125 bpm, scarti fino a 250 ms da una griglia fissa) → misurare i colpi con librosa
  (venv `ReelStudio/tools/venv_tts`: `scripts/beat_analysis.py`, `beat_check.py` per verificare la fase, `song_sections.py` per la struttura) e agganciare
  ogni stacco al colpo misurato (`cut_frames` in `vlog_build60s.py`), non a una cadenza in fotogrammi; i colpi di librosa stanno ~15 ms dopo l'attacco.
  Per trovare il ritornello: trascrivere il testo con Whisper e cercare le righe che si ripetono. La prima versione partiva dalla levata del
  ritornello: Ross, «doveva partire dall'inizio, non dal ritornello» → **il brano parte dall'inizio del file**, se non detto altrimenti; scegliere il
  colpo della CTA in modo che il reel finisca su una frase forte (qui il primo ritornello, 56-60 s) e stia nel minuto. Il brano si decodifica in WAV e si
  monta dopo con ffmpeg sul render muto (`vlog_mix60s.py`): livello −14 LUFS, dissolvenza 2 s; così il volume è costante (il renderer alza la musica
  ×1,8 sui B-roll e ×2,2 sulla CTA).
  Master: con `-shortest` + `loudnorm` i pezzi uscivano di 1-2 fotogrammi più corti (gli stacchi slittavano dalla battuta) → via `-shortest`, `apad`,
  `setpts=PTS-STARTPTS` prima di `fps`, `tpad` di sicurezza; le velocità vanno date come rapporto esatto fotogrammi sorgente/uscita.

- **2026-11-07 notte (Ross, condensato con brano, seconda correzione)**: «è quasi perfetto»; la raffica del titolo con il cambio di font di
  «workshop» deve durare di più, «fino a 0:06-0:07 della canzone» (era 2 s) → 14 colpi (7,1 s), 28 inquadrature da mezzo colpo e un cambio di
  stile per inquadratura; **CTA più leggibile e un po' più lunga** → 8 s, testi al 135 %, frasi corte su una riga, fondo più scuro; **la musica
  deve sfumare meglio sul finale** → dissolvenza 5 s con curva a S (`afade curve=hsin`), non 2 s lineari; **le targhette devono essere più
  leggibili** → 84 px, le lunghe su due righe, box più larga; **«rispetta sempre gli spazi di visione di Instagram»** → tutto ciò che va letto
  sta sopra i ~1500 px (didascalia) e a sinistra della colonna delle icone (x > 950 da ~1150 px in giù): targhette con il centro a y 0,54, nella
  CTA icone e «Segui» alzati (`iconsTop`/`followTop` in `Reel.tsx`). Per restare nel minuto con raffica e CTA più lunghe si tolgono inquadrature
  deboli, non si accorcia il ritmo (uno stacco ogni due colpi resta).
- **2026-11-07 notte (Ross, condensato con brano, terza correzione)**: «devi seguire il ritmo della musica»: l'intro con il titolo a 7 s «dura troppo,
  massimo a 5 secondi deve arrivare» → raffica = due battute intere (8 colpi, 4,2 s), finisce sul primo colpo della terza battuta; «alcuni cambi
  di box con le scritte sono troppo veloci, come nel caso di Daniela» → **nessuna targhetta sotto i 2 stacchi (≈2 s)**; «il tasto Segui alla
  fine si sovrappone agli altri» → nella CTA lasciare almeno 40 px tra le etichette delle icone e il bottone (icone a 1120, Segui a 1400).
  Ross vuole l'elenco dei titoli delle targhette per correggerli lui: proporli sempre in chat prima del render.
- **2026-11-07 (Oscar via Ross, vlog lungo v4)**: feedback di Oscar sul vlog v3b: «voce di Daniele fin dall'inizio, già dai primissimi secondi»;
  «musica ancora troppo alta, la abbasserei per dare risalto alla voce»; «troppi suoni, ne ridurrei il numero»; «togliere l'ombra quadrata in
  alto a destra sul logo, lasciare solo il logo tondo». Ross: «esegui tutte queste modifiche e metti la stessa musica del video corto» (Jalen
  Ngonda). Applicato: voce fuori campo di Daniele sotto l'hook (frase del selfie, sottotitolata); brano del condensato come letto a volume basso
  (0,11, ducking sotto il parlato), allungato oltre la sua durata con una giunta sui colpi misurati (`scripts/vlog_music_bed`: non si lascia
  ripartire il brano da capo nella CTA); effetti sonori solo sugli elementi firma (capitoli, polaroid, timbro, dato 170-180) e CTA con 4 suoni
  (`cta.sfxLite`); le ombre delle immagini in ReelStudio sono box-shadow **quadrate**: sui PNG scontornati/tondi usare sempre `shadow="no"`
  (o l'ombra cotta nel PNG). Oscar ha notato anche «una parola di troppo alla fine di qualche frase», ma «può andare bene così»: non toccato.

> Copia sincronizzata con l'originale del PC (`reel_progetti\correre_naturale\REGOLE-MONTAGGIO.md`, stato 7/11/2026 ore 10). Da qui in poi: aggiunte fatte nel motore cloud.

## Regole in memoria (non nel file originale, dalle note di sessione)
- **Hook SVG bocciati** (6/11): niente tachimetri, sagome o badge disegnati; mostrare un fotogramma e aspettare l'ok («disastro degli hook animati»).
- **Niente emoji** come icone o animazioni: SVG o forme del brand.
- **Metodo di lavoro**: per un montaggio nuovo prima il piano in chat, poi il via. Un reel alla volta, niente render in parallelo che caricano la macchina.

### 7/11/2026 pomeriggio — reel YTCN 51 (respirazione), feedback di Ross sul reel 1 v1 (motore cloud)
- **Niente logo nei reel** (ribadito; resta solo in copertina).
- **Transizioni fluide tra i tagli: mai lampi neri.** Causa nella v1: dissolvenze fatte in Remotion tra due `OffthreadVideo` del sorgente 4K (frame non pronti sul cambio). Regola: costruire prima il **master** dei pezzi con FFmpeg (ritaglio 9:16, punch-in, `xfade`/`acrossfade` di 5 fotogrammi, audio PCM unico), poi Remotion legge un solo file continuo e aggiunge solo grafica e CTA.
- **Le parole in evidenza devono seguire sottotitoli e audio**: in lime SOLO la parola che Daniele sta dicendo in quel momento (nessuna parola colorata «fissa» sulla pagina); parole a comparsa e grafiche agganciate al tempo della parola detta (non a secondi stimati); compensare il ritardo di Whisper (−0,08 s).
- **Più animazioni: 3D, modelli, simulazioni**, usando tutti gli strumenti installati (Three.js/@remotion/three, Blender, GSAP, @remotion/paths, noise, motion-blur): es. onda del respiro che si scompone e si calma, sfera 3D che si gonfia con timer inspira/espira, contagiri 3D delle «marce», ECG del cuore in gola, impronte 3-4 passi, barre della capacità aerobica, testi 3D estrusi resi in Blender.
- **Volto di Daniele sempre libero e nessuna sovrapposizione tra elementi**: zone fisse (volto 0-0,45 · grafiche 0,47-0,74 · sottotitoli 0,76-0,86), un solo elemento alla volta nella zona grafiche, controllo automatico (script) che blocca il render se due elementi si sovrappongono nel tempo o se un elemento esce dalla sua zona.
- Punch-in: origine dello zoom più bassa (35 % dell'altezza) così la testa non tocca il bordo superiore.
- **2026-11-07 (Ross, reel 1 v2 YTCN 51 → ok)**: le glass box con testo erano poco leggibili → **contrasto alto**: fondo inchiostro quasi pieno (0,9), titolo lime, testo bianco più grande (52 px), bordo sinistro lime; box un po' più larghe (margine 60 px) ma sempre dentro i margini e sotto il volto. Vale per tutti i pannelli (widget, onda, ECG, sfera, barre).
- **2026-11-07 sera (tecnica, reel YTCN 51)**: quando un reel inizia a metà di un tratto parlato, l'inizio va messo **dopo la fine (Whisper) dell'ultima parola della frase precedente + 0,05 s** e verificato ritrascrivendo il primo secondo del master (R6 partiva con «affanno», R8 con «quasi meditativo»). Sottotitoli: oltre alle 3 parole, massimo ~22 caratteri per pagina, così restano su una riga.
- Consegna YTCN 51 (8 reel): `video-engine/out/ytcn51/consegna/` → `R1-fiatone_v3`, `R2-naso_v3`, `R3-bocca_v3`, `R4-piano_v3`, `R5-esercizio1_v3`, `R6-breathhold_v4`, `R7-ritmica_v3`, `R8-dialogo_v4` (+ `_copertina.jpg`, `_didascalia.txt`, `_anteprima.mp4`).
- **2026-11-08 (kit importato dal PC)**: regole e brand kit sincronizzati con l'originale di ReelStudio. Dal manuale del marchio: logo mai con ombre né effetti, area di rispetto pari alla maiuscola di «CORRERE», azzurro e crema solo come accenti. Dove Ross ha deciso diversamente (logo circolare con ombra morbida cotta nel PNG nel vlog; niente logo nei reel) vale la decisione di Ross. Catalogo effetti ReelStudio e schema project.json: `video-engine/reelstudio/CLAUDE.md`.

- **2026-11-08 (Ross, feedback YTCN 51 v3/v4)**: «ci sono parole che saltano ai tagli, le transizioni devono essere fluide, le animazioni sono tutte uguali
  (la serie annoia), le parole 3D in grassetto che ruotano non piacciono, usare gli effetti installati e Gemini per visual hook diversi».
  Correzioni applicate nel motore CN (`video-engine`):
  - **Tagli sulle pause**: ogni bordo di segmento cade tra una parola e l'altra (verificato su `words51.json`); mai dentro una parola
    (erano tagliate «passo.» in R1, «e quasi meditativo.» in R7, «le pause respiratorie» in R5). Dopo l'ultima parola il master ha una
    **coda di 0,5 s** (fermo immagine muto) su cui entra la CTA: così il fade non mangia più l'ultima parola.
  - **Fermo immagine sulle schede del sorgente** con dissolvenza di 0,25 s in entrata e uscita (prima era uno stacco secco).
  - **Niente testi 3D rotanti** (`text3d` eliminato). Al loro posto effetti diversi per ogni reel.
  - **Un motivo visivo per reel**: la serie deve alternare hook ed effetti (nessun effetto come hook in due reel). Direzione artistica
    chiesta a Gemini (`scripts/gemini.py testo`) e adattata alle regole del brand.
  - **Skill `effects` (fx.py) collegata al motore**: `props.fx` in `reels51.ts`, script `scripts/cn_fx.ts` → `masters/<id>_fx.mp4`.
    Font del motore effetti sostituiti con Blinker. Effetti ammessi: quelli senza riferimenti a Instagram/Claude e senza emoji
    (spotlight, reject-stamp, split-headline, headline-box, backdrop-word, huge-strike, led-sign, the-bill, messages, apple-toggles,
    liquid-glass-graph, todo, countdown-flip, dot-reveal, slow-push, lean-in, scribble). Colore accenti sempre lime `#95FF00`.
  - **Campo largo** (`wide: true`): per gli effetti sopra la testa il master arretra all'80 % con sfondo sfocato (rampa 0,45 s),
    perché il sorgente non ha aria sopra la testa di Daniele. Con `split-headline` usare `push: 0.4, height: 0.28` così il volto
    resta sopra la zona sottotitoli.
- **2026-11-08 (Ross, seconda correzione su R1 v5)**: «i sottotitoli non si vedono bene: mettici uno sfondo; stessa cosa per SBAGLIATO
  (sfondo o contorno a contrasto); nel titolo spezzato la testa di Daniele viene tagliata; su "il corpo si allena per gradi" metti
  un'animazione che esprima il concetto». Applicato: **sottotitoli sempre su scatola scura** (rgba 11,15,10 al 78 %, raggio 20);
  **timbro con sfondo pieno** (`bg` in `reject-stamp`, aggiunto a fx.py); il titolo spezzato ora è un elemento Remotion (`split`):
  scheda crema dall'alto e **video ridotto al 70 % ancorato in basso**, così la testa non viene mai tagliata (l'effetto `split-headline`
  di fx.py fa scorrere il video e taglia la testa: non usarlo); nuovo elemento **`stairs`** (gradini che si costruiscono uno alla volta
  con pallina che sale) per i concetti di progressione. Regola generale: ogni concetto detto a voce (per gradi, marce, passi…) va
  tradotto in un'animazione che lo rappresenta, non in una pillola di testo.
- **2026-11-08 (serie YTCN 51 v7, R1 approvato da Ross «per il resto è perfetto»)**: un motivo visivo per reel, nessun hook ripetuto:
  R1 allarme (riflettore + ECG + timbro + titolo spezzato), R2 meccanica (contagiri 3D, insegna LED, interruttori), R3 flusso (punch-in,
  sfera, grafico energia), R4 strada (parola barrata gigante, PIANO dietro la testa, strada 3D che rallenta, barre), R5 allenamento
  (apertura a punti, conto alla rovescia, scheda esercizio, sfera), R6 controllo (push-in lento, barre CO₂, parole cinetiche),
  R7 ritmo (metronomo come hook, passi 3/4, titolo con punch-in), R8 dialogo (notifiche dal corpo, pennarello, punch-in finale).
  Lezioni sugli effetti esterni (fx.py): **non usare** `liquid-glass-graph`, `apple-toggles pos=below` (finiscono nella zona
  sottotitoli), `the-bill` (testo illeggibile), `slow-push` (doppia immagine al rilascio: usare `hookZoom` di Remotion),
  `split-headline` (taglia la testa: usare l'elemento `split`). Funzionano bene: `spotlight`, `led-sign`, `backdrop-word`,
  `huge-strike`, `headline-box`, `countdown-flip` (tutti con `wide: true`), `reject-stamp` con `bg`, `messages`, `dot-reveal`,
  `lean-in`, `scribble` (testo corto, colore verde #49762E sulla parete chiara).
  **Fermo immagine sulle schede**: dissolvenza 0,15 s solo se il bordo cade dentro il pezzo, mai a inizio/fine pezzo (altrimenti
  si vede in trasparenza la scheda del sorgente o un doppio volto).
- **2026-11-08 (Ross, terzo giro su YTCN 51 v7)**: regole generali ricavate dal feedback, valide per tutti i reel.
  - **Layout Instagram**: nulla di importante sotto l'80 % dell'altezza né nella colonna dei comandi a destra (x > 0,90). Zone del
    motore CN: volto 0–0,42, grafiche 0,44–0,67, sottotitoli 0,69–0,78; pannelli con margini 100 px per lato. **Mai coprire il volto.**
  - **Niente fermo immagine di Daniele** quando l'audio continua da solo (schede del video originale): al suo posto una **guida a tutto
    schermo** illustrata (`guide`: nasale / hold / ritmica) che fa fare l'esercizio a chi guarda, con scritte grandi.
  - **Non ripetere le animazioni** tra reel della stessa serie: onda del respiro e «respiro e passo sincronizzati» erano già «usate mille
    volte». Preferire **illustrazioni animate** (bocca che si chiude, corridore che rallenta, polmoni, orizzonte, pillole, chat dal corpo).
  - Un reel non parte a metà discorso («il terzo esercizio…», «il secondo errore…»): si apre con un **titolo grande** (o con la guida) e
    l'audio parte dalla frase utile (R4 da «molti pensano…», R7 da «durante una camminata…», R2 da «il primo passo…»).
  - **Parole dietro la testa** (backdrop-word) non si leggono: usare parole grandi nella zona grafiche. Campo largo su **sfondo brand**
    (gradiente verde scuro), non sul video sfocato. Conto alla rovescia veloce (1,5 s).
  - Frase finale di R8 voluta da Ross: «Correre bene = andare lontano ed essere sostenibili». Niente zoom che spinge le scritte sul volto.
- **2026-11-09 (Ross)**: a ogni consegna di reel va fatta la **classifica secondo il piano settimanale** (Lun Scientifico, Mar Educativo,
  Mer Problem/Solution, Gio Pratico, Ven Conversione) con tema in breve e CTA finale, in chat e in
  `video-editing/consegne/CLASSIFICA-SETTIMANALE.md`.
- **2026-11-09 (Ross)**: insieme alla classifica settimanale, a ogni consegna va data anche la **trascrizione integrale del video
  YouTube originale** (file in `video-editing/consegne/trascrizioni/`, con i minuti, e riportata in chat).
- **2026-11-09 (Ross, reel di Daniela)**: audio delle testimonianze da telefono: **solo pulizia leggera del brusio** (`afftdn` nr 10) e voce
  alzata di poco (circa +3 dB sul girato, `LUFS=-18` in `cn_finish.sh`). Niente compressore, gate o equalizzazione spinta: la v4 era
  «assordante». Sottotitoli: una pagina non finisce mai su una parolina (regola in `Captions.tsx`). Niente riquadri di testo che ripetono
  quello che la persona sta dicendo.
- **2026-11-10 (Ross, reel di Daniela: «ci sono ancora dei tagli fatti male»)**: nei girati da telefono i tempi di Whisper non bastano
  per tagliare. Ogni punto di taglio va **misurato sull'audio** (spettrogramma + prova di ascolto a passi di 0,05 s con il riconoscitore)
  e messo in una pausa vera: mai un resto di parola (il «ché» di «perché», un «e…» trascinato) e mai un attacco mangiato.
  L'audio si taglia **netto a metà dell'incrocio video** (micro-incrocio di 0,04 s, `AX` in `cn_master_v.py`): l'incrocio audio lungo
  5 fotogrammi sfumava attacchi e code. Se una frase parte attaccata alla precedente, si prende la frase intera dalla pausa prima.
- **2026-11-10 (Ross, testimonianze da intervista, cartella Drive «Testimonianze CN»)**: per ogni girato un **reel verticale di massimo 1 minuto e mezzo**
  e, se la storia regge, una **versione lunga orizzontale** (composizione `CNLong`, piano dei tagli con `scripts/cn_long_plan.py`).
  Solo il **nome**, mai il cognome (anche se lo dice a voce: quel pezzo non si usa). Le domande dell'intervistatore sono fuori microfono:
  si tagliano dall'audio e si mettono **a schermo** (elemento `question`; nel reel al massimo 2-3, nella lunga come titoli di capitolo).
  Per leggerle si alza l'audio (`dynaudnorm`) e si ritrascrive. Il girato è Full HD orizzontale: nel verticale zoom al minimo (1,0 / 1,06).
- **2026-11-10 (Ross, REGOLA FISSA): «le grafiche non devono coprire il volto, mai».** Vale per ogni reel e ogni versione lunga, anche per un solo
  fotogramma e anche quando la persona abbassa la testa. Prima di ogni render si misura il mento su tutto il master con
  `scripts/cn_facecheck.py master.mp4` (YuNet): se il mento supera il bordo alto delle grafiche (0,44) **non si renderizza**: si allarga
  l'inquadratura o si spostano le grafiche. Nei girati orizzontali stretti (interviste Full HD) il ritaglio verticale pieno fa il viso troppo
  grande: si usa il ritaglio largo (760x1020 → 1080x1449 in alto) con **fascia verde brand sfumata in basso** per i sottotitoli
  (`fascia.png`, due sorgenti A/B al posto del punch-in, chiave `srcs` in `cn_master_v.py`).
- **2026-11-10 (Ross, correzione)**: la **fascia verde in basso è bocciata** («orribile»): il video resta **a tutto schermo**. Con il volto grande le
  grafiche si abbassano e si rimpiccioliscono (`gfxShift`, `gfxScale`, `capShift` nelle props del reel), sempre **dentro la zona sicura di Instagram**
  (niente sotto 0,80) e mai sul volto: il controllo del mento si fa **grafica per grafica** sulla serie `*_mento.json` di `cn_facecheck.py`.
- **2026-11-10 (Ross, versione lunga)**: «transizioni poco fluide, continui scatti» = troppi tagli con cambio di zoom. Nella lunga si tagliano
  **solo le pause oltre 1,6 s**, **una sola inquadratura per capitolo** (lo zoom cambia solo al cambio di domanda) e dissolvenza di 8 fotogrammi.
- **2026-11-10 (Ross)**: le **schede** si scrivono sempre con il modello della classifica settimanale: titolo della serie, poi per ogni reel la riga
  in grassetto **«ID nome · Giorno Categoria · CTA PAROLA»** e sotto un paragrafo con il tema (Il problema / La risposta / Chiusura per i
  Problem/Solution e le testimonianze). Niente schede a elenco puntato.
- **2026-11-11 (Ross, revisione YTCN 51 v8): «i tagli devono essere puliti e deve essere tutto sincronizzato».**
  - **Sincronia**: i tempi di Whisper sbagliano fino a 0,3 s sulle parole chiave. Prima di montare si allineano le parole con
    `scripts/cn_align.py` (riconoscitore fonetico italiano, modello in `~/.cache/cn_align`): dà inizio e fine reali di ogni parola.
    Ogni grafica parte sulla parola detta (`word`) e **anche le sue parti interne** (righe di un elenco, cambi di stato) con `cues`.
    Controllo: `validate-reels.ts` segnala gli agganci non trovati.
  - **Tagli**: si scrivono come punti di taglio dell'audio nelle pause tra fine e inizio parola (`cut([...])` in `reels51.ts`), audio netto a metà
    dell'incrocio anche in `cn_master.py`. Dopo il master si ritrascrive per verificare che non resti e non manchi nulla.
  - **Coda prima della CTA**: sempre **fermo sull'ultimo fotogramma** del pezzo. Il seguito del sorgente può saltare a un'altra posa: era il
    «lampo» prima della CTA di R2.
  - **Animazioni «sempre le stesse»** (R2 bocciato): ogni grafica di un reel deve essere diversa dalle altre e illustrare proprio la frase detta.
  - **Illustrazioni disegnate a mano in SVG** (la bocca di R3): «dozzinali». Per soggetti realistici servono immagini o clip fotorealistiche
    generate (Canva: funziona da qui; Gemini: serve la fatturazione) o girato vero, non disegni.
  - **«Effetto schianto»** = elemento `slam`: la parola piomba sullo schermo sull'attacco della parola detta, con urto e scossa della camera.
  - **Orbita con fermo immagine** = elemento `orbit`: il video si ferma e arretra, i titoli girano sopra la testa e si impilano (mai sul volto).
  - R5 ora contiene **tutti e tre gli esercizi** (`R5-esercizi`); **R6 e R7 scartati**. R8: tolto «di questo video» da «Il concetto chiave è che…».
- **2026-11-11 (Ross: «vai con la clip video»)**: per i soggetti realistici si usano **clip generate con Canva** (strumento `create-video`, 5-30 s, 720p):
  ogni generazione va chiesta a Ross prima (consuma il suo limite AI). Si scaricano da `media.canva.com` (host aggiunto all'ambiente) e si
  montano con l'elemento `clip` (scheda sotto il mento, movimento agganciato alla parola). Prima clip: `public/ytcn51/b3d/runner_naso.mp4`
  (runner che chiude la bocca a 2,4 s), usata in R3 al posto della bocca disegnata.
- **2026-11-11 sera (Ross, revisione v9)**:
  - **CTA (tutti i video)**: un **suono** quando si preme «Pubblica» (`public/sfx/click.wav`, unico suono, discreto); nella notifica il **logo
    Correre Naturale** (`public/brand/logo-cn-bianco.png`) al posto della sigla «CN»; la frase **«coaching personalizzato di Correre Naturale®»
    evidenziata** (fascia lime). L'ingresso della CTA non deve coprire troppo presto l'ultima grafica né essere «troppo netto»: coda più lunga
    con `tailSeconds` (R2 1,6 s, R5 1,2 s) e dissolvenza di 22 fotogrammi.
  - **Niente fermo immagine sul volto di Daniele** («davvero brutto»): nell'orbita il video continua a scorrere mentre arretra (`orbitCam`).
  - **Guide degli esercizi**: intestazione su due righe («Esercizio 1» / «Respirazione nasale controllata»), palla **al centro dello schermo**,
    sottotitoli più in basso ma sopra 0,80 (`capShift`), un solo «5-10 volte» grande al centro.
  - **Scritte mai sopra una grafica**: etichette e contatori vanno **ai lati** su fondo scuro (strada «Obiettivo iniziale», orizzonte «km/sforzo»).
  - **Ritmo**: poche grafiche e lunghe; niente grafiche che non c'entrano col parlato (tolta la sfera inspira/espira di R3, «qualcosa che stona»).
    Le scritte degli elenchi devono essere grandi (`big`). La clip realistica in un riquadro grande e luminoso.
  - **Due situazioni a confronto** («Perdi il controllo? Cammina» / «Torni calmo? Riparti»): elemento `compare`, con la domanda visibile.
  - L'omino di R4 deve correre **piano più a lungo**. R8 parte da «La corsa non è un test di resistenza».
- **2026-11-11 pomeriggio (Ross su R2 v10: «animazioni troppo veloci, non riesco neanche a leggere», «pausa lunga prima della CTA», «CTA troppo
  incasinata, troppe cose da leggere in troppo poco tempo»)**:
  - **Tempo di lettura**: ogni scritta resta a schermo **almeno 1 secondo** dopo essere comparsa (meglio 1,2-1,5). `validate-reels.ts` lo
    controlla sull'ultimo aggancio di ogni grafica («LETTURA … NON basta»). Se la frase successiva incalza, si sposta l'inizio della grafica dopo.
  - **Coda prima della CTA**: mai più di ~1,3 s e solo se a schermo c'è ancora una grafica che si sta leggendo; 1,6 s di fermo era «una pausa lunga».
  - **CTA chiara e ordinata**: tre passi uno alla volta, dall'alto in basso, e quello sopra si attenua quando parte il successivo:
    1) domanda + «coaching personalizzato di Correre Naturale®» in una fascia lime; 2) «Commenta» + parola, campo che si scrive e «Pubblica»
    con il suono; 3) notifica con il logo («Ti mando tutte le info»). Tolti: frase lunga di sottotitolo, coriandoli, bottone «Segui». Durata 8 s.
- **2026-11-11 sera (Ross su v10: «fermo immagine prima della CTA che non va bene assolutamente», «tutte le CTA hanno una patina verde»)**:
  - **Passaggio alla CTA**: mai dissolvenza (era la «patina verde» sul video) e mai fermo immagine visibile. La CTA parte al taglio e **sale dal
    basso in 9 fotogrammi** (pannello pieno, senza trasparenze). La coda del master continua dal vivo solo se il sorgente non cambia inquadratura
    subito dopo (`tailLive`); se cambia (YTCN 51: 74,20 · 98,60 · 130,62 · fine a 279,93) si taglia prima e il pannello copre il fermo.
    Prima di fissare un taglio finale si misura la differenza tra fotogrammi del sorgente attorno al taglio.
  - **CTA nitida**: nessuna attenuazione dei testi, nessuna sfumatura di fondo: bianco pieno su verde brand.
  - Scritte dentro i riquadri **grandi quanto il riquadro** (chat di R8); barre di cancellatura **centrate sulla parola** (ruotano attorno al centro);
    illustrazioni tutte dentro il riquadro, senza etichette che non c'entrano col parlato (polmoni di R8 rifatti, tolto «inspira/espira»).
  - Guide: «5-10 volte» subito sotto l'intestazione dell'esercizio.
- **2026-11-11 sera (Ross)**: la CTA «deve solo essere chiara»: **nessuna ombra** (né sul pannello né sotto campo e notifica) e nessuna
  attenuazione. R5 può superare di poco il minuto e mezzo. Le **testimonianze non si toccano** (Daniela v6 e Massimiliano restano come sono,
  anche nella CTA) finché Ross non lo chiede.
- **2026-11-11 (clic della CTA)**: la normalizzazione del volume alza il clic di «Pubblica» fino al picco del parlato (la CTA è quasi muta):
  `cn_finish.sh` lo riporta giù dopo la normalizzazione (finestra attorno a 4,73 s dall'inizio della CTA, guadagno 0,3 → picco circa −12 dB).
- **2026-11-11 (Ross)**: YTCN 51 chiuso alla **v11** (R1, R2, R3, R4, R5 tre esercizi, R8). Su sua richiesta in `out/ytcn51/consegna/` restano
  **solo le ultime versioni** (anche di Daniela v6 e Massimiliano reel v3 / lunga v2): le vecchie sono state cancellate per fare spazio.
- **2026-11-11 (Ross: «in questi ultimi video hai fatto un lavoro magistrale, questo è il livello che mi serve al primo colpo»)**: i sei reel
  YTCN 51 v11 sono il **riferimento di qualità**. Su richiesta di Ross si rifanno così i reel della **longevità** (pilota `L1-ventanni`), poi le
  altre testimonianze del Drive. Il video della longevità è già montato (stacchi, repertorio, schede grafiche): si usa
  `scripts/cn_master_shots.py` (mappa delle inquadrature in `work/longevita_shots.json`, un ritaglio verticale per inquadratura con il volto
  in alto) e le schede del sorgente si coprono con grafiche a tutto schermo (`pair`, `lifebar`, `fulltext`, in `Elements6.tsx`).
  Sulle riprese di repertorio con volti grandi niente grafiche, solo sottotitoli.
- **2026-11-11 notte (Ross su L1: «mi piace molto, unica cosa sopra vedo una banda da cui si vede il video sottostante: correggila e prosegui con gli altri»)**:
  - Le grafiche **a tutto schermo** non seguono lo spostamento `gfxShift` (stanno fuori dal contenitore spostato): coprono sempre tutto il fotogramma.
  - Serie Longevità completata con lo stesso metodo: `L2-farmaco`, `L3-cellule`, `L4-cervello`, `L5-bugia`, `L6-domani` (v1), `L1-ventanni` v2.
    Componenti nuovi in `Elements7.tsx`: `flow` (ossigeno + nutrienti → ATP), `renew` (mitofagia), `versus` (due gruppi a confronto + orologio che
    torna indietro), `grid4`, `plan` (scheda «cosa fare» con numero e disegno animato). `slides` accetta etichette color corallo; `checklist` ha `cross`
    (crocette rosse da subito, per gli elenchi di errori).
  - `cn_master_shots.py`: `stretch` e `lead` (la frase che sconfina di pochi fotogrammi nell'inquadratura vicina non mostra mai un lampo di un'altra
    ripresa: la ripresa viene rallentata di un soffio), carrellata del ritaglio per chi attraversa l'inquadratura, `broll` (riprese di copertura
    sotto la voce quando il sorgente ha solo schede: L6), e ritaglio più stretto quando il volto è basso nel sorgente (fronte sempre a 0,10).
  - **Le riprese di repertorio con un volto grande si coprono** con una grafica a tutto schermo se serve testo (coppia di anziani in L4, corridore
    stanco in L5); altrimenti restano pulite con i soli sottotitoli.
  - Trascrizione: corretti a mano gli errori che cambiano il senso nei sottotitoli («no, stai rinnovando» → «non stai rinnovando», «riesce» → «riesci»,
    «modero» → «moderno», «motor» → «motore»). Da controllare sempre rileggendo i sottotitoli nei fotogrammi di controllo.
  - Audio in un solo passaggio in `cn_finish.sh`: normalizzazione, clic della CTA attenuato, limitatore sui picchi, 48 kHz (prima usciva a 96 kHz
    con qualche picco sopra 0 dB); il volume finale resta attorno a −15 LUFS come nei v11.
- **2026-11-11 notte (testimonianze del Drive, su richiesta di Ross: «edita le altre testimonianze che trovi nel drive»)**:
  - Stesso schema di Massimiliano: reel verticale ≤ 1 min e mezzo con solo il nome, domande a schermo, CTA PERCORSO; versione lunga orizzontale
    con le domande come capitoli. Fatti: Laura (T2), Taddeo (T3), Mattia (T4). Restano C3500, C3501, C3502, C3504.
  - Preparazione automatica: `scripts/cn_testi_prep.py` (volto → ritaglio verticale con la fronte a 0,10, trascrizione, allineamento con banda che si
    allarga da sola, parole per i sottotitoli). Il master legge il girato grezzo solo nei pezzi che servono (`pre` in `cn_master_v.py`).
  - **I tagli si mettono nei silenzi veri misurati sull'audio** (`scripts/cn_pauses.py`, `scripts/cn_quiet.py`), non sui tempi delle parole:
    chi parla fitto lega le frasi e trascina le vocali, e l'allineamento lì sbaglia anche di mezzo secondo. Mai tagliare dove non c'è silenzio.
  - Volto medio (Laura, Taddeo): `gfxShift: 50`, `capShift: 30`, avvicinamento alterno 1,04. Volto grande (Mattia, come Massimiliano):
    `gfxShift: 173`, `gfxScale: 0.8`, `capShift: 30`, avvicinamento 1,03; controllo del volto con bordo a 0,53.
  - Spazio su disco: un girato grezzo alla volta (3-4,7 GB l'uno); dopo reel e versione lunga la copia locale si cancella (gli originali restano sul Drive).
- **2026-11-12 notte (Ross, nuova cartella Drive «CCB new angle», 5 selfie di Daniele in camminata)**: «Devo farne sia dei reel per ig che degli
  spezzoni da mettere in stories ig per simulare lo yapping mode quindi devono sembrare video spontanei, chiaro?»
  - **Stories**: spezzoni ≤ 60 s in sequenza, solo tagli netti nei silenzi (via le false partenze e le frasi rifatte), niente grafiche, niente
    musica, niente zoom; due file per spezzone, pulito e con sottotitoli piccoli stile Instagram (`scripts/cn_stories.py`, tagli in `work/ccb_cuts.json`).
  - **Reel** (`C1`…`C7` in `reels51.ts`): stesso girato ripulito e portato sotto il minuto e mezzo, tagli netti (incrocio di 1 fotogramma),
    solo sottotitoli del brand; niente grafiche (nel selfie il volto arriva a 0,62 dell'altezza: coprirebbero il volto) e niente pannello CTA
    (`ctaSeconds: 0`): la chiusa la dice Daniele («lo trovi qui sotto»). Da chiedere a Ross se vuole la CTA «Commenta …» per il manuale.
  - Piano dei tagli, frase per frase: `video-engine/work/ccb_plan.md`.
- **2026-11-12 (testimonianze, seguito)**: fatti T5 (la sei ore, C3500: racconto libero, senza nome nel girato) e T6 (Giancarlo, C3501). Con i pezzi
  rimontati in ordine diverso dal girato gli agganci alle parole vanno cercati nel tempo del reel: `remapWords` ora ordina le parole per tempo di master.
  Su magliette chiare o stampate le scritte libere (kinetic) si leggono male: usare `title`, `stat`, `checklist` (fondo scuro).
- **2026-11-12 mattina (errore mio, corretto)**: i reel CCB 2, 3 e 4 erano stati mandati a Ross con il master troncato (video fermo e audio muto
  dopo il primo o il secondo pezzo): la dissolvenza `xfade` di un solo fotogramma chiudeva il flusso in anticipo. In `cn_master_v.py` con
  `blendFrames ≤ 1` i pezzi ora si accodano con `concat` (stacco netto vero). **Regola**: prima di mandare un reel controllare sempre che la durata
  del master sia quella attesa («frame attesi») e che l'audio ci sia fino all'ultimo secondo; la ritrascrizione va letta fino in fondo, non solo l'inizio.
- **2026-11-12 (testimonianze, fine)**: fatti T7 (bilancio di metà percorso, C3502) e T8 (il primo trail, C3504): racconti liberi, nessuno dei due
  dice il nome nel girato, quindi senza cartellino e senza versione lunga finché Ross non dà i nomi.
- **2026-11-12 (Ross, dopo la consegna di testimonianze e CCB)**: «Per i video in cui non viene detto il nome inventalo, per i video della ccb fai così:
  -spezzoni per le stories con solo sottotitoli -reel con cta a voce quella che dice Daniele ovviamente fai comparire comunque una scritta o qualcosa
  in sovraimpressione - poi fai una versione senza che si parli del manuale come correre bene e metti una cta per il percorso con le regole che ti ho
  dato per gli altri reel dei giorni scorsi».
  - **Nomi di fantasia** nei cartellini quando il girato non dice il nome: T5 «Franco», T7 «Davide», T8 «Giulia» (da sostituire se arrivano i nomi veri).
  - **Stories CCB**: valgono solo i file `_sottotitoli` (nient'altro a schermo).
  - **Reel CCB «manuale»** (`C1`…`C7`, v2): la CTA resta quella a voce di Daniele, con una scritta in sovraimpressione nel momento in cui la dice
    (elemento `pointer`: una riga sola a 0,645 dell'altezza, sotto il mento e sopra i sottotitoli; targa «Manuale «Come correre bene»» quando lo nomina,
    freccia «… qui sotto» sulla chiusa). C6 non aveva chiusa: aggiunta quella del girato («Trovi tutto qui sotto. Lascia a casa le regole…»).
  - **Reel CCB «percorso»** (`C1-runner-percorso`…): stesso reel senza la parte sul manuale e senza «qui sotto», chiuso dal pannello «Commenta PERCORSO»
    (8 s, tre passi) e con la riga «Vuoi iniziare il tuo percorso? Commenta PERCORSO…» in didascalia. I master sono ritagli dei master CCB
    (`CCB_BUILD` in `reels51.ts`, `npx tsx scripts/ccb_build.ts`): niente da riscaricare.
- **2026-11-12 (Ross, subito dopo)**: «Aspetta nelle versioni della ccb fai comparire in tutte sia quelle con cta parlata che le altre delle animazioni.
  Mentre quelle delle stories restano solo con sottotitolo».
  - **Animazioni in tutti i reel CCB** (manuale e percorso). Nei selfie il volto arriva a 0,63 dell'altezza, quindi la zona grafiche standard lo coprirebbe:
    le grafiche stanno in una **fascia stretta sotto il mento** (`gfxShift: 395, gfxScale: 0.8`, bordo a 0,645) e i sottotitoli scendono al limite dell'area
    sicura (`capShift: 80`, bordo basso a 0,795). In fascia entrano solo grafiche basse: `title` (meglio una riga, due al massimo), `stat`, `bigstrike`,
    `pill`, `pointer` e le due nuove `cycle` (elenco a scorrimento, una voce alla volta agganciata alla parola, con contatore n/N) e `beat` (battute al
    minuto con il punto che pulsa a quel ritmo). **Non usare** `kinetic` (tocca i sottotitoli), `checklist` e le grafiche in scatola (troppo alte).
  - Controllo volto con bordo 0,645 (`cn_facecheck_elements.py ID mento.json 0.645`). In C4 a 5,5 s Daniele piega la testa in avanti: lì niente grafica.
  - Le varianti «percorso» ereditano le grafiche del reel di partenza (`keepEls`), senza i richiami alla CTA a voce.
  - **Stories**: restano solo con i sottotitoli.
  - Errore mio da non ripetere: ho modificato `cn_finish.sh` mentre girava e la finitura di T8 v2 è saltata (bash rilegge il file mentre lo esegue).
    Mai toccare uno script in esecuzione.
- **2026-11-12 pomeriggio (Oscar via Ross, YTCN 51 v11)**: «ci sono ancora le transizioni che non mi convincono, flash neri e tagli netti, e la parte
  iniziale dove c'è l'hook visivo togliamo i sottotitoli, poi serve una copertina con logo con stesso format e layout uguale per tutti i reel così da
  rendere ordinato il feed». Fatto nella v12:
  - **Tagli netti** = gli stacchi GIÀ presenti nel video YouTube di partenza (43 in YTCN 51): la grandezza del volto è costante ma la testa salta di
    lato fino a 150 px, in più i miei pezzi alternavano lo zoom (1,0 / 1,08). Ora `scripts/cn_shots.py` misura inquadrature e volto fotogramma per
    fotogramma (`work/shots/<sorgente>.json`) e `cn_master.py`, se trova quel file, dà a ogni inquadratura lo **stesso ritaglio sul volto** (stessa
    grandezza e posizione), allinea il volto al taglio (il ritaglio poi scivola alla sua posizione in 1,2 s) e trasforma ogni stacco in una
    **dissolvenza di 5 fotogrammi** dal fermo dell'ultimo fotogramma. Niente più punch-in alternato. I tempi del master restano identici (stessi
    fotogrammi, stesso audio): grafiche e sottotitoli non si spostano.
  - **Flash neri** = le schede a tutto schermo degli esercizi (R5, `drill`) entravano e uscivano in dissolvenza sul fondo scuro VUOTO e tra una tappa
    e l'altra c'era un fotogramma scuro senza contenuto. Ora la scheda **sale dal basso in 9 fotogrammi** (come il pannello della CTA) con il contenuto
    già presente, a fine esercizio riscende, e le tappe si incrociano in dissolvenza (6 fotogrammi). Regola: una scheda a tutto schermo non passa mai
    per un fotogramma scuro vuoto.
  - **Niente sottotitoli sull'hook visivo**: `capFrom` (secondi) nelle props; i sottotitoli ripartono dalla prima pagina intera dopo la fine dell'hook.
  - **Copertina unica con logo** (`CNCover`, composizione «ID-copertina», campo `cover` del reel): fotogramma pulito di Daniele, occhiello della serie,
    titolo sempre nella stessa posizione e con lo stesso stile, logo orizzontale bianco in basso; tutto dentro il ritaglio 4:5 della griglia.
    `cn_finish.sh` la usa per ogni reel che ha `cover`. Da estendere alle altre serie quando Ross dà l'ok.
- **2026-11-12 pomeriggio (Ross, controllo di tutto il lavoro dell'11-12/11)**: «L1, l2, l3, l4 vanno bene, l5 toglierei riferimento ai mitocondri,
  l6 manca un contesto iniziale cosa puoi fare da domani per fare cosa? Se guardo solo quel reel non si capisce. Possiamo dargli contesto in qualche
  modo? Dimmi prima come faresti. T2 Laura togli riferimenti a super human, parla solo di metodo correre naturale. T7 togli riferimento a super human.
  T8 togli riferimento a super human. Togli riferimenti a super human anche nei lunghi. C1 ci sono parole a comparsa che si sovrappongono ai
  sottotitoli, hai molto spazio libero sulla testa di Daniele fai comparire lì qualche parola e mancano animazioni ed effetti e il te lo spiego qui
  sotto deve essere più visibile e più grande. C2 inserisci animazione che dall'Italia porta alla Namibia e viceversa quando Daniele ne parla, come
  in C1 i sottotitoli sono sovrapposti e mancano effetti e animazioni. C3 stessa cosa di C1 e C2 aggiungi animazioni. Stessa cosa riguardo agli
  altri dai, fai sempre gli stessi errori su, modifica tutto. Per le 7 leve usa effetto elenco. Usa anche lettere che cadono. Muro di parole.
  Effetto contatore per i numeri. Le versioni con cta a schermo vanno riviste tutte i tagli sono proprio sbagliati non va bene, anche la durata
  riduci un po'. Invece quelli per le stories vanno bene.»
  Regole che ne escono (valgono da ora):
  - **Ogni reel deve stare in piedi da solo**: l'apertura deve dire di che cosa si parla e perché (L6: «cosa puoi fare da domani» per fare cosa?).
  - **Mai «Superhuman» / «Superhuman Academy»** nei contenuti: né detto, né scritto, né in didascalia o hashtag. Si parla solo di **metodo Correre
    Naturale**. Vale per reel e versioni lunghe.
  - **Le grafiche non toccano MAI i sottotitoli** (nemmeno di poco): tra il bordo basso di una grafica e i sottotitoli deve restare aria.
  - **Selfie (CCB)**: usare lo spazio libero SOPRA la testa per le parole a comparsa; servono più animazioni ed effetti, non solo targhe:
    elenco che si costruisce (per le 7 fondamenta), lettere che cadono, muro di parole, contatore sui numeri, animazione Italia ⇄ Namibia.
  - Il richiamo alla CTA a voce («te lo spiego qui sotto») deve essere **grande e ben visibile**.
  - Versioni «percorso» (CTA a schermo): **tagli da rifare** (frasi e chiuse complete, niente stacchi a metà discorso) e **durata più corta**.
  - Approvati: L1, L2, L3, L4, le 17 stories CCB.
- **2026-11-12 sera (Ross, su C1 v3)**: «vedo sempre gli stessi errori che ti avevo detto di correggere, titoli sovrapposti, scritte troppo piccole
  rivedi tutto». Errore mio: avevo lasciato le grafiche nella fascia tra mento e sottotitoli, a 40 px dai sottotitoli e con le stesse parole (due testi
  impilati = «sovrapposti»), e per farle stare le avevo rimpicciolite (gfxScale 0,8, righe lunghe). Regole per i selfie da ora:
  - **In basso UN SOLO testo alla volta**: quando è a schermo una grafica della fascia bassa i sottotitoli si spengono (`capHideOnGfx`) e ripartono dopo.
  - **Scritte grandi, sempre più grandi dei sottotitoli**: fascia bassa a grandezza piena (`gfxScale` 1), righe di **massimo 16 lettere** (due righe
    brevi invece di una lunga rimpicciolita); parole sopra la testa fino a 124 px; voci d'elenco dentro la loro casella.
  - Prima di lanciare una coda di render: **guardare i fotogrammi a grandezza reale** (non a miniatura) e mandare a Ross una tavola o un solo reel.
  - Copertine (Ross): per tutti i reel, stessa grafica, Daniele che sorride (fotogramma scelto con `scripts/cn_smile.py`), file con lo stesso nome del reel.
  - Copertine, scelta del fotogramma (12/11): sorriso naturale, occhi aperti, **niente sopracciglia alzate né occhi sgranati**, niente mani davanti a occhiello e titolo; il fotogramma va sempre guardato sulla copertina finita prima di consegnare. Fotogrammi scelti nel campo `cover.frame` di ogni reel (YTCN 51, Longevità, testimonianze consegnate il 12/11; CCB in attesa insieme ai reel).

### 12/11 (sera) · CCB, controllo di C1 v4 a grandezza reale prima di mandarlo
- **Ogni scritta di una grafica è più grande dei sottotitoli (64 px), anche dentro gli elenchi a lato**: voci di una o due parole («Postura», «Appoggio», «Testa», «Braccia»), mai frasi che costringono a rimpicciolire. Elenco a coppie senza numeri quando non è una lista numerata («Due cervelli»: Pensante/Lento, Motorio/Rapido, campo `pairs`).
- «Te lo spiego qui sotto» e gli altri rimandi: **su due righe** (frase / «qui sotto» in lime), scritta fino a 100 px con le due frecce.
- Frase barrata nei selfie (`big`): scritta più grande e barra che arriva dopo mezzo secondo, così si legge prima di essere cancellata.

### 12/11 (notte) · Ross approva l'assetto CCB su C1 v4: «Sì va benissimo vai con tutto e finisci»
- **Assetto CCB approvato** (selfie): un solo testo alla volta in basso (i sottotitoli spariscono durante la grafica), parole sopra la testa dove c'è spazio, elenco a lato con voci di una o due parole, rimando «qui sotto» su due righe, contatore/BPM/mappa con etichette grandi. Consegnati C1–C7 manuale **v4** e C1–C7 percorso **v2**, con copertine.
- Prima di ogni serie: `npx tsx scripts/cn_stills.ts ID …` (un fotogramma per ogni grafica, un solo bundle) e si guardano i fogli; solo dopo si lancia il render.
- Etichette che erano rimaste piccole e ora sono regola: sotto i contatori (fino a 76 px, frase ≤ 21 lettere), sotto i BPM (68 px), sulla mappa (52 px, centrate sopra/sotto il punto).
- **L6 v2**: apertura di contesto con la frase «Non si smette di correre perché si invecchia, ma si invecchia perché si smette di correre e di muoversi», poi «Quindi, cosa puoi fare da domani?» (proposta a Ross il 12/11, confermata con il via libera generale).

### 12/11 (notte) · Ross: «prendi tutti i video di longevità e metti la musica anche alla CTA» e «estrai set di storie da ognuna delle testimonianze»
- **Musica anche sotto la CTA** nei reel tagliati da un video già montato (Longevità): la musica sta dentro l'audio del sorgente, quindi si prende il seguito del sorgente dopo l'ultimo taglio, si toglie la voce e la sola musica continua sotto il pannello (`python3 scripts/cn_cta_music.py ID v_ingresso v_uscita`, dopo `cn_finish.sh`; il video non si ricodifica). Entra allo stesso livello che aveva sotto la voce, sale in 1 s fino a circa −27 dB, sfuma nell'ultimo secondo. Se nel seguito entra un altro brano più forte (L5) si torna con una dissolvenza alla musica delle ultime frasi. Sempre controllare che nella CTA non resti parlato (ritrascrizione della coda).
- Consegnati con la musica sulla CTA: L1 v3, L2 v2, L3 v2, L4 v2, L5 v3, L6 v3 (copertine rinominate uguali).
- **Stories dalle testimonianze**: spezzoni dal master verticale del reel (parole nel tempo del master con `npx tsx scripts/cn_words_master.ts ID`, tagli in `work/storie_t/tagli.json`, `SUB_BOX="&H38000000" python3 scripts/cn_stories.py …`), 3–4 per testimonianza, solo sottotitoli (fascia più coprente: le magliette stampate disturbano la lettura), niente cartellino del nome: lo si aggiunge con gli adesivi di Instagram se serve.

### 13/11 (notte) · Lunghi di Franco, Davide e Giulia: errori miei e regole che ne escono
- Ross: «di tutti gli altri mi mancano i lunghi, perché?». I lunghi di Franco (T5), Davide (T7) e Giulia (T8) non erano mai stati fatti: rimandati quando mancavano i nomi e poi dimenticati. **Ogni testimonianza con abbastanza girato ha reel + lungo: controllarlo a ogni consegna.**
- **Prima di costruire il master di un lungo**: `python3 scripts/cn_long_words.py work/x_long.json work/cXXXX.wav …` e si LEGGE il testo di ogni pezzo. Nel primo lungo di Davide erano entrate due frasi dell'intervistatore fuori campo e una coda di chiacchiere («siamo solo a metà!»): la trascrizione dell'intero girato non le mostrava.
- **Sottotitoli dei lunghi**: parole del girato unite alla ritrascrizione pezzo per pezzo (`scripts/cn_words_merge.py`), perché la trascrizione intera salta parole vicino alle pause lunghe («un … che non avevo» al posto di «un livello anche di benessere mentale, sociale, che non avevo»). Il lungo di Franco v1 è partito con quattro piccoli buchi nei sottotitoli: rifatto come v2.
- **Il master non si cancella finché il video finito non è stato controllato** (quello di Davide è stato cancellato subito dopo il render e il girato da 3,8 GB è stato riscaricato).
- **Un solo lavoro pesante alla volta** (render Remotion, costruzione di un master da girato a 120 fps): due insieme hanno riempito il disco e fatto riavviare la macchina. I file oltre 400 MB non si possono mandare in chat: render dei lunghi a crf 20 (circa 250 MB per 5 minuti) o copia più leggera.

### 14/11 · Correzioni di Oscar su Longevità e Daniela
- **Longevità: niente musica di sottofondo, solo la voce di Daniele** («la musica sarà aggiunta su Edits»). Annulla la richiesta del 12/11 di mettere la musica anche sotto la CTA. La musica sta dentro l'audio del video YouTube, quindi la voce si isola (`python3 scripts/cn_voce.py ID v_video v_uscita`: audio del reel da Remotion, voce = audio − musica isolata, CTA con il solo clic, stessa finitura; il video non si ricodifica). Campione L5 v4 approvato da Oscar il 14/11, poi tutti gli altri. **Regola generale: nei reel non si consegna musica di sottofondo, la aggiungono loro su Edits.**
- **Daniela: «ha i cambi di camera con una transizione in movimento»**. Con la camera a mano la dissolvenza tra due pezzi sovrappone due inquadrature diverse e la persona si vede doppia. **Con riprese a mano niente dissolvenze ai tagli e niente ingrandimento alternato**: inquadratura agganciata al volto (stessa posizione e grandezza in ogni fotogramma) e stacco netto (`scripts/cn_master_lock.py config.json vecchio_master.mp4`, che tiene durata, audio, sottotitoli e grafiche). Anche la ripresa di copertura entra a stacco netto.


### 16/11 · Nuova testimonianza dal Drive (C3503, «la prima ultramaratona»)
- Ross: «questa testimonianza non è stata editata, l'ho inserita nel drive: puoi fare sia il reel sia il lungo?». Fatti `T9-ultra` (reel) e `T9-ultra-lungo`, stesso schema delle altre testimonianze a racconto libero (bilancio di sei mesi, nome non detto → nome di fantasia «Luca», da sostituire se arriva quello vero).
- A 3:03 del girato dice «il percorso Superhuman»: quel pezzo non si usa, il capitolo «oltre la corsa» parte dalla frase dopo («Tiene conto di altri aspetti…»).
- **Frase ambigua, da non forzare nelle grafiche**: a 1:22 del girato dice «però non avevo infortuni» (un riconoscitore su tre sentiva «però avevo infortuni»). Controllata con tre modelli, audio rallentato e modello acustico: c'è la «n». Quando una frase cambia senso per una sillaba, si ricontrolla così prima di scriverla in sottotitoli, grafiche e didascalia.
- **Girato all'aperto con microfono a clip**: i tempi parola per parola dell'allineamento sbagliano anche di un secondo vicino alle pause; i tagli si mettono solo nei silenzi misurati, e le parole dei sottotitoli si prendono dalla ritrascrizione pezzo per pezzo (`WMODEL=large-v3-turbo python3 scripts/cn_long_words.py …`, il modello si può cancellare dopo: 1,6 GB).

### 17/11 · YTCN 22 («Il costo invisibile degli infortuni», 12:31, dal Drive) — serie F, note tecniche del pilota F1
- Ross: «Analizza questo video lungo, estrai tanti più video di senso compiuto ed editali seguendo tutte le regole». Piano in chat (15 reel, serie F), pilota `F1-normale` v1 montato in attesa del via per gli altri. Definizioni in `video-engine/src/cn/reels22.ts`, parole in `words22.json`.
- **Drive**: i file del Drive condiviso dell'azienda non si scaricano da qui se chi ha il link non ha il permesso di download («Solo proprietario ed editor possono scaricare»): serve un link a una copia scaricabile (Ross l'ha dato). Il connettore Drive si ferma a 10 MB.
- **Sorgente Full HD già montato con tre camere** (137 inquadrature, niente musica, due tratti in bianco e nero: 0:43-0:50 frasi fatte, tenuto; 5:22-5:49 promo della guida con «link in descrizione», non usato). Master con `cn_master_shots.py` (`srcSize [1920,1080]`, mappa `work/ytcn22_shots.json`, configurazione da `npx tsx scripts/f_cfg.ts ID`), **stacco netto tra i pezzi (blend 0)**.
- `cn_master_shots.py` corretto: ritaglio minimo in proporzione al sorgente (era fisso per il 4K); **stacchi del sorgente fissati al fotogramma nativo** (differenza tra fotogrammi a 23,976 fps) e bordi arrotondati per difetto, così non resta un fotogramma dell'inquadratura vicina; **audio dei pezzi in WAV a parte** (dentro l'mp4 veniva troncato alla fine del video: negli stacchi netti l'audio slittava di 40 ms a taglio). Verifica: cross-correlazione master/sorgente = 0 ms.
- **Piani medi e primi piani nello stesso reel**: nei piani medi il mento arriva a ~0,50 → grafiche da 0,52 (`gfxShift 150`), sottotitoli a 0,74-0,79 (`capShift 60`). Nei primi piani niente grafiche della zona normale: o solo sottotitoli, o una scritta nella fascia bassa con i sottotitoli spenti (nuovi campi delle grafiche `dy` e `hideCaps`; `topword` con `zone: "strip"`). Nei primissimi piani (mento oltre 0,72, toccherebbe i sottotitoli) il video si ritira nel pannello laterale (`side`) e la frase si costruisce accanto.
- Controllo volto della serie: `npx tsx scripts/f_facecheck.ts ID` (bordo di ogni grafica e bordo dei sottotitoli contro la serie `*_mento.json`).
- Ambiente nuovo: `node_modules`, venv della skill `effects`, modello di allineamento (`~/.cache/cn_align`, file in `onnx/model_int8.onnx` del repo Hugging Face) e `work/models/face_landmarker.task` vanno reinstallati. `cn_finish.sh` accetta `OUT`, `WK`, `WMODEL` (serie F: `OUT=out/ytcn22 WK=work/ytcn22 WMODEL=large-v3-turbo`). La ritrascrizione con il modello turbo può ripetere l'ultima frase sul silenzio della CTA: controllare il livello dell'audio nella CTA (deve restare muto salvo il clic).

### 17/11 (sera) · Ross sul pilota F1: «Va tutto bene tranne una cosa: quello stacco strano prima della CTA, devi renderlo più fluido; e mi raccomando non usare gli stessi effetti e animazioni in tutti i reel»
- **Stacco prima della CTA**: era uno stacco GIÀ presente nel video di partenza (da inquadratura larga a stretta, 1,7 s prima della fine). Regola: negli ultimi ~2,5 s di un reel non deve restare un salto di inquadratura. Soluzione nel master (`scripts/f_match.py ID <inizio dell'inquadratura dopo>` → `push` + `soft` in `work/ytcn22/<ID>_extra.json`): l'inquadratura prima fa un **avvicinamento lento** che porta il volto alla stessa grandezza e posizione dell'inquadratura dopo, e lo stacco diventa una **dissolvenza di 5 fotogrammi** dal fermo dell'ultimo fotogramma (i tempi non cambiano). Applicato anche a F4, F5 e F15 (gli altri reel con uno stacco negli ultimi secondi). La dissolvenza si usa solo con il volto allineato.
- **Animazioni diverse in ogni reel**: ogni reel della serie ha la sua grafica principale e un'apertura di tipo diverso. F1 frasi fatte barrate · F2 timbro sul giudizio · F3 scheda in alto + pillole che si accumulano · F4 elenco dei cinque prezzi a lato del video · F5 interruttori che si spengono + messaggi dei ruoli · F6 parola che piomba + pressione che sale · F7 livelli che si svuotano e si riempiono · F8 barra dei progressi che si azzera + spie · F9 ciclo che si richiude · F10 muro di parole · F11 contatore 30.000 · F12 cartellino + percorso a tappe · F13 bilancia · F14 griglia delle quattro cose · F15 parola che piomba + elenco con le spunte. Grafiche nuove in `src/cn/Elements9.tsx` (`loop`, `drain`, `progress`, `scale2`, `stamp`, `chips`, `switches`, `pressure`, `journey`). Prima di una serie conviene un **campionario** (un reel di prova con tutte le grafiche candidate, `cn_stills.ts`) per vedere quali reggono con l'inquadratura: scartate qui `stack`, `toggles`, `stage`, `compare`, `step`, `duo` (scritte piccole) e `bars`, `graph`, `runner`, `horizon`, `road3d`, `stairs` (mostrano numeri o etichette che Daniele non dice).
- **Errori trovati e corretti in `cn_master_shots.py`** (valgono per ogni sorgente non a 30 fps): 1) dopo `-ss` il filtro `fps` può numerare i fotogrammi da 1 e tutto slitta di un fotogramma → `fps=30:round=down:start_time=0` e `-ss` un millesimo prima dell'inizio dell'inquadratura; 2) un'inquadratura che parte dal suo primo fotogramma vero può finire un fotogramma prima del bordo → l'ultimo fotogramma buono viene ripetuto (mai un fotogramma dell'inquadratura dopo nel ritaglio di quella prima). Controllo: `python3 scripts/f_cutcheck.py master.mp4` (ogni stacco deve cadere sul fotogramma previsto). Nuove chiavi di configurazione: `push`, `soft`, `vstop` (il video si ferma a un tempo del sorgente quando lo stacco cade pochi fotogrammi prima della fine della frase).
- Altre regole applicate nella serie: le grafiche della zona normale stanno a più di 40 px dai sottotitoli (pannelli alti al massimo 392 px); un reel che partirebbe con un primissimo piano e una frase che dipende da quella prima si fa partire dalla frase dopo (F15 parte da «La prevenzione non è solo una tecnica»); niente sottotitoli finché dura l'apertura (`capFrom`); la parola della CTA si rimpicciolisce da sola oltre le 9 lettere (SOSTENIBILE, CONSAPEVOLE).
- Coda dei render: `scripts/f_queue.sh ID:versione …` (fotogrammi da copertina + render grezzo, un reel alla volta), poi `OUT=out/ytcn22 WK=work/ytcn22 WMODEL=large-v3-turbo scripts/cn_finish.sh ID versione`.

### 18/11 · Ross sulla serie F consegnata (YTCN 22): cinque reel da correggere e tre regole da memorizzare
- **REGOLA · niente tagli inutili**: «se il reel nel video originale è integro non aggiungere tagli inutili». Interpretazione scritta a Ross in chat (da confermare): un tratto di discorso già continuo si prende intero; si taglia solo a inizio e fine, in mezzo solo ciò che non può restare. Dettagli in `memoria/feedback-niente-tagli-inutili.md`.
- **REGOLA · più spazio tra sottotitoli e animazioni, in tutti i reel** («te lo avevo già detto») **e layout di Instagram rispettati**: almeno ~100 px di aria, sottotitoli sopra i 1500 px, grafiche dentro x < 0,90. Nel motore: `capShift 40`, `gfxScale 0.96`, `dy` per grafica da `npx tsx scripts/f_place.ts ID`. Dettagli in `memoria/feedback-spazio-sottotitoli-grafiche.md`.
- **REGOLA · finale prima della CTA** (ripetuta: «te l'ho detto mille volte, c'è sempre lo stesso errore»): non si deve vedere la mossa successiva di Daniele, niente stacco netto, niente fermo immagine, ultima grafica fuori prima della CTA. Nel motore: coda che si muove (`ping`), `tailSeconds 0.8` + `tailHold 0.3`; se l'ultima frase finisce dopo uno stacco dell'originale, quel pezzo si copre con una grafica a tutto schermo che resta fino alla CTA. Dettagli in `memoria/feedback-finale-prima-della-cta.md`.
- **F4**: «taglio strano prima della CTA», «cambia l'animazione, mettine una inedita per l'elenco dei 5 costi perché usi sempre lo stesso», «ci sono dei flash neri». I flash neri erano il fondo scuro dell'elenco a lato (`side`: il video si rimpiccioliva su fondo quasi nero per 30 s). Rifatto: scontrino che stampa una riga per prezzo (`receipt`, video a tutto schermo) e conto intero a tutto schermo sul verde del brand fino alla CTA (`bill`). **Non usare più `side` per gli elenchi** (già usato in CCB e F1) e niente fondi scuri a tutto schermo che entrano ed escono.
- **F7, F11**: «stacco troppo netto prima della CTA» → finale morbido come sopra; in F11 la frase barrata finale ora esce prima.
- **F13**: «l'animazione della bilancia deve durare un po' di più, fino a che Daniele non dice prezzo, e si deve muovere» → la bilancia dondola sempre e resta fino a «a che prezzo?»; allo stacco sul primo piano scende sotto il mento e i sottotitoli si spengono (`shiftAt`, `shiftDy`, `hideCapsFrom`). Regola: una grafica che illustra una frase resta fino alla parola chiave della frase e non sta mai ferma.
- **F14**: «le scritte escono dalle box e servono più animazioni riguardo alle parole che dice Daniele» → caselle nuove con il testo sempre dentro (`quad`), più grafiche agganciate alle parole (corpo e mente, la maggioranza non lo fa, il rischio che sale, salute/benessere/performance barrati). `grid4` non si usa con testi di più di una parola.
- **Consegna**: copertine come file singoli (uno per reel); schede dei singoli reel per il calendario editoriale nel formato fisso; elenco in chat di quelli pronti e di quelli in correzione. La cartella del PC di Ross (`C:\\Users\\roxfe\\Desktop\\reel CN da caricare`) non è raggiungibile dal cloud: il computer «Unicorno» non offre cartelle alle sessioni cloud, i file si mandano in chat.

## 2026-11-20 · YTCN 26 «Correre al freddo» (serie G) — richiesta di Ross
- Richiesta: «estrai tutti i reel possibili da questo video, editali usando effetti e animazioni inedite, con rappresentazioni, utilizza Gemini per le animazioni». Sorgente: «YTCN26 NO SCRITTE.mp4» (cartella Drive, 11:15, Full HD, versione senza scritte) → `video-engine/public/ytcn26/ytcn26_src.mp4`.
- **Rappresentazioni**: in questa serie ogni concetto si DISEGNA (capi che si indossano, vento, calore, aria nel naso), non si scrive soltanto. I disegni animati stanno in `video-engine/src/cn/gem/` (solo illustrazione, niente scritte) e le scritte agganciate alle parole in `Elements10.tsx`. Una rappresentazione per reel, mai riusata in un altro.
- **Gemini** (`scripts/gemini.py`, chiave nel secret di rete): al 20/11 rispondono solo i modelli di testo «flash» (spesso 503: riprovare); i modelli «pro» e quelli che generano immagini rispondono 429 «quota esaurita, controlla piano e fatturazione», i modelli video (Veo) non sono nell'elenco. Quindi Gemini scrive la prima stesura delle illustrazioni come codice (componente React/SVG funzione pura di `t`), con una richiesta precisa: tela, colori del brand, niente testo, `uid` davanti a ogni id, effetti agganciati a tempi passati come proprietà. La stesura si guarda con `npx tsx work/ytcn26/gem_preview.tsx` (una pagina per istante: più copie nella stessa pagina si rubano i `clipPath`) e si rifinisce a mano. Per illustrazioni o clip generate serve la fatturazione attiva sulla chiave.
- **Tagli**: ogni reel è un tratto intero del video (regola del 18/11). Esclusi l'introduzione («in questo video…»), i due pezzi sulla sfida dei 5 giorni («link in descrizione» vale solo per YouTube) e la scheda finale.
- **Circuito in casa (3:55-6:44)**: Daniele è steso o in campo largo, nel ritaglio verticale non ci sta → video a tutta larghezza con il corpo intero, titolo sopra e grafica sotto. Un reel per esercizio, salvo indicazione diversa di Ross (per R5 aveva voluto tutti gli esercizi in un reel solo).
- **Scritte delle grafiche**: Blinker 900 maiuscolo occupa ~0,5 del corpo per lettera; le targhette lunghe si accorciano con le parole di Daniele («Tiene caldo», «Fa traspirare») invece di scendere sotto i 60 px.
- **Tecnica**: `scripts/f_*.ts|sh|py` ora valgono per le serie F e G (`scripts/f_series.ts`: la cartella si ricava dal sorgente del reel); mappa delle inquadrature in `work/ytcn26_shots.json`, parole allineate in `src/cn/words26.json`.
- Pilota: **G2 «i tre strati»** (`layers` in tre tempi, cartellino `hangtag`, raffica `gust`, anelli della sinergia `rings`, `duel` sudore contro gelo, titolo `fog`).

## 2026-11-21 · Serie G, correzioni di Ross sul pilota G2 e via agli altri
- «Mi piace molto, le animazioni sono perfette, forse le farei solo leggermente più grandi ma sempre rispettando le regole degli spazi» → `gfxScale 0.98`, pannelli più alti e alzati con `dy`, disegni ingranditi dentro il pannello; aria sempre ~100 px (`f_place.ts`). Dettagli in `memoria/feedback-spazio-sottotitoli-grafiche.md`.
- «C'è sempre quello stacco brutto prima della CTA» → era **un fotogramma dell'inquadratura successiva** finito in coda all'ultimo pezzo (lampo a 56,30 s). Corretto in `cn_master_shots.py`; nuovo controllo obbligatorio `scripts/f_flash.py` su master e file finale (dentro `scripts/f_all.sh`). Serie F ricontrollata: pulita. Dettagli in `memoria/feedback-finale-prima-della-cta.md`.
- «Poi vai con gli altri» → serie completa di 12 reel (G1…G12). Circuito in casa: un reel per esercizio, video «a finestra» (a tutta larghezza su fondo verde del brand, `window` nel master, ritagli con `scripts/g_wincrops.py`), intestazione fissa con numero e nome dell'esercizio, grafiche nella fascia sopra la finestra (`gfxShift -613`); copertine con `shiftY -0.17`.
- «Dimmi se a qualcuno possiamo attaccare una guida… la CTA deve essere adeguata» → variante della CTA con guida (`offer`, `dm`): STRATI su G2, CIRCUITO su G4-G8; le guide sono da scrivere. Dettagli in `memoria/project-cta-con-guida.md`.
- **Illustrazioni di Gemini** (12 nuove, `src/cn/gem/`, richieste in `work/ytcn26/gemini/`): firma unica `{ t, uid, cues }`, tela 300×300, niente testo; pannello generico `gem` (disegno a sinistra, frase del momento a destra, una fase per parola-aggancio). Due figure sbagliate (mountain climber con le gambe al contrario, squat non profondo) ridisegnate a mano; nel naso corretto un errore di colore. Le figure umane vanno sempre controllate sul foglio (`work/ytcn26/gem_sheet.sh`) prima di usarle.
- **Larghezza delle scritte**: il corpo si calcola con le larghezze vere delle lettere (M e W larghe, I stretta): `fit()` in `Elements10.tsx` («PIÙ TEMPERATURA» usciva dal pannello con la media a 0,54).
- Titoli d'apertura della serie con cinque ingressi diversi (`fog`: fiato, salita, colpo, vento, battitura), uno per reel.
- **Finale con stacco del sorgente negli ultimi secondi** (G1 a 2,1 s dalla fine, G7 a 0,9 s): la dissolvenza verso un'inquadratura diversa mostra due pose sovrapposte (bocciata sui fotogrammi) → scheda «da ricordare» a tutto schermo sul verde della CTA (`takeaway`): sale 9 fotogrammi prima dello stacco, porta il disegno del reel e la frase chiave, l'ultima frase si sente sopra con i sottotitoli, poi la CTA la copre senza stacco. Lo stacco morbido (`f_match.py`) resta solo tra due inquadrature dallo stesso punto di vista (G11, G12).
- **Pannello con disegno**: finché non c'è una frase il disegno sta al centro del pannello e scivola a sinistra quando entra la prima scritta (niente metà vuota per due o tre secondi).
- **Reel a finestra**: l'intestazione fissa sparisce 1,3 s prima della fine del parlato e non ricompare per pochi fotogrammi dopo l'ultima grafica.

## 2026-11-22 · G13 «4 esercizi» a schermo diviso + guida (richiesta di Ross)
- Richiesta: prima quattro video puliti dei singoli esercizi (solo esecuzione, niente sottotitoli: `video-engine/out/ytcn26/esercizi/E1…E4`), poi «un reel con lo schermo splittato in 4, i video muti, un banner in fondo che invita a scaricare una guida su come riscaldarsi quando fa freddo, contenuto veloce»; copertina con titolo e volto di Daniele da una foto del catalogo; reel e guida fatti con le informazioni del video originale. **Prima le anteprime (fotogrammi), poi il via.**
- Reel: composizione `G13-quattro` (`src/cn/Quad4.tsx`, 8 s, muto, senza pannello CTA: la CTA è il banner). Celle 540×640 ritagliate con ffmpeg in `public/ytcn26/quad/`: in alto i due esercizi a terra (corpo in basso nella cella, sotto la zona dell'interfaccia), in basso i due in piedi; etichette con numero e nome; banner crema con bordo lime tra 1296 e 1494 px, bordo destro a 950 px. Parola: CIRCUITO (la stessa dei reel G4-G8).
- Jumping jack: l'inquadratura stretta è una ripresa a mano che scende sulle gambe e risale (374,75-386,64): per la cella si usa il campo largo (371,5-374,7) e poi il mezzo busto da 380,9.
- Guida: bozza in `video-engine/work/ytcn26/guida/guida.html` (pagine 1080×1350, stile del marchio, solo parole e numeri di Daniele).
- Foto di Daniele: il collegamento `FOTO CORRERE NATURALE (catalogo).url` sta sul PC di Ross (cartella non offerta alle sessioni cloud); su Drive c'è `Marketing Correre Naturale / Foto / Daniele Vecchioni - brandizzato CN….zip` (867 MB) ma non è scaricabile da qui (serve l'accesso, il connettore si ferma a 10 MB). Nelle anteprime c'è un fotogramma del video come segnaposto.
- **22/11, correzione di Ross sulle anteprime**: «nel reel i video devono prendere tutto lo schermo uno sotto l'altro, lo schermo deve essere suddiviso in 4 fasce orizzontali e poi in fondo il banner con scarica la guida» → `Quad4.tsx` rifatto a quattro fasce 1080×322 (`public/ytcn26/quad/b1…b4.mp4`), banner «Scarica la guida gratuita · Come scaldarsi quando fa freddo · Commenta CIRCUITO» tra 1300 e 1496 px (sotto c'è l'interfaccia di Instagram: resta il verde del marchio). Affondi e jumping jack sono in piedi e in una fascia orizzontale non stanno interi: si usano le inquadrature strette dell'originale (gambe che affondano; busto, piedi e mezzo busto del jumping jack).
- **Guida**: «usa come immagini fotogrammi del video originale e devi riportare tutte le info del video originale anche come parti di testo: dobbiamo dare qualcosa in più rispetto a ciò che c'è nel reel» → 17 pagine con i quattro consigli completi (`work/ytcn26/guida/build.py`, `export.js`). `export.js` controlla che nessun blocco superi i 1282 px (piè di pagina) prima di fare il PDF.
- La copertina di G13 ha ancora un fotogramma del video al posto della foto del catalogo (non raggiungibile dal cloud).
- **22/11, seconda correzione su G13**: «il reel continua a non andare bene, i video devono prendere tutto lo schermo anche in verticale» → v2: quattro fasce da 480 px (4 × 480 = 1920), nessuna zona di colore pieno. Con fasce così alte il corpo sta intero in tutte (campo largo dell'originale). Il banner sta SOPRA il video: per non coprire un esercizio va dove c'è parete libera, cioè in cima all'ultima fascia, che per questo è un esercizio a terra (ordine dall'alto: mountain climber, affondi, jumping jack, ponte; niente numeri perché non è l'ordine del circuito). Riga con la parola da commentare in alto (1460-1520 px), «e scarica la guida gratuita» sotto; bordo basso del banner a 1594 px. Le fasce ci sono dal primo fotogramma (niente nero in apertura: `f_qa.py` lo segnalava).
- **Regola**: quando Ross chiede «tutto lo schermo» il video va a pieno fotogramma; le zone sicure di Instagram valgono per scritte e banner, non per il video. Niente fasce o fondi di colore pieno per «fare spazio» alla grafica.
- **23/11, terza correzione su G13**: «il titolo iniziale deve durare un secondo in più e avere uno sfondo trasparente un pelo più scuro, poi il banner deve essere la quinta fascia orizzontale in fondo» → v3: titolo a schermo per 2,5 s con velo a 0,72 (prima 1,5 s e 0,55); quattro fasce video da 368 px nell'ordine del circuito, con numero e nome, e quinta fascia (1472-1920 px) con «Commenta CIRCUITO» e «e scarica la guida gratuita» nelle prime righe (entro ~1640 px); più in basso, dove Instagram mette nome e didascalia, solo le pagine della guida come decorazione. Le etichette degli esercizi entrano quando il titolo è uscito.
- **23/11, G13 approvato nell'impaginazione** («va bene, unica cosa deve durare di più») → v4 da 13 secondi (era 8). Le fasce non si allungano ripetendo a vuoto: mountain climber e ponte hanno 13 s di campo largo continuo; agli affondi si aggiunge l'inquadratura ravvicinata 329,0-333,3; il jumping jack ha solo 10,3 s di girato, quindi negli ultimi 2,7 s riparte dal campo largo. Formato di riferimento per i prossimi reel «a fasce»: quattro fasce video da 368 px + quinta fascia banner, titolo 2,5 s con velo 0,72.
- **23/11, G13 a 30 secondi** («ma riesci ad arrivare a 30 secondi?») → v5 da 30 s (900 fotogrammi). Le fasce si costruiscono con `python3 scripts/g13_bands.py` (pezzi e ritagli scritti lì): mountain climber, ponte e affondi usano tutte le inquadrature dell'originale senza ripetersi (negli affondi il campo largo è ritagliato dal petto in giù, perché in piedi non sta nella fascia); il jumping jack ha solo 14 s di girato e passa due volte. Nella ripresa stretta a mano del jumping jack il ritaglio segue la camera che scende sulle gambe e risale (espressione `JJ_Y`).


## 2026-11-24 · Serie G, revisione di Ross su tutti e 13 i reel (dopo aver visto le anteprime)
Correzioni ricevute, reel per reel, e che cosa c'era dietro (cause trovate guardando i file fotogramma per fotogramma):
- **«IMPORTANTE: togli la musica da tutti i video»**. Il sorgente «YTCN26 NO SCRITTE» ha una musica bassa di sottofondo dentro l'audio (pause a −42 dB): non l'avevo tolta, contro la regola del 14/11 (nei reel non si consegna musica). Ora la si toglie UNA volta dal sorgente (`python3 scripts/g_voce_src.py public/ytcn26/ytcn26_src.mp4`: voce = audio − musica isolata; l'originale resta come `_conmusica.mp4`) e tutti i master escono senza musica (pause a −57 dB, voce invariata). **Regola: su ogni sorgente nuovo si misura il livello delle pause prima di montare; se c'è musica si toglie dal sorgente.**
- **«L'inquadratura di Daniele è tagliata, la spalla a sinistra è tagliata» (G1), «il volto finisce fuori inquadratura» (G4), «le inquadrature frontali sono tagliate» (G9)**. Errore mio nella mappa delle inquadrature di YTCN 26: la x del volto era salvata come CENTRO e il master la leggeva come bordo sinistro, quindi ogni ritaglio era spostato a destra di mezzo volto (Daniele a sinistra, fuori dal bordo nei primi piani di tre quarti). Mappa corretta (`work/ytcn26_shots.json`, x = bordo sinistro come nella serie F), master rifatti. **Regola: dopo ogni master si guarda un foglio di fotogrammi con una riga per inquadratura e si controlla che il volto sia al centro.**
- **Finale prima della CTA** (G2: «si vede che parla ma non c'è suono», G4: «taglio orribile», G9: «stacco troppo netto», «controlla sempre lo stacco prima della CTA»). La coda «andata e ritorno» (`ping`) faceva scorrere all'indietro l'ultima frase: sembrava un parlato muto di quasi un secondo, e poi il pannello entrava di colpo. In questo sorgente l'inquadratura cambia 2-10 centesimi dopo la fine di ogni frase, quindi non c'è video buono dopo l'ultima parola. **Nuova regola del finale: dopo l'ultima parola non resta nessun video.** La CTA comincia a salire 0,4 s PRIMA della fine del parlato (`ctaLead 0.4`, salita morbida di 12 fotogrammi che accelera e rallenta) e finisce di coprire sull'ultima sillaba, che si sente sopra il pannello; coda di 3 fotogrammi nascosta (`tailSeconds 0.1`, `tailLive 0`). Niente `ping` sul parlato.
- **«Tutte le CTA hanno parole troppo diverse, mettine una tipo freddo uguale per tutte»** → parola unica della serie: **FREDDO** (`PAROLA` in `reels26.ts`, anche nel banner di G13 e nelle didascalie). La guida che esiste è una sola, «Come scaldarsi quando fa freddo»: le CTA con guida (G2, G4, G13) ora la chiamano così.
- **G1, G3, G10: «l'omino dell'animazione è orribile, crea animazioni più realistiche con Gemini o ChatGPT, anche in 3D, dimmi che strumenti dobbiamo collegare»**. Le figure umane disegnate in SVG non vanno (era già scritto l'11/11: «illustrazioni disegnate a mano: dozzinali»). Strumenti: Gemini genera immagini e video solo con la fatturazione attiva sulla chiave (al 24/11 ancora «quota esaurita»); Canva AI è collegato ma ogni generazione va chiesta a Ross; per ChatGPT serve una chiave API di OpenAI. Senza collegare nulla: **corridore 3D in Blender** (corpo umano MakeHuman CC0 con scheletro, vestito a strati: `scripts/b3d/`, modelli in `work/b3d/`), reso a fasi che si agganciano alle parole (`src/cn/gem/B3D.tsx`). Pilota su G1, da far approvare prima di applicarlo agli altri.
- **«Non vedo nessun effetto» (G1), «né effetti né animazioni, noioso e poco dinamico» (G4)**: oltre ai pannelli servono effetti veri. Nel motore: `zooms` (avvicinamenti lenti nei passaggi senza grafica), `ambient` (gelo o calore sui bordi dello schermo, agganciato alla parola), lo schianto `slam` sulle parole forti.
- **G4**: banner fisso dall'inizio alla fine con la CTA per ricevere il circuito completo (`banner` nelle props: una riga sotto i sottotitoli, dentro la zona sicura).
- **G5-G8 (reel a finestra)**: «le scritte sopra sono fuori dal riquadro» → il corpo delle scritte ora si calcola con le larghezze VERE delle lettere di Blinker Black (`src/cn/blinker900.json`, misurate sul file del font) e con 32 px di margine; «la transizione tra il video orizzontale e le bande verdi sia sfumata» → `winFeather 90`; «sottotitoli leggermente più in basso e più grandi» → `capSize 76`, `capShift 96`; grafiche un po' più in alto (`gfxShift -640`); **«non mettere CTA»** → `ctaSeconds 0`. G6: «il video deve iniziare da quando parla del ponte glutei» → parte da «il ponte per i glutei» (275,5 s del sorgente).
- **G9**: «metti un'introduzione tipo "quando corriamo al freddo" e poi parti con il video, perché così sembra non ci sia soggetto» → `intro` (scheda a tutto schermo prima del video); «ha degli scatti» = gli stacchi del sorgente resi peggiori dal ritaglio spostato e diverso per inquadratura.
- **G11, G12**: «stessi errori e correzioni». **G13**: Ross, poco dopo: «scusa, G13 va bene, lascialo stare» → resta la v5 com'è (banner con la parola CIRCUITO), non si tocca.
- **Stacchi dentro la stessa camera** (gli «scatti» di G9): il video di partenza ha molti tagli fatti restando sulla stessa camera (pause tolte). Se ogni pezzo ha il suo ritaglio, a ogni taglio l'inquadratura si sposta di 30-80 px e sembra uno scatto. `python3 scripts/g_unify.py work/ytcn26_shots.json` dà ai pezzi consecutivi della stessa camera lo stesso ritaglio (25 gruppi nel video). Da fare su ogni mappa nuova prima dei master.
- **Errore mio da non ripetere (24/11)**: ho lanciato insieme la coda dei master, un render Remotion, il render 3D di Blender e dei fotogrammi di controllo: la macchina si è riavviata e le code sono andate perse (mezz'ora buttata). La regola c'era già (13/11: un solo lavoro pesante alla volta). Ora c'è la **coda unica** `scripts/g_runner.sh` (esegue una riga alla volta da `work/queue.txt`, le righe si aggiungono mentre gira; log in `out/runner.log`): master, render Remotion e render Blender passano tutti da lì. Accanto alla coda sono ammessi solo fotogrammi singoli di controllo.
- **Corridore 3D** (dopo il «continua con il resto» di Ross): un'azione diversa per reel, tutte con lo stesso personaggio (`scripts/b3d/render.py -- <set>`): G1 strati che si accumulano / infreddolito → corsa → caldo; G3 mani e testa scoperte da cui esce il calore → guanti e fascia → cappello; G4 jumping jack dentro casa; G9 al passo con l'intensità bassa, poi corsa leggera con la batteria piena; G10 testa di profilo con l'aria che entra (gelida dalla bocca; dal naso si scalda, si umidifica, viene filtrata); G11 corsa leggera con l'onda del respiro (regolare verde, affanno rossa); G12 discesa nello squat naturale profondo. La figura vestita di scuro sta su un fondale verde chiaro dentro il pannello (su fondo scuro non si leggeva). Nei pannelli dei quattro esercizi (G5-G8) Ross non ha chiesto modifiche ai disegni: restano; la scheda finale di G7 è senza disegno.
- **Ultima grafica e CTA**: con la CTA che sale 0,4 s prima della fine, l'ultima grafica deve finire almeno mezzo secondo prima della fine del parlato (controllato con `validate-reels.ts` + foglio del finale).

## 2026-11-25 · Consegna a livelli editabili (richiesta di Ross, vale per tutti i reel da oggi)
- Ross: «i reel che mi restituisci posso lavorarli in CapCut?» e poi «Video pulito + livello grafiche separato su fondo trasparente. Da oggi in poi puoi restituirmi i reel così? Così non spreco credito di utilizzo per cose che posso cambiare a mano, ogni cosa deve essere editabile. E alla fine decido io se va bene oppure se portarlo in CapCut».
- **Ogni reel si consegna in due forme**: il reel finito (come prima) **e** la cartella a livelli `out/<serie>/livelli/<ID>/`: `00_video.mp4` (video pulito con l'audio, movimenti di camera dentro, nessuna scritta), una `.mov` ProRes 4444 con trasparenza per **ogni** grafica (solo il tratto in cui è a schermo, a pieno fotogramma 1080×1920 così cade già al posto giusto), `80_sottotitoli.mov` (stile del brand) + `sottotitoli.srt` (testo modificabile), `90_cta.mov`, apertura/banner/intestazione se ci sono, `MONTAGGIO.txt` con l'inizio di ogni file sulla linea del tempo, `didascalia.txt`. Script: `npx tsx scripts/cn_layers.ts ID` → `bash out/<serie>/livelli/ID/lista.sh` (nella coda unica). Nel motore: prop `layer`.
- **Correzioni piccole** (testi, tempi, posizioni, togliere una grafica, una parola dei sottotitoli): le fa Ross a mano in CapCut. Si rifà un render solo per ciò che a mano non si può fare (master, tagli, audio, nuove animazioni, 3D).
- Limite noto: lo «schianto» scuote la camera sul video: nel video pulito la scossa non c'è (resta solo la scritta nel suo livello).

## 2026-11-25 · Strumenti gratuiti (Ross: «non posso spendere soldi, devono essere totalmente gratuiti, non solo animazioni ma anche effetti e altro»)
- **Solo strumenti gratuiti.** Niente fatturazione Gemini, Runway, Kling, ElevenLabs a pagamento.
- Installati e provati il 25/11: ritaglio di Daniele dallo sfondo (`scripts/ai/cutout.py`, RobustVideoMatting: per le scritte DIETRO la persona), mappa di profondità (`scripts/ai/depth.py`, Depth Anything V2: parallasse e sfocatura del solo sfondo), immagini generate sul processore (`scripts/ai/image.py`, SD-Turbo: materiali e atmosfere, non persone).
- Siti gratuiti approvati nell'ambiente: Poly Haven, LottieFiles, Mixkit, GitHub, PyTorch.
- Da Ross (gratis, a mano): animazioni Mixamo per il corridore 3D (Y Bot, FBX, senza skin, 30 fps) in una cartella Drive; immagini dall'app Gemini con il limite gratuito su richieste scritte da me; riprese di Daniele in verticale (corsa al freddo, guanti, fiato, esercizi di lato).
- Disco: ~11 GB liberi in tutto. I modelli pesano (SD-Turbo 4,9 GB, Whisper turbo 1,6 GB): dopo ogni consegna si cancellano i render grezzi `_raw.mp4` e i fogli di controllo.

## 2026-12-01 · Calendario dell'Avvento (stories + post fisso)
- Prima versione (grafica piatta: pacco che si apre, griglia di caselle crema): Ross «Non mi piace, puoi cercare delle idee su Pinterest o Canva?». Pinterest e Canva pubblici non sono raggiungibili dall'ambiente: le idee si propongono disegnate, oppure Ross manda la reference.
- **Reference di Ross** (registrazione da Pinterest): casetta-calendario 3D con gli sportellini di misure diverse e i numeri sparsi; la camera si avvicina allo sportello del giorno, il numero si accende, lo sportello ruota sul cardine verso la camera, si entra nella luce, lampo chiaro, contenuto. Richiesta: «vorrei che la casellina si aprisse in quel modo ogni giorno e poi apparisse la schermata con il regalo da aggiungere ogni giorno diverso, ma deve essere qualcosa di fluido e bello».
- **Come è fatto**: la casetta è un render 3D di Blender con i colori del brand (`scripts/b3d/avvento_casa.py`: sportelli verdi, numeri crema in Blinker Black, pomelli lime, logo bianco sul timpano, dritto e senza ombre), fatto UNA volta ad alta risoluzione; `scripts/avvento_assets.py` ritaglia sportelli e numeri; l'animazione è in Remotion (`src/avvento/Casetta.tsx`), uguale per i 24 giorni tranne lo sportello. Schermata del regalo: riquadro vuoto e fermo, stesse coordinate della prima richiesta (x 90-990, y 620-1480; libero y 1500-1660 per l'adesivo link).
- **Post fisso** (richiesta nuova): 1080×1350 con la casetta tutta chiusa e solo la scritta «Il calendario dell'Avvento di Correre Naturale» (`Avvento-post`).
- Procedura confermata: prima il pilota (lancio, casella 1, post), le altre 23 caselle solo dopo l'ok di Ross.
- Quando una grafica «non piace» senza dettagli: non rifare varianti dello stesso stile, chiedere/aspettare una reference e replicarne lo schema misurato.
- **Correzioni di Ross sul pilota della casella 1 (1/12)**: «deve durare un po' di più la parte iniziale in cui si vede la casetta intera» → 1,5 s in più di veduta intera prima dell'avvicinamento (`HOLD` in `Casetta.tsx`); «devi farmi un video a parte della casella» → oltre al video intero si consegnano le due metà: `avvento-NN-apertura.mp4` (casetta → sportello → luce) e `avvento-NN-regalo.mp4` (dalla luce alla schermata, 8 s); nella schermata «il logo deve essere in basso sotto il riquadro bianco e la scritta casella deve essere più grande» → logo a y 1510-1594, «CASELLA» corpo 88 in alto. Per ora solo la casella 1 (doveva pubblicarla subito).
- **Post fisso (1/12)**: Ross «la scritta e la casetta non devono sovrapporsi» (la riga «DI CORRERE NATURALE» sfiorava la punta del tetto). Rifatto con la casetta più piccola e più in basso: almeno 70-80 px vuoti tra l'ultima riga di testo e il punto più alto dell'oggetto. Vale per ogni grafica: testo e soggetto mai a contatto, lo spazio tra i due si controlla sul fotogramma finale prima di consegnare.
- **Post fisso, seconda correzione (1/12)**: Ross «non mi piace la scritta e deve esserci il logo». Il logo messo sul timpano della casetta (dentro il render 3D) non vale come logo: ci vuole quello ufficiale, piatto, ben visibile. Sul timpano ora c'è la data in rilievo («1–24 DICEMBRE», opzione `--timpano` di `avvento_casa.py`) e il logo bianco sta nel titolo. Mandate tre proposte di titolo (`Avvento-post-a|b|c`): A maiuscole/minuscole con «Avvento» in lime, B pillola crema, C logo dentro il titolo. In attesa della scelta.
- **Post fisso, scelta di Ross (1/12)**: «mi piace la versione 1 con la scritta leggermente più in basso» + «mancano riferimenti natalizi». Versione A (logo bianco in alto, «Il calendario dell'Avvento» con «Avvento» in lime), titolo 26 px più giù; nella scena 3D (`--natale`): due abeti con punta innevata, stella e palline, pacchi regalo con il fiocco, filo di lucine lungo le falde del tetto, più neve sul tetto; neve che cade solo sullo sfondo (mai sopra logo, titolo, numeri). Tutto nei colori del brand (niente rosso). **Per i contenuti di Natale i riferimenti natalizi vanno messi subito**: neve, abeti, regali, lucine, stelle.

## 2026-12-05 · Tre video lunghi (YTCN 32, 30, 27) nello stile «pro» delle reference Pinterest
- **Richiesta di Ross (5/12)**: tre video lunghi di YouTube su Drive + bacheca Pinterest «Reel CN» → «il maggior numero possibile di reel di senso compiuto», «editing spettacolare e molto professionale che attiri l'attenzione utilizzando le reference», tutto nell'identità del brand; reel **finiti** («non devo metterci più mano»), dinamici anche se la ripresa è statica, «molti effetti»; **niente musica, solo suoni** (la musica la mette lei su Edits); per ogni reel trascrizione e scheda; **un video alla volta, un reel alla volta, consegnati uno alla volta** («non devi sovraccaricare il computer»).
- **Reference**: analisi in `video-editing/reference/pinterest-reel-cn.md` (25 pin su 44 visibili senza accesso; gli altri 19 vanno chiesti a Ross).
- **Stile «pro» nel motore** (`look: "pro"` in `CNReelProps`, grafiche in `video-engine/src/cn/Elements11.tsx`):
  sottotitoli senza scatola, parola per parola, paroline piccole e parole piene grandi, lime solo sulla parola detta, alone scuro sfumato dietro (sulla maglia c'è il logo verde); colore e vignetta leggeri sul video; scossa di camera sugli arrivi a schianto; suoni (`sfx`, file di `public/rs/assets/sfx`, volume 0,2-0,45) agganciati alle parole come le grafiche.
  Grafiche nuove, tutte con `y` = bordo alto (frazione dell'altezza) controllato da `scripts/f_facecheck.ts`: `tier` (riga piccola + parola GRANDE, pagine agganciate alle parole; è anche l'hook, al posto dei sottotitoli), `xlist` (righe cancellate in corallo oppure con la spunta lime), `miles` (traguardi su una linea), `pillar` (carta verde numerata che galleggia, con icona di oggetti), `stagepro` (momento «palco»: Daniele scontornato con `scripts/ai/cutout.py` su fondo verde brand a raggi, titolo dietro la testa).
- **Regole fissate sul pilota H1** (guardando i fotogrammi): nel palco il titolo sta SOPRA la testa e la testa può solo sfiorarlo (con Daniele al 78 % «LA TUA CORSA» finiva dietro la testa: portato al 70 %); il palco si apre a cerchio prima che Daniele arretri (lo scontorno combacia con il video: niente doppio) e si chiude con uno stacco netto sul cambio di inquadratura del girato; lo scontorno parte mezzo secondo prima del palco (i primi fotogrammi di RVM sono incerti); nessuna scritta oltre x 0,90 (l'etichetta «maratona» usciva a destra); ogni scritta resta almeno 1 s: le parole di un elenco si accumulano, non si sostituiscono; dove la grafica ripete parola per parola il parlato (hook, «No, no») i sottotitoli si spengono (`hideCaps`), altrove restano.
- Serie H = YTCN 32 (`src/cn/reels32.ts`, parole `words32.json`, mappa inquadrature `work/ytcn32_shots.json` fatta con `scripts/h_shotmap.py` + `g_unify.py`, parole ripulite con `scripts/h_words.py` prima di `cn_align.py`). Parola da commentare: VELOCE.
- **Risposta di Ross al pilota H1 (5/12)**: «H1 mi piace. Unica cosa: i suoni che hai inserito sono troppo alti come volume, sono troppi e sono sempre gli stessi». Regola dei suoni nello stile «pro»: **uno per grafica** (non uno per riga o per parola; in H1 da 33 a 13), **tutti diversi** dentro lo stesso reel (lo stesso file al massimo due volte, a distanza), **15-20 dB sotto la voce** (`vol` 0,07-0,18: i file hanno il picco a 0 dB, la voce è a −18 di media); anche il clic della CTA va tenuto basso: nella finitura della serie H `CTA_S=8.1` (con `ctaLead` il pannello parte 0,07 s prima e la finestra che abbassa il clic lo mancava: picco a −2,4 dB in v1, −12 in v2). Correzioni solo di audio: `npx tsx scripts/h_audio.ts ID v1 v2` rifà la traccia (voce + suoni + clic) sul video già renderizzato, senza rifare il render.
- **Secondo carattere (Ross 5/12)**: «puoi inserire un altro carattere che sta bene con Blinker, non è un problema. Però Blinker deve rimanere quello principale». Scelto Instrument Serif corsivo (Google Fonts, gratuito) SOLO per le righe piccole di accompagnamento (`font2: "serif"` nel reel, da H2); parole grandi, numeri, sottotitoli, CTA e copertine restano in Blinker. H1 resta com'è (approvato).
- **Pulizia (ok di Ross 5/12 per la serie F)**: cancellati i master e i temporanei di YTCN 22 (`public/ytcn22/masters/*.mp4`, `tmp_*`: 3,1 GB, rigenerabili da sorgente + `work/ytcn22/*.json`); restano sorgente, mappe e reel consegnati. La serie G non è stata toccata (l'ok riguardava la F).
- **Pinterest**: senza accesso la bacheca mostra solo i primi 25 pin; la password non si scrive in chat e non si usa l'account di Ross. Soluzione proposta: spostare i pin non visti in una seconda bacheca pubblica (≤ 25 pin) e mandare il link, oppure mandare i link dei singoli pin.
- **H2 (5/12)**, primo reel con il secondo carattere: grafiche nuove in `src/cn/Elements12.tsx` (`blocks` mattoni delle 7 fondamenta, `formula` velocità = passo × cadenza, `level` livella dell'equilibrio); il palco può stare tra due stacchi del girato (`hardIn`, fondo ad anelli `bg: "rings"`): lo scontorno si fa sul solo tratto, con mezzo secondo di primo fotogramma ripetuto in testa (`tpad`) per scaldare RVM. Tra una grafica e la successiva il validatore vuole almeno 0,1 s.
- **H3 (5/12)**: grafiche in `src/cn/Elements13.tsx` (`metro` metronomo che batte, `appcard` scheda dell'app in tre passi con quadrante, `flip` interruttore «sempre acceso» che si spegne, `steady` battiti che si mettono in riga); fondo del palco `bg: "bars"`. Il reel parte a metà frase («…come migliorare la cadenza») perché quelle quattro parole fanno da titolo: taglio nella pausa di 80 ms prima di «come».
- **H4 (5/12)**: il tratto dei saltelli (68 s) è diviso in due reel, H4 «perché» e H5 «come si fanno» (la serie passa da sette a otto reel). Grafiche in `src/cn/Elements14.tsx` (`rush` titolo che arriva di corsa con le scie, `load` bilanciere che si carica, `trio` tre qualità in colonna con il simbolo, `hop` lettere che saltellano, `coil` molla + etichette, `spot` palla che rimbalza sul posto a tempo, `gauges` due barre che si riempiono + titolo, `rebound` traiettoria dei rimbalzi); fondo del palco `bg: "dots"`, aperto a cerchio dentro l'inquadratura e chiuso sullo stacco. Guardando i fotogrammi: le etichette e le righe delle barre erano più piccole dei sottotitoli, portate a 64-86 px (le scritte delle grafiche restano sempre più grandi dei sottotitoli, anche dentro pillole e righe).
- **H5 (5/12)**: grafiche in `src/cn/Elements15.tsx` (`ask` domanda che si ribalta in avanti, `passo` passo numerato con il suo disegno di oggetti: suole che si allargano, contatore dei bpm a rullo, palla sui battiti, scarpa che bacia terra con il tallone; `duetto` parola leggera che galleggia + parola ferma tra quattro angoli, `power` scoppio sulla parola potente, `firststep` righe a gradini con la freccia); fondo del palco `bg: "waves"`. Il reel parte da «Come eseguirli?»: il soggetto lo dà la riga piccola dell'hook («Saltelli con il metronomo»). Guardando i fotogrammi: il numero del passo entra insieme al titolo (da solo, a lato, sembrava un errore); una parola che arriva con il rimbalzo va misurata sul punto più largo del rimbalzo (POTENTISSIMO toccava i bordi). Suoni: non su tutte le grafiche quando il reel è corto (7 in 30 s).
- **H6 (5/12)**: anche il tratto del sistema energetico è diviso in due (H6 «il motore aerobico e le tre marce», H7 «perché le marce aerobiche»): la serie arriva a nove reel. H6 parte da «La base per sostenere la velocità…» (senza «E poi c'è il sistema energetico», che da solo non regge). Grafiche in `src/cn/Elements16.tsx` (`slab` righe che cadono su una base, `tacho` contagiri con la lancetta che sale sulla parola, `cogs` tre ingranaggi che girano ingranati, `shifter` leva del cambio che scende di tacca in tacca mentre le marce si aggiungono); fondo del palco `bg: "chevrons"`. In un elenco detto con la stessa formula («la marcia di corsa…» tre volte) ogni riga entra sull'inizio della formula, non sulla parola finale: così anche l'ultima resta almeno un secondo prima della chiusura.
- **H7 (5/12)**: grafiche in `src/cn/Elements17.tsx` (`why` parola gigante elastica + righe battute a macchina con il cursore, `fuel` batteria che si carica, `pulse` tracciato del battito che scorre, `ramp` freccia che scende + gradini che salgono piano); i tre vantaggi hanno la stessa intestazione (numero in un quadrato lime + riga piccola con il verbo detto da Daniele) ma un disegno diverso ciascuno; fondo del palco `bg: "stripes"`. Categoria: Martedì Educativo; spiega dei meccanismi (grassi come energia, efficienza cardiovascolare, carico graduale) ma nel video non si citano studi, quindi non è un Lunedì Scientifico (stessa scelta fatta per YTCN 22).

- **H8 (5/12)**: grafiche in `src/cn/Elements18.tsx` (`kick` due parole che arrivano dai lati e si scontrano con le scintille, `donut` anello che si riempie fino alla quota con i numeri che salgono, `trend` linea che sale punto dopo punto, `listen` onde d'ascolto, `unlock` lucchetto che si apre sulla parola, `gate` casella che si spunta); fondo del palco `bg: "bubbles"`. Nel palco le righe dopo la prima possono avere il loro tempo (`lineAt`, secondi dall'inizio del palco): in un elenco detto a voce ogni riga entra sulla sua parola, non a cadenza fissa. Guardando i fotogrammi: due parole affiancate in una riga `flex` vogliono lo spazio in pixel calcolato sul corpo del testo (con `em` prendeva il corpo del contenitore e le parole si attaccavano).
- **Palco a figura intera (Ross 5/12, su H1 v2: «perché in animazioni come questa la figura è tagliata lateralmente? Mettila per intero»)**: nel palco (Daniele scontornato che arretra sul fondo verde) spalle e braccia finivano tagliate in verticale, perché lo scontorno era fatto sul master 9:16 e rimpicciolendolo si vedeva il bordo del ritaglio. Regola: lo scontorno del palco si fa SEMPRE su un ritaglio più largo dello stesso sorgente (`scripts/h_stage.py ID cutFrom durata uscita.mov [0.5]`: stessa altezza, stessa scala e stessi fotogrammi del master, largo 1728 px invece di 1080; controlla da solo che il centro combaci con il master) e nell'elemento si scrive `cutW: 1728`. Vale per ogni grafica in cui la persona scontornata viene rimpicciolita o spostata: mai un bordo dritto su spalle, braccia o mani; se il sorgente stesso non ha la figura intera, si sceglie un'altra inquadratura. Rifatti tutti i palchi della serie H (H1 v3, H2-H7 v2, H8 e H9 già così dalla v1); nelle revisioni cambia solo il palco.
- **H9 (5/12)**: ultimo reel di YTCN 32; parte da «Migliorare la velocità…» (senza «Come hai capito,», che rimanda al video lungo). Grafiche in `src/cn/Elements19.tsx` (`stretch` titolo con le lettere larghe che si serrano + riga con la punta, `pills3` tre pastiglie numerate: piena quella detta in quel momento, `silos` due scomparti separati con il tratteggio che scorre, `invest` colonne che crescono a ogni voce, `levels` tre gradi con i galloni, `plus` due righe con il segno più e le stelle); fondo del palco `bg: "orbits"`, righe del palco tutte dello stesso corpo (`lineSize`). L'ultima parola del parlato («meglio») cade dopo il termine dell'ultima grafica (che deve chiudersi mezzo secondo prima della fine del parlato): la riga «Correre meglio» entra su «saper», un secondo prima. Categoria: Martedì Educativo (riassunto della serie; nel parlato non c'è l'offerta).
- **Bacheca Pinterest da rileggere ogni volta (Ross 5/12: «vorrei che ogni volta controllassi la bacheca per editare ogni volta i video in maniera originale»)**: prima di progettare ogni nuova serie (e ogni reel pilota) si rilegge la bacheca «Reel CN» e si scelgono schemi NON ancora usati nelle serie precedenti; in `reference/pinterest-reel-cn.md` si annota che cosa si è preso e per quale serie. Come si legge (provato il 5/12, senza accesso): la bacheca è pubblica, pagina `www.pinterest.com/rossellaferaco/reel-cn/` e feed `…/reel-cn.rss`; senza login si vedono solo i 25 pin più recenti (il feed arriva fino all'ultimo aggiunto). Non esiste un connettore Pinterest e non si entra con l'account di Ross (mai password in chat): per vedere tutto servono bacheche pubbliche da non più di 25 pin, oppure una cartella Drive con le reference.
- **Serie J = YTCN 30 (6/12)**: «C'è davvero un momento migliore per correre? Mattina o sera», 14 reel, parola **ROUTINE**. Whisper su questo video ha tolto punteggiatura e maiuscole: il testo dei sottotitoli viene dalla trascrizione scritta a mano (`consegne/trascrizioni/YTCN30_trascrizione.md`) e i tempi dalle parole allineate (`scripts/j_words_text.py`, che stampa ogni tratto che non combacia: da leggere). Stile: `look: "pro"` con gli schemi della SECONDA bacheca non usati nella serie H (niente palco verde): si annota in `reference/pinterest-reel-cn.md` che cosa si prende reel per reel.
- **J1 (6/12)**: parte da «Il momento migliore per correre è quello in cui puoi correre» (la domanda d'apertura del video lungo va a J13). Grafiche in `src/cn/Elements20.tsx`: `echo` (parola enorme ripetuta su due righe DIETRO la testa: Daniele scontornato dal master alla sua grandezza, quindi niente scontorno largo; le due righe sono sfalsate, così le lettere che la testa copre in una si leggono nell'altra), `puzzle` (due tessere che si incastrano), `circled` (frase con il cerchio a mano attorno alle parole chiave, sottotitoli spenti perché ripete il parlato), `scard` (scheda piena a tutto schermo con una parola e un oggetto: entra dal basso e finisce sullo stacco del girato, 1,7 s), `icons3` (tre cerchi con icona che si accendono uno alla volta), `neon` (luce spenta: fondo quasi nero, Daniele arretra con lo scontorno largo di `h_stage.py` e sopra la testa si accende un'insegna al neon; entra sullo stacco, esce tornando alla grandezza piena, dove lo scontorno combacia con il video). Regola ricavata dai fotogrammi: quando una voce arriva a meno di un secondo dalla fine della grafica, o la grafica prosegue dentro l'inquadratura dopo (`puzzle`, `circled`) o le voci sono lì dall'inizio spente e si accendono sulla parola (`icons3`): così ogni scritta resta almeno un secondo.
- **J2 (6/12)**: parte da «Non siamo tutti uguali» (senza «D'altronde», che rimanda alla frase prima). Grafiche in `src/cn/Elements21.tsx`: `soft2` (parolone morbide in minuscolo sul petto, senza contorno), `route` (percorso tratteggiato con il segnaposto sotto la scritta), `dayline` (cursore della giornata: alba, sole, luna; il pomello va sulla tappa detta), `rewrite` (una barra passa, cancella e riscrive le due righe), `alarm` (sveglia che suona accanto alla scritta), `press` (parola schiacciata da due frecce e poi barrata), `halo` (fondo chiaro con un disco verde e gli anelli dietro Daniele scontornato largo: si apre a cerchio dentro l'inquadratura e finisce sullo stacco). Nei primi quattro secondi le due grafiche ripetono il parlato parola per parola: i sottotitoli partono dopo (`capFrom`), così non lampeggiano nei tre fotogrammi tra una grafica e l'altra. Guardando i fotogrammi: un oggetto in fondo a una riga (il segnaposto) non deve salire sopra la scritta: il percorso sta più in basso della riga.
- **J3 (6/12)**: «La regolarità è tutto», 52 s, Lunedì Scientifico (cita lo studio del Journal of Physiology). Grafiche in `src/cn/Elements22.tsx`: `gopen` (apertura in sola grafica: quadrante, griglia e riga verde, poi si scioglie sul video), `notbut` (due pastiglie: la prima barrata, la seconda verde con la chiave che gira), `beatline` (parola + fila di tacche con il punto che salta sempre con lo stesso passo), `link2` (due barre che si riempiono, la seconda cambia testo), `loop2` (due frecce che girano in cerchio accanto alle due parole), `balance` (asse che si mette in piano), `study` (scheda chiara sul petto + fogli di ricerca in profondità DIETRO Daniele scontornato: lo scontorno resta a grandezza piena, quindi basta `scripts/ai/cutout.py`), `sync` (due orologi che si mettono alla stessa ora), `week` (sette giorni che si spuntano). Guardando i fogli: il punto che salta non deve mai toccare la parola (tacche più in basso); il nome della rivista almeno 64 px (scheda larga 940); le voci di una lista con la spunta si accorciano («Più efficacia», «Più adattamento») invece di rimpicciolire il carattere. Il controllo `validate-reels` segnala «lettura 0,73 s» su `icons3` di J1: è un falso allarme, le tre etichette sono a schermo dall'inizio e si accendono sulla parola.
- **J4 (6/12)**: «5 vantaggi di correre al mattino», 58 s, Martedì Educativo. Il taglio parte da 151,22 e non da 151,18: il primo fotogramma del master era ancora dell'inquadratura precedente (dopo ogni master guardare se la ricerca degli stacchi segnala il fotogramma 1). Grafiche in `src/cn/Elements23.tsx`: `hook5` («5 vantaggi» e i cinque pallini che si accendono in fila), `stepn` (intestazione a passi «1 — 2 — 3 — 4 — 5»: il pallino salta sul passo in corso, il numero grande gira come un contachilometri accanto al titolo), `charge` (batteria che si carica, saetta a carica piena), `dial` (quadrante con la lancetta che sale in due scatti), `guard` (scudo: le due voci arrivano, sbattono e prendono la crocetta), `seal` (coccarda che gira accanto a due righe), `swave` (sole che scende e luna che sale DIETRO Daniele scontornato a grandezza piena, sul petto l'onda e la scritta; esce sullo stacco), `zzz` (luna con le zeta che salgono), `bricks` (mattoni che si impilano, bandierina in cima), `halves` (pastiglia in due metà). Nelle inquadrature strette (mento oltre 0,53 dell'altezza) l'intestazione a passi va in versione `compact` (pallini e una riga sola), così resta sopra i sottotitoli. Guardando i fogli: mai chiudere un numero grande in un riquadro con `overflow: hidden` (taglia il contorno), il numero entra e esce in dissolvenza. `validate-reels` segnala «lettura» su `swave` e `halves`: falsi allarmi, le scritte sono a schermo dall'inizio della grafica e si accendono sulla parola.
- **J5 (6/12)**: «I contro di correre al mattino», 47 s, Mercoledì Problem/Solution. Parte da «i contro di correre al mattino» (senza «Andiamo a vedere ora quali sono invece»). Grafiche in `src/cn/Elements24.tsx`: `contro` (segno meno che entra ruotando + «I contro», ripete il parlato: sottotitoli nascosti), `minus2` (righe con il segno meno), `hinge` (snodo che prova ad aprirsi e si blocca a scatti), `drop` (goccia che si svuota), `warm` (la soluzione: barra del calore sul petto e frecce di calore che salgono DIETRO Daniele scontornato a grandezza piena; esce sullo stacco), `lowbars` (barre che scendono), `tank` (serbatoio che cala fino alla riserva), `plate` (piatto vuoto con le posate), `downline` (linea a gradini che scende sotto due righe). Il corallo si usa solo sui segni negativi (meno, riserva, freccia in discesa), mai sulle scritte. Guardando i fogli: un disegno sopra una scritta non deve mai sporgere verso il basso (lo snodo toccava la riga: bracci orizzontali); una barra «bassa» resta almeno a un terzo dell'altezza, altrimenti sembra una riga tratteggiata.
- **J6 (6/12)**: «Correre presto può toglierti sonno», 29 s, Mercoledì Problem/Solution. Grafiche in `src/cn/Elements25.tsx`: `slice` (la seconda riga viene tagliata in diagonale e le due metà scorrono), `hoursbar` (otto tessere con la luna, le ultime tre si svuotano), `rings2` (due anelli che si scaricano e diventano corallo con la freccia in giù), `capped` (barra che corre e sbatte contro il limite corallo), `flame` (fiamma bassa dentro la sagoma tratteggiata della fiamma piena: prova a salire e ricade), `winter` (buio e neve DIETRO Daniele scontornato a grandezza piena, che attraversa lo stacco; «Sessioni intense» cancellata dalla riga corallo, sotto «Controproducente» lime). Due lezioni: 1) **la fine del taglio si controlla sull'audio** (volume a finestre di 20 ms sul sorgente) e non sul tempo di fine dell'ultima parola allineata: il primo master tagliava l'ultima sillaba di «controproducente»; 2) un oggetto «basso» non si ottiene schiacciandolo (la fiamma schiacciata sembrava una cupola): si rimpicciolisce intero e si lascia la sagoma piena tratteggiata come confronto.
- **Inizio del taglio (6/12, visto nel controllo finale di J6)**: come la fine, anche l'inizio si controlla sull'audio del sorgente (volume a finestre di 20 ms). Il taglio parte nel silenzio PRIMA della prima parola, con almeno 0,05 s di margine: se parte sull'attacco della parola il reel comincia di colpo e la ritrascrizione perde la prima parola (J6 «Un contro»: da 258,86 a 258,79). Dopo la finitura si guarda sempre che i primi 0,04 s del file finale siano sotto i -35 dB.
- **J5 v2 (6/12)**: stesso reel, il taglio parte 0,08 s prima (da 211,27 a 211,19), nel silenzio prima di «I contro»: nella v1 l'attacco della «I» era mangiato. Tutte le grafiche e i suoni spostati di due fotogrammi, scontorno rifatto. Ricontrollati gli inizi di J1-J4: partono nel silenzio.
- **J7 (6/12)**: «Se corri al mattino, fai così», 32 s, Giovedì Pratico. Parte da «Se decidi di correre al mattino» (senza «Quindi»). Grafiche in `src/cn/Elements26.tsx`: `dawn` (sole che spunta dalla riga dell'orizzonte), `clockback` (grande cronometro DIETRO Daniele scontornato a grandezza piena: l'arco chiaro arriva a un terzo, l'arco lime lo allunga su «più lungo»), `vise` (tre parole morbide che una morsa stringe e blocca su «rigidi»), `resize` (la parola nel riquadro di selezione: il cursore prende l'angolo e la rimpicciolisce), `calmline` (zig-zag corallo che diventa un'onda lime), `todo3` (tre righe con l'oggetto animato: bicchiere che si riempie, piatto a spicchi, luna). Guardando i fogli: una parola che «scatta» ingrandendosi dentro una riga deve crescere verso l'esterno (origine a sinistra), altrimenti copre la parola accanto; nelle inquadrature strette (mento oltre 0,53) una grafica sta in 260-290 px di altezza, quindi al massimo due righe grandi oppure un oggetto e una riga.
- **J8 (6/12)**: «I pro di correre la sera», 35 s, Martedì Educativo. Parte da «La sera. Quali sono i pro?»: l'attacco di «Quali» cade 0,02 s prima di uno stacco del sorgente, quindi non si può partire lì senza mangiare la parola o mostrare un fotogramma dell'inquadratura prima; «la sera» ha il suo silenzio davanti. Grafiche in `src/cn/Elements27.tsx`: `tabs` (due linguette, la riga lime scorre sotto «Pro»; esce sullo stacco), `fillword` (la parola vuota si riempie dal basso come un liquido), `daycurve` (la giornata dal sole alla luna, la curva sale fino al picco), `kin3` (una parola alla volta, ognuna col suo movimento: si flette, colpisce, sfreccia), `duelbars` (mattina e sera a confronto), `bolt` (fulmine + scritta), `hourtape` (nastro delle ore che scorre DIETRO Daniele scontornato a grandezza piena, tre scritte in fila sul petto). Un oggetto che passa dietro la persona all'altezza della testa si legge solo ai lati: le cose importanti (l'ora accesa, il puntatore) stanno a destra, oltre la spalla.
- **J9 (6/12)**: «Corri la sera e dormi meglio», 29 s, Martedì Educativo. Grafiche in `src/cn/Elements28.tsx`: `release` (segni di tensione corallo sparsi su tutto lo sfondo DIETRO Daniele scontornato a grandezza piena, su «scaricare» volano via e salgono punti lime; sul petto prima «Correre la sera» in grande, poi riga piccola + scritta lime; esce sullo stacco), `seesaw` (altalena: «Umore» sale, «Ansia» scende, poi la scritta), `plusburst` (segni più ai due lati della riga piccola, sotto la scritta), `uturn` (freccia che fa inversione), `stars5` (cinque stelle che si riempiono), `deep` (la scritta affonda nelle sue copie), `zones3` (tre fasce d'intensità: due accese, «Alta» spenta e tratteggiata). Guardando i fogli: 1) in un primo piano stretto la testa copre quasi tutto, quindi gli oggetti DIETRO la persona vanno sparsi su tutto lo sfondo e grandi (segni da 150-230 px, tratto 19 px): messi ad anello attorno alla testa finivano nascosti; 2) nell'aggancio la prima scritta a schermo è grande (la riga piccola in corsivo da sola non regge i primi due secondi); 3) una riga piccola in mezzo a oggetti che si muovono vuole il suo spazio vuoto (i segni più stanno ai lati, non sopra la parola); 4) con il mento a 0,60 restano circa 160 px: scritta da 76 px e fasce da 82 px, che entrano insieme sulla parola (non prima: anticiperebbero la frase).
- **J10 (6/12)**: «Correre troppo tardi disturba il sonno», 24 s, Mercoledì Problem/Solution. Il taglio parte a 390,79: lo stacco del sorgente è a 390,765 e la prima parola a 390,86, quindi si parte un fotogramma dopo lo stacco, nel silenzio. Grafiche in `src/cn/Elements29.tsx`: `caution` (prima la promessa in due righe grandi, poi su «attenzione» cade il triangolo corallo), `swap` (due frecce sulla stessa riga che si incrociano), `lagword` («Troppo» subito, «tardi» arriva in ritardo con la scia), `surge` (battito che accelera, calore e scintille DIETRO Daniele scontornato a grandezza piena; sul petto la scritta, poi tre righe con la freccia in su accese una alla volta; esce sullo stacco), `buffer` (rotella di caricamento con la luna). Guardando i fogli: due frecce sottili una sopra l'altra non si leggono, meglio una riga sola con frecce da 66 px; dietro la persona calore e scintille devono essere decisi (tinta fino in alto, tratti da 13 px), altrimenti il corpo li copre e non si vedono.
- **J11 (6/12)**: «I contro di allenarsi la sera», 46 s in tre pezzi (la domanda a 6:28, i contro da 7:01, la chiusura da 7:54), Mercoledì Problem/Solution. Nel sorgente lo stacco è ESATTAMENTE sull'attacco di «Quali» (388,417, tre fotogrammi dopo il confine della lista inquadrature): i primi due fotogrammi del master erano la coda della ripresa precedente e sono stati sostituiti con il fermo del terzo (ffmpeg `trim=start_frame=2` + `tpad=start=2:start_mode=clone`, audio intatto). Da controllare sempre: se il confronto tra fotogrammi segna uno stacco al fotogramma 1-2, l'inizio viene da un'altra ripresa. Grafiche in `src/cn/Elements30.tsx`, undici e tutte diverse: `askcon` (domanda battuta a macchina, bollino corallo con il meno), `droop` (le lettere di «Stanco» cedono; la parola resta piccola in alto mentre arrivano «mentalmente» e «Svuotato», che si svuota fino al contorno), `sliderdown` (cursore trascinato verso il basso), `dusk` (il sole scende DIETRO Daniele e il cielo si scurisce con le stelle), `slots` (cinque caselle di calendario che si chiudono con la croce), `bump3` (tre etichette che si urtano), `snip` (lo spazio lime si stringe tra gli impegni, forbici sdraiate sul bordo), `notif` (campanella con il contatore che sale), `glitch` (scritta disturbata), `dotsok` (sei cerchi su otto con la spunta), `morphfit` (il quadrato cambia forma ed entra nel suo posto). Guardando i fogli: 1) una parola che lascia il posto a un'altra deve restare almeno un secondo: se la frase continua, si rimpicciolisce e resta in alto invece di sparire; 2) un oggetto piccolo come le forbici sotto i 60 px non si legge: ingrandito del 60%, sdraiato per non salire verso il mento; 3) una scritta «disturbata» va disturbata a scatti brevi (4 fotogrammi su 13), altrimenti non si legge più.
- **J12 (6/12)**: «Corri solo di sera? Occhio alla vitamina D», 15 s, Martedì Educativo. Anche qui i primi due fotogrammi del master venivano dalla ripresa precedente (primo piano invece del campo largo): sostituiti con il fermo del terzo, come in J11. Grafiche in `src/cn/Elements31.tsx`: `raysdown` (luna e «Solo di sera»; poi il sole che perde i raggi uno alla volta accanto a «Luce solare»), `sunbeams` (DIETRO Daniele scontornato a grandezza piena il sole nell'angolo, i fasci di luce e i gettoni «D» che salgono; sul petto «Vitamina D»; la scena attraversa lo stacco a 8,5 s perché «vitamina» arriva 0,8 s prima dello stacco e la scritta deve restare almeno un secondo), `blinds` («Un problema» con la riga a zig-zag, poi la finestra con le veneziane che si chiudono sul sole). Guardando i fogli: in un primo piano di profilo la testa copre quasi tutto lo sfondo, quindi i fasci di luce vanno decisi (opacità 0,36-0,48) e i gettoni grandi (raggio 46-72 px) e messi per due terzi nelle fasce laterali; il controllo del volto guarda tutta la durata della grafica, quindi il bordo della scritta va sotto il mento più basso dell'intera scena anche se la scritta entra dopo.
- **J13 (6/12)**: «Mattina o sera? La scelta è personale», 21 s in due pezzi (l'apertura del video, 0:00-0:06, e la conclusione da 8:04), Venerdì Conversione. L'apertura del sorgente è girata con Daniele vicinissimo all'obiettivo che arretra: nel primo mezzo secondo la fronte è fuori dall'inquadratura GIÀ nel sorgente. Il master usa per quell'inquadratura il ritaglio a tutta altezza (niente ingrandimento) e un avvicinamento lento che lo segue mentre arretra (`work/ytcn30/J13-scelta_extra.json`: `crops` + `push`), così il volto resta della stessa grandezza. A 14,3 s il sorgente ha un ingrandimento rapido in tre fotogrammi: la lista inquadrature lo vedeva come un'inquadratura di un fotogramma con un ritaglio suo; le è stato dato il ritaglio di quella dopo. Grafiche in `src/cn/Elements32.tsx`: `crownq` (prima «C'è davvero un» grande, poi «Momento migliore» con la corona che cade sull'angolo e il punto di domanda lime), `poll2` (sondaggio a due metà che si accendono su «sera» e «mattino»), `proscons2` (due schede con il più lime e il meno corallo), `tags4` (quattro parole che si ribaltano una alla volta). Guardando i fogli: 1) anche qui la prima scritta dell'aggancio va grande (la riga piccola in corsivo arriva dopo); 2) un oggetto che cade con il rimbalzo non deve scendere sotto il suo punto d'arrivo, altrimenti copre la prima lettera; 3) in un sondaggio il bordo del riempimento non deve attraversare le scritte (oscillazione di pochi punti attorno al centro); 4) i segni più e meno dentro una scheda vanno da 90 px, sotto il nome e non accanto.
