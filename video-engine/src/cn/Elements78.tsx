import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* P7 v2 (16/12) «il primo piano»: meno schemi e più emozione. Domina il volto di Daniele, le parole sono poche, grandi, in corsivo, sottolineate a mano.
   Modi di `eface`:
   "open"  = schermo diviso: sopra il volto in una finestra grande (`clip` = il master, `fx`,`fy`,`scale`), sotto la domanda del titolo su fondo verde scuro
             (`small` riga piccola, `lines` corsivo, l'ultima in menta), leggibile dal fotogramma 0. Finisce netto sullo stacco.
   "big"   = scritta grande sotto il mento su una sfumatura scura (`lines`; `box` = riga nel riquadro menta): «La corsa cambia / il tuo cervello».
   "words" = una parola grande alla volta (`items`, `onAt` una per parola) con la riga tracciata a mano che si ridisegna sotto.
   "line"  = riga piccola + riga grande in corsivo con la riga a mano. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const fitS = (t: string, w: number, max: number, min = 96) => Math.max(min, Math.min(max, Math.floor(w / (Math.max(1, t.length) * 0.4))));

// riga tracciata a mano: si disegna da sinistra a destra
const Swoosh: React.FC<{ w: number; k: number; color?: string; seed?: number }> = ({ w, k, color = KIT.mint, seed = 0 }) => {
  const d = `M6 ${16 + (seed % 2) * 4} C ${w * 0.22} ${4 + seed * 2}, ${w * 0.42} ${26 - seed * 2}, ${w * 0.62} 14 S ${w * 0.9} ${8 + seed * 3}, ${w - 6} ${18 - seed * 2}`;
  return <svg width={w} height={34} viewBox={`0 0 ${w} 34`} style={{ display: "block", overflow: "visible" }}><path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} /></svg>;
};

const Shade: React.FC<{ top: number; op: number }> = ({ top, op }) => (
  <div style={{ position: "absolute", left: 0, top: top - 70, width: W, height: 500, background: "radial-gradient(ellipse 58% 50% at 50% 50%, rgba(6,10,6,0.66) 0%, rgba(6,10,6,0.4) 45%, rgba(6,10,6,0) 100%)", opacity: op }} />
);

export const EFace: React.FC<P<"eface">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });

  if (mode === "open") {
    const WX0 = 36, WY0 = 96, WW = W - 72, WH = 1010, s = el.scale ?? 0.94, fx = el.fx ?? 0.5, fy = el.fy ?? 0.4;
    const push = 1 + 0.035 * interpolate(local, [0, durF], [0, 1], CL);   // lento avvicinamento dentro la finestra
    const big = Math.min(...lines.map((l) => fitS(l, 990, 150, 96)));
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #24520F 0%, #183C09 55%, #0F2606 100%)" }}>
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "soft-light", opacity: 0.5 }} />
        <div style={{ position: "absolute", left: WX0, top: WY0, width: WW, height: WH, borderRadius: 44, overflow: "hidden", boxShadow: "0 24px 70px rgba(0,0,0,0.5)" }}>
          <OffthreadVideo muted src={staticFile(el.clip ?? "")} style={{ position: "absolute", left: WW / 2 - fx * W * s, top: WH * 0.5 - fy * H * s, width: W * s, height: H * s, filter: GRADE, transform: `scale(${push.toFixed(4)})`, transformOrigin: `${(fx * 100).toFixed(1)}% ${(fy * 100).toFixed(1)}%` }} />
        </div>
        <div style={{ position: "absolute", left: WX0, top: WY0, width: WW, height: WH, borderRadius: 44, border: `3px solid rgba(212,255,186,0.55)`, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 0, top: WY0 + WH + 26, width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 74, lineHeight: 1.1, color: KIT.mint, textTransform: "uppercase", letterSpacing: 5, whiteSpace: "nowrap" }}>{el.small}</div> : null}
          {lines.map((l, i) => <div key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: big, lineHeight: 0.98, color: i === lines.length - 1 ? KIT.mint : "#fff", whiteSpace: "nowrap" }}>{l}</div>)}
          <div style={{ marginTop: 4 }}><Swoosh w={620} k={interpolate(local, [6, 34], [0, 1], { ...CL, easing: EX })} /></div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "big") {
    const a = el.hardIn ? 1 : interpolate(local, [0, 9], [0, 1], { ...CL, easing: EX });
    return (
      <AbsoluteFill style={{ opacity: 1 - outK }}>
        <div style={{ position: "absolute", left: 0, top: T - 170, width: W, height: H - T + 170, background: "linear-gradient(180deg, rgba(10,22,10,0) 0%, rgba(10,22,10,0.8) 30%, rgba(8,16,10,0.9) 100%)", opacity: a }} />
        <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          {lines.map((l, i) => { const c = local - cueF(el, i, fps, i * 0.5), k = interpolate(c, [0, 4, 9], [0, 1.07, 1], CL); return <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(190, Math.floor(960 / (l.length * 0.48))), lineHeight: 0.98, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", textShadow: SOFT, opacity: k > 0 ? 1 : 0, transform: `scale(${k.toFixed(3)})` }}>{l}</div>; })}
          {el.box ? (() => { const c = local - cueF(el, lines.length, fps, lines.length * 0.5), k = interpolate(c, [0, 4, 9], [0, 1.07, 1], CL); return <div style={{ backgroundColor: KIT.mint, color: KIT.ink, borderRadius: 20, padding: "0 30px 10px 30px", fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(190, Math.floor(900 / ((el.box ?? "").length * 0.48))), lineHeight: 1.06, textTransform: "uppercase", whiteSpace: "nowrap", opacity: k > 0 ? 1 : 0, transform: `scale(${k.toFixed(3)})` }}>{el.box}</div>; })() : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "words") {
    const items = el.items ?? [], cur = items.reduce((acc, _, i) => (local >= cueF(el, i, fps, i * 1.4) ? i : acc), -1);
    if (cur < 0) return null;
    const c = local - cueF(el, cur, fps, cur * 1.4), word = items[cur], size = fitS(word, 960, el.max ?? 190, 110);
    const k = interpolate(c, [0, 10], [0, 1], { ...CL, easing: EX });
    return (
      <><Shade top={T} op={(1 - outK) * interpolate(local, [0, 8], [0, 1], CL)} />
      <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
        <div style={{ display: "flex", gap: 14, marginBottom: 6 }}>
          {items.map((_, i) => <div key={i} style={{ width: i === cur ? 64 : 22, height: 10, borderRadius: 5, backgroundColor: i <= cur ? KIT.mint : "rgba(255,255,255,0.45)", boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }} />)}
        </div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: size, lineHeight: 1.02, color: "#fff", textShadow: SOFT, whiteSpace: "nowrap", opacity: Math.min(1, k * 2.5), transform: `translateY(${((1 - k) * 34).toFixed(1)}px)` }}>{word}</div>
        <Swoosh w={Math.min(900, word.length * size * 0.4 + 40)} k={interpolate(c, [4, 20], [0, 1], { ...CL, easing: EX })} seed={cur} />
      </div></>
    );
  }

  // line
  const c0 = local - cueF(el, 0, fps, 0.2), c1 = local - cueF(el, 1, fps, 0.9), big = el.big ?? "", size = fitS(big, 960, 180, 110);
  return (
    <><Shade top={T} op={(1 - outK) * interpolate(c0, [0, 8], [0, 1], CL)} />
    <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
      {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 76, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", letterSpacing: 4, textShadow: SOFT, whiteSpace: "nowrap", opacity: interpolate(c0, [0, 8], [0, 1], CL) }}>{el.small}</div> : null}
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: size, lineHeight: 1.02, color: KIT.mint, textShadow: SOFT, whiteSpace: "nowrap", opacity: interpolate(c1, [0, 8], [0, 1], CL), transform: `translateY(${((1 - interpolate(c1, [0, 10], [0, 1], { ...CL, easing: EX })) * 30).toFixed(1)}px)` }}>{big}</div>
      <Swoosh w={Math.min(900, big.length * size * 0.4 + 40)} k={interpolate(c1, [5, 22], [0, 1], { ...CL, easing: EX })} color="#fff" />
    </div></>
  );
};
