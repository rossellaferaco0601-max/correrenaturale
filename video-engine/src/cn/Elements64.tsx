import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N1 v2 (16/12) «dal grigio al colore»: due mondi distinti, come chiede il brief.
   Primo mondo (l'umore) = lo schermo di uno sportwatch: riquadri scuri arrotondati, cifre grandi, verde menta.
   `ewatch` = apertura: il video parte in BIANCO E NERO; nel riquadro un anello-cronometro conta fino a 30' accanto al titolo (leggibile dal fotogramma 0);
   quando l'anello si chiude (`onAt[0]`) il colore torna a macchia d'olio dal cronometro; a `onAt[1]` il riquadro della domanda si ribalta nella risposta.
   `etiles` = uno o due riquadri affiancati: etichetta, piccolo indicatore (barre che scendono / linea che sale) e parola grande. `onAt`: uno per riquadro.
   Secondo mondo (il meccanismo) = «dentro il corpo»: fondo che si scurisce in verde, tratto sottile menta, corsivo con grazie.
   `elab` = disegno scientifico stilizzato + nome: `draw` "chain" (catena di perle: endorfine), "dock" (molecola che si aggancia al recettore), "waves" (onde che si calmano), "eq" (solo scritta).
   Con `cut` (scontorno) il fondo si scurisce e le particelle escono DA DIETRO la persona. `onAt`: disegno, nome, riga sotto (e aggancio). */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const TILE: React.CSSProperties = { background: "linear-gradient(155deg, #263135 0%, #181F22 55%, #12181A 100%)", borderRadius: 46, border: "2px solid rgba(212,255,186,0.22)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.35)" };
const CW = 924, CX = (W - CW) / 2;

export const EWatch: React.FC<P<"ewatch">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const fullF = cueF(el, 0, fps, 4), ansF = cueF(el, 1, fps, 6), total = el.total ?? 30;
  const p = interpolate(local, [0, fullF], [0, 1], { ...CL, easing: Easing.bezier(0.3, 0, 0.55, 1) }), n = Math.min(total, Math.floor(p * total + 0.001));
  const rl = local - fullF, done = rl >= 0;
  const T = H * el.y, CH = 318, RS = 248, rcx = CX + 36 + RS / 2, rcy = T + CH / 2, R = 100, C = 2 * Math.PI * R;
  // il colore torna a macchia d'olio dal centro del cronometro
  const rev = interpolate(rl, [0, 26], [0, 2400], { ...CL, easing: Easing.bezier(0.45, 0, 0.35, 1) });
  const mask = done ? `radial-gradient(circle at ${rcx}px ${rcy}px, transparent ${rev.toFixed(0)}px, #000 ${(rev + 110).toFixed(0)}px)` : undefined;
  const bump = done ? 1 + 0.09 * interpolate(rl, [0, 5, 14], [0, 1, 0], CL) : 1;
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const TX = 36 + RS + 30, TW = CW - TX - 36;
  const fs = (t: string, max: number, pad = 0) => Math.max(64, Math.min(max, Math.floor((TW - 14 - pad) / (t.length * 0.47))));
  const flip = interpolate(local - ansF, [0, 5, 12], [0, 90, 0], CL), ans = !!el.answer && local - ansF >= 5;
  const boxT = ans ? el.answer! : el.box;
  return (
    <AbsoluteFill>
      {rl < 26 ? <AbsoluteFill style={{ backdropFilter: "grayscale(1) contrast(1.06) brightness(0.93)", WebkitBackdropFilter: "grayscale(1) contrast(1.06) brightness(0.93)", maskImage: mask, WebkitMaskImage: mask }} /> : null}
      {done && rl < 26 ? (
        <div style={{ position: "absolute", left: rcx - rev - 55, top: rcy - rev - 55, width: (rev + 55) * 2, height: (rev + 55) * 2, borderRadius: "50%", border: `6px solid ${KIT.mint}`, opacity: 0.55 * (1 - rl / 26) }} />
      ) : null}
      <div style={{ position: "absolute", left: CX, top: T, width: CW, height: CH, opacity: 1 - outK, transform: `translateY(${(outK * 40).toFixed(1)}px)`, ...TILE }}>
        <svg width={RS} height={RS} viewBox={`0 0 ${RS} ${RS}`} style={{ position: "absolute", left: 36, top: (CH - RS) / 2, overflow: "visible", transform: `scale(${bump.toFixed(3)})` }}>
          <circle cx={RS / 2} cy={RS / 2} r={R} fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth={22} />
          <circle cx={RS / 2} cy={RS / 2} r={R} fill="none" stroke={KIT.mint} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${(C * p).toFixed(1)} ${C.toFixed(1)}`} transform={`rotate(-90 ${RS / 2} ${RS / 2})`} style={{ filter: done ? "drop-shadow(0 0 10px rgba(212,255,186,0.55))" : undefined }} />
          {/* pallino in testa all'anello */}
          {!done ? <circle cx={RS / 2 + R * Math.sin(p * 2 * Math.PI)} cy={RS / 2 - R * Math.cos(p * 2 * Math.PI)} r={15} fill="#fff" /> : null}
        </svg>
        <div style={{ position: "absolute", left: 36, top: (CH - RS) / 2, width: RS, height: RS, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 112, lineHeight: 1, color: done ? KIT.mint : "#fff", fontVariantNumeric: "tabular-nums", transform: `scale(${bump.toFixed(3)})` }}>
          {n}<span style={{ fontSize: 76, marginTop: -26 }}>'</span>
        </div>
        <div style={{ position: "absolute", left: TX, top: 0, width: TW, height: CH, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 2 }}>
          {el.lines.map((t, i) => (
            <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs(t, 86), lineHeight: 1.06, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{t}</div>
          ))}
          <div style={{ perspective: 900, marginTop: 8 }}>
            <div style={{ display: "inline-block", backgroundColor: ans ? KIT.green : KIT.mint, color: ans ? "#fff" : KIT.ink, padding: "0 20px 6px 20px", borderRadius: 10, transform: `rotateX(${flip.toFixed(1)}deg)`, fontFamily: SAIRA, fontWeight: 900, fontSize: fs(boxT, 96, 40), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{boxT}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Bars: React.FC<{ l: number; from: number; to: number }> = ({ l, from, to }) => {
  const lit = Math.round(interpolate(l - 12, [0, 8 * Math.max(1, Math.abs(from - to))], [from, to], CL));
  return (
    <svg width={118} height={63} viewBox="0 0 150 80">
      {Array.from({ length: 5 }, (_, i) => { const h = 22 + i * 14; return <rect key={i} x={i * 32} y={80 - h} width={22} height={h} rx={6} fill={i < lit ? KIT.mint : "rgba(255,255,255,0.16)"} />; })}
    </svg>
  );
};
const Trend: React.FC<{ l: number }> = ({ l }) => {
  const k = interpolate(l - 8, [0, 24], [0, 1], { ...CL, easing: EX }), L = 190;
  return (
    <svg width={118} height={63} viewBox="0 0 150 80" style={{ overflow: "visible" }}>
      <polyline points="4,70 42,56 74,62 138,12" fill="none" stroke={KIT.mint} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${(L * k).toFixed(1)} ${L}`} />
      <polygon points="146,4 118,10 138,30" fill={KIT.mint} opacity={interpolate(k, [0.85, 1], [0, 1], CL)} />
    </svg>
  );
};

export const ETiles: React.FC<P<"etiles">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.tiles.length, GAP = 22, tw = (CW - GAP * (n - 1)) / n, T = H * el.y;
  const cues = el.tiles.map((_, i) => cueF(el, i, fps, 0.2 + i * 2));
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  // finché c'è un solo riquadro sta al centro; quando arriva il secondo scivola al suo posto
  const side = n > 1 ? interpolate(local - cues[1], [-2, 14], [0, 1], { ...CL, easing: EX }) : 1;
  const fsAll = Math.max(64, Math.min(n > 1 ? 92 : 104, Math.floor((tw - 72) / (Math.max(...el.tiles.flatMap((t) => t.lines.map((x) => x.length))) * 0.49)))), fsOf = (_t: { lines: string[] }) => fsAll;
  const TH = 30 + 84 + 14 + Math.max(...el.tiles.map((t) => t.lines.length * fsOf(t) * 1.1)) + 30;
  return (
    <AbsoluteFill style={{ opacity: 1 - outK, transform: `translateY(${(outK * 40).toFixed(1)}px)` }}>
      {el.tiles.map((t, i) => {
        const l = local - cues[i];
        if (l < 0) return null;
        const k = interpolate(l, [0, 12], [0, 1], { ...CL, easing: EX }), fsB = fsOf(t);
        const x = CX + i * (tw + GAP) + (n > 1 && i === 0 ? (1 - side) * (CW - tw) / 2 : 0);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: T, width: tw, height: TH, opacity: Math.min(1, k * 1.8), transform: `translateY(${((1 - k) * 70).toFixed(1)}px) scale(${(0.92 + 0.08 * k).toFixed(3)})`, ...TILE }}>
            <div style={{ position: "absolute", left: 34, right: 34, top: 30, height: 84, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 64, lineHeight: 1, color: KIT.mint, textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{t.label}</div>
              {t.viz === "bars" ? <Bars l={l} from={t.from ?? 5} to={t.to ?? 2} /> : <Trend l={l} />}
            </div>
            <div style={{ position: "absolute", left: 34, right: 34, top: 30 + 84 + 14, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              {t.lines.map((s, j) => {
                const a = interpolate(l - 6 - j * 5, [0, 12], [0, 1], { ...CL, easing: EX }), boxed = t.box && j === t.lines.length - 1;
                return (
                  <div key={j} style={{ clipPath: a < 1 ? "inset(-10px -40px -4px -40px)" : undefined }}>
                    <div style={{ display: "inline-block", transform: `translateY(${((1 - a) * 105).toFixed(1)}%)`, backgroundColor: boxed ? KIT.mint : "transparent", color: boxed ? KIT.ink : "#fff", padding: boxed ? "0 14px 4px 14px" : 0, marginLeft: boxed ? -14 : 0, borderRadius: 8, fontFamily: SAIRA, fontWeight: 900, fontSize: fsB, lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const hexPts = (cx: number, cy: number, r: number) => Array.from({ length: 6 }, (_, i) => `${(cx + r * Math.cos((i * 60 * Math.PI) / 180)).toFixed(1)},${(cy + r * Math.sin((i * 60 * Math.PI) / 180)).toFixed(1)}`).join(" ");
const GLOW = "drop-shadow(0 0 9px rgba(212,255,186,0.55)) drop-shadow(0 3px 8px rgba(0,0,0,0.55))";

export const ELab: React.FC<P<"elab">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 1), c2 = cueF(el, 2, fps, 2.4);
  const k = Math.min(el.hardIn ? 1 : interpolate(local, [0, 12], [0, 1], CL), el.hardOut ? 1 : interpolate(durF - local, [0, 8], [0, 1], CL));
  const T = H * el.y, t = local / fps, l0 = local - c0, l1 = local - c1, l2 = local - c2;
  const draw = el.draw, DH = draw === "eq" ? 0 : 132;
  const fsBig = el.bigSerif ? Math.max(96, Math.min(176, Math.floor(940 / (el.big.length * 0.4)))) : Math.max(64, Math.min(el.max ?? 132, Math.floor(900 / (el.big.length * 0.47))));
  const fsSub = el.subCaps ? Math.max(64, Math.min(96, Math.floor(900 / ((el.sub ?? " ").length * 0.47)))) : Math.max(64, Math.min(84, Math.floor(920 / ((el.sub ?? " ").length * 0.4))));
  // particelle che escono da dietro la persona
  const ox = (el.cx ?? 0.5) * W, oy = (el.cyP ?? 0.5) * H, pk = interpolate(l0, [0, 30], [0, 1], CL);
  return (
    <AbsoluteFill>
      {el.cut ? (
        <>
          <AbsoluteFill style={{ backdropFilter: `blur(${(k * 6).toFixed(1)}px) saturate(${(1 - 0.35 * k).toFixed(2)})`, WebkitBackdropFilter: `blur(${(k * 6).toFixed(1)}px) saturate(${(1 - 0.35 * k).toFixed(2)})` }} />
          <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(14,36,8,${0.66 * k}) 0%, rgba(14,30,12,${0.6 * k}) 55%, rgba(10,18,12,${0.5 * k}) 100%)` }} />
          <AbsoluteFill style={{ opacity: k }}>
            {Array.from({ length: 56 }, (_, i) => {
              const ang = i * 2.39996 + 0.4, sp = 0.16 + ((i * 37) % 11) / 55, f = (t * sp + ((i * 53) % 17) / 17) % 1, r = 150 + f * 900, sz = 16 + ((i * 29) % 7) * 5;
              const a = Math.sin(Math.PI * f) * pk * (i < 56 * pk + 4 ? 1 : 0);
              return <div key={i} style={{ position: "absolute", left: ox + Math.cos(ang) * r * 0.72 - sz / 2, top: oy + Math.sin(ang) * r - sz / 2, width: sz, height: sz, borderRadius: "50%", backgroundColor: i % 3 === 0 ? "#9BC47A" : KIT.mint, opacity: a * (i % 3 === 0 ? 0.7 : 0.9), filter: `blur(${sz > 26 ? 3 : 1}px)`, boxShadow: "0 0 14px rgba(212,255,186,0.6)" }} />;
            })}
          </AbsoluteFill>
          <Sequence from={Math.round((el.cutFrom ?? 0) * fps)} layout="none">
            <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
          </Sequence>
        </>
      ) : (
        <div style={{ position: "absolute", left: 0, top: T - 190, width: W, height: H - T + 190, background: `linear-gradient(180deg, rgba(14,34,8,0) 0%, rgba(14,34,8,${0.7 * k}) 34%, rgba(12,24,12,${0.74 * k}) 100%)` }} />
      )}
      {/* disegno */}
      {draw !== "eq" ? (
        <svg width={W} height={DH + 40} viewBox={`0 0 ${W} ${DH + 40}`} style={{ position: "absolute", left: 0, top: T - 20, overflow: "visible", opacity: k, filter: GLOW }}>
          {draw === "chain" ? (() => {
            const N = 7, pts = Array.from({ length: N }, (_, i) => ({ x: W / 2 + (i - (N - 1) / 2) * 96, y: 86 + (i % 2 ? -30 : 30) * (0.82 + 0.18 * Math.sin(t * 2.2 + i * 0.9)) }));
            return (
              <>
                {pts.slice(1).map((q, i) => { const a = interpolate(l0 - 4 - i * 3, [0, 6], [0, 1], CL), p0 = pts[i]; return <line key={`l${i}`} x1={p0.x} y1={p0.y} x2={p0.x + (q.x - p0.x) * a} y2={p0.y + (q.y - p0.y) * a} stroke={KIT.mint} strokeWidth={7} strokeLinecap="round" opacity={a > 0 ? 1 : 0} />; })}
                {pts.map((q, i) => { const a = interpolate(l0 - i * 3, [0, 5, 9], [0, 1.22, 1], CL), r = i % 3 === 0 ? 27 : 20; return <circle key={i} cx={q.x} cy={q.y} r={r * a} fill={i % 3 === 0 ? KIT.mint : "#1B3A12"} stroke={KIT.mint} strokeWidth={7} />; })}
              </>
            );
          })() : null}
          {draw === "dock" ? (() => {
            const x0 = 170, cy = 86, tail = [[40, 0], [78, -26], [116, 0], [154, -26], [192, 0], [230, -26], [268, 0]].map(([x, y]) => `${x0 + x},${cy + y}`).join(" "), TL = 330, HX = x0 + 292;
            const xr = 838, d = interpolate(l2 - 6, [0, 20], [0, xr - HX], { ...CL, easing: Easing.bezier(0.5, 0, 0.15, 1) }), dk = interpolate(l0, [0, 26], [0, 1], { ...CL, easing: EX }), rk = interpolate(l2 + 6, [0, 10], [0, 1], CL), locked = l2 - 26;
            return (
              <>
                {/* recettore: una culla aperta verso sinistra, con il gambo */}
                <g opacity={rk}>
                  <path d={`M ${xr - 6} ${cy - 44} A 46 46 0 1 1 ${xr - 6} ${cy + 44}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
                  <line x1={xr + 46} y1={cy} x2={xr + 150} y2={cy} stroke="#fff" strokeWidth={13} strokeLinecap="round" />
                  <line x1={xr + 150} y1={cy - 40} x2={xr + 150} y2={cy + 40} stroke="#fff" strokeWidth={13} strokeLinecap="round" />
                </g>
                {locked >= 0 ? [0, 9].map((o) => { const f = interpolate(locked - o, [0, 22], [0, 1], CL); return f > 0 && f < 1 ? <circle key={o} cx={xr} cy={cy} r={40 + f * 120} fill="none" stroke={KIT.mint} strokeWidth={6} opacity={0.8 * (1 - f)} /> : null; }) : null}
                <g transform={`translate(${d.toFixed(1)} ${(Math.sin(t * 2.4) * 5 * (locked >= 0 ? 0 : 1)).toFixed(1)})`}>
                  <polygon points={hexPts(x0, cy, 40)} fill="none" stroke={KIT.mint} strokeWidth={8} strokeLinejoin="round" strokeDasharray={`${(240 * dk).toFixed(1)} 240`} />
                  <polygon points={hexPts(x0, cy, 24)} fill="none" stroke={KIT.mint} strokeWidth={4} strokeLinejoin="round" opacity={0.6 * interpolate(dk, [0.6, 1], [0, 1], CL)} strokeDasharray="24 24" />
                  <polyline points={tail} fill="none" stroke={KIT.mint} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${(TL * interpolate(dk, [0.3, 1], [0, 1], CL)).toFixed(1)} ${TL}`} />
                  <circle cx={HX} cy={cy} r={24 * interpolate(dk, [0.8, 0.92, 1], [0, 1.2, 1], CL)} fill={KIT.mint} />
                </g>
              </>
            );
          })() : null}
          {draw === "waves" ? [0, 1, 2].map((j) => {
            const amp = interpolate(l0, [0, durF - c0], [30 - j * 6, 7], CL), ph = t * (2.2 - j * 0.3) + j * 1.7;
            const dd = Array.from({ length: 37 }, (_, i) => `${i === 0 ? "M" : "L"} ${(60 + i * 26.7).toFixed(1)} ${(40 + j * 28 + Math.sin(i * 0.42 + ph) * amp).toFixed(1)}`).join(" ");
            return <path key={j} d={dd} fill="none" stroke={KIT.mint} strokeWidth={6} strokeLinecap="round" opacity={(0.9 - j * 0.28) * interpolate(l0 - j * 4, [0, 10], [0, 1], CL)} />;
          }) : null}
        </svg>
      ) : null}
      {/* scritte */}
      <div style={{ position: "absolute", left: 0, top: T + DH - 70, width: W, height: 380, background: "radial-gradient(ellipse at 50% 46%, rgba(8,14,8,0.6) 0%, rgba(8,14,8,0.32) 46%, rgba(8,14,8,0) 72%)", opacity: k * interpolate(l1, [-4, 8], [0, 1], CL) }} />
      <div style={{ position: "absolute", left: 0, top: T + DH, width: W, textAlign: "center", opacity: k }}>
        {el.small ? (
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 72, lineHeight: 1.1, color: "#fff", textShadow: SOFT, opacity: interpolate(l0 - 6, [0, 10], [0, 1], CL), whiteSpace: "nowrap" }}>{el.small}</div>
        ) : null}
        <div style={{ fontFamily: el.bigSerif ? SERIF : SAIRA, fontStyle: el.bigSerif ? "italic" : "normal", fontWeight: el.bigSerif ? 400 : 900, fontSize: fsBig, lineHeight: 1.06, color: el.bigSerif ? KIT.mint : "#fff", textShadow: SOFT, textTransform: el.bigSerif ? "none" : "uppercase", whiteSpace: "nowrap", letterSpacing: el.bigSerif ? 0 : 1.5 }}>
          {el.big.split("").map((ch, i) => {
            const a = interpolate(l1 - i * 0.9, [0, 9], [0, 1], { ...CL, easing: EX });
            return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: a, transform: `translateY(${((1 - a) * 34).toFixed(1)}px)`, filter: a < 0.98 ? `blur(${((1 - a) * 8).toFixed(1)}px)` : undefined }}>{ch}</span>;
          })}
        </div>
        {el.sub ? (
          <div style={{ clipPath: l2 < 14 ? "inset(-10px -200px -4px -200px)" : undefined, marginTop: el.subCaps ? 4 : -2 }}>
            <div style={{ fontFamily: el.subCaps ? SAIRA : SERIF, fontStyle: el.subCaps ? "normal" : "italic", fontWeight: el.subCaps ? 900 : 400, fontSize: fsSub, lineHeight: 1.12, color: el.subCaps ? "#fff" : KIT.mint, textShadow: SOFT, textTransform: el.subCaps ? "uppercase" : "none", whiteSpace: "nowrap", opacity: l2 < 0 ? 0 : 1, transform: `translateY(${((1 - interpolate(l2, [0, 14], [0, 1], { ...CL, easing: EX })) * 105).toFixed(1)}%)` }}>{el.sub}</div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
