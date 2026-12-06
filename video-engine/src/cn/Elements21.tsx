import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J2 (non siamo tutti uguali), schemi della seconda bacheca non usati in J1:
   `soft2` = parolone morbide in minuscolo sul petto (schema 3) · `route` = percorso tratteggiato con il segnaposto sotto la scritta ·
   `dayline` = cursore della giornata: alba, sole, luna (schema 8) · `rewrite` = la barra passa, cancella e riscrive le righe (schema 10) ·
   `alarm` = sveglia che suona + scritta · `press` = parola schiacciata da due frecce, poi barrata ·
   `halo` = fondo chiaro con un disco verde dietro Daniele scontornato (schema 11): si apre a cerchio, finisce sullo stacco. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DARK = "#2F4D1E";

/* ───────── soft2: parolone morbide in minuscolo (niente contorno, ombra larga); una riga per cue ───────── */
export const Soft2: React.FC<P<"soft2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", fontFamily: FONT, opacity: out8(local, durF) }}>
      {el.lines.map((ln, i) => {
        const l = local - cueF(el, i, fps, i * 0.6), fs = fit(ln, 1010, el.size ?? 176), ws = ln.split(" ");
        return (
          <div key={i} style={{ fontWeight: 900, fontSize: fs, lineHeight: 0.94, letterSpacing: -3, whiteSpace: "nowrap" }}>
            {ws.map((w, j) => { const lw = l - j * 3, s = soft(lw, fps), lime = !!el.lime && w.toLowerCase().includes(el.lime.toLowerCase()); return (
              <span key={j} style={{ display: "inline-block", marginRight: j < ws.length - 1 ? fs * 0.2 : 0, color: lime ? BRAND.lime : CREAM, opacity: clamp01(lw / 4) * 0.95, filter: lw < 7 ? `blur(${Math.max(0, 1 - lw / 7) * 14}px)` : undefined, transform: `translateY(${(1 - s) * 50}px) scale(${0.9 + 0.1 * s})`, textShadow: "0 10px 34px rgba(0,0,0,0.62), 0 2px 7px rgba(0,0,0,0.55)" }}>{w}</span>
            ); })}
          </div>
        );
      })}
    </div>
  );
};

/* ───────── route: riga piccola + scritta, sotto un percorso tratteggiato che si disegna fino al segnaposto ───────── */
export const Route: React.FC<P<"route">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), l0 = local - c0, fs = fit(el.big, 860, 112), ws = el.big.split(" ");
  const k = interpolate(l0, [2, 20], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), pin = pop(l0 - 19, fps);
  const d = "M130 58 C 270 -6, 380 112, 540 54 S 800 0, 930 46";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div style={{ marginTop: 18, ...BIG(fs, false) }}>
        {ws.map((w, j) => <span key={j} style={{ display: "inline-block", marginRight: j < ws.length - 1 ? fs * 0.24 : 0, color: el.lime && w.toLowerCase().includes(el.lime.toLowerCase()) ? BRAND.lime : BRAND.white, ...slam(l0 - j * 4, fps, 0.3) }}>{w}</span>)}
      </div>
      <svg width={W} height={110} style={{ position: "absolute", left: 0, top: 96 + fs + 66, overflow: "visible", filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.75))" }}>
        <defs><clipPath id={`rt${start}`}><rect x={0} y={-80} width={110 + 850 * k} height={260} /></clipPath></defs>
        <g clipPath={`url(#rt${start})`} opacity={k > 0 ? 1 : 0}>
          <path d={d} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
          <path d={d} fill="none" stroke={CREAM} strokeWidth={9} strokeLinecap="round" strokeDasharray="4 24" />
        </g>
        <circle cx={130} cy={58} r={15} fill={CREAM} stroke={INK} strokeWidth={6} opacity={clamp01(l0 / 3)} />
        {/* segnaposto all'arrivo */}
        <g transform={`translate(930 46) scale(${pin})`} opacity={l0 >= 19 ? 1 : 0}><path d="M0 0 C -30 -34, -34 -52, -34 -66 A34 34 0 1 1 34 -66 C 34 -52, 30 -34, 0 0 Z" fill={BRAND.lime} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><circle cx={0} cy={-66} r={12} fill={INK} /></g>
      </svg>
    </div>
  );
};

/* ───────── dayline: il cursore della giornata. Le tre tappe sono lì dall'inizio, il pomello va su quella detta ───────── */
const DAY: Record<string, React.ReactNode> = {
  rise: <><path d="M10 74 H90" /><path d="M28 74 A22 22 0 0 1 72 74" /><path d="M50 40 V26 M22 52 l-9 -8 M78 52 l9 -8" /></>,
  sun: <><circle cx={50} cy={50} r={17} /><path d="M50 18 V8 M50 92 V82 M18 50 H8 M92 50 H82 M27 27 l-7 -7 M80 80 l-7 -7 M73 27 l7 -7 M20 80 l7 -7" /></>,
  moon: <path d="M64 16 A36 36 0 1 0 84 66 A28 28 0 1 1 64 16 Z" />,
};
export const Dayline: React.FC<P<"dayline">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const xs = [170, 540, 910], ty = 112, cs = el.stops.map((_, i) => cueF(el, i, fps, 1.5 + i * 2));
  let cur = -1; cs.forEach((c, i) => { if (local >= c) cur = i; });
  // pomello: fermo alla prima tappa finché non arriva la sua parola, poi scivola da una tappa all'altra
  const kx = xs[0] + cs.slice(1).reduce((a, c, i) => a + interpolate(local - c, [0, 11], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }) * (xs[i + 1] - xs[i]), 0);
  const inn = soft(local, fps), lc = cur >= 0 ? local - cs[cur] : -1, label = cur >= 0 ? el.stops[cur].text : "";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 260, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) * clamp01(local / 4) }}>
      <svg width={W} height={160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 6px 7px rgba(0,0,0,0.75))" }}>
        <path d={`M${xs[0]} ${ty} H${xs[0] + (xs[2] - xs[0]) * inn}`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
        <path d={`M${xs[0]} ${ty} H${xs[0] + (xs[2] - xs[0]) * inn}`} stroke={CREAM} strokeWidth={12} strokeLinecap="round" opacity={0.75} />
        {cur >= 0 ? <path d={`M${xs[0]} ${ty} H${kx}`} stroke={BRAND.lime} strokeWidth={12} strokeLinecap="round" /> : null}
        {el.stops.map((st, i) => { const on = i === cur, l = local - cs[i], p = l >= 0 ? pop(l, fps) : 0; return (
          <g key={i} opacity={clamp01((local - 3 - i * 3) / 4)}>
            <circle cx={xs[i]} cy={ty} r={13} fill={i <= cur ? BRAND.lime : CREAM} stroke={INK} strokeWidth={6} />
            <g transform={`translate(${xs[i]} 40) scale(${0.84 * (1 + (on ? (1 - p) * 0.5 : 0))}) translate(-50 -50)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <g stroke={INK} strokeWidth={17}>{DAY[st.icon]}</g>
              <g stroke={on ? BRAND.lime : CREAM} strokeWidth={8} opacity={on ? 1 : 0.85}>{DAY[st.icon]}</g>
            </g>
          </g>
        ); })}
        {cur >= 0 ? <circle cx={kx} cy={ty} r={30} fill={BRAND.lime} stroke={INK} strokeWidth={8} style={{ filter: "drop-shadow(0 0 14px rgba(149,255,0,0.8))" }} /> : null}
      </svg>
      {cur >= 0 ? <div key={cur} style={{ position: "absolute", left: 0, width: W, top: 158, textAlign: "center", ...BIG(fit(label, 900, 98), true), ...slam(lc, fps, 0.3) }}>{label}</div> : null}
    </div>
  );
};

/* ───────── rewrite: due righe; una barra passa, cancella e riscrive (cues: riga 1, riga 2, riscrittura 1, riscrittura 2) ───────── */
export const Rewrite: React.FC<P<"rewrite">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const fs = Math.min(...[...el.a, ...el.b].map((t) => fit(t, 880, 122)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      {el.a.map((ta, i) => {
        const la = local - cueF(el, i, fps, 0.6 + i * 0.8), lb = local - cueF(el, el.a.length + i, fps, 2.4 + i * 0.8);
        const k = interpolate(lb, [0, 10], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), pct = 6 + k * 88;
        return (
          <div key={i} style={{ position: "relative", height: fs * 1.04, marginTop: i ? 0 : 20 }}>
            <div style={{ position: "absolute", left: 0, width: W, top: 0, ...BIG(fs, false), ...slam(la, fps, 0.3), clipPath: `inset(-40px 0 -40px ${k > 0 ? pct : 0}%)` }}>{ta}</div>
            <div style={{ position: "absolute", left: 0, width: W, top: 0, ...BIG(fs, true), clipPath: `inset(-40px ${100 - pct}% -40px 0)`, opacity: k > 0 ? 1 : 0 }}>{el.b[i]}</div>
            {k > 0 && k < 1 ? <div style={{ position: "absolute", left: `${pct}%`, top: -8, width: 16, height: fs + 16, marginLeft: -8, borderRadius: 8, background: BRAND.lime, border: `5px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 0 26px rgba(149,255,0,0.9)" }} /> : null}
          </div>
        );
      })}
    </div>
  );
};

/* ───────── alarm: la sveglia che suona accanto alla scritta, poi la parola sotto (cue 0) ───────── */
export const Alarm: React.FC<P<"alarm">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.8), l0 = local - c0, fb = fit(el.big, 560, 124), ft = fit(el.tail, 900, 128);
  const ring = local > 4 && l0 < 0 ? Math.sin(local * 2.3) * 8 : 0, inn = pop(local, fps), S = 190;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30, height: S }}>
        <svg width={S} height={S} viewBox="0 0 150 150" style={{ overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.7))", transform: `scale(${inn}) rotate(${ring}deg)`, flex: "none" }}>
          <path d="M44 128 l-12 14 M106 128 l12 14" stroke={INK} strokeWidth={11} strokeLinecap="round" />
          <circle cx={36} cy={34} r={19} fill={BRAND.lime} stroke={INK} strokeWidth={7} /><circle cx={114} cy={34} r={19} fill={BRAND.lime} stroke={INK} strokeWidth={7} />
          <circle cx={75} cy={84} r={54} fill={CREAM} stroke={INK} strokeWidth={9} />
          <path d="M75 84 V52 M75 84 L96 96" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
          <circle cx={75} cy={84} r={7} fill={INK} />
          {/* onde dello squillo */}
          {l0 < 0 ? [0, 1].map((s) => <path key={s} d={s ? "M138 60 q16 24 0 48" : "M12 60 q-16 24 0 48"} fill="none" stroke={CREAM} strokeWidth={7} strokeLinecap="round" opacity={0.35 + 0.65 * Math.abs(Math.sin(local * 0.55))} />) : null}
        </svg>
        <div style={{ textAlign: "left" }}>
          <div style={{ ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div>
          <div style={{ marginTop: 8, ...BIG(fb, false), transformOrigin: "0 50%", ...slam(local - 5, fps, 0.3) }}>{el.big}</div>
        </div>
      </div>
      <div style={{ marginTop: 14, textAlign: "center", ...BIG(ft, true), ...slam(l0, fps, 0.5) }}>{el.tail}</div>
    </div>
  );
};

/* ───────── press: due frecce schiacciano la parola (cue 0), poi la riga la cancella ───────── */
export const Press: React.FC<P<"press">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1), l0 = local - c0, fs = fit(el.big, 700, 140);
  const sq = interpolate(l0, [0, 9], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) }), half = (em(el.big) * fs) / 2 * (1 + 0.24 * (1 - sq));
  const st = interpolate(l0, [11, 18], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), shake = l0 >= 9 && l0 < 15 ? Math.sin(l0 * 2.6) * (15 - l0) * 0.9 : 0;
  const arrow = (dir: number) => (
    <svg width={90} height={fs} viewBox={`0 0 90 ${fs}`} style={{ position: "absolute", top: 0, left: W / 2 + dir * (half + 34 + (1 - sq) * 150) - 45, overflow: "visible", opacity: clamp01(l0 / 3) * (1 - clamp01((l0 - 12) / 4)), filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.75))" }}>
      <g transform={`translate(45 ${fs / 2}) scale(${-dir} 1)`}><path d="M-34 0 H30 M6 -26 L32 0 L6 26" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><path d="M-34 0 H30 M6 -26 L32 0 L6 26" fill="none" stroke={BRAND.lime} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div style={{ position: "relative", marginTop: 22, height: fs }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, ...BIG(fs, false), letterSpacing: `${(1 - sq) * 0.24}em`, paddingLeft: `${(1 - sq) * 0.24}em`, boxSizing: "border-box", opacity: clamp01(l0 / 3), transform: `translateX(${shake}px) scaleX(${1 - 0.06 * Math.sin(Math.PI * clamp01((l0 - 7) / 6))})` }}>{el.big}</div>
        {arrow(-1)}{arrow(1)}
        <div style={{ position: "absolute", left: W / 2 - half - 26, top: fs * 0.44, width: (half * 2 + 52) * st, height: Math.max(14, fs * 0.1), borderRadius: 9, background: BRAND.lime, border: `5px solid ${INK}`, boxSizing: "border-box", transform: "rotate(-3deg)", transformOrigin: "0 50%", opacity: st > 0 ? 1 : 0, boxShadow: "0 0 22px rgba(149,255,0,0.7)" }} />
      </div>
    </div>
  );
};

/* ───────── halo: fondo chiaro + disco verde con gli anelli dietro Daniele (scontorno largo). Si apre a cerchio dentro l'inquadratura
   (a grandezza piena lo scontorno combacia con il video), poi Daniele arretra; finisce sullo stacco del girato. cue 0 = parola grande ───────── */
export const Halo: React.FC<P<"halo">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, k = interpolate(local, [0, 8], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const bk = interpolate(local, [4, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), back = el.scale ?? 0.7, sc = 1 - (1 - back) * bk;
  const c0 = cueF(el, 0, fps, 0.5), l0 = local - c0, fs = fit(el.big, 950, 172), top = H * (el.titleY ?? 0.108), cy = H - back * (H - H * 0.21), R = 390;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ clipPath: `circle(${k * 135}% at 50% 42%)`, background: "radial-gradient(90% 60% at 50% 42%, #FCFAF2 0%, #F4F1E5 50%, #E4DFCB 100%)" }}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {[0, 1, 2].map((i) => { const ph = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={W / 2} cy={cy} r={R + ph * 300} fill="none" stroke={BRAND.green} strokeWidth={14 - ph * 9} opacity={0.5 * (1 - ph) * bk} />; })}
          <circle cx={W / 2} cy={cy} r={R * (0.7 + 0.3 * bk)} fill={BRAND.green} />
          <circle cx={W / 2} cy={cy} r={R * (0.7 + 0.3 * bk) - 26} fill="none" stroke={BRAND.lime} strokeWidth={8} opacity={0.85} strokeDasharray="2 30" strokeLinecap="round" transform={`rotate(${t * 22} ${W / 2} ${cy})`} />
        </svg>
        <div style={{ position: "absolute", left: 0, width: W, top, display: "flex", flexDirection: "column", alignItems: "center", textTransform: "uppercase" }}>
          <div style={{ height: 88, fontWeight: 700, fontSize: 62, color: DARK, ...small2(serif, 64), WebkitTextStroke: undefined, opacity: clamp01((local - 3) / 5), whiteSpace: "nowrap" }}>{el.small}</div>
          <div style={{ position: "relative", fontWeight: 900, fontSize: fs, lineHeight: 1, color: DARK, whiteSpace: "nowrap", ...slam(l0, fps, 0.45) }}>
            {el.big}
            <div style={{ position: "absolute", left: 0, bottom: -16, height: 16, borderRadius: 8, background: BRAND.lime, border: `4px solid ${DARK}`, boxSizing: "border-box", width: `${interpolate(l0, [5, 15], [0, 100], { ...CL, easing: Easing.out(Easing.cubic) })}%`, opacity: l0 > 5 ? 1 : 0 }} />
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${sc})`, transformOrigin: "50% 100%", filter: `${GRADE} drop-shadow(0 0 ${30 * bk}px rgba(11,15,10,0.35))` }}>
        <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
          <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: (W - (el.cutW ?? W)) / 2, top: 0, width: el.cutW ?? W, height: H }} />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
