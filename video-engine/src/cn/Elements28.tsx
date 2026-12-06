import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · grafiche del reel J9 (correre la sera scarica le tensioni e fa bene al sonno).
   `release` = segni di tensione (corallo) attorno a Daniele, DIETRO di lui (scontorno a grandezza piena): sulla parola volano via e restano
   punti lime che salgono piano · `seesaw` = altalena: una parola sale, l'altra scende; poi scritta + riga piccola · `plusburst` = tanti
   segni più che spuntano sopra la scritta · `uturn` = freccia che fa inversione + scritta e riga piccola · `stars5` = cinque stelle che si
   riempiono + scritta · `deep` = scritta che affonda in profondità (copie sotto) + seconda riga · `zones3` = scritta + tre fasce
   d'intensità: due si accendono, la terza resta spenta. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 15, stiffness: 170, mass: 0.8 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ───────── release: segni di tensione attorno alla testa e alle spalle, DIETRO Daniele; a cue 1 volano via e restano punti lime che salgono.
   Sul petto: prima la riga `small` in grande (cue 0), poi a cue 1 diventa riga piccola sopra la scritta lime. `hardOut` = esce sullo stacco ───────── */
export const Release: React.FC<P<"release">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 1) / 8), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 2), l1 = local - c1, cx = W * (el.cx ?? 0.5), cy = H * (el.cy ?? 0.3), fs = fit(el.big, 900, 96), f0 = fit(el.small, 900, 96);
  const go = interpolate(l1, [0, 20], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  // lampo dentro le nuvole: sale in due fotogrammi, ricade in dodici, con un secondo colpo più debole (come un lampo vero visto da lontano)
  const sec = local / fps, fl = (el.flashAt ?? []).map((fa, i) => ({ d: (sec - fa) * fps, i })).filter((q) => q.d >= 0 && q.d < 16).pop();
  const lamp = fl ? Math.max(clamp01(fl.d / 2) * Math.exp(-fl.d / 4.5), fl.d >= 6 ? 0.55 * clamp01((fl.d - 6) / 2) * Math.exp(-(fl.d - 6) / 3.5) : 0) : 0, lampX = fl ? 28 + ((fl.i * 41) % 50) : 50;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.5) 0%, rgba(8,12,8,0.36) 100%)", opacity: k }} />
      {el.storm ? (
        <>
          {/* la tensione = nuvole VERE di temporale dietro Daniele (Ross 6/12 sera: niente più saette disegnate); su «scaricare» si aprono
              verso l'alto e torna la scena vera, con un velo di luce calda che passa */}
          <AbsoluteFill style={{ opacity: k * (1 - go), transform: `translateY(${-go * 300}px) scale(${1.05 + go * 0.14})`, overflow: "hidden" }}>
            <Sequence from={start} layout="none">
              <OffthreadVideo muted src={staticFile(el.storm)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, objectFit: "cover", filter: `brightness(${0.66 + lamp * 0.75}) contrast(1.18) saturate(0.55)` }} />
            </Sequence>
            <AbsoluteFill style={{ background: `radial-gradient(60% 34% at ${lampX}% 16%, rgba(235,240,255,0.75) 0%, rgba(235,240,255,0) 70%)`, opacity: lamp, mixBlendMode: "screen" }} />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(120% 60% at 50% 18%, rgba(255,226,170,0.5) 0%, rgba(255,226,170,0) 70%)", opacity: k * Math.sin(Math.PI * clamp01(l1 / 26)) * 0.8 }} />
        </>
      ) : (
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
        {/* la tensione: zig-zag corallo che tremano attorno a testa e spalle */}
        {Array.from({ length: 18 }, (_, i) => {
          const col = i % 6, row = Math.floor(i / 6), bx = W * (0.07 + col * 0.172 + (rnd(i, 1) - 0.5) * 0.07), by = H * (0.06 + row * 0.17 + (rnd(i, 2) - 0.5) * 0.07), dx = bx - cx, dy = by - cy, dd = Math.hypot(dx, dy) || 1;
          const jx = Math.sin(local * 1.9 + i * 2.1) * 9 * (1 - go), jy = Math.cos(local * 2.3 + i * 1.3) * 9 * (1 - go), x = bx + (dx / dd) * go * 620 + jx, y = by + (dy / dd) * go * 620 - go * 120 + jy, L = 150 + rnd(i, 3) * 80, rot = (rnd(i, 4) - 0.5) * 130 + go * 120 * (rnd(i, 5) - 0.5), inn = clamp01((local - i * 0.5) / 4);
          const d = `M${-L / 2} 0 L${-L / 4} -30 L0 26 L${L / 4} -30 L${L / 2} 0`;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${inn * (1 + 0.14 * Math.sin(local * 1.4 + i))})`} opacity={(1 - go) * inn}>
              <path d={d} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
              <path d={d} fill="none" stroke={CORAL} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {/* la calma: punti lime che salgono piano */}
        {l1 >= 0 ? Array.from({ length: 26 }, (_, i) => {
          const x = rnd(i, 7) * W, y0 = H * (0.12 + rnd(i, 8) * 0.5), up = (l1 * (1.6 + rnd(i, 9) * 2)) % 300, r = 16 + rnd(i, 10) * 22;
          return <circle key={i} cx={x + Math.sin(l1 / 14 + i) * 16} cy={y0 - up} r={r} fill={BRAND.lime} opacity={clamp01((l1 - i * 0.4) / 6) * (0.45 + rnd(i, 11) * 0.5) * (1 - up / 300)} style={{ filter: "blur(2px)" }} />;
        }) : null}
      </svg>
      )}
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textTransform: "uppercase", textAlign: "center", opacity: k }}>
        <div style={{ ...SMALL(serif), ...rise(l1 - 2) }}>{el.small}</div>
        <div style={{ marginTop: 8, ...BIG(fs, true), ...slam(l1, fps, 0.4) }}>{el.big}</div>
        {l1 < 4 ? <div style={{ position: "absolute", left: 0, width: W, top: 62 + 8 + (fs - f0) / 2, ...BIG(f0, false), ...slam(l0, fps, 0.4), opacity: clamp01(l0 / 3) * clamp01(1 - l1 / 4) }}>{el.small}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── seesaw: altalena. A cue 0 la parola di sinistra SALE (lime), a cue 1 quella di destra SCENDE; a cue 2 l'altalena lascia il
   posto alla scritta `big` e a cue 3 arriva la riga piccola ───────── */
export const Seesaw: React.FC<P<"seesaw">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c0 = cueF(el, 0, fps, 0.8), c1 = cueF(el, 1, fps, 1.8), c2 = cueF(el, 2, fps, 3.2), l2 = local - c2, l3 = local - cueF(el, 3, fps, 4.4), BW = 900, BH = 214, HL = 270, AX = BW / 2, AY = 150, fl = 84, fs = fit(el.big, 900, 108);
  const th = ((local >= c0 ? soft(local - c0, fps) * 9 : 0) + (local >= c1 ? pop(local - c1, fps) * 5 : 0)) * Math.PI / 180, lx = AX - Math.cos(th) * HL, ly = AY - Math.sin(th) * HL, rx = AX + Math.cos(th) * HL, ry = AY + Math.sin(th) * HL;
  const arrow = (up: boolean, col: string) => <svg width={54} height={66} viewBox="0 0 46 56" style={{ display: "inline-block", verticalAlign: "middle", marginLeft: 10, filter: SH, transform: up ? undefined : "rotate(180deg)" }}><path d="M23 52 V10 M7 24 L23 6 L39 24" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /><path d="M23 52 V10 M7 24 L23 6 L39 24" fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: BH, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {l2 < 0 ? (
        <div style={{ position: "absolute", left: (W - BW) / 2, top: 0, width: BW, height: BH }}>
          <svg width={BW} height={BH} viewBox={`0 0 ${BW} ${BH}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: SH, opacity: clamp01(local / 4) }}>
            <path d={`M${AX - 52} ${BH - 2} L${AX} ${AY + 8} L${AX + 52} ${BH - 2} Z`} fill={CREAM} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d={`M${lx} ${ly} L${rx} ${ry}`} stroke={CREAM} strokeWidth={26} strokeLinecap="round" />
            <circle cx={AX} cy={AY} r={19} fill={BRAND.lime} stroke={INK} strokeWidth={8} />
          </svg>
          <div style={{ position: "absolute", left: lx - 250, width: 440, top: ly - 32 - fl, textAlign: "center", ...BIG(fl, true), ...(local >= c0 ? slam(local - c0, fps, 0.3) : { opacity: 0 }) }}>{el.a}{arrow(true, BRAND.lime)}</div>
          <div style={{ position: "absolute", left: rx - 190, width: 440, top: ry - 32 - fl, textAlign: "center", ...BIG(fl, false), ...(local >= c1 ? slam(local - c1, fps, 0.3) : { opacity: 0 }) }}>{el.b}{arrow(false, CORAL)}</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 0, width: W, top: 24, textAlign: "center" }}>
          <div style={{ ...BIG(fs, true), ...slam(l2, fps, 0.4) }}>{el.big}</div>
          <div style={{ marginTop: 14, ...SMALL(serif), ...rise(l3) }}>{el.small}</div>
        </div>
      )}
    </div>
  );
};

/* ───────── plusburst: tanti segni più spuntano sopra la scritta e salgono; riga piccola (cue 0) accanto ai più, scritta (cue 1) ───────── */
export const PlusBurst: React.FC<P<"plusburst">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 0.8), fs = fit(el.big, 900, 104), BH = 118;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: BH }}>
        {Array.from({ length: 6 }, (_, i) => {
          const sd = i % 2 ? 1 : -1, j = Math.floor(i / 2), l = local - 2 - i * 2.5, sz = 68 + rnd(i, 1) * 38, x = W / 2 + sd * (200 + j * 108) + (rnd(i, 2) - 0.5) * 16, y = BH - sz - 6 - rnd(i, 3) * (BH - sz - 10) - Math.max(0, l) * 0.5, g = pop(l, fps);
          return l >= 0 ? (
            <svg key={i} width={sz} height={sz} viewBox="0 0 60 60" style={{ position: "absolute", left: x - sz / 2, top: y, filter: SH, transform: `scale(${g}) rotate(${(1 - g) * 90}deg)`, opacity: 0.7 + rnd(i, 4) * 0.3 }}>
              <path d="M30 8 V52 M8 30 H52" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M30 8 V52 M8 30 H52" stroke={BRAND.lime} strokeWidth={13} strokeLinecap="round" />
            </svg>
          ) : null;
        })}
        <div style={{ position: "absolute", left: 0, width: W, top: (BH - 80) / 2, ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      </div>
      <div style={{ marginTop: 10, ...BIG(fs, true), ...slam(l1, fps, 0.4) }}>{el.big}</div>
    </div>
  );
};

/* ───────── uturn: una freccia parte, fa inversione e torna indietro; accanto la scritta (cue 0) e sotto la riga piccola (cue 1) ───────── */
export const UTurn: React.FC<P<"uturn">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), IW = 170, IH = 124, fs = fit(el.big, 900 - IW - 22, 104), tw = em(el.big) * fs, x0 = (W - (IW + 22 + tw)) / 2;
  const d = interpolate(local, [1, 17], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), PATH = "M14 100 H112 A32 32 0 0 0 112 36 H34", head = d >= 0.98 ? pop(local - 17, fps) : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: IH }}>
        <svg width={IW} height={IH} viewBox="0 0 170 124" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH }}>
          <path d={PATH} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} />
          <path d={PATH} fill="none" stroke={BRAND.lime} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} />
          <g transform={`translate(34 36) scale(${head})`} opacity={head > 0 ? 1 : 0}>
            <path d="M22 -26 L-12 0 L22 26" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><path d="M22 -26 L-12 0 L22 26" fill="none" stroke={BRAND.lime} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        <div style={{ position: "absolute", left: x0 + IW + 22, top: (IH - fs) / 2, ...BIG(fs, true), ...slam(l0, fps, 0.3), transformOrigin: "0 50%" }}>{el.big}</div>
      </div>
      <div style={{ marginTop: 14, textAlign: "center", ...SMALL(serif), ...rise(l1) }}>{el.small}</div>
    </div>
  );
};

/* ───────── stars5: cinque stelle vuote; la scritta arriva a cue 0, da cue 1 le stelle si riempiono una dopo l'altra ───────── */
export const Stars5: React.FC<P<"stars5">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), c1 = cueF(el, 1, fps, 0.9), S = 108, gap = 16, x0 = (W - (5 * S + 4 * gap)) / 2, fs = fit(el.big, 900, 100);
  const STAR = "M50 6 L62 36 L94 38 L69 59 L78 91 L50 73 L22 91 L31 59 L6 38 L38 36 Z";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: S }}>
        {Array.from({ length: 5 }, (_, i) => {
          const lf = local - c1 - i * 4, on = lf >= 0, g = on ? pop(lf, fps) : 0;
          return (
            <svg key={i} width={S} height={S} viewBox="0 0 100 100" style={{ position: "absolute", left: x0 + i * (S + gap), top: 0, overflow: "visible", filter: SH, opacity: clamp01((local - i * 1.5) / 3), transform: `scale(${pop(local - i * 1.5, fps) * (on ? 1 + (1 - g) * 0.35 : 1)}) rotate(${on ? (1 - g) * -24 : 0}deg)` }}>
              <path d={STAR} fill={on ? BRAND.lime : "rgba(11,15,10,0.75)"} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
              {on ? null : <path d={STAR} fill="none" stroke="rgba(244,241,229,0.75)" strokeWidth={4} strokeLinejoin="round" />}
            </svg>
          );
        })}
      </div>
      <div style={{ marginTop: 18, ...BIG(fs, true), ...slam(l0, fps, 0.35) }}>{el.big}</div>
    </div>
  );
};

/* ───────── deep: la scritta lime (cue 0) AFFONDA: sotto di lei scendono le sue copie, sempre più scure; sotto ancora la seconda riga (cue 1) ───────── */
export const Deep: React.FC<P<"deep">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 1), fa = fit(el.a, 900, 116), fb = fit(el.b, 900, 96), N = 4, DY = 15, sink = interpolate(l0, [3, 26], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: fa + N * DY }}>
        {Array.from({ length: N }, (_, j) => { const i = N - j, g = clamp01(sink * N - (i - 1)); return (
          <div key={i} style={{ position: "absolute", left: 0, width: W, top: i * DY * g, fontWeight: 900, fontSize: fa, lineHeight: 1, whiteSpace: "nowrap", color: `rgba(149,255,0,${0.5 - i * 0.09})`, ...stroke(Math.max(6, fa * 0.05)), opacity: l0 >= 3 ? g : 0, transform: `scale(${1 - i * 0.035 * g})` }}>{el.a}</div>
        ); })}
        <div style={{ position: "absolute", left: 0, width: W, top: 0, ...BIG(fa, true), ...slam(l0, fps, 0.4) }}>{el.a}</div>
      </div>
      <div style={{ marginTop: 6, ...BIG(fb, false), ...slam(l1, fps, 0.3) }}>{el.b}</div>
    </div>
  );
};

/* ───────── zones3: scritta (cue 0) + tre fasce d'intensità che entrano con lei (compatte: stanno sotto il mento di un'inquadratura stretta); a cue 1 e cue 2 si accendono le fasce `on` (in ordine di cue),
   l'ultima resta spenta e tratteggiata ───────── */
export const Zones3: React.FC<P<"zones3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.4), fs = fit(el.big, 900, 76), SW = 286, SHt = 82, gap = 14, x0 = (W - (3 * SW + 2 * gap)) / 2, fl = Math.min(...el.items.map((t) => fit(t, SW - 44, 64)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      <div style={{ ...BIG(fs, false), ...slam(l0, fps, 0.35) }}>{el.big}</div>
      <div style={{ position: "relative", height: SHt, marginTop: 10 }}>
        {el.items.map((t, i) => {
          const oi = el.on.indexOf(i), lc = oi >= 0 ? local - cueF(el, 1 + oi, fps, 1.4 + oi * 0.6) : -1, on = lc >= 0, off = oi < 0, li = l0 - 2 - i * 3, inn = pop(li, fps);
          return (
            <div key={i} style={{ position: "absolute", left: x0 + i * (SW + gap), top: 0, width: SW, height: SHt, borderRadius: 22, boxSizing: "border-box", background: on ? BRAND.lime : "rgba(11,15,10,0.8)", border: off ? "5px dashed rgba(244,241,229,0.55)" : `6px solid ${on ? INK : CREAM}`, boxShadow: `0 8px 14px rgba(0,0,0,0.55)${on ? ", 0 0 26px rgba(149,255,0,0.6)" : ""}`, opacity: clamp01(li / 3) * (off ? 0.7 : 1), transform: `scale(${inn * (on ? 1 + (1 - pop(lc, fps)) * 0.14 : 1)})` }}>
              <div style={{ position: "absolute", left: 0, width: "100%", top: (SHt - fl) / 2 - 6, fontWeight: 900, fontSize: fl, lineHeight: 1, whiteSpace: "nowrap", color: on ? INK : CREAM, opacity: off ? 0.75 : 1 }}>{t}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
