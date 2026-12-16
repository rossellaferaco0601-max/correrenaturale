import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N4 v2 (16/12) «il battito»: il cuore è il protagonista grafico e tutto batte con lui. Cartoncini verde menta (chiari) con scritte quasi nere.
   `eheart` modi: "title" (apertura: titolo sul cartoncino con il tracciato che scorre + cuore grande a contorno che batte DIETRO Daniele, con `cut`),
   "tab" (linguetta che entra dal lato sinistro: numero del beneficio, etichetta su una o due righe, cuore che batte o freccia),
   "duo" (due cartoncini affiancati: sigla grande + freccia + parola), "num" (numero gigante + riquadro), "line" (tracciato che continua + scritta).
   `onAt`: "duo" = primo e secondo cartoncino; "num" = numero, riquadro; "line" = tracciato, scritta. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const SOFT = "0 4px 0 rgba(8,12,8,0.35), 0 10px 34px rgba(0,0,0,0.7), 0 0 5px rgba(8,12,8,0.8)";
const CW = 924, CX = (W - CW) / 2;
const HEART = "M50 86 C 20 62 4 43 4 27 C 4 13 15 4 27 4 C 37 4 45 9 50 19 C 55 9 63 4 73 4 C 85 4 96 13 96 27 C 96 43 80 62 50 86 Z";
/** doppio colpo del battito (0..1), circa 72 al minuto */
const beat = (t: number) => { const p = (t * 1.2) % 1; return Math.exp(-(((p - 0.08) / 0.05) ** 2)) + 0.55 * Math.exp(-(((p - 0.32) / 0.06) ** 2)); };
const ECG: [number, number][] = [[0, 0], [0.12, 0], [0.16, -7], [0.2, 0], [0.28, 0], [0.31, 7], [0.35, -46], [0.39, 15], [0.43, 0], [0.55, 0], [0.62, -11], [0.7, 0], [1, 0]];
const ecgPath = (x0: number, x1: number, L: number, off: number, y: number, amp = 1) => {
  const pts: string[] = [];
  for (let c = Math.floor((x0 - off) / L) - 1; c * L + off < x1 + L; c++) for (const [u, v] of ECG) { const x = c * L + off + u * L; if (x >= x0 - L && x <= x1 + L) pts.push(`${x.toFixed(1)},${(y + v * amp).toFixed(1)}`); }
  return pts.join(" ");
};
const Heart: React.FC<{ size: number; t: number; fill?: string; stroke?: string; sw?: number; k?: number }> = ({ size, t, fill = KIT.green, stroke, sw = 0, k = 0.11 }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 100 90" style={{ overflow: "visible", transform: `scale(${(1 + k * beat(t)).toFixed(3)})`, flex: "none" }}>
    <path d={HEART} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
const Arrow: React.FC<{ dir: "up" | "down"; l: number; size?: number; color?: string }> = ({ dir, l, size = 96, color = KIT.green }) => {
  const k = interpolate(l, [0, 14], [0, 1], { ...CL, easing: EX });
  return (
    <svg width={size * 0.7} height={size} viewBox="0 0 70 100" style={{ flex: "none", transform: dir === "up" ? "rotate(180deg)" : undefined, overflow: "visible" }}>
      <line x1={35} y1={6} x2={35} y2={6 + 62 * k} stroke={color} strokeWidth={15} strokeLinecap="round" />
      <polygon points={`8,${4 + 62 * k} 62,${4 + 62 * k} 35,${36 + 62 * k}`} fill={color} />
    </svg>
  );
};
const CARD: React.CSSProperties = { backgroundColor: KIT.mint, boxShadow: "0 20px 54px rgba(0,0,0,0.45), 0 3px 10px rgba(0,0,0,0.3)" };

export const EHeart: React.FC<P<"eheart">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = frame / fps, T = H * el.y, c0 = cueF(el, 0, fps, 0.1), c1 = cueF(el, 1, fps, 1.2);
  const inK = el.hardIn ? 1 : interpolate(local, [0, 13], [0, 1], { ...CL, easing: EX });
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const lines = el.lines ?? [];
  const ink900: React.CSSProperties = { fontFamily: SAIRA, fontWeight: 900, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1.08, letterSpacing: 0.5 };

  if (el.mode === "title") {
    const fs1 = Math.max(64, Math.min(96, Math.floor((CW - 80) / ((lines[0] ?? " ").length * 0.47)))), box = el.box ?? "", fsB = Math.max(64, Math.min(124, Math.floor((CW - 80 - 44 - 150) / (box.length * 0.47))));
    const CH = 30 + fs1 * 1.08 + 10 + fsB * 1.14 + 78 + 8, b = beat(t), hx = (el.cx ?? 0.5) * W, hy = (el.cyP ?? 0.4) * H, hs = 980;
    return (
      <AbsoluteFill style={{ opacity: 1 - outK }}>
        {el.cut ? (
          <>
            {/* cuore grande a contorno che batte dietro la persona, con gli anelli a ogni colpo */}
            {[0, 1].map((i) => { const p = ((t * 1.2 + i * 0.5) % 1); return <svg key={i} width={hs} height={hs * 0.9} viewBox="0 0 100 90" style={{ position: "absolute", left: hx - hs / 2, top: hy - hs * 0.45, overflow: "visible", transform: `scale(${(1 + p * 0.5).toFixed(3)})`, opacity: 0.5 * (1 - p) }}><path d={HEART} fill="none" stroke={KIT.mint} strokeWidth={0.9} /></svg>; })}
            <svg width={hs} height={hs * 0.9} viewBox="0 0 100 90" style={{ position: "absolute", left: hx - hs / 2, top: hy - hs * 0.45, overflow: "visible", transform: `scale(${(1 + 0.06 * b).toFixed(3)})`, filter: "drop-shadow(0 0 22px rgba(212,255,186,0.55))" }}>
              <path d={HEART} fill="rgba(73,118,46,0.34)" stroke={KIT.mint} strokeWidth={2.2} strokeLinejoin="round" />
            </svg>
            <Sequence from={Math.round((el.cutFrom ?? 0) * fps)} layout="none">
              <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
            </Sequence>
          </>
        ) : null}
        <div style={{ position: "absolute", left: CX, top: T, width: CW, height: CH, borderRadius: 26, overflow: "hidden", ...CARD }}>
          <div style={{ position: "absolute", left: 40, top: 26, ...ink900, fontSize: fs1 }}>{lines[0]}</div>
          <div style={{ position: "absolute", left: 40, top: 26 + fs1 * 1.08 + 10, display: "flex", alignItems: "center", gap: 30 }}>
            <div style={{ ...ink900, fontSize: fsB, backgroundColor: KIT.ink, color: KIT.mint, padding: "0 22px 6px 22px", borderRadius: 8 }}>{box}</div>
            <Heart size={118} t={t} k={0.16} />
          </div>
          <svg width={CW} height={78} viewBox={`0 0 ${CW} 78`} style={{ position: "absolute", left: 0, bottom: 4 }}>
            <polyline points={ecgPath(0, CW, 300, -((t * 190) % 300), 50, 0.72)} fill="none" stroke={KIT.green} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      </AbsoluteFill>
    );
  }

  if (el.mode === "tab") {
    const fs = Math.max(64, Math.min(el.size ?? 96, Math.floor(600 / (Math.max(...lines.map((s) => s.length)) * 0.47)))), TH = Math.max(150, lines.length * fs * 1.08 + 48);
    const slide = el.hardIn ? 0 : (1 - inK) * 100 + outK * 100;
    return (
      <AbsoluteFill>
        <div style={{ position: "absolute", left: 0, top: T, height: TH, transform: `translateX(-${slide.toFixed(1)}%)`, display: "flex", alignItems: "center", gap: 28, padding: "0 40px 0 64px", borderRadius: "0 30px 30px 0", ...CARD }}>
          {el.num ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 112, lineHeight: 0.95, color: KIT.green }}>{el.num}</div>
              {el.step ? <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: el.step[1] }, (_, i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: i <= el.step![0] ? KIT.green : "rgba(24,31,34,0.22)" }} />)}</div> : null}
            </div>
          ) : null}
          {el.num ? <div style={{ width: 5, alignSelf: "stretch", margin: "26px 0", backgroundColor: "rgba(24,31,34,0.25)", borderRadius: 3 }} /> : null}
          <div>
            {lines.map((s, i) => {
              const a = interpolate(local - 5 - i * 4, [0, 11], [0, 1], { ...CL, easing: EX });
              return <div key={i} style={{ clipPath: a < 1 ? "inset(-6px -30px -4px -30px)" : undefined }}><div style={{ ...ink900, fontSize: fs, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{s}</div></div>;
            })}
          </div>
          {el.arrow ? <Arrow dir={el.arrow} l={local - 10} /> : <Heart size={92} t={t} k={0.18} />}
        </div>
      </AbsoluteFill>
    );
  }

  if (el.mode === "duo") {
    const items = [el.a ?? ["", ""], el.b ?? ["", ""]], GAP = 24, cw = (CW - GAP) / 2, CH = 262, side = interpolate(local - c1, [-2, 14], [0, 1], { ...CL, easing: EX });
    return (
      <AbsoluteFill style={{ opacity: 1 - outK, transform: `translateY(${(outK * 40).toFixed(1)}px)` }}>
        {items.map(([big, small], i) => {
          const l = local - (i ? c1 : c0);
          if (l < 0) return null;
          const k = interpolate(l, [0, 12], [0, 1], { ...CL, easing: EX }), x = CX + i * (cw + GAP) + (i === 0 ? (1 - side) * (CW - cw) / 2 : 0);
          return (
            <div key={i} style={{ position: "absolute", left: x, top: T, width: cw, height: CH, borderRadius: 26, opacity: Math.min(1, k * 1.8), transform: `translateY(${((1 - k) * 70).toFixed(1)}px) scale(${(0.92 + 0.08 * k).toFixed(3)})`, ...CARD }}>
              <div style={{ position: "absolute", left: 36, right: 36, top: 14, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ ...ink900, fontSize: 150, lineHeight: 1 }}>{big}</div>
                <Arrow dir={i ? "up" : "down"} l={l - 6} size={118} />
              </div>
              <div style={{ position: "absolute", left: 36, bottom: 16, fontFamily: SERIF, fontStyle: "italic", fontSize: 72, lineHeight: 1.1, color: KIT.ink, whiteSpace: "nowrap", opacity: interpolate(l - 10, [0, 10], [0, 1], CL) }}>{small}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }

  if (el.mode === "num") {
    const size = el.size ?? 380, l0 = local - c0, l1 = local - c1, pop = interpolate(l0, [0, 6, 12], [0.5, 1.1, 1], { ...CL, easing: Easing.out(Easing.quad) }), box = el.box ?? "";
    const fsB = Math.max(64, Math.min(96, Math.floor(860 / (box.length * 0.47)))), bk = interpolate(l1, [0, 12], [0, 1], { ...CL, easing: EX });
    return (
      <AbsoluteFill style={{ opacity: 1 - outK }}>
        <div style={{ position: "absolute", left: 0, top: T - 60, width: W, height: size + 260, background: "radial-gradient(ellipse at 50% 46%, rgba(8,14,8,0.62) 0%, rgba(8,14,8,0.34) 46%, rgba(8,14,8,0) 72%)", opacity: Math.min(1, Math.max(0, l0 / 8)) }} />
        <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: size * 0.08, opacity: l0 < 0 ? 0 : 1, transform: `scale(${pop.toFixed(3)})` }}>
            <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 0.86, color: "#fff", textShadow: SOFT, fontVariantNumeric: "tabular-nums" }}>{el.big}</div>
            <Heart size={size * 0.36} t={t} fill={KIT.mint} k={0.2} />
          </div>
          <div style={{ clipPath: bk < 1 ? "inset(-10px -40px -8px -40px)" : undefined, marginTop: 14 }}>
            <div style={{ ...ink900, fontSize: fsB, backgroundColor: KIT.mint, padding: "0 26px 6px 26px", borderRadius: 8, transform: `translateY(${((1 - bk) * 110).toFixed(1)}%) rotate(-1.2deg)`, opacity: l1 < 0 ? 0 : 1 }}>{box}</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // "line": il tracciato si disegna e continua; sotto la scritta
  const l0 = local - c0, l1 = local - c1, prog = interpolate(l0, [0, durF - c0 - 6], [0, 1], { ...CL, easing: Easing.out(Easing.quad) }), big = el.big ?? "";
  const fsL = Math.max(64, Math.min(104, Math.floor(900 / (big.length * 0.47))));
  return (
    <AbsoluteFill style={{ opacity: 1 - outK }}>
      <div style={{ position: "absolute", left: 0, top: T - 50, width: W, height: 360, background: "radial-gradient(ellipse at 50% 50%, rgba(8,14,8,0.6) 0%, rgba(8,14,8,0.32) 46%, rgba(8,14,8,0) 72%)", opacity: Math.min(1, Math.max(0, l0 / 8)) }} />
      <svg width={W} height={130} viewBox={`0 0 ${W} 130`} style={{ position: "absolute", left: 0, top: T, filter: "drop-shadow(0 0 10px rgba(212,255,186,0.6)) drop-shadow(0 3px 8px rgba(0,0,0,0.6))" }}>
        <defs><clipPath id={`ln${start}`}><rect x={0} y={0} width={W * prog} height={130} /></clipPath></defs>
        <polyline clipPath={`url(#ln${start})`} points={ecgPath(0, W, 330, 40, 78, 1.25)} fill="none" stroke={KIT.mint} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={W * prog} cy={78} r={prog < 1 ? 11 : 0} fill="#fff" />
      </svg>
      <div style={{ position: "absolute", left: 0, top: T + 136, width: W, textAlign: "center" }}>
        <div style={{ clipPath: l1 < 14 ? "inset(-10px -60px -4px -60px)" : undefined }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsL, lineHeight: 1.1, color: "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, opacity: l1 < 0 ? 0 : 1, transform: `translateY(${((1 - interpolate(l1, [0, 14], [0, 1], { ...CL, easing: EX })) * 105).toFixed(1)}%)` }}>{big}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
