import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { BRAND, W, H } from "./types";
import { FONT, CREAM, clamp01, cueF, fit, em, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { POSES } from "./poses";

/* Corredo «elegante» (Ross 15/12, parere sul pilota v2: «più eleganti e professionali, più rappresentazioni e animazioni, gli effetti con
   le parole devono essere spettacolari»). Regole del corredo:
   · niente contorno nero spesso, niente tessere inclinate, niente rimbalzi: ombra morbida, velo scuro sfumato dietro il blocco di testo,
     entrate A MASCHERA (la riga sale da sotto una linea invisibile e si mette a fuoco), uscite in dissolvenza;
   · righe piccole in corsivo con grazie (Instrument Serif), parole grandi in Blinker 900, filetti lime sottili;
   · lo spettacolo viene dalla PROFONDITÀ e dall'AGGANCIO AL CORPO, non dalle decorazioni: scritte giganti DIETRO Daniele (`eback`,
     scontorno fatto con scripts/ai/cutout.py) e grafiche agganciate ai punti del suo corpo (`ebody`, punti da scripts/ai/pose.py);
   · restano le regole fisse: volto libero (davanti al volto non passa niente), ogni scritta ≥ 62 px e a schermo almeno 1 s, lime solo
     sulla parola detta. */
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const SOFTL = `${SOFT}, 0 0 40px rgba(149,255,0,0.26)`;
const big = (fs: number, lime: boolean): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? SOFTL : SOFT, whiteSpace: "nowrap", textTransform: "uppercase" });
const serif = (fs: number): React.CSSProperties => ({ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400, fontSize: fs, lineHeight: 1.04, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", textTransform: "none" });
const ez = (l: number, d = 16) => interpolate(l, [0, d], [0, 1], { ...CL, easing: EX });
const outK = (local: number, durF: number, n = 9) => interpolate(local, [durF - n, durF], [1, 0], CL);
const outStyle = (local: number, durF: number): React.CSSProperties => { const o = outK(local, durF); return o < 1 ? { opacity: o, filter: `blur(${((1 - o) * 8).toFixed(1)}px)`, transform: `translateY(${-(1 - o) * 14}px)` } : {}; };

/** riga che sale da sotto una linea invisibile e si mette a fuoco (niente rimbalzo); a riga posata la maschera si toglie (ombre intere) */
const Rev: React.FC<{ l: number; d?: number; h: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ l, d = 16, h, children, style }) => {
  const k = ez(l, d);
  return (
    <div style={{ height: h, ...style, clipPath: k < 1 ? "inset(-90px -260px -3px -260px)" : undefined }}>
      <div style={{ height: h, transform: `translateY(${((1 - k) * 110).toFixed(2)}%)`, opacity: l < 0 ? 0 : 1, filter: k < 0.98 ? `blur(${((1 - k) * 7).toFixed(1)}px)` : undefined }}>{children}</div>
    </div>
  );
};
/** riga grande a LETTERE: ogni lettera sale da sotto la linea e si mette a fuoco, una dopo l'altra (0,7 fotogrammi di scarto); sulla riga lime
    passa un riflesso chiaro appena la riga è posata */
const Chars: React.FC<{ text: string; l: number; fs: number; lime: boolean; step?: number }> = ({ text, l, fs, lime, step = 0.7 }) => {
  const ch = [...text], n = ch.length, done = l > n * step + 18, sw = interpolate(l - n * step - 8, [0, 16], [-0.3, 1.3], CL);
  return (
    <div style={{ height: fs * 1.06, position: "relative", clipPath: done ? undefined : "inset(-90px -260px -3px -260px)" }}>
      <div style={{ ...big(fs, lime), display: "inline-block", position: "relative" }}>
        {ch.map((c, i) => { const k = ez(l - i * step, 15); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", transform: k < 1 ? `translateY(${((1 - k) * 112).toFixed(1)}%)` : undefined, opacity: l - i * step < 0 ? 0 : 1, filter: k < 0.97 ? `blur(${((1 - k) * 6).toFixed(1)}px)` : undefined }}>{c}</span>; })}
        {lime && sw > -0.3 && sw < 1.3 ? <div style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, color: "#fff", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", backgroundImage: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw * 100 - 14).toFixed(1)}%, rgba(255,255,255,0.95) ${(sw * 100).toFixed(1)}%, rgba(255,255,255,0) ${(sw * 100 + 14).toFixed(1)}%)`, textShadow: "none", pointerEvents: "none" }}>{text}</div> : null}
      </div>
    </div>
  );
};
/** velo scuro sfumato dietro un blocco di testo: fa leggere il bianco senza contorni */
const Scrim: React.FC<{ w: number; h: number; k: number; cx?: number }> = ({ w, h, k, cx = W / 2 }) => (
  <div style={{ position: "absolute", left: cx - w / 2 - 170, top: -120, width: w + 340, height: h + 240, background: "radial-gradient(ellipse at center, rgba(8,12,8,0.56) 0%, rgba(8,12,8,0.4) 38%, rgba(8,12,8,0) 70%)", opacity: k, pointerEvents: "none" }} />
);
const Hair: React.FC<{ k: number; w: number; mt?: number; mb?: number; left?: boolean }> = ({ k, w, mt = 14, mb = 14, left }) => (
  <div style={{ height: 5, width: w * k, margin: left ? `${mt}px 0 ${mb}px 0` : `${mt}px auto ${mb}px auto`, background: BRAND.lime, borderRadius: 3, boxShadow: "0 3px 12px rgba(0,0,0,0.55), 0 0 16px rgba(149,255,0,0.35)" }} />
);

/* ───────── eline: blocco di testo elegante. Riga piccola in corsivo (entra subito), filetto lime che si disegna (`rule`), righe grandi
   che salgono a maschera una alla volta (cue i = riga i; senza cue, a 0,22 s l'una dall'altra). `lime` = indici delle righe lime.
   Al centro, oppure a sinistra da `x` (larghezza `w`). ───────── */
export const ELine: React.FC<P<"eline">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const w = el.w ?? 900, max = el.max ?? 116, fss = el.lines.map((ln) => fit(ln, w, max)), limes = el.lime ?? [], left = el.x !== undefined, fsS = el.small ? Math.min(74, Math.max(62, fit(el.small, w * 1.6, 74))) : 0;
  const ls = el.lines.map((_, i) => local - cueF(el, i, fps, 0.12 + i * 0.22)), tw = Math.max(...el.lines.map((ln, i) => em(ln) * fss[i]), 300);
  const th = (el.small ? fsS * 1.1 : 0) + (el.rule ? 33 : 0) + fss.reduce((a, b) => a + b * 1.06, 0), cx = left ? el.x! + tw / 2 : W / 2;
  return (
    <div style={{ position: "absolute", left: left ? el.x : 0, width: left ? w : W, top: H * el.y, textAlign: left ? "left" : "center", ...outStyle(local, durF) }}>
      {el.scrim === false ? null : <Scrim w={tw} h={th} k={ez(local, 10)} cx={left ? tw / 2 : W / 2} />}
      <div style={{ position: "relative" }}>
        {el.small ? <Rev l={local - 1} d={14} h={fsS * 1.1}><div style={serif(fsS)}>{el.small}</div></Rev> : null}
        {el.rule ? <Hair k={ez(local - 4, 18)} w={Math.min(tw, 360)} left={left} /> : null}
        {el.lines.map((ln, i) => <Chars key={i} text={ln} l={ls[i]} fs={fss[i]} lime={limes.includes(i)} />)}
      </div>
    </div>
  );
};

/* ───────── eback: scritta GIGANTE DIETRO Daniele (profondità). Sotto: il fondo si scurisce (non la persona, che resta piena e «esce»
   dal fotogramma); le righe giganti (`lines`, centro a `cy`) entrano a maschera e scivolano piano; `ring` = anello che si disegna
   attorno (un giro intero per «360», un terzo di quadrante per «20 minuti»: `to` = frazione del giro). Sopra: lo scontorno di Daniele
   (`cut`, dal secondo `cutFrom` del master). Davanti, sul petto (`y`): riga piccola + righe `sub`. Cue: prima le righe giganti, poi
   quelle davanti. Mai insieme a uno zoom (lo scontorno non viene ingrandito). ───────── */
export const EBack: React.FC<P<"eback">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(el.hardIn ? 1 : clamp01((local + 1) / 9), el.hardOut ? 1 : clamp01((durF - local) / 9)), dim = el.dim ?? 0.5;
  const w = el.w ?? 1010, max = el.max ?? 330, fss = el.lines.map((ln) => fit(ln, w, max)), limes = el.lime ?? [0], LH = 0.9, th = fss.reduce((a, b) => a + b * LH, 0);
  const n = el.lines.length, ls = el.lines.map((_, i) => local - cueF(el, i, fps, 0.04 + i * 0.16));
  const SC = !!el.scroll, sfs = el.size ?? 230, sp = el.speed ?? 12;
  const sub = el.sub ?? [], fsub = sub.map((t) => fit(t, 900, el.subMax ?? 104)), lsub = sub.map((_, i) => local - cueF(el, (SC ? 1 : n) + i, fps, 0.5 + i * 0.25)), curS = lsub.reduce((a, l, i) => (l >= 0 ? i : a), -1), subL = el.subCur ? [curS] : el.subLime ?? [];
  const fsS = el.small ? Math.min(74, Math.max(62, fit(el.small, 1300, 74))) : 0, drift = 1.05 - 0.05 * interpolate(local, [0, durF], [0, 1], { ...CL, easing: Easing.out(Easing.quad) });
  const ring = el.ring, C = ring ? 2 * Math.PI * ring.r : 0, rk = ring ? interpolate(local - cueF(el, 0, fps, 0.1), [0, ring.draw ? ring.draw * fps : 40], [0, ring.to ?? 1], { ...CL, easing: Easing.inOut(Easing.cubic) }) : 0;
  const tw = Math.max(...sub.map((t, i) => em(t) * fsub[i]), el.small ? em(el.small) * fsS * 0.5 : 0, 300), fh = (el.small ? fsS * 1.1 : 0) + fsub.reduce((a, b) => a + b * 1.06, 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(8,12,8,${dim}) 0%, rgba(8,12,8,${dim * 0.86}) 55%, rgba(8,12,8,${dim * 0.5}) 100%)`, opacity: k }} />
      <AbsoluteFill style={{ opacity: k }}>
        {ring ? (
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
            <circle cx={W * ring.cx} cy={H * ring.cy} r={ring.r} fill="none" stroke="rgba(244,241,229,0.22)" strokeWidth={6} />
            {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 2 * Math.PI - Math.PI / 2, r0 = ring.r + 26, r1 = r0 + (i % 5 === 0 ? 30 : 14), on = i / 60 <= rk; return <line key={i} x1={W * ring.cx + Math.cos(a) * r0} y1={H * ring.cy + Math.sin(a) * r0} x2={W * ring.cx + Math.cos(a) * r1} y2={H * ring.cy + Math.sin(a) * r1} stroke={on ? BRAND.lime : "rgba(244,241,229,0.3)"} strokeWidth={i % 5 === 0 ? 6 : 4} strokeLinecap="round" />; })}
            <circle cx={W * ring.cx} cy={H * ring.cy} r={ring.r} fill="none" stroke={BRAND.lime} strokeWidth={16} strokeLinecap="round" strokeDasharray={`${C * rk} ${C}`} transform={`rotate(-90 ${W * ring.cx} ${H * ring.cy})`} style={{ filter: "drop-shadow(0 0 18px rgba(149,255,0,0.55))" }} />
          </svg>
        ) : null}
        {SC ? el.lines.map((ln, i) => {
          // nastro: la parola scorre dietro la testa (una riga verso sinistra, l'altra verso destra); piena se lime, a solo contorno le altre
          const dir = i % 2 === 0 ? -1 : 1, l0 = local - cueF(el, 0, fps, 0.1) - i * 5, e = ez(l0, 22), dist = Math.max(0, l0) * sp - (1 - e) * 260, top = H * el.cy + (i - (n - 1) / 2) * sfs * 1.04 - sfs / 2, on = limes.includes(i);
          return (
            <div key={i} style={{ position: "absolute", top, height: sfs, ...(dir < 0 ? { left: W * 0.05 - dist } : { right: W * 0.05 - dist }), display: "flex", flexDirection: dir < 0 ? "row" : "row-reverse", opacity: e, filter: e < 0.97 ? `blur(${((1 - e) * 14).toFixed(1)}px)` : undefined, fontFamily: FONT, fontWeight: 900, fontSize: sfs, lineHeight: 1, letterSpacing: "-0.01em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", height: sfs, flexShrink: 0, color: on ? BRAND.lime : "transparent", WebkitTextStroke: on ? undefined : "5px rgba(255,255,255,0.92)", textShadow: on ? "0 10px 50px rgba(0,0,0,0.5), 0 0 60px rgba(149,255,0,0.3)" : undefined }}>
                  {ln}<span style={{ display: "inline-block", width: sfs * 0.34, height: sfs * 0.13, margin: `0 ${sfs * 0.3}px`, borderRadius: sfs, background: on ? "rgba(255,255,255,0.92)" : BRAND.lime }} />
                </div>
              ))}
            </div>
          );
        }) : null}
        <div style={{ position: "absolute", left: 0, width: W, top: H * el.cy - th / 2, textAlign: "center", display: SC ? "none" : undefined, transform: `scale(${drift})`, transformOrigin: `50% ${th / 2}px` }}>
          {el.lines.map((ln, i) => (
            <Rev key={i} l={ls[i]} d={20} h={fss[i] * LH}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fss[i], lineHeight: LH, letterSpacing: "-0.01em", textTransform: "uppercase", whiteSpace: "nowrap", color: limes.includes(i) ? BRAND.lime : "rgba(255,255,255,0.97)", textShadow: limes.includes(i) ? "0 12px 60px rgba(0,0,0,0.5), 0 0 70px rgba(149,255,0,0.3)" : "0 12px 60px rgba(0,0,0,0.5)" }}>{ln}</div>
            </Rev>
          ))}
        </div>
      </AbsoluteFill>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      {sub.length || el.small ? (
        <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", opacity: k }}>
          <Scrim w={tw} h={fh} k={ez(local, 10)} />
          <div style={{ position: "relative" }}>
            {el.small ? <Rev l={local - 3} d={14} h={fsS * 1.1}><div style={serif(fsS)}>{el.small}</div></Rev> : null}
            {sub.map((t, i) => <Rev key={i} l={lsub[i]} h={fsub[i] * 1.06}><div style={big(fsub[i], subL.includes(i))}>{t}</div></Rev>)}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────── elist: elenco verticale pulito. Ogni voce arriva alla sua parola: numero d'ordine lime («01») + scritta, sotto un filetto
   sottile; la voce del momento è lime, le precedenti restano bianche. `grow` = ogni voce è più grande della precedente (l'idea che
   cresce: un'ora → una maratona). Al centro o di lato (`x`, `w`). ───────── */
export const EList: React.FC<P<"elist">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.items.length, w = el.w ?? 820, left = el.x !== undefined, numbered = el.num !== false, NW = numbered ? 118 : 0;
  const base = Math.min(el.max ?? 92, ...el.items.map((t) => fit(t, w - NW, el.max ?? 92))), fss = el.items.map((t, i) => (el.grow ? Math.min(fit(t, w - NW, 150), Math.round(base * (0.78 + (0.5 * i) / Math.max(1, n - 1)))) : base));
  const ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.15 + i * 0.9)), cur = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1);
  const rowH = (i: number) => fss[i] * 1.06 + 22, tw = Math.max(...el.items.map((t, i) => em(t) * fss[i])) + NW, th = el.items.reduce((a, _, i) => a + rowH(i), 0);
  const x0 = left ? el.x! : (W - tw) / 2, fsS = el.small ? Math.min(74, Math.max(62, fit(el.small, 1300, 74))) : 0;
  return (
    <div style={{ position: "absolute", left: x0, top: H * el.y, width: tw, ...outStyle(local, durF) }}>
      <Scrim w={tw} h={th + fsS * 1.2} k={ez(local, 10)} cx={tw / 2} />
      <div style={{ position: "relative" }}>
        {el.small ? <Rev l={local - 1} d={14} h={fsS * 1.2}><div style={serif(fsS)}>{el.small}</div></Rev> : null}
        {el.items.map((t, i) => {
          const l = ls[i], on = i === cur;
          return (
            <div key={i} style={{ height: rowH(i), position: "relative" }}>
              <Rev l={l} h={fss[i] * 1.06}>
                <div style={{ display: "flex", alignItems: "baseline" }}>
                  {numbered ? <div style={{ width: NW, fontFamily: FONT, fontWeight: 700, fontSize: Math.max(62, fss[i] * 0.7), lineHeight: 1, color: BRAND.lime, textShadow: SOFT, fontVariantNumeric: "tabular-nums", opacity: 0.95 }}>{String(i + 1).padStart(2, "0")}</div> : null}
                  <div style={big(fss[i], on)}>{t}</div>
                </div>
              </Rev>
              <div style={{ position: "absolute", left: 0, top: fss[i] * 1.06 + 8, height: 3, width: tw * ez(l - 3, 20), background: on ? "rgba(149,255,0,0.9)" : "rgba(244,241,229,0.5)", borderRadius: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── ebody: la grafica AGGANCIATA AL CORPO di Daniele (punti seguiti fotogramma per fotogramma: `pose` = chiave in poses.ts).
   Una linea di energia lime corre lungo il braccio da una stazione all'altra (`anchors`: mano, avambraccio, gomito, spalla, collo: lato
   `side` della PERSONA), ogni stazione ha un anello che si accende; di lato (`x`, `y`, `w`) la colonna delle scritte, ognuna unita alla
   sua stazione da un filo sottile che la segue. Cue i = voce i. Davanti al volto non passa niente: il «collo» è il colletto. ───────── */
type Pt = [number, number];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const EBody: React.FC<P<"ebody">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const pose = POSES[el.pose], fi = Math.max(0, Math.min(pose.pts.length - 1, frame - Math.round(pose.from * fps))), p = pose.pts[fi] as number[][];
  const R = (el.side ?? "dx") === "dx", pt = (i: number): Pt => [p[i][0], p[i][1]];
  const nose = pt(0), shA = pt(R ? 2 : 1), shB = pt(R ? 1 : 2), elb = pt(R ? 4 : 3), wri = pt(R ? 6 : 5), hand = pt(R ? 8 : 7), mid = lerp(shA, shB, 0.5);
  // avambraccio: 170 px dal polso verso il gomito (il gomito spesso è sotto i sottotitoli o fuori dal fotogramma); collo = colletto
  const fd = Math.max(1, Math.hypot(elb[0] - wri[0], elb[1] - wri[1])), u: Pt = [(elb[0] - wri[0]) / fd, (elb[1] - wri[1]) / fd], fore: Pt = [wri[0] + u[0] * 170, wri[1] + u[1] * 170];
  const spalla = lerp(shA, mid, 0.14), collo = lerp(lerp(shA, shB, 0.42), nose, 0.16), m0 = lerp(fore, spalla, 0.5), fsd = Math.max(1, Math.hypot(spalla[0] - fore[0], spalla[1] - fore[1])), pr: Pt = [-(spalla[1] - fore[1]) / fsd, (spalla[0] - fore[0]) / fsd], sg = pr[0] * (mid[0] - m0[0]) + pr[1] * (mid[1] - m0[1]) > 0 ? -1 : 1, bow = Math.max(90, fsd * 0.45);
  // l'arco avambraccio → spalla si apre verso l'ESTERNO del braccio (a pugno alzato le due linee non si schiacciano una sull'altra)
  const ctrl: Pt = [Math.max(24, m0[0] + pr[0] * sg * bow + u[0] * 30), m0[1] + pr[1] * sg * bow + u[1] * 30], qm: Pt = [0.25 * fore[0] + 0.5 * ctrl[0] + 0.25 * spalla[0], 0.25 * fore[1] + 0.5 * ctrl[1] + 0.25 * spalla[1]];
  const A: Record<string, Pt> = { mano: hand, polso: wri, avambraccio: fore, spalla, collo };
  // il percorso della tensione: mano → polso → avambraccio, poi un arco morbido fino alla spalla e al colletto
  const poly: Pt[] = [hand, wri, fore, qm, spalla, collo], cum = poly.reduce<number[]>((a, q, i) => (i === 0 ? [0] : [...a, a[i - 1] + Math.hypot(q[0] - poly[i - 1][0], q[1] - poly[i - 1][1])]), []), L = Math.max(1, cum[5]);
  const at: Record<string, number> = { mano: 0, polso: cum[1] / L, avambraccio: cum[2] / L, spalla: cum[4] / L, collo: 1 };
  const stops = el.anchors.map((a) => at[a]), ls = el.items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1.6)), cur = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1);
  // avanzamento della linea: da una stazione alla successiva in ~0,6 s, alla parola
  let prog = 0; el.items.forEach((_, i) => { if (ls[i] >= -6) prog = (i === 0 ? 0 : stops[i - 1]) + (stops[i] - (i === 0 ? 0 : stops[i - 1])) * interpolate(ls[i], [-6, 14], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }); });
  const d = `M${hand[0]} ${hand[1]} L${wri[0]} ${wri[1]} L${fore[0]} ${fore[1]} Q${ctrl[0]} ${ctrl[1]} ${spalla[0]} ${spalla[1]} L${collo[0]} ${collo[1]}`;
  const o = outK(local, durF), X = el.x ?? 560, TW = el.w ?? 430, fs = Math.min(el.max ?? 80, ...el.items.map((t) => fit(t, TW, el.max ?? 80))), RH = fs + 24, Y0 = H * el.y, pulse = ((local * 0.035) % 1) * prog;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="ebFade" gradientUnits="userSpaceOnUse" x1={0} y1={1320} x2={0} y2={1440}><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="ebMask" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect x={0} y={0} width={W} height={H} fill="url(#ebFade)" /></mask>
        </defs>
        <g mask="url(#ebMask)">
          <path d={d} fill="none" stroke="rgba(8,12,8,0.55)" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog} 1`} />
          <path d={d} fill="none" stroke={BRAND.lime} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog} 1`} style={{ filter: "drop-shadow(0 0 14px rgba(149,255,0,0.85))" }} />
          {prog > 0.05 ? <path d={d} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`0.045 1`} strokeDashoffset={-pulse} style={{ filter: "drop-shadow(0 0 12px rgba(255,255,255,0.9))" }} opacity={0.9} /> : null}
          {el.items.map((_, i) => {
            const l = ls[i]; if (l < 0) return null;
            const q = A[el.anchors[i]], on = i === cur, e = ez(l, 14), ly = Y0 + i * RH + fs * 0.5, lx = X - 22, breathe = on ? 1 + 0.1 * Math.sin(local * 0.3) : 1;
            // il filo verso la scritta c'è solo per la voce del momento (si disegna, poi si ritira quando arriva la successiva): niente fili incrociati
            const gone = i + 1 < el.items.length ? clamp01((ls[i + 1] + 4) / 10) : 0, wave = on ? (l % 34) / 34 : 0;
            return (
              <g key={i}>
                {gone < 1 ? <g opacity={1 - gone}>
                  <path d={`M${q[0]} ${q[1]} L${lx - 60} ${ly} L${lx} ${ly}`} fill="none" stroke="rgba(8,12,8,0.5)" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${e} 1`} />
                  <path d={`M${q[0]} ${q[1]} L${lx - 60} ${ly} L${lx} ${ly}`} fill="none" stroke={BRAND.lime} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${e} 1`} />
                </g> : null}
                {on ? <circle cx={q[0]} cy={q[1]} r={30 + wave * 58} fill="none" stroke={BRAND.lime} strokeWidth={4} opacity={(1 - wave) * 0.8} /> : null}
                <circle cx={q[0]} cy={q[1]} r={(on ? 28 : 17) * e * breathe} fill="rgba(8,12,8,0.5)" stroke={on ? BRAND.lime : CREAM} strokeWidth={on ? 6 : 4} style={on ? { filter: "drop-shadow(0 0 12px rgba(149,255,0,0.9))" } : undefined} />
                <circle cx={q[0]} cy={q[1]} r={(on ? 10 : 6) * e} fill={on ? BRAND.lime : CREAM} />
              </g>
            );
          })}
        </g>
      </svg>
      <div style={{ position: "absolute", left: X, top: Y0, width: TW }}>
        <Scrim w={TW} h={el.items.length * RH} k={ez(local, 10)} cx={TW / 2} />
        <div style={{ position: "relative" }}>
          {el.items.map((t, i) => <div key={i} style={{ height: RH }}><Rev l={ls[i] - 4} h={fs * 1.06}><div style={big(fs, i === cur)}>{t}</div></Rev></div>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── ebars: misuratori. Una riga per voce: scritta a sinistra, a destra una barra sottile che alla parola SALE (`up`) o SCENDE
   (`down`) partendo da metà, con la freccia. La voce del momento è lime. Cue i = voce i. ───────── */
export const EBars: React.FC<P<"ebars">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.rows.length, fs = Math.min(el.max ?? 78, ...el.rows.map((r) => fit(r.label, 420, el.max ?? 78))), LW = Math.max(...el.rows.map((r) => em(r.label) * fs)) + 36, BW = el.bar ?? 330, AW = 70, tw = LW + BW + AW, RH = fs + 34;
  const ls = el.rows.map((_, i) => local - cueF(el, i, fps, 0.15 + i * 1)), cur = ls.reduce((a, l, i) => (l >= 0 ? i : a), -1);
  return (
    <div style={{ position: "absolute", left: (W - tw) / 2, top: H * el.y, width: tw, ...outStyle(local, durF) }}>
      <Scrim w={tw} h={n * RH} k={ez(local, 10)} cx={tw / 2} />
      <div style={{ position: "relative" }}>
        {el.rows.map((r, i) => {
          const l = ls[i], on = i === cur, up = r.dir === "up", v = interpolate(l - 4, [0, 26], [0.5, up ? 0.94 : 0.12], { ...CL, easing: Easing.bezier(0.3, 0, 0.1, 1) }), e = ez(l, 14), col = on ? BRAND.lime : CREAM, bob = on ? Math.sin(local * 0.32) * 5 : 0;
          return (
            <div key={i} style={{ height: RH, display: "flex", alignItems: "center", opacity: l < 0 ? 0 : 1 }}>
              <div style={{ width: LW }}><Rev l={l} h={fs * 1.06}><div style={big(fs, on)}>{r.label}</div></Rev></div>
              <div style={{ width: BW, height: 28, position: "relative", opacity: e }}>
                <div style={{ position: "absolute", left: 0, top: 11, width: BW, height: 6, borderRadius: 3, background: "rgba(244,241,229,0.42)", boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }} />
                <div style={{ position: "absolute", left: BW * 0.5 - 2, top: -3, width: 4, height: 34, borderRadius: 2, background: "rgba(244,241,229,0.75)" }} />
                <div style={{ position: "absolute", left: 0, top: 3, width: BW * v, height: 22, borderRadius: 11, background: col, boxShadow: on ? "0 0 18px rgba(149,255,0,0.6), 0 3px 10px rgba(0,0,0,0.5)" : "0 3px 10px rgba(0,0,0,0.5)" }} />
              </div>
              <svg width={AW} height={fs} viewBox="0 0 70 70" style={{ opacity: clamp01((l - 8) / 8), transform: `translateY(${up ? -bob : bob}px)`, filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.6))" }}>
                <path d={up ? "M35 14 L54 38 M35 14 L16 38 M35 16 L35 58" : "M35 56 L54 32 M35 56 L16 32 M35 54 L35 12"} fill="none" stroke={col} strokeWidth={8} strokeLinecap="round" />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
};
