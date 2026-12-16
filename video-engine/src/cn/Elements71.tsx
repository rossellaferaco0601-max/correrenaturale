import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N2 v2 (16/12) «il contatore»: il reel è costruito attorno al numero. Verde pieno del brand, caselle scure da contachilometri con le cifre che scorrono.
   Modi di `ecount`:
   "title" = cartello del titolo sotto il mento, con le cifre di `num` dentro le caselle (leggibile dal fotogramma 0).
   "text"  = breve schermata di solo testo (entra con una tendina, esce sullo stacco): `lines`, l'ultima nel riquadro.
   "chip"  = etichetta + caselle + unità (RUNNER · 70 · KG), una cosa sola.
   "board" = schermata numerica: righe piccole (`rows`: etichetta, numero, unità; `onAt` una per riga) e il numero grande `num` che sale da zero (`onAt` ultimo), con `pre` e `unit`.
   "close" = chiusura: riga in maiuscolo + riga grande in corsivo. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const FLAT = "linear-gradient(180deg, #4F8032 0%, #49762E 50%, #3F6727 100%)";
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));

// caselle da contachilometri: `v` può essere frazionario, le cifre scorrono in verticale
const Cells: React.FC<{ v: number; digits: number; h: number; color?: string }> = ({ v, digits, h, color = KIT.mint }) => {
  const cw = h * 0.7, fs = h * 0.9;
  return (
    <div style={{ display: "flex", gap: h * 0.07 }}>
      {Array.from({ length: digits }, (_, i) => {
        const p = digits - 1 - i, m = Math.pow(10, p), base = Math.floor(v / m) % 10, tt = (v % m) / m;
        const frac = p === 0 ? v % 1 : Math.max(0, (tt - (1 - 1 / m)) * m), pos = (p === 0 ? Math.floor(v) % 10 : base) + frac;
        return (
          <div key={i} style={{ width: cw, height: h, borderRadius: h * 0.12, background: "linear-gradient(180deg, #232C30 0%, #181F22 50%, #101518 100%)", boxShadow: "0 8px 22px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.08)", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: -pos * h, width: cw }}>
              {Array.from({ length: 11 }, (_, d) => <div key={d} style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1, color, fontVariantNumeric: "tabular-nums", paddingBottom: h * 0.04 }}>{d % 10}</div>)}
            </div>
            <div style={{ position: "absolute", left: 0, top: h / 2 - 1.5, width: cw, height: 3, backgroundColor: "rgba(0,0,0,0.55)" }} />
          </div>
        );
      })}
    </div>
  );
};

export const ECount: React.FC<P<"ecount">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, mode = el.mode, lines = el.lines ?? [], num = el.num ?? 0, nd = String(num).length;
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 12], [0, 1], { ...CL, easing: EX });
  const roll = (l: number, to: number, frames = 22) => interpolate(l, [0, frames], [0, to], { ...CL, easing: Easing.bezier(0.2, 0.7, 0.2, 1) });

  if (mode === "title") {
    // riga 1 + riga 2 «IN [3][0] MINUTI DI CORSA?»: le cifre arrivano scorrendo, ma il cartello è già tutto lì dal fotogramma 0
    const f1 = fit(lines[0] ?? "", CW - 90, 104), a = el.a ?? "", b = el.b ?? "", f2 = Math.min(92, Math.floor((CW - 100) / ((a.length + b.length + nd * 1.5 + 1.5) * 0.47)));
    const v = local < 10 ? interpolate(local, [0, 10], [num - 6, num], { ...CL, easing: EX }) : num;
    return (
      <AbsoluteFill style={{ opacity: 1 - outK, transform: `translateY(${(outK * 40).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: CX, top: T, width: CW, padding: "20px 0 24px 0", borderRadius: 34, background: FLAT, boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: f1, lineHeight: 1.04, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{lines[0]}</div>
          <div style={{ display: "flex", alignItems: "center", gap: f2 * 0.24, fontFamily: SAIRA, fontWeight: 900, fontSize: f2, lineHeight: 1.04, color: KIT.mint, textTransform: "uppercase", whiteSpace: "nowrap" }}>
            {a}<Cells v={v} digits={nd} h={f2 * 1.18} />{b}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "text") {
    const wipe = el.hardIn ? 1 : interpolate(local, [0, 10], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.1, 1) }), fs = Math.min(...lines.map((s) => fit(s, 920, 190)));
    return (
      <AbsoluteFill style={{ clipPath: wipe < 1 ? `inset(0 0 ${((1 - wipe) * 100).toFixed(2)}% 0)` : undefined }}>
        <AbsoluteFill style={{ background: FLAT }} />
        <div style={{ position: "absolute", left: 0, top: 640, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 92, lineHeight: 1.0, color: KIT.mint, opacity: interpolate(local - 6, [0, 8], [0, 1], CL) }}>{el.small}</div> : null}
          {lines.map((s, i) => {
            const k = interpolate(local - 7 - i * 5, [0, 11], [0, 1], { ...CL, easing: EX }), boxed = i === lines.length - 1;
            return (
              <div key={i} style={{ clipPath: k < 1 ? "inset(-10px -60px -8px -60px)" : undefined }}>
                <div style={{ display: "inline-block", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.04, color: boxed ? KIT.mint : "#fff", backgroundColor: boxed ? KIT.ink : "transparent", padding: boxed ? "0 26px 8px 26px" : 0, borderRadius: 16, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, opacity: k > 0 ? 1 : 0, transform: `translateY(${((1 - k) * 105).toFixed(1)}%)` }}>{s}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "chip") {
    const a = el.a ?? "", b = el.b ?? "", c0 = local - cueF(el, 0, fps, 0.3);
    return (
      <AbsoluteFill style={{ opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 60 + outK * 36).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "20px 38px 22px 38px", borderRadius: 34, background: FLAT, boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.35)", fontFamily: SAIRA, fontWeight: 900, fontSize: 92, lineHeight: 1, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>
            <span style={{ fontWeight: 700, color: KIT.mint, letterSpacing: 3, fontSize: 72 }}>{a}</span>
            <Cells v={c0 < 0 ? 0 : roll(c0, num)} digits={nd} h={150} />
            {b}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "board") {
    const rows = el.rows ?? [], cn = local - cueF(el, rows.length, fps, 2.4), v = cn < 0 ? 0 : roll(cn, num, 30), landed = cn - 30;
    const bump = 1 + 0.06 * interpolate(landed, [0, 4, 12], [0, 1, 0], CL), BHc = 360;
    return (
      <AbsoluteFill style={{ background: FLAT }}>
        <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(24,31,34,0.16) 3px, transparent 3px)", backgroundSize: "54px 54px" }} />
        {rows.map(([lab, n, unit], i) => {
          const l = local - cueF(el, i, fps, 0.1 + i * 0.7), k = interpolate(l, [0, 11], [0, 1], { ...CL, easing: EX }), val = Number(n);
          return (
            <div key={i} style={{ position: "absolute", left: CX, top: 270 + i * 168, width: CW, height: 140, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: l >= 0 ? Math.min(1, k * 2) : 0, transform: `translateX(${((1 - k) * -60).toFixed(1)}px)`, borderBottom: "3px solid rgba(24,31,34,0.3)" }}>
              <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 72, color: KIT.mint, textTransform: "uppercase", letterSpacing: 4 }}>{lab}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: SAIRA, fontWeight: 900, fontSize: 80, color: "#fff", textTransform: "uppercase" }}>
                <Cells v={l < 0 ? 0 : roll(l - 3, val, 16)} digits={String(n).length} h={112} color="#fff" />{unit}
              </div>
            </div>
          );
        })}
        {/* il numero grande */}
        <div style={{ position: "absolute", left: 0, top: 270 + rows.length * 168 + 44, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: cn >= -4 ? 1 : 0.0 }}>
          {/* «Consumo circa» sopra il numero: così si legge «consumo: circa 366 kcal», nell'ordine giusto */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginBottom: 18 }}>
            <span style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 76, color: KIT.mint, textTransform: "uppercase", letterSpacing: 6 }}>{el.small}</span>
            {el.pre ? <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 88, color: "#fff" }}>{el.pre}</span> : null}
          </div>
          <div style={{ transform: `scale(${bump.toFixed(3)})` }}><Cells v={v} digits={nd} h={BHc} /></div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 22, opacity: interpolate(landed, [-8, 2], [0, 1], CL) }}>
            <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 150, lineHeight: 1, color: "#fff", textTransform: "uppercase", letterSpacing: 3 }}>{el.unit}</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // close
  const c0 = local - cueF(el, 0, fps, 0.2), c1 = local - cueF(el, 1, fps, 1), a = el.a ?? "", b = el.b ?? "";
  const ka = interpolate(c0, [0, 11], [0, 1], { ...CL, easing: EX }), fb = Math.max(110, Math.min(200, Math.floor(950 / (b.length * 0.4))));
  return (
    <AbsoluteFill style={{ opacity: 1 - outK }}>
      <div style={{ position: "absolute", left: 0, top: T - 130, width: W, height: 600, background: "linear-gradient(180deg, rgba(15,38,6,0) 0%, rgba(15,38,6,0.7) 28%, rgba(12,30,7,0.7) 58%, rgba(12,30,7,0) 100%)", opacity: inK }} />
      <div style={{ position: "absolute", left: 0, top: T, width: W, textAlign: "center" }}>
        <div style={{ clipPath: ka < 1 ? "inset(-10px -60px -6px -60px)" : undefined }}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(a, 900, 96), lineHeight: 1.06, color: "#fff", textShadow: SOFT, textTransform: "uppercase", letterSpacing: 3, whiteSpace: "nowrap", opacity: c0 >= 0 ? 1 : 0, transform: `translateY(${((1 - ka) * 105).toFixed(1)}%)` }}>{a}</div></div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fb, lineHeight: 1.0, color: KIT.mint, textShadow: SOFT, whiteSpace: "nowrap" }}>
          {b.split("").map((ch, i) => { const k = interpolate(c1 - i * 0.9, [0, 9], [0, 1], { ...CL, easing: EX }); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: k, transform: `translateY(${((1 - k) * 30).toFixed(1)}px)`, filter: k < 0.98 ? `blur(${((1 - k) * 8).toFixed(1)}px)` : undefined }}>{ch}</span>; })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
