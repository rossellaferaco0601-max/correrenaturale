import type { Caption } from "@remotion/captions";

export type Seg = { from: number; to: number };

/** Ogni elemento vive nella zona grafiche (y 0,47-0,74), uno alla volta. `word` aggancia l'inizio alla parola detta più vicina ad `at`. */
/** `cues`: parole dette (in ordine) a cui agganciare le parti interne della grafica (righe di un elenco, cambio di stato): diventano `onAt`
 *  (secondi dall'inizio dell'elemento), calcolati sui tempi reali delle parole. */
/** `dy`: sposta in basso (px) una grafica della zona grafiche, per i primi piani in cui il mento scende sotto il bordo normale;
 *  `hideCaps`: mentre la grafica è a schermo i sottotitoli si spengono (in basso un solo testo alla volta, Ross 12/11). */
/** `shiftAt` / `shiftDy`: da quel secondo (dall'inizio della grafica) la grafica scende di altri `shiftDy` px (cambio di inquadratura con il volto più
 *  grande); `hideCapsFrom`: da quel secondo i sottotitoli si spengono (in basso un solo testo alla volta). */
/** `lightFrom`: indice del primo aggancio che NON porta una scritta nuova (accende soltanto una scritta già a schermo): il controllo del tempo di lettura si ferma lì. */
export type ElementBase = { at: number; dur: number; word?: string; cues?: string[]; onAt?: number[]; lightFrom?: number; dy?: number; hideCaps?: boolean; shiftAt?: number; shiftDy?: number; hideCapsFrom?: number };

export type Element = ElementBase &
  (
    | { kind: "kinetic"; words: string[]; accentIndex?: number }
    | { kind: "tier"; y: number; pages: { small?: string; big: string; lime?: boolean; strike?: boolean; strikeAt?: number; check?: boolean; below?: boolean; smallAt?: number; bigAt?: number; big2?: string; big2At?: number }[]; fx?: "slam" | "roll" | "track"; w?: number; max?: number; small?: number }
    | { kind: "xlist"; y: number; title?: string; items: string[]; size?: number; strikeAfter?: number; mode?: "strike" | "check" }
    | { kind: "miles"; y: number; title?: string; items: { n: string; label: string }[] }
    | { kind: "pillar"; y: number; n: number; of: number; title: string; sub: string; icon: "chip" | "gear" | "bolt" }
    | { kind: "stagepro"; cut: string; cutFrom: number; lines: string[]; kicker?: string; scale?: number; titleY?: number; bg?: "rays" | "rings" | "bars" | "dots" | "waves" | "chevrons" | "stripes" | "bubbles" | "orbits"; hardIn?: boolean; lineAt?: number[]; cutW?: number; lineSize?: number }
    | { kind: "rush"; y: number; small: string; big: string; big2: string }
    | { kind: "load"; y: number; small: string; big: string; mid: string; lime: string }
    | { kind: "trio"; y: number; items: { icon: "weight" | "spring" | "shield"; text: string }[] }
    | { kind: "hop"; y: number; big: string; big2: string; small: string }
    | { kind: "coil"; y: number; big: string; tags: string[] }
    | { kind: "spot"; y: number; big: string; small: string }
    | { kind: "gauges"; y: number; rows: string[]; big: string }
    | { kind: "rebound"; y: number; big: string }
    | { kind: "ask"; y: number; small: string; big: string }
    | { kind: "passo"; y: number; n: number; art: "feet" | "bpm" | "beat" | "heel"; big: string; value?: string }
    | { kind: "duetto"; y: number; small: string; a: string; b: string }
    | { kind: "power"; y: number; a: string; mid: string; b: string }
    | { kind: "firststep"; y: number; small: string; a: string; b: string }
    | { kind: "slab"; y: number; small: string; big: string; big2: string }
    | { kind: "tacho"; y: number; a: string; b: string; lime: string }
    | { kind: "cogs"; y: number; small: string; big: string }
    | { kind: "shifter"; y: number; small: string; head: string; rows: string[] }
    | { kind: "why"; y: number; big: string; lines: string[] }
    | { kind: "fuel"; y: number; n: number; small: string; a: string; b: string }
    | { kind: "pulse"; y: number; n: number; small: string; a: string; b: string }
    | { kind: "ramp"; y: number; n: number; small: string; a: string; b: string }
    | { kind: "kick"; y: number; small: string; a: string; b: string }
    | { kind: "donut"; y: number; min: number; max: number; b: string }
    | { kind: "trend"; y: number; big: string; small: string }
    | { kind: "listen"; y: number; a: string; b: string }
    | { kind: "unlock"; y: number; small: string; a: string; b: string }
    | { kind: "gate"; y: number; small: string; a: string; b: string }
    | { kind: "stretch"; y: number; small: string; big: string; tail: string }
    | { kind: "pills3"; y: number; items: string[] }
    | { kind: "silos"; y: number; small: string; a: string; b: string }
    | { kind: "invest"; y: number; a: string; b: string; big: string }
    | { kind: "levels"; y: number; small: string; items: string[] }
    | { kind: "plus"; y: number; small: string; a: string; b: string }
    | { kind: "echo"; cut: string; cutFrom: number; pages: { rows: string[]; solid?: number }[]; y?: number; size?: number; w?: number; shift?: number }
    | { kind: "puzzle"; y: number; small?: string; a: [string, string]; b: [string, string] }
    | { kind: "circled"; y: number; small: string; big: string; ring: string; size?: number }
    | { kind: "scard"; small: string; lines: string[]; strike?: boolean }
    | { kind: "icons3"; y: number; items: { icon: "shoe" | "home" | "case"; text: string }[] }
    | { kind: "neon"; cut: string; cutFrom: number; cutW?: number; scale?: number; titles: string[]; kickers?: string[]; titleY?: number }
    | { kind: "soft2"; y: number; lines: string[]; lime?: string; size?: number }
    | { kind: "route"; y: number; small: string; big: string; lime?: string }
    | { kind: "dayline"; y: number; stops: { icon: "rise" | "sun" | "moon"; text: string }[] }
    | { kind: "rewrite"; y: number; small: string; a: string[]; b: string[] }
    | { kind: "alarm"; y: number; small: string; big: string; tail: string }
    | { kind: "press"; y: number; small: string; big: string }
    | { kind: "halo"; cut: string; cutFrom: number; cutW?: number; scale?: number; small: string; big: string; titleY?: number }
    | { kind: "gopen"; small?: string; lines: string[] }
    | { kind: "notbut"; y: number; small: string; a: string; b: string }
    | { kind: "beatline"; y: number; small: string; big: string; tail: string }
    | { kind: "link2"; y: number; a: string; b: string; b2?: string }
    | { kind: "loop2"; y: number; small: string; a: string; b: string }
    | { kind: "balance"; y: number; small: string; big: string }
    | { kind: "study"; y: number; cut: string; cutFrom: number; tag: string; small: string; big: string }
    | { kind: "sync"; y: number; a: string; b: string }
    | { kind: "week"; y: number; big: string; tail: string }
    | { kind: "hook5"; y: number; num: number; big: string }
    | { kind: "stepn"; y: number; n: number; of?: number; lines: string[]; lime?: number; compact?: boolean }
    | { kind: "charge"; y: number; a: string; b: string }
    | { kind: "dial"; y: number; a: string; b: string }
    | { kind: "guard"; y: number; items: string[] }
    | { kind: "seal"; y: number; a: string; b: string; small?: string }
    | { kind: "swave"; y: number; big: string; cut?: string; cutFrom?: number; skyY?: number }
    | { kind: "zzz"; y: number; a: string; b: string }
    | { kind: "bricks"; y: number; small?: string; a: string; b: string }
    | { kind: "halves"; y: number; small: string; a: string; b: string }
    | { kind: "contro"; y: number; pre: string; big: string; small: string }
    | { kind: "minus2"; y: number; items: string[] }
    | { kind: "hinge"; y: number; a: string; b: string }
    | { kind: "drop"; y: number; small: string; big: string }
    | { kind: "warm"; y: number; small: string; big: string; cut?: string; cutFrom?: number; hardOut?: boolean }
    | { kind: "lowbars"; y: number; big: string }
    | { kind: "tank"; y: number; big: string; tail: string }
    | { kind: "plate"; y: number; small?: string; big: string }
    | { kind: "downline"; y: number; a: string; b: string }
    | { kind: "slice"; y: number; small?: string; a: string; b: string }
    | { kind: "hoursbar"; y: number; big: string; n?: number; lose?: number }
    | { kind: "rings2"; y: number; small: string; a: string; b: string }
    | { kind: "capped"; y: number; big: string; small: string }
    | { kind: "flame"; y: number; small: string; a: string; b: string }
    | { kind: "winter"; y: number; cut: string; cutFrom: number; a: string; b: string; c: string }
    | { kind: "dawn"; y: number; a: string; b: string }
    | { kind: "clockback"; y: number; cut: string; cutFrom: number; a: string; b: string; cy?: number; r?: number }
    | { kind: "vise"; y: number; items: string[]; small: string }
    | { kind: "resize"; y: number; small: string; big: string; tail?: string }
    | { kind: "calmline"; y: number; small?: string; a: string; b: string }
    | { kind: "todo3"; y: number; items: string[] }
    | { kind: "tabs"; y: number; big: string; a: string; b: string; hardOut?: boolean }
    | { kind: "fillword"; y: number; big: string; b: string; c: string }
    | { kind: "daycurve"; y: number; small: string; big: string }
    | { kind: "kin3"; y: number; small: string; items: string[] }
    | { kind: "duelbars"; y: number; big: string; a: string; b: string }
    | { kind: "bolt"; y: number; a: string; b: string }
    | { kind: "hourtape"; y: number; cut: string; cutFrom: number; ty?: number; a: string; small: string; b: string; c: string; d: string }
    | { kind: "release"; y: number; cut: string; cutFrom: number; small: string; big: string; cx?: number; cy?: number; hardOut?: boolean; /** nuvole VERE di temporale dietro la persona (clip in public/, Ross 6/12 sera: via le saette disegnate); su cue 1 si aprono e torna la scena vera */ storm?: string; /** secondi dell'elemento in cui le nuvole si illuminano da dentro (lampo: è la luminosità della ripresa che sale e ricade, niente saette disegnate) */ flashAt?: number[] }
    | { kind: "seesaw"; y: number; a: string; b: string; big: string; small: string }
    | { kind: "plusburst"; y: number; small: string; big: string }
    | { kind: "uturn"; y: number; big: string; small: string }
    | { kind: "stars5"; y: number; big: string }
    | { kind: "deep"; y: number; a: string; b: string }
    | { kind: "zones3"; y: number; big: string; items: string[]; on: number[] }
    | { kind: "caution"; y: number; lead: string; a: string; b: string; tail: string }
    | { kind: "swap"; y: number; big: string }
    | { kind: "lagword"; y: number; a: string; b: string; small: string }
    | { kind: "surge"; y: number; cut: string; cutFrom: number; big: string; items: string[]; ey?: number; hardOut?: boolean }
    | { kind: "buffer"; y: number; small: string; big: string }
    | { kind: "askcon"; y: number; lead: string; big: string; hardOut?: boolean }
    | { kind: "droop"; y: number; a: string; small: string; b: string }
    | { kind: "sliderdown"; y: number; big: string; small?: string }
    | { kind: "dusk"; y: number; cut: string; cutFrom: number; big: string; small: string; sx?: number; hardOut?: boolean }
    | { kind: "slots"; y: number; small: string; big: string }
    | { kind: "bump3"; y: number; items: string[]; hardOut?: boolean; perRow?: number }
    | { kind: "snip"; y: number; big: string; accent?: string }
    | { kind: "notif"; y: number; big: string; small: string }
    | { kind: "glitch"; y: number; small: string; big: string }
    | { kind: "dotsok"; y: number; big: string; on?: number; n?: number }
    | { kind: "morphfit"; y: number; small: string; big: string }
    | { kind: "raysdown"; y: number; lead: string; small: string; big: string }
    | { kind: "sunbeams"; y: number; cut: string; cutFrom: number; small: string; big: string; bx?: number; hardOut?: boolean }
    | { kind: "blinds"; y: number; lead: string; big: string; small: string }
    | { kind: "crownq"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "poll2"; y: number; small: string; a: string; b: string; hardOut?: boolean }
    | { kind: "proscons2"; y: number; a: string; b: string }
    | { kind: "tags4"; y: number; items: string[] }
    | { kind: "deflate"; y: number; lead: string; big: string; small: string }
    | { kind: "numroll"; y: number; from: number; items: string[]; small?: string; hardOut?: boolean }
    | { kind: "cracks"; y: number; cut: string; cutFrom: number; items: string[]; big: string; small?: string; plate?: string; hardOut?: boolean }
    | { kind: "sameboth"; y: number; small: string; a: string; b: string; hardOut?: boolean }
    | { kind: "relearn"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "sustain"; y: number; a: string; b: string }
    | { kind: "marquee"; cut: string; cutFrom: number; big: string; cy?: number; size?: number; hardOut?: boolean }
    | { kind: "backword"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "sparkle"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "mirrorflip"; y: number; small: string; big: string; flipAfter?: number; hardOut?: boolean }
    | { kind: "burst"; y: number; small: string; big: string; tail?: string; hardOut?: boolean }
    | { kind: "rewind2"; y: number; a: string; b: string; big: string; ph?: number; hardOut?: boolean }
    | { kind: "scribble2"; y: number; a: string; b: string }
    | { kind: "undervalue"; y: number; small: string; big: string }
    | { kind: "qring"; cut: string; cutFrom: number; cx: number; cy: number; r?: number; ring?: boolean; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "shuffle"; y: number; small: string; big: string; hold?: number; hardOut?: boolean }
    | { kind: "duotile"; y: number; a: string; b: string; bAt?: number; hardOut?: boolean }
    | { kind: "muscle3"; y: number; items: string[]; levels?: number[]; tail?: string }
    | { kind: "stampok"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "forge"; y: number; a: string; b: string; small?: string }
    | { kind: "joint"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "relief"; y: number; big: string; small?: string; hardOut?: boolean }
    | { kind: "toggle"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "steps3"; y: number; items: string[]; shield?: boolean }
    | { kind: "nerves"; cut: string; cutFrom: number; cx: number; cy: number; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "foundation"; y: number; base: string; top: string; hardOut?: boolean }
    | { kind: "improve2"; y: number; small: string; a: string; b: string; aAt: number; bAt: number }
    | { kind: "levelbar"; cut: string; cutFrom: number; cx: number; cy: number; y: number; a: string; b: string; bAt: number; hardOut?: boolean }
    | { kind: "chip"; y: number; big: string; small?: string; hardOut?: boolean }
    | { kind: "offloop"; y: number; big: string; outAt: number; hardOut?: boolean }
    | { kind: "sonar"; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "regrid"; y: number; big: string; small?: string; hardOut?: boolean }
    | { kind: "plusstack"; y: number; small?: string; a: string; b: string; b2?: string; hardOut?: boolean }
    | { kind: "steady2"; y: number; a: string; b: string }
    | { kind: "starfall"; y: number; small: string; pre: string; big: string; hardOut?: boolean }
    | { kind: "bulboff"; y: number; big: string; big2?: string; offAt: number; hardOut?: boolean }
    | { kind: "pinmap"; y: number; a: string; b: string; hardOut?: boolean }
    | { kind: "yearroll"; y: number; big: string; small?: string; from?: number; to?: number; hardOut?: boolean }
    | { kind: "paperscan"; y: number; a: string; b: string; hardOut?: boolean }
    | { kind: "ticklist"; y: number; items: string[]; cAt: number }
    | { kind: "aura"; cut: string; cutFrom: number; cx: number; cy: number; y: number; small: string; big: string; smoke?: string; hardOut?: boolean }
    | { kind: "taiji"; y: number; big: string; a: string; b: string }
    | { kind: "noexpert"; y: number; small: string; a: string; b: string }
    | { kind: "hourglass"; y: number; small: string; big: string }
    | { kind: "lifeline"; y: number; a: string; b: string }
    | { kind: "hilite"; y: number; a?: string; b: string; hiAt: number; ltr?: boolean; hardOut?: boolean }
    | { kind: "notecard"; y: number; a: string; b: string; hi: string }
    | { kind: "stickers"; y: number; items: string[] }
    | { kind: "polaroids"; cut: string; cutFrom: number; clips: string[]; labels: string[]; cxs?: [number, number]; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "askarrow"; y: number; small: string; big: string; hiAt: number; hardOut?: boolean }
    | { kind: "planner"; y: number; title: string; items: string[]; hardOut?: boolean }
    | { kind: "tagcloud"; y: number; small: string; big: string; items: string[] }
    | { kind: "swap3"; y: number; items: string[] }
    | { kind: "searchbar"; y: number; text: string; sub: string; hi: string; subAt: number; hiAt: number; cps?: number; hardOut?: boolean }
    | { kind: "lensclip"; cut: string; cutFrom: number; clip: string; cx: number; cy: number; r: number; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "settle2"; y: number; small: string; a: string; b: string }
    | { kind: "emg"; y: number; small: string; big: string; tag: string; tagAt: number }
    | { kind: "focusin"; y: number; text: string; hiAt?: number; step?: number; hardOut?: boolean }
    | { kind: "stripclip"; y: number; clip: string; small: string; items: string[]; h?: number; hardOut?: boolean }
    | { kind: "weak2"; y: number; a: string; b: string; small: string }
    | { kind: "uparrow"; y: number; small: string; big: string; hardOut?: boolean }
    /** J13 allungato: targhetta «Mattina/Sera» con il bollino più (pro) o meno (contro) + frase chiave; cue 0 = frase, cue 1 = seconda riga o riga piccola */
    | { kind: "verdict"; y: number; side: string; sign: "pro" | "contro"; big: string; big2?: string; lime?: string; small?: string; max?: number; bare?: boolean }
    | { kind: "stops3"; y: number; items: string[] }
    /** secondo giro (14/12): titolo d'apertura a righe piene · numero protagonista · parola da cui cresce una rete */
    | { kind: "opener"; y: number; lines: string[]; lime?: number[]; max?: number }
    | { kind: "bignum"; y: number; num: string; label: string; small?: string; size?: number }
    | { kind: "sprout"; y: number; big: string; small?: string; sub?: string | string[]; subLime?: boolean; subMax?: number }
    | { kind: "pathsteps"; y: number; items: string[]; x?: number; w?: number; from?: number }
    | { kind: "flow3"; y: number; items: string[]; small?: string; max?: number }
    /** corredo «elegante» del 15/12 (Elements56): blocco di testo a lettere · scritta gigante DIETRO Daniele (ferma o che scorre) · elenco pulito ·
        grafica agganciata al corpo (punti di scripts/ai/pose.py, chiave in poses.ts) · misuratori che salgono/scendono */
    | { kind: "eline"; y: number; lines: string[]; lime?: number[]; small?: string; rule?: boolean; max?: number; x?: number; w?: number; scrim?: boolean }
    | { kind: "ehook"; cut: string; cutFrom: number; paper: number; y: number; kicker?: string; title?: string; box: string; sub?: string; under?: string; wall: string[]; wallSize?: number; max?: number; subMax?: number; sub2?: string; tone?: "green"; split?: [string, string]; grid?: boolean; num?: string; stickers?: ("egg" | "butterfly" | "leaf")[] }
    /** «quaderno degli esercizi» (M6 v2, 15/12): capitolo su cartoncino (numero + nome + disegno a matita + riga a mano) che dopo `big` secondi
        si riduce a linguetta; sotto, una nota alla volta (`onAt[2i]` = riga, `onAt[2i+1]` = esito nel riquadro verde, con l'effetto sul disegno) */
    | { kind: "echap"; y: number; n: string; name: string; icon?: "egg" | "butterfly" | "leaf"; right?: boolean; rot?: number; hand: string; big?: number; notes: { t: string; r?: string; fx?: "crack" | "slip" | "ok" | "flap" | "fly" }[] }
    /** riepilogo: adesivi di carta in fila (disegno + nome), uno per cue; `hand` = riga a mano sull'ultimo cue */
    /** oggetto 3D «in bilico» (reference di Ross del 15/12, il bicchiere che non si riempie mai): uovo vero (Blender, scripts/b3d/prop_egg.py) che dondola
        sul bordo dei cartoncini e non cade mai. `y` = punto più ALTO dell'uovo (per il controllo del volto), `x` = centro, `h` = altezza in px;
        `keys` = [secondi dall'inizio, gradi] (estremi del dondolio, raccordati a pendolo); `hops` = saltelli; `ok` = secondo della spunta */
    | { kind: "eprop"; y: number; x: number; h?: number; keys: [number, number][]; hops?: number[]; ok?: number }
    /** cartellini di carta (secondo giro, M1): righe impilate; in ogni riga `a` = cartellino chiaro, `b` = cartellino verde, `arrow` = freccia a mano da a verso b.
        Cue: `onAt[2i]` = a della riga i, `onAt[2i+1]` = b (e freccia); `hand` = riga a mano in fondo sull'ultimo cue. `max` = corpo massimo, `stagger` = rientro per riga */
    | { kind: "etags"; y: number; rows: { a?: string; b?: string; arrow?: boolean }[]; hand?: string; max?: number; center?: boolean; stagger?: number; gap?: number }
    /** scheda a tutto schermo «sportiva» (M3 v2): fondo quasi nero del brand con il muro di parole a contorno, Daniele adesivo finché `stickerOut`,
        cartoncino del titolo per `card` secondi, poi scene tipografiche (nome dell'atleta · finestra con uno spezzone VERO · due parole giganti);
        a `reveal` la scheda si sfila e torna il video. Serve anche a coprire i tratti che nel sorgente sono sfocati. Tempi in secondi dall'inizio dell'elemento */
    | { kind: "eboard"; y: number; cut: string; cutFrom: number; stickerOut: number; reveal: number; hard?: boolean; wall: string[]; card: number; kicker?: string; title?: string; box: string; sub?: string; sub2?: string; under?: string; max?: number; subMax?: number;
        name?: { at: number; to: number; small: string; big: string; notes: { at: number; t: string; hand?: boolean }[] };
        clip?: { at: number; to: number; src: string; hand?: string; tags: { at: number; t: string; green?: boolean }[] };
        big?: { at: number; to: number; a: string; b: string; bAt: number } }
    /** M4 v2: cartellini che si comportano come le mani. `emood` rigid = stretto in una morsa (ganasce verdi + tremito), loose = appeso a una puntina
        che penzola e oscilla; `tab` = linguetta scura («Errore 1»), `eq` = secondo cartellino verde sotto, `hand` = riga a mano. `onAt`: tab, titolo, eq, hand.
        `esolve` = la soluzione: Daniele adesivo su carta verde (scontorni `cuts`, uno per inquadratura), cartellino che si mette in bolla + livella; `onAt`: titolo, a, b */
    | { kind: "emood"; y: number; mood: "rigid" | "loose"; tab?: string; title: string; eq?: string; hand?: string; max?: number }
    | { kind: "esolve"; y: number; cuts: { src: string; from: number; dur: number }[]; wall: string[]; small?: string; title: string; a?: string; b?: string; max?: number }
    /** M5 v2 «la pagina» (Elements61): `epage` = apertura a pagina di rivista, il video VERO in una finestra (bordo basso a `y`), sotto il titolo;
        a `open` la finestra si allarga fino a tutto schermo. `espread` = due etichette contrapposte ai lati di un filetto (`onAt`: a, b).
        `eharmony` = parola + aste che entrano in sincronia (`onAt`: aste, parola, le due esterne accese + `small2`) */
    | { kind: "epage"; y: number; open: number; kicker?: string; title: string; box: string; sub?: string; max?: number }
    | { kind: "espread"; y: number; a: [string, string]; b: [string, string]; as?: string; bs?: string; max?: number }
    | { kind: "eharmony"; y: number; small: string; small2?: string; big: string; n?: number; max?: number }
    | { kind: "ebehind"; cut: string; cutFrom: number; cy: number; big: string; size?: number; from?: number; to?: number; y: number; small?: string; hardOut?: boolean }
    | { kind: "ewords"; y: number; a: string; b: string; max?: number; maxB?: number; slow?: number }
    | { kind: "egauge"; y: number; title: string; rows: { t: string; v: number; add?: boolean; plain?: boolean; slow?: number }[]; v0?: number; max?: number; enter?: boolean; hardOut?: boolean; ends?: [string, string] }
    | { kind: "ewatch"; y: number; lines: string[]; box: string; answer?: string; total?: number; hardOut?: boolean }
    | { kind: "etiles"; y: number; tiles: { label: string; lines: string[]; viz: "bars" | "trend"; from?: number; to?: number; box?: boolean }[]; hardOut?: boolean }
    | { kind: "elab"; y: number; draw: "chain" | "dock" | "waves" | "eq"; big: string; small?: string; sub?: string; bigSerif?: boolean; subCaps?: boolean; max?: number; cut?: string; cutFrom?: number; cx?: number; cyP?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "etech"; y: number; mode: "title" | "note" | "duo" | "choice"; icon?: "joint" | "down" | "up" | "g" | "print" | "pulse" | "thick" | "cells"; num?: string; step?: [number, number]; small?: string; big: string | string[]; box?: boolean; boxT?: string; b?: string; sub?: string; subs?: string[]; max?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "eneuro"; y: number; mode: "open" | "acro" | "list" | "brain" | "link" | "duo" | "mem" | "focus"; lines?: string[]; box?: string; letters?: string; words?: string[]; head?: string; rows?: string[]; foot?: string; labels?: string[]; a?: string; b?: string; big?: string; small?: string; cut?: string; cutFrom?: number; cx?: number; cyP?: number; r?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "enight"; y: number; mode: "open" | "screen" | "tag" | "bar" | "toggle" | "rise"; lines?: string[]; box?: string; boxed?: boolean; num?: string; draw?: "breath" | "moon" | "clock"; tone?: "light" | "dark"; big?: string; small?: string; a?: string; b?: string; hardIn?: boolean; hardOut?: boolean }
    | { kind: "escan"; y: number; mode: "title" | "page" | "window" | "full" | "mini"; lines?: string[]; box?: string; zones?: string[]; labels?: string[]; turn?: number[]; big?: string; small?: string; crop?: "alto" | "tutto"; hardIn?: boolean; hardOut?: boolean }
    | { kind: "einst"; y: number; mode: "poster" | "screen" | "name" | "plate" | "word"; clip?: string; open?: number; scale?: number; fx?: number; fy?: number; small?: string; lines?: string[]; big?: string; num?: string; items?: string[]; hardIn?: boolean; hardOut?: boolean }
    | { kind: "ecount"; y: number; mode: "title" | "text" | "chip" | "board" | "close"; lines?: string[]; a?: string; b?: string; num?: number; rows?: [string, string, string][]; small?: string; pre?: string; unit?: string; hardIn?: boolean; hardOut?: boolean }
    | { kind: "esprout"; y: number; lines?: string[]; box?: string; hardIn?: boolean; hardOut?: boolean }
    | { kind: "ering"; y: number; mode: "open" | "flow" | "sigla" | "page" | "pair" | "badge"; lines?: string[]; box?: string; small?: string; unit?: string; big?: string; num?: string; n?: number; a?: string; b?: string; clip?: string; fx?: number; fy?: number; scale?: number; shots?: [number, number, number, number][]; open?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "eday"; y: number; mode: "title" | "slot" | "ask" | "week" | "close"; lines?: string[]; box?: string; phase?: number; big?: string; small?: string; note?: string; on?: number[]; maybe?: number[]; prev?: { on: number[]; maybe: number[]; big: string; small: string }; cut?: string; cutFrom?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "emeter"; y: number; mode: "title" | "screen" | "time" | "zone" | "ease" | "end"; lines?: string[]; box?: string; bar?: boolean; tab?: number; names?: string[]; a?: string[]; b?: string[]; zone?: number; big?: string; small?: string; hardIn?: boolean; hardOut?: boolean }
    | { kind: "eface"; y: number; mode: "open" | "big" | "words" | "line"; lines?: string[]; box?: string; small?: string; big?: string; items?: string[]; max?: number; clip?: string; fx?: number; fy?: number; scale?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "eweb"; v: "title" | "step" | "key" | "lines" | "tags"; h?: number; last?: string; rows?: { t: string; s?: "serif" | "mid" | "big" | "lime" | "pair"; x?: boolean }[]; gap?: number; kicker?: string; lines?: string[]; box?: string; max?: number; n?: number; of?: number; label?: string; y?: number; y2?: number; small?: string; small2?: string; big?: string; note?: string; items?: string[]; cross?: boolean }
    | { kind: "efesta"; y: number; mode: "title" | "caps" | "word" | "words" | "road" | "roadcard" | "glow" | "tag" | "timer" | "timer3" | "stops" | "week" | "tags" | "times" | "dawn" | "scene" | "plate" | "blocks" | "venn" | "year"; motif?: "luci" | "tag" | "passi" | "calendario" | "sveglia" | "regalo" | "piatto" | "righe" | "anno"; tone?: "paper" | "deep" | "ink"; lines?: string[]; box?: string; small?: string; big?: string; unit?: string; note?: string; hi?: string; items?: string[]; marks?: string[]; dirs?: ("up" | "down")[]; rows?: [string, string, string][]; on?: number[]; a?: string; b?: string; frac?: number; max?: number; variant?: "percorsi" | "luci" | "insieme"; cut?: string; cutFrom?: number; clip?: string; fx?: number; fy?: number; scale?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "equarter"; y: number; mode: "title" | "page"; lines?: string[]; box?: string; big?: string; unit?: string; small?: string; num?: string; label?: string; gone?: number; clip?: string; fx?: number; fy?: number; scale?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "espot"; y: number; mode: "title" | "line" | "word" | "equal" | "brain" | "swap"; lines?: string[]; box?: string; small?: string; big?: string; pre?: string; items?: string[]; max?: number; cx?: number; cyP?: number; r?: number; from?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "eheart"; y: number; mode: "title" | "tab" | "duo" | "num" | "line"; lines?: string[]; box?: string; num?: string; step?: [number, number]; arrow?: "up" | "down"; a?: [string, string]; b?: [string, string]; big?: string; size?: number; cut?: string; cutFrom?: number; cx?: number; cyP?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "eindex"; y: number; clip: string; cropH?: number; w?: number; open: number; kicker?: string; a: string; box: string; sub?: string; slots?: string[] }
    | { kind: "etrio"; y: number; items: { icon: "egg" | "butterfly" | "leaf"; name: string }[]; hand?: string }
    | { kind: "eback"; cut: string; cutFrom: number; cy: number; lines: string[]; lime?: number[]; max?: number; w?: number; gap?: number; wgap?: number; net?: { cx: number; cy: number; n?: number; seed?: number; reach?: number; grow?: number; at?: number }; scroll?: boolean; size?: number; speed?: number; dim?: number; soft?: number; ring?: { cx: number; cy: number; r: number; to?: number; draw?: number }; y: number; small?: string; sub?: string[]; subLime?: number[]; subCur?: boolean; subMax?: number; hardIn?: boolean; hardOut?: boolean }
    | { kind: "elist"; y: number; items: string[]; small?: string; num?: boolean; grow?: boolean; strike?: boolean; then?: string; thenMax?: number; max?: number; x?: number; w?: number }
    | { kind: "ebody"; y: number; pose: string; items: string[]; anchors: ("mano" | "polso" | "avambraccio" | "spalla" | "collo")[]; side?: "dx" | "sx"; x?: number; w?: number; max?: number }
    | { kind: "ebars"; y: number; rows: { label: string; dir: "up" | "down" }[]; max?: number; bar?: number }
    | { kind: "etoggle"; y: number; a: string; b: string; max?: number }
    | { kind: "etrack"; y: number; a: string; b: string; small?: string; n?: number; w?: number; max?: number }
    | { kind: "egrid"; y: number; items: string[]; perRow?: number; w?: number; max?: number }
    /** K12: grafiche a lato per le riprese a figura intera (Daniele nel terzo destro): elenco con le caselle e gradini */
    | { kind: "sidelist"; y: number; items: string[]; small?: string; x?: number; w?: number }
    | { kind: "sidesteps"; y: number; small: string; big: string; tail: string; x?: number; w?: number }
    | { kind: "typeback"; y: number; text: string; rev?: boolean; hiAt?: number; cps?: number; hardOut?: boolean }
    | { kind: "chatpair"; y: number; small: string; a: string; b: string }
    | { kind: "covertitle"; cut: string; cutFrom: number; ty: number; title: string; y: number; b: string; bAt: number; hardOut?: boolean }
    | { kind: "fanclips"; cut: string; cutFrom: number; clips: string[]; y: number; small: string; big: string; hardOut?: boolean }
    | { kind: "metro"; y: number; small: string; big: string }
    | { kind: "appcard"; y: number; of: number; steps: { n: number; label: string; lines: string[]; dial: "icon" | "bpm" | "timer"; value?: string }[] }
    | { kind: "flip"; y: number; label: string; small: string; big: string }
    | { kind: "steady"; y: number; a: string; b: string }
    | { kind: "blocks"; y: number; n: number; pick: number; small: string; big: string; small2: string; big2: string }
    | { kind: "formula"; y: number; top: string; a: string; b: string; bSub: string; top2: string }
    | { kind: "level"; y: number; big: string; sub: string }
    | { kind: "widget"; title: string; lines: string[] }
    | { kind: "stat"; value: string; label: string }
    | { kind: "pill"; text: string }
    | { kind: "stage"; title: string; keyword: string; steps: string[] }
    | { kind: "checklist"; items: string[]; strike?: boolean; cross?: boolean; big?: boolean }
    | { kind: "text3d"; word3d: string; sub?: string }
    | { kind: "wave"; title: string; mode: "chaos" | "calm" | "chaos-to-calm" | "calm-to-chaos" }
    | { kind: "sphere3d"; phases: { label: string; sec: number; scale: number }[] }
    | { kind: "gauge3d"; title: string; from: number; to: number; labels: string[] }
    | { kind: "ecg"; title: string; bpmFrom: number; bpmTo: number }
    | { kind: "steps"; inhale: number; exhale: number }
    | { kind: "bars"; title: string; labels: string[]; values: number[] }
    | { kind: "stairs"; title: string; steps?: number }
    | { kind: "split"; lines: string[]; accent: string }
    | { kind: "graph"; title: string; label: string; from: number; to: number; unit?: string }
    | { kind: "toggles"; title: string; items: string[] }
    | { kind: "title"; lines: string[]; accent?: string }
    | { kind: "mouth"; lines: string[] }
    | { kind: "runner"; fast: string; slow: string; bpmFrom: number; bpmTo: number }
    | { kind: "lungs"; title: string; sub?: string }
    | { kind: "horizon"; title: string; kmTo: number }
    | { kind: "chat"; sender: string; messages: string[] }
    | { kind: "bigstrike"; text: string; big?: boolean }
    | { kind: "stack"; title: string; items: string[] }
    | { kind: "guide"; mode: "ritmica" | "nasale" | "hold"; title?: string; titleSec?: number; inhale?: number; exhale?: number; hold?: number; breaths?: number }
    | { kind: "metronome"; title: string; inhale: number; exhale: number; bpm?: number }
    | { kind: "pair"; title: string; sub: string; items: [{ def: string; name: string }, { def: string; name: string }]; fadeIn?: number; fadeOut?: number }
    | { kind: "lifebar"; place: string; title: string; total: number; healthy: number; decline: string; declineSub: string; focus: string; focusNot: string; focusIs: string; fadeIn?: number; fadeOut?: number }
    | { kind: "slides"; header?: string; source?: string; fadeIn?: number; fadeOut?: number; steps: { g: number; kind: "stat" | "text" | "chip"; value?: string; label?: string; lines?: string[]; accent?: number; color?: "lime" | "coral" }[] }
    | { kind: "flow"; title: string; sub: string; inputs: [string, string]; output: string; outSub?: string }
    | { kind: "renew"; term: string; sub: string; oldLabel: string; newLabel: string; fadeIn?: number; fadeOut?: number }
    | { kind: "versus"; header: string; title: string; a: { label: string; value: string }; b: { label: string; value: string }; final: string[]; finalAccent?: number; source?: string; fadeIn?: number; fadeOut?: number }
    | { kind: "grid4"; items: string[]; foot: string }
    | { kind: "plan"; n: number; kicker: string; pre?: string; title: string[]; points: string[]; foot?: string; art: "walk" | "run" | "timer"; fadeIn?: number; fadeOut?: number }
    | { kind: "lights"; title: string; items: string[] }
    | { kind: "pointer"; text: string; accent?: string; arrow?: boolean; y?: number }
    | { kind: "cycle"; items: string[] }
    | { kind: "topword"; lines: string[]; accent?: string; anim?: "pop" | "drop"; zone?: "top" | "strip"; y?: number; max?: number }
    | { kind: "counter"; to: number; from?: number; prefix?: string; suffix?: string; decimals?: number; label: string }
    | { kind: "wall"; rows: string[]; title?: string; hold?: boolean }
    | { kind: "side"; title?: string; items?: string[]; map?: "it-na" | "na-it"; pairs?: boolean }
    | { kind: "beat"; bpm: number; label: string; tone?: "lime" | "coral" }
    | { kind: "fulltext"; lines: string[]; accentIndex?: number; fadeIn?: number; fadeOut?: number }
    | { kind: "clip"; src: string; from?: number; tag: string; text: string; posY?: number }
    | { kind: "step"; n: string; label: string; sub: string; strike: string }
    | { kind: "airflow"; lines: [string, string] }
    | { kind: "filter" }
    | { kind: "beats"; words: [string, string] }
    | { kind: "ring"; words: [string, string] }
    | { kind: "duo"; title: string; words: [string, string] }
    | { kind: "slam"; lead: string[]; text: string }
    | { kind: "orbit"; titles: string[]; headX: number; headTop: number; back?: number }
    | { kind: "compare"; sides: [{ q: string; a: string }, { q: string; a: string }] }
    | { kind: "drill"; n: number; title: string; fadeIn?: number; fadeOut?: number; steps: { label: string; sub: string; shape: "hold" | "grow" | "shrink" | "ring" | "feet" | "pulse" | "count"; color?: "lime" | "az" | "cream"; n?: number; big?: string }[] }
    | { kind: "question"; text: string; label?: string }
    | { kind: "nametag"; name: string; sub?: string }
    | { kind: "loop"; title: string; items: string[] }
    | { kind: "drain"; title: string; items: string[]; fill?: boolean }
    | { kind: "stamp"; lines: string[]; stamp: string; tone?: "lime" | "coral" }
    | { kind: "chips"; items: string[]; strike?: boolean }
    | { kind: "switches"; title: string; items: string[] }
    | { kind: "pressure"; title: string; label: string; end: string }
    | { kind: "journey"; title: string; items: string[] }
    | { kind: "progress"; title: string; label: string; after: string; zero: string }
    | { kind: "scale2"; title: string; left: string; right: string; from?: "tilted"; phase?: number }
    | { kind: "receipt"; title: string; items: string[] }
    | { kind: "bill"; title: string; items: string[]; total: string }
    | { kind: "quad"; items: string[]; foot?: string }
    | { kind: "rise"; label: string; lines: string[] }
    | { kind: "fog"; lines: string[]; accent?: string; anim?: "fog" | "rise" | "snap" | "wind" | "type" }
    | { kind: "gem"; art: "nose" | "heat" | "house" | "over" | "warm" | "battery" | "breath" | "squat" | "climber" | "bridge" | "lunge" | "jack" | "gauge" | "over3d" | "warm3d" | "warmok3d" | "mani3d" | "casa3d" | "passo3d" | "energia3d" | "nasofreddo3d" | "naso3d" | "nasofiltro3d" | "respiro3d" | "squat3d" | "squatgiu3d"; phases: { lines: string[]; chip?: string; on?: number }[]; artCues?: number[] }
    | { kind: "kin"; words: string[]; anim: "ice" | "pulse" | "slide" }
    | { kind: "ambient"; mood: "frost" | "heat" }
    | { kind: "takeaway"; lines: string[]; accent?: string; kicker?: string; art?: string }
    | { kind: "dose"; tags?: string[]; items: string[] }
    | { kind: "ticks"; items: string[]; foot?: string }
    | { kind: "layers"; stage: 1 | 2 | 3; lines: string[]; chips: string[] }
    | { kind: "hangtag"; lines: string[] }
    | { kind: "gust"; words: string[] }
    | { kind: "rings"; phases: string[][] }
    | { kind: "duel"; left: string; right: string }
    | { kind: "road3d"; title: string; fromLabel: string; toLabel: string; fromSpeed: number; toSpeed: number; unit?: string }
  );

export type Hook = { lines: string[]; keyword: string; dur: number };

/** Effetto della skill `effects` (fx.py) applicato al master prima di Remotion. `wide`: durante l'effetto il master
 *  arretra (campo largo con sfondo sfocato) per lasciare spazio sopra la testa. Le altre chiavi passano a fx.py. */
export type Fx = { fx: string; at: number; dur: number; word?: string; wide?: boolean; [k: string]: unknown };

/** `offer` = le righe dentro la targhetta lime (default: «coaching personalizzato / di Correre Naturale®»); con una GUIDA da scaricare
 *  (Ross 21/11: «devono commentare per avere una guida di approfondimento») si mettono qui il titolo della guida, in `sub` «Scarica gratis
 *  la guida» e in `dm` il testo della notifica («Ti mando la guida»). */
/** CTA finale. Di base: domanda + «coaching personalizzato» + «Commenta PAROLA». Varianti di coinvolgimento (Ross 6/12 sera):
 *  `label` = riga sopra la parola grande (default «Commenta»), `typed` = testo che si scrive nel campo (default la parola),
 *  `offer: []` toglie il riquadro lime dell'offerta, `save: true` = invito a SALVARE (niente scrittura: tasto con il segnalibro). */
/** `ask` (secondo giro, 14/12): CTA di INTERAZIONE al posto della parola da commentare. Domanda (`title`, più `q` se serve una seconda riga),
 *  opzioni facoltative in pillole, invito breve (`invite`) e gesto mostrato: commento scritto (`typed` = risposta d'esempio), salvataggio,
 *  condivisione o tag. Niente notifica «ti mando le info»: non si promettono risposte automatiche. `word` resta solo per le schede. */
export type CTAAsk = { q?: string; options?: string[]; invite: string; action: "comment" | "save" | "share" | "tag"; typed?: string };
export type CTA = { word: string; title: string; sub?: string; offer?: string[]; dm?: string; label?: string; typed?: string; save?: boolean; ask?: CTAAsk };

/** reel «a pannello» (serie W, webinar orizzontale con slide e Daniele in un riquadro): vedi src/cn/Web.tsx.
 *  `pip` = riquadro di Daniele nel sorgente (px su 1920x1080; `pips` se cambia posto: `at` in secondi del reel); `views` = che cosa mostra
 *  il pannello da `at` in poi (riquadro del sorgente; senza `rect` il pannello sparisce: la zona è di una grafica `eweb`);
 *  `move` = secondi del passaggio dalla vista precedente (default 0,7; 0 = stacco) */
export type WebRect = [number, number, number, number];
export type WebCfg = { pip: WebRect; pips?: { at: number; box: WebRect }[]; views: { at: number; rect?: WebRect; move?: number; badge?: string; lin?: boolean }[]; zone?: [number, number]; badge?: string;
  /** pannello da IMMAGINE ferma invece che dal master (slide «prima e dopo» ripulita con scripts/w_slide.py): `views` e `spots` in coordinate dell'immagine */
  still?: { src: string; w: number; h: number };
  /** riquadro lime che evidenzia una parte del pannello (il resto si scurisce) quando viene nominata; senza `rect` si spegne */
  spots?: { at: number; rect?: WebRect; move?: number }[] };
export type CNReelProps = {
  web?: WebCfg;
  /** master 1080x1920 già montato (scripts/cn_master.py) */
  master: string;
  /** sorgente originale (per export/metadata) */
  src: string;
  segments: Seg[];
  words: Caption[];
  /** hook in scatola sotto il mento; null se l'hook è affidato a un effetto */
  hook: Hook | null;
  elements: Element[];
  fx?: Fx[];
  cta: CTA;
  /** reel «a finestra» (video orizzontale a tutta larghezza su fondo verde, master con `window`): intestazione fissa nella fascia sopra la
   *  finestra, visibile quando non c'è una grafica. `title` può andare su due righe con «|». */
  winHeader?: { kicker: string; title: string; n?: string };
  wordFix: Record<string, string>;
  blendFrames: number;
  ctaSeconds: number;
  /** compensazione del ritardo di Whisper, in secondi (negativo = anticipa) */
  wordOffset: number;
  /** push-in lento della camera durante l'hook (es. 1.12), poi rientro morbido */
  hookZoom?: number;
  /** volto grande (interviste strette): grafiche più in basso (px) e più piccole, sottotitoli più in basso (px), per non coprire mai il volto */
  /** coda prima della CTA (s, default 0,5): fermo sull'ultimo fotogramma con leggerissimo avvicinamento; più lunga = la CTA entra più tardi e più morbida */
  tailSeconds?: number;
  /** secondi di coda in cui il sorgente continua dal vivo (default: tutta la coda). Se subito dopo il taglio il sorgente cambia inquadratura, va messo a 0: la coda tiene l'ultimo fotogramma mentre il pannello della CTA sale */
  tailLive?: number;
  /** secondi di coda che passano prima che la CTA cominci a salire (default 0: parte al taglio). Serve con una coda più lunga (`tailSeconds`)
   *  per lasciare un respiro dopo l'ultima parola; nel master la coda va fatta con `ping` (niente fermo immagine) */
  tailHold?: number;
  /** secondi iniziali senza sottotitoli (Oscar 12/11: «la parte iniziale dove c'è l'hook visivo togliamo i sottotitoli»): ripartono dalla prima pagina intera dopo questo tempo */
  capFrom?: number;
  /** la CTA comincia a salire questi secondi PRIMA della fine del parlato e finisce di coprire nella coda (Ross 24/11: prima della CTA non
   *  deve restare né un «parlato muto» né uno stacco netto). Con questo campo la salita è morbida (12 fotogrammi, accelera e rallenta). */
  ctaLead?: number;
  /** coda AL RALLENTATORE (Ross 6/12: «la CTA si sovrappone mentre Daniele sta ancora parlando», «rallentare il video sugli ultimi istanti»):
   *  nel master i fotogrammi che seguono l'ultima parola vengono rallentati di questo fattore e riempiono la coda (`tailSeconds`). Si usa con
   *  `ctaLead` NEGATIVO (es. -0.1): il pannello parte quei secondi DOPO la fine del parlato e sale morbido sulla coda rallentata. */
  tailSlow?: number;
  /** stile «pro»: mentre una grafica è a schermo i sottotitoli stanno su una targhetta scura e non usano il lime (Ross 6/12: sottotitoli
   *  troppo vicini alle grafiche e con gli stessi colori). Il lime resta solo nella grafica. */
  capQuiet?: boolean;
  /** avvicinamenti lenti della camera sul video nei passaggi senza grafica (Ross 24/11: «non vedo nessun effetto», «poco dinamico»):
   *  da `at` (secondi del reel) per `dur` secondi il video arriva a `scale` e torna a 1 negli ultimi 14 fotogrammi; perno sul volto */
  /** `oy` = altezza (0-1) del punto fermo dello zoom, al posto di 0,3: con 0 il bordo alto resta dov'è e tutto scende (serve per far uscire dal
   *  fotogramma una scritta bruciata nel sorgente in basso: P2, «APPRENDIMENTO») */
  zooms?: { at: number; dur: number; scale: number; hard?: boolean; oy?: number }[];
  /** apertura a tutto schermo PRIMA del video (Ross 24/11, G9: «metti un'introduzione tipo "quando corriamo al freddo" e poi parti con il video») */
  intro?: { seconds: number; kicker?: string; lines: string[]; accent?: string };
  /** export a livelli per CapCut (Ross 25/11: «ogni cosa deve essere editabile»): con `layer` il reel si rende su fondo TRASPARENTE e
   *  mostra una sola cosa: il numero di una grafica (indice in `elements`), «caps» = solo i sottotitoli, «cta» = solo il pannello finale,
   *  «intro» = solo l'apertura a tutto schermo. «video» = video pulito con l'audio, con i movimenti di camera e le sfumature della finestra ma senza nessuna scritta. Script: scripts/cn_layers.ts */
  layer?: number | "video" | "caps" | "cta" | "intro" | "banner" | "header";
  /** corpo dei sottotitoli (default 64) */
  capSize?: number;
  /** reel «a finestra»: bordi alto e basso del video sfumati nel verde del fondo, in px (Ross 24/11) */
  winFeather?: number;
  /** sfumatura del solo bordo alto, se diversa (G8: quando Daniele parla in piedi la testa arriva vicino al bordo e non deve velarsi) */
  winFeatherTop?: number;
  /** banner fisso per tutto il reel (Ross 24/11, G4): invito a commentare la parola per ricevere qualcosa; sta nella fascia `y` (px) */
  banner?: { word: string; text: string[]; y: number };
  /** selfie: in basso un solo testo alla volta. Mentre è a schermo una grafica della fascia bassa i sottotitoli si spengono (Ross 12/11: «titoli sovrapposti») */
  capHideOnGfx?: boolean;
  gfxShift?: number;
  gfxScale?: number;
  capShift?: number;
  /** stile «pro» (reference Pinterest di Ross, 5/12): sottotitoli cinetici a due pesi senza scatola, colore e vignetta sul video */
  look?: "pro";
  /** secondo carattere dello stile «pro» (Instrument Serif corsivo) sulle righe piccole di accompagnamento; Blinker resta il principale */
  font2?: "serif";
  /** suoni dello stile «pro» (public/rs/assets/sfx/NOME.mp3; niente musica): `at` secondi del reel, con `word` si aggancia alla parola detta
   *  più vicina come le grafiche; `off` = secondi di anticipo/ritardo dopo l'aggancio */
  sfx?: { at: number; word?: string; file: string; vol?: number; off?: number }[];
};

export const BRAND = {
  green: "#49762E",
  az: "#B8D7EA",
  cream: "#F4F1E5",
  ink: "#0B0F0A",
  lime: "#95FF00",
  white: "#FFFFFF",
};

export const FPS = 30;
/** coda del master: 0,5 s di fermo immagine muto, su cui entra la CTA */
export const TAIL_FRAMES = 15;
export const W = 1080;
export const H = 1920;
/** zone (frazioni dell'altezza): volto libero sopra 0,45; grafiche; sottotitoli */
/** Zone (frazioni dell'altezza), dentro l'area sicura dei Reel: sopra 0,80 niente di importante (comandi Instagram), a destra x < 0,90. */
export const ZONE = { faceBottom: 0.42, gfxTop: 0.44, gfxBottom: 0.67, capTop: 0.69, capBottom: 0.78 };
/** pannelli delle grafiche: margini simmetrici, lontani dalla colonna dei comandi a destra */
export const PANEL_X = 100;
export const PANEL_W = 880;
export const GFX_TOP = Math.round(H * ZONE.gfxTop);
export const GFX_H = Math.round(H * (ZONE.gfxBottom - ZONE.gfxTop));
