import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadHand } from "@remotion/google-fonts/NothingYouCouldDo";
import { KIT } from "./Elements57";
import poseT1 from "./poses/forma_t1.json";

/* T1 · «Le 7 fondamenta» (Ross 23/12, da una reference: corsa di profilo al rallentatore con linee e scritte agganciate al corpo;
   «l'importante è che si riprenda il più possibile l'animazione come nel video di reference»). Qui il corridore è DANIELE e le
   scritte sono le SETTE FONDAMENTA come le dice lui (video del manuale «Come correre bene»: postura, ritmo, relax, appoggio del
   piede, posizione della testa, uso delle braccia, parabola; dettagli dal webinar del 17/11 e dalla sintesi ufficiale del metodo):
   dalla reference si prende l'ANIMAZIONE, non le indicazioni tecniche.
   Scaletta, come nella reference:
   1. titolo grande dal fotogramma 0, poi si rimpicciolisce e resta in alto;
   2. inquadratura larga: le scritte entrano una alla volta e SI SOMMANO attorno al corpo, ognuna con il suo segno agganciato
      (freccia dello sguardo, freccia verso l'alto, punto sulla spalla, linee sul braccio, linea a terra);
   3. FERMO IMMAGINE con avvicinamento sulle gambe: linea del baricentro (bianca, tratteggiata) e linea dell'appoggio (verde);
   4. secondo fermo immagine: testa, bacino e piedi sulla stessa linea;
   5. di nuovo in movimento: il ritmo (un battito a ogni appoggio), poi la parabola (linea dritta e onda sopra la testa);
   6. riepilogo con tutte le scritte, cartello finale «Segui per altri consigli sulla corsa».
   Sfondo e punti del corpo: scripts/forma_bg.py (un fotogramma del reel = un fotogramma del sorgente a 50 al secondo).
   Regole: volto sempre libero (nessun segno sulla testa: le frecce partono fuori dal viso, la linea della postura salta il capo),
   scritte da 64 px, tra 220 e 1640 px e lontane dai pulsanti di Instagram (x > 950 da y 1150 in giù), niente logo, niente musica. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadHand("normal", { weights: ["400"], subsets: ["latin"] });
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
type Frame = { p: number[][]; cx: number; g: number };
const POSE = poseT1 as unknown as { frames: Frame[]; marks: { f1: number[]; f2: number[]; move: number; end: number; n: number }; contacts: number[] };
export const FORMA_FRAMES = POSE.marks.n;

export type FormaProps = {
  bg: string; zoom: number; zoomMove: number; footY: number;   // footY = dove stanno i piedi nel reel (px)
  kicker: string; title: string; follow: string[];
};

type Pt = { x: number; y: number };
const N = { naso: 0, orecchioDx: 4, spallaDx: 6, gomitoDx: 8, polsoDx: 10, ancaSx: 11, ancaDx: 12, allSx: 17, talSx: 19, allDx: 20, talDx: 22 };
const TXT = 64, LH = 66;

/** tratto con il bordo scuro sotto (si legge sul prato, sul cielo e sulla pista) */
const Stroke: React.FC<{ d: string; w?: number; dash?: string; k?: number; len?: number; color?: string }> = ({ d, w = 8, dash, k = 1, len, color = KIT.mint }) => {
  const da = len ? `${len}` : dash, off = len ? len * (1 - k) : 0, op = len ? Math.min(1, k * 8) : k;
  return (
    <g opacity={op}>
      <path d={d} fill="none" stroke={KIT.deep} strokeOpacity={0.92} strokeWidth={w + 7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={da} strokeDashoffset={off} />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={da} strokeDashoffset={off} />
    </g>
  );
};
const Dot: React.FC<{ p: Pt; k?: number; r?: number }> = ({ p, k = 1, r = 13 }) => (
  <g opacity={Math.min(1, k * 1.5)}>
    <circle cx={p.x} cy={p.y} r={(r + 5) * k} fill={KIT.deep} />
    <circle cx={p.x} cy={p.y} r={r * k} fill="#fff" />
    <circle cx={p.x} cy={p.y} r={r * 0.45 * k} fill={KIT.green} />
  </g>
);
const Ring: React.FC<{ p: Pt; r: number; a: number }> = ({ p, r, a }) => (
  <g opacity={a}>
    <ellipse cx={p.x} cy={p.y} rx={r} ry={r * 0.36} fill="none" stroke={KIT.deep} strokeWidth={13} />
    <ellipse cx={p.x} cy={p.y} rx={r} ry={r * 0.36} fill="none" stroke={KIT.mint} strokeWidth={7} />
  </g>
);
const L = (...p: Pt[]) => p.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" ");
const len = (...p: Pt[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q.x - p[i].x, q.y - p[i].y), 0);
const arrow = (a: Pt, b: Pt, h = 30) => {   // asta + punta
  const an = Math.atan2(b.y - a.y, b.x - a.x), w = (d: number): Pt => ({ x: b.x - h * Math.cos(an + d), y: b.y - h * Math.sin(an + d) });
  return `${L(a, b)} ${L(w(0.62), b, w(-0.62))}`;
};

/** scritta accanto al corpo: Saira nero maiuscolo verde chiaro con il bordo verde scuro (come le scritte della reference, nei
 *  colori del kit), il numero della fondamenta in un quadratino */
const Label: React.FC<{ x: number; y: number; align: "left" | "right" | "center"; n?: number; lines: string[]; k: number; color?: string }> = ({ x, y, align, n, lines, k, color = KIT.mint }) => {
  if (k <= 0) return null;
  const st: React.CSSProperties = align === "left" ? { left: x } : align === "right" ? { right: 1080 - x } : { left: x - 540, width: 1080 };
  return (
    <div style={{ position: "absolute", top: y, ...st, opacity: Math.min(1, k * 1.6), transform: `translateY(${(1 - k) * 16}px)`, fontFamily: SAIRA, fontWeight: 900, fontSize: TXT, lineHeight: `${LH}px`, letterSpacing: 0.5, textTransform: "uppercase", color, textAlign: align, whiteSpace: "nowrap", WebkitTextStroke: `11px ${KIT.deep}`, paintOrder: "stroke fill", textShadow: "0 5px 14px rgba(0,0,0,0.45)" }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center", gap: 14 }}>
          {i === 0 && n !== undefined && (
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 54, height: 58, background: KIT.mint, color: KIT.deep, border: `4px solid ${KIT.deep}`, borderRadius: 6, fontSize: 54, lineHeight: 1, paddingBottom: 6, WebkitTextStroke: "0px", textShadow: "none", boxShadow: "0 4px 10px rgba(0,0,0,0.35)" }}>{n}</span>
          )}
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
};

export const Forma: React.FC<FormaProps> = ({ bg, zoom, zoomMove, footY, kicker, title, follow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const M = POSE.marks, F = POSE.frames;
  const i = Math.min(F.length - 1, frame), t = i / fps, f = F[i];
  const sec = (fr: number) => fr / fps;
  const f1s = M.f1[0], f1e = f1s + M.f1[1], f2s = M.f2[0], f2e = f2s + M.f2[1];
  const mid = Math.round((M.move + M.end) / 2), recapEnd = M.end + Math.round((M.n - M.end) / 2);
  const inMove = i >= M.move && i < M.end;

  // ── cinepresa: segue Daniele senza seguire il rimbalzo del passo; nei fermo immagine si avvicina ──
  const z1 = inMove ? zoomMove : zoom;
  const camx = Math.max(540 / z1, Math.min(1080 - 540 / z1, f.cx));
  const P = (k: number): Pt => ({ x: f.p[k][0], y: f.p[k][1] });
  const hipS: Pt = { x: (f.p[N.ancaSx][0] + f.p[N.ancaDx][0]) / 2, y: (f.p[N.ancaSx][1] + f.p[N.ancaDx][1]) / 2 };
  const push = (s: number, e: number) => interpolate(i, [s, s + 11, e - 8, e], [0, 1, 1, 0], { ...CL, easing: IO });
  const k1 = push(f1s, f1e), k2 = push(f2s, f2e);
  let z = z1, tx = 540 - camx * z1, ty = footY - f.g * z1;
  if (k1 > 0) { const z2 = 2.0, ax = 540 - hipS.x * z2, ay = 1080 - ((hipS.y + f.g) / 2) * z2; z = z1 + (z2 - z1) * k1; tx += (ax - tx) * k1; ty += (ay - ty) * k1; }
  if (k2 > 0) { const z2 = 1.62, ax = 540 - hipS.x * z2, ay = 1010 - hipS.y * z2; z = z1 + (z2 - z1) * k2; tx += (ax - tx) * k2; ty += (ay - ty) * k2; }
  const S = (p: Pt): Pt => ({ x: p.x * z + tx, y: p.y * z + ty });
  const at = (k: number) => S(P(k));
  const hip = S(hipS), ear = at(N.orecchioDx), nose = at(N.naso), sho = at(N.spallaDx), elb = at(N.gomitoDx), wri = at(N.polsoDx);
  const ground = S({ x: 0, y: f.g }).y;
  const bx = (f.cx - camx) * z1 + 540;                    // dove sta il corpo sullo schermo (liscio): le scritte di destra lo seguono
  const headTop = ear.y - 62 * z;
  const feet = [S({ x: (f.p[N.allSx][0] + f.p[N.talSx][0]) / 2, y: Math.max(f.p[N.allSx][1], f.p[N.talSx][1]) }), S({ x: (f.p[N.allDx][0] + f.p[N.talDx][0]) / 2, y: Math.max(f.p[N.allDx][1], f.p[N.talDx][1]) })];
  const stance = feet[0].y > feet[1].y ? feet[0] : feet[1];

  // ── tempi ──
  const wideOut = sec(f1s) - 0.7, recapIn = sec(M.end) + 0.15, recapOut = sec(recapEnd) - 0.1;
  const ORDER = ["testa", "relax", "braccia", "postura", "appoggio"] as const;   // l'ordine d'ingresso della reference: sguardo, spalle, gomiti, in alto, gambe
  const on = (id: (typeof ORDER)[number]) => {
    const j = ORDER.indexOf(id);
    const a = interpolate(t, [1.25 + j * 0.36, 1.6 + j * 0.36], [0, 1], { ...CL, easing: EX }) * interpolate(t, [wideOut, wideOut + 0.25], [1, 0], CL);
    const b = interpolate(t, [recapIn + j * 0.09, recapIn + 0.3 + j * 0.09], [0, 1], { ...CL, easing: EX }) * interpolate(t, [recapOut, recapOut + 0.25], [1, 0], CL);
    return Math.max(a, b);
  };
  const seg = (s: number, e: number, a = 0.3, b = 0.25) => interpolate(i, [s + a * fps, s + (a + 0.35) * fps], [0, 1], { ...CL, easing: EX }) * interpolate(i, [e - (b + 0.25) * fps, e - b * fps], [1, 0], CL);
  const kApp = seg(f1s, f1e, 0.35, 0.3), kPost = seg(f2s, f2e, 0.35, 0.3), kRit = seg(M.move, mid, 0.15, 0.1), kPar = seg(mid, M.end, 0.15, 0.1);
  const kCard = interpolate(i, [recapEnd + 4, recapEnd + 12], [0, 1], { ...CL, easing: EX });

  // ── titolo: grande dal fotogramma 0, poi in alto, piccolo; sparisce nei fermo immagine (come nella reference) ──
  const shrink = interpolate(t, [0.8, 1.2], [0, 1], { ...CL, easing: IO });
  const badgeA = 1 - Math.max(push(f1s - 6, f1e + 6), push(f2s - 6, f2e + 6));

  // ── parabola: la testa nell'ultimo secondo e mezzo, come un'onda sotto una linea dritta ──
  const wave: Pt[] = [];
  if (kPar > 0) {
    const y0 = 562, xr = bx + 230;
    for (let j = Math.max(mid, i - 40); j <= i; j++) {
      const g = F[j], ey = (g.p[N.orecchioDx][1] - g.g) * z1;   // quota dell'orecchio rispetto al terreno
      const base = (F[mid].p[N.orecchioDx][1] - F[mid].g) * z1;
      wave.push({ x: xr - (i - j) * 11, y: y0 + Math.max(-22, Math.min(22, (ey - base) * 1.5)) });
    }
  }
  // ── ritmo: un anello che si allarga a ogni arrivo a terra ──
  const last = POSE.contacts.filter((c) => c <= i).pop();
  const beat = last !== undefined ? (i - last) / fps : 9;

  const lx = 350;                                      // bordo destro delle scritte di sinistra
  const rx = Math.min(668, bx + 124);                  // bordo sinistro delle scritte di destra
  const kT = on("testa"), kR = on("relax"), kB = on("braccia"), kP = on("postura"), kA = on("appoggio");
  const eyeY = (ear.y + nose.y) / 2 - 10;

  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
        <OffthreadVideo src={staticFile(bg)} muted style={{ width: 1080, height: 1920 }} />
      </div>
      {/* velo verde scuro in alto (regge il titolo) e un filo in basso */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 620, background: "linear-gradient(180deg, rgba(14,36,8,0.58) 0px, rgba(14,36,8,0.5) 300px, rgba(14,36,8,0) 620px)" }} />
      <div style={{ position: "absolute", left: 0, top: 1600, width: 1080, height: 320, background: "linear-gradient(180deg, rgba(14,36,8,0) 0px, rgba(14,36,8,0.5) 100%)" }} />

      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* 5 · testa: sguardo all'orizzonte (la freccia parte davanti al viso) */}
        {kT > 0 && <Stroke d={arrow({ x: nose.x + 48, y: eyeY }, { x: nose.x + 48 + 210 * kT, y: eyeY })} k={kT} />}
        {/* 3 · relax: punto sulla spalla e filo fino alla scritta */}
        {kR > 0 && (() => { const pts = [{ x: lx + 16, y: 790 }, { x: sho.x - 80, y: 790 }, sho]; return <g><Stroke d={L(...pts)} len={len(...pts)} k={kR} w={7} /><Dot p={sho} k={kR} /></g>; })()}
        {/* 6 · braccia: linee sul braccio, compatte e vicine al corpo */}
        {kB > 0 && (() => { const pts = [sho, elb, wri], lead = [{ x: lx + 16, y: 968 }, { x: elb.x - 26, y: elb.y + 4 }]; return <g><Stroke d={L(...lead)} len={len(...lead)} k={kB} w={7} /><Stroke d={L(...pts)} len={len(...pts)} k={kB} w={10} /><Dot p={elb} k={kB} r={11} /></g>; })()}
        {/* 1 · postura: la freccia verso l'alto sopra la testa */}
        {kP > 0 && <Stroke d={arrow({ x: ear.x - 8, y: headTop - 24 }, { x: ear.x - 8, y: headTop - 24 - 150 * kP })} k={kP} />}
        {/* 4 · appoggio: dalle anche a terra, e la linea a terra fino alla scritta */}
        {kA > 0 && (() => { const bar = [{ x: hip.x - 96, y: ground + 24 }, { x: rx + 22, y: ground + 24 }, { x: rx + 22, y: 1160 }]; return <g><Stroke d={L(hip, { x: hip.x, y: ground + 24 })} dash="20 20" k={kA} w={7} color="#fff" /><Stroke d={L(...bar)} len={len(...bar)} k={kA} w={8} /><Dot p={hip} k={kA} r={11} /></g>; })()}

        {/* fermo immagine 1 · appoggio sotto il baricentro: linea del baricentro (bianca) e linea dell'appoggio (verde) */}
        {kApp > 0 && (() => {
          const a = [{ x: hip.x, y: hip.y }, { x: hip.x, y: ground + 30 }], b = [{ x: stance.x, y: ground - 330 }, { x: stance.x, y: ground + 30 }];
          return <g><Stroke d={L(...a)} dash="18 20" k={kApp} w={7} color="#fff" /><Dot p={hip} k={kApp} r={12} /><Stroke d={L(...b)} len={len(...b)} k={kApp} w={10} /><Ring p={{ x: stance.x, y: ground + 26 }} r={74} a={kApp} /></g>;
        })()}
        {/* fermo immagine 2 · postura: testa, bacino e piedi sulla stessa linea (la linea salta il capo) */}
        {kPost > 0 && (() => {
          const a: Pt = { x: ear.x - 4, y: headTop - 60 }, b: Pt = { x: stance.x, y: ground + 16 };
          const on = (y: number): Pt => ({ x: a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y), y });
          const seg2 = [on(ear.y + 80), b];
          return <g><Stroke d={L(...seg2)} len={len(...seg2)} k={kPost} w={9} /><Dot p={a} k={kPost} r={12} /><Dot p={on(hip.y)} k={kPost} /><Dot p={b} k={kPost} /></g>;
        })()}

        {/* 2 · ritmo: un battito a ogni appoggio */}
        {kRit > 0 && (
          <g opacity={kRit}>
            <Ring p={{ x: stance.x, y: ground + 14 }} r={40 + 150 * Math.min(1, beat / 0.55)} a={interpolate(beat, [0, 0.12, 0.6], [0, 1, 0], CL)} />
            <Ring p={{ x: stance.x, y: ground + 14 }} r={34 + 60 * Math.min(1, beat / 0.4)} a={interpolate(beat, [0, 0.08, 0.5], [0, 1, 0], CL)} />
          </g>
        )}
        {/* 7 · parabola: linea dritta sopra la testa e, sotto, l'onda del passo */}
        {kPar > 0 && wave.length > 2 && (
          <g opacity={kPar}>
            <Stroke d={L({ x: bx - 250, y: 526 }, { x: bx + 250, y: 526 })} w={8} />
            <Stroke d={L(...wave)} w={6} color="#fff" />
          </g>
        )}
      </svg>

      {/* scritte dell'inquadratura larga (si sommano) e del riepilogo */}
      <Label x={rx} y={eyeY - 176} align="left" n={5} lines={["Sguardo", "all'orizzonte"]} k={kT} />
      <Label x={lx} y={700} align="right" n={3} lines={["Spalle", "rilassate"]} k={kR} />
      <Label x={lx} y={900} align="right" n={6} lines={["Braccia", "compatte"]} k={kB} />
      <Label x={ear.x - 44} y={headTop - 190} align="right" n={1} lines={["Postura", "allineata"]} k={kP} />
      <Label x={rx} y={1012} align="left" n={4} lines={["Piede sotto", "il baricentro"]} k={kA} />
      {/* fermo immagine 1 */}
      <Label x={hip.x - 34} y={1170} align="right" lines={["Baricentro"]} k={kApp} color="#fff" />
      <Label x={stance.x + 40} y={1170} align="left" n={4} lines={["Appoggio", "qui sotto"]} k={kApp} />
      {/* fermo immagine 2 */}
      <Label x={ear.x - 40} y={headTop - 60 - LH / 2} align="right" lines={["Testa"]} k={kPost} color="#fff" />
      <Label x={hip.x - 110} y={hip.y - LH / 2} align="right" lines={["Bacino"]} k={kPost} color="#fff" />
      <Label x={stance.x - 70} y={ground - 96} align="right" lines={["Piedi"]} k={kPost} color="#fff" />
      <Label x={676} y={936} align="left" n={1} lines={["Postura:", "tutto in linea"]} k={kPost} />
      {/* in movimento */}
      <Label x={540} y={368} align="center" n={2} lines={["Ritmo", "170-180 passi al minuto"]} k={kRit} />
      <Label x={540} y={364} align="center" n={7} lines={["Parabola", "avanzi, non saltelli"]} k={kPar} />

      {/* titolo: grande all'inizio (occhiello a mano + riquadro), poi il solo riquadro in alto */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 236 + (1 - shrink) * 64, textAlign: "center", opacity: badgeA }}>
        <div style={{ fontFamily: HAND, fontSize: 84, lineHeight: 1, color: "#fff", WebkitTextStroke: "1.6px #fff", transform: "rotate(-3deg)", textShadow: "0 3px 16px rgba(0,0,0,0.6)", opacity: 1 - shrink, height: (1 - shrink) * 104, whiteSpace: "nowrap" }}>{kicker}</div>
        <div style={{ display: "inline-block", background: KIT.mint, color: KIT.deep, fontFamily: SAIRA, fontWeight: 900, fontSize: 132 - 60 * shrink, lineHeight: 1, padding: "2px 30px 12px", border: "4px solid rgba(255,255,255,0.9)", textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap", transform: "rotate(-1.5deg)", boxShadow: "0 10px 26px rgba(0,0,0,0.35)" }}>{title}</div>
      </div>

      {/* cartello finale, sul busto (mai sul volto) */}
      {kCard > 0 && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 900, display: "flex", justifyContent: "center", opacity: kCard, transform: `scale(${0.92 + 0.08 * kCard})` }}>
          <div style={{ position: "relative", backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", color: KIT.ink, fontFamily: SAIRA, fontWeight: 900, fontSize: 76, lineHeight: "82px", textTransform: "uppercase", textAlign: "center", padding: "22px 44px 30px", transform: "rotate(-1.5deg)", boxShadow: "0 14px 34px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
            <div style={{ position: "absolute", left: "50%", top: -18, width: 130, height: 34, marginLeft: -65, transform: "rotate(-3deg)", backgroundColor: "rgba(212,255,186,0.9)", boxShadow: "0 2px 5px rgba(0,0,0,0.18)" }} />
            {follow.map((l, j) => <div key={j} style={{ color: j === follow.length - 1 ? KIT.green : KIT.ink }}>{l}</div>)}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Copertina del reel T1 nel formato della serie LC (occhiello a mano, riga bianca, riquadro verde chiaro, logo): sotto c'è un
 *  fotogramma dello sfondo ingrandito su Daniele (`cx`, `cy` = punto del sorgente da mettere a metà larghezza, y 560). */
export type FormaCoverProps = { bg: string; frame: number; zoom: number; cx: number; cy: number; kicker: string; lines: string[] };
export const FormaCover: React.FC<FormaCoverProps> = ({ bg, frame, zoom, cx, cy, kicker, lines }) => (
  <AbsoluteFill style={{ background: "#0E2208" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - cx * zoom}px, ${560 - cy * zoom}px) scale(${zoom})` }}>
      <OffthreadVideo src={staticFile(bg)} startFrom={frame} muted style={{ width: 1080, height: 1920 }} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,34,8,0) 42%, rgba(24,60,9,0.84) 58%, rgba(14,34,8,0.97) 78%, #0E2208 100%)" }} />
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1040, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <div style={{ fontFamily: HAND, fontSize: 62, lineHeight: 1.1, color: KIT.mint, WebkitTextStroke: `1.4px ${KIT.mint}`, transform: "rotate(-2.5deg)", marginBottom: 20, whiteSpace: "nowrap" }}>{kicker.toLowerCase()}</div>
      <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 112, lineHeight: 1.02, textTransform: "uppercase", color: "#fff", whiteSpace: "nowrap", letterSpacing: 1 }}>{lines[0]}</div>
      <div style={{ marginTop: 14, display: "inline-block", background: KIT.mint, color: KIT.deep, fontFamily: SAIRA, fontWeight: 900, fontSize: 104, lineHeight: 1, padding: "2px 28px 10px", border: "4px solid rgba(255,255,255,0.9)", textTransform: "uppercase", transform: "rotate(-1.5deg)" }}>{lines[1]}</div>
    </div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1478, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile("brand/logo-cn-orizzontale-bianco.png")} style={{ height: 128 }} />
    </div>
  </AbsoluteFill>
);
