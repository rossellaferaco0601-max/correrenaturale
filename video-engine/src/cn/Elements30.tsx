import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, interpolateColors, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J11 (i contro dell'allenarsi la sera: stanchezza, motivazione, impegni, imprevisti).
   `askcon` = riga scritta a macchina + bollino «meno» che rotola e scritta lime · `droop` = le lettere della parola cedono una alla volta;
   poi la seconda parola si SVUOTA (resta il contorno) · `sliderdown` = cursore che viene trascinato verso il basso + scritta ·
   `dusk` = DIETRO Daniele (scontorno a grandezza piena) il sole scende, il cielo si scurisce e spuntano le stelle; sul petto scritta e
   riga piccola con le frecce in giù · `slots` = cinque caselle del calendario, il punto lime prova a entrare e ognuna si chiude con una
   croce · `bump3` = tre etichette che arrivano da lati diversi e si urtano · `snip` = barra della serata piena: lo spazio tratteggiato
   si stringe, le forbici provano a ritagliarlo · `notif` = campanella che vibra con il contatore che sale · `glitch` = la scritta
   disturbata a scatti · `dotsok` = otto cerchi, sei si riempiono con la spunta · `morphfit` = il quadrato si adatta, diventa cerchio
   ed entra nel suo posto. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── askcon: la riga `lead` si scrive a macchina dal primo fotogramma; a cue 0 il bollino corallo «meno» rotola dentro e la scritta
   lime `big` sbatte accanto. `hardOut` = esce sullo stacco ───────── */
export const AskCon: React.FC<P<"askcon">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.6), f0 = fit(el.lead, 900, 92), BD = 104, fb = fit(el.big, 900 - BD - 22, 124), tw = em(el.big) * fb, x0 = (W - (BD + 22 + tw)) / 2, RH = Math.max(BD, fb);
  const chars = [...el.lead], n = Math.round(interpolate(local, [0, 11], [0, chars.length], CL)), roll = interpolate(l0, [0, 10], [1, 0], { ...CL, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...BIG(f0, false) }}>{chars.slice(0, n).join("")}<span style={{ opacity: 0 }}>{chars.slice(n).join("")}</span></div>
      <div style={{ position: "relative", height: RH, marginTop: 12 }}>
        <svg width={BD} height={BD} viewBox="0 0 104 104" style={{ position: "absolute", left: x0 - roll * 300, top: (RH - BD) / 2, overflow: "visible", filter: SH, opacity: clamp01(l0 / 2), transform: `rotate(${-roll * 360}deg)` }}>
          <circle cx={52} cy={52} r={44} fill={CORAL} stroke={INK} strokeWidth={9} />
          <path d="M30 52 H74" stroke={INK} strokeWidth={15} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: x0 + BD + 22, top: (RH - fb) / 2, ...BIG(fb, true), ...slam(l0 - 4, fps, 0.4), transformOrigin: "0 50%" }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── droop: `a` (cue 0) e le sue lettere cedono una alla volta; a cue 1 la riga piccola e a cue 2 `b`, che si SVUOTA dall'alto: resta il contorno ───────── */
export const Droop: React.FC<P<"droop">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), l2 = local - cueF(el, 2, fps, 2), fa = fit(el.a, 900, 128), fb = fit(el.b, 900, 112), top = interpolate(l2, [6, 28], [0, 100], CL), sA = interpolate(l1, [0, 8], [1, 0.52], { ...CL, easing: Easing.out(Easing.cubic) });
  const layer: React.CSSProperties = { position: "absolute", left: 0, width: W, top: 0, fontWeight: 900, fontSize: fb, lineHeight: 1, whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      {/* `a` resta: a cue 1 si rimpicciolisce in alto (parola già letta) e lascia il posto alle due righe sotto */}
      <div style={{ height: fa * sA + 14 }}>
        <div style={{ ...BIG(fa, false), opacity: clamp01(l0 / 3) * interpolate(l1, [0, 8], [1, 0.85], CL), transform: `scale(${sA})`, transformOrigin: "50% 0" }}>
          {[...el.a].map((ch, i) => { const e = Easing.in(Easing.quad)(clamp01((l0 - 7 - i * 3) / 13)); return <span key={i} style={{ display: "inline-block", transformOrigin: "50% 0", transform: `translateY(${e * (16 + rnd(i, 1) * 24)}px) rotate(${e * (rnd(i, 2) - 0.5) * 36}deg)`, color: e > 0.5 ? CREAM : BRAND.white }}>{ch === " " ? "\u00a0" : ch}</span>; })}
        </div>
      </div>
      <div style={{ ...SMALL(serif), ...rise(l1) }}>{el.small}</div>
      <div style={{ position: "relative", marginTop: 8, height: fb, ...slam(l2, fps, 0.35) }}>
        <div style={{ ...layer, color: "rgba(11,15,10,0.6)", WebkitTextStroke: `5px ${BRAND.lime}`, filter: SH }}>{el.b}</div>
        <div style={{ ...layer, ...BIG(fb, true), clipPath: `inset(${top}% 0 0 0)` }}>{el.b}</div>
      </div>
    </div>
  );
};

/* ───────── sliderdown: un cursore «da interfaccia»: la freccia prende la manopola e a cue 0 la trascina verso il basso (la barra da lime
   diventa corallo); sotto la scritta (cue 1) e subito dopo la riga piccola ───────── */
export const SliderDown: React.FC<P<"sliderdown">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 0.9), l2 = l1 - 5, TW = 760, TH = 36, KN = 84, x0 = (W - TW) / 2, fs = fit(el.big, 900, 100);
  const p = interpolate(l0, [3, 24], [0.86, 0.2], { ...CL, easing: Easing.inOut(Easing.cubic) }), hx = TW * p, col = interpolateColors(p, [0.2, 0.86], [CORAL, BRAND.lime]), press = l0 >= 0 && l0 < 28;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", left: x0, width: TW, height: KN, opacity: clamp01(local / 4) }}>
        <div style={{ position: "absolute", left: 0, top: (KN - TH) / 2, width: TW, height: TH, borderRadius: TH, boxSizing: "border-box", background: "rgba(11,15,10,0.82)", border: `6px solid ${INK}`, boxShadow: `0 0 0 4px rgba(244,241,229,0.55), 0 8px 14px rgba(0,0,0,0.55)` }} />
        <div style={{ position: "absolute", left: 6, top: (KN - TH) / 2 + 6, width: Math.max(0, hx - 6), height: TH - 12, borderRadius: TH, background: col }} />
        <div style={{ position: "absolute", left: hx - KN / 2, top: 0, width: KN, height: KN, borderRadius: KN, boxSizing: "border-box", background: CREAM, border: `8px solid ${INK}`, boxShadow: "0 8px 14px rgba(0,0,0,0.6)", transform: `scale(${press ? 0.9 : 1})` }} />
        <svg width={64} height={74} viewBox="0 0 64 74" style={{ position: "absolute", left: hx - 4, top: KN / 2 - 2, overflow: "visible", filter: SH, transform: `scale(${press ? 0.9 : 1})`, transformOrigin: "0 0" }}>
          <path d="M6 4 L6 58 L20 46 L30 68 L41 63 L31 42 L50 42 Z" fill={BRAND.white} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ marginTop: 14, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div>
      {el.small ? <div style={{ marginTop: 8, textAlign: "center", ...SMALL(serif), ...rise(l2) }}>{el.small}</div> : null}
    </div>
  );
};

/* ───────── dusk: DIETRO Daniele il sole scende per tutta la durata, il cielo si scurisce e spuntano le stelle. Sul petto la scritta lime
   (cue 0) e sotto le frecce in giù con la riga piccola (cue 1). `hardOut` = esce sullo stacco ───────── */
export const Dusk: React.FC<P<"dusk">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), el.hardOut ? 1 : clamp01((durF - local) / 8)), t = local / durF, l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 1.2), fs = fit(el.big, 900, 112);
  const sx = W * (el.sx ?? 0.8), sy = H * interpolate(t, [0, 1], [0.08, 0.5], { easing: Easing.inOut(Easing.quad) }), R = 170, sun = interpolateColors(t, [0, 1], ["#FFE9A6", "#FF7A4D"]);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,14,34,0.9) 0%, rgba(16,14,26,0.7) 55%, rgba(60,26,16,0.5) 100%)", opacity: k * (0.3 + 0.5 * t) }} />
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
        <defs><radialGradient id="duskglow"><stop offset="0%" stopColor={sun} stopOpacity={0.75} /><stop offset="100%" stopColor={sun} stopOpacity={0} /></radialGradient></defs>
        {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={rnd(i, 1) * W} cy={H * (0.02 + rnd(i, 2) * 0.4)} r={4 + rnd(i, 3) * 6} fill={BRAND.white} opacity={clamp01((t - 0.35 - rnd(i, 4) * 0.3) / 0.15) * (0.55 + 0.45 * Math.sin(local / 5 + i * 1.7))} />)}
        <circle cx={sx} cy={sy} r={R * 2.6} fill="url(#duskglow)" />
        <circle cx={sx} cy={sy} r={R} fill={sun} stroke={INK} strokeWidth={10} />
      </svg>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        <div style={{ ...BIG(fs, true), ...slam(l0, fps, 0.4), transform: `${slam(l0, fps, 0.4).transform} translateY(${l1 >= 0 ? interpolate(l1, [0, 14], [0, 10], CL) : 0}px)` }}>{el.big}</div>
        <div style={{ marginTop: 14, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...rise(l1) }}>
          <svg width={58} height={70} viewBox="0 0 58 70" style={{ overflow: "visible", filter: SH }}>
            {[0, 1, 2].map((i) => { const ph = ((local / 9 - i * 0.33) % 1 + 1) % 1; return <g key={i} opacity={0.35 + 0.65 * Math.max(0, 1 - Math.abs(ph - 0.5) * 3)}><path d={`M8 ${8 + i * 22} L29 ${26 + i * 22} L50 ${8 + i * 22}`} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /><path d={`M8 ${8 + i * 22} L29 ${26 + i * 22} L50 ${8 + i * 22}`} fill="none" stroke={CORAL} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
          </svg>
          <div style={SMALL(serif)}>{el.small}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── slots: cinque caselle del calendario. Da cue 0 il punto lime prova a entrare in ognuna: appena arriva, la casella si chiude
   con una croce corallo e lui salta alla successiva. Sotto: riga piccola (cue 0) e scritta (cue 1) sulla stessa riga ───────── */
export const Slots: React.FC<P<"slots">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), N = 5, C = 96, gap = 16, x0 = (W - (N * C + (N - 1) * gap)) / 2, STEP = 7, sw = el.small.length * 31, fs = fit(el.big, 900 - sw - 20, 100);
  const u = Math.max(0, l0) / STEP, idx = Math.min(N - 1, Math.floor(u)), ph = idx >= N - 1 ? 0 : Easing.inOut(Easing.cubic)(clamp01((u - idx - 0.45) / 0.55)), dx = x0 + (idx + ph) * (C + gap) + C / 2, dy = C / 2 - Math.sin(ph * Math.PI) * 54, gone = clamp01((l0 - (N - 1) * STEP - 6) / 5);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: C }}>
        {Array.from({ length: N }, (_, i) => {
          const lx = l0 - i * STEP - 3, inn = pop(local - i * 2, fps), d = clamp01(lx / 5);
          return (
            <svg key={i} width={C} height={C} viewBox="0 0 96 96" style={{ position: "absolute", left: x0 + i * (C + gap), top: 0, overflow: "visible", filter: SH, transform: `scale(${inn * (lx >= 0 && lx < 6 ? 1 - 0.08 * Math.sin((lx / 6) * Math.PI) : 1)})` }}>
              <rect x={4} y={4} width={88} height={88} rx={18} fill="rgba(11,15,10,0.85)" stroke={INK} strokeWidth={8} /><rect x={8} y={8} width={80} height={80} rx={14} fill="none" stroke={CREAM} strokeWidth={5} />
              <path d="M8 30 H88" stroke={CREAM} strokeWidth={5} /><circle cx={30} cy={19} r={4} fill={CREAM} /><circle cx={66} cy={19} r={4} fill={CREAM} />
              {lx >= 0 ? <g><path d="M32 44 L64 76" stroke={CORAL} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(d * 2)} 1`} /><path d="M64 44 L32 76" stroke={CORAL} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(d * 2 - 1)} 1`} /></g> : null}
            </svg>
          );
        })}
        {l0 >= 0 ? <div style={{ position: "absolute", left: dx - 21, top: dy - 21 + 8, width: 42, height: 42, borderRadius: 42, boxSizing: "border-box", background: BRAND.lime, border: `7px solid ${INK}`, boxShadow: "0 0 20px rgba(149,255,0,0.7)", opacity: clamp01(l0 / 2) * (1 - gone), transform: `translateY(${-gone * 40}px)` }} /> : null}
      </div>
      <div style={{ marginTop: 14, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 20 }}>
        <div style={{ ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
        <div style={{ ...BIG(fs, false), ...slam(l1, fps, 0.35) }}>{el.big}</div>
      </div>
    </div>
  );
};

/* ───────── bump3: tre etichette (una per cue) arrivano da lati diversi e urtano quelle già a schermo; vanno a capo da sole. `hardOut` = esce sullo stacco ───────── */
export const Bump3: React.FC<P<"bump3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const fs = Math.min(...el.items.map((t) => fit(t, 900 - 64, 72))), pad = 30, PH = fs + 26, gap = 14, ws = el.items.map((t) => em(t) * fs + pad * 2), cs = el.items.map((_, i) => cueF(el, i, fps, 0.3 + i * 0.9));
  const rows: number[][] = [];
  ws.forEach((w, i) => { const r = rows[rows.length - 1]; if (r && (!el.perRow || r.length < el.perRow) && r.reduce((a, j) => a + ws[j] + gap, 0) + w <= 930) r.push(i); else rows.push([i]); });
  const pos = new Map<number, { x: number; y: number }>();
  rows.forEach((r, ri) => { const tot = r.reduce((a, j) => a + ws[j], 0) + (r.length - 1) * gap; let x = (W - tot) / 2; r.forEach((j) => { pos.set(j, { x, y: ri * (PH + gap) }); x += ws[j] + gap; }); });
  const DIR = [[-1, 0], [1, 0], [0, 1]];
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: rows.length * (PH + gap), fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {el.items.map((t, i) => {
        const li = local - cs[i]; if (li < 0) return null;
        const p = pos.get(i)!, d = DIR[i % 3], e = pop(li, fps);
        let bx = 0, by = 0, br = [-2, 1.5, -1][i % 3];
        el.items.forEach((_, j) => { const lj = local - cs[j]; if (j > i && lj >= 2 && lj < 14) { const a = Math.sin((lj - 2) * 1.3) * (1 - (lj - 2) / 12) * 12, dj = DIR[j % 3]; bx -= dj[0] * a; by -= dj[1] * a; br += a * 0.35; } });
        return (
          <div key={i} style={{ position: "absolute", left: p.x + d[0] * (1 - e) * 420 + bx, top: p.y + d[1] * (1 - e) * 200 + by, width: ws[i], height: PH, borderRadius: 24, boxSizing: "border-box", background: CREAM, border: `7px solid ${INK}`, boxShadow: "0 9px 16px rgba(0,0,0,0.6)", opacity: clamp01(li / 2), transform: `rotate(${br}deg)` }}>
            <div style={{ position: "absolute", left: 0, width: "100%", top: (PH - 14 - fs) / 2 - 3, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: INK }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── snip: la barra della serata è piena di impegni; da cue 0 lo spazio tratteggiato lime si stringe e le forbici provano a
   ritagliarlo. Sotto la scritta (cue 1), con la parola `accent` in lime ───────── */
export const Snip: React.FC<P<"snip">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 1), BW = 820, BH = 80, x0 = (W - BW) / 2, fs = fit(el.big, 900, 100), sw = interpolate(l0, [4, 34], [250, 104], { ...CL, easing: Easing.inOut(Easing.quad) }), sc = BW * 0.6, sl = sc - sw / 2, sr = sc + sw / 2, cA = BW * 0.26;
  const blk = (a: number, b: number, i: number) => <rect key={i} x={a} y={10} width={Math.max(0, b - a)} height={BH - 20} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} opacity={0.92} />;
  const open = 6 + 13 * Math.abs(Math.sin(local / 3.2)), sx = sl + ((local * 4) % Math.max(1, sw - 30));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={BW} height={BH} viewBox={`0 0 ${BW} ${BH}`} style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 4) }}>
        <rect x={0} y={0} width={BW} height={BH} rx={22} fill="rgba(11,15,10,0.85)" stroke={INK} strokeWidth={8} />
        {blk(10, cA, 0)}{blk(cA + 8, sl - 8, 1)}{blk(sr + 8, BW - 10, 2)}
        <rect x={sl} y={8} width={sw} height={BH - 16} rx={12} fill="rgba(149,255,0,0.22)" stroke={BRAND.lime} strokeWidth={7} strokeDasharray="18 12" strokeDashoffset={-local * 2.4} />
        {/* forbici sdraiate sul bordo alto dello spazio: corrono verso destra aprendosi e chiudendosi */}
        <g transform={`translate(${sx} 4) rotate(-90) scale(1.6)`}>
          {[1, -1].map((sg) => <g key={sg} transform={`rotate(${sg * open})`}><path d={`M0 -4 L0 42`} stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={`M0 -4 L0 42`} stroke={BRAND.white} strokeWidth={7} strokeLinecap="round" /><path d={`M0 0 L${sg * -9} -20`} stroke={INK} strokeWidth={13} strokeLinecap="round" /><circle cx={sg * -11} cy={-31} r={12} fill="none" stroke={INK} strokeWidth={13} /><circle cx={sg * -11} cy={-31} r={12} fill="none" stroke={BRAND.white} strokeWidth={6} /></g>)}
        </g>
      </svg>
      <div style={{ marginTop: BH + 16, textAlign: "center", ...BIG(fs, false), ...slam(l1, fps, 0.35) }}>
        {el.big.split(" ").map((wd, i) => <span key={i} style={wd.toLowerCase() === (el.accent ?? "").toLowerCase() ? { color: BRAND.lime, textShadow: GLOW } : undefined}>{i ? " " : ""}{wd}</span>)}
      </div>
    </div>
  );
};

/* ───────── notif: la campanella corallo cade, vibra a scatti e il contatore sale (1, 2, 3); accanto la scritta (cue 0) e la riga piccola (cue 1) ───────── */
export const Notif: React.FC<P<"notif">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), IC = 136, sw = el.small.length * 31, fs = fit(el.big, 900 - IC - 28, 108), tw = Math.max(em(el.big) * fs, sw), x0 = (W - (IC + 28 + tw)) / 2;
  const PER = 15, cnt = Math.min(3, 1 + Math.floor(Math.max(0, local - 4) / PER)), lb = (Math.max(0, local - 4)) % PER, buzz = cnt <= 3 && lb < 9 && local >= 4 ? Math.sin(lb * 2.2) * 9 * (1 - lb / 9) : 0, drop = pop(local, fps);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: IC, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={IC} height={IC} viewBox="0 0 136 136" style={{ position: "absolute", left: x0, top: -(1 - drop) * 140, overflow: "visible", filter: SH, opacity: clamp01(local / 2), transform: `rotate(${buzz}deg)` }}>
        <rect x={8} y={12} width={116} height={116} rx={30} fill={CORAL} stroke={INK} strokeWidth={9} />
        <path d="M66 36 C48 36 42 50 42 64 V82 L34 94 H98 L90 82 V64 C90 50 84 36 66 36 Z" fill={BRAND.white} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M58 102 A8 8 0 0 0 74 102" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(116 22) scale(${local >= 4 ? 1 + (lb < 6 ? 0.35 * (1 - lb / 6) : 0) : 0})`}>
          <circle r={25} fill={BRAND.white} stroke={INK} strokeWidth={8} />
          <text x={0} y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={INK}>{cnt}</text>
        </g>
      </svg>
      <div style={{ position: "absolute", left: x0 + IC + 28, top: (IC - fs - 8 - 78) / 2, ...BIG(fs, false), ...slam(l0, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
      <div style={{ position: "absolute", left: x0 + IC + 28, top: (IC - fs - 8 - 78) / 2 + fs + 8, ...SMALL(serif), ...rise(l1) }}>{el.small}</div>
    </div>
  );
};

/* ───────── glitch: riga piccola e scritta lime (cue 0); da cue 1 la scritta è DISTURBATA: a scatti le sue fasce scivolano di lato,
   con le copie sfalsate e le righe corallo che la attraversano ───────── */
export const Glitch: React.FC<P<"glitch">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = l0 - 3, l2 = local - cueF(el, 1, fps, 0.8), fs = fit(el.big, 900, 118), seed = Math.floor(local / 2), burst = l2 >= 0 && l2 % 13 < 4, NB = 4;
  const layer: React.CSSProperties = { position: "absolute", left: 0, width: W, top: 0, fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", textAlign: "center" };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", marginTop: 8, height: fs, ...slam(l1, fps, 0.35) }}>
        {burst ? <div style={{ ...layer, color: "rgba(244,241,229,0.6)", transform: `translateX(${-14 - rnd(seed, 6) * 14}px)` }}>{el.big}</div> : null}
        {burst ? <div style={{ ...layer, color: "rgba(149,255,0,0.5)", transform: `translateX(${14 + rnd(seed, 7) * 14}px)` }}>{el.big}</div> : null}
        {Array.from({ length: NB }, (_, j) => <div key={j} style={{ ...layer, ...BIG(fs, true), top: 0, clipPath: `inset(${(j * 100) / NB - 1}% 0 ${100 - ((j + 1) * 100) / NB - 1}% 0)`, transform: `translateX(${burst ? (rnd(seed * 7 + j, 5) - 0.5) * 64 : 0}px)` }}>{el.big}</div>)}
        {burst ? [0, 1].map((j) => <div key={j} style={{ position: "absolute", left: (W - 900) / 2 + rnd(seed + j, 8) * 300, top: rnd(seed + j, 9) * fs, width: 300 + rnd(seed + j, 10) * 300, height: 9, background: CORAL, opacity: 0.85 }} />) : null}
      </div>
    </div>
  );
};

/* ───────── dotsok: otto cerchi vuoti (o `n`: sette = i giorni della settimana); da cue 0 `on` di loro (default sei) si riempiono uno dopo l'altro con la spunta; sotto la scritta lime (cue 1) ───────── */
export const DotsOk: React.FC<P<"dotsok">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.4), l1 = local - cueF(el, 1, fps, 1.2), N = el.n ?? 8, D = 88, gap = 14, x0 = (W - (N * D + (N - 1) * gap)) / 2, nOn = el.on ?? 6, fs = fit(el.big, 900, 108);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: D }}>
        {Array.from({ length: N }, (_, i) => {
          const lf = local - c0 - i * 3, on = i < nOn && lf >= 0, g = on ? pop(lf, fps) : 0, d = clamp01((lf - 2) / 5);
          return (
            <svg key={i} width={D} height={D} viewBox="0 0 88 88" style={{ position: "absolute", left: x0 + i * (D + gap), top: 0, overflow: "visible", filter: SH, opacity: clamp01((local - i * 1.2) / 3) * (i >= nOn ? 0.75 : 1), transform: `scale(${pop(local - i * 1.2, fps) * (on ? 1 + (1 - g) * 0.3 : 1)})` }}>
              <circle cx={44} cy={44} r={36} fill={on ? BRAND.lime : "rgba(11,15,10,0.8)"} stroke={INK} strokeWidth={9} />
              {on ? <path d="M27 45 L40 58 L62 32" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} /> : <circle cx={44} cy={44} r={31} fill="none" stroke="rgba(244,241,229,0.7)" strokeWidth={5} strokeDasharray={i >= nOn ? "10 9" : undefined} />}
            </svg>
          );
        })}
      </div>
      <div style={{ marginTop: 16, ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};

/* ───────── morphfit: a cue 0 il quadrato chiaro arriva ruotando, si ADATTA (diventa cerchio) ed entra nel posto tratteggiato: si accende
   lime con la spunta. Accanto la riga piccola (cue 0), sotto la scritta lime (cue 1) ───────── */
export const MorphFit: React.FC<P<"morphfit">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.6), IH = 112, sw = el.small.length * 31, gx = (W - (IH + 24 + sw)) / 2 + 60, fs = fit(el.big, 900, 104);
  const m = interpolate(l0, [2, 24], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), done = l0 >= 24, ld = l0 - 24, S = 78 + m * 14;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: IH }}>
        <svg width={IH} height={IH} viewBox="0 0 112 112" style={{ position: "absolute", left: gx, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 3) }}>
          <circle cx={56} cy={56} r={48} fill="rgba(11,15,10,0.75)" stroke={INK} strokeWidth={9} /><circle cx={56} cy={56} r={48} fill="none" stroke={CREAM} strokeWidth={5} strokeDasharray="13 10" opacity={done ? 0 : 0.85} />
          {done ? <circle cx={56} cy={56} r={48 + ld * 4} fill="none" stroke={BRAND.lime} strokeWidth={7} opacity={clamp01(1 - ld / 12)} /> : null}
        </svg>
        {l0 >= 0 ? (
          <div style={{ position: "absolute", left: gx + IH / 2 - S / 2 - (1 - m) * 250, top: IH / 2 - S / 2, width: S, height: S, boxSizing: "border-box", borderRadius: `${16 + m * 34}%`, background: done ? BRAND.lime : CREAM, border: `8px solid ${INK}`, boxShadow: done ? "0 0 26px rgba(149,255,0,0.7)" : "0 8px 14px rgba(0,0,0,0.55)", opacity: clamp01(l0 / 2), transform: `rotate(${(1 - m) * -200}deg) scale(${done ? 1 + 0.2 * Math.max(0, 1 - ld / 6) : 1})` }}>
            {done ? <svg width="100%" height="100%" viewBox="0 0 88 88" style={{ position: "absolute", left: 0, top: 0 }}><path d="M26 45 L39 58 L62 31" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${clamp01(ld / 5)} 1`} /></svg> : null}
          </div>
        ) : null}
        <div style={{ position: "absolute", left: gx + IH + 24, top: (IH - 78) / 2, ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      </div>
      <div style={{ marginTop: 12, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};
