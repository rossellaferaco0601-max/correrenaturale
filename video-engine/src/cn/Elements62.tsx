import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N9 v2 (16/12) «il tachimetro che si calma»: un solo oggetto per tutto il reel. Cartoncino del brand con la domanda in testa (leggibile dal fotogramma 0)
   e sotto un tachimetro: la lancetta parte in fondo scala e trema, poi a ogni risposta di Daniele scende piano verso il verde.
   `egauge`: `title` = riga di testa; `rows` = risposte ({ t, v, add? }: `v` è dove va la lancetta da 0 a 1, `add` = la riga si aggiunge sotto la precedente);
   `v0` = lancetta all'inizio; `enter` = il cartoncino entra (se manca c'è dal primo fotogramma). `onAt`: una voce per riga. */
const SAIRA = "'Saira Condensed', sans-serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CALM = Easing.bezier(0.45, 0, 0.2, 1);
const carta = (x: number, y: number): React.CSSProperties => ({ backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: `${W}px ${H}px`, backgroundPosition: `${-x}px ${-y}px` });
const MID = "#9BC47A";
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  // angoli in gradi: 180 = sinistra, 0 = destra (semicerchio in alto)
  const p = (a: number) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(cy - r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  return `M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}`;
};

export const EGauge: React.FC<P<"egauge">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const rows = el.rows, cues = rows.map((_, i) => cueF(el, i, fps, 2 + i * 1.5));
  const cur = cues.reduce((a, c, i) => (local >= c ? i : a), -1);
  // lancetta: passa piano da un valore al successivo
  let v = el.v0 ?? 0.97;
  rows.forEach((r, i) => { v = interpolate(local - cues[i], [0, r.slow ?? 34], [v, r.v], { ...CL, easing: CALM }); });
  const hot = Math.max(0, (v - 0.8) / 0.2), t = local / fps;
  const shake = hot * (2.4 * Math.sin(t * 41) + 1.3 * Math.sin(t * 67 + 1));
  const ang = 180 - v * 180 + shake; // gradi
  const inK = el.enter ? interpolate(local, [0, 12], [0, 1], { ...CL, easing: EX }) : 1;
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const CW = 924, CX = (W - CW) / 2, T = H * el.y, HH = 104, RH = 214, CH = HH + RH + 22;
  const fsT = Math.max(64, Math.min(el.max ?? 82, Math.floor((CW - 96) / (el.title.length * 0.445))));
  // il tachimetro sta al centro finché non arriva la prima risposta, poi scivola a sinistra
  const side = cur < 0 ? 0 : interpolate(local - cues[0], [0, 16], [0, 1], { ...CL, easing: EX });
  const GW = 300, gx = (CW - GW) / 2 * (1 - side) + 34 * side, R = 122, gcx = GW / 2, gcy = 150;
  // gruppo di risposte a schermo: l'ultima riga senza `add` fino a `cur`
  let g0 = cur; while (g0 > 0 && rows[g0].add) g0--;
  const group = cur < 0 ? [] : rows.slice(g0, cur + 1).map((r, i) => ({ r, i: g0 + i }));
  const TW = CW - 34 - GW - 30 - 40, n2 = cur >= 0 ? rows.slice(g0).findIndex((r, i) => i > 0 && !r.add) : 0, full = cur < 0 ? 1 : (n2 < 0 ? rows.length - g0 : n2);
  const longest = cur < 0 ? 1 : Math.max(...rows.slice(g0, g0 + full).map((r) => r.t.length));
  const fsA = Math.max(64, Math.min(full > 1 ? 82 : 104, Math.floor((TW - 44) / (longest * 0.47))));
  return (
    <AbsoluteFill style={{ opacity: (1 - outK) * Math.min(1, inK * 1.6), transform: `translateY(${((1 - inK) * 60 + outK * 40).toFixed(1)}px)` }}>
      <div style={{ position: "absolute", left: CX, top: T, width: CW, height: CH, transform: "rotate(-0.8deg)", boxShadow: "0 18px 50px rgba(0,0,0,0.45), 0 3px 10px rgba(0,0,0,0.3)", ...carta(CX, T) }}>
        {/* nastro */}
        <div style={{ position: "absolute", left: 46, top: -24, width: 170, height: 46, transform: "rotate(-3deg)", backgroundColor: "rgba(73,118,46,0.88)", boxShadow: "0 2px 6px rgba(0,0,0,0.25)" }} />
        <div style={{ position: "absolute", left: 0, top: 14, width: CW, height: HH - 14, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fsT, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{el.title}</div>
        <div style={{ position: "absolute", left: 40, top: HH, width: CW - 80, height: 4, backgroundColor: KIT.ink, opacity: 0.9 }} />
        {/* tachimetro */}
        <svg width={GW} height={RH} viewBox={`0 0 ${GW} ${RH}`} style={{ position: "absolute", left: gx, top: HH + 12, overflow: "visible" }}>
          <path d={arc(gcx, gcy, R, 180, 112)} fill="none" stroke={KIT.green} strokeWidth={30} />
          <path d={arc(gcx, gcy, R, 108, 58)} fill="none" stroke={MID} strokeWidth={30} />
          <path d={arc(gcx, gcy, R, 54, 0)} fill="none" stroke={KIT.ink} strokeWidth={30} />
          {/* tacche */}
          {Array.from({ length: 11 }, (_, i) => { const a = ((180 - i * 18) * Math.PI) / 180, r0 = R - 28, r1 = R - (i % 5 === 0 ? 48 : 40); return <line key={i} x1={gcx + r0 * Math.cos(a)} y1={gcy - r0 * Math.sin(a)} x2={gcx + r1 * Math.cos(a)} y2={gcy - r1 * Math.sin(a)} stroke={KIT.ink} strokeWidth={i % 5 === 0 ? 5 : 3} opacity={0.55} />; })}
          {/* lancetta */}
          <g transform={`rotate(${(-ang).toFixed(2)} ${gcx} ${gcy})`}>
            <path d={`M ${gcx - 18} ${gcy + 10} L ${gcx + R - 24} ${gcy} L ${gcx - 18} ${gcy - 10} Z`} fill={KIT.ink} />
          </g>
          <circle cx={gcx} cy={gcy} r={17} fill={KIT.ink} />
          <circle cx={gcx} cy={gcy} r={6} fill={KIT.paper} />
        </svg>
        {/* i due estremi della scala, finché il tachimetro è al centro */}
        {el.ends && side < 1 ? (
          <>
            <div style={{ position: "absolute", right: CW / 2 + GW / 2 + 26, top: HH + 96, fontFamily: SAIRA, fontWeight: 700, fontSize: 66, lineHeight: 1, color: KIT.green, textTransform: "uppercase", letterSpacing: 2, opacity: 1 - side * 2.5 }}>{el.ends[0]}</div>
            <div style={{ position: "absolute", left: CW / 2 + GW / 2 + 26, top: HH + 96, fontFamily: SAIRA, fontWeight: 700, fontSize: 66, lineHeight: 1, color: KIT.ink, textTransform: "uppercase", letterSpacing: 2, opacity: 1 - side * 2.5 }}>{el.ends[1]}</div>
          </>
        ) : null}
        {/* risposte */}
        <div style={{ position: "absolute", left: 34 + GW + 30, top: HH + 8, width: TW, height: RH, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 12 }}>
          {group.map(({ r, i }) => {
            const l = local - cues[i], k = interpolate(l, [0, 13], [0, 1], { ...CL, easing: EX });
            return (
              <div key={i} style={{ clipPath: k < 1 ? "inset(-20px -40px -6px -40px)" : undefined }}>
                <div style={{ display: "inline-block", backgroundColor: r.plain ? "transparent" : KIT.green, padding: r.plain ? 0 : "0 22px 6px 22px", transform: `translateY(${((1 - k) * 105).toFixed(1)}%) rotate(${r.plain ? 0 : -1}deg)`, fontFamily: SAIRA, fontWeight: 900, fontSize: fsA, lineHeight: 1.1, color: r.plain ? KIT.ink : "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.t}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
