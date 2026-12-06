import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K6 (dalla Cina agli studi).
   `starfall` = riga piccola, parola chiara con la stellina «novità» che poi CADE mentre davanti entra la negazione · `bulboff` =
   lampadina accesa accanto alla scritta, che si spegne · `pinmap` = segnaposto che cade e rimbalza, prima parola chiara che lascia
   il posto alla seconda lime · `yearroll` = contatore degli anni che gira all'indietro, sotto la parola e la riga piccola ·
   `paperscan` = foglio con le righe e la lente che lo percorre accendendole, accanto due scritte una dopo l'altra · `ticklist` =
   tre righe con la casella che viene spuntata a mano. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── starfall: riga piccola (cue 0); a cue 1 la parola `big`, chiara, con una stellina a dodici punte sull'angolo (la
   «novità»); a cue 2 la stellina si stacca e cade ruotando, davanti alla parola entra `pre` e tutta la scritta diventa lime ───────── */
export const StarFall: React.FC<P<"starfall">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), l2 = local - cueF(el, 2, fps, 1.8), fs = fit(`${el.pre} ${el.big}`, 900, 122), wp = em(`${el.pre} `) * fs, wb = em(el.big) * fs;
  const open = l2 < 0 ? 0 : pop(l2, fps), xb = (W - wb) / 2 + (wp / 2) * open, es = pop(l1 - 3, fps), fall = l2 < 0 ? 0 : l2;
  const STAR = Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 34 : 48; return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ") + " Z";
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 8, marginTop: 8 }}>
        {l2 >= 0 ? <div style={{ position: "absolute", left: xb - wp, top: 0, ...BIG(fs, true), opacity: clamp01(l2 / 3), transform: `translateX(${(1 - open) * -70}px)` }}>{el.pre}</div> : null}
        <div style={{ position: "absolute", left: xb, top: 0, ...BIG(fs, l2 >= 0), ...slam(l1, fps, 0.45), transformOrigin: "left center" }}>{el.big}</div>
        {l1 >= 3 && fall < 22 ? (
          <svg width={110} height={110} viewBox="-55 -55 110 110" style={{ position: "absolute", left: xb + wb - 36, top: -52 + fall * fall * 0.9, overflow: "visible", filter: SH, opacity: 1 - clamp01((fall - 12) / 8), transform: `scale(${es}) rotate(${12 + fall * 9}deg)` }}>
            <path d={STAR} fill={INK} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d={STAR} fill={l2 >= 0 ? CREAM : BRAND.lime} />
            <path d="M0 -18 L0 6 M0 19 L0 20" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </svg>
        ) : null}
      </div>
    </div>
  );
};

/* ───────── bulboff: a cue 0 una lampadina ACCESA (lime, con i raggi) e accanto la scritta chiara; a `offAt` secondi la lampadina si
   spegne (grigia, raggi via) con uno scatto ───────── */
export const BulbOff: React.FC<P<"bulboff">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const lines = el.big2 ? [el.big, el.big2] : [el.big], n = lines.length, fs = Math.min(...lines.map((t) => fit(t, 900 - 130 - 24, n > 1 ? 100 : 84))), tw = Math.max(...lines.map((t) => em(t) * fs));
  const l0 = local - cueF(el, 0, fps, 0.2), lo = local - Math.round(el.offAt * fps), IW = 130, x0 = (W - tw - IW - 24) / 2, e = pop(l0, fps), on = lo < 0, col = on ? BRAND.lime : "#8E9486", BH = Math.max(150, n * fs + (n - 1) * 8), ty = (BH - n * fs - (n - 1) * 8) / 2;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: BH, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {l0 >= 0 ? (
        <svg width={IW} height={150} viewBox="-65 -80 130 150" style={{ position: "absolute", left: x0, top: (BH - 150) / 2, overflow: "visible", filter: on ? `${SH} drop-shadow(0 0 16px rgba(149,255,0,0.8))` : SH, transform: `scale(${e * (n > 1 ? 1.2 : 1)}) rotate(${on ? 0 : -10 * (1 - pop(lo, fps)) - 8}deg)` }}>
          {on ? [-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0 -58 L0 -74" transform={`rotate(${a} 0 -14)`} stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(local * 0.6 + a)} />) : null}
          <path d="M0 -48 C24 -48 38 -32 38 -12 C38 6 24 12 20 28 L-20 28 C-24 12 -38 6 -38 -12 C-38 -32 -24 -48 0 -48 Z" fill={col} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={-17} y={32} width={34} height={22} rx={7} fill={CREAM} stroke={INK} strokeWidth={8} />
        </svg>
      ) : null}
      {lines.map((t, i) => <div key={i} style={{ position: "absolute", left: x0 + IW + 24, top: ty + i * (fs + 8) - (n > 1 ? 0 : 6), ...BIG(fs, false), ...slam(l0 - 2 - i * 3, fps, 0.35), transformOrigin: "left center" }}>{t}</div>)}
    </div>
  );
};

/* ───────── pinmap: a cue 0 un segnaposto lime CADE dall'alto e rimbalza (sotto, gli anelli dell'atterraggio) e accanto la parola `a`,
   chiara; a cue 1 `a` esce verso l'alto e al suo posto sbatte `b`, lime ───────── */
export const PinMap: React.FC<P<"pinmap">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.5), IW = 130, fa = fit(el.a, 900 - IW - 26, 112), fb = fit(el.b, 900 - IW - 26, 150), HH = 170, wmax = Math.max(em(el.a) * fa, em(el.b) * fb), x0 = (W - wmax - IW - 26) / 2;
  const drop = spring({ frame: l0, fps, config: { damping: 9, stiffness: 200, mass: 0.8 } }), hop = l1 >= 0 && l1 < 10 ? -Math.sin((l1 / 10) * Math.PI) * 34 : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: HH, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {l0 >= 0 ? (
        <svg width={IW} height={HH} viewBox={`-65 -130 130 ${HH}`} style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH }}>
          {[0, 1].map((j) => { const p = ((((l0 - 6 + j * 10) % 20) + 20) % 20) / 20; return l0 >= 6 ? <ellipse key={j} cx={0} cy={22} rx={18 + p * 44} ry={(18 + p * 44) * 0.32} fill="none" stroke={j ? CREAM : BRAND.lime} strokeWidth={6} opacity={1 - p} /> : null; })}
          <g transform={`translate(0 ${(1 - drop) * -260 + hop})`} opacity={clamp01(l0 / 2)}>
            <path d="M0 22 C-10 -4 -44 -30 -44 -68 C-44 -98 -24 -118 0 -118 C24 -118 44 -98 44 -68 C44 -30 10 -4 0 22 Z" fill={BRAND.lime} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <circle cx={0} cy={-70} r={17} fill={INK} />
          </g>
        </svg>
      ) : null}
      <div style={{ position: "absolute", left: x0 + IW + 26, top: (HH - fa) / 2, ...BIG(fa, false), opacity: clamp01((l0 - 2) / 3) * (1 - clamp01(l1 / 3)), transform: `translateY(${-clamp01(l1 / 4) * 50}px) scale(${1 + (1 - pop(l0 - 2, fps)) * 0.3})`, transformOrigin: "left center" }}>{el.a}</div>
      <div style={{ position: "absolute", left: x0 + IW + 26, top: (HH - fb) / 2, ...BIG(fb, true), ...slam(l1, fps, 0.6), transformOrigin: "left center" }}>{el.b}</div>
    </div>
  );
};

/* ───────── yearroll: quattro caselle scure con le cifre di un anno che scorre ALL'INDIETRO (da `from` a `to`, sempre più piano); a
   cue 0 sotto sbatte la parola lime; a cue 1 la riga piccola ───────── */
export const YearRoll: React.FC<P<"yearroll">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.3), l1 = local - cueF(el, 1, fps, 1.2), fs = fit(el.big, 900, 118), from = el.from ?? 2026, to = el.to ?? 1026, t = interpolate(local, [1, 34], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), v = from + (to - from) * t, yr = String(Math.round(v)).padStart(4, "0"), moving = t < 1, DW = 92, DH = 112, gap = 10, RW = 4 * DW + 3 * gap;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ position: "relative", height: DH, opacity: clamp01(local / 3) }}>
        {[...yr].map((c, i) => {
          const jit = moving ? ((local * (4 - i) * 7) % 10) - 5 : 0;
          return (
            <div key={i} style={{ position: "absolute", left: (W - RW) / 2 + i * (DW + gap), top: 0, width: DW, height: DH, borderRadius: 18, boxSizing: "border-box", background: "rgba(11,15,10,0.92)", border: `6px solid ${INK}`, boxShadow: `0 0 0 3px ${moving ? "rgba(244,241,229,0.6)" : "rgba(149,255,0,0.9)"}, 0 9px 14px rgba(0,0,0,0.6)`, overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, width: DW - 12, top: (DH - 12 - 84) / 2 + jit * (i + 1) * 0.9, textAlign: "center", fontWeight: 900, fontSize: 84, lineHeight: 1, color: moving ? CREAM : BRAND.lime, filter: moving && i > 0 ? `blur(${i}px)` : undefined }}>{c}</div>
            </div>
          );
        })}
        {/* freccia «indietro» accanto al contatore */}
        <svg width={70} height={70} viewBox="-35 -35 70 70" style={{ position: "absolute", left: (W - RW) / 2 - 86, top: (DH - 70) / 2, overflow: "visible", filter: SH, opacity: moving ? 1 : 0.5, transform: `translateX(${moving ? -((local * 2) % 12) : 0}px)` }}>
          <path d="M22 0 L-20 0 M-4 -18 L-22 0 L-4 18" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><path d="M22 0 L-20 0 M-4 -18 L-22 0 L-4 18" fill="none" stroke={BRAND.lime} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ marginTop: 12, textAlign: "center", ...BIG(fs, true), ...slam(l0, fps, 0.5) }}>{el.big}</div>
      {el.small ? <div style={{ marginTop: 8, textAlign: "center", ...SMALL(serif), ...rise(l1) }}>{el.small}</div> : null}
    </div>
  );
};

/* ───────── paperscan: a cue 0 un foglio chiaro con quattro righe scure e accanto la scritta `a` (lime); a cue 1 una lente percorre
   il foglio dall'alto in basso e le righe diventano lime una alla volta; `a` esce e al suo posto sbatte `b` ───────── */
export const PaperScan: React.FC<P<"paperscan">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.5), IW = 150, HH = 180, fa = fit(el.a, 900 - IW - 30, 104), fb = fit(el.b, 900 - IW - 30, 104), wmax = Math.max(em(el.a) * fa, em(el.b) * fb), x0 = (W - wmax - IW - 30) / 2, e = pop(l0, fps);
  const scan = interpolate(l1, [0, 18], [0, 1], { ...CL, easing: Easing.inOut(Easing.quad) }), ly = -58 + scan * 110, lx = Math.sin(scan * Math.PI * 3) * 22;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: HH, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {l0 >= 0 ? (
        <svg width={IW} height={HH} viewBox="-75 -90 150 180" style={{ position: "absolute", left: x0, top: 0, overflow: "visible", filter: SH, transform: `scale(${e}) rotate(${(1 - e) * 20 - 4}deg)` }}>
          <rect x={-56} y={-78} width={112} height={150} rx={14} fill={CREAM} stroke={INK} strokeWidth={9} />
          {[0, 1, 2, 3].map((j) => <path key={j} d={`M-36 ${-48 + j * 30} L${j === 3 ? 8 : 36} ${-48 + j * 30}`} stroke={l1 >= 0 && scan * 4.4 > j + 0.4 ? "#3FA000" : INK} strokeWidth={12} strokeLinecap="round" />)}
          {l1 >= 0 ? (
            <g transform={`translate(${lx + 14} ${ly})`} opacity={l1 > 26 ? Math.max(0, 1 - (l1 - 26) / 6) : 1}>
              <path d="M22 22 L50 52" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M22 22 L50 52" stroke={BRAND.lime} strokeWidth={11} strokeLinecap="round" />
              <circle r={30} fill="rgba(149,255,0,0.22)" stroke={INK} strokeWidth={17} /><circle r={30} fill="none" stroke={BRAND.lime} strokeWidth={8} />
            </g>
          ) : null}
        </svg>
      ) : null}
      <div style={{ position: "absolute", left: x0 + IW + 30, top: (HH - fa) / 2, ...BIG(fa, true), opacity: clamp01((l0 - 2) / 3) * (1 - clamp01(l1 / 3)), transform: `translateY(${-clamp01(l1 / 4) * 44}px) scale(${1 + (1 - pop(l0 - 2, fps)) * 0.3})`, transformOrigin: "left center" }}>{el.a}</div>
      <div style={{ position: "absolute", left: x0 + IW + 30, top: (HH - fb) / 2, ...BIG(fb, true), ...slam(l1, fps, 0.5), transformOrigin: "left center" }}>{el.b}</div>
    </div>
  );
};

/* ───────── ticklist: tre righe (cue 0, 1, 2), ognuna con la casella a sinistra. Le prime due vengono spuntate subito dopo l'ingresso
   (segno a mano che si disegna); la terza entra con la casella vuota e viene spuntata a `cAt` secondi. Lime sulla riga appena
   spuntata ───────── */
export const TickList: React.FC<P<"ticklist">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2].map((i) => cueF(el, i, fps, 0.2 + i * 1.2)), tk = [c[0] + 4, c[1] + 4, Math.round(el.cAt * fps)], RH = 92, gap = 8, BX = 70, fs = Math.min(...el.items.map((t) => fit(t, 900 - BX - 26, 80)));
  const wmax = Math.max(...el.items.map((t) => em(t) * fs)) + BX + 26, x0 = (W - wmax) / 2, cur = local >= tk[2] ? 2 : local >= tk[1] ? 1 : local >= tk[0] ? 0 : -1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 3 * RH + 2 * gap, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.items.map((t, i) => {
        const l = local - c[i], lt = local - tk[i], e = pop(l, fps), d = interpolate(lt, [0, 7], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), on = cur === i; if (l < 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: x0, top: i * (RH + gap), height: RH, opacity: clamp01(l / 3), transform: `translateX(${(1 - e) * 70}px)` }}>
            <svg width={BX} height={BX} viewBox="0 0 70 70" style={{ position: "absolute", left: 0, top: (RH - BX) / 2, overflow: "visible", filter: SH, transform: `scale(${lt >= 0 ? 1 + (1 - pop(lt, fps)) * 0.2 : 1})` }}>
              <rect x={5} y={5} width={60} height={60} rx={14} fill="rgba(11,15,10,0.9)" stroke={INK} strokeWidth={10} /><rect x={5} y={5} width={60} height={60} rx={14} fill="none" stroke={lt >= 0 ? BRAND.lime : CREAM} strokeWidth={5} />
              <path d="M17 36 L31 50 L62 8" fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} opacity={lt >= 0 ? 1 : 0} />
              <path d="M17 36 L31 50 L62 8" fill="none" stroke={BRAND.lime} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} opacity={lt >= 0 ? 1 : 0} />
            </svg>
            <div style={{ position: "absolute", left: BX + 26, top: (RH - fs) / 2 - 2, ...BIG(fs, on) }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};
