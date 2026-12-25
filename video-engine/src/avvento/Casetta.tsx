import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { AV, GIFT_BOX, Snow, Spark, Bow, useBrandFonts } from "./Avvento";
import casa from "./casa.json";

/* Calendario dell'Avvento, seconda versione (Ross 1/12: reference Pinterest con la casetta-calendario; «vorrei che la casellina si aprisse in
   quel modo ogni giorno e poi apparisse la schermata con il regalo … qualcosa di fluido e bello» + un post fisso con la casetta chiusa).
   Schema MISURATO sulla reference: veduta intera della casetta → la camera si avvicina allo sportello del giorno → il numero si accende →
   lo sportello ruota sul cardine sinistro verso la camera → si entra nella luce → lampo chiaro → contenuto.
   La casetta è un render 3D (scripts/b3d/avvento_casa.py) fatto UNA volta; qui si anima sopra l'immagine: avvicinamento su un riquadro ad
   alta definizione, sportello ritagliato che ruota in prospettiva, vano e luce disegnati. Tutto funzione pura del fotogramma.
   - `Avvento-01`…`24` (8 s): dal fotogramma 150 (5 s) la schermata del regalo è FERMA; riquadro vuoto alle coordinate GIFT_BOX.
   - `Avvento-calendario` (8 s): video di lancio con la casetta chiusa.   - `Avvento-post` (1080x1350): post fisso. */

type Door = { x: number; y: number; w: number; h: number; tx: number; ty: number };
const DOORS = casa.doors as Record<string, Door>;
const BULBS = casa.bulbs as number[][];
const { W, H, FPS } = AV;
/** casella del giorno: video intero, solo l'apertura (finisce nella luce), solo la schermata del regalo (parte dalla luce, 8 s) */
export type Parte = "tutto" | "apertura" | "regalo";
const HOLD = 45;   // Ross 1/12: «deve durare un po' di più la parte iniziale in cui si vede la casetta intera» → 1,5 s in più prima di avvicinarsi
export const CASA = { DAY_FRAMES: 240 + HOLD, OPEN_FRAMES: 128 + HOLD + 10, GIFT_FRAMES: 240, CAL_FRAMES: 240, POST_W: 1080, POST_H: 1350 };
const C = { green: "#49762E", deep: "#1E3814", azz: "#B8D7EA", cream: "#F4F1E5", lime: "#95FF00", light: "#FFFBE8" };
const FONT = "BlinkerCN, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const pad = (n: number) => String(n).padStart(2, "0");
const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * c01(t))).join(",")})`;
/** tempi (fotogrammi a 30 fps) della casella del giorno */
export const T = { dollyA: 8 + HOLD, dollyB: 72 + HOLD, glowA: 54 + HOLD, openA: 80 + HOLD, openB: 114 + HOLD, flyA: 104 + HOLD, flash: 128 + HOLD, still: 150 + HOLD };

/* ---------- la camera: avvicinamento esponenziale (velocità percepita costante) con partenza e arrivo dolci, poi un filo di spinta
   continua e infine il tuffo nella luce. Ritorna lo zoom e il punto della veduta che sta al centro dello schermo ---------- */
const camera = (f: number, d: Door) => {
  const dcx = d.x + d.w / 2, dcy = d.y + d.h / 2;
  const zMax = Math.min((0.56 * W) / d.w, (0.38 * H) / d.h, 5.2);
  const u = interpolate(f, [T.dollyA, T.dollyB], [0, 1], { ...clamp, easing: Easing.bezier(0.62, 0, 0.2, 1) });
  const zD = Math.pow(zMax, u), w = (1 - 1 / zD) / (1 - 1 / zMax);
  const fly = interpolate(f, [T.flyA, T.flash + 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const z = zD * Math.exp(0.0011 * Math.min(f, T.flash + 2)) * Math.pow(6, fly);
  return { z, cx: W / 2 + (dcx - W / 2) * w, cy: H / 2 + (dcy - H / 2) * w, dcx, dcy };
};

/* ---------- lucine del filo che respirano (sopra il render, in coordinate della veduta) ---------- */
export const Bulbs: React.FC<{ t: number }> = ({ t }) => (
  <>
    {BULBS.map(([x, y], i) => {
      const k = 0.5 + 0.5 * Math.sin(t * 6.283 * (0.35 + random(`bf${i}`) * 0.4) + random(`bp${i}`) * 6.283);
      const col = ["255,226,170", "190,255,90", "200,226,244", "255,246,220"][i % 4], s = 64;
      return <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", opacity: 0.12 + 0.5 * k, background: `radial-gradient(circle, rgba(${col},0.95) 0%, rgba(${col},0.35) 30%, rgba(${col},0) 68%)`, mixBlendMode: "screen" }} />;
    })}
  </>
);

/* ---------- il vano dietro lo sportello: una scatolina di legno crema vista di fronte, che la luce riempie ---------- */
export const Cavity: React.FC<{ d: Door; L: number }> = ({ d, L }) => {
  const k = Math.min(d.w, d.h) * 0.24, w = d.w + 1, h = d.h + 1, wood = [150, 144, 118], lit = [255, 240, 190];
  const sh = (m: number) => mix(wood.map((v) => v * m), lit.map((v) => v * (0.62 + 0.38 * m / 0.6)), L * 0.9);
  return (
    <div style={{ position: "absolute", left: d.x - 0.5, top: d.y - 0.5, width: w, height: h, borderRadius: 1.4, overflow: "hidden" }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <polygon points={`0,0 ${w},0 ${w - k},${k} ${k},${k}`} fill={sh(0.16)} />
        <polygon points={`0,0 ${k},${k} ${k},${h - k} 0,${h}`} fill={sh(0.3)} />
        <polygon points={`${w},0 ${w},${h} ${w - k},${h - k} ${w - k},${k}`} fill={sh(0.4)} />
        <polygon points={`0,${h} ${k},${h - k} ${w - k},${h - k} ${w},${h}`} fill={sh(0.55)} />
        <rect x={k} y={k} width={w - 2 * k} height={h - 2 * k} fill={sh(0.6)} />
      </svg>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 52%, rgba(255,253,236,${c01(L * 1.6)}) 0%, rgba(255,238,165,${c01(L * 1.2) * 0.8}) 26%, rgba(190,255,90,${L * 0.22}) 50%, rgba(255,255,255,0) 74%)` }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 ${k * 0.3}px ${k * 0.9}px rgba(0,0,0,${0.55 * (1 - L)})` }} />
    </div>
  );
};

/* ---------- lo sportello che ruota sul cardine sinistro, verso la camera (in coordinate dello schermo, con prospettiva vera) ---------- */
const SwingDoor: React.FC<{ n: number; rect: { x: number; y: number; w: number; h: number }; deg: number; glow: number; L: number }> = ({ n, rect, deg, glow, L }) => {
  const s = Math.sin((deg * Math.PI) / 180), tk = rect.h * 0.07;
  const face: React.CSSProperties = { position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", borderRadius: rect.h * 0.012, overflow: "hidden" };
  return (
    <AbsoluteFill style={{ perspective: 2400, perspectiveOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", left: rect.x, top: rect.y, width: rect.w, height: rect.h, transformOrigin: "0% 50%", transform: `rotateY(${-deg}deg)`, transformStyle: "preserve-3d" }}>
        {/* fronte: il ritaglio del render con il suo numero */}
        <div style={face}>
          <Img src={staticFile(`avvento/casa/sportello_${pad(n)}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
          {glow > 0 ? <Img src={staticFile(`avvento/casa/numero_${pad(n)}.png`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", opacity: glow, filter: `drop-shadow(0 0 ${rect.h * 0.03}px rgba(149,255,0,0.95)) drop-shadow(0 0 ${rect.h * 0.1}px rgba(149,255,0,0.75)) drop-shadow(0 0 ${rect.h * 0.22}px rgba(190,255,90,0.5))` }} /> : null}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, rgba(0,0,0,${0.1 * s}) 0%, rgba(0,0,0,${0.42 * s}) 100%)` }} />
        </div>
        {/* retro: legno crema, schiarito dalla luce che esce */}
        <div style={{ ...face, transform: "rotateY(180deg)", background: `linear-gradient(90deg, ${mix([92, 104, 70], [255, 246, 208], L * 0.9)} 0%, ${mix([58, 74, 42], [236, 226, 180], L * 0.8)} 100%)` }}>
          <div style={{ position: "absolute", inset: "9%", borderRadius: rect.h * 0.02, border: `${Math.max(1, rect.h * 0.012)}px solid rgba(0,0,0,0.12)` }} />
        </div>
        {/* spessore sul lato del pomello */}
        <div style={{ position: "absolute", left: "100%", top: 0, width: tk, height: "100%", transformOrigin: "0% 50%", transform: "rotateY(90deg)", background: mix([70, 92, 48], [230, 240, 190], L * 0.6) }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- schermata del regalo: stesso mondo della casetta (luci sfocate), riquadro VUOTO e fermo ---------- */
const TW: number[][] = [[112, 470, 34, 0], [962, 430, 40, 1], [156, 580, 22, 2], [920, 566, 24, 0], [44, 900, 30, 1], [1036, 1010, 30, 0], [44, 1300, 26, 2], [1038, 1380, 28, 1], [150, 1730, 30, 0], [930, 1716, 34, 1], [540, 1806, 26, 2]];
export const GiftScreen: React.FC<{ n: number; f: number }> = ({ n, f }) => {
  const { fps } = useVideoConfig();
  const t = f / fps, B = GIFT_BOX, a = T.flash;
  const still = f >= T.still;
  const arrive = still ? 1 : spring({ frame: f - a + 2, fps, config: { damping: 200, stiffness: 90 } });
  const card = still ? 1 : spring({ frame: f - a - 1, fps, config: { damping: 15, stiffness: 120, mass: 0.8 } });
  const num = still ? 1 : spring({ frame: f - a - 3, fps, config: { damping: 11, stiffness: 150, mass: 0.7 } });
  const deco = still ? 1 : interpolate(f, [a + 9, a + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: C.deep }}>
      <AbsoluteFill style={{ transform: `scale(${1.16 - 0.16 * arrive})` }}>
        <Img src={staticFile("avvento/casa/sfondo.jpg")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(73,118,46,0.78) 0%, rgba(73,118,46,0.6) 45%, rgba(30,56,20,0.62) 100%)" }} />
      </AbsoluteFill>
      {/* niente neve sopra logo, «CASELLA» e numero */}
      <AbsoluteFill style={{ WebkitMaskImage: "radial-gradient(ellipse 380px 260px at 540px 420px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 72%, #000 100%)", maskImage: "radial-gradient(ellipse 380px 260px at 540px 420px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 72%, #000 100%)" }}><Snow count={26} loop={8} seed="casa" opacity={0.75} /></AbsoluteFill>
      {TW.map(([x, y, s, c], i) => {
        const k = 0.5 + 0.5 * Math.sin(t * 6.283 * 0.25 + i * 1.7);
        return <Spark key={i} x={x} y={y} size={s} color={[C.cream, C.lime, C.azz][c]} k={0.35 + 0.65 * k} />;
      })}
      {/* Ross 1/12: «il logo deve essere in basso sotto il riquadro bianco e la scritta casella deve essere più grande» */}
      <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: (W - 190) / 2, top: 1510, width: 190, height: 84, opacity: c01((f - a) / 8) }} />
      {/* «CASELLA» + numero */}
      <div style={{ position: "absolute", left: 0, width: W, top: 262, height: 340, transform: `scale(${0.3 + 0.7 * num})`, transformOrigin: "50% 62%", opacity: c01((f - a - 2) / 4) }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", color: C.lime, fontWeight: 900, fontSize: 88, lineHeight: 1, letterSpacing: 16, paddingLeft: 16, boxSizing: "border-box" }}>CASELLA</div>
        <div style={{ position: "absolute", left: 0, width: W, top: 50, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 290, lineHeight: 1, letterSpacing: -3, textShadow: "0 10px 0 rgba(20,40,12,0.35), 0 0 70px rgba(149,255,0,0.28)" }}>{n}</div>
      </div>
      {/* riquadro del regalo: sopra neve e stelle, fermo dal fotogramma T.still */}
      <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, transform: `translateY(${(1 - card) * 150}px) scale(${0.86 + 0.14 * card})`, transformOrigin: "50% 50%", opacity: c01((f - a) / 5) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: B.r, background: "linear-gradient(180deg, #F8F6EC 0%, #F4F1E5 55%, #EEEAD9 100%)", boxShadow: "0 34px 90px rgba(8,20,4,0.5), 0 6px 18px rgba(8,20,4,0.28)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, background: C.lime }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 58, display: "flex", justifyContent: "center", opacity: deco }}>
          <div style={{ color: C.green, fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: 6, padding: "12px 30px 14px", borderRadius: 999, border: `3px solid ${C.green}`, whiteSpace: "nowrap" }}>IL REGALO DI OGGI</div>
        </div>
        <div style={{ position: "absolute", right: 34, top: -24, transform: `scale(${deco})`, transformOrigin: "50% 60%" }}><Bow size={104} /></div>
      </div>
    </AbsoluteFill>
  );
};

/* scintille che escono dallo sportello (semi fissi) */
export const SPARKS = Array.from({ length: 18 }, (_, i) => ({ ang: random(`sa${i}`) * 6.283, v: 260 + random(`sv${i}`) * 520, size: 26 + random(`ss${i}`) * 40, col: [C.cream, C.lime, C.light, C.azz][i % 4], d: random(`sd${i}`) * 9 }));

/* =====================================================================================================================
   B) LA CASELLA DEL GIORNO
   ===================================================================================================================== */
export const AvventoCasa: React.FC<{ n: number; part?: Parte }> = ({ n, part = "tutto" }) => {
  useBrandFonts();
  const f = useCurrentFrame() + (part === "regalo" ? T.flash - 2 : 0);
  const t = f / FPS, d = DOORS[String(n)];
  const cam = camera(f, d), z = cam.z;
  const sx = (x: number) => W / 2 + (x - cam.cx) * z, sy = (y: number) => H / 2 + (y - cam.cy) * z;
  // il numero si accende, con un respiro; resta acceso mentre lo sportello gira
  const glow = interpolate(f, [T.glowA, T.glowA + 12, T.openB - 6, T.openB + 4], [0, 1, 1, 0.5], clamp) * (0.86 + 0.14 * Math.sin((f - T.glowA) * 0.5));
  // apertura: piccola esitazione, poi lo sportello parte e si ferma morbido oltre i 90°
  const open = interpolate(f, [T.openA, T.openB], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.15, 1) });
  const deg = open * 118 + 3 * Math.sin(c01((f - T.openB) / 14) * Math.PI) * (f > T.openB ? 1 : 0);
  const L = interpolate(f, [T.openA + 3, T.openB - 4, T.flash], [0, 0.72, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const flashGrow = interpolate(f, [T.flyA + 4, T.flash], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const flash = part === "apertura" ? interpolate(f, [T.flash - 5, T.flash], [0, 1], clamp) : interpolate(f, [T.flash - 5, T.flash, T.flash + 3, T.flash + 24], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const gift = part !== "apertura" && f >= T.flash - 1;
  const snow = interpolate(f, [T.dollyA, T.dollyA + 40], [0.8, 0], clamp);
  const R = d.w * (1.0 + 1.9 * L);
  return (
    <AbsoluteFill style={{ background: "#0A1407", overflow: "hidden" }}>
      {f <= T.flash + 1 ? (
        <>
          {/* la veduta (coordinate 1080x1920) sotto la camera */}
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${W / 2 - z * cam.cx}px, ${H / 2 - z * cam.cy}px) scale(${z})` }}>
            <Img src={staticFile("avvento/casa/veduta.jpg")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
            {z > 1.2 ? <Img src={staticFile(`avvento/casa/riquadro_${pad(n)}.jpg`)} style={{ position: "absolute", left: d.tx, top: d.ty, width: W / casa.tile, height: H / casa.tile }} /> : null}
            <Bulbs t={t} />
            {open > 0 ? <Cavity d={d} L={L} /> : null}
            {L > 0 ? (
              <>
                {/* la luce che esce: alone sulla facciata e raggi */}
                <div style={{ position: "absolute", left: cam.dcx - R, top: cam.dcy - R, width: 2 * R, height: 2 * R, borderRadius: "50%", mixBlendMode: "screen", background: `radial-gradient(circle, rgba(255,248,214,${0.5 * L}) 0%, rgba(255,236,160,${0.24 * L}) 30%, rgba(190,255,90,${0.08 * L}) 52%, rgba(255,255,255,0) 72%)` }} />
                <div style={{ position: "absolute", left: cam.dcx - 3.4 * d.w, top: cam.dcy - 3.4 * d.w, width: 6.8 * d.w, height: 6.8 * d.w, borderRadius: "50%", opacity: 0.3 * L * c01(open * 2 - 0.6), transform: `rotate(${t * 16}deg)`, mixBlendMode: "screen", background: "repeating-conic-gradient(rgba(255,250,220,0.55) 0deg 5deg, rgba(255,250,220,0) 5deg 21deg, rgba(190,255,90,0.35) 21deg 25deg, rgba(190,255,90,0) 25deg 40deg)", WebkitMaskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 22%, rgba(0,0,0,0) 62%)", maskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.7) 22%, rgba(0,0,0,0) 62%)" }} />
              </>
            ) : null}
          </div>
          {snow > 0 ? <Snow count={22} loop={8} seed="veduta" opacity={snow} /> : null}
          {/* lo sportello: stessa posizione del render finché è chiuso, poi ruota */}
          {f >= T.glowA - 1 ? <SwingDoor n={n} rect={{ x: sx(d.x), y: sy(d.y), w: d.w * z, h: d.h * z }} deg={deg} glow={glow} L={L} /> : null}
          {/* scintille dall'apertura */}
          {f >= T.openA + 10 ? SPARKS.map((p, i) => {
            const tt = (f - T.openA - 10 - p.d) / FPS;
            if (tt <= 0) return null;
            const dist = p.v * (1 - Math.exp(-tt * 2.4)) * (z / 4), k = interpolate(tt, [0, 0.12, 0.7, 1.1], [0, 1, 1, 0], clamp);
            return <Spark key={i} x={sx(cam.dcx) + Math.cos(p.ang) * dist} y={sy(cam.dcy) + Math.sin(p.ang) * dist * 0.9} size={p.size} color={p.col} k={k} />;
          }) : null}
          {/* il tuffo nella luce */}
          {flashGrow > 0 ? <AbsoluteFill style={{ background: `radial-gradient(circle at ${sx(cam.dcx)}px ${sy(cam.dcy)}px, rgba(255,251,232,1) 0%, rgba(255,251,232,${0.6 + 0.4 * flashGrow}) ${flashGrow * 70}%, rgba(255,246,205,0) ${12 + flashGrow * 150}%)` }} /> : null}
        </>
      ) : null}
      {gift ? <AbsoluteFill style={{ opacity: f >= T.flash ? 1 : 0 }}><GiftScreen n={n} f={f} /></AbsoluteFill> : null}
      {flash > 0 ? <AbsoluteFill style={{ background: C.light, opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};

/* =====================================================================================================================
   A) VIDEO DI LANCIO: la casetta chiusa, i numeri che si accendono uno dopo l'altro, l'1 che resta acceso, le due frasi
   ===================================================================================================================== */
export const AvventoLancio: React.FC = () => {
  useBrandFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const z = 1 + 0.05 * interpolate(f, [0, CASA.CAL_FRAMES], [0, 1], { easing: Easing.out(Easing.quad) });
  const title = spring({ frame: f - 6, fps, config: { damping: 14, stiffness: 120 } });
  const l1 = interpolate(f, [128, 146], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), l2 = interpolate(f, [142, 160], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0A1407", fontFamily: FONT, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "50% 52%", transform: `scale(${z})` }}>
        <Img src={staticFile("avvento/casa/veduta.jpg")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
        <Bulbs t={t} />
        {Array.from({ length: 24 }, (_, i) => {
          const n = i + 1, d = DOORS[String(n)], a = 14 + i * 3.2;
          // ogni numero si accende quando tocca a lui; l'1 poi resta acceso e respira
          const k = interpolate(f, [a, a + 5, a + 16], [0, 1, 0], clamp);
          const one = n === 1 ? interpolate(f, [96, 112], [0, 1], clamp) * (0.8 + 0.2 * Math.sin((f - 96) * 0.28)) : 0;
          const g = Math.max(k, one);
          return g > 0.01 ? <Img key={n} src={staticFile(`avvento/casa/numero_${pad(n)}.png`)} style={{ position: "absolute", left: d.x, top: d.y, width: d.w, height: d.h, opacity: g, filter: `drop-shadow(0 0 ${d.h * 0.04}px rgba(149,255,0,0.95)) drop-shadow(0 0 ${d.h * 0.14}px rgba(149,255,0,0.8))` }} /> : null;
        })}
      </div>
      <Snow count={30} loop={8} seed="lancio" opacity={0.8} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,18,5,0.72) 0%, rgba(8,18,5,0.5) 17%, rgba(8,18,5,0) 26%, rgba(8,18,5,0) 74%, rgba(8,18,5,0.7) 84%, rgba(8,18,5,0.78) 100%)" }} />
      {/* titolo */}
      <div style={{ position: "absolute", left: 0, width: W, top: 262, display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${(1 - title) * -40}px) scale(${0.8 + 0.2 * title})`, opacity: c01(title * 1.5) }}>
        <div style={{ background: C.cream, color: C.green, fontWeight: 900, fontSize: 60, lineHeight: 1, letterSpacing: 1, padding: "20px 44px 22px", borderRadius: 999, whiteSpace: "nowrap" }}>CALENDARIO DELL'AVVENTO</div>
        <div style={{ color: C.azz, fontWeight: 800, fontSize: 46, lineHeight: 1, marginTop: 20, letterSpacing: 2 }}>1–24 dicembre</div>
      </div>
      {/* le due frasi sotto la casetta */}
      <div style={{ position: "absolute", left: 0, width: W, top: 1512, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 60, lineHeight: 1, opacity: l1, transform: `translateY(${(1 - l1) * 30}px)` }}>Ogni giorno si apre una casella</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 1592, textAlign: "center", color: C.azz, fontWeight: 800, fontSize: 46, lineHeight: 1, opacity: l2, transform: `translateY(${(1 - l2) * 30}px)` }}>Dentro c'è un regalo per la tua corsa</div>
    </AbsoluteFill>
  );
};

/* =====================================================================================================================
   POST FISSO (1080x1350): la casetta con tutte le caselle chiuse e solo il titolo
   ===================================================================================================================== */
export const AvventoPost: React.FC<{ v?: "a" | "b" | "c" }> = ({ v = "a" }) => {
  useBrandFonts();
  const PW = CASA.POST_W;
  // Ross 1/12: «non mi piace la scritta e deve esserci il logo» → logo ufficiale bianco (piatto, dritto, senza ombre) e tre proposte di titolo;
  // sul timpano della casetta c'è la data in rilievo al posto del logo. Tutto finisce almeno 70 px sopra la punta del tetto (y 410).
  const logo = (w: number, top: number) => <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: (PW - w) / 2, top, width: w, height: (w * 398) / 900 }} />;
  return (
    <AbsoluteFill style={{ background: "#0A1407", fontFamily: FONT }}>
      <Img src={staticFile("avvento/casa/casa_post.jpg")} style={{ position: "absolute", left: 0, top: 0, width: PW, height: CASA.POST_H }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,18,5,0.92) 0%, rgba(8,18,5,0.86) 24%, rgba(8,18,5,0) 37%)" }} />
      {/* neve che cade (riferimento natalizio): mai sopra logo, titolo e casetta (i fiocchi sui numeri li sporcano) */}
      <AbsoluteFill style={{ WebkitMaskImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1080 1350' preserveAspectRatio='none'><path fill-rule='evenodd' d='M0 0H1080V1350H0Z M220 30H860V370H220Z M495 370H565V402H495Z M150 690L540 400L930 690L885 690L895 1300L185 1300L195 690Z'/></svg>\")", maskImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1080 1350' preserveAspectRatio='none'><path fill-rule='evenodd' d='M0 0H1080V1350H0Z M220 30H860V370H220Z M495 370H565V402H495Z M150 690L540 400L930 690L885 690L895 1300L185 1300L195 690Z'/></svg>\")", WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}><Snow count={44} loop={8} seed="post" opacity={0.85} /></AbsoluteFill>
      {v === "a" ? (
        <>
          {/* A · come i caroselli: maiuscole e minuscole, la parola chiave in lime */}
          {/* Ross 1/12: scelta la A «con la scritta leggermente più in basso» (+26 px; il logo resta dov'è) */}
          {logo(190, 46)}
          <div style={{ position: "absolute", left: 0, width: PW, top: 176, textAlign: "center", color: C.cream, fontWeight: 800, fontSize: 68, lineHeight: 1 }}>Il calendario</div>
          <div style={{ position: "absolute", left: 0, width: PW, top: 240, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 116, lineHeight: 1, letterSpacing: -1 }}>dell'<span style={{ color: C.lime }}>Avvento</span></div>
        </>
      ) : v === "b" ? (
        <>
          {/* B · la pillola crema del video di lancio */}
          {logo(210, 52)}
          <div style={{ position: "absolute", left: 0, width: PW, top: 188, display: "flex", justifyContent: "center" }}>
            <div style={{ background: C.cream, color: C.green, fontWeight: 900, fontSize: 64, lineHeight: 1, letterSpacing: 1, padding: "26px 52px 28px", borderRadius: 999, whiteSpace: "nowrap" }}>CALENDARIO DELL'AVVENTO</div>
          </div>
        </>
      ) : (
        <>
          {/* C · il logo dentro il titolo: «Il calendario dell'Avvento di» + logo grande */}
          <div style={{ position: "absolute", left: 0, width: PW, top: 58, textAlign: "center", color: C.azz, fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: 10, paddingLeft: 10, boxSizing: "border-box" }}>IL CALENDARIO</div>
          <div style={{ position: "absolute", left: 0, width: PW, top: 104, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 104, lineHeight: 1, letterSpacing: -1 }}>dell'Avvento</div>
          <div style={{ position: "absolute", left: 0, width: PW, top: 226, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
            <div style={{ color: C.cream, fontWeight: 800, fontSize: 52, lineHeight: 1 }}>di</div>
            <Img src={staticFile("avvento/logo-bianco.png")} style={{ width: 262, height: (262 * 398) / 900 }} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
