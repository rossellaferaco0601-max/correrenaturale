import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie H · grafiche del reel H8 (il 70-80 % in marce aerobiche): `kick` = due parole che arrivano dai lati e si scontrano ·
   `donut` = anello che si riempie fino alla quota + numeri che salgono · `trend` = linea che sale piano con i punti (indizi: riga piccola, poi titolo) ·
   `listen` = onde d'ascolto che partono da un punto · `unlock` = lucchetto che si apre sulla parola · `gate` = casella che si spunta. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });

/* ───────── kick: riga piccola; le due parole arrivano dai lati opposti, si scontrano al centro (scintille) e si assestano ───────── */
export const Kick: React.FC<P<"kick">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.15), l = local - c0, fs = fit(`${el.a} ${el.b}`, 930, 150);
  const k = interpolate(l, [0, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) }), hit = l - 7, bump = hit >= 0 ? Math.sin(hit / 1.6) * Math.exp(-hit / 4) * 26 : 0, sq = hit >= 0 ? 1 - Math.exp(-hit / 3) * 0.12 * Math.cos(hit / 1.4) : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 250, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01(local / 4), transform: `translateY(${(1 - clamp01(local / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 88, display: "flex", justifyContent: "center", gap: fs * 0.24 }}>
        <span style={{ display: "inline-block", ...BIG(fs, false), opacity: clamp01(l / 2), filter: k < 1 ? `blur(${(1 - k) * 14}px)` : undefined, transform: `translateX(${(1 - k) * -620 - bump}px) scaleX(${sq})`, transformOrigin: "100% 50%" }}>{el.a}</span>
        <span style={{ display: "inline-block", ...BIG(fs, true), opacity: clamp01(l / 2), filter: k < 1 ? `blur(${(1 - k) * 14}px)` : undefined, transform: `translateX(${(1 - k) * 620 + bump}px) scaleX(${sq})`, transformOrigin: "0 50%" }}>{el.b}</span>
      </div>
      {hit >= 0 && hit < 10 ? <svg width={W} height={250} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {Array.from({ length: 8 }, (_, i) => { const an = (i / 8) * Math.PI * 2 + 0.4, r0 = 30 + hit * 12, cx = W / 2 - fs * 1.1, cy = 88 + fs / 2; return Math.abs(Math.cos(an)) > 0.92 ? null : <line key={i} x1={cx + Math.cos(an) * r0} y1={cy + Math.sin(an) * r0 * 0.9} x2={cx + Math.cos(an) * (r0 + 28)} y2={cy + Math.sin(an) * (r0 + 28) * 0.9} stroke={BRAND.lime} strokeWidth={8} strokeLinecap="round" opacity={1 - hit / 10} />; })}
      </svg> : null}
    </div>
  );
};

/* ───────── donut: anello che si riempie fino alla quota (pieno fino al minimo, tratteggiato fino al massimo) + numeri che salgono; poi la riga sotto ───────── */
export const Donut: React.FC<P<"donut">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.7), c1 = cueF(el, 1, fps, 3), l0 = local - c0, l1 = local - c1, inK = soft(local, fps);
  const k = interpolate(l0, [0, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }), R = 82, C = 2 * Math.PI * R, fs = fit(`${el.max}-${el.max}%`, 580, 176), fb = fit(el.b, 900, 100);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, height: 210, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
        <svg width={210} height={210} viewBox="-105 -105 210 210" style={{ filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.65))", opacity: clamp01(local / 3), transform: `scale(${0.6 + 0.4 * inK}) rotate(${(1 - inK) * -90}deg)` }}>
          <circle r={R} fill="rgba(11,15,10,0.7)" stroke={INK} strokeWidth={40} />
          <circle r={R} fill="none" stroke="rgba(244,241,229,0.35)" strokeWidth={28} />
          <circle r={R} fill="none" stroke={BRAND.lime} strokeWidth={28} strokeDasharray={`${(C * el.max * k) / 100} ${C}`} transform="rotate(-90)" opacity={0.45} />
          <circle r={R} fill="none" stroke={BRAND.lime} strokeWidth={28} strokeDasharray={`${(C * el.min * k) / 100} ${C}`} transform="rotate(-90)" style={{ filter: "drop-shadow(0 0 8px rgba(149,255,0,0.8))" }} />
          <circle r={18 + 4 * Math.sin(local / 5)} fill={BRAND.lime} opacity={0.9 * clamp01(l0 / 6)} />
        </svg>
        <div style={{ ...BIG(fs, true), ...slam(l0, fps, 0.3), fontVariantNumeric: "tabular-nums" }}>{Math.round(el.min * k)}-{Math.round(el.max * k)}%</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 218, textAlign: "center", ...BIG(fb, false), ...slam(l1, fps) }}>{el.b}</div>
    </div>
  );
};

/* ───────── trend: una linea sale piano, punto dopo punto, con l'area sotto; poi il titolo e la riga piccola ───────── */
export const Trend: React.FC<P<"trend">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.3), c1 = cueF(el, 1, fps, 0.9), l0 = local - c0, l1 = local - c1, fs = fit(el.big, 900, 120);
  const N = 6, x0 = 130, x1 = W - 150, y0 = 138, ys = [0, 14, 30, 50, 76, 110], pt = (i: number) => ({ x: x0 + ((x1 - x0) * i) / (N - 1), y: y0 - ys[i] });
  const u = interpolate(local, [3, 48], [0, N - 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }), sg = Math.min(N - 2, Math.floor(u)), p = u - sg, a = pt(sg), b = pt(sg + 1), hx = a.x + (b.x - a.x) * p, hy = a.y + (b.y - a.y) * p;
  const line = [...Array.from({ length: sg + 1 }, (_, i) => pt(i)), { x: hx, y: hy }], d = line.map((q, i) => `${i ? "L" : "M"}${q.x} ${q.y}`).join(" ");
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 350, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={W} height={160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.7))" }}>
        <line x1={x0 - 30} y1={y0 + 10} x2={x0 - 30 + (x1 - x0 + 70) * clamp01(local / 8)} y2={y0 + 10} stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
        <path d={`${d} L${hx} ${y0 + 6} L${x0} ${y0 + 6} Z`} fill="rgba(149,255,0,0.22)" />
        <path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: N }, (_, i) => (u >= i ? <circle key={i} cx={pt(i).x} cy={pt(i).y} r={13 * pop(local - 3 - i * 9, fps)} fill={CREAM} stroke={INK} strokeWidth={5} /> : null))}
        <circle cx={hx} cy={hy} r={17} fill={BRAND.lime} stroke={INK} strokeWidth={5} style={{ filter: "drop-shadow(0 0 12px rgba(149,255,0,0.8))" }} />
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: 172, textAlign: "center", ...SMALL(serif), opacity: clamp01(l0 / 4), transform: `translateY(${(1 - clamp01(l0 / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 172 + 76, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps) }}>{el.big}</div>
    </div>
  );
};

/* ───────── listen: onde d'ascolto che si allargano da un punto; accanto le due righe ───────── */
export const Listen: React.FC<P<"listen">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps), t = local / fps;
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 1.1), l0 = local - c0, l1 = local - c1, fa = fit(el.a, 610, 150), fb = fit(el.b, 610, 100), inK = soft(local, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 290, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={330} height={280} style={{ position: "absolute", left: 60, top: 0, overflow: "visible", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.7))", opacity: clamp01(local / 3), transform: `scale(${0.6 + 0.4 * inK})`, transformOrigin: "165px 140px" }}>
        {[0, 1, 2].map((i) => { const ph = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={165} cy={140} r={34 + ph * 104} fill="none" stroke={i === 0 ? BRAND.lime : CREAM} strokeWidth={10 - ph * 6} opacity={(1 - ph) * 0.95} />; })}
        <circle cx={165} cy={140} r={30 + 4 * Math.sin(t * 5.6)} fill={BRAND.lime} stroke={INK} strokeWidth={6} style={{ filter: "drop-shadow(0 0 14px rgba(149,255,0,0.8))" }} />
      </svg>
      <div style={{ position: "absolute", left: 390, top: 24, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
        <div style={{ ...BIG(fa, true), ...slam(l0, fps, 0.45), transformOrigin: "0 60%" }}>{el.a}</div>
        <div style={{ ...BIG(fb, false), opacity: clamp01(l1 / 3), transform: `translateX(${(1 - soft(l1, fps)) * 60}px)` }}>{el.b}</div>
      </div>
    </div>
  );
};

/* ───────── unlock: riga piccola; lucchetto chiuso accanto alla prima riga; sul secondo indizio si apre e arriva la riga lime ───────── */
export const Unlock: React.FC<P<"unlock">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), c1 = cueF(el, 1, fps, 2.4), c2 = cueF(el, 2, fps, 3.4), l0 = local - c0, l1 = local - c1, l2 = local - c2;
  const fa = fit(el.a, 720, 104), fb = fit(el.b, 900, 100), op = spring({ frame: l1, fps, config: { damping: 9, stiffness: 190, mass: 0.7 } }), open = l1 >= 0, shake = l1 >= 0 && l1 < 8 ? Math.sin(l1 * 2.2) * (8 - l1) * 0.8 : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 340, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01(local / 4), transform: `translateY(${(1 - clamp01(local / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 82, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <svg width={104} height={128} viewBox="0 0 104 128" style={{ overflow: "visible", filter: `drop-shadow(0 8px 10px rgba(0,0,0,0.65))${open ? " drop-shadow(0 0 12px rgba(149,255,0,0.7))" : ""}`, opacity: clamp01(local / 4), transform: `scale(${0.7 + 0.3 * soft(local, fps)}) rotate(${shake}deg)` }}>
          <g transform={`translate(0 ${-op * 14}) rotate(${op * 34} 78 58)`}><path d="M26 60 V40 a26 26 0 0 1 52 0 V60" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M26 60 V40 a26 26 0 0 1 52 0 V60" fill="none" stroke={open ? BRAND.lime : CREAM} strokeWidth={13} strokeLinecap="round" /></g>
          <rect x={8} y={56} width={88} height={66} rx={16} fill={open ? BRAND.lime : "#17240F"} stroke={open ? INK : CREAM} strokeWidth={6} />
          <circle cx={52} cy={84} r={9} fill={open ? INK : CREAM} /><rect x={48} y={86} width={8} height={20} rx={4} fill={open ? INK : CREAM} />
        </svg>
        <div style={{ ...BIG(fa, l2 < 0), ...slam(l0, fps, 0.3) }}>{el.a}</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 82 + Math.max(128, fa) + 12, textAlign: "center", ...BIG(fb, true), ...slam(l2, fps) }}>{el.b}</div>
    </div>
  );
};

/* ───────── gate: riga piccola; casella vuota accanto alla prima riga; sul secondo indizio la spunta si disegna e arriva la riga lime ───────── */
export const Gate: React.FC<P<"gate">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), c1 = cueF(el, 1, fps, 1.6), l0 = local - c0, l1 = local - c1, fa = fit(el.a, 740, 110), fb = fit(el.b, 900, 132), ck = interpolate(l1, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }), on = l1 >= 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 340, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), opacity: clamp01(local / 4), transform: `translateY(${(1 - clamp01(local / 5)) * 16}px)` }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 86, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
        <svg width={100} height={100} viewBox="0 0 100 100" style={{ overflow: "visible", filter: `drop-shadow(0 8px 10px rgba(0,0,0,0.65))${on ? " drop-shadow(0 0 12px rgba(149,255,0,0.7))" : ""}`, opacity: clamp01(l0 / 3), transform: `scale(${pop(l0, fps) * (1 + (on ? Math.max(0, 1 - l1 / 6) * 0.18 : 0))})` }}>
          <rect x={6} y={6} width={88} height={88} rx={20} fill="rgba(11,15,10,0.85)" stroke={on ? BRAND.lime : CREAM} strokeWidth={8} />
          <path d="M24 52 L43 70 L80 28" fill="none" stroke={BRAND.lime} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} opacity={on ? 1 : 0} />
        </svg>
        <div style={{ ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.a}</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: 86 + Math.max(100, fa) + 10, textAlign: "center", ...BIG(fb, true), ...slam(l1, fps, 0.5) }}>{el.b}</div>
    </div>
  );
};
