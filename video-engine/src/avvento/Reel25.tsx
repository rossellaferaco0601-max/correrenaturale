import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, Easing } from "remotion";
import { AV, Bow, Snow, Spark, useBrandFonts } from "./Avvento";
import { Bulbs, Cavity, SPARKS } from "./Casetta";
import { Door25 } from "./Natale";
import casa from "./casa.json";
import sola from "./casa_sola.json";

/* Reel del 26/12 «Ti sei perso qualcosa!» (Ross: «Crea solo il reel riprendendo l'apertura della casetta, niente musica la prendo io,
   guarda se puoi inserire delle teste animate di Daniele»). Copione di Ross in sette scene, testi suoi (senza emoji: regola del cliente).
   Prima metà: la casetta del calendario (più piccola e in basso, il titolo sta sopra il tetto), i numeri si accendono, tre sportelli si
   aprono e ne escono le teste di Daniele, poi si aprono tutti e si entra nella luce (l'apertura della casella 25, src/avvento/Natale.tsx).
   Seconda metà: il mondo della schermata del regalo (fondo verde con le luci, cartoncino crema) con la rivelazione, l'elenco e la CTA.
   Le teste sono riprese VERE scontornate (scripts/ai/teste.py → public/avvento/teste/a…d), mai disegni. Muto. Tutto funzione del fotogramma. */

type Door = { x: number; y: number; w: number; h: number; tx: number; ty: number };
const DOORS = casa.doors as Record<string, Door>;
const { W, H, FPS } = AV;
const C = { green: "#49762E", deep: "#1E3814", ink: "#16240F", azz: "#B8D7EA", cream: "#F4F1E5", lime: "#95FF00", light: "#FFFBE8" };
const FONT = "BlinkerCN, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const S = (s: number) => Math.round(s * FPS);
const NS = Array.from({ length: 24 }, (_, i) => i + 1);
const sp = (f: number, at: number, damping = 14, stiffness = 130, mass = 0.8) => spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass } });
const io = Easing.bezier(0.6, 0, 0.2, 1);

/** tempi (secondi) */
const T = { sub: 1.5, s2: 3.0, s2b: 5.6, s2c: 7.9, s3: 11.0, s3b: 13.6, s4: 16.2, s4b: 19.4, fly: 20.8, flash: 21.6, s5b: 25.2, s6: 28.6, s7: 37.8, s7b: 38.8, s7c: 40.8, end: 44.0 };
export const REEL25_FRAMES = S(T.end);
const FLASH = S(T.flash), FLY = S(T.fly);
const EARLY: Record<number, number> = { 18: 11.25, 9: 11.55, 2: 11.85 };     // gli sportelli di chi «è riuscito a ritirare il regalo»
const REST = NS.filter((n) => !EARLY[n]);
const OPEN_D = 26;
const openAt = (n: number) => (EARLY[n] ? S(EARLY[n]) : S(T.s4b) + 4 + REST.indexOf(n) * 1.15);
const glowAt = (n: number) => S(T.s2) + 6 + (n - 1) * 2.4;

/* ---------- le teste: sequenze di PNG (560x640, occhi a 280,340), avanti e indietro così il ciclo non salta ---------- */
const HEADS = { a: 36, b: 48, c: 72, d: 54 } as const;
type HeadId = keyof typeof HEADS;
const Head: React.FC<{ id: HeadId; f: number; x: number; y: number; s: number; rot?: number; flip?: boolean }> = ({ id, f, x, y, s, rot = 0, flip = false }) => {
  const n = HEADS[id], per = 2 * n - 2, p = ((Math.round(f) % per) + per) % per, i = p < n ? p : per - p;
  return <Img decoding="sync" src={staticFile(`avvento/teste/${id}/${String(i).padStart(3, "0")}.png`)} style={{ position: "absolute", left: x - 280 * s, top: y - 350 * s, width: 560 * s, height: 640 * s, maxWidth: "none", transformOrigin: `${280 * s}px ${500 * s}px`, transform: `rotate(${rot}deg) scaleX(${flip ? -1 : 1})`, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.38))" }} />;
};

/* ---------- la camera della casetta: z e il punto della veduta che sta al centro dello schermo ---------- */
const low = (z: number) => ({ z, cx: W / 2, cy: H - H / 2 / z });          // casetta appoggiata in basso: resta libero lo spazio sopra il tetto
const KEYS = [
  { t: 0, ...low(0.86) }, { t: T.s3, ...low(0.875) },
  { t: T.s3 + 0.9, z: 1.5, cx: 540, cy: 1000 }, { t: T.s3b - 0.2, z: 1.54, cx: 540, cy: 1000 },
  { t: T.s3b + 0.8, ...low(0.875) }, { t: T.fly, ...low(0.9) },
];
const camera = (f: number) => {
  const t = f / FPS; let i = 0;
  while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[i + 1], big = Math.abs(b.z / a.z - 1) > 0.2;
  const u = interpolate(t, [a.t, b.t], [0, 1], { ...clamp, easing: big ? io : Easing.linear });
  const z0 = a.z * Math.pow(b.z / a.z, u), w = big ? (1 - a.z / z0) / (1 - a.z / b.z) : u;
  const fly = interpolate(f, [FLY, FLASH + 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const cx = a.cx + (b.cx - a.cx) * w, cy = a.cy + (b.cy - a.cy) * w;
  return { z: z0 * Math.pow(5, fly), cx: cx + (W / 2 - cx) * fly, cy: cy + (1093 - cy) * fly };
};

/* ---------- testi sopra la casetta: righe centrate, parola chiave lime tra asterischi ---------- */
const rich = (row: string, key: string) => row.split("*").map((p, i) => (i % 2 ? <span key={`${key}${i}`} style={{ color: C.lime }}>{p}</span> : p));
const Lines: React.FC<{ f: number; a: number; b: number; rows: string[]; top: number; size?: number }> = ({ f, a, b, rows, top, size = 68 }) => {
  const out = interpolate(f, [S(b) - 4, S(b)], [1, 0], clamp);
  if (f < S(a) || out <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.16, color: C.cream, textShadow: "0 3px 0 rgba(10,24,6,0.55), 0 0 26px rgba(8,18,5,0.85)", opacity: out }}>
      {rows.map((r, i) => {
        const k = interpolate(f, [S(a) + i * 3, S(a) + i * 3 + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 26}px)`, whiteSpace: "nowrap" }}>{rich(r, `r${i}`)}</div>;
      })}
    </div>
  );
};
const CAPS = [
  { a: T.s2, b: T.s2b, rows: ["Lo sappiamo, ieri tra *panettoni*,", "*pranzi interminabili*,", "amici e parenti,"] },
  { a: T.s2b, b: T.s2c, rows: ["probabilmente *Instagram* era", "l'ultimo dei tuoi pensieri!"] },
  { a: T.s2c, b: T.s3, rows: ["E così quasi nessuno ha aperto", "con noi la *25ª casella*", "del Calendario dell'Avvento!"] },
  { a: T.s3, b: T.s3b, rows: ["Qualcuno, però, è riuscito", "a ritirare *il proprio regalo*."] },
  { a: T.s3b, b: T.s4, rows: ["E noi vogliamo dare anche a te", "una *seconda possibilità*!"] },
  { a: T.s4, b: T.s4b, rows: ["Hai fatto regali a tutti, ma", "probabilmente non hai pensato", "a un *regalo per te stesso*."] },
  { a: T.s4b, b: T.flash - 0.1, rows: ["Ecco perché", "il *regalo di ieri* era..."] },
];

/* =====================================================================================================================
   PRIMA METÀ: la casetta
   ===================================================================================================================== */
const House: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, cam = camera(f), z = cam.z;
  const sx = (x: number) => W / 2 + (x - cam.cx) * z, sy = (y: number) => H / 2 + (y - cam.cy) * z;
  const world: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${W / 2 - z * cam.cx}px, ${H / 2 - z * cam.cy}px) scale(${z})` };
  const st = NS.map((n) => {
    const a = glowAt(n), o = openAt(n);
    const open = interpolate(f, [o, o + OPEN_D], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.15, 1) });
    const deg = open * 112 + (f > o + OPEN_D ? 3 * Math.sin(c01((f - o - OPEN_D) / 14) * Math.PI) : 0);
    // i numeri si accendono a onda, poi respirano tutti insieme (più forte quando si parla della 25ª casella)
    const breath = f < S(T.s2c) ? 0.88 + 0.12 * Math.sin((f - a) * 0.42 + n) : 0.8 + 0.2 * Math.sin((f - S(T.s2c)) * 0.26);
    const glow = interpolate(f, [a, a + 5, a + 14], [0, 1.25, 1], clamp) * breath * interpolate(f, [o + OPEN_D - 8, o + OPEN_D + 2], [1, 0.5], clamp);
    const L = interpolate(f, [o + 3, o + OPEN_D - 4, Math.max(o + OPEN_D, FLASH)], [0, 0.72, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    return { n, d: DOORS[String(n)], o, open, deg, glow: Math.min(1, glow), L };
  });
  const LL = st.reduce((s, q) => s + q.L, 0) / st.length;
  const R = 300 + 520 * LL;
  const flashGrow = interpolate(f, [FLY + 4, FLASH], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  // teste dietro il tetto (coordinate della veduta): su all'inizio, poi quella di destra resta a sbirciare
  const upL = sp(f, 1, 11, 150) - sp(f, S(T.s2) - 8, 20, 160), upR = sp(f, 10, 11, 150);
  const peekR = sp(f, S(T.s2) - 6, 18, 120) - sp(f, S(T.s3) - 12, 20, 160);                    // 0 = tutta fuori, 1 = solo gli occhi
  const goneR = sp(f, S(T.s3) - 10, 20, 160);
  const roof = f < S(T.s3) + 6;
  // il cartellino «25» sul timpano
  const badge = sp(f, S(T.s2c) + 16, 9, 140, 0.7) - sp(f, S(T.s3) - 2, 20, 200) + sp(f, S(T.s3b) + 20, 9, 140, 0.7);
  // teste che escono dagli sportelli
  const pops: { n: number; id: HeadId; at: number; to: number; s: number; off: number }[] = [
    { n: 18, id: "c", at: S(11.95), to: S(T.s3b), s: 0.86, off: 0 }, { n: 9, id: "d", at: S(12.3), to: S(T.s3b), s: 0.82, off: 11 },
    { n: 18, id: "d", at: S(T.s4) + 14, to: S(T.s4b) - 4, s: 0.9, off: 5 }, { n: 9, id: "b", at: S(T.s4) + 24, to: S(T.s4b) - 2, s: 0.86, off: 17 },   // tornano a guardare mentre si parla del regalo per sé
  ];
  const title = f < S(T.s2), zk = c01((z - 0.9) / 0.55) * (1 - c01((f - FLY) / 6));
  return (
    <AbsoluteFill style={{ background: "#0A1407", overflow: "hidden" }}>
      {/* dietro: le stesse luci senza casetta; la veduta (più piccola dello schermo) sfuma in alto e ai lati */}
      <Img src={staticFile("avvento/casa/sfondo.jpg")} style={{ position: "absolute", left: -54, top: -96, width: W * 1.1, height: H * 1.1, maxWidth: "none" }} />
      <AbsoluteFill style={{ background: "rgba(6,14,4,0.35)" }} />
      <div style={world}>
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 13%)", maskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 13%)" }}>
          <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,0) 0%, #000 7%, #000 93%, rgba(0,0,0,0) 100%)", maskImage: "linear-gradient(90deg, rgba(0,0,0,0) 0%, #000 7%, #000 93%, rgba(0,0,0,0) 100%)" }}>
            <Img src={staticFile("avvento/casa/veduta.jpg")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
          </div>
        </div>
      </div>
      {roof ? (
        <>
          {upL > 0.02 ? <Head id="a" f={f} x={sx(261 + (1 - upL) * 110)} y={sy(536 + (1 - upL) * 400)} s={0.93 * z} rot={-9 + 3 * Math.sin(t * 5.2)} /> : null}
          {upR - goneR > 0.02 ? <Head id="b" f={f + 9} x={sx(819 - (1 - upR + goneR) * 110)} y={sy(536 + (1 - upR) * 400 + peekR * 88 + goneR * 400)} s={0.93 * z} rot={9 + 3 * Math.sin(t * 4.6 + 1)} flip /> : null}
        </>
      ) : null}
      <div style={world}>
        {roof ? <Img src={staticFile("avvento/casa/nat_casa.png")} style={{ position: "absolute", left: sola.x, top: sola.y, width: sola.w, height: sola.h }} /> : null}
        <Bulbs t={t} />
        {st.map((q) => (q.open > 0 ? <Cavity key={q.n} d={q.d} L={q.L} /> : null))}
        {LL > 0 ? (
          <>
            <div style={{ position: "absolute", left: 540 - R, top: 1093 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", background: `radial-gradient(circle, rgba(255,248,214,${0.42 * LL}) 0%, rgba(255,236,160,${0.22 * LL}) 34%, rgba(190,255,90,${0.08 * LL}) 56%, rgba(255,255,255,0) 74%)` }} />
            <div style={{ position: "absolute", left: 540 - 900, top: 1093 - 900, width: 1800, height: 1800, borderRadius: "50%", opacity: 0.26 * c01(LL * 1.6 - 0.25), transform: `rotate(${t * 14}deg)`, mixBlendMode: "screen", background: "repeating-conic-gradient(rgba(255,250,220,0.55) 0deg 5deg, rgba(255,250,220,0) 5deg 21deg, rgba(190,255,90,0.35) 21deg 25deg, rgba(190,255,90,0) 25deg 40deg)", WebkitMaskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 26%, rgba(0,0,0,0) 64%)", maskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 26%, rgba(0,0,0,0) 64%)" }} />
          </>
        ) : null}
        {badge > 0.01 ? (
          <div style={{ position: "absolute", left: 540 - 92, top: 648 - 92, width: 184, height: 184, borderRadius: "50%", background: C.cream, border: `9px solid ${C.lime}`, boxSizing: "border-box", boxShadow: "0 10px 26px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${badge}) rotate(${-8 + 4 * Math.sin(t * 3)}deg)`, fontFamily: FONT, fontWeight: 900, fontSize: 112, lineHeight: 1, color: C.green, letterSpacing: -3 }}>25</div>
        ) : null}
      </div>
      <Snow count={22} loop={8} seed="reel25" opacity={0.55 * (1 - c01(LL * 2))} />
      {f >= glowAt(1) - 1 ? (
        <AbsoluteFill>
          {st.map((q) => (q.glow > 0 || q.open > 0 ? <Door25 key={q.n} n={q.n} d={q.d} z={z} sx={sx(q.d.x)} sy={sy(q.d.y)} deg={q.deg} glow={q.glow} L={q.L} /> : null))}
        </AbsoluteFill>
      ) : null}
      {/* velo in alto per i testi: più lungo e più scuro quando la camera è vicina (dietro c'è il timpano con il logo) */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(8,18,5,${0.86 + 0.1 * zk}) 0%, rgba(8,18,5,${0.78 + 0.17 * zk}) ${22 + 5 * zk}%, rgba(8,18,5,0) ${32 + 8 * zk}%)` }} />
      {/* le teste escono dagli sportelli aperti: tagliate dal bordo basso del vano, libere di salire sopra */}
      {pops.map((p) => {
        const d = DOORS[String(p.n)], up = sp(f, p.at, 10, 150) - sp(f, p.to - 9, 20, 170);
        if (f < p.at || up <= 0.001) return null;
        const w = d.w * z, bottom = sy(d.y + d.h) - 4 * z, hs = p.s * (z / 1.5);
        return (
          <div key={`${p.n}-${p.at}`} style={{ position: "absolute", left: sx(d.x) - 30 * z, top: bottom - 900, width: w + 60 * z, height: 900, overflow: "hidden" }}>
            <Head id={p.id} f={f + p.off} x={w / 2 + 30 * z} y={900 - 150 * hs + (1 - up) * 400 * hs} s={hs} rot={4 * Math.sin(t * 5 + p.n)} />
          </div>
        );
      })}
      {/* scintille da ogni sportello che si apre, poi quelle grandi dal centro */}
      {st.flatMap((q) => [0, 1].map((j) => {
        const tt = (f - q.o - 8 - j * 3) / FPS;
        if (tt <= 0 || tt > 1.05) return null;
        const ang = random(`ra${q.n}${j}`) * 6.283, v = 110 + random(`rv${q.n}${j}`) * 200, dist = v * (1 - Math.exp(-tt * 2.4)) * z;
        const k = interpolate(tt, [0, 0.12, 0.6, 1], [0, 1, 1, 0], clamp);
        return <Spark key={`${q.n}-${j}`} x={sx(q.d.x + q.d.w / 2) + Math.cos(ang) * dist} y={sy(q.d.y + q.d.h / 2) + Math.sin(ang) * dist * 0.9} size={20 + random(`rs${q.n}${j}`) * 26} color={[C.cream, C.lime, C.light, C.azz][(q.n + j) % 4]} k={k} />;
      }))}
      {f >= S(T.s4b) + 24 ? SPARKS.map((p, i) => {
        const tt = (f - S(T.s4b) - 24 - p.d) / FPS;
        if (tt <= 0) return null;
        const dist = p.v * 1.5 * (1 - Math.exp(-tt * 2.4)) * z, k = interpolate(tt, [0, 0.12, 0.7, 1.1], [0, 1, 1, 0], clamp);
        return <Spark key={`c${i}`} x={sx(540) + Math.cos(p.ang) * dist} y={sy(1093) + Math.sin(p.ang) * dist * 0.9} size={p.size} color={p.col} k={k} />;
      }) : null}
      {title ? (
        <div style={{ opacity: interpolate(f, [S(T.s2) - 4, S(T.s2)], [1, 0], clamp), fontFamily: FONT }}>
          {/* SCENA 1: il gancio, leggibile dal primo fotogramma */}
          <div style={{ position: "absolute", left: 0, width: W, top: 244, display: "flex", justifyContent: "center", gap: 26, color: C.cream, fontWeight: 900, fontSize: 132, lineHeight: 1, textShadow: "0 5px 0 rgba(10,24,6,0.55), 0 0 30px rgba(8,18,5,0.8)" }}>
            {["EHI,", "EHI,", "EHI!"].map((w, i) => <div key={i} style={{ transform: `scale(${1 + 0.22 * Math.sin(c01((f - i * 8) / 9) * Math.PI)}) rotate(${[-3, 2, -2][i]}deg)` }}>{w}</div>)}
          </div>
          <div style={{ position: "absolute", left: 0, width: W, top: 398, display: "flex", justifyContent: "center" }}>
            <div style={{ background: C.lime, color: C.deep, fontWeight: 900, fontSize: 116, lineHeight: 1, padding: "6px 34px 12px", borderRadius: 20, transform: `scale(${sp(f, 22, 9, 170, 0.7)}) rotate(-3deg)`, boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>ASPETTA!</div>
          </div>
          <div style={{ position: "absolute", left: 0, width: W, top: 1536, display: "flex", justifyContent: "center" }}>
            <div style={{ background: C.cream, color: C.green, fontWeight: 900, fontSize: 66, lineHeight: 1, padding: "13px 38px 17px", borderRadius: 999, whiteSpace: "nowrap", transform: `translateY(${(1 - sp(f, S(T.sub), 13, 140)) * 60}px)`, opacity: c01((f - S(T.sub)) / 5), boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>Ti sei perso qualcosa!</div>
          </div>
        </div>
      ) : null}
      {CAPS.map((c, i) => <Lines key={i} f={f} a={c.a} b={c.b} rows={c.rows} top={c.rows.length === 3 ? 250 : 286} />)}
      {flashGrow > 0 ? <AbsoluteFill style={{ background: `radial-gradient(circle at ${sx(540)}px ${sy(1093)}px, rgba(255,251,232,1) 0%, rgba(255,251,232,${0.6 + 0.4 * flashGrow}) ${flashGrow * 70}%, rgba(255,246,205,0) ${12 + flashGrow * 150}%)` }} /> : null}
    </AbsoluteFill>
  );
};

/* =====================================================================================================================
   SECONDA METÀ: il regalo (stesso mondo della schermata del regalo del calendario)
   ===================================================================================================================== */
const TW: number[][] = [[112, 300, 30, 0], [962, 330, 36, 1], [60, 700, 24, 2], [1024, 760, 24, 0], [44, 1180, 28, 1], [1040, 1250, 28, 0], [150, 1700, 28, 2], [930, 1690, 32, 1], [540, 1780, 24, 0]];
const Check: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ flex: "0 0 auto", width: 62, height: 62, borderRadius: "50%", background: C.green, marginTop: 5, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
    <svg width={38} height={38} viewBox="0 0 38 38"><path d="M7 20 L16 29 L32 10" fill="none" stroke={C.lime} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={42} strokeDashoffset={42 * (1 - c01(k * 1.4 - 0.4))} /></svg>
  </div>
);
const ROWS = ["Vuoi iniziare a correre ma non sai da dove partire.", "Corri già, ma vuoi migliorare la tua tecnica.", "Hai un obiettivo e vuoi finalmente raggiungerlo.", "Vuoi smettere di improvvisare e seguire un percorso costruito su di te."];
const ROW_AT = [29.3, 31.3, 33.3, 35.3];

const Gift: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, a = FLASH;
  const arrive = sp(f, a - 2, 200, 90, 1), card = sp(f, a + 1, 15, 120);
  // il cartoncino cambia misura da una scena all'altra: rivelazione → elenco → commento
  const u6 = interpolate(f, [S(T.s6) - 8, S(T.s6) + 8], [0, 1], { ...clamp, easing: io }), u7 = interpolate(f, [S(T.s7) - 8, S(T.s7) + 8], [0, 1], { ...clamp, easing: io });
  const mixn = (v5: number, v6: number, v7: number) => v5 + (v6 - v5) * u6 + (v7 - v6) * u7;
  const B = { x: mixn(90, 70, 90), y: mixn(640, 470, 668), w: mixn(900, 940, 900), h: mixn(860, 1140, 400) };
  const vis = (from: number, to: number) => interpolate(f, [S(from), S(from) + 6, S(to) - 6, S(to)], [0, 1, 1, 0], clamp);
  const k5a = vis(T.flash + 0.1, T.s5b) * (f < S(T.flash) + 12 ? c01((f - a - 4) / 6) : 1), k5b = vis(T.s5b, T.s6), k6 = vis(T.s6 + 0.1, T.s7), k7 = f >= S(T.s7b) - 4 ? c01((f - S(T.s7b) + 4) / 6) : 0;
  const up = (at: number, to: number) => sp(f, S(at), 10, 150) - sp(f, S(to) - 9, 20, 170);
  const heads: { id: HeadId; k: number; x: number; y: number; s: number; rot: number; flip?: boolean }[] = [
    { id: "d", k: up(T.flash + 0.35, T.s5b), x: 540, y: 480, s: 1.15, rot: 3 * Math.sin(t * 4) },
    { id: "a", k: up(T.s5b + 0.1, T.s6), x: 540, y: 480, s: 1.15, rot: 3 * Math.sin(t * 5) },
    { id: "b", k: up(T.s6 + 0.5, T.s7), x: 846, y: 352, s: 0.62, rot: 7 + 3 * Math.sin(t * 4.4) },
    { id: "c", k: up(T.s7b + 0.2, 99), x: 826, y: 502, s: 0.98, rot: 6 + 3 * Math.sin(t * 4.2), flip: true },
  ];
  const typed = "REGALO".slice(0, Math.max(0, Math.floor((f - S(T.s7b) - 10) / 3) + 1));
  const big: React.CSSProperties = { fontWeight: 900, lineHeight: 1, color: C.green, textAlign: "center" };
  const cta1 = interpolate(f, [S(T.s7) + 2, S(T.s7) + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), cta3 = sp(f, S(T.s7c), 13, 140);
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: C.deep, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${1.16 - 0.16 * arrive + 0.03 * c01((f - a) / (REEL25_FRAMES - a))})` }}>
        <Img src={staticFile("avvento/casa/sfondo.jpg")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(73,118,46,0.78) 0%, rgba(73,118,46,0.6) 45%, rgba(30,56,20,0.62) 100%)" }} />
      </AbsoluteFill>
      <Snow count={24} loop={8} seed="reel25b" opacity={0.6} />
      {TW.map(([x, y, s, c], i) => <Spark key={i} x={x} y={y} size={s} color={[C.cream, C.lime, C.azz][c]} k={0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 6.283 * 0.25 + i * 1.7))} />)}
      {/* SCENA 7: titolo a sinistra (a destra spunta la testa) */}
      {f >= S(T.s7) ? (
        <div style={{ position: "absolute", left: 80, top: 246, color: C.cream, fontWeight: 900, fontSize: 84, lineHeight: 1.08, opacity: cta1, transform: `translateX(${(1 - cta1) * -40}px)`, textShadow: "0 4px 0 rgba(10,24,6,0.4)" }}>
          <div>Quest'anno</div><div>fai un <span style={{ color: C.lime }}>regalo</span></div><div>anche alla</div><div><span style={{ color: C.lime }}>tua corsa!</span></div>
        </div>
      ) : null}
      {/* le teste spuntano da dietro il bordo alto del cartoncino */}
      {heads.map((h, i) => (h.k > 0.001 ? <Head key={i} id={h.id} f={f + i * 7} x={B.x + (h.x - 90)} y={B.y - (i === 3 ? 668 : i === 2 ? 470 : 640) + h.y + (1 - h.k) * 330 * h.s} s={h.s} rot={h.rot} flip={h.flip} /> : null))}
      {/* il cartoncino */}
      <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, transform: `translateY(${(1 - card) * 150}px) scale(${0.86 + 0.14 * card})`, transformOrigin: "50% 50%", opacity: c01((f - a) / 5) * (f >= S(T.s7) + 8 && f < S(T.s7b) - 4 ? 0 : 1) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 52, background: "linear-gradient(180deg, #F8F6EC 0%, #F4F1E5 55%, #EEEAD9 100%)", boxShadow: "0 34px 90px rgba(8,20,4,0.5), 0 6px 18px rgba(8,20,4,0.28)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, background: C.lime }} />
        </div>
        {f < S(T.s6) ? <div style={{ position: "absolute", left: 34, top: -24 }}><Bow size={104} /></div> : null}
        {/* SCENA 5a: la rivelazione */}
        {k5a > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: k5a, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 26 }}>
            <div style={{ ...big, fontSize: 132, transform: `scale(${sp(f, a + 6, 10, 150, 0.7)})` }}>IL COACHING</div>
            <div style={{ ...big, fontSize: 106, marginTop: 6, transform: `scale(${sp(f, a + 10, 10, 150, 0.7)})` }}>PERSONALIZZATO</div>
            <div style={{ background: C.green, color: C.lime, fontWeight: 900, fontSize: 68, lineHeight: 1, padding: "14px 30px 18px", borderRadius: 16, marginTop: 30, whiteSpace: "nowrap", transform: `scale(${sp(f, a + 16, 12, 150)}) rotate(-2deg)` }}>DI CORRERE NATURALE</div>
            <div style={{ color: C.ink, fontWeight: 800, fontSize: 68, lineHeight: 1.14, textAlign: "center", marginTop: 46, opacity: c01((f - a - 30) / 7), transform: `translateY(${(1 - c01((f - a - 30) / 7)) * 24}px)` }}>a un <span style={{ background: C.lime, padding: "0 12px", borderRadius: 10 }}>prezzo speciale</span><br />di lancio!</div>
          </div>
        ) : null}
        {/* SCENA 5b: a chi è riservato */}
        {k5b > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: k5b, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 26 }}>
            <div style={{ ...big, fontSize: 84, letterSpacing: 2 }}>MA ATTENZIONE:</div>
            <div style={{ color: C.ink, fontWeight: 800, fontSize: 64, lineHeight: 1.14, textAlign: "center", marginTop: 26 }}>è riservato soltanto<br />ai primi</div>
            <div style={{ ...big, fontSize: 172, marginTop: 8, letterSpacing: -2, transform: `scale(${sp(f, S(T.s5b) + 10, 9, 160, 0.7)})` }}>25 RUNNER</div>
            <div style={{ color: C.ink, fontWeight: 800, fontSize: 64, lineHeight: 1.14, textAlign: "center", marginTop: 6 }}>che commenteranno</div>
            <div style={{ background: C.green, color: C.lime, fontWeight: 900, fontSize: 104, lineHeight: 1, padding: "12px 40px 18px", borderRadius: 999, marginTop: 22, transform: `scale(${sp(f, S(T.s5b) + 22, 10, 160, 0.7)})` }}>REGALO</div>
          </div>
        ) : null}
        {/* SCENA 6: fa per te se */}
        {k6 > 0 ? (
          <div style={{ position: "absolute", left: 56, right: 50, top: 74, opacity: k6 }}>
            <div style={{ ...big, fontSize: 76, textAlign: "left", lineHeight: 1.04 }}>QUESTO REGALO<br />FA PER TE SE:</div>
            <div style={{ height: 8, width: 300, background: C.lime, borderRadius: 4, marginTop: 18, transformOrigin: "0 50%", transform: `scaleX(${c01((f - S(T.s6) - 6) / 10)})` }} />
            {ROWS.map((r, i) => {
              const k = sp(f, S(ROW_AT[i]), 15, 130);
              return (
                <div key={i} style={{ display: "flex", gap: 24, marginTop: i ? 30 : 36, opacity: c01((f - S(ROW_AT[i])) / 5), transform: `translateX(${(1 - k) * 60}px)` }}>
                  <Check k={sp(f, S(ROW_AT[i]) + 3, 10, 160, 0.7)} />
                  <div style={{ color: C.ink, fontWeight: 800, fontSize: 64, lineHeight: 1.1 }}>{r}</div>
                </div>
              );
            })}
          </div>
        ) : null}
        {/* SCENA 7: il commento */}
        {k7 > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: k7, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <div style={{ color: C.ink, fontWeight: 900, fontSize: 84, lineHeight: 1 }}>Commenta</div>
              <div style={{ background: C.green, color: C.lime, fontWeight: 900, fontSize: 96, lineHeight: 1, padding: "10px 32px 16px", borderRadius: 999, minWidth: 380, textAlign: "center", boxSizing: "border-box" }}>{typed}<span style={{ opacity: typed.length < 6 && Math.floor(f / 8) % 2 ? 1 : 0 }}>|</span></div>
            </div>
            <div style={{ color: C.ink, fontWeight: 800, fontSize: 66, lineHeight: 1.12, textAlign: "center", marginTop: 34, opacity: c01((f - S(T.s7b) - 30) / 6) }}>e scopri il tuo <span style={{ background: C.lime, padding: "0 12px", borderRadius: 10 }}>prezzo speciale</span>.</div>
          </div>
        ) : null}
      </div>
      {/* SCENA 7: l'urgenza, poi logo e profilo (solo qui, sulla CTA) */}
      {f >= S(T.s7c) ? (
        <div style={{ position: "absolute", left: 0, width: W, top: 1118, textAlign: "center", fontWeight: 900, lineHeight: 1.1, color: C.cream, opacity: c01((f - S(T.s7c)) / 5), transform: `translateY(${(1 - cta3) * 50}px)`, textShadow: "0 4px 0 rgba(10,24,6,0.4)" }}>
          <div style={{ fontSize: 70 }}>Ma non aspettare:</div>
          <div style={{ fontSize: 92, color: C.lime }}>soltanto 25 runner</div>
          <div style={{ fontSize: 70 }}>potranno approfittarne!</div>
        </div>
      ) : null}
      {f >= S(T.s7) ? (
        <div style={{ opacity: c01((f - S(T.s7) - 12) / 8) }}>
          <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: (W - 236) / 2, top: 1424, width: 236, height: (236 * 398) / 900 }} />
          <div style={{ position: "absolute", left: 0, width: W, top: 1546, textAlign: "center", color: C.azz, fontWeight: 800, fontSize: 64, lineHeight: 1 }}>@correrenaturale</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Reel25: React.FC = () => {
  useBrandFonts();
  const f = useCurrentFrame();
  const flash = interpolate(f, [FLASH - 5, FLASH, FLASH + 3, FLASH + 24], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill style={{ background: "#0A1407" }}>
      {f <= FLASH + 1 ? <House f={f} /> : null}
      {f >= FLASH - 1 ? <AbsoluteFill style={{ opacity: f >= FLASH ? 1 : 0 }}><Gift f={f} /></AbsoluteFill> : null}
      {flash > 0 ? <AbsoluteFill style={{ background: C.light, opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};
