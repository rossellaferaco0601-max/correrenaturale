import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadHand } from "@remotion/google-fonts/NothingYouCouldDo";
import { W, H } from "./types";
import { GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { Doodle } from "./doodles";

/* Apertura «adesivo su carta» (Ross 15/12 sera, su M2 v3: «non mi piace come compare il titolo, troppo poco leggibile e scompare subito…
   deve esserci qualcosa di identitario, che attiri l'attenzione e faccia fermare lo spettatore»). Viene dal restyling del brand di
   novembre 2026 («nati per correre», mood «i miei appunti»): fondo di carta, muro di parole giganti grigie, persona ritagliata come un
   adesivo con il bordo bianco, titolo in Saira Condensed nero con la parola chiave nel riquadro verde #49762E, riga scritta a mano.
   Lo schema «testa ritagliata come adesivo su fondo a trama» è anche nella prima bacheca Pinterest di Ross (schema 6).
   · il titolo sta su un cartoncino chiaro SOTTO il mento ed è leggibile dal fotogramma 0 (niente lettere che arrivano una alla volta:
     il fotogramma 0 è anche l'anteprima nel feed); si muovono solo la freccia, la sottolineatura, il muro di parole e Daniele;
   · la carta resta `paper` secondi, poi si sfila verso l'alto con il bordo verde e sotto c'è il video vero (lo scontorno è nella stessa
     posizione: Daniele non si muove, cambia solo quello che ha dietro); il cartoncino del titolo resta fino alla fine dell'elemento. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadHand("normal", { weights: ["400"], subsets: ["latin"] });

export const KIT = { green: "#49762E", ink: "#181F22", deep: "#183C09", mint: "#D4FFBA", sky: "#E8F8FE", paper: "#F3F3F0" };
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const STICK = "drop-shadow(10px 0 0 #fff) drop-shadow(-10px 0 0 #fff) drop-shadow(0 10px 0 #fff) drop-shadow(0 -10px 0 #fff) drop-shadow(0 18px 20px rgba(24,31,34,0.3))";

/** tratto a mano che si disegna (sottolineatura a due passate) */
const Under: React.FC<{ w: number; k: number }> = ({ w, k }) => {
  const d = `M4 14 C ${w * 0.25} 4, ${w * 0.6} 6, ${w - 6} 10 C ${w * 0.7} 14, ${w * 0.4} 16, ${w * 0.12} 24`, len = w * 2.05;
  return (
    <svg width={w} height={30} viewBox={`0 0 ${w} 30`} style={{ position: "absolute", left: 0, bottom: -20, overflow: "visible" }}>
      <path d={d} fill="none" stroke={KIT.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
    </svg>
  );
};
/** freccia a mano, curva, che si disegna verso il basso a destra */
const Arrow: React.FC<{ k: number }> = ({ k }) => (
  <svg width={110} height={70} viewBox="0 0 110 70" style={{ overflow: "visible" }}>
    <path d="M4 12 C 40 2, 78 14, 92 50" fill="none" stroke={KIT.ink} strokeWidth={5} strokeLinecap="round" strokeDasharray={120} strokeDashoffset={120 * (1 - Math.min(1, k * 1.4))} />
    <path d="M72 44 L 93 54 L 100 30" fill="none" stroke={KIT.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - Math.max(0, Math.min(1, (k - 0.6) * 2.5)))} />
  </svg>
);

/** cartoncino del titolo (usato da `ehook` e dalla scheda a tutto schermo `eboard`): leggibile dal fotogramma 0, esce negli ultimi 9 fotogrammi */
export type HookCardP = { y: number; kicker?: string; title?: string; box: string; sub?: string; sub2?: string; under?: string; max?: number; subMax?: number };
export const HookCard: React.FC<{ el: HookCardP; local: number; durF: number }> = ({ el, local, durF }) => {
  const fsT = el.max ?? 104, fsS = el.subMax ?? 66, fsK = 64, set = interpolate(local, [0, 14], [1.035, 1], { ...CL, easing: EX });
  const out = interpolate(local, [durF - 9, durF], [0, 1], CL), bx = 1, uk = interpolate(local, [16, 32], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), ak = interpolate(local, [6, 22], [0, 1], CL);
  const subW = el.sub ? el.sub.split(" ") : [];
  if (local >= durF) return null;
  return (
    <div style={{ position: "absolute", left: 108, width: 864, top: H * el.y, transform: `rotate(-1.3deg) scale(${set.toFixed(4)}) translateY(${(out * 40).toFixed(1)}px)`, opacity: 1 - out, transformOrigin: "50% 50%" }}>
        <div style={{ position: "relative", backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", borderRadius: 10, boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 20px 44px rgba(0,0,0,0.42)", padding: "16px 34px 30px 34px", textAlign: "center" }}>
          {/* nastro adesivo in alto */}
          <div style={{ position: "absolute", left: "50%", top: -22, width: 170, height: 44, marginLeft: -85, transform: "rotate(2.4deg)", backgroundColor: "rgba(212,255,186,0.86)", boxShadow: "0 2px 6px rgba(0,0,0,0.18)" }} />
          {el.kicker ? (
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 14, height: fsK * 1.16, marginTop: 8 }}>
              <div style={{ fontFamily: HAND, fontSize: fsK, lineHeight: 1.1, color: KIT.green, WebkitTextStroke: `1.6px ${KIT.green}`, transform: "rotate(-2.5deg)", whiteSpace: "nowrap" }}>{el.kicker}</div>
              <div style={{ marginBottom: -18 }}><Arrow k={ak} /></div>
            </div>
          ) : null}
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsT, lineHeight: 1.08, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", marginTop: 4 }}>
            {el.title ? <span>{el.title} </span> : null}
            <span style={{ position: "relative", display: "inline-block", padding: "0 16px", marginLeft: 4 }}>
              <span style={{ position: "absolute", left: 0, top: "7%", bottom: "5%", width: `${(bx * 100).toFixed(1)}%`, backgroundColor: KIT.green, transform: "rotate(-1deg)" }} />
              <span style={{ position: "relative", color: bx > 0.5 ? "#fff" : KIT.ink }}>{el.box}</span>
            </span>
          </div>
          {el.sub ? (
            <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: fsS, lineHeight: 1.12, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", marginTop: 6 }}>
              {subW.map((wd, i) => (
                <span key={i} style={{ position: "relative", display: "inline-block", marginRight: i < subW.length - 1 ? fsS * 0.24 : 0, color: wd === el.under ? KIT.green : KIT.ink }}>
                  {wd}
                  {wd === el.under ? <Under w={fsS * 0.46 * wd.length} k={uk} /> : null}
                </span>
              ))}
            </div>
          ) : null}
          {el.sub2 ? (
            <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: fsS, lineHeight: 1.12, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", marginTop: 2 }}>
              {el.sub2.split(" ").map((wd, i, arr) => (
                <span key={i} style={{ position: "relative", display: "inline-block", marginRight: i < arr.length - 1 ? fsS * 0.24 : 0, color: wd === el.under ? KIT.green : KIT.ink }}>
                  {wd}
                  {wd === el.under ? <Under w={fsS * 0.46 * wd.length} k={uk} /> : null}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
  );
};

export const EHook: React.FC<P<"ehook">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const pF = Math.round(el.paper * fps), WIPE = 17, wk = interpolate(local, [pF, pF + WIPE], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.2, 1) });
  // bordo della carta che sale: linea inclinata (a destra più alta di 190 px)
  const yL = (1 - wk) * (H + 260) - 40, yR = yL - 190, onPaper = wk < 1;
  const clip = `polygon(0px -40px, ${W}px -40px, ${W}px ${yR.toFixed(1)}px, 0px ${yL.toFixed(1)}px)`;
  const band = (a: number, b: number) => `polygon(0px ${(yL + a).toFixed(1)}px, ${W}px ${(yR + a).toFixed(1)}px, ${W}px ${(yR + b).toFixed(1)}px, 0px ${(yL + b).toFixed(1)}px)`;
  const wfs = el.wallSize ?? 236, rowH = wfs * 0.9, rows = Math.ceil(H / rowH) + 1;
  const green = el.tone === "green";
  return (
    <AbsoluteFill>
      {onPaper ? (
        <>
          <AbsoluteFill style={{ clipPath: clip, backgroundColor: green ? KIT.green : KIT.paper, overflow: "hidden" }}>
            <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", opacity: green ? 0.55 : 0.9, mixBlendMode: green ? "multiply" : "normal" }} />
            {Array.from({ length: rows }, (_, i) => {
              const dir = i % 2 === 0 ? -1 : 1, txt = el.wall[i % el.wall.length], shift = (dir < 0 ? -local * 2.2 : -900 + local * 2.2) - (i % 3) * 140;
              return (
                <div key={i} style={{ position: "absolute", left: 0, top: i * rowH - 46, height: rowH, whiteSpace: "nowrap", transform: `translateX(${shift.toFixed(1)}px)`, fontFamily: SAIRA, fontWeight: 900, fontSize: wfs, lineHeight: `${rowH}px`, color: green ? "rgba(212,255,186,0.2)" : "rgba(24,31,34,0.115)", textTransform: "uppercase", letterSpacing: -2 }}>
                  {Array.from({ length: 8 }, (_, j) => <span key={j} style={{ marginRight: wfs * 0.2 }}>{txt}</span>)}
                </div>
              );
            })}
            {/* variante «a confronto» (M4): metà sinistra scura e metà destra di carta, taglio in diagonale, una parola e un numero per lato */}
            {el.split ? [0, 1].map((sd) => (
              <AbsoluteFill key={sd} style={{ clipPath: sd === 0 ? `polygon(0px 0px, ${W / 2 + 90}px 0px, ${W / 2 - 90}px ${H}px, 0px ${H}px)` : `polygon(${W / 2 + 90}px 0px, ${W}px 0px, ${W}px ${H}px, ${W / 2 - 90}px ${H}px)`, backgroundColor: sd === 0 ? KIT.ink : KIT.paper, overflow: "hidden" }}>
                <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", opacity: sd === 0 ? 0.35 : 0.9, mixBlendMode: sd === 0 ? "multiply" : "normal" }} />
                {Array.from({ length: rows }, (_, i) => (
                  <div key={i} style={{ position: "absolute", left: 0, top: i * rowH - 46, height: rowH, whiteSpace: "nowrap", transform: `translateX(${((i % 2 === 0 ? -local * 2.2 : -900 + local * 2.2) - (i % 3) * 140).toFixed(1)}px)`, fontFamily: SAIRA, fontWeight: 900, fontSize: wfs, lineHeight: `${rowH}px`, color: sd === 0 ? "rgba(212,255,186,0.16)" : "rgba(24,31,34,0.115)", textTransform: "uppercase", letterSpacing: -2 }}>
                    {Array.from({ length: 8 }, (_, j) => <span key={j} style={{ marginRight: wfs * 0.2 }}>{el.split![sd]}</span>)}
                  </div>
                ))}
                <div style={{ position: "absolute", ...(sd === 0 ? { left: 40 } : { right: 34 }), top: 30, fontFamily: SAIRA, fontWeight: 900, fontSize: 430, lineHeight: 1, color: sd === 0 ? KIT.mint : KIT.green, textShadow: sd === 0 ? `12px 10px 0 ${KIT.green}` : `12px 10px 0 ${KIT.mint}`, transform: `rotate(${sd === 0 ? -5 : 5}deg) scale(${interpolate(local, [0, 16], [1.1, 1], { ...CL, easing: EX }).toFixed(4)})` }}>{sd + 1}</div>
              </AbsoluteFill>
            )) : null}
            {/* variante «quaderno» (M6): carta a quadretti, numero gigante a destra e disegni a matita a sinistra, tutto DIETRO Daniele */}
            {el.grid ? <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(73,118,46,0.16) 3px, transparent 3px), linear-gradient(90deg, rgba(73,118,46,0.16) 3px, transparent 3px)", backgroundSize: "72px 72px", backgroundPosition: "18px 30px" }} /> : null}
            {el.num ? (
              <div style={{ position: "absolute", left: 742, top: -10, fontFamily: SAIRA, fontWeight: 900, fontSize: 640, lineHeight: 1, color: KIT.green, textShadow: `16px 14px 0 ${KIT.mint}`, transform: `rotate(5deg) scale(${interpolate(local, [0, 16], [1.1, 1], { ...CL, easing: EX }).toFixed(4)})`, transformOrigin: "50% 60%" }}>{el.num}</div>
            ) : null}
            {(el.stickers ?? []).map((k, i) => {
              const pos = [[44, 96, -9], [118, 326, 7], [36, 548, -5]][i % 3], wob = Math.sin((local + i * 11) / 13) * 2.2;
              return (
                <div key={i} style={{ position: "absolute", left: pos[0], top: pos[1], transform: `rotate(${(pos[2] + wob).toFixed(2)}deg)` }}>
                  <Doodle kind={k} size={200} flap={k === "butterfly" ? Math.max(0, Math.sin(local / 4.5)) * 0.5 : 0} />
                </div>
              );
            })}
            <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0) 45%, rgba(24,31,34,0.1) 100%)" }} />
          </AbsoluteFill>
          {/* mentre la carta si sfila: fascia verde DIETRO Daniele (scontorno senza bordo sopra la fascia: davanti al volto non passa niente) */}
          {wk > 0 ? (
            <>
              <AbsoluteFill style={{ clipPath: band(0, 30), backgroundColor: green ? KIT.mint : KIT.green }} />
              <AbsoluteFill style={{ clipPath: band(30, 42), backgroundColor: green ? "#fff" : KIT.mint }} />
              <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
                <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
              </Sequence>
            </>
          ) : null}
          <AbsoluteFill style={{ clipPath: clip }}>
            <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
              <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: `${GRADE} ${STICK}` }} />
            </Sequence>
          </AbsoluteFill>
        </>
      ) : null}
      <HookCard el={el} local={local} durF={durF} />
    </AbsoluteFill>
  );
};
