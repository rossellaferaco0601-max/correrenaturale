import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";

/* Calendario dell'Avvento di Correre Naturale® · Instagram Stories (Ross, 1/12/2026).
   Due composizioni, 1080x1920 a 30 fps, senza audio:
   - `Avvento-calendario` (8 s): le 24 caselle che compaiono una dopo l'altra, la 1 che si illumina, le due frasi sotto la griglia;
   - `Avvento-01` … `Avvento-24` (7 s): pacco che scende, si scuote, si apre; esce il numero; poi il riquadro «IL REGALO DI OGGI», VUOTO e
     FERMO da 3,6 s in poi, dove Ross mette ogni giorno il regalo (coordinate in video-editing/consegne/avvento/LEGGIMI.txt).
   Colori e font del brand (video-editing/brand): verde #49762E, azzurro #B8D7EA, crema #F4F1E5, accento lime #95FF00, Blinker dai file del
   brand copiati in public/avvento. Zone sicure: niente testi nei primi e negli ultimi 250 px. Logo mai ruotato, deformato o con ombre.
   Tutto è funzione pura del fotogramma (neve, stelle, coriandoli hanno semi fissi: i 24 video sono identici tranne il numero). */

export const AV = { W: 1080, H: 1920, FPS: 30, CAL_FRAMES: 240, DAY_FRAMES: 210 };
const C = { green: "#49762E", deep: "#3B6224", azz: "#B8D7EA", cream: "#F4F1E5", lime: "#95FF00", white: "#FFFFFF", shade: "#E2DCC6" };
/** riquadro del regalo: posizione fissa, uguale in tutti i 24 video */
export const GIFT_BOX = { x: 90, y: 620, w: 900, h: 860, r: 52 };
const FONT = "BlinkerCN, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));

/* ---------- font del brand (file locali) ---------- */
let fontsReady: Promise<unknown> | null = null;
export const useBrandFonts = () => {
  const [handle] = React.useState(() => delayRender("font Blinker"));
  React.useEffect(() => {
    if (!fontsReady) {
      fontsReady = Promise.all(([[600, "Blinker-SemiBold.ttf"], [800, "Blinker-ExtraBold.ttf"], [900, "Blinker-Black.ttf"]] as const).map(([w, f]) => {
        const ff = new FontFace("BlinkerCN", `url(${staticFile(`avvento/${f}`)})`, { weight: String(w) });
        return ff.load().then((x) => document.fonts.add(x));
      }));
    }
    fontsReady.then(() => continueRender(handle));
  }, [handle]);
};

/* ---------- fondo: verde del brand con una luce radiale leggera al centro ---------- */
const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: C.green }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 47%, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.06) 34%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.12) 100%)" }} />
  </AbsoluteFill>
);

/* ---------- neve: fiocchi crema e bianchi di grandezze diverse, alcuni a sei punte. Cadono piano lungo un percorso fisso (la x dipende
   dalla quota), in gruppi di 2 o 3 copie distanziate: dopo `loop` secondi ogni copia è dove stava la successiva, quindi il video si richiude ---------- */
const Flake6: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="-12 -12 24 24" style={{ display: "block" }}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`} stroke={color} strokeWidth={2.2} strokeLinecap="round" fill="none">
        <line x1={-10.5} y1={0} x2={10.5} y2={0} />
        <path d="M-7 0 l-2.6 -2.6 M-7 0 l-2.6 2.6 M7 0 l2.6 -2.6 M7 0 l2.6 2.6" />
      </g>
    ))}
  </svg>
);
export const Snow: React.FC<{ count: number; loop: number; seed: string; opacity?: number }> = ({ count, loop, seed, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const t = frame / AV.FPS, HH = AV.H + 120;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const r = (k: string) => random(`${seed}-${i}-${k}`);
    const big = r("b") < 0.3, size = big ? 22 + r("s") * 22 : 5 + r("s") * 9, m = big ? 2 : 3;    // i grandi (vicini) vanno un po' più svelti
    const x0 = r("x") * AV.W, y0 = r("y") * HH, amp = 14 + r("a") * 26, ph = r("p") * 6.28, col = r("c") < 0.5 ? C.cream : C.white, op = (big ? 0.55 : 0.5) + r("o") * 0.4;
    for (let c = 0; c < m; c++) {
      const y = ((y0 + (c * HH) / m + (t / loop) * (HH / m)) % HH) - 60;
      const x = x0 + amp * Math.sin((y / HH) * 6.28 * 2 + ph);
      out.push(
        <div key={`${i}-${c}`} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: op, transform: big ? `rotate(${(y / HH) * 240 + ph * 40}deg)` : undefined }}>
          {big ? <Flake6 size={size} color={col} /> : <div style={{ width: size, height: size, borderRadius: "50%", background: col }} />}
        </div>,
      );
    }
  }
  return <AbsoluteFill style={{ opacity }}>{out}</AbsoluteFill>;
};

/* ---------- stellina a quattro punte che brilla ---------- */
export const Spark: React.FC<{ x: number; y: number; size: number; color?: string; k?: number }> = ({ x, y, size, color = C.cream, k = 1 }) => (
  <svg width={size} height={size} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, transform: `scale(${k})`, opacity: c01(k * 1.4) }}>
    <path d="M0 -10 C1.2 -3.2 3.2 -1.2 10 0 C3.2 1.2 1.2 3.2 0 10 C-1.2 3.2 -3.2 1.2 -10 0 C-3.2 -1.2 -1.2 -3.2 0 -10 Z" fill={color} />
  </svg>
);
const Twinkles: React.FC<{ pts: [number, number, number, number?][]; period: number }> = ({ pts, period }) => {
  const t = useCurrentFrame() / AV.FPS;
  return <>{pts.map(([x, y, s, lime], i) => <Spark key={i} x={x} y={y} size={s} color={lime ? C.lime : C.cream} k={0.35 + 0.65 * (0.5 + 0.5 * Math.sin((t / (period / (1 + (i % 2)))) * 6.28 + i * 1.9))} />)}</>;
};

/* ---------- fiocco (nastro) piatto ---------- */
export const Bow: React.FC<{ size: number; color?: string; knot?: string }> = ({ size, color = C.lime, knot = C.green }) => (
  <svg width={size} height={size * 0.62} viewBox="-50 -31 100 62" style={{ display: "block" }}>
    <path d="M0 0 C-14 -30 -46 -30 -46 -6 C-46 18 -16 16 0 0 Z" fill={color} />
    <path d="M0 0 C14 -30 46 -30 46 -6 C46 18 16 16 0 0 Z" fill={color} />
    <path d="M-4 4 L-22 30 L-8 26 L-2 8 Z M4 4 L22 30 L8 26 L2 8 Z" fill={color} />
    <rect x={-9} y={-10} width={18} height={20} rx={6} fill={knot} />
  </svg>
);

const Logo: React.FC = () => <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: (AV.W - 158) / 2, top: 256, width: 158, height: 70 }} />;

/* =====================================================================================================================
   A) VIDEO DI LANCIO: il calendario completo (8 s)
   ===================================================================================================================== */
const CS = 146, GAP = 14, GX = (AV.W - (4 * CS + 3 * GAP)) / 2, GY = 520;
const BLUE = new Set([3, 6, 10, 13, 17, 20, 23]), BOWS = new Set([5, 8, 12, 15, 19, 22, 24]);

export const AvventoCalendario: React.FC = () => {
  useBrandFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 11, stiffness: 190, mass: 0.6 } });
  const head = (d: number) => spring({ frame: frame - d, fps, config: { damping: 16, stiffness: 130 } });
  // casella 1: si illumina a 2,5 s e poi resta accesa con un respiro lento
  const glow = interpolate(t, [2.5, 3.0], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bump = spring({ frame: frame - 75, fps, config: { damping: 8, stiffness: 160, mass: 0.7 } });
  const pulse = 0.5 + 0.5 * Math.sin((t - 2.5) * 6.28 * (t < 4 ? 1.5 : 0.5));
  const line = (t0: number) => ({ k: interpolate(t, [t0, t0 + 0.6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) });
  const l1 = line(4.0).k, l2 = line(4.5).k;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Snow count={46} loop={AV.CAL_FRAMES / fps} seed="cal" />
      <Twinkles period={4} pts={[[92, 420, 38], [988, 470, 30, 1], [70, 760, 26, 1], [1012, 880, 40], [84, 1190, 34], [1000, 1330, 28, 1], [120, 1560, 30, 1], [968, 1600, 36], [540, 1790, 30], [240, 1850, 22, 1], [850, 1820, 24]]} />
      <Logo />
      {/* titolo: pillola crema + date */}
      <div style={{ position: "absolute", left: 0, width: AV.W, top: 352, display: "flex", justifyContent: "center", transform: `scale(${0.85 + 0.15 * head(0)})`, opacity: c01(head(0) * 1.6) }}>
        <div style={{ background: C.cream, color: C.green, fontWeight: 900, fontSize: 56, lineHeight: 1, letterSpacing: 1.5, padding: "14px 40px 18px", borderRadius: 999, whiteSpace: "nowrap" }}>CALENDARIO DELL'AVVENTO</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: AV.W, top: 446, textAlign: "center", color: C.azz, fontWeight: 800, fontSize: 46, lineHeight: 1, letterSpacing: 2, opacity: c01(head(4) * 1.6) }}>1–24 dicembre</div>
      {/* il «cartone» del calendario dietro le caselle */}
      <div style={{ position: "absolute", left: GX - 20, top: GY - 20, width: 4 * CS + 3 * GAP + 40, height: 6 * CS + 5 * GAP + 40, borderRadius: 40, background: "rgba(22,44,12,0.32)", border: "3px solid rgba(244,241,229,0.35)", boxSizing: "border-box", opacity: c01(head(0) * 1.4) }} />
      {Array.from({ length: 24 }).map((_, i) => {
        const n = i + 1, col = i % 4, row = Math.floor(i / 4), k = pop(3 + Math.round(i * 2.85)), first = n === 1;
        const blue = BLUE.has(n), g = first ? glow : 0;
        return (
          <div key={n} style={{ position: "absolute", left: GX + col * (CS + GAP), top: GY + row * (CS + GAP), width: CS, height: CS, transform: `scale(${k * (1 + (first ? 0.07 * bump * glow : 0))})`, opacity: c01(k * 2), zIndex: first ? 5 : 1 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: blue ? C.azz : C.cream, boxSizing: "border-box", border: first ? `${Math.round(7 * g)}px solid ${C.lime}` : "none", boxShadow: first && g > 0 ? `0 0 ${46 + 26 * pulse}px ${Math.round((10 + 12 * pulse) * g)}px rgba(149,255,0,${0.78 * g})` : "none" }} />
            {/* finestrella: riga sottile come lo sportellino di un calendario vero */}
            <div style={{ position: "absolute", left: 14, right: 14, bottom: 13, height: 5, borderRadius: 3, background: blue ? "rgba(73,118,46,0.28)" : "rgba(73,118,46,0.2)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: C.green, fontWeight: 900, fontSize: 82, lineHeight: 1, paddingBottom: 8 }}>{n}</div>
            {BOWS.has(n) ? <div style={{ position: "absolute", right: -16, top: -24 }}><Bow size={86} /></div> : null}
          </div>
        );
      })}
      {/* scintille attorno alla casella 1 */}
      {([[GX - 26, GY - 20, 46, 78], [GX + CS + 22, GY + 10, 36, 84], [GX + CS + 6, GY + CS + 16, 30, 92], [GX - 18, GY + CS + 4, 26, 98], [GX + CS / 2, GY - 34, 30, 104]] as const).map(([x, y, s, d], i) => {
        const k = spring({ frame: frame - d, fps, config: { damping: 9, stiffness: 200, mass: 0.5 } });
        return <Spark key={i} x={x} y={y} size={s} color={i % 2 ? C.cream : C.lime} k={k * (0.7 + 0.3 * Math.sin(t * 6.28 * 0.5 * (1 + (i % 2)) + i))} />;
      })}
      {/* frasi sotto la griglia */}
      <div style={{ position: "absolute", left: 0, width: AV.W, top: 1512, textAlign: "center", color: C.cream, fontWeight: 800, fontSize: 54, lineHeight: 1.1, opacity: l1, transform: `translateY(${(1 - l1) * 40}px)` }}>Ogni giorno si apre una casella</div>
      <div style={{ position: "absolute", left: 0, width: AV.W, top: 1586, textAlign: "center", color: C.azz, fontWeight: 600, fontSize: 45, lineHeight: 1.1, opacity: l2, transform: `translateY(${(1 - l2) * 40}px)` }}>Dentro c'è un regalo per la tua corsa</div>
    </AbsoluteFill>
  );
};

/* =====================================================================================================================
   B) VIDEO GIORNALIERO: pacco → numero → riquadro del regalo (7 s)
   ===================================================================================================================== */
const PK = { cx: 540, top: 960, w: 340, h: 280, lidW: 392, lidH: 86 };   // pacco: corpo da y 960 a 1240, coperchio sopra
const NUM_Y = 327, NUM_F = 300;   // riga del numero: con corpo 300 le cifre di Blinker Black sono alte 191 px e stanno tra y 394 e y 585
const CONF = Array.from({ length: 54 }).map((_, i) => {
  const r = (k: string) => random(`conf-${i}-${k}`);
  return { ang: (-160 + r("a") * 140) * (Math.PI / 180), v: 900 + r("v") * 1100, rot: r("r") * 360, spin: (r("s") - 0.5) * 900, col: [C.lime, C.cream, C.azz][i % 3], kind: i % 5 === 0 ? "star" : i % 2 ? "rect" : "dot", size: 14 + r("z") * 16 };
});

const GiftCard: React.FC<{ k: number; deco: number }> = ({ k, deco }) => {
  const B = GIFT_BOX;
  // sale da sotto e si apre: parte piccolo dove stava il pacco e arriva alla sua misura; da 3,6 s è fermo
  const s = 0.3 + 0.7 * k, dy = (1 - k) * 420;
  return (
    <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, transform: `translateY(${dy}px) scale(${0.45 + 0.55 * k}, ${s})`, transformOrigin: "50% 62%", opacity: c01(k * 3) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: B.r, background: C.cream, overflow: "hidden" }}>
        {/* nastrino lime in alto */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, background: C.lime }} />
      </div>
      {/* etichetta */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 58, display: "flex", justifyContent: "center", opacity: deco }}>
        <div style={{ color: C.green, fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: 6, padding: "12px 30px 14px", borderRadius: 999, border: `3px solid ${C.green}`, whiteSpace: "nowrap" }}>IL REGALO DI OGGI</div>
      </div>
      {/* fiocco piccolo nell'angolo */}
      <div style={{ position: "absolute", right: 34, top: -24, transform: `scale(${deco})`, transformOrigin: "50% 60%" }}><Bow size={104} /></div>
    </div>
  );
};

export const AvventoGiorno: React.FC<{ n: number }> = ({ n }) => {
  useBrandFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // 1) discesa e rimbalzo (0-0,6 s)
  const fall = interpolate(frame, [0, 13], [-1500, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const reb = frame >= 13 && frame < 19 ? -34 * Math.sin(((frame - 13) / 6) * Math.PI) : 0;
  const squash = frame >= 12 && frame < 17 ? 1 - 0.12 * Math.sin(((frame - 12) / 5) * Math.PI) : 1;
  // 2) tre scosse (0,6-1,6 s)
  const shakeOf = (a: number) => (frame >= a && frame < a + 8 ? Math.sin(((frame - a) / 8) * 6.28 * 1.5) * 7 * Math.sin(((frame - a) / 8) * Math.PI) : 0);
  const shake = shakeOf(20) + shakeOf(30) + shakeOf(40);
  // 3) il coperchio salta via (1,6-2,1 s)
  const lid = interpolate(frame, [48, 64], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const recoil = frame >= 48 && frame < 54 ? 1 - 0.08 * Math.sin(((frame - 48) / 6) * Math.PI) : 1;
  const rays = interpolate(frame, [48, 54, 74, 88], [0, 1, 1, 0], clamp), raysS = interpolate(frame, [48, 66], [0.25, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  // 5) il pacco esce verso il basso (2,8-3,6 s) e sale il riquadro
  const exit = interpolate(frame, [84, 100], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const card = interpolate(frame, [86, 104], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const deco = interpolate(frame, [98, 107], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  // 4) il numero esce dal pacco e va al suo posto (2,1-2,8 s)
  const rise = interpolate(frame, [63, 80], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const popN = spring({ frame: frame - 63, fps, config: { damping: 10, stiffness: 150, mass: 0.7 } });
  const numY = interpolate(rise, [0, 1], [PK.top - 150, NUM_Y]), label = interpolate(frame, [72, 82], [0, 1], clamp);
  const pkY = fall + reb + exit * 1300;
  const ct = (frame - 48) / fps;   // tempo dei coriandoli
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Snow count={34} loop={8} seed="day" opacity={0.9} />
      {/* stelline ai bordi: fuori dal riquadro del regalo e dallo spazio dell'adesivo link (y 1500-1660) */}
      <Twinkles period={4} pts={[[120, 470, 34], [958, 430, 40, 1], [232, 560, 22, 1], [868, 566, 24], [44, 900, 30, 1], [1036, 1010, 30], [44, 1300, 26], [1038, 1380, 28, 1], [150, 1730, 30], [930, 1716, 34, 1], [540, 1800, 26], [330, 1850, 20, 1], [770, 1860, 22]]} />
      <Logo />

      {/* raggi di luce dall'apertura del pacco */}
      {rays > 0 ? (
        <div style={{ position: "absolute", left: PK.cx - 900, top: PK.top - 900, width: 1800, height: 1800, opacity: rays * 0.9, transform: `scale(${raysS}) rotate(${t * 22}deg)`, background: "repeating-conic-gradient(rgba(244,241,229,0.5) 0deg 7deg, rgba(244,241,229,0) 7deg 24deg, rgba(149,255,0,0.4) 24deg 29deg, rgba(149,255,0,0) 29deg 45deg)", WebkitMaskImage: "radial-gradient(circle, #000 0%, #000 22%, rgba(0,0,0,0) 62%)", maskImage: "radial-gradient(circle, #000 0%, #000 22%, rgba(0,0,0,0) 62%)", borderRadius: "50%" }} />
      ) : null}

      {/* pacco regalo */}
      {exit < 1 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: AV.W, height: AV.H, transform: `translateY(${pkY}px)` }}>
          <div style={{ position: "absolute", left: PK.cx - PK.lidW / 2, top: PK.top - PK.lidH - 96, width: PK.lidW, height: PK.h + PK.lidH + 96, transform: `rotate(${shake}deg) scale(${1 + (1 - squash) * 0.6}, ${squash * recoil})`, transformOrigin: "50% 100%" }}>
            {/* corpo */}
            <div style={{ position: "absolute", left: (PK.lidW - PK.w) / 2, bottom: 0, width: PK.w, height: PK.h, background: C.cream, borderRadius: "0 0 26px 26px", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 22, background: C.shade }} />
              <div style={{ position: "absolute", left: PK.w / 2 - 30, top: 0, width: 60, height: "100%", background: C.lime }} />
            </div>
            {/* coperchio con il fiocco: salta via in alto a destra */}
            <div style={{ position: "absolute", left: 0, top: 0, width: PK.lidW, height: PK.lidH + 96, transform: `translate(${lid * 300}px, ${-lid * 1250}px) rotate(${lid * 48}deg)`, opacity: interpolate(lid, [0.75, 1], [1, 0], clamp) }}>
              <div style={{ position: "absolute", left: (PK.lidW - 190) / 2, top: 0 }}><Bow size={190} /></div>
              <div style={{ position: "absolute", left: 0, bottom: 0, width: PK.lidW, height: PK.lidH, background: C.cream, borderRadius: 22, overflow: "hidden" }}>
                <div style={{ position: "absolute", left: PK.lidW / 2 - 30, top: 0, width: 60, height: "100%", background: C.lime }} />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* coriandoli e stelle dello scoppio (finiti prima che il riquadro si fermi) */}
      {ct >= 0 && frame < 104 ? CONF.map((p, i) => {
        const x = PK.cx + Math.cos(p.ang) * p.v * ct, y = PK.top - 40 + Math.sin(p.ang) * p.v * ct + 0.5 * 2300 * ct * ct;
        const op = interpolate(frame, [48, 51, 88, 102], [0, 1, 1, 0], clamp);
        const st: React.CSSProperties = { position: "absolute", left: x - p.size / 2, top: y - p.size / 2, opacity: op, transform: `rotate(${p.rot + p.spin * ct}deg)` };
        return p.kind === "star" ? <div key={i} style={st}><Spark x={p.size / 2} y={p.size / 2} size={p.size * 2} color={p.col} /></div>
          : <div key={i} style={{ ...st, width: p.kind === "rect" ? p.size * 0.6 : p.size * 0.75, height: p.kind === "rect" ? p.size * 1.25 : p.size * 0.75, borderRadius: p.kind === "rect" ? 4 : "50%", background: p.col }} />;
      }) : null}

      {/* riquadro del regalo: sopra neve e stelle (niente passa davanti), fermo da 3,6 s */}
      {card > 0 ? <GiftCard k={card} deco={deco} /> : null}

      {/* «CASELLA» + numero, sotto il logo */}
      {frame >= 63 ? (
        <div style={{ position: "absolute", left: 0, width: AV.W, top: numY, height: NUM_F, transform: `scale(${0.15 + 0.85 * popN})`, transformOrigin: "50% 62%", opacity: c01((frame - 63) / 3) }}>
          <div style={{ position: "absolute", left: 0, width: AV.W, top: 14, textAlign: "center", color: C.lime, fontWeight: 800, fontSize: 44, lineHeight: 1, letterSpacing: 12, paddingLeft: 12, boxSizing: "border-box", opacity: label }}>CASELLA</div>
          <div style={{ position: "absolute", left: 0, width: AV.W, top: 0, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: NUM_F, lineHeight: 1, letterSpacing: -3 }}>{n}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
