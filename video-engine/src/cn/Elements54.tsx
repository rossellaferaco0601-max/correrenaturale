import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { BRAND, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · seconda metà del video (K12): grafiche «a lato» per le riprese a FIGURA INTERA (Daniele cammina e corre all'indietro, senza
   parlare in camera). Qui la grafica non può stare al centro, perché coprirebbe proprio il gesto: il ritaglio verticale tiene Daniele nel
   terzo destro e la grafica sta in colonna a sinistra, allineata al bordo.
   `sidelist` = riga piccola + elenco con le caselle: ogni riga entra sulla sua parola (cue 0, 1, …), la spunta si disegna, la riga appena
   detta è lime. `sidesteps` = riga piccola e scritta (cue 0), tre gradini che salgono uno dopo l'altro, poi la riga lime (cue 1). */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 60, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 54), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(5, fs * 0.06)), whiteSpace: "nowrap" });
const SHADOW = "drop-shadow(0 6px 8px rgba(0,0,0,0.6))";

export const SideList: React.FC<P<"sidelist">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const X = el.x ?? 54, TW = el.w ?? 590, BX = 62, fs = Math.min(...el.items.map((t) => fit(t, TW, 78))), RH = fs + 32;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.4 + i * 1.3)), cur = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1);
  return (
    <div style={{ position: "absolute", left: X, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.small ? <div style={{ ...SMALL(serif), marginBottom: 16, opacity: clamp01(local / 4), transform: `translateX(${(1 - clamp01(local / 6)) * -24}px)` }}>{el.small}</div> : null}
      {el.items.map((t, i) => {
        const l = ls[i];
        if (l < 0) return <div key={i} style={{ height: RH }} />;
        const s = spring({ frame: l, fps, config: { damping: 14, stiffness: 200, mass: 0.7 } }), ck = interpolate(l, [3, 11], [0, 1], CL), on = i === cur;
        return (
          <div key={i} style={{ height: RH, display: "flex", alignItems: "center", gap: 18, opacity: clamp01(l / 3), transform: `translateX(${(1 - s) * -70}px)` }}>
            <svg width={BX} height={BX} viewBox="0 0 62 62" style={{ flexShrink: 0, overflow: "visible", filter: SHADOW }}>
              <rect x={4} y={4} width={54} height={54} rx={14} fill={on ? BRAND.lime : CREAM} stroke={INK} strokeWidth={6} />
              <path d="M17 32 L27 42 L46 20" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={48} strokeDashoffset={48 * (1 - ck)} />
            </svg>
            <div style={BIG(fs, on)}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

export const SideSteps: React.FC<P<"sidesteps">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const X = el.x ?? 54, TW = el.w ?? 590, l0 = local - cueF(el, 0, fps, 0.5), l1 = local - cueF(el, 1, fps, 2.6), fb = fit(el.big, TW, 96), ft = fit(el.tail, TW, 76);
  const SW = 104, GAP = 14, HS = [48, 92, 140], STEP = 9, pop = (l: number) => (l < 0 ? 0 : spring({ frame: l, fps, config: { damping: 13, stiffness: 230, mass: 0.7 } }));
  return (
    <div style={{ position: "absolute", left: X, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), opacity: clamp01(local / 4), transform: `translateX(${(1 - clamp01(local / 6)) * -24}px)` }}>{el.small}</div>
      <div style={{ marginTop: 10, ...BIG(fb, false), opacity: clamp01(l0 / 3), transformOrigin: "0 50%", transform: `scale(${1 + (1 - pop(l0)) * 0.3})`, filter: l0 < 5 ? `blur(${Math.max(0, 1 - l0 / 5) * 10}px)` : undefined }}>{el.big}</div>
      {/* i gradini: uno alla volta, ognuno più alto; l'ultimo è lime e porta la freccia */}
      <svg width={3 * SW + 2 * GAP + 60} height={HS[2] + 36} style={{ display: "block", marginTop: 18, overflow: "visible", filter: SHADOW }}>
        {HS.map((h, i) => {
          const k = pop(l0 - 6 - i * STEP), hh = Math.max(0, h * k), last = i === 2;
          return <rect key={i} x={i * (SW + GAP) + 3} y={HS[2] + 30 - hh} width={SW} height={hh} rx={12} fill={last ? BRAND.lime : CREAM} stroke={INK} strokeWidth={6} opacity={clamp01((l0 - 6 - i * STEP) / 2)} />;
        })}
        {(() => { const a = interpolate(l0, [6 + 2 * STEP + 4, 6 + 2 * STEP + 16], [0, 1], CL), x = 3 * (SW + GAP) + 22, yb = HS[2] + 26, yt = yb - (HS[2] - 8) * a; return a <= 0 ? null : (
          <g>
            <path d={`M${x} ${yb} V${yt}`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d={`M${x - 22} ${yt + 24} L${x} ${yt} L${x + 22} ${yt + 24}`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${x} ${yb} V${yt}`} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" />
            <path d={`M${x - 22} ${yt + 24} L${x} ${yt} L${x + 22} ${yt + 24}`} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ); })()}
      </svg>
      <div style={{ marginTop: 16, ...BIG(ft, true), opacity: clamp01(l1 / 3), transform: `translateX(${(1 - pop(l1)) * -50}px)` }}>{el.tail}</div>
    </div>
  );
};
