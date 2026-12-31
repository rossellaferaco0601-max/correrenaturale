import React from "react";
import { AbsoluteFill, Audio, Img, Loop, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing } from "remotion";
import { KIT } from "./Elements57";
import { Box, DarkBg, Hand, PaperBg, Tape } from "../avvento/Reel25";
import { paginate } from "./Captions";
import { Sfx } from "./Elements11";
import type { RWord } from "./timeline";
import raw from "./wordsV1.json";
import poseT1 from "./poses/forma_t1.json";
import breve from "./treBreve.json";

/* V1 · «3 motivi per cui torni a casa distrutto» (Ross 30/12: tre video dal telefono di Daniele, «usa la nuova grafica, effetti e
   animazioni, deve essere spettacolare»; Daniele: «un hook dove i due modi diversi di respirare erano uno a fianco all'altro con scritto
   2 modi di approcciare la corsa e poi subito il video»).
   IL PROBLEMA DI QUESTI VIDEO: sono autoscatti in corsa, il viso occupa più di metà schermo (mento tra 0,57 e 0,73 dell'altezza): sopra
   il video non c'è posto per le grafiche senza coprire il volto. Soluzione: DUE IMPAGINAZIONI che si alternano con un movimento solo.
   · TUTTO SCHERMO nei passaggi di collegamento: sottotitoli sul petto e al massimo una parola chiave nel riquadro, sotto il mento;
   · RIQUADRO a ogni motivo: il video si rimpicciolisce in un cartoncino in alto a sinistra (si vede il 78% alto: tutto il viso),
     a destra il numero del motivo oppure un secondo video VERO (Daniele di profilo con il segno agganciato a piedi, caviglie e anche;
     i due modi di respirare dell'apertura), sotto la «lavagna» con le animazioni, in fondo i sottotitoli.
   Tutte le scritte sono parole di Daniele in questo video. Niente musica; pochi suoni bassi, uno per grafica. Volto sempre libero.
   Tempi: `A(s)` = fotogramma del reel per il secondo `s` del video originale (parole allineate con cn_align.py in wordsV1.json). */
const SAIRA = "'Saira Condensed', sans-serif", BARLOW = "'Barlow', sans-serif";
export const FPS = 30, T0 = 0.45, CTA_F = 240;
export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const sp = (f: number, at: number, damping = 13, stiffness = 150, mass = 0.7) => spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass } });
export const c01 = (v: number) => Math.min(1, Math.max(0, v));
/** finestra di una scena: `e` = entrata a molla (0→1), `o` = opacità (con uscita in 7 fotogrammi) */
const win = (f: number, a: number, b: number) => (f < a || f > b + 7 || b - a < 12 ? null : { e: sp(f, a), o: Math.min(c01((f - a) / 4), interpolate(f, [b, b + 7], [1, 0], CL)), l: f - a });
export const big = (size: number, color: string): React.CSSProperties => ({ fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1.04, color, textTransform: "uppercase", whiteSpace: "nowrap" });
export const rise = (e: number, dy = 34): React.CSSProperties => ({ opacity: c01(e * 1.7), transform: `translateY(${(1 - e) * dy}px)` });

/* ---------- linea del tempo di una versione ----------
   Versione intera: il discorso è tutto (talk.mp4 parte a T0). Versione BREVE (sotto il minuto, Ross 30/12): solo i pezzi di
   treBreve.json (scripts/tre_breve.py); `A(s)` porta ogni secondo del video originale al suo fotogramma nel reel (un momento
   tagliato cade sull'inizio del pezzo successivo: le scene tagliate diventano lunghe zero e spariscono), `kept(s)` dice se c'è. */
type Tone = "paper" | "dark";
type Cap = { text: string; startMs: number; endMs: number };
const mkTL = (o: { breve: boolean; talk: number; segs?: number[][]; end?: number; ctaK: number; video: string; voice: string }) => {
  const segs = o.segs;
  const cut = (s: number) => {
    if (!segs) return (s - T0) * FPS;
    const n = s * FPS;
    let acc = 0;
    for (const [a, b] of segs) { if (n < a) return acc; if (n < b) return acc + (n - a); acc += b - a; }
    return acc;
  };
  const A = (s: number) => o.talk + Math.round(cut(s));
  const kept = (s: number) => !segs || segs.some(([a, b]) => s * FPS >= a && s * FPS < b);
  const B = o.breve;
  const ctaAt = B ? o.talk + (breve as { speech: number }).speech + 14 : A(o.end ?? 0);
  const words: RWord[] = [];
  (raw as Cap[]).forEach((w) => {
    if (!kept((w.startMs + w.endMs) / 2000)) return;
    const t = w.text.trim();
    if (t.startsWith("'") && words.length) { words[words.length - 1].text += t; words[words.length - 1].end = A(w.endMs / 1000); return; }
    words.push({ text: t === "rigeneri" ? "rigeneri," : t, start: A(w.startMs / 1000), end: Math.max(A(w.startMs / 1000) + 1, A(w.endMs / 1000)) });
  });
  const cards: { a: number; b: number; tone: Tone; word: string }[] = [
    { a: A(7.5), b: A(33.55), tone: "paper", word: "correre bene" },
    { a: A(38.3), b: A(72.7), tone: "dark", word: "" },
    { a: A(84.2), b: B ? 1e7 : A(123.9), tone: "paper", word: "allenarsi" },
    ...(B ? [] : [{ a: A(129.75), b: A(140.4), tone: "dark" as Tone, word: "" }]),
  ];
  const sfx = [
    { frame: o.talk - 6, file: "whoosh", vol: 0.08 },                 // la carta dell'apertura che si sfila
    ...([[7.8, "pop", 0.08], [24.24, "tick", 0.07], [29.68, "impatto", 0.06], [38.54, "pop", 0.08], [46.0, "swish", 0.07], [64.4, "blip", 0.07],
      [84.44, "pop", 0.08], [100.8, "zip", 0.06], [113.74, "scatto", 0.07], [130.6, "tick", 0.07]] as [number, string, number][])
      .filter(([t]) => kept(t)).map(([t, file, vol]) => ({ frame: A(t), file, vol })),
    { frame: ctaAt, file: "whoosh", vol: 0.07 }, { frame: ctaAt + Math.round(152 / o.ctaK), file: "click", vol: 0.3 },
  ];
  return { B, talk: o.talk, A, kept, ctaAt, ctaK: o.ctaK, frames: ctaAt + Math.round(CTA_F / o.ctaK), video: o.video, voice: o.voice, pages: paginate(words, 3, 22), cards, sfx };
};
export type TL = ReturnType<typeof mkTL>;
const LONG = mkTL({ breve: false, talk: 92, end: 143.1, ctaK: 1, video: "respiro/talk.mp4", voice: "respiro/voce.m4a" });   // il discorso parte a 92 fotogrammi
export const SHORT = mkTL({ breve: true, talk: 75, segs: (breve as { segs: number[][] }).segs, ctaK: 1.6, video: "respiro/talk_breve.mp4", voice: "respiro/voce_breve.m4a" });
export const TRE = { FPS, FRAMES: LONG.frames, FRAMES_BREVE: SHORT.frames, TALK: LONG.talk, COVER_SRC: 4172 };

/* ---------- sottotitoli ---------- */
export const Subs: React.FC<{ f: number; T: TL }> = ({ f, T }) => {
  if (f >= T.ctaAt) return null;
  const page = T.pages.find((p) => f >= p.start && f < p.end);
  if (!page) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1512, height: 100, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 16, background: "rgba(24,31,34,0.86)", borderRadius: 18, padding: "10px 28px 14px", boxShadow: "0 6px 22px rgba(0,0,0,0.35)", ...big(64, "#fff") }}>
        {page.words.map((w, i) => <span key={i} style={{ color: f >= w.start && f < w.end ? KIT.mint : "#fff" }}>{w.text}</span>)}
      </div>
    </div>
  );
};

/* ---------- le due impaginazioni ---------- */
export const soft = (f: number, at: number) => spring({ frame: f - at, fps: FPS, config: { damping: 17, stiffness: 120, mass: 0.85 } });
const cardK = (f: number, T: TL) => c01(T.cards.reduce((s, c) => s + soft(f, c.a) - soft(f, c.b), 0));
const cardNow = (f: number, T: TL) => T.cards.findIndex((c) => f >= c.a - 6 && f <= c.b + 30);

/* ---------- segni ---------- */
export const Tag: React.FC<{ children: React.ReactNode; size: number; rot?: number; k?: number }> = ({ children, size, rot = 1.5, k = 1 }) => (
  <span style={{ display: "inline-block", background: KIT.ink, color: "#fff", fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.02}px ${size * 0.22}px ${size * 0.1}px`, border: "4px solid rgba(255,255,255,0.92)", textTransform: "uppercase", transform: `rotate(${rot}deg) scale(${k})`, boxShadow: "0 8px 20px rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{children}</span>
);
export const Cross: React.FC<{ k: number; color: string; size?: number }> = ({ k, color, size = 62 }) => (
  <svg width={size} height={size} viewBox="0 0 70 70" style={{ flex: "0 0 auto", overflow: "visible" }}>
    <path d="M10 10 C 26 26, 44 46, 60 62" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c01(k * 2)} />
    <path d="M60 8 C 44 28, 26 46, 10 62" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c01(k * 2 - 1)} />
  </svg>
);
/** barra che si scarica: piena finché non arriva la parola, poi scende a `low` */
export const Meter: React.FC<{ f: number; at: number; w: number; low?: number; tone: Tone }> = ({ f, at, w, low = 0.16, tone }) => {
  const lvl = 1 - (1 - low) * c01(soft(f, at));
  return (
    <div style={{ width: w, height: 46, borderRadius: 23, border: `5px solid ${tone === "dark" ? "#fff" : KIT.ink}`, boxSizing: "border-box", overflow: "hidden", background: tone === "dark" ? "rgba(255,255,255,0.08)" : "rgba(24,31,34,0.06)" }}>
      <div style={{ width: `${lvl * 100}%`, height: "100%", background: tone === "dark" ? KIT.mint : KIT.green, borderRadius: 18 }} />
    </div>
  );
};
/** indicatore a semicerchio: zona verde = aerobico, zona scura = oltre; `v` da 0 a 1 */
const Gauge: React.FC<{ v: number }> = ({ v }) => {
  const R = 170, cx = 200, cy = 200, ang = Math.PI * (1 - c01(v));
  const pt = (a: number, r: number) => `${cx + Math.cos(a) * r} ${cy - Math.sin(a) * r}`;
  const arc = (a0: number, a1: number) => `M ${pt(a0, R)} A ${R} ${R} 0 0 1 ${pt(a1, R)}`;
  return (
    <svg width={400} height={230} viewBox="0 0 400 230" style={{ overflow: "visible" }}>
      <path d={arc(Math.PI, Math.PI * 0.42)} fill="none" stroke={KIT.green} strokeWidth={40} />
      <path d={arc(Math.PI * 0.42, 0)} fill="none" stroke={KIT.ink} strokeWidth={40} />
      <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * 150} y2={cy - Math.sin(ang) * 150} stroke={KIT.ink} strokeWidth={14} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={24} fill={KIT.ink} />
      <circle cx={cx} cy={cy} r={9} fill={KIT.paper} />
    </svg>
  );
};

/* ---------- colonna di destra: numero del motivo, corridore di profilo, i due respiri ---------- */
const COL = { x: 640, y: 236, w: 400, h: 776 };
const Numeral: React.FC<{ f: number; at: number; n: string; tone: Tone; label?: string }> = ({ f, at, n, tone, label = "motivo" }) => {
  const e = sp(f, at, 10, 140, 0.8);
  const col = tone === "dark" ? KIT.mint : KIT.green;
  return (
    <div style={{ position: "absolute", left: COL.x, top: COL.y, width: COL.w, height: COL.h, textAlign: "center", opacity: c01(e * 2) }}>
      <div style={{ display: "inline-block", marginTop: 46, marginLeft: -60 }}><Hand size={80} color={tone === "dark" ? "#fff" : KIT.ink} rot={-6}>{label}</Hand></div>
      <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 620, lineHeight: "560px", color: col, transform: `scale(${2.1 - 1.1 * e}) rotate(${(1 - e) * -14 - 3}deg)`, textShadow: tone === "dark" ? "0 14px 40px rgba(0,0,0,0.45)" : "0 10px 0 rgba(24,31,34,0.12)" }}>{n}</div>
    </div>
  );
};
type PF = { p: number[][]; cx: number };
export const POSE = (poseT1 as unknown as { frames: PF[] }).frames;
const RUN_LOOP = 126, RS = 0.826, RY = 572;                  // 105 fotogrammi a 25/s = sei appoggi: il ciclo si richiude sullo stesso piede
type Mark = "piedi" | "caviglia" | "anche" | "gambe";
/** Daniele VERO di profilo (public/forma/t1.mp4, pista): il ritaglio lo segue, il segno è agganciato ai punti del corpo */
const Runner: React.FC<{ f: number; at: number; marks: { at: number; kind: Mark }[] }> = ({ f, at, marks }) => {
  const l = f - at;
  if (l < 0) return null;
  const flip = sp(f, at, 14, 150, 0.7);
  const pf = POSE[Math.min(POSE.length - 1, Math.floor(((l % RUN_LOOP) * 25) / 30))];
  const X0 = pf.cx - 232;
  const P = (i: number) => [(pf.p[i][0] - X0) * RS, (pf.p[i][1] - RY) * RS];
  const cur = [...marks].reverse().find((m) => f >= m.at);
  const mk = cur ? sp(f, cur.at, 11, 170, 0.6) : 0;
  const pulse = 1 + 0.08 * Math.sin((f / 30) * Math.PI * 2.4);
  const ring = (pt: number[], r: number, key: string) => <circle key={key} cx={pt[0]} cy={pt[1]} r={r * (0.4 + 0.6 * mk) * pulse} fill="rgba(212,255,186,0.16)" stroke={KIT.mint} strokeWidth={8} opacity={c01(mk * 2)} />;
  const leg = (h: number, k: number, a: number, key: string) => <polyline key={key} points={`${P(h).join(",")} ${P(k).join(",")} ${P(a).join(",")}`} fill="none" stroke={KIT.mint} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c01(mk)} />;
  const hip = [(P(11)[0] + P(12)[0]) / 2, (P(11)[1] + P(12)[1]) / 2];
  return (
    <div style={{ position: "absolute", left: COL.x, top: COL.y, width: COL.w, height: COL.h, transform: `rotate(2deg) scaleX(${flip})`, borderRadius: 26, border: "8px solid #fff", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 20px 46px rgba(0,0,0,0.55)", background: "#000" }}>
      <Sequence from={at} layout="none">
        <Loop durationInFrames={RUN_LOOP} layout="none">
          <OffthreadVideo src={staticFile("forma/t1.mp4")} muted style={{ position: "absolute", left: -X0 * RS, top: -RY * RS, width: 1080 * RS, height: 1920 * RS, maxWidth: "none" }} />
        </Loop>
      </Sequence>
      <svg width={COL.w - 16} height={COL.h - 16} style={{ position: "absolute", left: 0, top: 0 }}>
        {cur?.kind === "piedi" ? [ring([P(15)[0] + 14, P(15)[1] + 26], 54, "a"), ring([P(16)[0] + 14, P(16)[1] + 26], 54, "b")] : null}
        {cur?.kind === "caviglia" ? [ring(P(15), 34, "a"), ring(P(16), 34, "b")] : null}
        {cur?.kind === "anche" ? ring(hip, 56, "a") : null}
        {cur?.kind === "gambe" ? [leg(11, 13, 15, "a"), leg(12, 14, 16, "b")] : null}
      </svg>
    </div>
  );
};
/** uno dei due modi di respirare, intero, nel cartoncino di destra */
const Breath: React.FC<{ f: number; a: number; b: number; src: string }> = ({ f, a, b, src }) => {
  if (f < a || f >= b) return null;
  const flip = sp(f, a, 14, 150, 0.7);
  return (
    <div style={{ position: "absolute", left: COL.x, top: COL.y + 30, width: 400, height: 711, transform: `rotate(2deg) scaleX(${flip})`, borderRadius: 26, border: "8px solid #fff", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 20px 46px rgba(0,0,0,0.45)", background: "#000" }}>
      <Sequence from={a} layout="none"><Loop durationInFrames={225} layout="none"><OffthreadVideo src={staticFile(src)} muted style={{ width: 384, height: 683, display: "block" }} /></Loop></Sequence>
    </div>
  );
};

/* ---------- la lavagna (sotto il riquadro): x 60-930, y 1040-1470 ---------- */
const Panel: React.FC<{ children: React.ReactNode; o: number; style?: React.CSSProperties }> = ({ children, o, style }) => (
  <div style={{ position: "absolute", left: 60, top: 1040, width: 900, height: 430, opacity: o, ...style }}>{children}</div>
);
const Scenes: React.FC<{ f: number; T: TL }> = ({ f, T }) => {
  const INK = KIT.ink, A = T.A, B = T.B;       // nella versione breve alcune scene durano fino alla successiva: ogni scritta resta almeno 1 s
  const out: React.ReactNode[] = [];
  let w;
  /* ---- motivo 1 · non sai correre bene (carta) ---- */
  if ((w = win(f, A(9.7), A(B ? 29.4 : 13.0)))) out.push(
    <Panel key="1a" o={w.o}>
      <div style={{ ...rise(sp(f, A(9.86))) }}><Hand size={70} color={INK} rot={-2}>molto probabilmente…</Hand></div>
      <div style={{ ...big(132, INK), marginTop: 26, ...rise(sp(f, A(11.22))) }}>non sai</div>
      <div style={{ marginTop: 6, ...rise(sp(f, A(11.58)), 0) }}><Box size={132} green k={0.7 + 0.3 * sp(f, A(11.58))}>correre bene</Box></div>
    </Panel>);
  if ((w = win(f, A(13.3), A(20.45)))) out.push(
    <Panel key="1b" o={w.o}>
      <div style={{ ...big(84, INK), ...rise(sp(f, A(14.38))) }}>se non sai farle</div>
      <div style={{ ...big(84, KIT.green), ...rise(sp(f, A(16.3))) }}>correttamente…</div>
      <div style={{ position: "absolute", left: 40, top: 212, width: 800, height: 190, backgroundColor: "#fff", backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", borderRadius: 10, boxShadow: "0 14px 30px rgba(24,31,34,0.3)", transform: `rotate(-2deg) scale(${0.8 + 0.2 * sp(f, A(17.76))})`, opacity: c01(sp(f, A(17.76)) * 2) }}>
        <Tape left={330} />
        <div style={{ position: "absolute", left: 0, width: 800, top: 34, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
          <div style={big(96, INK)}>rischi di</div>
          <span style={{ opacity: c01(sp(f, A(18.9)) * 2) }}><Tag size={96} rot={2} k={0.7 + 0.3 * sp(f, A(18.9))}>farti male</Tag></span>
        </div>
      </div>
    </Panel>);
  if ((w = win(f, A(20.7), A(27.05)))) out.push(
    <Panel key="1c" o={w.o}>
      <div style={rise(sp(f, A(21.92)))}><Hand size={70} color={INK} rot={-2}>ma rischi anche di essere…</Hand></div>
      {[["inefficiente", 24.24], ["inefficace", 26.4]].map(([t, s], i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, marginTop: i ? 26 : 36, opacity: c01(sp(f, A((s as number) - 1.6)) * 2) }}>
          <Meter f={f} at={A(s as number)} w={330} tone="paper" />
          <span style={{ opacity: c01(sp(f, A(s as number)) * 2) }}><Tag size={96} rot={i ? 1.5 : -1.5} k={0.7 + 0.3 * sp(f, A(s as number))}>{t}</Tag></span>
        </div>
      ))}
    </Panel>);
  if ((w = win(f, A(B ? 29.4 : 27.3), A(33.5)))) {
    const strike = c01((f - A(33.42)) / 8);
    out.push(
      <Panel key="1d" o={w.o}>
        <div style={rise(sp(f, A(28.62)))}><Hand size={70} color={INK} rot={-2}>torni a casa che ti sei…</Hand></div>
        <div style={{ marginTop: 24, opacity: c01(sp(f, A(29.68)) * 2) }}><Tag size={150} rot={-2} k={1.5 - 0.5 * sp(f, A(29.68), 9, 170, 0.7)}>massacrato</Tag></div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 30, ...rise(sp(f, A(31.42))) }}>
          <Hand size={70} color={INK} rot={-2}>invece di</Hand>
          <span style={{ position: "relative", opacity: c01(sp(f, A(B ? 31.9 : 32.8)) * 2) }}>
            <Box size={96} rot={1}>fatto bene</Box>
            <svg width={460} height={90} viewBox="0 0 460 90" style={{ position: "absolute", left: -14, top: 8, overflow: "visible" }}><path d="M6 56 C 120 30, 300 62, 452 30" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - strike} /></svg>
          </span>
        </div>
      </Panel>);
  }
  /* ---- motivo 2 · non hai costruito un corpo da corsa (verde scuro) ---- */
  if ((w = win(f, A(40.4), A(45.75)))) out.push(
    <Panel key="2a" o={w.o}>
      <div style={{ ...big(104, "#fff"), ...rise(sp(f, A(41.78))) }}>non hai costruito</div>
      <div style={{ marginTop: 10, ...rise(sp(f, A(43.38)), 0) }}><Box size={118} k={0.7 + 0.3 * sp(f, A(43.38))}>un corpo da corsa</Box></div>
      {T.kept(44.42) ? <div style={{ marginTop: 34, ...rise(sp(f, A(44.42))) }}><Hand size={72} color={KIT.mint} rot={-2}>che cosa intendo?</Hand></div> : null}
    </Panel>);
  if ((w = win(f, A(46.0), A(54.95)))) out.push(
    <Panel key="2b" o={w.o}>
      <div style={{ ...big(190, "#fff"), lineHeight: 0.95, transform: `scale(${1.4 - 0.4 * sp(f, A(46.06), 9, 170, 0.7)})`, transformOrigin: "0 50%" }}>i piedi</div>
      <div style={{ marginTop: 18 }}>
        {[["cura", 50.38], ["allenamento", 52.2], ["manutenzione", 53.78]].map(([t, s], i) => (
          <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10, marginRight: 26, marginTop: 12, ...rise(sp(f, A(s as number))) }}>
            <Cross k={sp(f, A((s as number) + 0.15))} color={KIT.mint} size={54} />
            <div style={big(72, "#fff")}>{t}</div>
          </div>
        ))}
      </div>
    </Panel>);
  if ((w = win(f, A(55.1), A(60.9)))) out.push(
    <Panel key="2c" o={w.o}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, ...rise(sp(f, A(56.3))) }}><div style={big(110, "#fff")}>piedi</div><Hand size={76} color={KIT.mint} rot={-3}>poco…</Hand></div>
      {[["elastici", 57.4], ["mobili", 58.94], ["forti", 59.56]].map(([t, s], i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 18, opacity: c01(sp(f, A((s as number) - 0.5)) * 2) }}>
          <div style={{ ...big(78, "#fff"), width: 300 }}>{t}</div>
          <Meter f={f} at={A(s as number)} w={430} tone="dark" />
        </div>
      ))}
    </Panel>);
  if ((w = win(f, A(61.2), A(67.4)))) out.push(
    <Panel key="2d" o={w.o}>
      <div style={{ ...big(150, "#fff"), ...rise(sp(f, A(61.5))) }}>mobilità</div>
      <div style={{ marginTop: -6, ...rise(sp(f, A(62.38))) }}><Hand size={76} color={KIT.mint} rot={-2}>articolare</Hand></div>
      <div style={{ display: "flex", gap: 30, marginTop: 30 }}>
        <span style={{ opacity: c01(sp(f, A(64.4)) * 2) }}><Box size={104} rot={-2} k={0.7 + 0.3 * sp(f, A(64.4))}>caviglia</Box></span>
        <span style={{ opacity: c01(sp(f, A(66.24)) * 2) }}><Box size={104} rot={1.5} k={0.7 + 0.3 * sp(f, A(66.24))}>anche</Box></span>
      </div>
    </Panel>);
  if ((w = win(f, A(67.55), A(72.65)))) out.push(
    <Panel key="2e" o={w.o}>
      <div style={{ ...big(120, "#fff"), ...rise(sp(f, A(67.72))) }}>forza funzionale</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "22px 26px", marginTop: 30 }}>
        {[["muscoli", 68.66], ["tendini", 70.4], ["legamenti", 72.08]].map(([t, s], i) => (
          <span key={i} style={{ opacity: c01(sp(f, A(s as number)) * 2) }}><Box size={98} rot={i % 2 ? 1.5 : -1.5} k={0.7 + 0.3 * sp(f, A(s as number))}>{t}</Box></span>
        ))}
      </div>
    </Panel>);
  /* ---- motivo 3 · il non sapersi allenare (carta) ---- */
  if ((w = win(f, A(85.6), A(B ? 113.7 : 90.3)))) out.push(
    <Panel key="3a" o={w.o}>
      <div style={rise(sp(f, A(85.66)))}><Hand size={70} color={INK} rot={-2}>arriva solo come terzo…</Hand></div>
      <div style={{ ...big(132, INK), marginTop: 26, ...rise(sp(f, A(88.34))) }}>non sapersi</div>
      <div style={{ marginTop: 6, ...rise(sp(f, A(89.1)), 0) }}><Box size={132} green k={0.7 + 0.3 * sp(f, A(89.1))}>allenare</Box></div>
    </Panel>);
  if ((w = win(f, A(92.3), A(103.4)))) {
    const v = interpolate(f, [A(99.2), A(100.8), A(102.6)], [0.2, 0.42, 0.8], { ...CL, easing: Easing.bezier(0.4, 0, 0.2, 1) });
    out.push(
      <Panel key="3b" o={w.o}>
        {/* il foglio della tabella: righe vuote, nessun numero inventato */}
        <div style={{ position: "absolute", left: 6, top: 6, width: 330, height: 410, backgroundColor: "#fff", borderRadius: 10, boxShadow: "0 14px 30px rgba(24,31,34,0.3)", transform: `rotate(-3deg) translateY(${(1 - sp(f, A(95.02))) * 60}px)`, opacity: c01(sp(f, A(95.02)) * 2) }}>
          <Tape left={100} />
          <div style={{ ...big(76, INK), textAlign: "center", marginTop: 26 }}>tabella</div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, margin: "22px 28px 0" }}>
              <div style={{ width: 34, height: 34, border: `5px solid ${INK}`, borderRadius: 6, boxSizing: "border-box" }} />
              <div style={{ flex: 1, height: 14, borderRadius: 7, background: i === 1 ? KIT.green : "rgba(24,31,34,0.18)" }} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 400, top: 0, width: 500, opacity: c01(sp(f, A(97.84)) * 2) }}>
          <div style={big(84, INK)}>passo al km</div>
          <div style={{ marginTop: 6, marginLeft: 20, transform: "scale(0.86)", transformOrigin: "0 0" }}><Gauge v={v} /></div>
        </div>
        <div style={{ position: "absolute", left: 400, top: 318, opacity: c01(sp(f, A(102.3)) * 2) }}><Tag size={84} rot={-2} k={0.7 + 0.3 * sp(f, A(102.3))}>non aerobico</Tag></div>
      </Panel>);
  }
  if ((w = win(f, A(104.0), A(111.2)))) {
    const t = (f - A(104.3)) / 30;
    const wild = 0.45 + 0.3 * Math.sin(t * 5.1) + 0.14 * Math.sin(t * 11.3 + 1);
    const pin = c01(soft(f, A(107.96)));
    const v = c01(wild * (1 - pin) + (0.93 + 0.02 * Math.sin(t * 30)) * pin);
    out.push(
      <Panel key="3c" o={w.o}>
        <div style={{ position: "absolute", left: 0, top: 0 }}><span style={{ opacity: c01(sp(f, A(104.32)) * 2) }}><Tag size={130} rot={-3} k={0.7 + 0.3 * sp(f, A(104.32))}>a caso</Tag></span></div>
        <div style={{ position: "absolute", left: 480, top: -10, transform: "scale(0.95)", transformOrigin: "0 0", opacity: c01(sp(f, A(105.0)) * 2) }}><Gauge v={v} /></div>
        <div style={{ position: "absolute", left: 0, top: 236, display: "flex", alignItems: "center", gap: 22, ...rise(sp(f, A(107.34))) }}>
          <div style={big(96, INK)}>sempre</div>
          <span style={{ opacity: c01(sp(f, A(107.96)) * 2) }}><Box size={112} green rot={-1.5} k={0.7 + 0.3 * sp(f, A(107.96))}>troppo veloci</Box></span>
        </div>
      </Panel>);
  }
  if ((w = win(f, A(B ? 113.7 : 113.0), A(B ? 116.4 : 115.0)))) out.push(
    <Panel key="3d" o={w.o}>
      <div style={{ ...big(96, INK), marginTop: 60, ...rise(sp(f, A(113.26))) }}>siamo con il</div>
      <div style={{ marginTop: 10, opacity: c01(sp(f, A(113.74)) * 2) }}><Tag size={168} rot={-2} k={1.5 - 0.5 * sp(f, A(113.74), 9, 170, 0.7)}>fiatone</Tag></div>
    </Panel>);
  if ((w = win(f, A(B ? 116.4 : 115.08), A(B ? 130 : 123.8)))) out.push(
    <Panel key="3e" o={w.o}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 20, ...rise(sp(f, A(115.08))) }}><Hand size={72} color={INK} rot={-3}>invece di goderci…</Hand></div>
      <div style={{ ...big(104, INK), marginTop: 14, ...rise(sp(f, A(116.52))) }}>una bella corsa</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 24px", marginTop: 20 }}>
        {[["lenta", 119.12], ["che rigenera", 120.7], ["aerobica", 122.94]].map(([t, s], i) => (
          <span key={i} style={{ opacity: c01(sp(f, A(s as number)) * 2) }}><Box size={92} green={i === 1} rot={i % 2 ? 1.5 : -1.5} k={0.7 + 0.3 * sp(f, A(s as number))}>{t}</Box></span>
        ))}
      </div>
    </Panel>);
  /* ---- riepilogo (verde scuro) ---- */
  if ((w = win(f, A(130.0), A(140.3)))) out.push(
    <Panel key="4" o={w.o}>
      {[["1", "Non sai correre bene", 130.62], ["2", "Non hai un corpo da corsa", 131.6], ["3", "Non sai allenarti", 133.16]].map(([n, t, s], i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: i ? 12 : 0, ...rise(sp(f, A(s as number))) }}>
          <div style={{ width: 84, height: 84, borderRadius: 42, background: KIT.mint, ...big(74, KIT.deep), textAlign: "center", lineHeight: "80px", flex: "0 0 auto" }}>{n}</div>
          <div style={big(76, "#fff")}>{t}</div>
        </div>
      ))}
      <div style={{ marginTop: 14, marginLeft: 104, ...rise(sp(f, A(137.92))) }}><Hand size={64} color={KIT.mint} rot={-2}>e non stai meglio</Hand></div>
      <div style={{ marginTop: -6, marginLeft: 104, ...rise(sp(f, A(138.9))) }}><Hand size={64} color={KIT.mint} rot={-2}>di quando sei partito</Hand></div>
    </Panel>);
  return <>{out}</>;
};

/* ---------- parola chiave a tutto schermo: un riquadro sul petto, sotto il mento (mento al massimo a 1367 px) ---------- */
const FULLW: { a: number; b: number; t: string; kind: "mint" | "green" | "ink" }[] = [
  { a: 1.96, b: 5.45, t: "3 motivi", kind: "mint" }, { a: 5.64, b: 7.35, t: "a casa distrutto", kind: "ink" },
  { a: 34.54, b: 36.5, t: "farti bene", kind: "mint" }, { a: 36.66, b: 38.1, t: "non distrutto", kind: "ink" },
  { a: 77.54, b: 79.3, t: "senza farsi male", kind: "mint" }, { a: 81.2, b: 83.9, t: "in modo armonico", kind: "green" },
  { a: 127.34, b: 128.12, t: "ascoltarsi", kind: "mint" }, { a: 128.2, b: 129.6, t: "gestire l'intensità", kind: "green" },
  { a: 142.3, b: 143.0, t: "distrutta", kind: "ink" },
];
const FullWord: React.FC<{ f: number; T: TL }> = ({ f, T }) => {
  const A = T.A;
  const it = FULLW.find((x) => T.kept(x.a) && A(x.b) - A(x.a) >= 24 && f >= A(x.a) && f <= A(x.b) + 7);
  if (!it) return null;
  const e = sp(f, A(it.a), 10, 170, 0.6), o = interpolate(f, [A(it.b), A(it.b) + 7], [1, 0], CL);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1388, textAlign: "center", opacity: o * c01(e * 2) }}>
      {it.kind === "ink" ? <Tag size={92} rot={-1.5} k={0.75 + 0.25 * e}>{it.t}</Tag> : <Box size={92} green={it.kind === "green"} k={0.75 + 0.25 * e}>{it.t}</Box>}
    </div>
  );
};

/* ---------- apertura: i due modi di respirare uno a fianco all'altro ---------- */
const Hook: React.FC<{ f: number; T: TL }> = ({ f, T }) => {
  const TALK = T.talk;
  if (f > TALK + 18) return null;
  const out = interpolate(f, [TALK - 4, TALK + 16], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.3, 1) });
  const card = (left: number, rot: number, src: string, label: React.ReactNode, at: number) => (
    <>
      <div style={{ position: "absolute", left, top: 590, width: 440, height: 782, transform: `rotate(${rot}deg)`, borderRadius: 26, border: "8px solid #fff", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 20px 44px rgba(24,31,34,0.4)", background: "#000" }}>
        <OffthreadVideo src={staticFile(src)} muted style={{ width: 424, height: 754, display: "block" }} />
      </div>
      <div style={{ position: "absolute", left: left - 30, width: 500, top: 1400, textAlign: "center", opacity: c01(sp(f, at) * 2) }}>{label}</div>
    </>
  );
  return (
    <AbsoluteFill style={{ transform: `translateY(${-out * 1960}px) rotate(${-out * 3}deg)`, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
      <PaperBg f={f} word="corsa" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 246, textAlign: "center" }}>
        <div style={big(160, KIT.ink)}>2 modi di</div>
        <div style={{ marginTop: 4 }}><Box size={112} green k={1 + 0.03 * Math.max(0, Math.sin(((f - 30) / 30) * Math.PI * 1.4))}>approcciare la corsa</Box></div>
      </div>
      {card(52, -2, "respiro/calmo.mp4", <Box size={80} rot={-2} k={0.7 + 0.3 * sp(f, 18)}>ti rigenera</Box>, 18)}
      {card(506, 2, "respiro/fiatone.mp4", <Tag size={80} rot={2} k={0.7 + 0.3 * sp(f, 34)}>ti distrugge</Tag>, 34)}
    </AbsoluteFill>
  );
};

/* ---------- invito finale: foglio di carta che sale ---------- */
const Cta: React.FC<{ f: number; T: TL }> = ({ f, T }) => {
  const l = (f - T.ctaAt) * T.ctaK;              // versione breve: stessa animazione, più svelta
  if (l < 0) return null;
  const up = interpolate(l, [0, 22], [0, 1], { ...CL, easing: Easing.bezier(0.3, 0, 0.12, 1) });
  const tap = l > 150 ? 1 - 0.06 * Math.max(0, 1 - Math.abs(l - 156) / 6) : 1;
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - up) * 1920}px)`, boxShadow: "0 -30px 60px rgba(0,0,0,0.5)" }}>
      <PaperBg f={f} word="percorso" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 330, textAlign: "center" }}>
        <div style={{ display: "inline-block", ...rise(sp(l, 16)) }}><Hand size={76} color={KIT.green} rot={-3}>e tu?</Hand></div>
        <div style={{ ...big(128, KIT.ink), marginTop: 26, ...rise(sp(l, 24)) }}>vuoi tornare a casa</div>
        <div style={{ marginTop: 8, ...rise(sp(l, 34), 0) }}><Box size={150} green k={0.7 + 0.3 * sp(l, 34)}>rigenerato?</Box></div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 22, marginTop: 110, ...rise(sp(l, 58)) }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 104, lineHeight: 1, color: KIT.ink }}>Commenta</div>
          <Box size={118} rot={-2} k={(0.7 + 0.3 * sp(l, 64)) * tap}>percorso</Box>
        </div>
        <div style={{ marginTop: 46, fontFamily: BARLOW, fontStyle: "italic", fontWeight: 600, fontSize: 64, lineHeight: "78px", color: KIT.ink, ...rise(sp(l, 80)) }}>
          <div>ti mandiamo tutte le info sul</div>
          <div><span style={{ background: KIT.mint, padding: "0 14px" }}>coaching personalizzato</span></div>
        </div>
      </div>
      <Img src={staticFile("avvento/logo-verde-nero.png")} style={{ position: "absolute", left: 370, top: 1330, width: 340, opacity: c01(sp(l, 96) * 2) }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1520, textAlign: "center", fontFamily: BARLOW, fontWeight: 600, fontSize: 64, color: KIT.green, opacity: c01(sp(l, 104) * 2) }}>@correrenaturale</div>
    </AbsoluteFill>
  );
};

const TreBase: React.FC<{ T: TL }> = ({ T }) => {
  const f = useCurrentFrame();
  const A = T.A, TALK = T.talk, CTA_AT = T.ctaAt;
  const k = cardK(f, T), ci = cardNow(f, T), cur = ci >= 0 ? T.cards[ci] : null;
  const side = c01((k - 0.55) / 0.35);
  const vw = 1080 - 520 * k, vh = 1920 - 1144 * k;
  const marks = ([[46.06, "piedi"], [64.24, "caviglia"], [65.96, "anche"], [68.54, "gambe"]] as [number, Mark][]).filter(([t]) => T.kept(t)).map(([t, kind]) => ({ at: A(t), kind }));
  const fade = T.B ? [-10, 6] : [-4, 16];
  return (
    <AbsoluteFill style={{ background: KIT.deep }}>
      {cur?.tone === "paper" ? <PaperBg f={f} word={cur.word} /> : <DarkBg />}
      {/* colonna di destra e lavagna: solo quando il video è nel riquadro */}
      {cur ? (
        <AbsoluteFill style={{ opacity: side }}>
          {ci === 0 ? <Numeral f={f} at={A(7.8)} n="1" tone="paper" /> : null}
          {ci === 1 && f < A(45.9) ? <Numeral f={f} at={A(38.54)} n="2" tone="dark" /> : null}
          {ci === 1 ? <Runner f={f} at={A(45.9)} marks={marks} /> : null}
          {ci === 2 && f < A(112.9) ? <Numeral f={f} at={A(84.44)} n="3" tone="paper" /> : null}
          {ci === 2 ? <Breath f={f} a={A(112.9)} b={A(115.05)} src="respiro/fiatone.mp4" /> : null}
          {ci === 2 ? <Breath f={f} a={A(115.05)} b={T.B ? 1e7 : A(124.5)} src="respiro/calmo.mp4" /> : null}
          {ci === 3 ? <Numeral f={f} at={A(130.0)} n="3" tone="dark" label="motivi" /> : null}
          <Scenes f={f} T={T} />
        </AbsoluteFill>
      ) : null}
      {/* il discorso: a tutto schermo oppure nel riquadro (si vede il 78% alto del fotogramma: tutto il viso) */}
      <Sequence from={TALK} layout="none">
        <div style={{ position: "absolute", left: 50 * k, top: 236 * k, width: vw, height: vh, overflow: "hidden", borderRadius: 28 * k, border: `${8 * k}px solid #fff`, boxSizing: "border-box", transform: `rotate(${-2 * k}deg)`, boxShadow: `0 20px 46px rgba(0,0,0,${0.5 * k})`, background: "#000" }}>
          <OffthreadVideo src={staticFile(T.video)} muted style={{ display: "block", width: vw - 16 * k, height: ((vw - 16 * k) * 16) / 9, maxWidth: "none" }} />
        </div>
      </Sequence>
      {f >= TALK && f < CTA_AT && k < 0.05 ? <FullWord f={f} T={T} /> : null}
      <Hook f={f} T={T} />
      {f >= TALK + 6 ? <Subs f={f} T={T} /> : null}
      <Cta f={f} T={T} />
      <Sequence from={0} durationInFrames={TALK + 10} layout="none"><Audio src={staticFile("respiro/fiatone.m4a")} volume={(fr) => interpolate(fr, [0, 8, TALK - 12, TALK + 6], [0, 1, 1, 0], CL)} /></Sequence>
      <Sequence from={TALK} layout="none"><Audio src={staticFile(T.voice)} volume={(fr) => interpolate(fr, [CTA_AT - TALK + fade[0], CTA_AT - TALK + fade[1]], [1, 0], CL)} /></Sequence>
      <Sfx list={T.sfx} />
    </AbsoluteFill>
  );
};
export const Tre: React.FC = () => <TreBase T={LONG} />;
/** versione sotto il minuto: stesse grafiche, solo le frasi essenziali dei tre motivi e pause accorciate */
export const TreBreve: React.FC = () => <TreBase T={SHORT} />;

/** copertina: stessa impaginazione del reel (carta, Daniele nel cartoncino con il viso intero), titolo sotto, logo */
export const TreCover: React.FC = () => (
  <AbsoluteFill style={{ background: KIT.paper }}>
    <PaperBg f={0} word="corsa" />
    <div style={{ position: "absolute", left: 200, top: 240, width: 680, height: 900, overflow: "hidden", borderRadius: 30, border: "10px solid #fff", boxSizing: "border-box", transform: "rotate(-2deg)", boxShadow: "0 24px 50px rgba(24,31,34,0.4)", background: "#000" }}>
      <OffthreadVideo src={staticFile("respiro/talk.mp4")} muted startFrom={TRE.COVER_SRC} style={{ display: "block", width: 660, height: (660 * 16) / 9, maxWidth: "none" }} />
    </div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1166, textAlign: "center" }}>
      <div style={big(112, KIT.ink)}>3 motivi per cui</div>
      <div style={big(112, KIT.ink)}>torni a casa</div>
      <div style={{ marginTop: 8 }}><Box size={132} green>distrutto</Box></div>
    </div>
    <Img src={staticFile("avvento/logo-verde-nero.png")} style={{ position: "absolute", left: 425, top: 1566, width: 230 }} />
  </AbsoluteFill>
);
