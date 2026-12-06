import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J4 (i cinque vantaggi di correre al mattino). Bacheca 2, schema 6: intestazione a passi «1 — 2 — 3 — 4 — 5»
   con il pallino acceso sul passo in corso e il numero gigante (qui DIETRO Daniele, scontornato alla sua grandezza).
   `hook5` = apertura: «5 vantaggi» + i cinque pallini che si accendono in fila · `stepn` = intestazione a passi + titolo + numero gigante dietro ·
   `charge` = batteria che si carica, la scritta cambia a carica piena · `dial` = quadrante con la lancetta che sale in due scatti ·
   `guard` = scudo: due imprevisti salgono, sbattono e restano barrati · `seal` = coccarda che gira accanto a due righe ·
   `swave` = onda giorno/notte tra sole e luna · `zzz` = luna con le zeta che salgono + due righe · `bricks` = mattoni che si impilano ·
   `halves` = pastiglia che si apre in due metà. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/** fila dei passi: `done` pallini già fatti, `cur` quello acceso (−1 = nessuno), `k` 0..1 quanto è acceso quello in corso */
const Dots: React.FC<{ of: number; done: number; cur: number; k: number; D: number; pitch: number; show: (i: number) => number }> = ({ of, done, cur, k, D, pitch, show }) => {
  const x0 = (W - (pitch * (of - 1) + D)) / 2;
  return (
    <div style={{ position: "relative", height: D }}>
      <div style={{ position: "absolute", left: x0 + D / 2, top: D / 2 - 5, width: pitch * (of - 1), height: 10, borderRadius: 5, background: "rgba(244,241,229,0.4)", boxShadow: `0 0 0 4px ${INK}`, opacity: show(0) }} />
      <div style={{ position: "absolute", left: x0 + D / 2, top: D / 2 - 5, width: pitch * Math.max(0, Math.max(done - 1, 0) + (cur > 0 ? k : 0)), height: 10, borderRadius: 5, background: BRAND.lime, opacity: show(0) }} />
      {Array.from({ length: of }, (_, i) => {
        const on = i < done ? 1 : i === cur ? k : 0, big = i === cur ? 1 + 0.22 * k : 1;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * pitch, top: 0, width: D, height: D, borderRadius: "50%", background: on > 0.5 ? BRAND.lime : INK, border: `6px solid ${on > 0.5 ? INK : CREAM}`, boxSizing: "border-box", boxShadow: `0 8px 14px rgba(0,0,0,0.6)${i === cur && k > 0.5 ? ", 0 0 34px rgba(149,255,0,0.75)" : ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: D * 0.56, lineHeight: 1, color: on > 0.5 ? INK : CREAM, opacity: show(i) * (on > 0.5 || i === cur ? 1 : 0.82), transform: `scale(${big * (0.5 + 0.5 * show(i))})` }}>{i + 1}</div>
        );
      })}
    </div>
  );
};

/* ───────── hook5: «5 VANTAGGI» e i cinque pallini che si accendono in fila. cues: [riga grande] ───────── */
export const Hook5: React.FC<P<"hook5">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.1), l = local - c0, fs = fit(`${el.num} ${el.big}`, 900, 156), lit = Math.floor((l - 6) / 4);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...BIG(fs, false), ...slam(l, fps, 0.5) }}><span style={{ color: BRAND.lime, textShadow: GLOW, display: "inline-block", transform: `scale(${1 + 0.2 * Math.max(0, 1 - Math.abs(l - 10) / 6)})` }}>{el.num}</span> {el.big}</div>
      <div style={{ marginTop: 26 }}>
        <Dots of={el.num} done={Math.max(0, Math.min(el.num, lit + 1))} cur={-1} k={0} D={84} pitch={132} show={(i) => clamp01((l - 3 - i * 2) / 4)} />
      </div>
    </div>
  );
};

/* ───────── stepn: intestazione a passi (il pallino salta sul passo in corso) + numero gigante accanto al titolo. cues: una per riga.
   `compact` (inquadrature strette, mento basso): solo i pallini e una riga ───────── */
export const StepN: React.FC<P<"stepn">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const of = el.of ?? 5, hop = interpolate(local, [3, 13], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), limeI = el.lime ?? 0, roll = soft(local - 2, fps);
  const NS = 214, tmax = el.compact ? 900 : 640, fss = el.lines.map((ln, i) => fit(ln, tmax, i === limeI ? 100 : 78)), tw = Math.max(...el.lines.map((ln, i) => em(ln) * fss[i])), th = fss.reduce((a, b) => a + b, 0) + (fss.length - 1) * 8;
  const nw = em(String(el.n)) * NS, x0 = (W - (nw + 34 + tw)) / 2;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <Dots of={of} done={el.n - 1} cur={el.n - 1} k={hop} D={60} pitch={104} show={(i) => clamp01((local - i) / 4)} />
      {el.compact ? (
        el.lines.map((ln, i) => <div key={i} style={{ marginTop: 18, textAlign: "center", ...BIG(fss[i], i === limeI), ...slam(local - cueF(el, i, fps, 0.3 + i * 0.6), fps, 0.35) }}>{ln}</div>)
      ) : (
        <div style={{ position: "relative", marginTop: 16, height: NS }}>
          {/* il numero gira come un contachilometri: esce quello di prima, entra quello del passo */}
          <div style={{ position: "absolute", left: x0, top: 0, width: nw, height: NS }}>
            {el.n > 1 ? <div style={{ position: "absolute", left: 0, top: 0, ...BIG(NS, true), opacity: clamp01(1 - roll * 1.6), transform: `translateY(${-roll * NS * 0.5}px)` }}>{el.n - 1}</div> : null}
            <div style={{ position: "absolute", left: 0, top: 0, ...BIG(NS, true), opacity: clamp01(roll * 1.6 - 0.3), transform: `translateY(${(1 - roll) * NS * 0.5}px) scale(${1 + 0.1 * Math.max(0, 1 - Math.abs(local - 12) / 6)})` }}>{el.n}</div>
          </div>
          {el.lines.map((ln, i) => { const top = (NS - th) / 2 + fss.slice(0, i).reduce((a, b) => a + b + 8, 0); return (
            <div key={i} style={{ position: "absolute", left: x0 + nw + 34, top, ...BIG(fss[i], i === limeI), color: i === limeI ? BRAND.white : CREAM, textShadow: EDGE, ...slam(local - cueF(el, i, fps, 0.3 + i * 0.6), fps, 0.3), transformOrigin: "0 50%" }}>{ln}</div>
          ); })}
        </div>
      )}
    </div>
  );
};

/* ───────── charge: batteria che si carica tra cue 0 e cue 1; a carica piena la scritta cambia (b, lime) ───────── */
export const Charge: React.FC<P<"charge">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.5), c1 = cueF(el, 1, fps, 2), second = local >= c1, txt = second ? el.b : el.a, l = local - (second ? c1 : c0), fs = fit(txt, 900, 104);
  const lvl = interpolate(local, [c0, c1], [0.12, 1], { ...CL, easing: Easing.out(Easing.quad) }), N = 5, bw = 430, bh = 168, inn = soft(local, fps), fl = second ? Math.max(0, 1 - (local - c1) / 10) : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ display: "inline-block", position: "relative", width: bw + 26, height: bh, opacity: clamp01(local / 3), transform: `scale(${0.7 + 0.3 * inn + fl * 0.06})`, filter: SH }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: bh, borderRadius: 34, background: "rgba(11,15,10,0.78)", border: `9px solid ${second ? BRAND.lime : CREAM}`, boxSizing: "border-box", boxShadow: second ? "0 0 46px rgba(149,255,0,0.6)" : undefined, display: "flex", gap: 10, padding: 16 }}>
          {Array.from({ length: N }, (_, i) => { const on = clamp01(lvl * N - i); return <div key={i} style={{ flex: 1, borderRadius: 14, background: BRAND.lime, opacity: 0.12 + 0.88 * on, boxShadow: on > 0.9 ? "0 0 18px rgba(149,255,0,0.7)" : undefined }} />; })}
        </div>
        <div style={{ position: "absolute", left: bw - 2, top: bh / 2 - 34, width: 26, height: 68, borderRadius: "0 16px 16px 0", background: second ? BRAND.lime : CREAM }} />
        {/* la saetta compare a carica piena */}
        <svg width={110} height={130} viewBox="0 0 100 120" style={{ position: "absolute", left: bw / 2 - 55, top: bh / 2 - 65, opacity: second ? 1 : 0, transform: `scale(${second ? pop(local - c1, fps) : 0})` }}><path d="M58 4 L16 68 H46 L38 116 L84 48 H54 Z" fill={INK} stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M58 4 L16 68 H46 L38 116 L84 48 H54 Z" fill={BRAND.white} /></svg>
      </div>
      <div key={second ? 1 : 0} style={{ marginTop: 20, ...BIG(fs, second), ...slam(l, fps, 0.35) }}>{txt}</div>
    </div>
  );
};

/* ───────── dial: quadrante; la lancetta sale in due scatti (cue 0, cue 1) e la scritta cambia ───────── */
export const Dial: React.FC<P<"dial">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.6), c1 = cueF(el, 1, fps, 2), second = local >= c1, txt = second ? el.b : el.a, l = local - (second ? c1 : c0), fs = fit(txt, 900, 104);
  const lv = Math.min(0.985, 0.14 + 0.46 * pop(local - c0, fps) + 0.32 * pop(local - c1, fps) + Math.sin(local / 3) * 0.008), R = 176, cxx = W / 2, cyy = R + 14, NT = 13;
  const pt = (f: number, r: number) => { const a = Math.PI * (1 - f); return [cxx + Math.cos(a) * r, cyy - Math.sin(a) * r]; };
  const [nx, ny] = pt(lv, R - 40);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <svg width={W} height={cyy + 30} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 4), transform: `scale(${0.8 + 0.2 * soft(local, fps)})`, transformOrigin: `${cxx}px ${cyy}px` }}>
        {Array.from({ length: NT }, (_, i) => { const f = i / (NT - 1), [x1, y1] = pt(f, R), [x2, y2] = pt(f, R - (i % 3 === 0 ? 38 : 24)), on = f <= lv + 0.02; return (
          <g key={i}><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={on ? BRAND.lime : CREAM} strokeWidth={12} strokeLinecap="round" opacity={on ? 1 : 0.75} /></g>
        ); })}
        <path d={`M${cxx} ${cyy} L${nx} ${ny}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d={`M${cxx} ${cyy} L${nx} ${ny}`} stroke={BRAND.white} strokeWidth={15} strokeLinecap="round" />
        <circle cx={cxx} cy={cyy} r={24} fill={BRAND.lime} stroke={INK} strokeWidth={9} />
      </svg>
      <div key={second ? 1 : 0} style={{ marginTop: cyy + 30, ...BIG(fs, second), ...slam(l, fps, 0.35) }}>{txt}</div>
    </div>
  );
};

/* ───────── guard: scudo a sinistra; le voci arrivano da destra, sbattono contro lo scudo e restano con la crocetta. cues: una per voce ───────── */
export const Guard: React.FC<P<"guard">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.8 + i * 1.6)), S = 168, ph = 98, gap = 12, fs = Math.min(...el.items.map((t) => fit(t, 650, 72)));
  const cw = Math.max(...el.items.map((t) => em(t) * fs)) + 64, x0 = (W - (S + 16 + cw)) / 2, hh = el.items.length * ph + (el.items.length - 1) * gap, hit = Math.max(...ls.map((l) => Math.max(0, 1 - Math.abs(l - 7) / 5)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: hh, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={S} height={S} viewBox="0 0 100 100" style={{ position: "absolute", left: x0 - hit * 10, top: (hh - S) / 2, filter: `${SH} drop-shadow(0 0 ${14 + hit * 26}px rgba(149,255,0,${0.4 + hit * 0.5}))`, opacity: clamp01(local / 3), transform: `scale(${(0.6 + 0.4 * soft(local, fps)) * (1 + hit * 0.12)})` }}>
        <path d="M50 6 L88 20 V48 C88 72 72 88 50 96 C28 88 12 72 12 48 V20 Z" fill={BRAND.lime} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M32 50 L45 63 L69 36" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {el.items.map((t, i) => {
        const l = ls[i], dx = interpolate(l, [0, 7, 11, 15], [420, -14, 26, 12], { ...CL, easing: Easing.out(Easing.quad) }), x = clamp01((l - 8) / 4);
        return (
          <div key={i} style={{ position: "absolute", left: x0 + S + 16, top: i * (ph + gap), width: cw, height: ph, borderRadius: ph / 2, background: "rgba(11,15,10,0.8)", border: `6px solid ${CREAM}`, boxSizing: "border-box", boxShadow: "0 12px 20px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", opacity: clamp01(l / 3), transform: `translateX(${dx}px) rotate(${x * (i % 2 ? -1.6 : 1.6)}deg)` }}>
            <span style={{ fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.white }}>{t}</span>
            <svg width={64} height={64} viewBox="0 0 100 100" style={{ position: "absolute", right: -34, top: -30, transform: `scale(${l >= 8 ? pop(l - 8, fps) : 0})`, opacity: x, filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.6))" }}><circle cx={50} cy={50} r={44} fill={CORAL} stroke={INK} strokeWidth={9} /><path d="M34 34 L66 66 M66 34 L34 66" stroke={INK} strokeWidth={13} strokeLinecap="round" /></svg>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── seal: coccarda che gira accanto a due righe; cue 2 = riga piccola sotto ───────── */
export const Seal: React.FC<P<"seal">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 0.9), l2 = local - cueF(el, 2, fps, 1.8), S = 184, fs = Math.min(fit(el.a, 640, 90), fit(el.b, 640, 90)), tw = Math.max(em(el.a), em(el.b)) * fs, x0 = (W - (S + 30 + tw)) / 2;
  const NP = 14, star = Array.from({ length: NP * 2 }, (_, i) => { const a = (i / (NP * 2)) * Math.PI * 2, r = i % 2 ? 41 : 48; return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`; }).join(" ");
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: S + 84, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <svg width={S} height={S} viewBox="0 0 100 100" style={{ position: "absolute", left: x0, top: 0, filter: `${SH} drop-shadow(0 0 22px rgba(149,255,0,0.5))`, opacity: clamp01(local / 3), transform: `scale(${pop(local, fps)}) rotate(${local * 1.1}deg)` }}>
        <polygon points={star} fill={BRAND.lime} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={50} cy={50} r={31} fill="none" stroke={INK} strokeWidth={3.5} strokeDasharray="2 5" />
      </svg>
      <svg width={S} height={S} viewBox="0 0 100 100" style={{ position: "absolute", left: x0, top: 0, opacity: clamp01((local - 4) / 3), transform: `scale(${pop(local - 4, fps)})` }}>
        <path d="M34 51 L46 63 L67 39" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: x0 + S + 30, top: (S - fs * 2 - 4) / 2, ...BIG(fs, false), ...slam(l0, fps, 0.3), transformOrigin: "0 50%" }}>{el.a}</div>
      <div style={{ position: "absolute", left: x0 + S + 30, top: (S - fs * 2 - 4) / 2 + fs + 4, ...BIG(fs, true), ...slam(l1, fps, 0.3), transformOrigin: "0 50%" }}>{el.b}</div>
      {el.small ? <div style={{ position: "absolute", left: 0, width: W, top: S + 6, textAlign: "center", ...SMALL(serif), ...rise(l2) }}>{el.small}</div> : null}
    </div>
  );
};

/* ───────── swave: giorno e notte. DIETRO Daniele (scontorno a grandezza piena) il sole scende a sinistra e la luna sale a destra;
   sul petto la scritta (si accende sulla parola, cue 0) e l'onda con il punto che la percorre. Esce sullo stacco ───────── */
export const SWave: React.FC<P<"swave">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = clamp01((local + 1) / 7), l0 = local - cueF(el, 0, fps, 1.5), on = l0 >= 0, fs = fit(el.big, 900, 108), xa = 150, xb = W - 150, amp = 40, my = amp + 16, per = 2;
  const yAt = (x: number) => my - Math.sin(((x - xa) / (xb - xa)) * Math.PI * 2 * per) * amp;
  const drawn = interpolate(local, [3, 24], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), xe = xa + (xb - xa) * drawn;
  let d = `M${xa} ${yAt(xa)}`; for (let x = xa + 8; x <= xe; x += 8) d += ` L${x} ${yAt(x).toFixed(1)}`;
  const ph = ((local - 24) / 50) % 1, dx = local < 24 ? xe : xa + (xb - xa) * ph;
  const p = interpolate(local, [4, durF - 6], [0, 1], { ...CL, easing: Easing.inOut(Easing.quad) }), sy = (el.skyY ?? 0.2) * H;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {el.cut ? (
        <>
          <AbsoluteFill style={{ background: `rgba(6,14,22,${0.18 + 0.4 * p})`, opacity: k }} />
          {/* sole: scende e si spegne */}
          <div style={{ position: "absolute", left: 150 - 120, top: sy - 120 + p * 330, width: 240, height: 240, borderRadius: "50%", background: BRAND.lime, border: `10px solid ${INK}`, boxSizing: "border-box", boxShadow: `0 0 ${90 - p * 50}px rgba(149,255,0,${0.8 - p * 0.5})`, opacity: k * (1 - p * 0.55) }} />
          {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + local / 60, r1 = 146, r2 = 182; return (
            <div key={i} style={{ position: "absolute", left: 150 + Math.cos(a) * (r1 + r2) / 2 - 7, top: sy + p * 330 + Math.sin(a) * (r1 + r2) / 2 - 18, width: 14, height: 36, borderRadius: 7, background: BRAND.lime, boxShadow: `0 0 0 5px ${INK}`, transform: `rotate(${(a * 180) / Math.PI + 90}deg)`, opacity: k * (1 - p) }} />
          ); })}
          {/* luna: sale e si accende */}
          <svg width={250} height={250} viewBox="0 0 100 100" style={{ position: "absolute", left: W - 150 - 125, top: sy - 125 + (1 - p) * 330, opacity: k * (0.35 + 0.65 * p), filter: `drop-shadow(0 0 ${20 + p * 40}px rgba(244,241,229,${0.3 + p * 0.5}))` }}>
            <path d="M62 8 A44 44 0 1 0 92 62 A35 35 0 1 1 62 8 Z" fill={CREAM} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </svg>
          {[[820, -150, 0], [1010, -40, 7], [700, 30, 13], [960, 150, 4]].map(([x, yy, o], i) => (
            <div key={i} style={{ position: "absolute", left: x, top: sy + yy, width: 16, height: 16, borderRadius: "50%", background: CREAM, boxShadow: "0 0 14px rgba(244,241,229,0.9)", opacity: k * p * (0.5 + 0.5 * Math.sin((local + o * 5) / 5)) }} />
          ))}
          <Sequence from={Math.round((el.cutFrom ?? 0) * fps)} layout="none">
            <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
          </Sequence>
          <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
        </>
      ) : null}
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: my + amp + 30 + fs, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        <svg width={W} height={my + amp + 30} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: SH }}>
          <path d={d} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke={BRAND.lime} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={dx} cy={yAt(dx)} r={20} fill={BRAND.white} stroke={INK} strokeWidth={7} style={{ filter: "drop-shadow(0 0 12px rgba(149,255,0,0.9))" }} />
        </svg>
        <div style={{ position: "absolute", left: 0, width: W, top: my + amp + 30, ...BIG(fs, on), ...rise(local - 3), transform: `scale(${on ? 1 + (1 - pop(l0, fps)) * 0.12 : 1})` }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── zzz: luna con le zeta che salgono; due righe (la seconda lime). cues: [riga 1, riga 2] ───────── */
export const Zzz: React.FC<P<"zzz">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 1.6), fa = fit(el.a, 900, 90), fb = fit(el.b, 900, 112), M = 124;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: M, opacity: clamp01(local / 3) }}>
        <svg width={M} height={M} viewBox="0 0 100 100" style={{ position: "absolute", left: W / 2 - M / 2 - 60, top: 0, filter: `${SH} drop-shadow(0 0 20px rgba(149,255,0,0.55))`, transform: `scale(${pop(local, fps)}) rotate(${Math.sin(local / 14) * 6 - 12}deg)` }}>
          <path d="M62 8 A44 44 0 1 0 92 62 A35 35 0 1 1 62 8 Z" fill={BRAND.lime} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        </svg>
        {[0, 1, 2].map((i) => { const p = ((local + i * 12) % 36) / 36, sz = 50 + i * 0 + p * 34; return (
          <div key={i} style={{ position: "absolute", left: W / 2 + 14 + p * 96, top: M - 44 - p * 92, fontWeight: 900, fontSize: sz, lineHeight: 1, color: BRAND.white, textShadow: EDGE, ...stroke(5), opacity: Math.min(1, p * 5) * (1 - Math.max(0, p - 0.7) / 0.3), transform: `rotate(${-8 + p * 16}deg)` }}>Z</div>
        ); })}
      </div>
      <div style={{ marginTop: 14, ...BIG(fa, false), ...slam(l0, fps, 0.3) }}>{el.a}</div>
      <div style={{ marginTop: 6, ...BIG(fb, true), ...slam(l1, fps, 0.3) }}>{el.b}</div>
    </div>
  );
};

/* ───────── bricks: mattoni che si impilano accanto alla parola; cue 1 = la parola cambia (lime) e in cima sale la bandierina ───────── */
export const Bricks: React.FC<P<"bricks">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.5), c1 = cueF(el, 1, fps, 2), second = local >= c1, txt = second ? el.b : el.a, l = local - (second ? c1 : c0), fs = Math.min(fit(el.a, 600, 112), fit(el.b, 600, 112));
  const N = 4, bw = 190, bh = 44, gap = 8, th = N * (bh + gap), top0 = el.small ? 150 : 76, tw = Math.max(em(el.a), em(el.b)) * fs, x0 = (W - (bw + 44 + tw)) / 2, per = Math.max(3, Math.floor((c1 - c0 - 6) / N));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: top0 + th + 10, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.small ? <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(local) }}>{el.small}</div> : null}
      {Array.from({ length: N }, (_, i) => { const lb = local - (c0 - 4) - i * per, dr = interpolate(lb, [0, 6, 9], [-150, 6, 0], { ...CL, easing: Easing.in(Easing.quad) }), off = i % 2 ? 14 : -14; return (
        <div key={i} style={{ position: "absolute", left: x0 + off, top: top0 + th - (i + 1) * (bh + gap) + dr, width: bw, height: bh, borderRadius: 10, background: second ? BRAND.lime : i === N - 1 ? BRAND.lime : CREAM, border: `6px solid ${INK}`, boxSizing: "border-box", boxShadow: "0 8px 12px rgba(0,0,0,0.55)", opacity: clamp01(lb / 2) }} />
      ); })}
      {/* bandierina in cima */}
      <svg width={90} height={96} viewBox="0 0 90 96" style={{ position: "absolute", left: x0 + bw / 2 - 12, top: top0 - 88, overflow: "visible", filter: SH, opacity: second ? 1 : 0, transform: `scale(${second ? pop(local - c1, fps) : 0})`, transformOrigin: "10% 100%" }}>
        <path d="M10 94 V6" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M10 94 V6" stroke={CREAM} strokeWidth={6} strokeLinecap="round" />
        <path d={`M14 10 L76 ${24 + Math.sin(local / 4) * 4} L14 44 Z`} fill={BRAND.lime} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <div key={second ? 1 : 0} style={{ position: "absolute", left: x0 + bw + 44, top: top0 + (th - fs) / 2, ...BIG(fs, second), ...slam(l, fps, 0.3), transformOrigin: "0 50%" }}>{txt}</div>
    </div>
  );
};

/* ───────── halves: pastiglia che si apre in due metà; cue 0 = si apre, cue 1 e 2 = si accende ogni metà ───────── */
export const Halves: React.FC<P<"halves">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), ls = [local - cueF(el, 1, fps, 1), local - cueF(el, 2, fps, 1.8)], hw = 456, hh = 136, open = soft(l0 - 3, fps), fs = Math.min(fit(el.a, hw - 64, 80), fit(el.b, hw - 64, 80));
  const half = (i: number, t: string) => { const on = ls[i] >= 0, pp = on ? pop(ls[i], fps) : 0; return (
    <div style={{ position: "absolute", left: W / 2 + (i ? 1 : -1) * (3 + open * 5) - (i ? 0 : hw), top: 0, width: hw, height: hh, borderRadius: i ? `14px ${hh / 2}px ${hh / 2}px 14px` : `${hh / 2}px 14px 14px ${hh / 2}px`, background: on ? BRAND.lime : "rgba(11,15,10,0.78)", border: `7px solid ${on ? INK : CREAM}`, boxSizing: "border-box", boxShadow: `0 12px 20px rgba(0,0,0,0.6)${on ? ", 0 0 40px rgba(149,255,0,0.55)" : ""}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: on ? INK : BRAND.white, whiteSpace: "nowrap", transform: `scale(${on ? 0.9 + 0.1 * pp : 1})` }}>{t}</div>
  ); };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 84 + hh, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: 84, height: hh, opacity: clamp01(l0 / 3), transform: `scale(${0.8 + 0.2 * pop(l0, fps)})` }}>
        {half(0, el.a)}
        {half(1, el.b)}
      </div>
    </div>
  );
};
