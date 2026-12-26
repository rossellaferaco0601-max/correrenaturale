import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { AV, Snow, Spark, useBrandFonts } from "./Avvento";
import { Bulbs, Cavity, GiftScreen, SPARKS, T, type Parte } from "./Casetta";
import casa from "./casa.json";

/* Casella 25 (Ross 25/12: «Fai casella 25»). La casetta ha 24 sportelli: il giorno di Natale non se ne apre uno, si aprono TUTTI.
   Stessi tempi e stessa schermata del regalo delle altre caselle (T di Casetta.tsx): veduta intera → i numeri si accendono uno dopo
   l'altro da 1 a 24 e restano accesi → gli sportelli si aprono a cascata nello stesso ordine, ognuno con la sua luce → si entra nella
   luce → lampo → «CASELLA 25». A veduta intera non servono i riquadri ad alta definizione: fronte dello sportello = ritaglio della veduta
   (nat_sportello_NN.jpg), numeri accesi = nat_numero_NN.png (python3 scripts/avvento_assets.py natale). Tutto funzione pura del fotogramma. */

type Door = { x: number; y: number; w: number; h: number; tx: number; ty: number };
const DOORS = casa.doors as Record<string, Door>;
const { W, H, FPS } = AV;
const C = { cream: "#F4F1E5", lime: "#95FF00", light: "#FFFBE8", azz: "#B8D7EA" };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const pad = (n: number) => String(n).padStart(2, "0");
const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * c01(t))).join(",")})`;
const NS = Array.from({ length: 24 }, (_, i) => i + 1);
/** quando si accende il numero e quando parte lo sportello della casella n */
const GLOW_A = 34, GLOW_STEP = 2.4, OPEN_A = 104, OPEN_STEP = 1.5, OPEN_D = 30;
const glowAt = (n: number) => GLOW_A + (n - 1) * GLOW_STEP, openAt = (n: number) => OPEN_A + (n - 1) * OPEN_STEP;
// la camera: la casetta resta TUTTA dentro mentre gli sportelli si aprono (solo una spinta lenta e continua, 1 → 1,18), poi il tuffo
// nella luce verso il centro degli sportelli
const FX = W / 2, FY = 1093;

const camera = (f: number) => {
  const fly = interpolate(f, [T.flyA, T.flash + 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return { z: Math.exp(0.0011 * Math.min(f, T.flash + 2)) * Math.pow(4.5, fly), cx: W / 2, cy: H / 2 + (FY - H / 2) * fly };
};

/* uno sportello che ruota sul cardine sinistro, verso la camera. NIENTE 3D del browser: con 24 sportelli in `rotateY` + `preserve-3d` il
   render a più schede (non il fotogramma singolo) li faceva sparire a caso. La prospettiva si calcola qui (stessa camera di Casetta.tsx:
   punto di vista a 2400 px, al centro dello schermo) e si disegna in 2D: il fronte è il ritaglio della veduta tagliato in strisce
   verticali, ognuna con la sua larghezza e altezza; retro e spessore sono poligoni. */
const P = 2400, STRIPS = 14;
const pr = (X: number, Y: number, Z: number) => { const k = P / (P - Z); return [W / 2 + (X - W / 2) * k, H / 2 + (Y - H / 2) * k, k]; };
export const Door25: React.FC<{ n: number; d: Door; z: number; sx: number; sy: number; deg: number; glow: number; L: number; rgb?: [string, string] }> = ({ n, d, z, sx, sy, deg, glow, L, rgb = ["149,255,0", "190,255,90"] }) => {
  const w = d.w * z, h = d.h * z, th = (deg * Math.PI) / 180, co = Math.cos(th), si = Math.sin(th), front = deg < 90;
  const at = (u: number, v: number) => pr(sx + u * w * co, sy + v * h, u * w * si);      // u lungo lo sportello dal cardine, v dall'alto
  const pts = (q: number[][]) => q.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  const tk = h * 0.07, e0 = at(1, 0), e1 = at(1, 1);
  const b0 = pr(sx + w * co + tk * si, sy, w * si - tk * co), b1 = pr(sx + w * co + tk * si, sy + h, w * si - tk * co);
  const mid = at(0.5, 0), wFace = Math.abs(at(1, 0)[0] - at(0, 0)[0]);
  return (
    <>
      {front ? Array.from({ length: STRIPS }, (_, i) => {
        const a = at(i / STRIPS, 0), b = at((i + 1) / STRIPS, 0), k = (a[2] + b[2]) / 2, sw = b[0] - a[0], um = (i + 0.5) / STRIPS;
        if (sw <= 0.02) return null;
        return (
          <div key={i} style={{ position: "absolute", left: a[0], top: H / 2 + (sy - H / 2) * k, width: sw + 0.6, height: h * k, overflow: "hidden" }}>
            <Img decoding="sync" src={staticFile(`avvento/casa/nat_sportello_${pad(n)}.jpg`)} style={{ position: "absolute", left: -i * sw, top: 0, width: sw * STRIPS, height: "100%", maxWidth: "none" }} />
            {si > 0.01 ? <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${(0.1 + 0.32 * um) * si})` }} /> : null}
          </div>
        );
      }) : null}
      {glow > 0 && front && wFace > 2 ? <Img decoding="sync" src={staticFile(`avvento/casa/nat_numero_${pad(n)}.png`)} style={{ position: "absolute", left: sx, top: mid[1], width: wFace, height: h * mid[2], opacity: glow * c01(co * 1.6), filter: `drop-shadow(0 0 ${h * 0.03}px rgba(${rgb[0]},0.95)) drop-shadow(0 0 ${h * 0.1}px rgba(${rgb[0]},0.75)) drop-shadow(0 0 ${h * 0.22}px rgba(${rgb[1]},0.5))` }} /> : null}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {!front ? (
          <>
            {/* retro: legno crema, schiarito dalla luce che esce */}
            <defs>
              <linearGradient id={`nb${n}`} gradientUnits="userSpaceOnUse" x1={sx} y1={0} x2={e0[0]} y2={0}>
                <stop offset="0" stopColor={mix([58, 74, 42], [236, 226, 180], L * 0.5)} />
                <stop offset="1" stopColor={mix([92, 104, 70], [255, 246, 208], L * 0.62)} />
              </linearGradient>
            </defs>
            <polygon points={pts([at(0, 0), e0, e1, at(0, 1)])} fill={`url(#nb${n})`} />
            <polygon points={pts([at(0.09, 0.09), at(0.91, 0.09), at(0.91, 0.91), at(0.09, 0.91)])} fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth={Math.max(1, h * 0.012)} />
          </>
        ) : null}
        {/* spessore sul lato del pomello */}
        {si > 0.02 ? <polygon points={pts([e0, b0, b1, e1])} fill={mix([70, 92, 48], [230, 240, 190], L * 0.6)} /> : null}
      </svg>
    </>
  );
};

export const AvventoNatale: React.FC<{ part?: Parte }> = ({ part = "tutto" }) => {
  useBrandFonts();
  const f = useCurrentFrame() + (part === "regalo" ? T.flash - 2 : 0);
  const t = f / FPS, cam = camera(f), z = cam.z;
  const sx = (x: number) => W / 2 + (x - cam.cx) * z, sy = (y: number) => H / 2 + (y - cam.cy) * z;
  const st = NS.map((n) => {
    const a = glowAt(n), o = openAt(n);
    const open = interpolate(f, [o, o + OPEN_D], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.15, 1) });
    const deg = open * 112 + (f > o + OPEN_D ? 3 * Math.sin(c01((f - o - OPEN_D) / 14) * Math.PI) : 0);
    // il numero si accende con un piccolo colpo di luce, poi respira; resta acceso mentre lo sportello gira
    const glow = interpolate(f, [a, a + 5, a + 14], [0, 1.25, 1], clamp) * (0.88 + 0.12 * Math.sin((f - a) * 0.42 + n)) * interpolate(f, [o + OPEN_D - 8, o + OPEN_D + 2], [1, 0.5], clamp);
    const L = interpolate(f, [o + 3, o + OPEN_D - 4, T.flash], [0, 0.72, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    return { n, d: DOORS[String(n)], open, deg, glow: Math.min(1, glow), L };
  });
  const LL = st.reduce((s, q) => s + q.L, 0) / st.length;    // quanta luce esce in tutto dalla casetta
  const flashGrow = interpolate(f, [T.flyA + 4, T.flash], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const flash = part === "apertura" ? interpolate(f, [T.flash - 5, T.flash], [0, 1], clamp) : interpolate(f, [T.flash - 5, T.flash, T.flash + 3, T.flash + 24], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const gift = part !== "apertura" && f >= T.flash - 1;
  const snow = interpolate(f, [T.dollyA, T.dollyA + 40], [0.8, 0], clamp);
  const R = 300 + 520 * LL;
  return (
    <AbsoluteFill style={{ background: "#0A1407", overflow: "hidden" }}>
      {f <= T.flash + 1 ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${W / 2 - z * cam.cx}px, ${H / 2 - z * cam.cy}px) scale(${z})` }}>
            <Img src={staticFile("avvento/casa/veduta.jpg")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
            <Bulbs t={t} />
            {st.map((q) => (q.open > 0 ? <Cavity key={q.n} d={q.d} L={q.L} /> : null))}
            {LL > 0 ? (
              <>
                {/* la luce che esce da tutta la facciata: alone e raggi */}
                <div style={{ position: "absolute", left: FX - R, top: FY - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", background: `radial-gradient(circle, rgba(255,248,214,${0.42 * LL}) 0%, rgba(255,236,160,${0.22 * LL}) 34%, rgba(190,255,90,${0.08 * LL}) 56%, rgba(255,255,255,0) 74%)` }} />
                <div style={{ position: "absolute", left: FX - 900, top: FY - 900, width: 1800, height: 1800, borderRadius: "50%", opacity: 0.26 * c01(LL * 1.6 - 0.25), transform: `rotate(${t * 14}deg)`, mixBlendMode: "screen", background: "repeating-conic-gradient(rgba(255,250,220,0.55) 0deg 5deg, rgba(255,250,220,0) 5deg 21deg, rgba(190,255,90,0.35) 21deg 25deg, rgba(190,255,90,0) 25deg 40deg)", WebkitMaskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 26%, rgba(0,0,0,0) 64%)", maskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 26%, rgba(0,0,0,0) 64%)" }} />
              </>
            ) : null}
          </div>
          {snow > 0 ? <Snow count={22} loop={8} seed="veduta" opacity={snow} /> : null}
          {/* gli sportelli: fermi sopra la veduta finché sono chiusi, poi ruotano tutti nella stessa prospettiva (calcolata, vedi Door25) */}
          {f >= GLOW_A - 1 ? (
            <AbsoluteFill>
              {st.map((q) => (q.glow > 0 || q.open > 0 ? <Door25 key={q.n} n={q.n} d={q.d} z={z} sx={sx(q.d.x)} sy={sy(q.d.y)} deg={q.deg} glow={q.glow} L={q.L} /> : null))}
            </AbsoluteFill>
          ) : null}
          {/* scintille: due da ogni sportello che si apre, poi quelle grandi dal centro */}
          {st.flatMap((q) => [0, 1].map((j) => {
            const tt = (f - openAt(q.n) - 8 - j * 3) / FPS;
            if (tt <= 0) return null;
            const ang = random(`na${q.n}${j}`) * 6.283, v = 110 + random(`nv${q.n}${j}`) * 200, dist = v * (1 - Math.exp(-tt * 2.4)) * z;
            const k = interpolate(tt, [0, 0.12, 0.6, 1], [0, 1, 1, 0], clamp);
            return k > 0 ? <Spark key={`${q.n}-${j}`} x={sx(q.d.x + q.d.w / 2) + Math.cos(ang) * dist} y={sy(q.d.y + q.d.h / 2) + Math.sin(ang) * dist * 0.9} size={20 + random(`ns${q.n}${j}`) * 26} color={[C.cream, C.lime, C.light, C.azz][(q.n + j) % 4]} k={k} /> : null;
          }))}
          {f >= OPEN_A + 30 ? SPARKS.map((p, i) => {
            const tt = (f - OPEN_A - 30 - p.d) / FPS;
            if (tt <= 0) return null;
            const dist = p.v * 1.5 * (1 - Math.exp(-tt * 2.4)) * (z / 1.18), k = interpolate(tt, [0, 0.12, 0.7, 1.1], [0, 1, 1, 0], clamp);
            return <Spark key={`c${i}`} x={sx(FX) + Math.cos(p.ang) * dist} y={sy(FY) + Math.sin(p.ang) * dist * 0.9} size={p.size} color={p.col} k={k} />;
          }) : null}
          {flashGrow > 0 ? <AbsoluteFill style={{ background: `radial-gradient(circle at ${sx(FX)}px ${sy(FY)}px, rgba(255,251,232,1) 0%, rgba(255,251,232,${0.6 + 0.4 * flashGrow}) ${flashGrow * 70}%, rgba(255,246,205,0) ${12 + flashGrow * 150}%)` }} /> : null}
        </>
      ) : null}
      {gift ? <AbsoluteFill style={{ opacity: f >= T.flash ? 1 : 0 }}><GiftScreen n={25} f={f} /></AbsoluteFill> : null}
      {flash > 0 ? <AbsoluteFill style={{ background: C.light, opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};
