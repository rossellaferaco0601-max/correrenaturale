# Spostare il motore video sull'account Claude aziendale di Correre Naturale

Il motore (codice Remotion, script, regole di montaggio, skill, schede e copertine) sta tutto nella repository GitHub `correrenaturale`. Le chat non si spostano; le regole sì, perché sono scritte nei file (`CLAUDE.md`, `video-editing/REGOLE-MONTAGGIO.md`, skill `cliente-correre-naturale`).

## 0. Prima di tutto: portare il lavoro su `main`
Tutto il lavoro dal 16/11 in poi (246 salvataggi al 13/12) sta sul ramo `ccr-c6b61caa-ppkxc6`, non su `main`. Una sessione nuova parte da `main`, quindi va unito prima (una pull request da quel ramo a `main`, oppure lo fa Claude se glielo chiedi).

## 1. Account aziendale
- Serve un piano che includa Claude Code sul web (Pro, Max, Team o Enterprise). Con Team/Enterprise un amministratore deve abilitare Claude Code per l'organizzazione.

## 2. Codice (GitHub)
Scegli una delle due strade:
- **A, la più semplice:** la repository resta dov'è. Dall'account aziendale apri claude.ai/connect-github e collega lo stesso account GitHub; installa l'app GitHub «Claude» sulla repository `correrenaturale` se lo chiede.
- **B, se la repository deve essere di Correre Naturale:** su GitHub, Settings della repository → Transfer ownership verso l'account/organizzazione GitHub di Correre Naturale. Poi colleghi quel GitHub all'account Claude aziendale e installi l'app «Claude» sulla repository.

## 3. Ambiente cloud (da ricreare a mano: gli ambienti appartengono all'account)
Nell'account aziendale: Claude Code → menu dell'ambiente → nuovo ambiente, con la repository `correrenaturale` selezionata.

**Rete:** accesso limitato, gestori di pacchetti consentiti, server MCP consentiti. Host consentiti:
```
huggingface.co
cdn-lfs.huggingface.co
cas-bridge.xethub.hf.co
cas-server.xethub.hf.co
us.aws.cdn.hf.co
cdn-lfs-us-1.hf.co
remotion.media
www.remotion.dev
api.elevenlabs.io
api.dev.runwayml.com
drive.google.com
drive.usercontent.google.com
www.googleapis.com
generativelanguage.googleapis.com
export-download.canva.com
media.canva.com
api.polyhaven.com
dl.polyhaven.org
lottiefiles.com
assets.lottiefiles.com
lottie.host
mixkit.co
assets.mixkit.co
github.com
objects.githubusercontent.com
release-assets.githubusercontent.com
download.pytorch.org
download-r2.pytorch.org
pin.it
www.pinterest.com
it.pinterest.com
i.pinimg.com
v1.pinimg.com
s.pinimg.com
api.pinterest.com
```

**Variabile d'ambiente:** `HF_HUB_DISABLE_XET` = `1`

**Script di configurazione** (nell'ambiente attuale l'ultima riga puntava a una cartella sbagliata, qui è corretta):
```bash
# video editing correre naturale: Remotion + ReelStudio, FFmpeg, Whisper, Blender
apt-get update -qq
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ffmpeg blender libegl1 libgl1 libgles2
pip3 install --quiet --break-system-packages faster-whisper "av<16"
if [ -d correrenaturale/video-engine ]; then (cd correrenaturale/video-engine && npm install --no-audit --no-fund); fi
```

**Chiavi (le inserisci tu nelle impostazioni dell'ambiente, mai in chat né nella repository):**
- Gemini: «Network secrets», host `generativelanguage.googleapis.com`, header `x-goog-api-key`.
- ElevenLabs / Runway solo se servono.

## 4. Connettori
Nell'account aziendale collega Google Drive (e Canva, Google Sheets, ecc.) con **rossella.feraco@correrenaturale.com**: così Claude legge direttamente il Drive di Correre Naturale, senza condividere cartelle con altri account.

## 5. Cose che non stanno su GitHub (si rifanno nella prima sessione)
- Video sorgente (`video-engine/public/…`): si riscaricano dal Drive quando servono.
- Reel finiti (`video-engine/out/…`): sono già sul Drive e consegnati.
- Modelli AI e ambienti Python (`work/models`, `work/venv_img`, `.claude/skills/effects/.venv`, cache Hugging Face, circa 8 GB): si riscaricano gratis; nella prima sessione basta chiedere a Claude di prepararli.

## 6. PC (Remote Control)
Sul PC Unicorno, nell'app Claude, entra con l'account aziendale e attiva il Remote Control (Impostazioni → Claude Code → Remote Control) con la cartella «reel CN da caricare».

## 7. Prima sessione sul nuovo account
Apri una sessione con la repository `correrenaturale` e l'ambiente nuovo, e scrivi: «Leggi CLAUDE.md e la skill cliente-correre-naturale, poi prepara i modelli e gli ambienti Python che mancano».
