# Spostare il motore video sull'account Claude aziendale

## Cosa ho già fatto io
- Tutto il lavoro (codice, regole di montaggio, skill, schede, copertine, calendario dell'Avvento) è salvato su GitHub, nella repository `correrenaturale`, ramo principale `main` (aggiornato il 13/12).
- Le regole del cliente sono scritte nei file, quindi il nuovo account le ritrova da solo.
- I modelli AI e gli ambienti Python li preparo io nella prima sessione sul nuovo account (sono gratuiti).

## Cosa devi fare tu: 6 passi, circa 20 minuti
Fai tutto **dal computer**, nel browser, **entrando con l'account Claude aziendale** di Correre Naturale.

---

### Passo 1. Controlla che l'account aziendale abbia Claude Code
1. Vai su **claude.ai/code**.
2. Se si apre la pagina di Claude Code, va bene: passa al Passo 2.
3. Se chiede di passare a un piano a pagamento, o dice che non è abilitato, chiedi a chi gestisce l'account di Correre Naturale di attivare un piano con Claude Code (Pro, Max o Team). Con il piano Team deve anche abilitare Claude Code nelle impostazioni dell'organizzazione.

### Passo 2. Collega GitHub
1. Vai su **claude.ai/connect-github**.
2. Accedi con **il tuo stesso account GitHub di adesso** (quello dove c'è la repository `correrenaturale`).
3. Se GitHub chiede di installare l'app **Claude**: scegli il tuo account, poi «Only select repositories», seleziona **correrenaturale** e conferma.

### Passo 3. Collega Google Drive (e gli altri servizi)
1. Vai su **claude.ai/customize/connectors**.
2. Collega **Google Drive** e, quando Google chiede l'account, scegli **rossella.feraco@correrenaturale.com**.
3. Collega allo stesso modo, se ti servono: Google Sheets, Google Calendar, Canva.

Così leggo direttamente il Drive di Correre Naturale, compresi i video pesanti, senza condividere cartelle.

### Passo 4. Crea l'ambiente di lavoro
1. Vai su **claude.ai/code** e inizia una nuova sessione.
2. Scegli la repository **correrenaturale**.
3. Apri il menu dell'ambiente (in alto, accanto al nome della sessione) e **aggiungi un nuovo ambiente**. Compila così:

**Nome:** `Videoediting Correre Naturale`

**Accesso alla rete:** «Limitato» (Limited), con la casella **«Consenti gestori di pacchetti»** (Allow package managers) **spuntata**. Nei **domini consentiti** (Allowed domains) aggiungi questi, uno per uno:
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

**Variabili d'ambiente:** una sola riga:
```
HF_HUB_DISABLE_XET=1
```

**Script di configurazione** (Setup script): copia e incolla tutto il riquadro:
```bash
# video editing correre naturale: Remotion + ReelStudio, FFmpeg, Whisper, Blender
apt-get update -qq
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ffmpeg blender libegl1 libgl1 libgles2
pip3 install --quiet --break-system-packages faster-whisper "av<16"
if [ -d correrenaturale/video-engine ]; then (cd correrenaturale/video-engine && npm install --no-audit --no-fund); fi
```

4. Salva.

### Passo 5. Inserisci la chiave di Gemini
1. Nello stesso menu dell'ambiente scegli **Modifica** (Edit).
2. Nella sezione **Network secrets** (in alcune versioni si chiama «API credentials») aggiungi:
   - Host: `generativelanguage.googleapis.com`
   - Header: `x-goog-api-key`
   - Valore: la tua chiave Gemini (la trovi su aistudio.google.com → «Get API key»).
3. Salva. **Non incollare mai la chiave in chat.**

### Passo 6. Il PC (per salvare i reel nella cartella «reel CN da caricare»)
1. Sul PC Unicorno apri l'app **Claude**, esci dall'account attuale ed entra con **l'account aziendale**.
2. Se l'app chiede di aggiornarsi, aggiornala.
3. Vai in **Impostazioni → Claude Code → Remote Control**, attivalo e aggiungi la cartella **Desktop\reel CN da caricare** (e, se vuoi, quella con i video da montare).

---

## Ultimo passo: la prima sessione
Apri una nuova sessione su claude.ai/code con la repository **correrenaturale** e l'ambiente **Videoediting Correre Naturale**, e scrivi esattamente:

> Leggi CLAUDE.md e la skill cliente-correre-naturale, poi prepara i modelli AI e gli ambienti Python che mancano. Poi prova a vedere la cartella «reel CN da caricare» sul mio PC e il Drive di Correre Naturale.

Da lì in poi si lavora come adesso.

## Da sapere
- Le chat di questo account non si spostano: il lavoro sì.
- I video sorgente e i reel finiti non stanno su GitHub (sono troppo pesanti): sono già sul Drive e si riscaricano quando servono.
- Questo account continua a funzionare finché non lo chiudi, quindi non perdi niente nel frattempo.
