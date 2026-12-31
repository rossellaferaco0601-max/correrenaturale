import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { KIT } from "./Elements57";
import { Box, DarkBg, Hand } from "../avvento/Reel25";
import { Sfx } from "./Elements11";
import { SHORT as T, Subs, Tag, Cross, Meter, POSE, CL, big, rise, sp, c01, soft } from "./Tre";

/* V1 · «3 motivi», versione breve con UN ALTRO MONTAGGIO (Ross 31/12: «la versione breve con un altro tipo di montaggio»).
   Stesso taglio della versione breve (stessa voce, stessi tempi: `SHORT` di Tre.tsx), ma niente cartoncini su carta:
   · video SEMPRE a tutto schermo; la voce di Daniele sopra riprese VERE di lui che corre (pista di spalle, piedi da vicino, profilo,
     drone, i due modi di respirare); l'autoscatto che parla resta solo nella frase di apertura e in quella centrale;
   · ogni motivo si apre con il numero grande e il titolo nel terzo basso; in alto tre trattini dicono a che motivo siamo;
   · parole grandi a tempo, barre che si scaricano, segni agganciati al corpo (cerchi sui piedi, linee sulle gambe);
   · apertura e invito finale sul verde scuro del brand kit (l'apertura si apre in due come una porta).
   Stacchi netti fra le inquadrature. Le riprese di copertura non hanno volti (di spalle, piedi, dall'alto); nei due respiri e
   nell'autoscatto le scritte stanno sotto il mento. Sottotitoli sempre nello stesso punto (y 1512-1612). */
const SAIRA = "'Saira Condensed', sans-serif", BARLOW = "'Barlow', sans-serif";
const A = T.A, TALK = T.talk, CTA = T.ctaAt;
const SHADOW = "0 4px 20px rgba(0,0,0,0.6)";
const W = (size: number, color = "#fff"): React.CSSProperties => ({ ...big(size, color), textShadow: SHADOW });
/** parola che «atterra»: da grande e sfocata a ferma */
const slam = (f: number, at: number): React.CSSProperties => {
  const e = sp(f, at, 12, 190, 0.6);
  return { opacity: c01(e * 2.2), transform: `scale(${1.5 - 0.5 * e})`, filter: `blur(${(1 - c01(e * 1.4)) * 10}px)`, transformOrigin: "0 60%" };
};

/* ---------- inquadrature: [inizio, fine) in fotogrammi del reel ---------- */
const S = {
  c1: [A(7.65), A(28.47)], fiat1: [A(28.47), A(31.27)], calm1: [A(31.27), A(33.66)],
  c2: [A(38.39), A(45.97)], piedi: [A(45.97), A(55.1)], zoom: [A(55.1), A(72.61)], prof: [A(72.61), A(84.29)],
  c3: [A(84.29), A(113.11)], fiat2: [A(113.11), A(116.37)], calm2: [A(116.37), A(118.41)], alto: [A(118.41), T.frames],
} as const;
const on = (f: number, s: readonly number[]) => f >= s[0] && f < s[1];
const selfie = (f: number) => f < S.c1[0] + 1 || (f >= S.calm1[1] - 1 && f < S.c2[0] + 1);

const Shot: React.FC<{ f: number; s: readonly number[]; src: string; from?: number; push?: number; dy?: number; scale?: number; origin?: string }> = ({ f, s, src, from = 0, push = 0.05, dy = 0, scale = 1, origin = "50% 50%" }) => {
  if (!on(f, s)) return null;
  const z = scale * (1 + (push * (f - s[0])) / Math.max(1, s[1] - s[0]));
  return (
    <Sequence from={s[0]} durationInFrames={s[1] - s[0]} layout="none">
      <AbsoluteFill style={{ background: KIT.deep, overflow: "hidden" }}>
        <OffthreadVideo src={staticFile(src)} muted startFrom={from} style={{ position: "absolute", left: 0, top: dy, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: origin }} />
      </AbsoluteFill>
    </Sequence>
  );
};

/* ---------- motivo: numero grande + titolo nel terzo basso ---------- */
const Chapter: React.FC<{ f: number; s: readonly number[]; n: string; l1: string; a1: number; l2: string; a2: number; note?: string; an?: number; size?: number }> = ({ f, s, n, l1, a1, l2, a2, note, an = 0, size = 100 }) => {
  if (!on(f, s)) return null;
  const e = sp(f, s[0] + 2, 10, 150, 0.8);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 960, width: 1080, height: 760, background: "radial-gradient(ellipse at 42% 52%, rgba(10,26,5,0.72) 0%, rgba(10,26,5,0.42) 45%, rgba(10,26,5,0) 72%)" }} />
      <div style={{ position: "absolute", left: 54, top: 1090, width: 230, textAlign: "center", opacity: c01(e * 2) }}>
        <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 400, lineHeight: "340px", color: KIT.mint, textShadow: "0 12px 40px rgba(0,0,0,0.55)", transform: `scale(${2.2 - 1.2 * e}) rotate(${(1 - e) * -16 - 3}deg)` }}>{n}</div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 1052, opacity: c01(sp(f, s[0] + 8) * 2) }}><Hand size={72} color="#fff" rot={-5}>motivo</Hand></div>
      {note ? <div style={{ position: "absolute", left: 318, top: 1086, ...rise(sp(f, an)) }}><Hand size={66} color={KIT.mint} rot={-2}>{note}</Hand></div> : null}
      <div style={{ position: "absolute", left: 310, top: note ? 1176 : 1150 }}>
        <div style={{ ...W(size), ...slam(f, a1) }}>{l1}</div>
        <div style={{ marginTop: 12, opacity: c01(sp(f, a2) * 2) }}><Box size={size} rot={-1.5} k={0.7 + 0.3 * sp(f, a2, 10, 170, 0.6)}>{l2}</Box></div>
      </div>
    </>
  );
};

/* ---------- parole chiave sotto il mento (autoscatto e i due respiri): centrate, y 1388 ---------- */
const KEYS: { a: number; b: number; t: string; kind: "mint" | "green" | "ink"; size?: number }[] = [
  { a: A(1.96), b: A(5.45), t: "3 motivi", kind: "mint", size: 110 }, { a: A(5.64), b: S.c1[0] - 2, t: "a casa distrutto", kind: "ink" },
  { a: A(29.2), b: S.fiat1[1] - 2, t: "massacrato", kind: "ink", size: 110 },
  { a: A(31.6), b: S.calm1[1] - 2, t: "fatto bene", kind: "mint", size: 110 },
  { a: A(34.54), b: A(36.5), t: "farti bene", kind: "mint" }, { a: A(36.66), b: S.c2[0] - 2, t: "non distrutto", kind: "ink" },
  { a: A(113.74), b: S.fiat2[1] - 2, t: "fiatone", kind: "ink", size: 130 },
];
const Key: React.FC<{ f: number }> = ({ f }) => {
  const it = KEYS.find((x) => f >= x.a && f <= x.b);
  if (!it) return null;
  const size = it.size ?? 92;
  const e = sp(f, it.a, 10, 170, 0.6), o = interpolate(f, [it.b - 4, it.b], [1, 0], CL);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1388 - (size - 92), textAlign: "center", opacity: o * c01(e * 2) }}>
      {it.kind === "ink" ? <Tag size={size} rot={-1.5} k={0.75 + 0.25 * e}>{it.t}</Tag> : <Box size={size} green={it.kind === "green"} k={0.75 + 0.25 * e}>{it.t}</Box>}
    </div>
  );
};

/* ---------- i piedi da vicino: titolo enorme + le tre cose che nessuno fa ---------- */
const Piedi: React.FC<{ f: number }> = ({ f }) => {
  if (!on(f, S.piedi)) return null;
  const e = sp(f, A(46.12), 9, 170, 0.7);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1000, background: "linear-gradient(180deg, rgba(10,26,5,0.62) 0%, rgba(10,26,5,0.42) 62%, rgba(10,26,5,0) 100%)" }} />
      <div style={{ position: "absolute", left: 70, top: 262, ...W(270), lineHeight: 0.95, opacity: c01(e * 2), transform: `scale(${1.5 - 0.5 * e})`, transformOrigin: "0 50%" }}>i piedi</div>
      <div style={{ position: "absolute", left: 76, top: 520, width: 520 * c01(sp(f, A(46.5), 16, 120, 0.8)), height: 14, background: KIT.mint, transform: "rotate(-1.5deg)", boxShadow: SHADOW }} />
      <div style={{ position: "absolute", left: 76, top: 566 }}>
        {([["cura", 50.38], ["allenamento", 52.2], ["manutenzione", 53.78]] as [string, number][]).map(([t, s], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: i ? 14 : 0, ...rise(sp(f, A(s))) }}>
            <Cross k={sp(f, A(s + 0.15))} color={KIT.mint} size={64} />
            <div style={W(92)}>{t}</div>
          </div>
        ))}
      </div>
    </>
  );
};

/* ---------- Daniele VERO di profilo (forma/t1.mp4 + punti del corpo): ingrandito sui piedi, poi intero ---------- */
const pose = (l: number, off = 0) => POSE[Math.min(123, off + Math.floor((l * 25) / 30))];
const avg = (l: number, off: number, key: "cx" | "g") => { let s = 0, n = 0; for (let d = -8; d <= 8; d += 2) { s += (pose(Math.max(0, l + d), off) as unknown as Record<string, number>)[key]; n++; } return s / n; };
const Zoom: React.FC<{ f: number }> = ({ f }) => {
  if (!on(f, S.zoom)) return null;
  const l = f - S.zoom[0], Z = 1.85 + 0.1 * (l / (S.zoom[1] - S.zoom[0]));
  const left = Math.max(1080 - 1080 * Z, Math.min(0, 540 - avg(l, 0, "cx") * Z)), top = Math.max(1920 - 1920 * Z, Math.min(0, 1010 - (avg(l, 0, "g") - 110) * Z));
  const p = pose(l).p, P = (i: number) => [left + p[i][0] * Z, top + p[i][1] * Z];
  const foot = (a: number, b: number, c: number) => [(P(a)[0] + P(b)[0] + P(c)[0]) / 3, (P(a)[1] + P(b)[1] + P(c)[1]) / 3];
  const mk = sp(f, S.zoom[0] + 6, 11, 170, 0.6), pulse = 1 + 0.07 * Math.sin((f / 30) * Math.PI * 2.4);
  return (
    <>
      <Sequence from={S.zoom[0]} durationInFrames={S.zoom[1] - S.zoom[0]} layout="none">
        <AbsoluteFill style={{ background: KIT.deep, overflow: "hidden" }}>
          <OffthreadVideo src={staticFile("forma/t1.mp4")} muted style={{ position: "absolute", left, top, width: 1080 * Z, height: 1920 * Z, maxWidth: "none" }} />
        </AbsoluteFill>
      </Sequence>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[foot(15, 17, 19), foot(16, 20, 22)].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={92 * (0.4 + 0.6 * mk) * pulse} fill="rgba(212,255,186,0.14)" stroke={KIT.mint} strokeWidth={9} opacity={c01(mk * 2)} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, background: "linear-gradient(180deg, rgba(10,26,5,0.7) 0%, rgba(10,26,5,0.5) 62%, rgba(10,26,5,0) 100%)" }} />
      <div style={{ position: "absolute", left: 70, top: 262, display: "flex", alignItems: "baseline", gap: 24, ...rise(sp(f, S.zoom[0] + 3)) }}><div style={W(150)}>piedi</div><Hand size={96} color={KIT.mint} rot={-3}>poco…</Hand></div>
      <div style={{ position: "absolute", left: 70, top: 440 }}>
        {([["elastici", 57.4], ["mobili", 58.94], ["forti", 59.56]] as [string, number][]).map(([t, s], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, marginTop: i ? 16 : 0, ...rise(sp(f, S.zoom[0] + 14 + i * 12)) }}>
            <div style={{ ...W(96), width: 360 }}>{t}</div>
            <Meter f={f} at={A(s)} w={500} tone="dark" />
          </div>
        ))}
      </div>
    </>
  );
};
const Profilo: React.FC<{ f: number }> = ({ f }) => {
  if (!on(f, S.prof)) return null;
  const l = f - S.prof[0], OFF = 6, p = pose(l, OFF).p;
  const d = c01(soft(f, S.prof[0] + 8));
  const mid = (a: number, b: number) => [(p[a][0] + p[b][0]) / 2, (p[a][1] + p[b][1]) / 2];
  const line = (pts: number[][], key: string) => <polyline key={key} points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={KIT.mint} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />;
  const a = A(76.08);
  return (
    <>
      <Sequence from={S.prof[0]} durationInFrames={S.prof[1] - S.prof[0]} layout="none">
        <AbsoluteFill style={{ background: KIT.deep }}><OffthreadVideo src={staticFile("forma/t1.mp4")} muted startFrom={Math.round((OFF * 30) / 25)} style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
      </Sequence>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.45))" }}>
        {line([mid(5, 6), mid(11, 12)], "s")}
        {line([p[11], p[13], p[15]], "a")}
        {line([p[12], p[14], p[16]], "b")}
        {[mid(11, 12), p[13], p[14], p[15], p[16]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={15 * d} fill="#fff" stroke={KIT.mint} strokeWidth={6} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 640, background: "linear-gradient(180deg, rgba(10,26,5,0.6) 0%, rgba(10,26,5,0.35) 60%, rgba(10,26,5,0) 100%)" }} />
      <div style={{ position: "absolute", left: 70, top: 286, ...W(76), ...slam(f, A(73.46)) }}>un corpo che possa correre</div>
      <div style={{ position: "absolute", left: 70, top: 400, opacity: c01(sp(f, a) * 2) }}><Box size={112} rot={-1.5} k={0.7 + 0.3 * sp(f, a, 10, 170, 0.6)}>senza farsi male</Box></div>
    </>
  );
};

/* ---------- chiusura dall'alto: le tre parole della corsa che fa bene ---------- */
const Alto: React.FC<{ f: number }> = ({ f }) => {
  if (!on(f, S.alto)) return null;
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1000, background: "linear-gradient(180deg, rgba(10,26,5,0.6) 0%, rgba(10,26,5,0.4) 62%, rgba(10,26,5,0) 100%)" }} />
      <div style={{ position: "absolute", left: 70, top: 270, ...rise(sp(f, S.alto[0] + 2)) }}><Hand size={84} color="#fff" rot={-3}>una bella corsa…</Hand></div>
      <div style={{ position: "absolute", left: 70, top: 400 }}>
        {([["lenta", 119.12, false], ["che rigenera", 120.7, true], ["aerobica", 122.94, false]] as [string, number, boolean][]).map(([t, s, g], i) => (
          <div key={i} style={{ marginTop: i ? 22 : 0, opacity: c01(sp(f, A(s)) * 2) }}><Box size={128} green={g} rot={i % 2 ? 1.5 : -1.5} k={0.7 + 0.3 * sp(f, A(s), 10, 170, 0.6)}>{t}</Box></div>
        ))}
      </div>
    </>
  );
};

/* ---------- in alto: a che motivo siamo ---------- */
const Steps: React.FC<{ f: number }> = ({ f }) => {
  if (f < S.c1[0] || f >= CTA || selfie(f) || on(f, S.fiat1) || on(f, S.calm1) || on(f, S.fiat2) || on(f, S.calm2)) return null;   // mai sopra un volto in primo piano
  const cur = f >= S.c3[0] ? 2 : f >= S.c2[0] ? 1 : 0;
  const starts = [S.c1[0], S.c2[0], S.c3[0]], ends = [S.c2[0], S.c3[0], CTA];
  return (
    <div style={{ position: "absolute", left: 70, top: 232, width: 940, display: "flex", gap: 16, }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ flex: 1, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.32)", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.35)" }}>
          <div style={{ width: `${(i < cur ? 1 : i === cur ? c01((f - starts[i]) / (ends[i] - starts[i])) : 0) * 100}%`, height: "100%", background: KIT.mint }} />
        </div>
      ))}
    </div>
  );
};

/* ---------- apertura sul verde scuro: i due respiri affiancati, poi si apre in due ---------- */
const HookHalf: React.FC<{ f: number }> = ({ f }) => {
  const card = (left: number, rot: number, src: string, from: number, label: React.ReactNode, at: number) => {
    const e = sp(f, from === 0 ? -6 : -3, 14, 160, 0.7);
    return (
      <>
        <div style={{ position: "absolute", left, top: 590, width: 440, height: 782, transform: `translateX(${(1 - e) * (rot < 0 ? -220 : 220)}px) rotate(${rot}deg)`, borderRadius: 26, border: "8px solid #fff", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 22px 50px rgba(0,0,0,0.55)", background: "#000" }}>
          <OffthreadVideo src={staticFile(src)} muted style={{ width: 424, height: 754, display: "block" }} />
        </div>
        <div style={{ position: "absolute", left: left - 30, width: 500, top: 1400, textAlign: "center", opacity: c01(sp(f, at) * 2) }}>{label}</div>
      </>
    );
  };
  return (
    <AbsoluteFill style={{ width: 1080 }}>
      <DarkBg />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 246, textAlign: "center" }}>
        <div style={{ ...big(160, "#fff"), textShadow: SHADOW }}>2 modi di</div>
        <div style={{ marginTop: 4 }}><Box size={112} k={1 + 0.03 * Math.max(0, Math.sin(((f - 30) / 30) * Math.PI * 1.4))}>approcciare la corsa</Box></div>
      </div>
      {card(52, -2, "respiro/calmo.mp4", 0, <Box size={80} rot={-2} k={0.7 + 0.3 * sp(f, 16)}>ti rigenera</Box>, 16)}
      {card(506, 2, "respiro/fiatone.mp4", 1, <Tag size={80} rot={2} k={0.7 + 0.3 * sp(f, 30)}>ti distrugge</Tag>, 30)}
    </AbsoluteFill>
  );
};
const Hook: React.FC<{ f: number }> = ({ f }) => {
  if (f > TALK + 18) return null;
  const out = interpolate(f, [TALK - 4, TALK + 14], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.3, 1) });
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden", transform: `translateX(${-out * 560}px)`, boxShadow: out > 0 ? "20px 0 50px rgba(0,0,0,0.5)" : "none" }}><HookHalf f={f} /></div>
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden", transform: `translateX(${out * 560}px)`, boxShadow: out > 0 ? "-20px 0 50px rgba(0,0,0,0.5)" : "none" }}><div style={{ position: "absolute", left: -540, top: 0, width: 1080, height: 1920 }}><HookHalf f={f} /></div></div>
    </>
  );
};

/* ---------- invito finale sul verde scuro ---------- */
const Cta: React.FC<{ f: number }> = ({ f }) => {
  const l = (f - CTA) * T.ctaK;
  if (l < 0) return null;
  const up = interpolate(l, [0, 22], [0, 1], { ...CL, easing: Easing.bezier(0.3, 0, 0.12, 1) });
  const tap = l > 150 ? 1 - 0.06 * Math.max(0, 1 - Math.abs(l - 156) / 6) : 1;
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - up) * 1920}px)`, boxShadow: "0 -30px 60px rgba(0,0,0,0.6)" }}>
      <DarkBg />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 330, textAlign: "center" }}>
        <div style={{ display: "inline-block", ...rise(sp(l, 16)) }}><Hand size={76} color={KIT.mint} rot={-3}>e tu?</Hand></div>
        <div style={{ ...big(128, "#fff"), marginTop: 26, ...rise(sp(l, 24)) }}>vuoi tornare a casa</div>
        <div style={{ marginTop: 8, ...rise(sp(l, 34), 0) }}><Box size={150} k={0.7 + 0.3 * sp(l, 34)}>rigenerato?</Box></div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 22, marginTop: 110, ...rise(sp(l, 58)) }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 104, lineHeight: 1, color: "#fff" }}>Commenta</div>
          <Box size={118} rot={-2} k={(0.7 + 0.3 * sp(l, 64)) * tap}>percorso</Box>
        </div>
        <div style={{ marginTop: 46, fontFamily: BARLOW, fontStyle: "italic", fontWeight: 600, fontSize: 64, lineHeight: "78px", color: "#fff", ...rise(sp(l, 80)) }}>
          <div>ti mandiamo tutte le info sul</div>
          <div style={{ color: KIT.mint }}>coaching personalizzato</div>
        </div>
      </div>
      <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: 370, top: 1330, width: 340, opacity: c01(sp(l, 96) * 2) }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1520, textAlign: "center", fontFamily: BARLOW, fontWeight: 600, fontSize: 64, color: KIT.mint, opacity: c01(sp(l, 104) * 2) }}>@correrenaturale</div>
    </AbsoluteFill>
  );
};

const SFX = [
  { frame: TALK - 6, file: "whoosh", vol: 0.08 },
  { frame: S.c1[0], file: "pop", vol: 0.08 }, { frame: A(29.2), file: "impatto", vol: 0.06 },
  { frame: S.c2[0], file: "pop", vol: 0.08 }, { frame: A(46.12), file: "swish", vol: 0.07 },
  { frame: S.c3[0], file: "pop", vol: 0.08 }, { frame: A(113.74), file: "scatto", vol: 0.07 },
  { frame: CTA, file: "whoosh", vol: 0.07 }, { frame: CTA + Math.round(152 / T.ctaK), file: "click", vol: 0.3 },
];

export const TreCine: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: KIT.deep }}>
      {/* l'autoscatto che parla: solo dove non c'è una ripresa di copertura */}
      {selfie(f) ? <Sequence from={TALK} layout="none"><OffthreadVideo src={staticFile(T.video)} muted style={{ width: 1080, height: 1920 }} /></Sequence> : null}
      <Shot f={f} s={S.c1} src="respiro/cine/c1.mp4" />
      <Shot f={f} s={S.fiat1} src="respiro/fiatone.mp4" from={30} push={0} />
      <Shot f={f} s={S.calm1} src="respiro/calmo.mp4" from={60} push={0} />
      <Shot f={f} s={S.c2} src="respiro/cine/c2.mp4" />
      <Shot f={f} s={S.piedi} src="respiro/cine/piedi.mp4" dy={-250} push={0.04} origin="50% 78%" />
      <Zoom f={f} />
      <Profilo f={f} />
      <Shot f={f} s={S.c3} src="respiro/cine/c3.mp4" scale={1.15} origin="50% 100%" push={0.03} />
      <Shot f={f} s={S.fiat2} src="respiro/fiatone.mp4" from={20} push={0} />{/* da 6,3 s in poi nello spezzone passa un'altra persona: non si usa */}
      <Shot f={f} s={S.calm2} src="respiro/calmo.mp4" from={165} push={0} />
      <Shot f={f} s={S.alto} src="respiro/cine/alto.mp4" push={0.08} />
      {/* piede scuro: stacca i sottotitoli e copre il fondo delle riprese spostate in alto */}
      {f >= TALK ? <div style={{ position: "absolute", left: 0, top: 1280, width: 1080, height: 640, background: "linear-gradient(180deg, rgba(10,26,5,0) 0%, rgba(10,26,5,0.55) 38%, rgba(10,26,5,0.96) 62%, rgba(10,26,5,1) 100%)" }} /> : null}
      <Chapter f={f} s={S.c1} n="1" l1="non sai" a1={A(9.86)} l2="correre bene" a2={A(10.7)} size={112} />
      <Chapter f={f} s={S.c2} n="2" l1="non hai costruito" a1={A(41.78)} l2="un corpo da corsa" a2={A(42.88)} size={88} />
      <Chapter f={f} s={S.c3} n="3" l1="non sapersi" a1={A(87.3)} l2="allenare" a2={A(88.1)} note="solo come terzo…" an={A(85.66)} size={112} />
      <Piedi f={f} />
      <Alto f={f} />
      {on(f, S.calm2) ? <div style={{ position: "absolute", left: 0, width: 1080, top: 1372, display: "flex", justifyContent: "center", ...rise(sp(f, S.calm2[0] + 3)) }}><Hand size={92} color="#fff" rot={-3}>una bella corsa</Hand></div> : null}
      {f >= TALK && f < CTA ? <Key f={f} /> : null}
      <Steps f={f} />
      <Hook f={f} />
      {f >= TALK + 6 ? <Subs f={f} T={T} /> : null}
      <Cta f={f} />
      <Sequence from={0} durationInFrames={TALK + 10} layout="none"><Audio src={staticFile("respiro/fiatone.m4a")} volume={(fr) => interpolate(fr, [0, 8, TALK - 12, TALK + 6], [0, 1, 1, 0], CL)} /></Sequence>
      <Sequence from={TALK} layout="none"><Audio src={staticFile(T.voice)} volume={(fr) => interpolate(fr, [CTA - TALK - 10, CTA - TALK + 6], [1, 0], CL)} /></Sequence>
      <Sfx list={SFX} />
    </AbsoluteFill>
  );
};
