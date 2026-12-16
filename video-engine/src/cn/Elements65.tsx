import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N3 v2 (16/12) «la tavola tecnica»: tutto il reel su un pannello da disegno tecnico (verde scuro a quadretti, filo bianco, quote e segni di registro),
   con un piccolo disegno animato a sinistra e le scritte a destra. Niente anatomia: il ginocchio è una cerniera, il piede un'orma, la forza un vettore.
   `etech` modi: "title" (apertura: titolo + cerniera che si piega), "note" (numero/riga piccola + parola grande + riga sotto, con disegno), "duo" (due parole affiancate),
   "choice" (la prima resta nel riquadro, la seconda viene cancellata). `onAt`: riga piccola, parola grande, riga sotto (poi una voce per ogni `subs`). */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2, IC = 190;
type IconK = "joint" | "down" | "up" | "g" | "print" | "pulse" | "thick" | "cells";

const Icon: React.FC<{ kind: IconK; l: number; t: number }> = ({ kind, l, t }) => {
  const k = interpolate(l, [0, 16], [0, 1], { ...CL, easing: EX }), wht = "#fff", S = 6;
  const ground = (y: number) => (
    <>
      <line x1={14} y1={y} x2={176} y2={y} stroke={wht} strokeWidth={S} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={24 + i * 28} y1={y + 6} x2={12 + i * 28} y2={y + 18} stroke={wht} strokeWidth={3} opacity={0.6} />)}
    </>
  );
  return (
    <svg width={IC} height={IC} viewBox={`0 0 ${IC} ${IC}`} style={{ overflow: "visible", opacity: Math.min(1, k * 2) }}>
      {kind === "joint" ? (() => {
        const a = 20 + 17 * Math.sin(t * 2.1);
        return (
          <>
            <rect x={78} y={6} width={34} height={86} rx={17} fill="none" stroke={wht} strokeWidth={S} />
            <g transform={`rotate(${a.toFixed(1)} 95 100)`}><rect x={78} y={108} width={34} height={78} rx={17} fill="none" stroke={wht} strokeWidth={S} /></g>
            <path d={`M 95 172 A 72 72 0 0 1 ${(95 - 72 * Math.sin((a * Math.PI) / 180)).toFixed(1)} ${(100 + 72 * Math.cos((a * Math.PI) / 180)).toFixed(1)}`} fill="none" stroke={KIT.mint} strokeWidth={4} strokeDasharray="7 7" />
            <circle cx={95} cy={100} r={25} fill="#16390B" stroke={KIT.mint} strokeWidth={S + 1} />
            <circle cx={95} cy={100} r={6} fill={KIT.mint} />
          </>
        );
      })() : null}
      {kind === "down" || kind === "up" ? (
        <g transform={kind === "up" ? `rotate(180 95 95)` : undefined}>
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={34} y1={24 + i * 34} x2={i % 2 ? 52 : 62} y2={24 + i * 34} stroke={wht} strokeWidth={4} opacity={0.6} />)}
          <line x1={104} y1={18} x2={104} y2={18 + 128 * k} stroke={KIT.mint} strokeWidth={13} strokeLinecap="round" />
          <polygon points={`72,${12 + 128 * k} 136,${12 + 128 * k} 104,${52 + 128 * k}`} fill={KIT.mint} />
        </g>
      ) : null}
      {kind === "g" ? (() => {
        const ph = (t * 0.95) % 1, y = 142 - 108 * (1 - (2 * ph - 1) * (2 * ph - 1)), sq = interpolate(142 - y, [0, 10], [0.82, 1], CL);
        return (
          <>
            {ground(170)}
            <line x1={150} y1={30} x2={150} y2={120} stroke={KIT.mint} strokeWidth={7} strokeLinecap="round" />
            <polygon points="134,116 166,116 150,144" fill={KIT.mint} />
            <ellipse cx={74} cy={y + (1 - sq) * 22} rx={24 / sq} ry={24 * sq} fill="#16390B" stroke={wht} strokeWidth={S} />
          </>
        );
      })() : null}
      {kind === "print" ? (() => {
        const d = interpolate(l, [0, 9], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) }), hit = l - 9, loop = hit >= 0 ? (hit % 40) : -1;
        return (
          <>
            {ground(158)}
            {loop >= 0 && loop < 24 ? [0, 7].map((o) => { const f = interpolate(loop - o, [0, 17], [0, 1], CL); return f > 0 && f < 1 ? <ellipse key={o} cx={95} cy={158} rx={50 + f * 60} ry={(50 + f * 60) * 0.24} fill="none" stroke={KIT.mint} strokeWidth={5} opacity={0.85 * (1 - f)} /> : null; }) : null}
            <g transform={`translate(0 ${((1 - d) * -70).toFixed(1)}) rotate(-8 95 100)`} opacity={Math.min(1, d * 3)}>
              {/* orma: avampiede + tallone, con le righe del battistrada */}
              <path d="M 62 62 C 62 28 128 28 128 62 C 128 88 116 100 112 112 L 78 112 C 74 100 62 88 62 62 Z" fill="none" stroke={wht} strokeWidth={S} strokeLinejoin="round" />
              <path d="M 80 124 L 110 124 C 114 136 112 152 95 152 C 78 152 76 136 80 124 Z" fill="none" stroke={wht} strokeWidth={S} strokeLinejoin="round" />
              {[52, 68, 84].map((y) => <line key={y} x1={76} y1={y} x2={114} y2={y} stroke={KIT.mint} strokeWidth={5} strokeLinecap="round" />)}
            </g>
          </>
        );
      })() : null}
      {kind === "pulse" ? (
        <>
          {ground(170)}
          <line x1={95} y1={164} x2={95} y2={30} stroke={wht} strokeWidth={S} strokeLinecap="round" opacity={0.7} />
          <polygon points="79,34 111,34 95,8" fill={wht} opacity={0.9} />
          {[0, 1, 2].map((i) => { const f = (t * 1.1 + i / 3) % 1; return <circle key={i} cx={95} cy={164 - f * 128} r={13 + 4 * Math.sin(Math.PI * f)} fill={KIT.mint} opacity={Math.sin(Math.PI * f)} />; })}
          {[0, 1].map((i) => { const f = (t * 1.1 + i / 2) % 1; return <path key={`a${i}`} d={`M ${40 - f * 14} ${150 - f * 100} Q 95 ${120 - f * 100} ${150 + f * 14} ${150 - f * 100}`} fill="none" stroke={KIT.mint} strokeWidth={4} opacity={0.5 * Math.sin(Math.PI * f)} />; })}
        </>
      ) : null}
      {kind === "thick" ? [0, 1, 2].map((i) => {
        const g = interpolate(l - 6 - i * 7, [0, 22], [0, 1], { ...CL, easing: EX }), h = 10 + 30 * g;
        return <rect key={i} x={20} y={36 + i * 54 - h / 2 + 15} width={150} height={h} rx={h / 2} fill={KIT.mint} opacity={0.45 + 0.55 * g} />;
      }) : null}
      {kind === "cells" ? Array.from({ length: 14 }, (_, i) => {
        const row = Math.floor(i / 5), col = i % 5, x = 28 + col * 34 + (row % 2 ? 17 : 0), y = 46 + row * 46, order = (i * 7) % 14;
        const f = interpolate(l - 8 - order * 5, [0, 9], [0, 1], CL);
        const pts = Array.from({ length: 6 }, (_, j) => `${(x + 19 * Math.cos(((j * 60 + 30) * Math.PI) / 180)).toFixed(1)},${(y + 19 * Math.sin(((j * 60 + 30) * Math.PI) / 180)).toFixed(1)}`).join(" ");
        return <polygon key={i} points={pts} fill={KIT.mint} fillOpacity={0.92 * f} stroke={wht} strokeWidth={3.5} strokeLinejoin="round" />;
      }) : null}
    </svg>
  );
};

/** riga che sale da sotto la sua linea */
const Up: React.FC<{ l: number; children: React.ReactNode; hard?: boolean }> = ({ l, children, hard }) => {
  const k = hard ? 1 : interpolate(l, [0, 12], [0, 1], { ...CL, easing: EX });
  return (
    <div style={{ clipPath: k < 1 ? "inset(-10px -60px -4px -60px)" : undefined }}>
      <div style={{ transform: `translateY(${((1 - k) * 105).toFixed(1)}%)`, opacity: l < 0 && !hard ? 0 : 1 }}>{children}</div>
    </div>
  );
};

export const ETech: React.FC<P<"etech">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.1), c1 = cueF(el, 1, fps, 0.5), c2 = cueF(el, 2, fps, 1.6), t = local / fps;
  const inK = el.hardIn ? 1 : interpolate(local, [0, 13], [0, 1], { ...CL, easing: EX });
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const bigs = Array.isArray(el.big) ? el.big : [el.big], T = H * el.y, mode = el.mode;
  const TXW = mode === "duo" ? CW - 72 : CW - 36 - IC - 26 - 36;
  const fsBig = mode === "duo" ? Math.max(64, Math.min(el.max ?? 128, Math.floor((TXW / 2 - 50) / ((Math.max(...bigs.map((s) => s.length)) + 2.2) * 0.47)))) : Math.max(64, Math.min(el.max ?? 116, Math.floor((TXW - (el.box || mode === "choice" ? 40 : 0)) / (Math.max(...bigs.map((s) => s.length), (el.boxT ?? "").length, (el.b ?? "").length) * 0.47))));
  const smallH = el.small || el.num ? 74 : 0, subs = el.subs ?? [], subH = el.sub || subs.length ? 76 : 0;
  const nBig = mode === "duo" ? 1 : bigs.length + (el.boxT ? 1 : 0) + (el.b ? 1 : 0);
  const PH = Math.max(IC + 44, 26 + smallH + nBig * fsBig * 1.12 + (el.boxT || mode === "choice" ? 14 : 0) + subH + 26);
  const grid = "linear-gradient(rgba(212,255,186,0.10) 2px, transparent 2px), linear-gradient(90deg, rgba(212,255,186,0.10) 2px, transparent 2px)";
  const mark = (x: number, y: number, sx: number, sy: number) => (
    <>
      <div style={{ position: "absolute", left: x + (sx < 0 ? -26 : 0), top: y - 2, width: 26, height: 4, backgroundColor: "#fff", opacity: 0.85 }} />
      <div style={{ position: "absolute", left: x - 2, top: y + (sy < 0 ? -26 : 0), width: 4, height: 26, backgroundColor: "#fff", opacity: 0.85 }} />
    </>
  );
  const bigStyle: React.CSSProperties = { fontFamily: SAIRA, fontWeight: 900, fontSize: fsBig, lineHeight: 1.12, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 };
  const boxed = (s: string, on = true): React.ReactNode => <div style={{ ...bigStyle, display: "inline-block", backgroundColor: on ? KIT.mint : "transparent", color: on ? KIT.ink : "#fff", padding: "0 18px 4px 18px", marginLeft: -4, borderRadius: 6 }}>{s}</div>;
  const iconSide = mode === "title" ? "right" : "left";
  const strike = mode === "choice" ? interpolate(local - c2, [0, 10], [0, 1], { ...CL, easing: EX }) : 0;
  return (
    <AbsoluteFill style={{ opacity: 1 - outK }}>
      <div style={{ position: "absolute", left: CX, top: T, width: CW, height: PH, clipPath: inK < 1 ? `inset(0 ${((1 - inK) * 100).toFixed(1)}% 0 0)` : undefined }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(18,48,10,0.93)", backgroundImage: grid, backgroundSize: "42px 42px", backgroundPosition: "-1px -1px", border: "3px solid rgba(255,255,255,0.9)", boxShadow: "0 20px 56px rgba(0,0,0,0.5)" }} />
        {/* disegno */}
        {mode !== "duo" && el.icon ? (
          <div style={{ position: "absolute", [iconSide]: 34, top: (PH - IC) / 2, width: IC, height: IC } as React.CSSProperties}><Icon kind={el.icon} l={el.hardIn ? local + 30 : local - c0} t={t} /></div>
        ) : null}
        {mode === "duo" ? (
          <>
            {el.small ? <div style={{ position: "absolute", left: 0, width: CW, top: 22, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 66, lineHeight: 1.1, color: KIT.mint, whiteSpace: "nowrap", opacity: interpolate(local - c0, [0, 10], [0, 1], CL) }}>{el.small}</div> : null}
            <div style={{ position: "absolute", left: CW / 2 - 2, top: 26 + smallH + 8, width: 4, height: (fsBig * 1.12 - 16) * interpolate(local - c1, [0, 12], [0, 1], CL), backgroundColor: "#fff", opacity: 0.85 }} />
            {bigs.slice(0, 2).map((s, i) => (
              <div key={i} style={{ position: "absolute", left: i ? CW / 2 : 0, width: CW / 2, top: 26 + smallH, display: "flex", justifyContent: "center" }}>
                <Up l={local - (i ? c2 : c1)}><div style={{ ...bigStyle, color: "#fff" }}><span style={{ color: KIT.mint }}>+ </span>{s}</div></Up>
              </div>
            ))}
          </>
        ) : (
          <div style={{ position: "absolute", left: iconSide === "left" ? 36 + IC + 26 : 40, top: 0, width: TXW, height: PH, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
            {el.num || el.small ? (
              <Up l={local - c0} hard={el.hardIn && c0 <= 3}>
                <div style={{ height: smallH, display: "flex", alignItems: "center", gap: 22 }}>
                  {el.num ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 70, lineHeight: 1, color: KIT.mint, letterSpacing: 2 }}>{el.num}</div> : null}
                  {el.step ? <div style={{ display: "flex", gap: 12 }}>{Array.from({ length: el.step[1] }, (_, i) => <div key={i} style={{ width: i === el.step![0] ? 76 : 30, height: 12, borderRadius: 6, backgroundColor: i <= el.step![0] ? KIT.mint : "rgba(255,255,255,0.28)" }} />)}</div> : null}
                  {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 66, lineHeight: 1.1, color: "#fff", whiteSpace: "nowrap" }}>{el.small}</div> : null}
                </div>
              </Up>
            ) : null}
            {bigs.map((s, i) => (
              <Up key={i} l={local - c1 - i * 4} hard={mode === "title"}>
                {mode === "choice" || (el.box && i === bigs.length - 1 && !el.boxT) ? boxed(s) : <div style={bigStyle}>{s}</div>}
              </Up>
            ))}
            {el.boxT ? <div style={{ marginTop: 10 }}>{boxed(el.boxT)}</div> : null}
            {el.b ? (
              <Up l={local - c2 + 8}>
                <div style={{ position: "relative", marginTop: 10, opacity: 1 - 0.4 * strike }}>
                  {boxed(el.b, false)}
                  <div style={{ position: "absolute", left: 4, top: "52%", height: 10, borderRadius: 5, width: `${(strike * 100).toFixed(1)}%`, backgroundColor: KIT.mint }} />
                </div>
              </Up>
            ) : null}
            {el.sub ? (
              <Up l={local - c2}><div style={{ height: subH, display: "flex", alignItems: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(64, Math.min(72, Math.floor(TXW / (el.sub.length * 0.385)))), color: KIT.mint, whiteSpace: "nowrap" }}>{el.sub}</div></Up>
            ) : null}
            {subs.length ? (
              <div style={{ height: subH, display: "flex", alignItems: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(64, Math.min(72, Math.floor(TXW / (Math.max(...subs.map((s, i) => (i % 2 ? subs[i - 1] + " · " + s : s).length)) * 0.385)))), color: KIT.mint, whiteSpace: "pre" }}>
                {/* due voci alla volta: la coppia nuova prende il posto di quella prima (quattro voci in fila uscivano dal cartello) */}
                {subs.map((s, i) => { const g = Math.floor(i / 2), gNow = Math.max(0, ...subs.map((_, j) => (j % 2 === 0 && local >= cueF(el, 2 + j, fps, 1.6 + j) ? j / 2 : 0))); if (g !== gNow) return null; const a = interpolate(local - cueF(el, 2 + i, fps, 1.6 + i), [0, 8], [0, 1], CL); return <span key={i} style={{ opacity: a, display: "inline-block", transform: `translateY(${((1 - a) * 18).toFixed(1)}px)` }}>{(i % 2 ? " · " : "") + s}</span>; })}
              </div>
            ) : null}
          </div>
        )}
      </div>
      {/* segni di registro agli angoli */}
      <div style={{ opacity: inK }}>
        {mark(CX - 14, T - 14, -1, -1)}{mark(CX + CW + 14, T - 14, 1, -1)}{mark(CX - 14, T + PH + 14, -1, 1)}{mark(CX + CW + 14, T + PH + 14, 1, 1)}
      </div>
    </AbsoluteFill>
  );
};
