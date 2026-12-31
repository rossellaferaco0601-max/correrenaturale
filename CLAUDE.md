# Correre Naturale® — reel e video

Repository dedicata solo a Correre Naturale® (Daniele Vecchioni, @correrenaturale). ValeFitCoach e Ciak Studio hanno repository proprie (`valefitcoach`, `ciakstudioAI`): non mescolarli.

| Cartella | Contenuto | Leggi prima |
|---|---|---|
| `video-editing/` | Regole, contesto, brand, guide, consegne, memoria | `LEGGIMI.md`, skill `cliente-correre-naturale`, `REGOLE-MONTAGGIO.md`, `CONTESTO.md` |
| `video-engine/` | Motore grafico (Remotion) | `video-engine/README.md` |

# Motore grafico video/reel (`video-engine/`)

Claude è usato come motore grafico per montare video e reel. Il progetto Remotion vive in `video-engine/` (motore `CNReel` in `src/cn`, motore ReelStudio `RSReel` in `src/rs`); le composizioni specifiche di un cliente stanno in `video-engine/src/<cliente>/` (es. `src/cn/` per Correre Naturale) e i file di lavoro in `video-engine/work/`.

## Strumenti
- Node 22 / npm / TypeScript, Python 3.13, FFmpeg 6, Git, Blender 4 (headless, Cycles CPU).
- Remotion 4 (+ transitions, captions, lottie, three, shapes, paths, noise, motion-blur, media-utils, gif), React 19, Three.js + react-three/fiber/drei, GSAP, lottie-web, SDK ElevenLabs.
- Whisper: `faster-whisper` (Python) via `video-engine/scripts/transcribe.py`.
- Chromium di sistema per il render: `/opt/pw-browsers/chromium` (impostato in `video-engine/remotion.config.ts`, override con `REMOTION_BROWSER`).

## Skill disponibili (`.claude/skills/`)
- Remotion ufficiali: `remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-render`, `remotion-studio`, `remotion-captions`, `remotion-multimedia`, `remotion-interactivity`, `remotion-maps`, `remotion-saas`, `remotion-docs`, `remotion-upgrade`, `remotion-license`.
- Personalizzate: `kinetic-typography`, `motion-graphics`, `cinematic-animation`, `video-editing`, `compositing`, `audio-sync`, `subtitle-animation`, `broll-editing`, `web-animation-stack`, `cliente-correre-naturale`.
- `effects` (Vibha, 51 effetti con tracciamento del volto, Python/mediapipe): venv già pronto in `.claude/skills/effects/.venv` (font sostituiti con Blinker). Nel motore CN si usano via `props.fx` + `scripts/cn_fx.ts`; quali effetti vanno bene e quali no è scritto in `video-editing/REGOLE-MONTAGGIO.md` (8/11). Le regole del cliente vincono sugli effetti (niente emoji, volto libero).
- Dal PC di Ross (8/11), 34 skill generiche di montaggio e motion: editing reel (`reels-editor`, `video-edit`, `talking-head-editing-skill`, `claude-video-reel-editor`, `edit-video`, `ffmpeg-skill`, `beat-sync-editing`), motion graphics (`motion-doctrine`, `motion-graphics`, `motion-art-direction`, `motion-background`, `motion-broll`, `logo-animation`, `animation-principles`, `color-motion`, `shot-composition`, `cut-the-curve`, `cinematic-camera`, `article-highlights`, `sound-effects`, `media-use`, `style-motion`, `style-sampling`), Remotion extra (`remotion-motion-graphics`, `remotion-overlays`, `remotion-video`), HyperFrames (`hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `remotion-to-hyperframes`, `reverse-any-video`, `captions-overlay`, `seam-craft`), `after-effects`. Le regole del cliente (`video-editing/`) vincono sempre su queste skill.
- HyperFrames (`npm hyperframes` in `video-engine`): render HTML→video alternativo a Remotion per grafiche da pagina web.

## Comandi
```bash
cd video-engine
npm run dev                                   # Remotion Studio (preview)
npx remotion render R1-fiatone out/a.mp4      # render di un reel CN
npx remotion still R1-fiatone out/f.png --frame=75
scripts/cn_finish.sh R1-fiatone v7            # render + loudness + copertina + didascalia + ritrascrizione
scripts/cn_queue.sh v7 R2-naso R3-bocca       # coda: master (se manca) → effetti skill (cn_fx) → finitura, un reel alla volta
npx tsx scripts/cn_fx.ts R1-fiatone --still   # fotogrammi di controllo degli effetti della skill `effects` sul master
python3 scripts/cn_align.py public/x/src.mp4 src/cn/words.json src/cn/words.json   # tempi reali di ogni parola (allineamento fonetico): da fare prima di agganciare grafiche e tagli
python3 scripts/cn_master_shots.py work/L3.json    # master verticale da un video GIÀ montato (longevità): un ritaglio per inquadratura, riprese di copertura, schede da coprire
npx tsx scripts/validate-reels.ts             # sovrapposizioni e ancore di hook/elementi/effetti
npx tsx scripts/cn_stills.ts C1-runner C2-namibia@12.5,30   # fogli di controllo PRIMA del render: un fotogramma per ogni grafica (ID@secondi = solo quei momenti)
npx tsx scripts/cn_covers.ts R1-fiatone       # copertina nel formato unico (fotogramma `cover.frame`; candidati con scripts/cn_smile.py), file con lo stesso nome del reel
python3 scripts/cn_voce.py L5-bugia v3 v4      # solo la voce: toglie la musica di sottofondo che sta dentro il sorgente (Oscar 14/11: la musica la mettono loro su Edits)
../.claude/skills/effects/.venv/bin/python scripts/cn_master_lock.py work/daniela.json vecchio_master.mp4   # riprese a mano: inquadratura agganciata al volto e stacchi netti (niente dissolvenze in movimento)
python3 scripts/cn_cta_music.py L5-bugia v2 v3  # musica anche sotto la CTA quando la musica è dentro il sorgente (toglie la voce dal seguito con scripts/cn_music_stem.py, modello ONNX in work/models/uvr)
python3 scripts/cn_long_words.py work/x_long.json work/c3502.wav out/x_new.json   # versione lunga: ritrascrizione pezzo per pezzo (da LEGGERE prima del master: voci fuori campo); poi scripts/cn_words_merge.py per i sottotitoli
SUB_BOX="&H38000000" python3 scripts/cn_stories.py work/storie_t/tagli.json out/testimonianze/stories   # spezzoni per le stories (solo sottotitoli); parole nel tempo del master: npx tsx scripts/cn_words_master.ts ID
python3 scripts/cn_facecheck_elements.py R2-naso public/ytcn51/masters/R2-naso_mento.json   # volto libero grafica per grafica (dopo cn_facecheck.py)
../.claude/skills/effects/.venv/bin/python scripts/cn_facecheck.py public/x/master.mp4 0.44   # il volto non si copre MAI: mento sotto il bordo grafiche
../.claude/skills/effects/.venv/bin/python scripts/cn_sidecheck.py public/x/masters/A.mp4 [B.mp4 …]   # il volto non esce MAI di lato dal ritaglio verticale (regola del 6/12): da fare su ogni master; se segnala, il ritaglio segue il volto (sotto-inquadrature + `push`/`crops` in work/…/ID_extra.json)
scripts/rs_render.sh progetto.json ytcn51/ytcn51_src.mp4 out/x.mp4   # render di un project.json ReelStudio
python3 scripts/transcribe.py public/clip.mp4 --lang it --out src/captions/clip.json
scripts/ffmpeg-presets.sh                     # elenco preset FFmpeg
blender -b -P scripts/blender_render.py -- "TITOLO" out/title.png
python3 scripts/gemini.py models|testo|analizza|immagine|video   # Gemini (chiave: secret di rete dell'ambiente)
npx tsx scripts/f_cfg.ts F1-normale && python3 scripts/cn_master_shots.py work/ytcn22/F1-normale.json   # serie F (YTCN 22, sorgente Full HD a tre camere): master per inquadratura; poi python3 scripts/f_cutcheck.py master.mp4
python3 scripts/f_match.py F1-normale 199.2   # stacco fluido prima della CTA: avvicinamento lento + dissolvenza breve verso l'inquadratura che inizia a quel tempo del sorgente
npx tsx scripts/f_map.ts F2-ciclista          # mappa di lavoro: inquadrature, mento e parole (dove si possono mettere le grafiche); npx tsx scripts/f_facecheck.ts = volto libero su grafiche e sottotitoli
scripts/f_queue.sh F2-ciclista:v1 F3-fastidi:v1   # coda render della serie F; finitura con OUT=out/ytcn22 WK=work/ytcn22 WMODEL=large-v3-turbo scripts/cn_finish.sh ID v1
scripts/f_queue.sh G2-strati:v1                  # serie G (YTCN 26, «Correre al freddo»): stessi script della serie F (scripts/f_series.ts), cartelle ytcn26; finitura con OUT=out/ytcn26 WK=work/ytcn26
npx tsx work/ytcn26/gem_preview.tsx GemLayers out/chk/gem '{"stage":2,"cue":0.4,"fx":[1.4,2.6]}' 0.3,1,2   # pagine di controllo di un'illustrazione scritta da Gemini (src/cn/gem)
python3 scripts/cap_bg.py && npx tsx scripts/cap_out.ts fogli && npx tsx scripts/cap_out.ts consegna v1   # serie LC «Leggi la caption» (21/12): video muto di 7 s di Daniele + titolo-gancio (src/cn/Cap.tsx), il contenuto sta nella didascalia (src/cn/reelsCap.ts, solo cose dette da Daniele); ritagli in src/cn/capBg.json; schede con `cap_out.ts schede`
python3 scripts/cap_bg.py S2 S5 && SERIE=S npx tsx scripts/cap_out.ts fogli && SERIE=S npx tsx scripts/cap_out.ts consegna v1   # serie S «storie del runner» (23/12): testi, tempi e didascalie di Ross, non si riscrivono (src/cn/reelsS.ts); reel a frasi con una frase per inquadratura (src/cn/Frasi.tsx, pezzi con `fot` in capBg.json) e reel «leggi la caption»; oggetti che Daniele non ha girato = clip Mixkit gratuite SENZA persone
../.claude/skills/effects/.venv/bin/python scripts/ai/pose_run.py public/caption/src/mot7_149916/v.mp4 0 4.6 src/cn/poses/forma_b.json 100,640,560,860 && python3 scripts/forma_bg.py && npx remotion render T1-fondamenta out/forma/T1_raw.mp4   # serie T «tecnica punto per punto» (23/12, src/cn/Forma.tsx): Daniele di profilo al rallentatore, scritte e linee AGGANCIATE AL CORPO, fermo immagine con avvicinamento; l'animazione segue la reference di Ross, i testi sono le 7 fondamenta di Daniele; copertina: npx remotion still T1-fondamenta-copertina
../.claude/skills/effects/.venv/bin/python scripts/ai/teste.py out/ytcn28/drive/Q8-mentalita_v2.mp4 18.6 1.8 public/avvento/teste/d out/chk/t.jpg && npx remotion render A25-regalo out/avvento25/r.mp4 --muted --concurrency=1   # reel del 26/12 sulla casella 25 (src/avvento/Reel25.tsx): «teste animate» di Daniele = primi piani VERI scontornati (RVM in work/models/ai + punti del volto DWPose), casetta sola con python3 scripts/avvento_assets.py natale; render SEMPRE con --concurrency=1 e controllo con due render uguali (con più schede escono fotogrammi rovinati)
../.claude/skills/effects/.venv/bin/python scripts/natale_adesivi.py foglio   # oggetti fotografici come ADESIVI con il bordo bianco (pacchi, albero, stella…: foto generate con scripts/ai/image.py, scontorno ISNet in work/models/ai/isnet); poi NOME=FOTO per salvarli in public/avvento/natale (regole del 26/12: teste sempre intere, grafica del brand kit, Natale che si vede)
scripts/flex_bg.sh && npx remotion render Y1-traguardo out/flex/a.mp4 --muted --concurrency=1   # reel «una frase sopra i volti degli allievi» (27/12, src/cn/Flex.tsx): sfondo dagli spezzoni per le stories delle testimonianze sul Drive (work/flex/dl, file piccoli; i girati originali da 3-4 GB si scaricano INTERI e uno alla volta: le letture a pezzetti fanno scattare il limite del Drive); copertina: npx remotion still Y1-traguardo-copertina
scripts/anno_bg.sh && npx remotion render Y2-2027 out/anno/a.mp4 --muted --concurrency=1   # reel «Il 2027 sta arrivando» (28/12, src/cn/Anno.tsx): reference tradotta nel formato originale (scritte bianche piccole sopra Daniele di spalle, scurito) + banner «Scarica la guida · Commenta GUIDA» (parola nelle props `word`); copertina: npx remotion still Y2-2027-copertina
scripts/tre_bg.sh && npx remotion render V1-tremotivi out/respiro/a.mp4 --concurrency=1   # reel parlato da AUTOSCATTO con il viso grande (30/12, src/cn/Tre.tsx): niente grafiche sopra il video; il video si rimpicciolisce in un cartoncino e le animazioni stanno sulla carta del brand kit, a tutto schermo solo sottotitoli e una parola sul petto; apertura «2 modi» con due spezzoni affiancati; parole in src/cn/wordsV1.json; copertina: npx remotion still V1-tremotivi-copertina
python3 scripts/tre_breve.py && npx remotion render V1-tremotivi-breve out/respiro/b.mp4 --concurrency=1   # versione BREVE (sotto il minuto) dello stesso reel: frasi scelte in `R` dentro lo script, pause accorciate, pezzi in src/cn/treBreve.json; le grafiche della versione intera si spostano da sole sul nuovo tempo
scripts/tre_cine_bg.sh && npx remotion render V1-tremotivi-cine out/respiro/c.mp4 --concurrency=1   # stesso taglio breve con un ALTRO MONTAGGIO (31/12, src/cn/TreCine.tsx): video a tutto schermo, voce di Daniele sopra riprese vere senza volti (pista di spalle, piedi, profilo con segni agganciati al corpo, drone), numero del motivo nel terzo basso, trattini di avanzamento in alto, apertura e CTA sul verde scuro
npx remotion render V1-tremotivi-split out/respiro/s.mp4 --concurrency=1 && npx remotion render LC46-duemodi out/duo/a.mp4 --concurrency=1   # SCHERMO DIVISO IN DUE con i due respiri (31/12, src/cn/TreSplit.tsx): strisce affiancate A TUTTO SCHERMO (niente fasce colorate, niente suoni aggiunti: correzione di Ross), ritaglio che segue il viso (src/cn/respiroFace.json), titolo, parole e sottotitoli tutti in basso, un lato in ombra quando si guarda l'altro; `V1-tremotivi-split` = breve con apertura divisa + autoscatto a tutto schermo, `LC46-duemodi` = solo il confronto (10,4 s, con il respiro VERO dei due spezzoni: audio fatto da scripts/tre_bg.sh) + «Leggi la caption» (copertina: npx remotion still LC46-duemodi-copertina)
scripts/miti_bg.sh && npx remotion render MV1-miti out/miti/a.mp4 --muted --concurrency=1   # reel-infografica «Corsa: miti e verità» (31/12, src/cn/Miti.tsx): video di Daniele a TUTTO SCHERMO come sfondo, agganciato alla sua testa (src/cn/mitiBg.json, da scripts/ai/pose_run.py) così il volto resta sopra il titolo; tabella Mito → Verità tutta a schermo dall'inizio (solo cose dette da Daniele, fotine = mini-video veri), frecce che scorrono, banner con la COPERTINA della guida (parola nelle props `word`); spazio sicuro dei reel: y 220-1480, x 40-940; immagine/copertina: npx remotion still MV1-miti-immagine
python3 scripts/grazie_bg.py && npx remotion render Y3-grazie out/grazie/a.mp4 --muted --concurrency=1   # reel di fine anno «Grazie per aver corso insieme a noi» (31/12, src/cn/Grazie.tsx): 35 s con gli spezzoni di tutte e nove le testimonianze (work/flex/dl), un traguardo VERO per allievo (testi in `HOOK` e `GOALS`), velo verde scuro in basso che copre i sottotitoli degli spezzoni, scritte CENTRATE sullo schermo e larghe al massimo 800 px, chiusura con logo; copertina: npx remotion still Y3-grazie-copertina
for n in 1 2 3 4; do npx remotion render ST2027-$n out/st/s$n.mp4 --muted --concurrency=1; done   # stories per rilanciare un reel e la sua guida (28/12, src/cn/StoriesGuida.tsx): quattro stories da 6 s nel brand kit (gancio, problema, «nuovo reel» con il reel che gira in un cartoncino, guida con copertina grande); niente sopra y 250 e sotto y 1570
python3 scripts/g13_bands.py && npx remotion render G13-quattro out/ytcn26/G13_raw.mp4   # reel «a fasce» (quattro esercizi + fascia banner, 30 s, muto); guida in PDF: python3 work/ytcn26/guida/build.py && node work/ytcn26/guida/export.js out/ytcn26/guida
scripts/g14_bg.sh && npx remotion render G14-vestirsi out/ytcn26/G14_raw.mp4   # reel-infografica «come vestirsi al freddo» (21/12, src/cn/Vest.tsx): video sotto, FOTO dei capi come adesivi (mai disegni, mai sovrapposti), banner della guida; capi con work/venv_img/bin/python scripts/g14_capi.py foto CARTELLA e scripts/g14_ritagli.py
scripts/g_runner.sh &                            # coda UNICA dei lavori pesanti (master, render Remotion, render Blender): una riga di work/queue.txt alla volta, log in out/runner.log; mai due lavori pesanti insieme (24/11: riavvio della macchina)
python3 scripts/g_voce_src.py public/ytcn26/ytcn26_src.mp4 && python3 scripts/g_unify.py work/ytcn26_shots.json   # sorgente nuovo: via la musica che ha dentro (resta *_conmusica.mp4) e stesso ritaglio per gli stacchi nella stessa camera
python3 scripts/g_sheets.py inquadrature public/ytcn26/masters/G2-strati.mp4 out/chk/a.jpg ; python3 scripts/g_sheets.py finale out/ytcn26/consegna/G2-strati_v3.mp4 out/chk/b.jpg   # fogli da GUARDARE: volto al centro in ogni inquadratura; ultimo secondo e mezzo prima della CTA
scripts/f_queue.sh H1-segreto:v1 && CTA_S=8.1 OUT=out/ytcn32 WK=work/ytcn32 WMODEL=large-v3-turbo scripts/cn_finish.sh H1-segreto v1   # serie H (YTCN 32, stile «pro» delle reference Pinterest: src/cn/Elements11.tsx, reels32.ts); mappa inquadrature: python3 scripts/h_shotmap.py SORGENTE work/ytcn32_shots.json && python3 scripts/g_unify.py work/ytcn32_shots.json
../.claude/skills/effects/.venv/bin/python scripts/h_stage.py H8-quota 7.8667 4.7667 public/ytcn32/cut/H8_palco.mov 0.5   # scontorno del PALCO a figura intera (regola del 5/12): ritaglio largo 1728 px dal sorgente, poi `cutW: 1728` nell'elemento `stagepro`; ultimo argomento 0.5 solo se il palco entra sullo stacco (`hardIn`)
scripts/f_queue.sh J1-momento:v1 && CTA_S=8.1 OUT=out/ytcn30 WK=work/ytcn30 WMODEL=large-v3-turbo scripts/cn_finish.sh J1-momento v1   # serie J (YTCN 30, schemi della seconda bacheca Pinterest: src/cn/Elements20.tsx, reels30.ts); se Whisper toglie la punteggiatura: python3 scripts/j_words_text.py work/ytcn30/ytcn30_words.json ../video-editing/consegne/trascrizioni/YTCN30_trascrizione.md src/cn/words30.json
npx tsx scripts/cn_words_at.ts N8-senzamale   # tempo nel reel di ogni parola detta (per agganciare a mano le grafiche con `onAt`); secondo giro del 14/12: grafiche nuove in src/cn/Elements55.tsx, CTA a domanda `cta.ask`
../.claude/skills/effects/.venv/bin/python scripts/ai/pose.py public/ytcn36/masters/M2-pugno.mp4 21.73 14 out/chk/pose.json out/chk/pose.jpg   # punti del corpo fotogramma per fotogramma (DWPose, gratis): grafiche AGGANCIATE AL CORPO (`ebody` in src/cn/Elements56.tsx, punti in src/cn/poses/); corredo «elegante» del 15/12 e CTA a foglio (`ctaLead: 0`, finitura con CTA_S=8.2); fotogrammi grandi: WIDE=640 npx tsx scripts/cn_stills.ts ID@t
blender -b -P scripts/b3d/prop_egg.py -- public/cn/props/egg 61   # oggetto 3D «in bilico» (`eprop`, prova del 15/12 su M6: un fotogramma per inclinazione, il movimento lo decide Remotion); capitoli su cartoncino `echap`/`etrio` e disegni a matita in src/cn/Elements58.tsx e src/cn/doodles.tsx
# apertura «adesivo su carta» del restyling di novembre 2026 (`ehook` in src/cn/Elements57.tsx, brand kit in video-editing/brand/restyling-2026-11/): scontorno dei primi 4 s con scripts/ai/cutout.py master.mp4 0 3.9 public/…/cut/ID_apertura.mov
npx tsx scripts/h_audio.ts H1-segreto v1 v2      # correzione dei soli suoni: rifà l'audio (voce + sfx + clic CTA) sul video già renderizzato, poi cn_finish v2
scripts/b3d/fetch.sh && blender -b -P scripts/b3d/render.py -- g1 public/ytcn26/b3d/g1 [fase …] [--still]   # corridore 3D (corpo MakeHuman vestito da corsa) a fasi che si chiudono in ciclo; set g1 g3 g4 g9 g10 g12, agganciati alle parole in src/cn/gem/B3D.tsx
npx tsx scripts/cn_layers.ts G3-mani && bash out/ytcn26/livelli/G3-mani/lista.sh   # CONSEGNA A LIVELLI per CapCut (regola del 25/11): video pulito + ogni grafica .mov trasparente + sottotitoli .mov/.srt + CTA + MONTAGGIO.txt
../.claude/skills/effects/.venv/bin/python scripts/ai/cutout.py master.mp4 22.5 2 out/x.mov   # Daniele ritagliato dallo sfondo (RVM, gratis, ~0,5-0,9 s a fotogramma): scritte DIETRO la persona
../.claude/skills/effects/.venv/bin/python scripts/ai/depth.py master.mp4 23.5 out/d.png      # mappa di profondità (Depth Anything V2): parallasse 3D, sfocatura del solo sfondo
work/venv_img/bin/python scripts/ai/image.py "frost on a green glove, no text" out/i.png 512 512   # immagini generate QUI gratis (SD-Turbo, ~1-2 min): materiali e atmosfere, non persone
```

## Clienti
Contesto e regole di montaggio stanno in `video-editing/`. Per Correre Naturale usa la skill `cliente-correre-naturale` prima di qualsiasi montaggio. Ogni nuova regola di montaggio va in `video-editing/REGOLE-MONTAGGIO.md`.

## Regole
- Le sorgenti (video/audio/immagini) vanno in `video-engine/public/` e si caricano con `staticFile()`.
- Ogni animazione è funzione pura di `useCurrentFrame()`; niente timer o CSS transition nel render.
- Controlla uno still prima di un render completo. Output in `video-engine/out/` (ignorato da git).
- Un solo lavoro pesante alla volta (master FFmpeg, render Remotion, render Blender): passano tutti dalla coda `scripts/g_runner.sh`.
- Niente persone disegnate in SVG nelle animazioni: corridore 3D (`scripts/b3d/`) o immagini/clip generate; nei reel non si consegna musica (se il sorgente ne ha, si toglie dal sorgente).
- Le chiavi API (ElevenLabs, Runway) vanno nei secret dell'ambiente, mai nel repo.
- Ross non può spendere: solo strumenti gratuiti. Risorse gratuite raggiungibili dall'ambiente (25/11): Poly Haven (modelli 3D, luci, texture CC0), LottieFiles, Mixkit, GitHub, Hugging Face, PyTorch. Modelli in `video-engine/work/models/ai/` e `~/.cache/huggingface` (non nel repo).

`video-engine/reelstudio/` contiene il codice e i progetti di ReelStudio (la dashboard sul PC di Ross); nel cloud gira come composizione `RSReel` (asset in `video-engine/public/rs/`). Schema project.json e catalogo effetti: `video-engine/reelstudio/CLAUDE.md`. Mai committare `impostazioni.json` (chiavi API).

Connettori Claude attivi sull'account: Canva, Fathom, Google Calendar, Google Drive, Google Sheets, Windsor.ai.
