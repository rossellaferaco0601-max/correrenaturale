import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { AV, GIFT_BOX, Bow, Snow, Spark, useBrandFonts } from "./Avvento";

/* Calendario dell'Avvento · tre direzioni grafiche alternative (bozze FISSE, 1/12: a Ross la prima versione non è piaciuta).
   Ogni bozza mostra le due schermate: `cal` = il calendario completo, `day` = la casella del giorno con il riquadro vuoto del regalo
   (stesse coordinate: x 90-990, y 620-1480). Stili:  carta = cartoncino chiaro con finestrelle di carta;  notte = notte d'inverno con le
   lucine;  pettorale = ogni casella è un pettorale da gara (tema corsa).  Composizioni: Avvento-idea-<stile>-<cal|day>. */

const C = { green: "#49762E", deep: "#2B4A1A", night: "#0E1A09", azz: "#B8D7EA", cream: "#F4F1E5", lime: "#95FF00", white: "#FFFFFF", ink: "#0B0F0A" };
const FONT = "BlinkerCN, sans-serif";
const B = GIFT_BOX;
export type IdeaStyle = "carta" | "notte" | "pettorale";
const Logo: React.FC<{ light?: boolean }> = ({ light }) => <Img src={staticFile(`avvento/${light ? "logo-verde-nero" : "logo-bianco"}.png`)} style={{ position: "absolute", left: (AV.W - 158) / 2, top: 256, width: 158, height: 70 }} />;
const grid = (cs: number, gx: number, gy: number, top: number) => { const x0 = (AV.W - (4 * cs + 3 * gx)) / 2; return Array.from({ length: 24 }).map((_, i) => ({ n: i + 1, x: x0 + (i % 4) * (cs + gx), y: top + Math.floor(i / 4) * (cs * 1 + gy) })); };

/* ---------- 1 · CARTA: fondo crema, finestrelle di cartoncino con il tratteggio del taglio, timbro verde ---------- */
const Carta: React.FC<{ mode: "cal" | "day"; n: number }> = ({ mode, n }) => {
  return (
    <AbsoluteFill style={{ background: C.cream, fontFamily: FONT }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(73,118,46,0.10) 2px, transparent 2.5px)", backgroundSize: "34px 34px" }} />
      {([[150, 470, 34], [930, 540, 26], [70, 1560, 28], [1010, 1540, 34], [90, 300, 26], [990, 320, 30], [200, 1760, 30], [880, 1790, 26], [540, 1840, 22]] as const).map(([x, y, s], i) => <Spark key={i} x={x} y={y} size={s} color={i % 2 ? C.green : "#7FBF1F"} />)}
      <Logo light />
      {mode === "cal" ? (
        <>
          <div style={{ position: "absolute", left: 0, width: AV.W, top: 350, textAlign: "center", color: C.green, fontWeight: 900, fontSize: 70, lineHeight: 1, letterSpacing: 1 }}>CALENDARIO<br />DELL'AVVENTO</div>
          <div style={{ position: "absolute", left: 0, width: AV.W, top: 502, display: "flex", justifyContent: "center" }}><div style={{ background: C.green, color: C.cream, fontWeight: 800, fontSize: 36, letterSpacing: 4, padding: "8px 26px 10px", borderRadius: 999 }}>1–24 DICEMBRE</div></div>
          {grid(150, 22, -2, 590).map(({ n: k, x, y }) => {
            const full = [4, 7, 11, 14, 18, 21].includes(k), open = k === 1;
            return (
              <div key={k} style={{ position: "absolute", left: x, top: y + (Math.floor((k - 1) / 4)) * 2, width: 150, height: 136, transform: open ? "rotate(-5deg) scale(1.08)" : undefined, zIndex: open ? 3 : 1 }}>
                <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: open ? C.lime : full ? C.green : C.white, boxShadow: "0 6px 0 rgba(73,118,46,0.18)" }} />
                <div style={{ position: "absolute", inset: 9, borderRadius: 12, border: `3px dashed ${open ? "rgba(11,15,10,0.5)" : full ? "rgba(244,241,229,0.6)" : "rgba(73,118,46,0.45)"}` }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: open ? C.ink : full ? C.cream : C.green, fontWeight: 900, fontSize: 74, lineHeight: 1, paddingBottom: 6 }}>{k}</div>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 0, width: AV.W, top: 1530, textAlign: "center", color: C.green, fontWeight: 800, fontSize: 52 }}>Ogni giorno si apre una casella</div>
          <div style={{ position: "absolute", left: 0, width: AV.W, top: 1596, textAlign: "center", color: C.ink, fontWeight: 600, fontSize: 44, opacity: 0.75 }}>Dentro c'è un regalo per la tua corsa</div>
        </>
      ) : (
        <>
          <div style={{ position: "absolute", left: (AV.W - 236) / 2, top: 352, width: 236, height: 236, borderRadius: "50%", background: C.green, border: `6px dashed ${C.cream}`, boxSizing: "border-box", outline: `8px solid ${C.green}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ color: C.lime, fontWeight: 800, fontSize: 26, letterSpacing: 6, lineHeight: 1, marginTop: 6 }}>CASELLA</div>
            <div style={{ color: C.cream, fontWeight: 900, fontSize: 150, lineHeight: 0.92 }}>{n}</div>
          </div>
          <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, borderRadius: 40, background: C.white, boxShadow: "0 10px 0 rgba(73,118,46,0.2)" }}>
            <div style={{ position: "absolute", inset: 18, borderRadius: 28, border: `4px dashed rgba(73,118,46,0.5)` }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 46, display: "flex", justifyContent: "center" }}><div style={{ background: C.green, color: C.cream, fontWeight: 800, fontSize: 38, letterSpacing: 6, padding: "10px 30px 12px", borderRadius: 999 }}>IL REGALO DI OGGI</div></div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 2 · NOTTE: verde scurissimo, filo di lucine, numeri luminosi ---------- */
const Lights: React.FC<{ y: number; sag: number; seed: string }> = ({ y, sag, seed }) => (
  <svg width={AV.W} height={220} style={{ position: "absolute", left: 0, top: y, overflow: "visible" }}>
    <path d={`M-20 0 Q${AV.W / 2} ${sag * 2} ${AV.W + 20} 0`} stroke="rgba(244,241,229,0.55)" strokeWidth={4} fill="none" />
    {Array.from({ length: 11 }).map((_, i) => { const u = (i + 0.5) / 11, x = u * AV.W, yy = 4 * sag * u * (1 - u) * 1 + 0, col = [C.cream, C.lime, C.azz][i % 3]; return <g key={i}><circle cx={x} cy={yy + 20} r={34} fill={col} opacity={0.22 + 0.1 * random(`${seed}${i}`)} /><ellipse cx={x} cy={yy + 20} rx={11} ry={15} fill={col} /></g>; })}
  </svg>
);
const Notte: React.FC<{ mode: "cal" | "day"; n: number }> = ({ mode, n }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.night} 0%, #17300F 55%, #224618 100%)`, fontFamily: FONT }}>
    {Array.from({ length: 16 }).map((_, i) => { const r = (k: string) => random(`bk${i}${k}`), s = 60 + r("s") * 150; return <div key={i} style={{ position: "absolute", left: r("x") * AV.W - s / 2, top: r("y") * AV.H - s / 2, width: s, height: s, borderRadius: "50%", background: [C.lime, C.cream, C.azz][i % 3], opacity: 0.05 + r("o") * 0.06 }} />; })}
    <Snow count={30} loop={8} seed="idea" opacity={0.8} />
    <Lights y={120} sag={46} seed="a" />
    <Logo />
    {mode === "cal" ? (
      <>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 352, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 68, lineHeight: 1.0 }}>CALENDARIO <span style={{ color: C.lime }}>DELL'AVVENTO</span></div>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 432, textAlign: "center", color: C.azz, fontWeight: 600, fontSize: 42, letterSpacing: 6 }}>1–24 DICEMBRE</div>
        {grid(176, 26, -18, 520).map(({ n: k, x, y }) => {
          const on = k === 1;
          return (
            <div key={k} style={{ position: "absolute", left: x, top: y, width: 176, height: 144, borderRadius: 26, background: on ? C.lime : "rgba(244,241,229,0.07)", border: on ? "none" : "3px solid rgba(244,241,229,0.4)", boxSizing: "border-box", boxShadow: on ? "0 0 60px 14px rgba(149,255,0,0.55)" : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ color: on ? C.night : C.cream, fontWeight: 900, fontSize: 84, lineHeight: 1, paddingBottom: 6 }}>{k}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 1530, textAlign: "center", color: C.cream, fontWeight: 800, fontSize: 52 }}>Ogni giorno si apre una casella</div>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 1596, textAlign: "center", color: C.azz, fontWeight: 600, fontSize: 44 }}>Dentro c'è un regalo per la tua corsa</div>
      </>
    ) : (
      <>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 348, textAlign: "center", color: C.lime, fontWeight: 800, fontSize: 40, letterSpacing: 14, paddingLeft: 14, boxSizing: "border-box" }}>CASELLA</div>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 334, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 290, lineHeight: 1, textShadow: "0 0 50px rgba(149,255,0,0.55)" }}>{n}</div>
        <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, borderRadius: 48, background: C.cream, border: `6px solid ${C.lime}`, boxSizing: "border-box", boxShadow: "0 0 70px 6px rgba(149,255,0,0.35)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 44, textAlign: "center", color: C.green, fontWeight: 800, fontSize: 38, letterSpacing: 8 }}>IL REGALO DI OGGI</div>
          <div style={{ position: "absolute", right: 40, top: -36 }}><Bow size={120} knot={C.night} /></div>
        </div>
      </>
    )}
  </AbsoluteFill>
);

/* ---------- 3 · PETTORALE: ogni casella è un pettorale da gara appuntato, con il percorso tratteggiato dietro ---------- */
const Bib: React.FC<{ n: number; w: number; h: number; rot?: number; on?: boolean; band?: string }> = ({ n, w, h, rot = 0, on, band = "AVVENTO" }) => (
  <div style={{ width: w, height: h, borderRadius: w * 0.07, background: on ? C.lime : C.cream, transform: `rotate(${rot}deg)`, position: "relative", overflow: "hidden", boxShadow: "0 6px 0 rgba(0,0,0,0.18)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.2, background: on ? C.ink : C.green, color: on ? C.lime : C.cream, fontWeight: 800, fontSize: h * 0.115, letterSpacing: w * 0.02, whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", paddingLeft: w * 0.02 }}>{band}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.2, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", color: C.ink, fontWeight: 900, fontSize: h * 0.72, lineHeight: 1, paddingBottom: h * 0.04 }}>{n}</div>
    {[[0.07, 0.3], [0.93, 0.3], [0.07, 0.9], [0.93, 0.9]].map(([u, v], i) => <div key={i} style={{ position: "absolute", left: w * u - w * 0.028, top: h * v - w * 0.028, width: w * 0.056, height: w * 0.056, borderRadius: "50%", background: on ? C.ink : C.green, opacity: 0.85 }} />)}
  </div>
);
const Pettorale: React.FC<{ mode: "cal" | "day"; n: number }> = ({ mode, n }) => (
  <AbsoluteFill style={{ background: C.green, fontFamily: FONT }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.14) 100%)" }} />
    <Snow count={30} loop={8} seed="idea3" opacity={0.75} />
    <Logo />
    {mode === "cal" ? (
      <>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 350, textAlign: "center", color: C.cream, fontWeight: 900, fontSize: 68, lineHeight: 1 }}>CALENDARIO <span style={{ color: C.lime }}>DELL'AVVENTO</span></div>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 430, textAlign: "center", color: C.azz, fontWeight: 800, fontSize: 40, letterSpacing: 4 }}>24 TAPPE · 1–24 DICEMBRE</div>
        {/* il percorso: da una casella all'altra, a serpentina */}
        <svg width={AV.W} height={AV.H} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={Array.from({ length: 6 }).map((_, r) => { const y = 520 + r * 160 + 66, a = 150, b = 930; return `${r === 0 ? "M" : "L"}${r % 2 ? b : a} ${y} L${r % 2 ? a : b} ${y}`; }).join(" ")} stroke="rgba(244,241,229,0.55)" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" fill="none" />
        </svg>
        {grid(196, 22, -36, 520).map(({ n: k, x, y }) => {
          return <div key={k} style={{ position: "absolute", left: x, top: y }}><Bib n={k} w={196} h={132} rot={(random(`rot${k}`) - 0.5) * 5} on={k === 1} band={k === 24 ? "ARRIVO" : k === 1 ? "PARTENZA" : "AVVENTO"} /></div>;
        })}
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 1530, textAlign: "center", color: C.cream, fontWeight: 800, fontSize: 52 }}>Ogni giorno si apre una casella</div>
        <div style={{ position: "absolute", left: 0, width: AV.W, top: 1596, textAlign: "center", color: C.azz, fontWeight: 600, fontSize: 44 }}>Dentro c'è un regalo per la tua corsa</div>
      </>
    ) : (
      <>
        <div style={{ position: "absolute", left: (AV.W - 400) / 2, top: 346 }}><Bib n={n} w={400} h={250} rot={-2} band="CASELLA" /></div>
        <div style={{ position: "absolute", left: B.x, top: B.y, width: B.w, height: B.h, borderRadius: 44, background: C.cream, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 112, background: C.ink, display: "flex", alignItems: "center", justifyContent: "center", color: C.lime, fontWeight: 800, fontSize: 42, letterSpacing: 8 }}>IL REGALO DI OGGI</div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 126, borderTop: `5px dashed rgba(73,118,46,0.45)` }} />
        </div>
      </>
    )}
  </AbsoluteFill>
);

export const AvventoIdea: React.FC<{ style: IdeaStyle; mode: "cal" | "day"; n?: number }> = ({ style, mode, n = 7 }) => {
  useBrandFonts();
  return style === "carta" ? <Carta mode={mode} n={n} /> : style === "notte" ? <Notte mode={mode} n={n} /> : <Pettorale mode={mode} n={n} />;
};
