import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J (YTCN 30) · schemi della seconda bacheca Pinterest «Reel CN 2», reel J1 (il momento migliore per correre):
   `echo` = parola enorme ripetuta su due righe DIETRO la testa (Daniele scontornato davanti, alla sua grandezza: niente rimpicciolimento) ·
   `puzzle` = due tessere che si incastrano · `circled` = frase con un cerchio a mano attorno alle parole chiave ·
   `scard` = scheda piena a tutto schermo con una parola e un oggetto (entra dal basso, esce sullo stacco) ·
   `icons3` = tre cerchi con icona in fila che si accendono uno alla volta ·
   `neon` = luce spenta: fondo quasi nero, Daniele arretra (scontorno largo, scripts/h_stage.py) e sopra la testa si accende un'insegna al neon. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ───────── echo: la parola ripetuta dietro la testa ───────── */
export const Echo: React.FC<P<"echo">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 5), clamp01((durF - local) / 5));
  const cs = el.pages.map((_, i) => cueF(el, i, fps, 0.1 + i * 2));
  let pi = 0; cs.forEach((c, i) => { if (local >= c) pi = i; });
  const pg = el.pages[pi], l = local - cs[pi], outK = clamp01(((cs[pi + 1] ?? durF + 99) - local) / 3);
  const top = H * (el.y ?? 0.1);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* il fondo si abbassa un poco, Daniele no: le parole stanno tra lui e lo sfondo */}
      <AbsoluteFill style={{ background: "rgba(11,15,10,0.36)", opacity: k }} />
      {local >= cs[0] ? pg.rows.map((row, r) => {
        const fs = fit(row, el.w ?? 1240, el.size ?? 230), lr = l - r * 3, sp = soft(lr, fps), dir = r % 2 ? 1 : -1;
        const drift = dir * ((el.shift ?? 230) - (Math.max(0, l) / fps) * 24), solid = r === (pg.solid ?? 1);
        return (
          <div key={`${pi}-${r}`} style={{ position: "absolute", left: -200, width: W + 400, top: top + r * fs * 0.93, textAlign: "center", whiteSpace: "nowrap", fontWeight: 900, fontSize: fs, lineHeight: 1, textTransform: "uppercase", letterSpacing: -2,
            color: solid ? BRAND.lime : "transparent", WebkitTextStroke: solid ? undefined : `5px ${CREAM}`, textShadow: solid ? "0 0 46px rgba(149,255,0,0.5), 0 8px 0 rgba(11,15,10,0.6)" : undefined,
            opacity: clamp01(lr / 3) * outK * k, transform: `translateX(${drift + dir * (1 - sp) * 460}px)` }}>{row}</div>
        );
      }) : null}
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ───────── puzzle: due tessere che si incastrano ───────── */
export const Puzzle: React.FC<P<"puzzle">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), c1 = cueF(el, 1, fps, 1.6), l0 = local - c0, l1 = local - c1;
  const pw = 440, ph = 214, cy = ph / 2, x0 = (W - pw * 2) / 2, ty = 92;
  const sa = soft(l0, fps), sb = pop(l1, fps), snap = clamp01(l1 / 6), flash = l1 >= 4 ? Math.max(0, 1 - (l1 - 4) / 9) : 0;
  const A = `M0 0 H${pw} V${cy - 24} h14 a46 46 0 1 1 0 48 h-14 V${ph} H0 Z`, B = `M0 0 H${pw} V${ph} H0 V${cy + 24} h14 a46 46 0 1 0 0 -48 h-14 Z`;
  const label = (small: string, big: string, dx: number) => (
    <div style={{ position: "absolute", left: dx, width: pw, top: 0, height: ph, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: INK }}>
      <div style={serif ? { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 62, lineHeight: 0.95 } : { fontWeight: 700, fontSize: 50, lineHeight: 1 }}>{small}</div>
      <div style={{ fontWeight: 900, fontSize: fit(big, pw - 130, 112), lineHeight: 0.98, textTransform: "uppercase" }}>{big}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: ty + ph, fontFamily: FONT, opacity: out8(local, durF) }}>
      {el.small ? <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", textTransform: "uppercase", ...SMALL(serif), ...rise(local) }}>{el.small}</div> : null}
      {/* tessera di sinistra: arriva sulla prima parola e aspetta un po' storta; la seconda entra da destra e la raddrizza */}
      <div style={{ position: "absolute", left: x0, top: ty, width: pw, height: ph, opacity: clamp01(l0 / 3), transform: `translateX(${-(1 - sa) * 260 - (1 - snap) * 34}px) rotate(${-(1 - snap) * 4}deg)`, filter: "drop-shadow(0 12px 16px rgba(0,0,0,0.6))" }}>
        <svg width={pw + 80} height={ph} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={A} fill={CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></svg>
        {label(el.a[0], el.a[1], 0)}
      </div>
      <div style={{ position: "absolute", left: x0 + pw, top: ty, width: pw, height: ph, opacity: clamp01(l1 / 2), transform: `translateX(${(1 - sb) * 330}px)`, filter: `drop-shadow(0 12px 16px rgba(0,0,0,0.6)) drop-shadow(0 0 ${26 * flash}px rgba(149,255,0,${0.9 * flash}))` }}>
        <svg width={pw} height={ph} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={B} fill={BRAND.lime} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></svg>
        {label(el.b[0], el.b[1], 34)}
      </div>
    </div>
  );
};

/* ───────── circled: frase con il cerchio a mano attorno alle parole chiave ───────── */
export const Circled: React.FC<P<"circled">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 1.2), l0 = local - c0, fs = fit(el.big, 880, el.size ?? 136);
  const i = el.big.indexOf(el.ring), pre = i < 0 ? "" : el.big.slice(0, i), ring = i < 0 ? el.big : el.ring, post = i < 0 ? "" : el.big.slice(i + el.ring.length);
  const rw = em(ring) * fs + 110, rh = fs * 1.5, rx = rw / 2 - 12, ry = rh / 2 - 12;
  // ellisse «a pennarello»: un giro e un po', raggio che respira, la fine non combacia con l'inizio
  const pts = Array.from({ length: 60 }, (_, j) => { const u = j / 59, a = (-150 + u * 420) * Math.PI / 180, q = 1 + 0.04 * Math.sin(a * 2.1 + 0.7) - 0.05 * u; return `${j ? "L" : "M"}${(rw / 2 + Math.cos(a) * rx * q).toFixed(1)} ${(rh / 2 + Math.sin(a) * ry * (q + 0.03 * Math.cos(a * 1.4))).toFixed(1)}`; }).join(" ");
  const draw = interpolate(l0, [3, 13], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ ...SMALL(serif), ...rise(local) }}>{el.small}</div>
      <div style={{ marginTop: 26, ...BIG(fs, false), ...slam(l0, fps, 0.3) }}>
        {pre}
        <span style={{ position: "relative", display: "inline-block", color: BRAND.lime }}>
          {ring}
          <svg width={rw} height={rh} style={{ position: "absolute", left: "50%", top: "50%", marginLeft: -rw / 2, marginTop: -rh / 2 + fs * 0.02, overflow: "visible" }}>
            <path d={pts} pathLength={1} fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - draw} opacity={draw > 0 ? 1 : 0} />
            <path d={pts} pathLength={1} fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - draw} opacity={draw > 0 ? 1 : 0} />
          </svg>
        </span>
        {post}
      </div>
    </div>
  );
};

/* ───────── scard: scheda piena (una parola, un oggetto). Entra dal basso in un attimo, finisce sullo stacco del girato ───────── */
export const SCard: React.FC<P<"scard">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, inK = interpolate(local, [0, 6], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const cS = cueF(el, 0, fps, 0.75), lS = local - cS, sk = interpolate(lS, [0, 7], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const R = 205, cx = W / 2, cyy = H * 0.3;
  const sizes = el.lines.map((ln) => fit(ln, 920, 212)), y0 = H * 0.535;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, clipPath: `inset(${(1 - inK) * 100}% 0 0 0)`, background: "radial-gradient(95% 62% at 50% 36%, #6BA640 0%, #49762E 46%, #2F4D1E 100%)" }}>
      {/* oggetto: l'orologio con le lancette che girano senza fermarsi su un'ora (non c'è un orario giusto per tutti) */}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - inK) * 120}px)` }}>
        <circle cx={cx} cy={cyy + 14} r={R} fill="rgba(11,15,10,0.35)" />
        <circle cx={cx} cy={cyy} r={R} fill={CREAM} stroke={INK} strokeWidth={16} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${cx} ${cyy - R + 26} v${i % 3 ? 22 : 40}`} stroke={INK} strokeWidth={i % 3 ? 8 : 13} strokeLinecap="round" transform={`rotate(${i * 30} ${cx} ${cyy})`} />)}
        {/* scie delle lancette: più orari insieme */}
        {[0.5, 1].map((g, i) => <path key={i} d={`M${cx} ${cyy} v${-R * 0.5}`} stroke={INK} strokeWidth={20} strokeLinecap="round" opacity={0.14} transform={`rotate(${40 + t * 150 - g * 26} ${cx} ${cyy})`} />)}
        <path d={`M${cx} ${cyy} v${-R * 0.5}`} stroke={INK} strokeWidth={20} strokeLinecap="round" transform={`rotate(${40 + t * 150} ${cx} ${cyy})`} />
        <path d={`M${cx} ${cyy} v${-R * 0.74}`} stroke="#49762E" strokeWidth={13} strokeLinecap="round" transform={`rotate(${190 + t * 620} ${cx} ${cyy})`} />
        <circle cx={cx} cy={cyy} r={20} fill={BRAND.lime} stroke={INK} strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: 0, width: W, top: y0 - 104, textAlign: "center", textTransform: "uppercase", ...SMALL(serif), textShadow: "0 4px 0 rgba(11,15,10,0.5)", opacity: clamp01((local - 2) / 4) }}>{el.small}</div>
      <div style={{ position: "absolute", left: 0, width: W, top: y0, display: "flex", flexDirection: "column", alignItems: "center", textTransform: "uppercase" }}>
        {el.lines.map((ln, i) => { const l = local - 2 - i * 3, s = pop(l, fps); return (
          <div key={i} style={{ position: "relative", fontWeight: 900, fontSize: sizes[i], lineHeight: 0.96, whiteSpace: "nowrap", color: i === el.lines.length - 1 ? BRAND.lime : BRAND.white, textShadow: "0 8px 0 rgba(11,15,10,0.55)", opacity: clamp01(l / 3), transform: `translateY(${(1 - s) * 70}px)` }}>
            {ln}
            {el.strike ? <div style={{ position: "absolute", left: "-3%", top: "47%", height: Math.max(14, sizes[i] * 0.085), width: `${106 * clamp01(sk * 1.25 - i * 0.25)}%`, background: CREAM, borderRadius: 10, boxShadow: "0 5px 0 rgba(11,15,10,0.55)", transform: "rotate(-3deg)", transformOrigin: "0 50%" }} /> : null}
          </div>
        ); })}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── icons3: tre cerchi con icona; sono lì dall'inizio (spenti), ognuno si accende sulla sua parola ───────── */
const ICON: Record<string, React.ReactNode> = {
  shoe: <><path d="M12 64 V44 Q25 47 35 36 L52 52 Q66 58 82 60 Q90 61 90 70 H12 Z" /><path d="M9 78 H92" /><path d="M41 43 l6 -6 M49 50 l6 -6" /></>,
  home: <><path d="M14 50 L50 20 L86 50" /><path d="M26 44 V80 H74 V44" /><path d="M44 80 V60 H56 V80" /></>,
  case: <><path d="M14 38 H86 V78 H14 Z" /><path d="M38 38 V27 H62 V38" /><path d="M14 56 H86 M46 56 v8 h8 v-8" /></>,
};
export const Icons3: React.FC<P<"icons3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const D = 212, pitch = 318, x0 = (W - (pitch * 2 + D)) / 2;
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 1 + i));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: D + 86, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {/* filo che unisce i cerchi: si tende quando si accende il cerchio di arrivo */}
      <svg width={W} height={D} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 5px 6px rgba(0,0,0,0.7))" }}>
        {[1, 2].map((i) => { const xa = x0 + (i - 1) * pitch + D, xb = x0 + i * pitch, kk = interpolate(ls[i], [-6, 2], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }); return (
          <g key={i}><path d={`M${xa} ${D / 2} H${xb}`} stroke="rgba(244,241,229,0.4)" strokeWidth={8} strokeDasharray="4 16" strokeLinecap="round" opacity={clamp01((local - 4) / 4)} /><path d={`M${xa} ${D / 2} H${xa + (xb - xa) * kk}`} stroke={BRAND.lime} strokeWidth={14} strokeLinecap="round" opacity={kk > 0 ? 1 : 0} /></g>
        ); })}
      </svg>
      {el.items.map((it, i) => {
        const inn = soft(local - i * 3, fps), on = clamp01(ls[i] / 3), pp = ls[i] >= 0 ? pop(ls[i], fps) : 0, x = x0 + i * pitch;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x, top: 0, width: D, height: D, borderRadius: "50%", background: on > 0 ? BRAND.lime : "rgba(11,15,10,0.62)", border: `8px solid ${on > 0 ? INK : CREAM}`, boxSizing: "border-box", boxShadow: `0 12px 22px rgba(0,0,0,0.6)${on > 0 ? ", 0 0 46px rgba(149,255,0,0.55)" : ""}`, opacity: clamp01((local - i * 3) / 3), transform: `translateY(${(1 - inn) * 60}px) scale(${1 + (ls[i] >= 0 ? (1 - pp) * 0.28 : 0)})` }}>
              <svg viewBox="0 0 100 100" width={D - 16} height={D - 16} style={{ position: "absolute", left: 0, top: 0 }}>
                <g transform="translate(50 50) scale(0.62) translate(-50 -50)" fill="none" stroke={on > 0 ? INK : CREAM} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={on > 0 ? 1 : 0.8}>{ICON[it.icon]}</g>
              </svg>
            </div>
            <div style={{ position: "absolute", left: x - 50, width: D + 100, top: D + 14, textAlign: "center", fontWeight: 900, fontSize: fit(it.text, D + 80, 68), lineHeight: 1, color: on > 0 ? BRAND.lime : CREAM, textShadow: on > 0 ? GLOW : EDGE, ...stroke(5), opacity: clamp01((local - i * 3) / 3) * (on > 0 ? 1 : 0.78), transform: `translateY(${(1 - inn) * 60}px)`, whiteSpace: "nowrap" }}>{it.text}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ───────── neon: luce spenta + insegna al neon sopra la testa ─────────
   Entra SULLO STACCO del girato (fondo già scuro al primo fotogramma, poi Daniele arretra); alla fine Daniele torna alla sua grandezza e la
   luce si riaccende: lo scontorno largo a grandezza piena combacia con il video sotto, quindi non serve uno stacco per uscire.
   cues: [titolo 1, gradino 1, gradino 2, gradino 3, titolo 2 + freccia]. */
const TUBE = "0 0 5px #FFFFFF, 0 0 16px #95FF00, 0 0 40px #95FF00, 0 0 86px rgba(149,255,0,0.8)";
const flick = (l: number) => (l < 0 ? 0 : [0.85, 0.2, 1, 0.5, 1][Math.min(4, l)]);
export const Neon: React.FC<P<"neon">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const kin = interpolate(local, [0, 13], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const kout = interpolate(local, [durF - 14, durF - 4], [1, 0], { ...CL, easing: Easing.inOut(Easing.cubic) });
  const kk = Math.min(kin, kout), back = el.scale ?? 0.64, sc = 1 - (1 - back) * kk;
  const dark = interpolate(local, [durF - 4, durF], [1, 0], CL), sign = interpolate(local, [durF - 16, durF - 10], [1, 0], CL);
  const c = [0, 1, 2, 3, 4].map((i) => cueF(el, i, fps, 1 + i * 0.6));
  const page = local >= c[4] ? 1 : 0, lt = local - (page ? c[4] : c[0]), title = el.titles[page] ?? el.titles[0], kick = el.kickers?.[page];
  const fs = fit(title, 930, 168), top = H * (el.titleY ?? 0.116);
  // scala: quattro pedate e quattro alzate; la parte accesa cresce di un gradino a ogni parola
  const run = 112, up = 40, sx = W / 2 - run * 2, sy = top + 86 + fs + 246, seg = run + up, tot = seg * 4;
  const prog = [1, 2, 3, 4].reduce((a, i) => a + interpolate(local - c[i], [0, 7], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), 0) * seg;
  const stairs = `M${sx} ${sy}` + Array.from({ length: 4 }, () => ` h${run} v${-up}`).join("");
  const at = (d: number) => { const n = Math.min(3, Math.floor(d / seg)), r = Math.min(seg, d - n * seg); return [sx + n * run + Math.min(run, r), sy - n * up - Math.max(0, r - run)]; };
  const [bx, by] = at(Math.min(tot, prog)), lit = Math.min(1, prog / tot), ar = clamp01((local - c[4] - 5) / 5);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ opacity: dark, background: "radial-gradient(80% 46% at 50% 30%, #1B3312 0%, #0E180B 55%, #070A06 100%)" }} />
      <AbsoluteFill style={{ opacity: sign }}>
        <div style={{ position: "absolute", left: 0, width: W, top, display: "flex", flexDirection: "column", alignItems: "center", textTransform: "uppercase" }}>
          <div style={{ height: 86, fontWeight: 700, fontSize: 60, color: CREAM, ...small2(serif, 62), WebkitTextStroke: undefined, opacity: clamp01((local - 4) / 5) * (page ? clamp01(lt / 3) : 1), whiteSpace: "nowrap" }}>{kick ?? ""}</div>
          <div style={{ fontWeight: 800, fontSize: fs, lineHeight: 1, letterSpacing: 2, color: "#F4FFE0", textShadow: TUBE, opacity: flick(lt), whiteSpace: "nowrap" }}>{title}</div>
        </div>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={stairs} fill="none" stroke="rgba(244,241,229,0.2)" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={clamp01((local - 3) / 5)} />
          <g style={{ filter: "drop-shadow(0 0 7px #95FF00) drop-shadow(0 0 20px #95FF00)" }}>
            <path d={stairs} pathLength={1} fill="none" stroke="#F4FFE0" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - lit} opacity={lit > 0 ? 1 : 0} />
            {lit > 0 && ar < 1 ? <circle cx={bx} cy={by - 30 - Math.abs(Math.sin(prog / seg * Math.PI)) * 34} r={17} fill="#F4FFE0" /> : null}
            {ar > 0 ? <path d={`M${sx + run * 4 + 34} ${sy - up * 4 + 4} v${-52 * ar} m-28 28 l28 -28 l28 28`} fill="none" stroke="#F4FFE0" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={flick(local - c[4] - 5)} /> : null}
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${sc})`, transformOrigin: "50% 100%", filter: `${GRADE} brightness(${1 - 0.1 * kk}) drop-shadow(0 0 ${34 * kk}px rgba(149,255,0,${0.3 * kk}))` }}>
        <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
          <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: (W - (el.cutW ?? W)) / 2, top: 0, width: el.cutW ?? W, height: H }} />
        </Sequence>
      </AbsoluteFill>
      <Vignette />
    </AbsoluteFill>
  );
};
