import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* P2 v4 (16/12) «il germoglio»: apertura nuova per il reel del BDNF, «il fertilizzante del cervello».
   `esprout` = cartello del titolo leggibile dal fotogramma 0, con un germoglio che cresce e si ramifica come un neurone (linee e nodi, niente cartone animato):
   continua a mettere rami per tutta la durata, così il cartello non è mai fermo. */
const SAIRA = "'Saira Condensed', sans-serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));

type Seg = { x1: number; y1: number; x2: number; y2: number; d: number; t0: number; leaf: boolean };
// pianta-neurone: rami che si biforcano, sempre gli stessi (nessun numero a caso nel render)
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TREE: Seg[] = (() => {
  const out: Seg[] = [];
  const go = (x: number, y: number, ang: number, len: number, d: number, t0: number, id: number) => {
    const x2 = x + Math.sin(ang) * len, y2 = y - Math.cos(ang) * len, last = d >= 4 || len < 20;
    out.push({ x1: x, y1: y, x2, y2, d, t0, leaf: last });
    if (last) return;
    const n = d === 0 ? 2 : rnd(id) > 0.35 ? 2 : 3;
    for (let k = 0; k < n; k++) {
      const spread = (k - (n - 1) / 2) * (0.62 + rnd(id * 7 + k) * 0.3) + (rnd(id * 13 + k) - 0.5) * 0.25;
      go(x2, y2, ang * 0.55 + spread, len * (0.66 + rnd(id * 3 + k) * 0.16), d + 1, t0 + 1 + rnd(id * 5 + k) * 0.5, id * 3 + k + 1);
    }
  };
  go(0, 0, 0.06, 86, 0, 0, 1);
  return out;
})();
const TMAX = Math.max(...TREE.map((s) => s.t0)) + 1;

export const ESprout: React.FC<P<"esprout">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  // la pianta parte già con il fusto e i primi rami e arriva in cima poco prima che il cartello esca
  const g = interpolate(local, [0, durF - 14], [1.7, TMAX], { ...CL, easing: Easing.out(Easing.quad) });
  const tw = CW - 250 - 60, sway = Math.sin(t * 1.3) * 1.6;
  return (
    <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, backgroundColor: KIT.deep, border: "2px solid rgba(212,255,186,0.3)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.3)", overflow: "hidden", opacity: 1 - outK, transform: `translateY(${(outK * 60).toFixed(1)}px) scale(${interpolate(local, [0, 9], [1.03, 1], { ...CL, easing: EX }).toFixed(4)})` }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "soft-light", opacity: 0.45 }} />
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "26px 34px 30px 26px" }}>
        <svg width={236} height={280} viewBox="-118 -262 236 280" style={{ flex: "0 0 auto", overflow: "visible" }}>
          {/* la terra */}
          <path d="M-96 8 Q0 -6 96 8" fill="none" stroke={KIT.mint} strokeWidth={5} strokeLinecap="round" opacity={0.75} />
          <g transform={`rotate(${sway.toFixed(2)})`}>
            {TREE.map((s, i) => {
              const p = Math.max(0, Math.min(1, g - s.t0)); if (p <= 0) return null;
              const x = s.x1 + (s.x2 - s.x1) * p, y = s.y1 + (s.y2 - s.y1) * p;
              return (
                <g key={i}>
                  <line x1={s.x1} y1={s.y1} x2={x} y2={y} stroke={KIT.mint} strokeWidth={Math.max(2.2, 7 - s.d * 1.3)} strokeLinecap="round" />
                  {p >= 1 ? <circle cx={s.x2} cy={s.y2} r={s.leaf ? 6.5 + 1.2 * Math.sin(t * 3 + i) : 3.6} fill={s.leaf ? "#95FF00" : KIT.mint} /> : null}
                </g>
              );
            })}
          </g>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
          {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, tw, 96), lineHeight: 1.05, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>)}
          {el.box ? <div style={{ marginTop: 6, backgroundColor: KIT.mint, color: KIT.ink, padding: "0 18px 6px 18px", borderRadius: 12, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, tw - 36, 104), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div> : null}
        </div>
      </div>
    </div>
  );
};
