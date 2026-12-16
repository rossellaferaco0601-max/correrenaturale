import React from "react";
import { AbsoluteFill, OffthreadVideo, useCurrentFrame, useVideoConfig, interpolate, Easing, staticFile } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N8 v4 (16/12) «la scheda del tutorial»: apertura a tutto schermo su verde scuro del brand. Il video VERO sta in una cornice di carta col nastro
   (uno spezzone dell'apertura rimpicciolito: serve quando l'inquadratura è un primo piano stretto e sul petto non c'è posto per il titolo),
   sotto il titolo tutto leggibile dal fotogramma 0 e l'indice 01 · 02 · 03 che si accende. A `open` la cornice si allarga fino a coincidere con il video.
   `eindex`: `clip` = spezzone che parte al secondo 0 dell'elemento; `cropH` = quanta altezza del fotogramma si vede nella cornice; `onAt`: una voce per numero. */
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);

export const EIndex: React.FC<P<"eindex">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const oF = Math.round(el.open * fps), k = interpolate(local, [oF, durF - 1], [0, 1], { ...CL, easing: Easing.bezier(0.65, 0, 0.3, 1) });
  if (k >= 1) return null; // ultimo fotogramma: la cornice coincide con il video vero, non si disegna più niente (16/12: restava la pagina verde per un fotogramma)
  const tk = interpolate(local, [oF, oF + 6], [1, 0], CL); // titolo e indice se ne vanno subito
  const cropH = el.cropH ?? 0.68, IW0 = el.w ?? 640, IH0 = IW0 * (H / W) * cropH, X0 = (W - IW0) / 2, Y0 = 70;
  const iw = IW0 + (W - IW0) * k, ih = IH0 + (H - IH0) * k, ix = X0 * (1 - k), iy = Y0 * (1 - k), s = iw / W;
  const TT = Y0 + IH0 + 54, fsA = Math.max(64, Math.min(104, Math.floor(880 / (el.a.length * 0.47)))), fsB = Math.max(64, Math.min(118, Math.floor((880 - 56) / (el.box.length * 0.47))));
  const fsS = el.sub ? Math.max(64, Math.min(72, Math.floor(880 / (el.sub.length * 0.46)))) : 0;
  const slots = el.slots ?? [];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: KIT.deep, backgroundImage: "radial-gradient(ellipse at 50% 30%, rgba(73,118,46,0.55) 0%, rgba(24,60,9,0) 70%)" }} />
      {/* punto di domanda a contorno, dietro al titolo */}
      <div style={{ position: "absolute", right: 60, top: TT - 60, fontFamily: SAIRA, fontWeight: 900, fontSize: 520, lineHeight: 1, color: "transparent", WebkitTextStroke: `4px rgba(212,255,186,0.16)`, opacity: tk }}>?</div>
      {/* titolo: tutto leggibile dal fotogramma 0 */}
      <div style={{ position: "absolute", left: 96, top: TT, width: 900, opacity: tk }}>
        {el.kicker ? <div style={{ position: "absolute", right: 30, top: -64, fontFamily: HAND, fontSize: 64, color: KIT.mint, transform: "rotate(-5deg)", whiteSpace: "nowrap" }}>{el.kicker}</div> : null}
        <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsA, lineHeight: 1.06, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.a}</div>
        <div style={{ display: "inline-block", backgroundColor: KIT.mint, padding: "0 26px 8px 26px", marginTop: 8, marginLeft: -6, transform: "rotate(-1.2deg)", fontFamily: SAIRA, fontWeight: 900, fontSize: fsB, lineHeight: 1.1, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div>
        {el.sub ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: fsS, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap", marginTop: 16 }}>{el.sub}</div> : null}
        {/* indice: i numeri si accendono uno alla volta */}
        {slots.length ? (
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
            {slots.map((n, i) => {
              const l = local - cueF(el, i, fps, 1.2 + i * 0.4), a = interpolate(l, [0, 10], [0, 1], { ...CL, easing: EX });
              return (
                <React.Fragment key={i}>
                  <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 72, lineHeight: 1, color: a > 0.5 ? KIT.mint : "transparent", WebkitTextStroke: `3px ${KIT.mint}`, transform: `scale(${(1 + (1 - a) * 0.0 + Math.sin(Math.min(1, Math.max(0, l / 12)) * Math.PI) * 0.16).toFixed(3)})` }}>{n}</div>
                  <div style={{ width: 150, height: 6, borderRadius: 3, backgroundColor: "rgba(212,255,186,0.35)", overflow: "hidden" }}><div style={{ width: `${(a * 100).toFixed(1)}%`, height: "100%", backgroundColor: KIT.mint }} /></div>
                </React.Fragment>
              );
            })}
          </div>
        ) : null}
      </div>
      {/* cornice di carta + nastro */}
      <div style={{ position: "absolute", left: ix - 16 * (1 - k), top: iy - 16 * (1 - k), width: iw + 32 * (1 - k), height: ih + 32 * (1 - k), backgroundColor: KIT.paper, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", transform: `rotate(${(-1.4 * (1 - k)).toFixed(2)}deg)` }}>
        <div style={{ position: "absolute", left: 16 * (1 - k), top: 16 * (1 - k), width: iw, height: ih, overflow: "hidden", backgroundColor: "#000" }}>
          <OffthreadVideo muted src={staticFile(el.clip)} style={{ position: "absolute", left: 0, top: 0, width: W * s, height: H * s, filter: GRADE }} />
        </div>
        <div style={{ position: "absolute", right: 60, top: -26, width: 190, height: 50, transform: "rotate(4deg)", backgroundColor: "rgba(212,255,186,0.9)", boxShadow: "0 2px 6px rgba(0,0,0,0.3)", opacity: 1 - k * 3 }} />
      </div>
    </AbsoluteFill>
  );
};
