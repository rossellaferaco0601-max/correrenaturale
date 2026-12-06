import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J3 (la regolarità è tutto, con lo studio):
   `gopen` = apertura in sola grafica (prima bacheca, pin del 5/12): pannello scuro con la griglia, una linea lime che attraversa, le parole
   del parlato; lampo e si passa al volto · `notbut` = due pastiglie, la prima barrata, la seconda piena con la chiave ·
   `ticks` = tacche con il punto che salta a cadenza fissa · `link2` = due barre collegate che si riempiono una dopo l'altra ·
   `loop2` = anello con due frecce che si rincorrono + due voci · `balance` = asse che trova l'equilibrio ·
   `study` = fogli che galleggiano in profondità DIETRO Daniele (scontornato alla sua grandezza) e una scheda davanti (bacheca 2, schema 5) ·
   `sync` = due orologi che si mettono in fase · `week` = sette giorni che si spuntano a cadenza fissa. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── gopen: apertura in sola grafica; cue per ogni riga grande; esce con un lampo (non serve uno stacco) ───────── */
export const GOpen: React.FC<P<"gopen">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, flash = interpolate(local, [durF - 5, durF - 2], [0, 1], CL), line = interpolate(local, [2, 16], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const sizes = el.lines.map((ln) => fit(ln, 960, 196)), y0 = H * 0.36;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: "radial-gradient(90% 60% at 50% 42%, #23401A 0%, #142510 55%, #0A1208 100%)", opacity: interpolate(local, [durF - 2, durF], [1, 0], CL) }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 8 }, (_, i) => <path key={`v${i}`} d={`M${60 + i * 137} 0 V${H}`} stroke={CREAM} strokeWidth={2} opacity={0.06} />)}
        {Array.from({ length: 14 }, (_, i) => <path key={`h${i}`} d={`M0 ${70 + i * 137} H${W}`} stroke={CREAM} strokeWidth={2} opacity={0.06} />)}
        {/* quadrante che gira piano dietro le parole */}
        <g transform={`translate(${W / 2} ${H * 0.44}) rotate(${t * 14})`} opacity={0.2}>
          <circle r={430} fill="none" stroke={CREAM} strokeWidth={5} />
          {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M0 ${-430} v${i % 5 ? 22 : 48}`} stroke={CREAM} strokeWidth={i % 5 ? 4 : 8} transform={`rotate(${i * 6})`} />)}
        </g>
        {/* tacche agli angoli */}
        {[[70, 250, 1, 1], [W - 70, 250, -1, 1], [70, H - 420, 1, -1], [W - 70, H - 420, -1, -1]].map(([x, y, sx, sy], i) => <path key={i} d={`M${x} ${y + sy * 60} V${y} H${x + sx * 60}`} fill="none" stroke={CREAM} strokeWidth={6} opacity={0.5 * clamp01(local / 6)} />)}
        {/* la linea lime attraversa lo schermo e resta sotto le parole */}
        <path d={`M0 ${H * 0.635} H${W * line}`} stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 14px rgba(149,255,0,0.9))" }} />
        <circle cx={W * line} cy={H * 0.635} r={17} fill={BRAND.lime} opacity={line < 1 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: y0 - 96, textAlign: "center", fontWeight: 700, fontSize: 62, color: CREAM, ...small2(serif, 66), WebkitTextStroke: undefined, opacity: clamp01(local / 4) }}>{el.small ?? ""}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: y0, display: "flex", flexDirection: "column", alignItems: "center", textTransform: "uppercase" }}>
        {el.lines.map((ln, i) => { const l = local - cueF(el, i, fps, 0.2 + i * 0.9), last = i === el.lines.length - 1; return (
          <div key={i} style={{ fontWeight: 900, fontSize: sizes[i], lineHeight: 0.98, whiteSpace: "nowrap", color: last ? BRAND.lime : BRAND.white, textShadow: last ? "0 8px 0 rgba(11,15,10,0.6), 0 0 50px rgba(149,255,0,0.35)" : "0 8px 0 rgba(11,15,10,0.6)", ...slam(l, fps, 0.5) }}>{ln}</div>
        ); })}
      </div>
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ───────── notbut: «non questo, ma quello». cues: [voce barrata, voce piena] ───────── */
export const NotBut: React.FC<P<"notbut">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const la = local - cueF(el, 0, fps, 1), lb = local - cueF(el, 1, fps, 2.4), ph = 118, fa = fit(el.a, 560, 82), fb = fit(el.b, 600, 86);
  const st = interpolate(la, [9, 17], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), sa = soft(la, fps), sb = pop(lb, fps);
  const pill = (bg: string, bd: string): React.CSSProperties => ({ display: "inline-flex", alignItems: "center", gap: 22, height: ph, padding: "0 44px 0 26px", borderRadius: ph / 2, background: bg, border: `7px solid ${bd}`, boxSizing: "border-box", boxShadow: "0 12px 20px rgba(0,0,0,0.6)", whiteSpace: "nowrap" });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div style={{ marginTop: 20, opacity: clamp01(la / 3) * (1 - 0.4 * st), transform: `translateX(${-(1 - sa) * 200}px) scale(${1 - 0.06 * st})` }}>
        <div style={{ ...pill("rgba(11,15,10,0.72)", CREAM), position: "relative" }}>
          <svg width={74} height={74} viewBox="0 0 100 100"><circle cx={50} cy={50} r={38} fill="none" stroke={CREAM} strokeWidth={9} /><path d="M50 50 V28 M50 50 L66 60" stroke={CREAM} strokeWidth={9} strokeLinecap="round" /></svg>
          <span style={{ fontWeight: 900, fontSize: fa, color: BRAND.white, lineHeight: 1 }}>{el.a}</span>
          <div style={{ position: "absolute", left: "5%", top: "50%", height: 13, marginTop: -6, width: `${90 * st}%`, background: CREAM, borderRadius: 7, boxShadow: `0 0 0 4px ${INK}`, transform: "rotate(-3deg)", transformOrigin: "0 50%", opacity: st > 0 ? 1 : 0 }} />
        </div>
      </div>
      <div style={{ marginTop: 18, opacity: clamp01(lb / 2), transform: `scale(${0.6 + 0.4 * sb})` }}>
        <div style={{ ...pill(BRAND.lime, INK), boxShadow: "0 12px 20px rgba(0,0,0,0.6), 0 0 46px rgba(149,255,0,0.55)" }}>
          {/* la chiave gira nella toppa */}
          <svg width={74} height={74} viewBox="0 0 100 100" style={{ transform: `rotate(${(1 - soft(lb - 3, fps)) * -90}deg)` }}><circle cx={32} cy={50} r={19} fill="none" stroke={INK} strokeWidth={10} /><path d="M51 50 H90 M74 50 V66 M88 50 V62" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /></svg>
          <span style={{ fontWeight: 900, fontSize: fb, color: INK, lineHeight: 1 }}>{el.b}</span>
        </div>
      </div>
    </div>
  );
};

/* ───────── ticks: parola + fila di tacche con il punto che salta sempre con lo stesso passo; cue 1 = la parola cambia ───────── */
export const Beatline: React.FC<P<"beatline">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), c1 = cueF(el, 1, fps, 2.6), second = local >= c1, txt = second ? el.tail : el.big, l = local - (second ? c1 : c0), fs = fit(txt, 880, 126);
  const N = 11, x0 = 150, step = 78, beat = 9, lt = Math.max(0, local - c0), n = Math.floor(lt / beat), fr = (lt % beat) / beat, pos = n % N, ty = 84 + 126 + 106;
  const e = Easing.inOut(Easing.cubic)(fr), nx = pos === N - 1 ? x0 : x0 + (pos + 1) * step, cx = x0 + pos * step + (nx - (x0 + pos * step)) * e, cyy = ty - 50 - Math.sin(e * Math.PI) * 36;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: ty + 30, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div key={second ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: 84 + (126 - fs) / 2, textAlign: "center", ...BIG(fs, second), ...slam(l, fps, 0.35) }}>{txt}</div>
      <svg width={W} height={ty + 30} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: SH, opacity: clamp01((local - c0) / 4) }}>
        {Array.from({ length: N }, (_, i) => { const hit = i === pos ? 1 - fr : 0, hh = (i % 5 === 0 ? 46 : 30) + hit * 12; return (
          <g key={i}><path d={`M${x0 + i * step} ${ty} v${-hh}`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${x0 + i * step} ${ty} v${-hh}`} stroke={i === pos ? BRAND.lime : CREAM} strokeWidth={11} strokeLinecap="round" /></g>
        ); })}
        <circle cx={cx} cy={cyy} r={19} fill={BRAND.lime} stroke={INK} strokeWidth={7} style={{ filter: "drop-shadow(0 0 12px rgba(149,255,0,0.9))" }} />
      </svg>
    </div>
  );
};

/* ───────── link2: due barre collegate. cues: [riga 1, riga 2, la riga 2 cambia testo] ───────── */
export const Link2: React.FC<P<"link2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2].map((i) => cueF(el, i, fps, 0.4 + i * 1.6)), l0 = local - c[0], l1 = local - c[1], l2 = local - c[2], second = el.b2 !== undefined && l2 >= 0;
  const bw = 800, x0 = (W - bw) / 2, f0 = interpolate(l0, [3, 26], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), f1 = interpolate(l1, [3, 26], [0, 0.72], { ...CL, easing: Easing.out(Easing.cubic) }) + interpolate(l2, [0, 14], [0, 0.28], { ...CL, easing: Easing.out(Easing.cubic) });
  const tb = second ? el.b2! : el.b, fa = fit(el.a, 880, 96), fb = fit(tb, 880, 96), bar = (top: number, f: number, show: number) => (
    <div style={{ position: "absolute", left: x0, top, width: bw, height: 34, borderRadius: 17, background: "rgba(11,15,10,0.72)", border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,0.6)", opacity: show, overflow: "hidden" }}>
      <div style={{ width: `${f * 100}%`, height: "100%", background: BRAND.lime, borderRadius: 12, boxShadow: "0 0 20px rgba(149,255,0,0.8)" }} />
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 320, fontFamily: FONT, textTransform: "uppercase" }}>
      <div style={{ opacity: out8(local, durF) }}>
        <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.a}</div>
        {bar(104, f0, clamp01(l0 / 3))}
        {/* gomito: la prima barra spinge la seconda */}
        <svg width={W} height={60} style={{ position: "absolute", left: 0, top: 132, overflow: "visible", filter: SH, opacity: clamp01(l1 / 3) }}><path d={`M${x0 + bw - 40} 10 v22 M${x0 + bw - 58} 20 l18 18 l18 -18`} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div key={second ? 1 : 0} style={{ position: "absolute", left: 0, width: W, top: 178, textAlign: "center", ...BIG(fb, true), ...slam(second ? l2 : l1, fps, 0.3) }}>{tb}</div>
        {bar(282, f1, clamp01(l1 / 3))}
      </div>
    </div>
  );
};

/* ───────── loop2: anello con due frecce che si rincorrono + due voci (cues: [a, b]) ───────── */
export const Loop2: React.FC<P<"loop2">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const la = local - cueF(el, 0, fps, 1), lb = local - cueF(el, 1, fps, 2), S = 250, R = 86, t = local / fps, f = Math.min(fit(el.a, 560, 92), fit(el.b, 560, 92));
  const arc = (a0: number, col: string) => { const p = (a: number) => `${(S / 2 + R * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(S / 2 + R * Math.sin(a * Math.PI / 180)).toFixed(1)}`; return (
    <g transform={`rotate(${a0 + t * 150} ${S / 2} ${S / 2})`}>
      <path d={`M${p(0)} A${R} ${R} 0 0 1 ${p(140)}`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M${p(0)} A${R} ${R} 0 0 1 ${p(140)}`} fill="none" stroke={col} strokeWidth={20} strokeLinecap="round" />
      <g transform={`translate(${p(140)}) rotate(${140 + 180})`}><path d="M-26 10 L0 -24 L26 10 Z" fill={col} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>
    </g>
  ); };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 34, height: S }}>
        <svg width={S} height={S} style={{ overflow: "visible", filter: SH, transform: `scale(${pop(local, fps)})`, flex: "none" }}>{arc(0, la >= 0 ? BRAND.lime : CREAM)}{arc(180, lb >= 0 ? BRAND.lime : CREAM)}</svg>
        <div style={{ textAlign: "left" }}>
          <div style={{ ...SMALL(serif), ...rise(local - 2) }}>{el.small}</div>
          <div style={{ marginTop: 10, ...BIG(f, false), transformOrigin: "0 50%", ...slam(la, fps, 0.3) }}>{el.a}</div>
          <div style={{ marginTop: 8, ...BIG(f, true), transformOrigin: "0 50%", ...slam(lb, fps, 0.3) }}>{el.b}</div>
        </div>
      </div>
    </div>
  );
};

/* ───────── balance: l'asse oscilla e si ferma in piano sulla parola (cue 0) ───────── */
export const Balance: React.FC<P<"balance">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.6), l0 = local - c0, settle = interpolate(l0, [-6, 14], [1, 0], { ...CL, easing: Easing.out(Easing.cubic) });
  const ang = Math.sin(local * 0.21) * 11 * settle, bw = 620, by = 134, fs = fit(el.big, 880, 118), ball = -Math.sin(local * 0.21) * 190 * settle;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <svg width={W} height={130} style={{ position: "absolute", left: 0, top: 84, overflow: "visible", filter: SH, opacity: clamp01((local - 2) / 4) }}>
        <path d={`M${W / 2 - 46} 122 L${W / 2} 66 L${W / 2 + 46} 122 Z`} fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <g transform={`rotate(${ang} ${W / 2} 66)`}>
          <rect x={W / 2 - bw / 2} y={48} width={bw} height={22} rx={11} fill={settle < 0.05 ? BRAND.lime : CREAM} stroke={INK} strokeWidth={8} />
          <circle cx={W / 2 + ball} cy={22} r={24} fill={BRAND.lime} stroke={INK} strokeWidth={8} style={{ filter: settle < 0.05 ? "drop-shadow(0 0 14px rgba(149,255,0,0.9))" : undefined }} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: 84 + by, textAlign: "center", ...BIG(fs, true), ...slam(l0, fps, 0.4) }}>{el.big}</div>
    </div>
  );
};

/* ───────── study: fogli che galleggiano in profondità dietro Daniele + scheda davanti, sotto il mento ─────────
   Daniele resta alla sua grandezza (scontorno dal master, scripts/ai/cutout.py): entra ed esce in dissolvenza, non serve uno stacco. */
export const Study: React.FC<P<"study">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, k = Math.min(clamp01((local + 1) / 6), clamp01((durF - local) / 6)), c0 = cueF(el, 0, fps, 0.6), l0 = local - c0, cw = 940, fs = fit(el.big, cw - 100, 96), inn = soft(local - 2, fps);
  const sheets = [[90, 300, 0.62, 5, -8], [800, 240, 0.74, 3, 7], [210, 760, 0.5, 7, 5], [930, 700, 0.6, 5, -6], [60, 1220, 0.86, 2, 9], [880, 1180, 0.94, 0, -10], [520, 180, 0.46, 8, 3]];
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "rgba(20,37,16,0.55)", opacity: k }} />
      {sheets.map(([x, y, s, bl, r], i) => { const yy = y - t * (26 + s * 46), a = soft(local - i * 2, fps); return (
        <div key={i} style={{ position: "absolute", left: x - 150, top: yy - 190 + (1 - a) * 160, width: 300, height: 380, borderRadius: 18, background: "#F7F4EA", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", transform: `scale(${s}) rotate(${r + Math.sin(t * 0.9 + i) * 2.5}deg)`, filter: bl ? `blur(${bl}px)` : undefined, opacity: k * (0.5 + s * 0.5) * clamp01((local - i * 2) / 5), padding: 30, boxSizing: "border-box" }}>
          <div style={{ width: "62%", height: 22, borderRadius: 6, background: "#49762E" }} />
          {[92, 100, 84, 96, 70].map((w, j) => <div key={j} style={{ width: `${w}%`, height: 12, borderRadius: 6, background: "rgba(11,15,10,0.22)", marginTop: 20 }} />)}
          <svg width={240} height={110} style={{ marginTop: 22 }}><path d="M4 100 L50 70 L96 82 L142 40 L188 52 L236 10" fill="none" stroke="#49762E" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      ); })}
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      {/* scheda davanti: sotto il mento */}
      <div style={{ position: "absolute", left: (W - cw) / 2, top: H * el.y, width: cw, borderRadius: 30, background: "#F7F4EA", border: `7px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 22px 44px rgba(0,0,0,0.6)", padding: "30px 40px 36px", textAlign: "center", opacity: clamp01((local - 2) / 4) * clamp01((durF - local) / 6), transform: `translateY(${(1 - inn) * 110}px) rotate(${(1 - inn) * 4 - 1.2}deg)` }}>
        <div style={{ display: "inline-block", padding: "6px 26px", borderRadius: 30, background: BRAND.lime, border: `5px solid ${INK}`, fontWeight: 900, fontSize: 44, letterSpacing: 3, color: INK, textTransform: "uppercase", transform: `scale(${pop(local - 5, fps)})` }}>{el.tag}</div>
        <div style={{ marginTop: 14, color: "#2F4D1E", ...(serif ? { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 68, lineHeight: 1 } : { fontWeight: 700, fontSize: 54 }) }}>{el.small}</div>
        <div style={{ marginTop: 8, fontWeight: 900, fontSize: fs, lineHeight: 1, color: INK, textTransform: "uppercase", whiteSpace: "nowrap", opacity: clamp01(l0 / 3), transform: `scale(${1 + (1 - pop(l0, fps)) * 0.25})` }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── sync: due orologi; il secondo va per conto suo finché (cue 1) si mette in fase. cues: [scritta 1, fase, scritta 2] ───────── */
export const Sync: React.FC<P<"sync">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2].map((i) => cueF(el, i, fps, 0.5 + i * 1.2)), l1 = local - c[1], second = local >= c[2], txt = second ? el.b : el.a, lt = local - (second ? c[2] : c[0]), fs = fit(txt, 900, 100);
  const S = 196, a1 = local * 5.2, off = interpolate(l1, [0, 12], [1, 0], { ...CL, easing: Easing.out(Easing.cubic) }), a2 = a1 + off * (140 + Math.sin(local * 0.45) * 60), on = l1 >= 12;
  const clock = (x: number, ang: number, lit: boolean, sc: number) => (
    <g transform={`translate(${x} ${S / 2}) scale(${sc})`}>
      <circle r={86} fill={lit ? BRAND.lime : CREAM} stroke={INK} strokeWidth={10} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -70 v12" stroke={INK} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <path d="M0 0 V-52" stroke={INK} strokeWidth={11} strokeLinecap="round" transform={`rotate(${ang})`} /><circle r={9} fill={INK} />
    </g>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={W} height={S} style={{ overflow: "visible", filter: SH }}>
        <path d={`M${W / 2 - 110} ${S / 2} H${W / 2 + 110}`} stroke={INK} strokeWidth={22} strokeLinecap="round" opacity={clamp01((local - 4) / 4)} />
        <path d={`M${W / 2 - 110} ${S / 2} H${W / 2 + 110}`} stroke={on ? BRAND.lime : CREAM} strokeWidth={10} strokeLinecap="round" strokeDasharray={on ? undefined : "6 22"} opacity={clamp01((local - 4) / 4)} />
        {clock(W / 2 - 215, a1, true, pop(local, fps))}
        {clock(W / 2 + 215, a2, on, pop(local - 4, fps) * (1 + (on ? Math.max(0, 1 - (l1 - 12) / 8) * 0.14 : 0)))}
      </svg>
      <div key={second ? 1 : 0} style={{ marginTop: 20, textAlign: "center", ...BIG(fs, second), ...slam(lt, fps, 0.3) }}>{txt}</div>
    </div>
  );
};

/* ───────── week: due righe + i sette giorni che si spuntano a cadenza fissa (cues: [riga 1, riga 2]) ───────── */
export const Week: React.FC<P<"week">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), fa = fit(el.big, 900, 104), fb = fit(el.tail, 900, 104), D = 104, gap = 18, x0 = (W - (D * 7 + gap * 6)) / 2;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 350, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.big}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 112, textAlign: "center", ...BIG(fb, true), ...slam(l1, fps, 0.3) }}>{el.tail}</div>
      {["L", "M", "M", "G", "V", "S", "D"].map((d, i) => { const l = l0 - 6 - i * 6, on = l >= 0, p = on ? pop(l, fps) : 0; return (
        <div key={i} style={{ position: "absolute", left: x0 + i * (D + gap), top: 236, width: D, height: D, borderRadius: "50%", background: on ? BRAND.lime : "rgba(11,15,10,0.66)", border: `7px solid ${on ? INK : CREAM}`, boxSizing: "border-box", boxShadow: `0 10px 16px rgba(0,0,0,0.6)${on ? ", 0 0 26px rgba(149,255,0,0.5)" : ""}`, opacity: clamp01((l0 - i) / 3), transform: `scale(${1 + (on ? (1 - p) * 0.3 : 0)})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {on ? <svg width={60} height={60} viewBox="0 0 60 60"><path d="M12 32 L25 45 L48 17" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg> : <span style={{ fontWeight: 900, fontSize: 50, color: CREAM, lineHeight: 1 }}>{d}</span>}
        </div>
      ); })}
    </div>
  );
};
