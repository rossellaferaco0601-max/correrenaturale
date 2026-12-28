import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, Easing } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { loadFont as loadHand } from "@remotion/google-fonts/NothingYouCouldDo";
import { AV, Snow, Spark } from "./Avvento";
import { Cavity, SPARKS } from "./Casetta";
import { Door25 } from "./Natale";
import { KIT } from "../cn/Elements57";
import casa from "./casa.json";
import sola from "./casa_sola.json";
import stk from "./natale.json";

/* Reel del 26/12 «Ti sei perso qualcosa!» (Ross: «Crea solo il reel riprendendo l'apertura della casetta, niente musica la prendo io,
   guarda se puoi inserire delle teste animate di Daniele»). Copione di Ross in sette scene, testi suoi (senza emoji: regola del cliente).
   v2 (correzione di Ross del 26/12: «ci sono teste tagliate di Daniele e la grafica non è quella nuova e mancano riferimenti ai regali
   e al Natale»):
   · GRAFICA DEL BRAND KIT di novembre: fondo verde scuro o carta, titoli in Saira Condensed nero maiuscolo, parola chiave nel riquadro,
     righe scritte a mano, foglietti con il nastro adesivo, tutto ritagliato come ADESIVO con il bordo bianco (casetta compresa);
   · le teste di Daniele sono SEMPRE INTERE: adesivi che compaiono davanti alle cose, mai nascosti dietro un tetto, un bordo, uno sportello;
   · REGALI E NATALE: pacchi regalo, albero, stella, panettone e rami come adesivi fotografici (scripts/natale_adesivi.py), la neve e
     la parola REGALO ripetuta nel «muro di parole».
   Prima metà: la casetta del calendario, i numeri si accendono, tre sportelli si aprono (due teste e un pacco), poi si aprono tutti e si
   entra nella luce. Seconda metà: rivelazione su carta, foglio di appunti con l'elenco, CTA. Muto. Tutto funzione del fotogramma. */

loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadBarlow("normal", { weights: ["600"], subsets: ["latin"] });
loadBarlow("italic", { weights: ["500", "600"], subsets: ["latin"] });
loadHand("normal", { weights: ["400"], subsets: ["latin"] });
const SAIRA = "'Saira Condensed', sans-serif", BARLOW = "'Barlow', sans-serif", HAND = "'Nothing You Could Do', cursive";

type Door = { x: number; y: number; w: number; h: number; tx: number; ty: number };
const DOORS = casa.doors as Record<string, Door>;
const { W, H, FPS } = AV;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const S = (s: number) => Math.round(s * FPS);
const NS = Array.from({ length: 24 }, (_, i) => i + 1);
const sp = (f: number, at: number, damping = 14, stiffness = 130, mass = 0.8) => spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass } });
const io = Easing.bezier(0.6, 0, 0.2, 1);
const CARTA = `url(${staticFile("cn/brand/carta.jpg")})`;
const GLOW: [string, string] = ["150,230,100", "212,255,186"];

/** tempi (secondi) */
const T = { sub: 1.5, s2: 3.0, s2b: 5.6, s2c: 7.9, s3: 11.0, s3b: 13.6, s4: 16.2, s4b: 19.4, fly: 20.8, flash: 21.6, s5b: 25.2, s6: 28.6, s7: 37.8, s7b: 38.8, s7c: 40.8, end: 44.0 };
export const REEL25_FRAMES = S(T.end);
const FLASH = S(T.flash), FLY = S(T.fly);
const EARLY: Record<number, number> = { 18: 11.25, 9: 11.55, 2: 11.85 };     // gli sportelli di chi «è riuscito a ritirare il regalo»
const REST = NS.filter((n) => !EARLY[n]);
const OPEN_D = 26;
const openAt = (n: number) => (EARLY[n] ? S(EARLY[n]) : S(T.s4b) + 4 + REST.indexOf(n) * 1.15);
const glowAt = (n: number) => S(T.s2) + 6 + (n - 1) * 2.4;

/* ---------- adesivi ---------- */
/** teste: sequenze di PNG (560x640, occhi a 280,340; la testa sta tra x 150-410 e y 140-565), avanti e indietro. x,y = centro della testa */
const HEADS = { a: 36, b: 48, c: 72, d: 54 } as const;
type HeadId = keyof typeof HEADS;
const Head: React.FC<{ id: HeadId; f: number; x: number; y: number; s: number; rot?: number; flip?: boolean; k?: number }> = ({ id, f, x, y, s, rot = 0, flip = false, k = 1 }) => {
  if (k <= 0.001) return null;
  const n = HEADS[id], per = 2 * n - 2, p = ((Math.round(f) % per) + per) % per, i = p < n ? p : per - p, q = s * k;
  return <Img decoding="sync" src={staticFile(`avvento/teste/${id}/${String(i).padStart(3, "0")}.png`)} style={{ position: "absolute", left: x - 280 * q, top: y - 352 * q, width: 560 * q, height: 640 * q, maxWidth: "none", transformOrigin: `${280 * q}px ${520 * q}px`, transform: `rotate(${rot}deg) scaleX(${flip ? -1 : 1})`, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.34))" }} />;
};
/** oggetti di Natale: x,y = centro, w = larghezza; k = comparsa (0-1, con rimbalzo). Proporzioni in natale.json (scritte da natale_adesivi.py) */
const RATIO = stk as Record<string, number>;
const Sticker: React.FC<{ name: string; x: number; y: number; w: number; rot?: number; k?: number }> = ({ name, x, y, w, rot = 0, k = 1 }) => {
  if (k <= 0.001) return null;
  const h = w * (RATIO[name] ?? 1);
  return <Img decoding="sync" src={staticFile(`avvento/natale/${name}.png`)} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, maxWidth: "none", transform: `scale(${k}) rotate(${rot}deg)`, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.34))" }} />;
};
/** comparsa con rimbalzo a `at`, uscita poco prima di `to` (fotogrammi) */
const pop = (f: number, at: number, to = 1e9) => Math.max(0, sp(f, at, 9, 150, 0.7) - sp(f, to - 8, 22, 200, 0.6));

/* ---------- fondi del kit ---------- */
export const DarkBg: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: KIT.deep }}>
    <AbsoluteFill style={{ backgroundImage: CARTA, backgroundSize: "cover", opacity: 0.5, mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(73,118,46,0.6) 0%, rgba(73,118,46,0.2) 48%, rgba(10,26,5,0.5) 100%)" }} />
  </AbsoluteFill>
);
/** carta con il «muro di parole» in grigio chiaro che scorre piano */
export const PaperBg: React.FC<{ f: number; word: string }> = ({ f, word }) => (
  <AbsoluteFill style={{ backgroundColor: KIT.paper, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: CARTA, backgroundSize: "cover" }} />
    {Array.from({ length: 11 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: -700, top: 30 + i * 176, whiteSpace: "nowrap", fontFamily: SAIRA, fontWeight: 900, fontSize: 190, lineHeight: 1, color: "rgba(24,31,34,0.06)", textTransform: "uppercase", transform: `translateX(${(i % 2 ? -1 : 1) * (f * 0.9) + (i % 3) * 130}px)` }}>{`${word} `.repeat(9)}</div>
    ))}
  </AbsoluteFill>
);

/* ---------- segni del kit ---------- */
export const Box: React.FC<{ children: React.ReactNode; size: number; green?: boolean; rot?: number; k?: number; edge?: string }> = ({ children, size, green = false, rot = -1.5, k = 1, edge = "rgba(255,255,255,0.92)" }) => (
  <span style={{ display: "inline-block", background: green ? KIT.green : KIT.mint, color: green ? "#fff" : KIT.deep, fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.02}px ${size * 0.22}px ${size * 0.1}px`, border: `4px solid ${edge}`, textTransform: "uppercase", transform: `rotate(${rot}deg) scale(${k})`, boxShadow: "0 8px 20px rgba(0,0,0,0.3)", whiteSpace: "nowrap", textShadow: "none" }}>{children}</span>
);
export const Hand: React.FC<{ children: React.ReactNode; size: number; color: string; rot?: number }> = ({ children, size, color, rot = -2.5 }) => (
  <div style={{ fontFamily: HAND, fontSize: size, lineHeight: 1.1, color, WebkitTextStroke: `2px ${color}`, transform: `rotate(${rot}deg)`, whiteSpace: "nowrap" }}>{children}</div>
);
export const Tape: React.FC<{ left: number; top?: number; rot?: number; w?: number }> = ({ left, top = -18, rot = -5, w = 130 }) => (
  <div style={{ position: "absolute", left, top, width: w, height: 36, transform: `rotate(${rot}deg)`, backgroundColor: "rgba(212,255,186,0.9)", boxShadow: "0 2px 5px rgba(0,0,0,0.18)" }} />
);
/** righe di titolo in Saira nero maiuscolo; [tra quadre] = parola chiave nel riquadro verde chiaro */
const row = (r: string, key: string, size: number) => r.split(/[[\]]/).map((p, i) => (i % 2 ? <Box key={`${key}${i}`} size={size * 0.94}>{p}</Box> : <span key={`${key}${i}`}>{p}</span>));
const Lines: React.FC<{ f: number; a: number; b: number; rows: string[]; top: number; size?: number }> = ({ f, a, b, rows, top, size = 84 }) => {
  const out = interpolate(f, [S(b) - 4, S(b)], [1, 0], clamp);
  if (f < S(a) || out <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: `${Math.round(size * 1.12)}px`, color: "#fff", textTransform: "uppercase", textShadow: "0 3px 14px rgba(8,22,4,0.6)", opacity: out }}>
      {rows.map((r, i) => {
        const k = interpolate(f, [S(a) + i * 3, S(a) + i * 3 + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 26}px)`, whiteSpace: "nowrap" }}>{row(r, `r${i}`, size)}</div>;
      })}
    </div>
  );
};
const CAPS = [
  { a: T.s2, b: T.s2b, rows: ["Lo sappiamo, ieri tra", "[panettoni], pranzi", "interminabili,", "amici e parenti,"] },
  { a: T.s2b, b: T.s2c, rows: ["probabilmente", "[Instagram] era l'ultimo", "dei tuoi pensieri!"] },
  { a: T.s2c, b: T.s3, rows: ["E così quasi nessuno", "ha aperto con noi", "la [25ª casella] del", "Calendario dell'Avvento!"] },
  { a: T.s3, b: T.s3b, rows: ["Qualcuno, però,", "è riuscito a ritirare", "[il proprio regalo]."] },
  { a: T.s3b, b: T.s4, rows: ["E noi vogliamo dare", "anche a te una", "[seconda possibilità]!"] },
  { a: T.s4, b: T.s4b, rows: ["Hai fatto regali a tutti,", "ma probabilmente", "non hai pensato a un", "[regalo per te stesso]."] },
  { a: T.s4b, b: T.flash - 0.1, rows: ["Ecco perché", "il [regalo di ieri]", "era..."] },
];

/* ---------- la camera della casetta ---------- */
const BASE_Y = 1490;                                                          // dove appoggia la casetta sullo schermo (ai piedi ci sono i pacchi)
const low = (z: number) => ({ z, cx: W / 2, cy: 1482 - (BASE_Y - H / 2) / z });
const ZC = 1.42;                                                              // quanto si avvicina la camera agli sportelli (scena 3)
const KEYS = [
  { t: 0, ...low(0.78) }, { t: T.s3, ...low(0.79) },
  { t: T.s3 + 0.9, z: ZC, cx: 540, cy: 1010 }, { t: T.s3b - 0.2, z: ZC + 0.04, cx: 540, cy: 1010 },
  { t: T.s3b + 0.8, ...low(0.79) }, { t: T.fly, ...low(0.81) },
];
const camera = (f: number) => {
  const t = f / FPS; let i = 0;
  while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[i + 1], big = Math.abs(b.z / a.z - 1) > 0.2;
  const u = interpolate(t, [a.t, b.t], [0, 1], { ...clamp, easing: big ? io : Easing.linear });
  const z0 = a.z * Math.pow(b.z / a.z, u), w = big ? (1 - a.z / z0) / (1 - a.z / b.z) : u;
  const fly = interpolate(f, [FLY, FLASH + 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const cx = a.cx + (b.cx - a.cx) * w, cy = a.cy + (b.cy - a.cy) * w;
  return { z: z0 * Math.pow(5, fly), cx: cx + (W / 2 - cx) * fly, cy: cy + (1093 - cy) * fly, zk: c01((z0 - 0.84) / 0.5) };
};

/* =====================================================================================================================
   PRIMA METÀ: la casetta (adesivo) sul verde scuro del kit
   ===================================================================================================================== */
const House: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, cam = camera(f), z = cam.z, far = 1 - cam.zk;       // far = 1 a veduta intera, 0 quando la camera è vicina agli sportelli
  const sx = (x: number) => W / 2 + (x - cam.cx) * z, sy = (y: number) => H / 2 + (y - cam.cy) * z;
  const world: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${W / 2 - z * cam.cx}px, ${H / 2 - z * cam.cy}px) scale(${z})` };
  const st = NS.map((n) => {
    const a = glowAt(n), o = openAt(n);
    const open = interpolate(f, [o, o + OPEN_D], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.15, 1) });
    const deg = open * 112 + (f > o + OPEN_D ? 3 * Math.sin(c01((f - o - OPEN_D) / 14) * Math.PI) : 0);
    const breath = f < S(T.s2c) ? 0.88 + 0.12 * Math.sin((f - a) * 0.42 + n) : 0.8 + 0.2 * Math.sin((f - S(T.s2c)) * 0.26);
    const glow = interpolate(f, [a, a + 5, a + 14], [0, 1.25, 1], clamp) * breath * interpolate(f, [o + OPEN_D - 8, o + OPEN_D + 2], [1, 0.5], clamp);
    const L = interpolate(f, [o + 3, o + OPEN_D - 4, Math.max(o + OPEN_D, FLASH)], [0, 0.72, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    return { n, d: DOORS[String(n)], o, open, deg, glow: Math.min(1, glow), L };
  });
  const LL = st.reduce((s, q) => s + q.L, 0) / st.length;
  const R = 300 + 520 * LL;
  const flashGrow = interpolate(f, [FLY + 4, FLASH], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const badge = Math.max(0, sp(f, S(T.s2c) + 16, 9, 140, 0.7) - sp(f, S(T.s3) - 2, 20, 200) + sp(f, S(T.s3b) + 20, 9, 140, 0.7));
  const title = f < S(T.s2);
  const bob = (ph: number, amp = 4) => amp * Math.sin(t * 4.6 + ph);
  // quello che sta attorno alla casetta esce quando la camera si avvicina e torna quando si allontana
  const side = c01(far * 1.6 - 0.3) * (1 - c01((f - FLY) / 8));
  const zr = z / ZC;
  const doorHeads: { n: number; id: HeadId; at: number; off: number }[] = [{ n: 18, id: "c", at: S(11.95), off: 0 }, { n: 9, id: "d", at: S(12.3), off: 11 }];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <DarkBg />
      <Snow count={26} loop={8} seed="reel25" opacity={0.5 * (1 - c01(LL * 2))} />
      {/* Natale dietro la casetta: rami in alto e albero di fianco */}
      <Sticker name="albero" x={sx(1046)} y={sy(1206)} w={280 * z} rot={bob(1, 1.2)} k={pop(f, -30) * side} />
      {/* la casetta: adesivo con il bordo bianco */}
      <div style={world}>
        <Img src={staticFile("avvento/casa/nat_casa_adesivo.png")} style={{ position: "absolute", left: sola.x - 14, top: sola.y - 14, width: sola.w + 28, height: sola.h + 28, filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.4))" }} />
        {st.map((q) => (q.open > 0 ? <Cavity key={q.n} d={q.d} L={q.L} /> : null))}
        {LL > 0 ? (
          <>
            <div style={{ position: "absolute", left: 540 - R, top: 1093 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", background: `radial-gradient(circle, rgba(255,248,214,${0.42 * LL}) 0%, rgba(255,236,160,${0.22 * LL}) 34%, rgba(212,255,186,${0.1 * LL}) 56%, rgba(255,255,255,0) 74%)` }} />
            <div style={{ position: "absolute", left: 540 - 900, top: 1093 - 900, width: 1800, height: 1800, borderRadius: "50%", opacity: 0.26 * c01(LL * 1.6 - 0.25), transform: `rotate(${t * 14}deg)`, mixBlendMode: "screen", background: "repeating-conic-gradient(rgba(255,250,220,0.55) 0deg 5deg, rgba(255,250,220,0) 5deg 21deg, rgba(212,255,186,0.35) 21deg 25deg, rgba(212,255,186,0) 25deg 40deg)", WebkitMaskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 26%, rgba(0,0,0,0) 64%)", maskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 26%, rgba(0,0,0,0) 64%)" }} />
          </>
        ) : null}
        {badge > 0.01 ? (
          <div style={{ position: "absolute", left: 540 - 176, top: 648 - 92, width: 352, height: 184, transform: `scale(${badge}) rotate(${-4 + 2 * Math.sin(t * 3)}deg)` }}>
            <div style={{ position: "absolute", inset: 0, backgroundColor: KIT.paper, backgroundImage: CARTA, backgroundSize: "cover", borderRadius: 8, boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 12px 26px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 176, lineHeight: 1, color: KIT.green, paddingBottom: 14, boxSizing: "border-box" }}>25</div>
            <Tape left={116} top={-20} w={120} />
          </div>
        ) : null}
      </div>
      {f >= glowAt(1) - 1 ? (
        <AbsoluteFill>
          {st.map((q) => (q.glow > 0 || q.open > 0 ? <Door25 key={q.n} n={q.n} d={q.d} z={z} sx={sx(q.d.x)} sy={sy(q.d.y)} deg={q.deg} glow={q.glow} L={q.L} rgb={GLOW} /> : null))}
        </AbsoluteFill>
      ) : null}
      {/* Natale davanti alla casetta: stella in cima al tetto, pacchi ai piedi (adesivi interi) */}
      <Sticker name="stella" x={sx(540)} y={sy(426)} w={170 * z} rot={bob(0, 5)} k={pop(f, -30) * c01(far * 3) * (1 - c01((f - FLY) / 8))} />
      <Sticker name="paccoverde" x={150} y={1502} w={250} rot={-6 + bob(2, 2)} k={pop(f, -30) * side} />
      <Sticker name="paccorosso" x={938} y={1540} w={200} rot={7 + bob(3, 2)} k={pop(f, -30) * side} />
      <Sticker name="paccocrema" x={338} y={1566} w={160} rot={5 + bob(4, 2)} k={pop(f, -30) * side} />
      {/* SCENA 2: «tra panettoni, pranzi interminabili…» */}
      <Sticker name="panettone" x={742} y={1560} w={220} rot={-4 + bob(7, 2)} k={pop(f, S(T.s2) + 8, S(T.s3) - 4) * side} />
      {/* SCENA 4: «hai fatto regali a tutti» → arrivano altri pacchi */}
      <Sticker name="paccoverde2" x={128} y={1250} w={190} rot={-8 + bob(5, 3)} k={pop(f, S(T.s4) + 6, FLY) * side} />
      <Sticker name="paccorosso" x={742} y={1574} w={150} rot={-5 + bob(6, 3)} k={pop(f, S(T.s4) + 14, FLY) * side} />
      <Sticker name="paccoverde3" x={552} y={1590} w={150} rot={4 + bob(8, 3)} k={pop(f, S(T.s4) + 22, FLY) * side} />
      {/* teste INTERE ai lati del tetto, davanti a tutto */}
      <Head id="a" f={f} x={160} y={800} s={0.8} rot={-9 + bob(0, 3)} k={pop(f, -30, S(T.s2c) - 2)} />
      <Head id="b" f={f + 9} x={920} y={800} s={0.8} rot={9 + bob(1, 3)} flip k={pop(f, -30, S(T.s3) - 4)} />
      <Head id="d" f={f + 5} x={160} y={800} s={0.8} rot={-8 + bob(3, 3)} k={pop(f, S(T.s3b) + 26, FLY - 4) * side} />
      {/* SCENA 3: dagli sportelli aperti escono due teste (intere, davanti alla casetta) e un pacco */}
      {doorHeads.map((p) => {
        const d = DOORS[String(p.n)], k = pop(f, p.at, S(T.s3b) - 2);
        return <Head key={p.n} id={p.id} f={f + p.off} x={sx(d.x + d.w / 2)} y={sy(d.y + d.h / 2) - 40 * zr * k} s={0.72 * zr} rot={bob(p.n, 4)} k={k} />;
      })}
      <Sticker name="paccocrema" x={sx(DOORS["2"].x + DOORS["2"].w / 2)} y={sy(DOORS["2"].y + DOORS["2"].h / 2) - 6} w={150 * zr} rot={bob(9, 6)} k={pop(f, S(12.45), S(T.s3b) - 2)} />
      {/* scintille da ogni sportello che si apre, poi quelle grandi dal centro */}
      {st.flatMap((q) => [0, 1].map((j) => {
        const tt = (f - q.o - 8 - j * 3) / FPS;
        if (tt <= 0 || tt > 1.05) return null;
        const ang = random(`ra${q.n}${j}`) * 6.283, v = 110 + random(`rv${q.n}${j}`) * 200, dist = v * (1 - Math.exp(-tt * 2.4)) * z;
        const k = interpolate(tt, [0, 0.12, 0.6, 1], [0, 1, 1, 0], clamp);
        return <Spark key={`${q.n}-${j}`} x={sx(q.d.x + q.d.w / 2) + Math.cos(ang) * dist} y={sy(q.d.y + q.d.h / 2) + Math.sin(ang) * dist * 0.9} size={20 + random(`rs${q.n}${j}`) * 26} color={["#fff", KIT.mint, "#FFF6C8", KIT.sky][(q.n + j) % 4]} k={k} />;
      }))}
      {f >= S(T.s4b) + 24 ? SPARKS.map((p, i) => {
        const tt = (f - S(T.s4b) - 24 - p.d) / FPS;
        if (tt <= 0) return null;
        const dist = p.v * 1.5 * (1 - Math.exp(-tt * 2.4)) * z, k = interpolate(tt, [0, 0.12, 0.7, 1.1], [0, 1, 1, 0], clamp);
        return <Spark key={`c${i}`} x={sx(540) + Math.cos(p.ang) * dist} y={sy(1093) + Math.sin(p.ang) * dist * 0.9} size={p.size} color={["#fff", KIT.mint, "#FFF6C8", KIT.sky][i % 4]} k={k} />;
      }) : null}
      {/* velo in alto quando la camera è vicina (sotto il testo c'è il tetto) */}
      {cam.zk > 0 ? <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(14,36,8,${0.97 * cam.zk}) 0%, rgba(14,36,8,${0.95 * cam.zk}) 27%, rgba(14,36,8,0) 38%)`, opacity: 1 - c01((f - FLY) / 6) }} /> : null}
      {title ? (
        <div style={{ opacity: interpolate(f, [S(T.s2) - 4, S(T.s2)], [1, 0], clamp) }}>
          {/* SCENA 1: il gancio, leggibile dal primo fotogramma */}
          <div style={{ position: "absolute", left: 0, width: W, top: 232, display: "flex", justifyContent: "center", gap: 30, color: "#fff", fontFamily: SAIRA, fontWeight: 900, fontSize: 168, lineHeight: 1, textShadow: "0 5px 18px rgba(8,22,4,0.55)" }}>
            {["EHI,", "EHI,", "EHI!"].map((w, i) => <div key={i} style={{ transform: `scale(${1 + 0.2 * Math.sin(c01((f - i * 8) / 9) * Math.PI)}) rotate(${[-3, 2, -2][i]}deg)` }}>{w}</div>)}
          </div>
          <div style={{ position: "absolute", left: 0, width: W, top: 416, display: "flex", justifyContent: "center" }}><Box size={150} rot={-3} k={0.9 + 0.1 * sp(f, 22, 9, 170, 0.7)}>Aspetta!</Box></div>
          {/* foglietto con il nastro adesivo, attaccato sulla casetta */}
          <div style={{ position: "absolute", left: 0, width: W, top: 1206, display: "flex", justifyContent: "center", transform: `rotate(2deg) scale(${sp(f, S(T.sub), 11, 150, 0.7)})` }}>
            <div style={{ position: "relative", backgroundColor: KIT.paper, backgroundImage: CARTA, backgroundSize: "cover", color: KIT.ink, fontFamily: SAIRA, fontWeight: 900, fontSize: 96, lineHeight: 1.02, padding: "26px 44px 32px", borderRadius: 8, textTransform: "uppercase", textAlign: "center", boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 14px 30px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>
              <Tape left={150} />
              <div>Ti sei perso</div><div style={{ color: KIT.green }}>qualcosa!</div>
            </div>
          </div>
        </div>
      ) : null}
      {CAPS.map((c, i) => <Lines key={i} f={f} a={c.a} b={c.b} rows={c.rows} top={c.rows.length === 4 ? 226 : 270} size={c.rows.length === 4 ? 80 : 84} />)}
      {flashGrow > 0 ? <AbsoluteFill style={{ background: `radial-gradient(circle at ${sx(540)}px ${sy(1093)}px, rgba(255,251,232,1) 0%, rgba(255,251,232,${0.6 + 0.4 * flashGrow}) ${flashGrow * 70}%, rgba(255,246,205,0) ${12 + flashGrow * 150}%)` }} /> : null}
    </AbsoluteFill>
  );
};

/* =====================================================================================================================
   SECONDA METÀ: il regalo (carta e verde scuro del kit)
   ===================================================================================================================== */
const Tick: React.FC<{ k: number }> = ({ k }) => (
  <svg width={70} height={70} viewBox="0 0 70 70" style={{ flex: "0 0 auto", marginTop: 2, overflow: "visible" }}>
    <path d="M8 38 C 16 44, 22 52, 28 60 C 36 40, 48 22, 64 8" fill="none" stroke={KIT.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c01(k)} />
  </svg>
);
const ROWS = ["Vuoi iniziare a correre ma|non sai da dove partire.", "Corri già, ma vuoi|migliorare la tua tecnica.", "Hai un obiettivo e vuoi|finalmente raggiungerlo.", "Vuoi smettere di|improvvisare e seguire|un percorso costruito|su di te."];
const ROW_AT = [29.3, 31.3, 33.3, 35.3];
const big = (size: number, color: string): React.CSSProperties => ({ fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1, color, textTransform: "uppercase", textAlign: "center", whiteSpace: "nowrap" });

const Gift: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, a = FLASH;
  const vis = (from: number, to: number) => interpolate(f, [S(from), S(from) + 6, S(to) - 6, S(to)], [0, 1, 1, 0], clamp);
  const k5a = interpolate(f, [S(T.s5b) - 6, S(T.s5b)], [1, 0], clamp), k5b = vis(T.s5b, T.s6);
  const paper = f < S(T.s6), u6 = interpolate(f, [S(T.s6) - 6, S(T.s6) + 6], [0, 1], clamp);
  const bob = (ph: number, amp = 3) => amp * Math.sin(t * 4.4 + ph);
  const in6 = (d: number) => sp(f, S(T.s6) + d, 14, 130), in7 = (d: number) => sp(f, S(T.s7) + d, 14, 130);
  const s6 = f >= S(T.s6) - 6 && f < S(T.s7) + 6, s7 = f >= S(T.s7) - 6;
  const out6 = interpolate(f, [S(T.s7) - 6, S(T.s7)], [1, 0], clamp), k7 = interpolate(f, [S(T.s7), S(T.s7) + 6], [0, 1], clamp);
  const typed = "REGALO".slice(0, Math.max(0, Math.floor((f - S(T.s7b) - 10) / 3) + 1));
  const tag = sp(f, S(T.s7b), 12, 150, 0.7), cta3 = sp(f, S(T.s7c), 13, 140);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* SCENA 5: la rivelazione, su carta con il muro di parole; in alto il pacco grande e la testa di Daniele, sotto il testo */}
      {paper ? (
        <AbsoluteFill>
          <PaperBg f={f} word="regalo" />
          <div style={{ position: "absolute", left: 0, width: W, top: 232, display: "flex", justifyContent: "center", opacity: k5a }}><Hand size={88} color={KIT.green}>il regalo di ieri era...</Hand></div>
          <div style={{ position: "absolute", left: 0, width: W, top: 232, display: "flex", justifyContent: "center", opacity: k5b }}><Hand size={96} color={KIT.green}>ma attenzione:</Hand></div>
          <Sticker name="ramo" x={1010} y={420} w={300} rot={-140 + bob(5, 1.5)} k={pop(f, a + 14)} />
          <Sticker name="paccoverde" x={352} y={566} w={400} rot={-5 + bob(0)} k={pop(f, a + 4)} />
          <Sticker name="paccorosso" x={118} y={700} w={170} rot={-12 + bob(1)} k={pop(f, a + 12)} />
          <Head id="d" f={f} x={770} y={560} s={1.0} rot={6 + bob(2)} k={pop(f, a + 9, S(T.s5b) + 2)} />
          <Head id="a" f={f} x={770} y={560} s={1.0} rot={6 + bob(3)} k={pop(f, S(T.s5b) + 2)} />
          {k5a > 0 ? (
            <div style={{ position: "absolute", left: 0, width: W, top: 826, display: "flex", flexDirection: "column", alignItems: "center", opacity: k5a }}>
              <div style={{ ...big(176, KIT.ink), transform: `scale(${sp(f, a + 6, 10, 150, 0.7)})` }}>Il coaching</div>
              <div style={{ ...big(140, KIT.green), marginTop: 2, transform: `scale(${sp(f, a + 10, 10, 150, 0.7)})` }}>personalizzato</div>
              <div style={{ marginTop: 22 }}><Box size={92} green rot={-2} k={sp(f, a + 16, 12, 150)}>di Correre Naturale</Box></div>
              <div style={{ ...big(90, KIT.ink), marginTop: 50, lineHeight: 1.2, opacity: c01((f - a - 30) / 7), transform: `translateY(${(1 - c01((f - a - 30) / 7)) * 24}px)` }}>a un <Box size={86} edge={KIT.green} rot={-1}>prezzo speciale</Box><br />di lancio!</div>
            </div>
          ) : null}
          {k5b > 0 ? (
            <div style={{ position: "absolute", left: 0, width: W, top: 832, display: "flex", flexDirection: "column", alignItems: "center", opacity: k5b }}>
              <div style={{ ...big(96, KIT.ink), lineHeight: 1.06 }}>è riservato soltanto<br />ai primi</div>
              <div style={{ ...big(250, KIT.green), marginTop: 4, transform: `scale(${sp(f, S(T.s5b) + 10, 9, 160, 0.7)})` }}>25 runner</div>
              <div style={{ ...big(96, KIT.ink), marginTop: 2 }}>che commenteranno</div>
              <div style={{ marginTop: 22 }}><Box size={150} green rot={-2} k={sp(f, S(T.s5b) + 22, 10, 160, 0.7)}>Regalo</Box></div>
            </div>
          ) : null}
        </AbsoluteFill>
      ) : null}
      {/* SCENE 6 e 7: verde scuro, con la neve */}
      {f >= S(T.s6) - 6 ? (
        <AbsoluteFill style={{ opacity: u6 }}>
          <DarkBg />
          <Snow count={22} loop={8} seed="reel25b" opacity={0.45} />
        </AbsoluteFill>
      ) : null}
      {s6 ? (
        <AbsoluteFill style={{ opacity: Math.min(u6, out6) }}>
          {/* SCENA 6: fa per te se (titolo, poi il foglio di appunti con le spunte a mano) */}
          <div style={{ position: "absolute", left: 76, top: 250, ...big(118, "#fff"), textAlign: "left", lineHeight: 1.1, transform: `translateX(${(1 - in6(0)) * -50}px)`, textShadow: "0 4px 16px rgba(8,22,4,0.5)" }}>
            <div>Questo regalo</div><div>fa <Box size={110} rot={-2}>per te</Box> se:</div>
          </div>
          <Head id="b" f={f} x={890} y={392} s={0.74} rot={8 + bob(1)} k={pop(f, S(T.s6) + 10)} />
          <div style={{ position: "absolute", left: 64, top: 588, width: 952, height: 1010, transform: `rotate(-0.8deg) translateY(${(1 - in6(4)) * 120}px)`, opacity: c01((f - S(T.s6) - 4) / 5) }}>
            <div style={{ position: "absolute", inset: 0, backgroundColor: KIT.paper, backgroundImage: CARTA, backgroundSize: "cover", borderRadius: 10, boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 18px 40px rgba(0,0,0,0.5)" }} />
            <Tape left={400} w={150} rot={-3} />
            <div style={{ position: "absolute", left: 48, right: 44, top: 62 }}>
              {ROWS.map((r, i) => {
                const k = sp(f, S(ROW_AT[i]), 15, 130);
                return (
                  <div key={i} style={{ display: "flex", gap: 24, marginTop: i ? 40 : 0, opacity: c01((f - S(ROW_AT[i])) / 5), transform: `translateX(${(1 - k) * 50}px)` }}>
                    <Tick k={(f - S(ROW_AT[i]) - 3) / 9} />
                    <div style={{ fontFamily: BARLOW, fontWeight: 600, fontSize: 66, lineHeight: "76px", color: KIT.ink }}>{r.split("|").map((part, j) => <div key={j} style={{ whiteSpace: "nowrap" }}>{part}</div>)}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <Sticker name="ramo" x={96} y={1586} w={210} rot={150 + bob(3, 1.5)} k={pop(f, S(T.s6) + 20)} />
          <Sticker name="paccorosso" x={936} y={1552} w={176} rot={8 + bob(2)} k={pop(f, S(T.s6) + 16)} />
        </AbsoluteFill>
      ) : null}
      {s7 ? (
        <AbsoluteFill style={{ opacity: k7 }}>
          {/* SCENA 7: CTA */}
          <div style={{ position: "absolute", left: 76, top: 244, ...big(116, "#fff"), textAlign: "left", lineHeight: 1.1, transform: `translateX(${(1 - in7(2)) * -50}px)`, textShadow: "0 4px 16px rgba(8,22,4,0.5)" }}>
            <div>Quest'anno</div><div>fai un regalo</div><div>anche alla</div><div><Box size={112} rot={-2}>tua corsa!</Box></div>
          </div>
          <Head id="c" f={f} x={872} y={470} s={0.9} rot={7 + bob(1)} flip k={pop(f, S(T.s7) + 12)} />
          <div style={{ position: "absolute", left: 0, width: W, top: 800, display: "flex", justifyContent: "center", transform: `rotate(-1.5deg) scale(${tag})` }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 28, backgroundColor: KIT.paper, backgroundImage: CARTA, backgroundSize: "cover", padding: "30px 44px 38px", borderRadius: 8, boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 14px 30px rgba(0,0,0,0.5)" }}>
              <Tape left={60} />
              <div style={big(112, KIT.ink)}>Commenta</div>
              <div style={{ minWidth: 330, display: "flex", justifyContent: "center" }}><Box size={112} green rot={-2}>{typed || " "}<span style={{ opacity: typed.length < 6 && Math.floor(f / 8) % 2 ? 1 : 0 }}>|</span></Box></div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, width: W, top: 1000, textAlign: "center", fontFamily: BARLOW, fontStyle: "italic", fontWeight: 600, fontSize: 66, lineHeight: 1, color: "#fff", opacity: c01((f - S(T.s7b) - 30) / 6), textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>e scopri il tuo prezzo speciale.</div>
          {f >= S(T.s7c) ? (
            <div style={{ position: "absolute", left: 0, width: W, top: 1090, display: "flex", flexDirection: "column", alignItems: "center", opacity: c01((f - S(T.s7c)) / 5), transform: `translateY(${(1 - cta3) * 50}px)` }}>
              <Hand size={70} color={KIT.mint}>ma non aspettare:</Hand>
              <div style={{ ...big(108, "#fff"), marginTop: 10 }}>soltanto <Box size={104} rot={-2}>25 runner</Box></div>
              <div style={{ ...big(88, "#fff"), marginTop: 12 }}>potranno approfittarne!</div>
            </div>
          ) : null}
          {/* logo e profilo: solo qui, sulla CTA */}
          <div style={{ opacity: c01((f - S(T.s7) - 12) / 8) }}>
            <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: (W - 216) / 2, top: 1436, width: 216, height: (216 * 398) / 900 }} />
            <div style={{ position: "absolute", left: 0, width: W, top: 1548, textAlign: "center", color: KIT.mint, fontFamily: BARLOW, fontWeight: 600, fontSize: 64, lineHeight: 1 }}>@correrenaturale</div>
          </div>
          <Sticker name="paccorosso" x={136} y={1548} w={190} rot={-8 + bob(4)} k={pop(f, S(T.s7) + 16)} />
          <Sticker name="paccoverde" x={900} y={1536} w={170} rot={8 + bob(5)} k={pop(f, S(T.s7) + 20)} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const Reel25: React.FC = () => {
  const f = useCurrentFrame();
  const flash = interpolate(f, [FLASH - 5, FLASH, FLASH + 3, FLASH + 20], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill style={{ background: KIT.deep }}>
      {f <= FLASH + 1 ? <House f={f} /> : null}
      {f >= FLASH - 1 ? <AbsoluteFill style={{ opacity: f >= FLASH ? 1 : 0 }}><Gift f={f} /></AbsoluteFill> : null}
      {flash > 0 ? <AbsoluteFill style={{ background: "#FFFBE8", opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};
