import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, GRADE, Vignette, clamp01, cueF, fit, em, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie K · grafiche del reel K2 (i muscoli che lavorano di più).
   `qring` = DIETRO Daniele (scontorno a grandezza piena) un anello tratteggiato che gira attorno alla testa e i punti di domanda che si
   accendono tutt'intorno; sul petto la domanda · `shuffle` = riga piccola + parola le cui lettere partono MESCOLATE e saltano al loro
   posto · `duotile` = due tessere con l'icona (ingranaggio, impulso): si accende quella di cui si parla · `muscle3` = tre barre con il nome
   che si riempiono una alla volta e poi vanno al massimo · `stampok` = parola dentro una cornice che si disegna, con il bollino della
   spunta · `forge` = prima parola chiara, seconda lime con la linea sotto che si ISPESSISCE. */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SH = "drop-shadow(0 6px 7px rgba(0,0,0,0.75))";

/* ───────── qring: DIETRO la persona. Da subito l'anello tratteggiato che gira attorno alla testa (`cx`,`cy` = centro del volto, `r` =
   raggio); da cue 0 i punti di domanda si accendono uno alla volta tutt'intorno. Davanti, sul petto (`y`): riga piccola (cue 0) e
   parola lime (cue 1). `hardOut` = esce sullo stacco ───────── */
export const QRing: React.FC<P<"qring">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(clamp01((local + 2) / 6), el.hardOut ? 1 : clamp01((durF - local) / 8)), l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 900, 128);
  const cx = W * el.cx, cy = H * el.cy, r = el.r ?? 470, C = 2 * Math.PI * r;
  // punti di domanda: angolo (gradi, 0 = a destra, senso orario), distanza dal centro (in raggi), grandezza, inclinazione, ritardo
  const Q: number[][] = [[-158, 0.98, 250, -16, 0], [-22, 1.0, 300, 14, 4], [-128, 1.08, 190, -6, 8], [-52, 1.1, 170, 10, 11], [172, 1.05, 170, -10, 14], [8, 1.1, 190, 8, 17]];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,12,8,0.74) 0%, rgba(8,12,8,0.52) 55%, rgba(8,12,8,0.3) 100%)", opacity: k }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, opacity: k, overflow: "hidden" }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {el.ring === false ? null : <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(149,255,0,0.85)" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${C / 36} ${C / 36}`} transform={`rotate(${local * 1.1} ${cx} ${cy})`} style={{ filter: "drop-shadow(0 0 16px rgba(149,255,0,0.6))" }} />}
          {el.ring === false ? null : <circle cx={cx} cy={cy} r={r * 1.22} fill="none" stroke="rgba(244,241,229,0.4)" strokeWidth={5} strokeDasharray={`${C / 90} ${C / 45}`} transform={`rotate(${-local * 0.7} ${cx} ${cy})`} />}
        </svg>
        {Q.map(([a, d, s, tilt, dl], i) => {
          const l = l0 - dl, e = pop(l, fps), rad = (a * Math.PI) / 180, bob = Math.sin((local + i * 9) * 0.16) * 10; if (l < 0) return null;
          return <div key={i} style={{ position: "absolute", left: cx + Math.cos(rad) * r * d - s * 0.3, top: cy + Math.sin(rad) * r * d - s / 2 + bob, width: s * 0.6, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: s, lineHeight: 1, color: i % 3 === 2 ? CREAM : BRAND.lime, ...stroke(s * 0.05), textShadow: "0 0 30px rgba(149,255,0,0.45)", opacity: clamp01(l / 3) * (i > 2 ? 0.8 : 1), filter: i > 2 ? "blur(2px)" : undefined, transform: `rotate(${tilt + (1 - e) * 40}deg) scale(${0.4 + 0.6 * e})` }}>?</div>;
        })}
      </div>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      <AbsoluteFill style={{ opacity: k }}><Vignette /></AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: k }}>
        <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
        <div style={{ marginTop: 8, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.5) }}>{el.big}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── shuffle: riga piccola (cue 0); a cue 1 la parola arriva con le lettere MESCOLATE (chiare, storte); dopo un attimo ogni
   lettera salta con un arco al suo posto e la parola diventa lime ───────── */
export const Shuffle: React.FC<P<"shuffle">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 880, 132), ch = [...el.big.toUpperCase()], n = ch.length;
  const wd = ch.map((c) => em(c) * fs), tw = wd.reduce((a, b) => a + b, 0), xs = wd.map((_, i) => wd.slice(0, i).reduce((a, b) => a + b, 0) + wd[i] / 2);
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a), kk = [3, 5, 7, 2, 1].find((q) => gcd(q, n) === 1) ?? 1, perm = ch.map((_, i) => (i * kk + 2) % n);
  const HOLD = el.hold ?? 9, done = l1 >= HOLD + n + 9, bump = done ? 1 + (1 - pop(l1 - HOLD - n - 9, fps)) * 0.12 : 1;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: fs + 8, marginTop: 8, transform: `scale(${bump})` }}>
        {ch.map((c, i) => {
          const lm = l1 - HOLD - i, t = interpolate(lm, [0, 9], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), x = xs[perm[i]] + (xs[i] - xs[perm[i]]) * t, home = t >= 1, e = pop(l1 - i * 0.6, fps);
          return <span key={i} style={{ position: "absolute", left: (W - tw) / 2 + x - wd[i] / 2, top: -Math.sin(t * Math.PI) * (50 + (i % 3) * 22), width: wd[i], textAlign: "center", ...BIG(fs, home), color: home ? BRAND.lime : "#D9DCCF", opacity: clamp01((l1 - i * 0.6) / 2), transform: `rotate(${(1 - t) * (i % 2 ? 11 : -9)}deg) scale(${0.5 + 0.5 * e})` }}>{c}</span>;
        })}
      </div>
    </div>
  );
};

/* ───────── duotile: due tessere scure affiancate, ognuna con un'icona sopra il nome. La prima entra accesa a cue 0 (ingranaggio che gira),
   la seconda entra spenta e si accende a `bAt` secondi (impulso che lampeggia), mentre la prima torna chiara: lime solo su quella detta ───────── */
export const DuoTile: React.FC<P<"duotile">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - Math.round((el.bAt ?? 1.4) * fps), CW = 452, CH = 250, gap = 22, fs = Math.min(fit(el.a, CW - 36, 66), fit(el.b, CW - 36, 66)), IC = 118;
  const GEAR = (() => { const p: string[] = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, w = 0.2; const pt = (ang: number, rr: number) => `${(Math.cos(ang) * rr).toFixed(1)} ${(Math.sin(ang) * rr).toFixed(1)}`; p.push(`${i ? "L" : "M"}${pt(a - w, 34)} L${pt(a - w * 0.62, 46)} L${pt(a + w * 0.62, 46)} L${pt(a + w, 34)}`); } return p.join(" ") + " Z"; })();
  const card = (t: string, i: number) => {
    const l = i ? l0 - 4 : l0, on = i ? l1 >= 0 : l1 < 0, lo = i ? l1 : l0, e = pop(l, fps), kick = on ? 1 + (1 - pop(lo, fps)) * 0.1 : 1, col = on ? BRAND.lime : CREAM; if (l < 0) return null;
    return (
      <div key={i} style={{ position: "absolute", left: (W - 2 * CW - gap) / 2 + i * (CW + gap), top: 0, width: CW, height: CH, borderRadius: 30, boxSizing: "border-box", background: "rgba(11,15,10,0.88)", border: `6px solid ${on ? BRAND.lime : "rgba(244,241,229,0.55)"}`, boxShadow: on ? "0 0 34px rgba(149,255,0,0.45), 0 12px 20px rgba(0,0,0,0.6)" : "0 12px 20px rgba(0,0,0,0.6)", opacity: clamp01(l / 3), transform: `translateY(${(1 - e) * 50}px) scale(${kick})` }}>
        <svg width={IC} height={IC} viewBox="-60 -60 120 120" style={{ position: "absolute", left: (CW - 12 - IC) / 2, top: 18, overflow: "visible" }}>
          {i === 0 ? (
            <g transform={`rotate(${on ? local * 3 : 0})`}><path d={GEAR} fill={col} /><circle r={15} fill="rgb(11,15,10)" /></g>
          ) : (
            <g opacity={on ? 0.72 + 0.28 * Math.sin(local * 0.9) : 1}>
              <path d="M10 -52 L-28 6 L-4 6 L-14 52 L30 -10 L4 -10 Z" fill={col} />
              {on ? [0, 1].map((j) => { const p = ((lo + j * 9) % 18) / 18; return <circle key={j} r={34 + p * 26} fill="none" stroke={BRAND.lime} strokeWidth={5} opacity={(1 - p) * 0.8} />; }) : null}
            </g>
          )}
        </svg>
        <div style={{ position: "absolute", left: 0, width: CW - 12, top: CH - 12 - fs - 30, textAlign: "center", fontWeight: 900, fontSize: fs, lineHeight: 1, color: col, whiteSpace: "nowrap", textShadow: on ? "0 0 22px rgba(149,255,0,0.5)" : undefined }}>{t}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: CH, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      {card(el.a, 0)}{card(el.b, 1)}
    </div>
  );
};

/* ───────── muscle3: tre barre scure con il nome dentro, una per cue (0, 1, 2): entrano da sinistra e si riempiono fino a `levels`.
   A cue 3 sotto compare la riga piccola `tail`; a cue 4 vanno tutte al massimo con un colpo. Il nome è lime solo sulla voce appena detta ───────── */
export const Muscle3: React.FC<P<"muscle3">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const c = [0, 1, 2, 3, 4].map((i) => cueF(el, i, fps, 0.2 + i * 0.9)), lt = local - c[3], l3 = local - c[4], BW = 760, BH = 88, gap = 10, fs = Math.min(...el.items.map((t) => fit(t, BW - 150, 64))), lv = el.levels ?? [0.62, 0.5, 0.56];
  const cur = l3 >= 0 ? -1 : local >= c[2] ? 2 : local >= c[1] ? 1 : 0, shake = l3 >= 0 && l3 < 9 ? Math.sin(l3 * 2.3) * (9 - l3) * 1.1 : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ position: "relative", height: 3 * BH + 2 * gap, transform: `translateX(${shake}px)` }}>
        {el.items.map((t, i) => {
          const l = local - c[i], e = pop(l, fps), base = interpolate(l, [2, 14], [0, lv[i]], { ...CL, easing: Easing.out(Easing.cubic) }), full = interpolate(l3 - i * 2, [0, 8], [0, 1], { ...CL, easing: Easing.out(Easing.back(1.6)) }), fill = base + (1 - base) * full, hot = l3 - i * 2 >= 0; if (l < 0) return null;
          return (
            <div key={i} style={{ position: "absolute", left: (W - BW) / 2, top: i * (BH + gap), width: BW, height: BH, borderRadius: 22, boxSizing: "border-box", background: "rgba(11,15,10,0.88)", border: `6px solid ${INK}`, boxShadow: `0 0 0 3px ${hot ? "rgba(149,255,0,0.9)" : "rgba(244,241,229,0.6)"}, 0 9px 16px rgba(0,0,0,0.55)${hot ? ", 0 0 30px rgba(149,255,0,0.5)" : ""}`, overflow: "hidden", opacity: clamp01(l / 3), transform: `translateX(${(1 - e) * -70}px)` }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.min(1, fill) * 100}%`, background: hot ? BRAND.lime : "rgba(149,255,0,0.42)", borderRadius: 14 }} />
              <div style={{ position: "absolute", left: 26, top: (BH - 12 - fs) / 2 - 2, fontWeight: 900, fontSize: fs, lineHeight: 1, whiteSpace: "nowrap", color: hot ? INK : cur === i ? BRAND.lime : BRAND.white, ...(hot ? {} : stroke(5)) }}>{t}</div>
              <div style={{ position: "absolute", right: 22, top: (BH - 12 - 46) / 2, fontWeight: 900, fontSize: 46, lineHeight: 1, color: hot ? INK : CREAM, opacity: hot ? clamp01((l3 - i * 2 - 4) / 3) : 0 }}>MAX</div>
            </div>
          );
        })}
      </div>
      {el.tail ? <div style={{ marginTop: 12, textAlign: "center", ...SMALL(serif), ...rise(lt) }}>{el.tail}</div> : null}
    </div>
  );
};

/* ───────── stampok: riga piccola (cue 0); a cue 1 la parola sbatte, leggermente storta, e attorno si DISEGNA una cornice arrotondata;
   sull'angolo in alto a destra scatta il bollino con la spunta ───────── */
export const StampOk: React.FC<P<"stampok">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1), fs = fit(el.big, 760, 124), tw = em(el.big) * fs, FW = tw + 84, FH = fs + 44, d = interpolate(l1, [2, 13], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), lb = l1 - 11, eb = pop(lb, fps), ck = interpolate(lb, [2, 8], [0, 1], CL);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: el.hardOut ? 1 : out8(local, durF) }}>
      <div style={{ textAlign: "center", ...SMALL(serif), ...rise(l0) }}>{el.small}</div>
      <div style={{ position: "relative", height: FH, marginTop: 14, transform: "rotate(-3deg)" }}>
        <svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{ position: "absolute", left: (W - FW) / 2, top: 0, overflow: "visible", filter: SH }}>
          <rect x={6} y={6} width={FW - 12} height={FH - 12} rx={26} fill="rgba(11,15,10,0.5)" opacity={clamp01(l1 / 4)} />
          <rect x={6} y={6} width={FW - 12} height={FH - 12} rx={26} fill="none" stroke={INK} strokeWidth={20} pathLength={1} strokeDasharray={`${d} 1`} />
          <rect x={6} y={6} width={FW - 12} height={FH - 12} rx={26} fill="none" stroke={BRAND.lime} strokeWidth={9} pathLength={1} strokeDasharray={`${d} 1`} />
        </svg>
        <div style={{ position: "absolute", left: 0, width: W, top: 20, textAlign: "center", ...BIG(fs, true), ...slam(l1, fps, 0.6) }}>{el.big}</div>
        {lb >= 0 ? (
          <svg width={104} height={104} viewBox="-52 -52 104 104" style={{ position: "absolute", left: (W + FW) / 2 - 62, top: -44, overflow: "visible", filter: SH, transform: `scale(${eb}) rotate(${(1 - eb) * -50 + 6}deg)` }}>
            <circle r={46} fill={BRAND.lime} stroke={INK} strokeWidth={9} />
            <path d="M-22 2 L-6 18 L24 -16" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ck} 1`} />
          </svg>
        ) : null}
      </div>
    </div>
  );
};

/* ───────── forge: prima parola chiara (cue 0) con una linea sottile sotto; a cue 1 sbatte la seconda, lime, e la linea sotto di lei
   si ISPESSISCE a colpi (tre scatti); insieme la riga piccola `small` ───────── */
export const Forge: React.FC<P<"forge">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const l0 = local - cueF(el, 0, fps, 0.2), l1 = local - cueF(el, 1, fps, 1.4), fa = fit(el.a, 860, 84), fb = fit(el.b, 900, 112), LW = Math.min(820, em(el.b) * fb), step = l1 < 4 ? 0 : Math.min(3, Math.floor((l1 - 4) / 6) + 1), ls = l1 - 4 - (step - 1) * 6;
  const th = step === 0 ? 8 : [8, 16, 26, 38][step - 1] + ([16, 26, 38][step - 1] - [8, 16, 26][step - 1]) * pop(ls, fps), lineW = LW * interpolate(l0, [3, 12], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      <div style={{ textAlign: "center", ...BIG(fa, l1 < 0), color: l1 < 0 ? BRAND.lime : BRAND.white, textShadow: EDGE, ...slam(l0, fps, 0.3) }}>{el.a}</div>
      <div style={{ marginTop: 6, textAlign: "center", ...BIG(fb, true), ...slam(l1, fps, 0.6) }}>{el.b}</div>
      <div style={{ position: "relative", height: 40, marginTop: 10, transform: `translateY(${-(fb + 6) * (1 - interpolate(l1, [0, 5], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }))}px)` }}>
        <div style={{ position: "absolute", left: (W - lineW) / 2, top: 20 - th / 2, width: lineW, height: th, borderRadius: th, boxSizing: "border-box", background: l1 >= 4 ? BRAND.lime : CREAM, border: `${Math.min(5, th / 3)}px solid ${INK}`, boxShadow: l1 >= 4 ? "0 0 22px rgba(149,255,0,0.65), 0 6px 10px rgba(0,0,0,0.6)" : "0 6px 10px rgba(0,0,0,0.6)" }} />
      </div>
      {el.small ? <div style={{ marginTop: 6, textAlign: "center", ...SMALL(serif), ...rise(l1 - 3) }}>{el.small}</div> : null}
    </div>
  );
};
