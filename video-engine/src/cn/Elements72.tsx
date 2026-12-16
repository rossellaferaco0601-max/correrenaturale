import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";
import { BRAIN_PATH } from "./Elements67";

/* P1 v2 (16/12) «l'occhio di bue»: il benessere dopo la corsa ha un PROTAGONISTA, quindi un palco: le luci si abbassano e un faro cerca il protagonista.
   Fondo pulito, animazioni minime, nessun riferimento visivo alle droghe.
   Modi di `espot`:
   "title" = luci basse con il faro su Daniele + cartello del titolo (leggibile dal fotogramma 0).
   "line"  = il faro si sposta (da `from` a `cx`) mentre compaiono riga piccola e riga grande.
   "word"  = palco buio a tutto schermo: il prefisso `pre` gigante in menta + il resto della parola sotto; il faro si accende sulla parola.
   "equal" = cartello «PRE = righe» (ENDO = prodotti dal tuo corpo).
   "brain" = tondo di luce con il cervello e i recettori sul bordo: le palline si agganciano una alla volta; scritta a destra.
   "swap"  = una parola grande alla volta (`items`, `onAt`), ciascuna con il suo cono di luce.
   `cx`,`cyP` = centro del faro (frazioni del fotogramma), `r` = raggio. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const GLASS: React.CSSProperties = { background: "linear-gradient(160deg, rgba(26,34,30,0.96) 0%, rgba(14,20,17,0.97) 100%)", border: "2px solid rgba(212,255,186,0.26)", boxShadow: "0 22px 60px rgba(0,0,0,0.55), 0 4px 12px rgba(0,0,0,0.35)" };
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));

// luci basse con il faro: tutto si scurisce tranne un cerchio; il cono di luce scende dall'alto
const Spot: React.FC<{ x: number; y: number; r: number; k: number; dark?: number; beam?: boolean }> = ({ x, y, r, k, dark = 0.66, beam = true }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, rgba(4,10,6,0) ${(r * 0.82).toFixed(0)}px, rgba(4,10,6,${(dark * k).toFixed(3)}) ${(r + 150).toFixed(0)}px)` }} />
    {beam ? (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: 0.16 * k, mixBlendMode: "screen" }}>
        <defs><linearGradient id="fascio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4FFE9" stopOpacity="0.9" /><stop offset="1" stopColor="#F4FFE9" stopOpacity="0.15" /></linearGradient></defs>
        <polygon points={`${x - 60 - (x - W / 2) * 0.5},-20 ${x + 60 - (x - W / 2) * 0.5},-20 ${x + r * 0.9},${y} ${x - r * 0.9},${y}`} fill="url(#fascio)" />
      </svg>
    ) : null}
  </>
);

export const ESpot: React.FC<P<"espot">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 12], [0, 1], { ...CL, easing: EX });
  const k = Math.min(inK, 1 - outK), sx = (el.cx ?? 0.5) * W, sy = (el.cyP ?? 0.3) * H, r = el.r ?? 380;

  if (mode === "title") {
    const sway = Math.sin(t * 0.9) * 26;
    return (
      <AbsoluteFill>
        <Spot x={sx + sway} y={sy} r={r} k={k} dark={0.6} />
        <div style={{ position: "absolute", left: CX, top: T, width: CW, padding: "26px 0 34px 0", borderRadius: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 1 - outK, transform: `translateY(${(outK * 40).toFixed(1)}px)`, ...GLASS }}>
          {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 100, 96), lineHeight: 1.06, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{s}</div>)}
          {el.box ? (
            <div style={{ position: "relative", marginTop: 6, backgroundColor: KIT.mint, color: KIT.ink, padding: "0 22px 8px 22px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, CW - 150, 112), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden" }}>
              {el.box}
              {/* riflesso del faro che passa sul riquadro */}
              <div style={{ position: "absolute", left: `${(((t * 0.45) % 1) * 150 - 30).toFixed(1)}%`, top: 0, width: "22%", height: "100%", background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%)", transform: "skewX(-18deg)" }} />
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "line") {
    const c0 = local - cueF(el, 0, fps, 0.2), c1 = local - cueF(el, 1, fps, 1.0), fx = (el.from ?? el.cx ?? 0.5) * W;
    const mv = interpolate(c1, [-6, 14], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.15, 1) }), x = fx + (sx - fx) * mv, big = el.big ?? "";
    const kb = interpolate(c1, [0, 12], [0, 1], { ...CL, easing: EX });
    return (
      <AbsoluteFill>
        <Spot x={x} y={sy} r={r} k={k} />
        <div style={{ position: "absolute", left: 0, top: T, width: W, textAlign: "center", opacity: 1 - outK }}>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, 920, 92, 0.39), lineHeight: 1.05, color: "#fff", textShadow: SOFT, whiteSpace: "nowrap", opacity: interpolate(c0, [0, 9], [0, 1], CL), transform: `translateY(${((1 - interpolate(c0, [0, 10], [0, 1], { ...CL, easing: EX })) * 22).toFixed(1)}px)` }}>{el.small}</div> : null}
          <div style={{ clipPath: kb < 1 ? "inset(-10px -60px -8px -60px)" : undefined }}>
            <div style={{ display: "inline-block", backgroundColor: KIT.mint, color: KIT.ink, padding: "0 24px 8px 24px", borderRadius: 14, marginTop: 8, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(big, CW - 60, 150), lineHeight: 1.08, textTransform: "uppercase", whiteSpace: "nowrap", opacity: c1 >= 0 ? 1 : 0, transform: `translateY(${((1 - kb) * 105).toFixed(1)}%)` }}>{big}</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "word") {
    const pre = el.pre ?? "", big = el.big ?? "", c0 = local - cueF(el, 0, fps, 0.05), on = interpolate(c0, [0, 3, 5, 8], [0, 1, 0.55, 1], CL);
    const fp = Math.min(470, Math.floor(980 / (pre.length * 0.5))), fb = Math.min(260, Math.floor(1000 / (big.length * 0.475)));
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #18221C 0%, #0B100D 62%, #060907 100%)" }}>
        <Spot x={W / 2 + Math.sin(t * 1.1) * 18} y={830} r={520} k={1} dark={0.72} />
        <div style={{ position: "absolute", left: 0, top: 500, width: W, textAlign: "center", opacity: 0.25 + 0.75 * on }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fp, lineHeight: 0.92, color: KIT.mint, textTransform: "uppercase", letterSpacing: 4, textShadow: "0 0 60px rgba(212,255,186,0.45)" }}>{pre}</div>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fb, lineHeight: 1.0, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>
            {big.split("").map((ch, i) => { const a = interpolate(c0 - 3 - i * 1.1, [0, 5], [0, 1], CL); return <span key={i} style={{ display: "inline-block", opacity: a, transform: `translateY(${((1 - a) * 26).toFixed(1)}px)` }}>{ch}</span>; })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "equal") {
    const pre = el.pre ?? "", c0 = local - cueF(el, 0, fps, 0.5), fl = Math.min(...lines.map((s) => fit(s, CW - 480, 96)));
    return (
      <AbsoluteFill style={{ opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 60 + outK * 36).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: CX, top: T, width: CW, height: 268, borderRadius: 40, display: "flex", alignItems: "center", ...GLASS }}>
          <div style={{ width: 330, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 150, lineHeight: 1, color: KIT.mint, textTransform: "uppercase", letterSpacing: 2, textShadow: "0 0 30px rgba(212,255,186,0.35)" }}>{pre}</div>
          <div style={{ fontFamily: SERIF, fontSize: 120, lineHeight: 1, color: "#fff", marginTop: -14, opacity: interpolate(c0 + 4, [0, 8], [0, 1], CL) }}>=</div>
          <div style={{ marginLeft: 26, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            {lines.map((s, i) => {
              const a = interpolate(c0 - i * 5, [0, 11], [0, 1], { ...CL, easing: EX });
              return <div key={i} style={{ clipPath: a < 1 ? "inset(-10px -40px -4px -40px)" : undefined }}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fl, lineHeight: 1.08, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", opacity: a > 0 ? 1 : 0, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{s}</div></div>;
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "brain") {
    const D = 280, c0 = local - cueF(el, 0, fps, 0.5), pop = interpolate(local, [0, 5, 10], [0, 1.07, 1], CL), big = el.big ?? "";
    const socks = [-40, 40, 130];
    return (
      <AbsoluteFill style={{ opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${(outK * 36).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: 0, top: T - 110, width: W, height: 560, background: "linear-gradient(180deg, rgba(8,14,10,0) 0%, rgba(8,14,10,0.72) 30%, rgba(6,10,8,0.8) 100%)" }} />
        <svg width={D + 120} height={D + 40} viewBox={`${-60} ${-20} ${D + 120} ${D + 40}`} style={{ position: "absolute", left: CX - 40, top: T - 20, overflow: "visible", transform: `scale(${pop.toFixed(3)})`, transformOrigin: `${D / 2 + 60}px ${D / 2 + 20}px` }}>
          <defs><radialGradient id="luce"><stop offset="0" stopColor="#F4FFE9" stopOpacity="0.95" /><stop offset="0.72" stopColor="#D4FFBA" stopOpacity="0.9" /><stop offset="1" stopColor="#D4FFBA" stopOpacity="0.55" /></radialGradient></defs>
          <circle cx={D / 2} cy={D / 2} r={D / 2} fill="url(#luce)" style={{ filter: "drop-shadow(0 0 30px rgba(212,255,186,0.5))" }} />
          <g transform={`translate(${D / 2 - 96} ${D / 2 - 94}) scale(8)`}><path d={BRAIN_PATH} fill={KIT.deep} /></g>
          {/* recettori sul bordo: una culla; la pallina arriva da fuori e si aggancia */}
          {socks.map((deg, i) => {
            const a = (deg * Math.PI) / 180, ex = D / 2 + Math.cos(a) * (D / 2 + 4), ey = D / 2 + Math.sin(a) * (D / 2 + 4), l = c0 - i * 9, d = interpolate(l, [0, 12], [70, 0], { ...CL, easing: Easing.bezier(0.5, 0, 0.15, 1) }), hit = l - 12;
            return (
              <g key={i}>
                <path d={`M ${ex + Math.cos(a + 1.2) * 24} ${ey + Math.sin(a + 1.2) * 24} A 24 24 0 0 0 ${ex + Math.cos(a - 1.2) * 24} ${ey + Math.sin(a - 1.2) * 24}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
                {l >= 0 ? <circle cx={ex + Math.cos(a) * (14 + d)} cy={ey + Math.sin(a) * (14 + d)} r={15} fill="#95FF00" style={{ filter: "drop-shadow(0 0 8px rgba(149,255,0,0.9))" }} /> : null}
                {hit >= 0 && hit < 16 ? <circle cx={ex + Math.cos(a) * 14} cy={ey + Math.sin(a) * 14} r={16 + hit * 2.6} fill="none" stroke="#95FF00" strokeWidth={4} opacity={1 - hit / 16} /> : null}
              </g>
            );
          })}
        </svg>
        <div style={{ position: "absolute", left: CX + D + 70, top: T, width: CW - D - 70, height: D, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 76, lineHeight: 1.05, color: KIT.mint, textShadow: SOFT, whiteSpace: "nowrap", opacity: interpolate(local - 6, [0, 9], [0, 1], CL) }}>{el.small}</div> : null}
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(big, CW - D - 90, 124), lineHeight: 1.06, color: "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap", opacity: interpolate(c0, [0, 8], [0, 1], CL), transform: `translateX(${((1 - interpolate(c0, [0, 11], [0, 1], { ...CL, easing: EX })) * 40).toFixed(1)}px)` }}>{big}</div>
        </div>
      </AbsoluteFill>
    );
  }

  // swap: una parola alla volta, ciascuna nel suo cono di luce
  const items = el.items ?? [], cues = items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1.1)), cur = cues.reduce((acc, v, i) => (v >= 0 ? i : acc), -1);
  if (cur < 0) return null;
  const l = cues[cur], a = interpolate(l, [0, 10], [0, 1], { ...CL, easing: EX }), s = items[cur], fs = fit(s, 900, el.max ?? 170), on = interpolate(l, [0, 3, 5, 8], [0.3, 1, 0.6, 1], CL);
  const px = W / 2 + (cur - (items.length - 1) / 2) * 60;
  return (
    <AbsoluteFill style={{ opacity: 1 - outK }}>
      <div style={{ position: "absolute", left: 0, top: T - 150, width: W, height: 620, background: `radial-gradient(ellipse 620px 250px at ${px}px ${150 + fs * 0.55}px, rgba(8,14,10,0.2) 0%, rgba(8,14,10,0.74) 100%)`, maskImage: "linear-gradient(180deg, transparent 0%, #000 24%, #000 100%)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 24%, #000 100%)" }} />
      <div style={{ position: "absolute", left: 0, top: T, width: W, textAlign: "center" }}>
        <div style={{ display: "inline-flex", gap: 14, marginBottom: 6 }}>
          {items.map((_, i) => <div key={i} style={{ width: i === cur ? 54 : 18, height: 10, borderRadius: 5, backgroundColor: i <= cur ? KIT.mint : "rgba(255,255,255,0.35)" }} />)}
        </div>
        <div style={{ clipPath: a < 1 ? "inset(-10px -60px -8px -60px)" : undefined }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.04, color: "#fff", textShadow: `0 0 ${Math.round(40 * on)}px rgba(212,255,186,${(0.5 * on).toFixed(2)}), 0 8px 30px rgba(0,0,0,0.66)`, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 2, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{s}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
