import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N5 v2 (16/12) «la rete»: divulgazione scientifica leggera, tutta costruita su due forme.
   1) LA RETE DI NEURONI: nodi e collegamenti che crescono DIETRO Daniele (scontorno) mentre il fondo si scurisce: apertura e sigla BDNF.
   2) LA LENTE A CAPSULA: un tondo (la lente del microscopio) che si apre in una capsula scura con la scritta; dentro la lente un piccolo disegno animato.
   Modi di `eneuro`:
   "open"  = apertura: rete che cresce dietro la persona + cartello del titolo (leggibile dal fotogramma 0), che esce a `onAt[0]`; il fondo resta fino alla fine.
   "acro"  = sigla gigante (BDNF): ogni lettera si accende quando Daniele dice la sua parola, e la parola compare sotto. `onAt`: sigla, poi una per parola.
   "list"  = «BDNF = …»: il neurone a sinistra cresce, si ripara, si accende; a destra le tre parole. `onAt`: una per riga, poi la riga finale.
   "brain" = lente con il cervello: puntini (nuovi neuroni), zona che si accende, poi le parole in successione. `onAt`: puntini, zona, parola 1, parola 2…
   "link"  = lente con due neuroni: il collegamento si ispessisce. "duo" = due capsule piccole (i due benefici). "mem" = lente con due barre che salgono.
   "focus" = messa a fuoco: tutto si sfoca tranne un cerchio attorno a Daniele, con il mirino; capsula con la parola se c'è `big`.
   Icona del cervello: Material Design Icons (Apache 2.0). */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const CW = 924, CX = (W - CW) / 2;
const GLASS: React.CSSProperties = { background: "linear-gradient(155deg, rgba(32,46,38,0.95) 0%, rgba(18,26,22,0.96) 60%, rgba(12,18,16,0.97) 100%)", border: "2px solid rgba(212,255,186,0.26)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.35)" };
const BRAIN = "M21.33,12.91C21.42,14.46 20.71,15.95 19.44,16.86L20.21,18.35C20.44,18.8 20.47,19.33 20.27,19.8C20.08,20.27 19.69,20.64 19.21,20.8L18.42,21.05C18.25,21.11 18.06,21.14 17.88,21.14C17.37,21.14 16.89,20.91 16.56,20.5L14.44,18C13.55,17.85 12.71,17.47 12,16.9C11.5,17.05 11,17.13 10.5,17.13C9.62,17.13 8.74,16.86 8,16.34C7.47,16.5 6.93,16.57 6.38,16.56C5.59,16.57 4.81,16.41 4.08,16.11C2.65,15.47 1.7,14.07 1.65,12.5C1.57,11.78 1.69,11.05 2,10.39C1.71,9.64 1.68,8.82 1.93,8.06C2.3,7.11 3,6.32 3.87,5.82C4.45,4.13 6.08,3 7.87,3.12C9.47,1.62 11.92,1.46 13.7,2.75C14.12,2.64 14.56,2.58 15,2.58C16.36,2.55 17.65,3.15 18.5,4.22C20.54,4.75 22,6.57 22.08,8.69C22.13,9.8 21.83,10.89 21.22,11.82C21.29,12.18 21.33,12.54 21.33,12.91M16.33,11.5C16.9,11.57 17.35,12 17.35,12.57A1,1 0 0,1 16.35,13.57H15.72C15.4,14.47 14.84,15.26 14.1,15.86C14.35,15.95 14.61,16 14.87,16.07C20,16 19.4,12.87 19.4,12.82C19.34,11.39 18.14,10.27 16.71,10.33A1,1 0 0,1 15.71,9.33A1,1 0 0,1 16.71,8.33C17.94,8.36 19.12,8.82 20.04,9.63C20.09,9.34 20.12,9.04 20.12,8.74C20.06,7.5 19.5,6.42 17.25,6.21C16,3.25 12.85,4.89 12.85,5.81V5.81C12.82,6.04 13.06,6.53 13.1,6.56A1,1 0 0,1 14.1,7.56C14.1,8.11 13.65,8.56 13.1,8.56V8.56C12.57,8.54 12.07,8.34 11.67,8C11.19,8.31 10.64,8.5 10.07,8.56V8.56C9.5,8.61 9.03,8.21 9,7.66C8.92,7.1 9.33,6.61 9.88,6.56C10.04,6.54 10.82,6.42 10.82,5.79V5.79C10.82,5.13 11.07,4.5 11.5,4C10.58,3.75 9.59,4.08 8.59,5.29C6.75,5 6,5.25 5.45,7.2C4.5,7.67 4,8 3.78,9C4.86,8.78 5.97,8.87 7,9.25C7.5,9.44 7.78,10 7.59,10.54C7.4,11.06 6.82,11.32 6.3,11.13C5.57,10.81 4.75,10.79 4,11.07C3.68,11.34 3.68,11.9 3.68,12.34C3.68,13.08 4.05,13.77 4.68,14.17C5.21,14.44 5.8,14.58 6.39,14.57C6.24,14.31 6.11,14.04 6,13.76C5.81,13.22 6.1,12.63 6.64,12.44C7.18,12.25 7.77,12.54 7.96,13.08C8.36,14.22 9.38,15 10.58,15.13C11.95,15.06 13.17,14.25 13.77,13C14,11.62 15.11,11.5 16.33,11.5M18.33,18.97L17.71,17.67L17,17.83L18,19.08L18.33,18.97M13.68,10.36C13.7,9.83 13.3,9.38 12.77,9.33C12.06,9.29 11.37,9.53 10.84,10C10.27,10.58 9.97,11.38 10,12.19A1,1 0 0,0 11,13.19C11.57,13.19 12,12.74 12,12.19C12,11.92 12.07,11.65 12.23,11.43C12.35,11.33 12.5,11.28 12.66,11.28C13.21,11.31 13.68,10.9 13.68,10.36Z";

export const BRAIN_PATH = BRAIN;

// ── la rete di neuroni (nodi su una griglia mossa, collegamenti tra vicini) ──
const rnd = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const COLS = 6, ROWS = 9;
const NODES = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS, r = Math.floor(i / COLS);
  return { x: (c + 0.5) * 180 + (rnd(i, 1) - 0.5) * 128, y: 46 + (r + 0.5) * 176 + (rnd(i, 2) - 0.5) * 124, r: 6 + rnd(i, 3) * 9 };
});
const LINKS: [number, number][] = [];
NODES.forEach((_, i) => {
  const c = i % COLS, r = Math.floor(i / COLS);
  if (c < COLS - 1 && rnd(i, 4) > 0.18) LINKS.push([i, i + 1]);
  if (r < ROWS - 1 && rnd(i, 5) > 0.22) LINKS.push([i, i + COLS]);
  if (c < COLS - 1 && r < ROWS - 1 && rnd(i, 6) > 0.62) LINKS.push([i, i + COLS + 1]);
  if (c > 0 && r < ROWS - 1 && rnd(i, 7) > 0.7) LINKS.push([i, i + COLS - 1]);
});
const Net: React.FC<{ ox: number; oy: number; grow: number; t: number; op: number }> = ({ ox, oy, grow, t, op }) => {
  const dist = NODES.map((n) => Math.hypot(n.x - ox, (n.y - oy) * 0.8)), R = grow * 1500;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: op, filter: "drop-shadow(0 0 8px rgba(212,255,186,0.5))" }}>
      {LINKS.map(([a, b], i) => {
        const [n0, n1] = dist[a] <= dist[b] ? [a, b] : [b, a], k = interpolate(R, [dist[n0], dist[n1] + 1], [0, 1], CL);
        if (k <= 0) return null;
        const p0 = NODES[n0], p1 = NODES[n1], x2 = p0.x + (p1.x - p0.x) * k, y2 = p0.y + (p1.y - p0.y) * k;
        const f = (t * (0.35 + rnd(i, 8) * 0.4) + rnd(i, 9)) % 1, pulse = k >= 1 && i % 3 === 0;
        return (
          <g key={i}>
            <line x1={p0.x} y1={p0.y} x2={x2} y2={y2} stroke={KIT.mint} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
            {pulse ? <circle cx={p0.x + (p1.x - p0.x) * f} cy={p0.y + (p1.y - p0.y) * f} r={6} fill="#fff" opacity={Math.sin(Math.PI * f)} /> : null}
          </g>
        );
      })}
      {NODES.map((n, i) => {
        const a = interpolate(R - dist[i], [0, 90], [0, 1], CL);
        if (a <= 0) return null;
        const tw = 1 + 0.18 * Math.sin(t * 2.4 + i * 1.3), pop = interpolate(a, [0, 0.6, 1], [0, 1.35, 1]);
        return <circle key={i} cx={n.x} cy={n.y} r={n.r * pop * tw} fill={i % 4 === 0 ? "#fff" : KIT.mint} opacity={0.92} />;
      })}
    </svg>
  );
};
const Dim: React.FC<{ k: number }> = ({ k }) => (
  <>
    <AbsoluteFill style={{ backdropFilter: `blur(${(k * 7).toFixed(1)}px) saturate(${(1 - 0.4 * k).toFixed(2)})`, WebkitBackdropFilter: `blur(${(k * 7).toFixed(1)}px) saturate(${(1 - 0.4 * k).toFixed(2)})` }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(12,30,10,${0.72 * k}) 0%, rgba(12,26,14,${0.68 * k}) 55%, rgba(10,18,12,${0.62 * k}) 100%)` }} />
  </>
);
const Cut: React.FC<{ src: string; from: number }> = ({ src, from }) => (
  <Sequence from={from} layout="none">
    <OffthreadVideo transparent muted src={staticFile(src)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
  </Sequence>
);

// ── piccoli disegni dentro la lente (viewBox 100×100) ──
type Draw = "brain" | "link" | "mem" | "target";
const Lens: React.FC<{ draw: Draw; l: number; t: number; cues?: number[]; local?: number }> = ({ draw, l, t, cues = [], local = 0 }) => {
  if (draw === "brain") {
    const dots = local - (cues[0] ?? 0), zone = local - (cues[1] ?? 0);
    const zk = interpolate(zone, [0, 10], [0, 1], { ...CL, easing: EX });
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        <g transform="translate(11 12) scale(3.3)">
          <path d={BRAIN} fill="#fff" opacity={0.94} />
        </g>
        {/* nuovi neuroni: puntini che si accendono dentro il cervello */}
        {[[30, 40], [44, 27], [62, 30], [74, 46], [36, 56], [58, 60], [68, 38], [25, 50]].map(([x, y], i) => {
          const a = interpolate(dots - i * 3, [0, 5, 10], [0, 1.5, 1], CL), tw = 0.75 + 0.25 * Math.sin(t * 5 + i * 1.9);
          return a > 0 ? <circle key={i} cx={x} cy={y} r={3.1 * a} fill={KIT.mint} opacity={tw} style={{ filter: "drop-shadow(0 0 3px rgba(212,255,186,0.9))" }} /> : null;
        })}
        {/* la zona evidenziata (ippocampo) */}
        {zone >= 0 ? (
          <>
            {[0, 14].map((o) => { const f = ((zone + o) % 28) / 28; return <circle key={o} cx={51} cy={50} r={9 + f * 16} fill="none" stroke="#95FF00" strokeWidth={2.2} opacity={0.85 * (1 - f)} />; })}
            <circle cx={51} cy={50} r={10.5 * zk} fill="#95FF00" opacity={0.95} style={{ filter: "drop-shadow(0 0 6px rgba(149,255,0,0.9))" }} />
          </>
        ) : null}
      </svg>
    );
  }
  if (draw === "link") {
    const k = interpolate(l - 10, [0, 34], [0, 1], { ...CL, easing: Easing.bezier(0.4, 0, 0.3, 1) }), w = 2.5 + k * 9, f = (t * 0.9) % 1;
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: "visible" }}>
        {[[26, 62, -1], [74, 38, 1]].map(([x, y, s], i) => (
          <g key={i} stroke={KIT.mint} strokeWidth={2.6} strokeLinecap="round">
            <line x1={x} y1={y} x2={x - s * 14} y2={y - 17} /><line x1={x} y1={y} x2={x - s * 19} y2={y + 4} /><line x1={x} y1={y} x2={x - s * 9} y2={y + 19} />
          </g>
        ))}
        <line x1={26} y1={62} x2={74} y2={38} stroke={KIT.mint} strokeWidth={w} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 ${(2 + k * 5).toFixed(1)}px rgba(212,255,186,0.9))` }} />
        <circle cx={26 + 48 * f} cy={62 - 24 * f} r={3 + k * 3} fill="#fff" opacity={Math.sin(Math.PI * f)} />
        <circle cx={26} cy={62} r={11} fill={KIT.mint} /><circle cx={74} cy={38} r={11} fill={KIT.mint} />
        <circle cx={26} cy={62} r={4.5} fill={KIT.deep} /><circle cx={74} cy={38} r={4.5} fill={KIT.deep} />
      </svg>
    );
  }
  if (draw === "mem") {
    // memoria: una pila di livelli che si riempie
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        {[0, 1, 2].map((i) => {
          const a = interpolate(l - 8 - i * 7, [0, 10], [0, 1], { ...CL, easing: EX }), y = 64 - i * 19;
          return (
            <g key={i}>
              <rect x={24} y={y} width={52} height={13} rx={6.5} fill="rgba(255,255,255,0.16)" />
              <rect x={24} y={y} width={52 * a} height={13} rx={6.5} fill={KIT.mint} />
            </g>
          );
        })}
      </svg>
    );
  }
  // concentrazione: cerchi che si stringono sul punto
  const k = interpolate(l - 6, [0, 26], [0, 1], { ...CL, easing: EX });
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx={50} cy={50} r={34 - k * 4} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
      <circle cx={50} cy={50} r={34 - k * 15} fill="none" stroke={KIT.mint} strokeWidth={4.5} />
      <circle cx={50} cy={50} r={7.5 * (0.6 + 0.4 * k) * (1 + 0.1 * Math.sin(t * 5))} fill={KIT.mint} />
      {[0, 90, 180, 270].map((a) => <line key={a} x1={50} y1={50 - 44 + k * 4} x2={50} y2={50 - 34 + k * 4} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${a} 50 50)`} />)}
    </svg>
  );
};

// capsula con la lente a sinistra: prima il tondo, poi si apre
const Capsule: React.FC<{ top: number; h: number; l: number; out: number; draw: Draw; t: number; cues?: number[]; local?: number; children: React.ReactNode }> = ({ top, h, l, out, draw, t, cues, local, children }) => {
  const pop = interpolate(l, [0, 5, 10], [0, 1.08, 1], CL), open = interpolate(l - 5, [0, 13], [0, 1], { ...CL, easing: EX }), w = h + (CW - h) * open, D = h - 28;
  return (
    <div style={{ position: "absolute", left: CX, top, width: w, height: h, borderRadius: h / 2, overflow: "hidden", opacity: (1 - out) * Math.min(1, l / 3), transform: `translateY(${(out * 36).toFixed(1)}px) scale(${open > 0 ? 1 : pop})`, transformOrigin: `${h / 2}px 50%`, ...GLASS }}>
      <div style={{ position: "absolute", left: 12, top: 12, width: D, height: D, borderRadius: "50%", background: "radial-gradient(circle at 38% 30%, #24512F 0%, #183C09 55%, #10260A 100%)", border: `4px solid ${KIT.mint}`, boxShadow: "inset 0 0 22px rgba(0,0,0,0.45), 0 0 16px rgba(212,255,186,0.25)", transform: `scale(${pop})` }}>
        <Lens draw={draw} l={l} t={t} cues={cues} local={local} />
      </div>
      <div style={{ position: "absolute", left: h + 6, top: 0, width: CW - h - 40, height: h - 4, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", opacity: interpolate(open, [0.35, 0.9], [0, 1], CL) }}>{children}</div>
    </div>
  );
};
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const Big: React.FC<{ t: string; w: number; max: number; a: number; lime?: boolean }> = ({ t, w, max, a, lime }) => (
  <div style={{ clipPath: a < 1 ? "inset(-10px -40px -4px -40px)" : undefined }}>
    <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(t, w, max), lineHeight: 1.08, color: lime ? KIT.mint : "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5, opacity: a > 0 ? 1 : 0, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{t}</div>
  </div>
);
const Small: React.FC<{ t: string; a: number; size?: number }> = ({ t, a, size = 64 }) => (
  <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: size, lineHeight: 1.06, color: KIT.mint, whiteSpace: "nowrap", opacity: a }}>{t}</div>
);

export const ENeuro: React.FC<P<"eneuro">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode;
  const inK = el.hardIn ? 1 : interpolate(local, [0, 10], [0, 1], CL), outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const k = Math.min(inK, 1 - outK), ox = (el.cx ?? 0.5) * W, oy = (el.cyP ?? 0.3) * H;
  const TW = CW - 270 - 40;

  if (mode === "open" || mode === "acro") {
    const lines = el.lines ?? [], cardOut = mode === "open" ? cueF(el, 0, fps, el.dur - 0.4) : 0;
    // la rete parte già visibile attorno alla testa e cresce; nella sigla è tutta accesa
    const grow = mode === "open" ? interpolate(local, [0, 20, 110], [0.3, 0.5, 1.1], { ...CL, easing: Easing.out(Easing.quad) }) : 1.1;
    const co = interpolate(local - cardOut, [0, 9], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
    const letters = (el.letters ?? "").split(""), words = el.words ?? [], c0 = cueF(el, 0, fps, 0.1);
    const LS = Math.min(330, Math.floor(880 / (Math.max(1, letters.length) * 0.56)));
    const lit = (i: number) => local - cueF(el, i + 1, fps, 1.5 + i * 0.6);
    return (
      <AbsoluteFill>
        <Dim k={k} />
        <Net ox={ox} oy={oy} grow={grow} t={t} op={k * 0.95} />
        {el.cut ? <Cut src={el.cut} from={Math.round((el.cutFrom ?? 0) * fps)} /> : null}
        {mode === "open" && co < 1 ? (
          <div style={{ position: "absolute", left: CX, top: T, width: CW, padding: "30px 0 38px 0", borderRadius: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: 1 - co, transform: `translateY(${(co * 50).toFixed(1)}px) scale(${interpolate(local, [0, 9], [1.035, 1], { ...CL, easing: EX }).toFixed(4)})`, ...GLASS }}>
            {/* tre nodi sul bordo: il cartello è agganciato alla rete */}
            {[0.2, 0.5, 0.8].map((x, i) => <div key={i} style={{ position: "absolute", left: CW * x - 11, top: -12, width: 22, height: 22, borderRadius: "50%", backgroundColor: KIT.mint, boxShadow: "0 0 14px rgba(212,255,186,0.8)", transform: `scale(${(1 + 0.2 * Math.sin(t * 3 + i * 2)).toFixed(3)})` }} />)}
            {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 110, 104), lineHeight: 1.06, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{s}</div>)}
            {el.box ? <div style={{ backgroundColor: KIT.mint, color: KIT.ink, padding: "0 24px 8px 24px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, CW - 170, 128), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div> : null}
          </div>
        ) : null}
        {mode === "acro" ? <div style={{ position: "absolute", left: 0, top: T - 150, width: W, height: H - T + 150, background: "linear-gradient(180deg, rgba(12,30,10,0) 0%, rgba(12,30,10,0.74) 26%, rgba(10,20,12,0.84) 100%)" }} /> : null}
        {mode === "acro" ? (
          <div style={{ position: "absolute", left: 0, top: T, width: W, opacity: 1 - outK }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
              {letters.map((ch, i) => {
                const a = interpolate(local - c0 - i * 2.5, [0, 4, 9], [0, 1.14, 1], CL), on = lit(i) >= 0, b = 1 + 0.1 * interpolate(lit(i), [0, 4, 12], [0, 1, 0], CL);
                return <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: LS, lineHeight: 0.92, width: LS * 0.56, textAlign: "center", color: on ? KIT.mint : "#fff", textShadow: on ? "0 0 34px rgba(212,255,186,0.55), 0 8px 30px rgba(0,0,0,0.6)" : SOFT, opacity: a > 0 ? 1 : 0, transform: `scale(${(a * b).toFixed(3)})` }}>{ch}</div>;
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 15, marginTop: 18 }}>
              {words.map((wd, i) => {
                const a = interpolate(lit(i), [0, 9], [0, 1], { ...CL, easing: EX });
                return <div key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(64, Math.min(78, Math.floor(950 / (words.join(" ").length * 0.4)))), lineHeight: 1.08, color: "#fff", textShadow: SOFT, opacity: a, transform: `translateY(${((1 - a) * 26).toFixed(1)}px)`, whiteSpace: "nowrap" }}><span style={{ color: KIT.mint }}>{wd.slice(0, 1)}</span>{wd.slice(1)}</div>;
              })}
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
    );
  }

  if (mode === "list") {
    const rows = el.rows ?? [], RH = 86, NH = rows.length * RH, cues = rows.map((_, i) => local - cueF(el, i, fps, 1 + i * 0.8)), cf = local - cueF(el, rows.length, fps, 4);
    const grow = interpolate(cues[0] ?? 0, [0, 22], [0, 1], { ...CL, easing: EX }), heal = interpolate(cues[1] ?? -1, [0, 12], [0, 1], { ...CL, easing: EX }), alive = cues[2] ?? -1;
    const head = el.head ?? "";
    return (
      <AbsoluteFill style={{ opacity: k }}>
        <div style={{ position: "absolute", left: 0, top: T - 150, width: W, height: H - T + 150, background: "linear-gradient(180deg, rgba(12,30,10,0) 0%, rgba(12,30,10,0.78) 26%, rgba(10,20,12,0.86) 100%)" }} />
        <div style={{ position: "absolute", left: CX, top: T, width: CW, display: "flex", alignItems: "center", gap: 18 }}>
          {el.big ? <div style={{ backgroundColor: KIT.mint, color: KIT.ink, padding: "0 18px 6px 18px", borderRadius: 12, fontFamily: SAIRA, fontWeight: 900, fontSize: 84, lineHeight: 1.08, transform: `scale(${interpolate(local, [0, 5, 10], [0.7, 1.08, 1], CL).toFixed(3)})` }}>{el.big}</div> : null}
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(head, CW - 250, 70, 0.39), lineHeight: 1.05, color: "#fff", textShadow: SOFT, whiteSpace: "nowrap", opacity: interpolate(local - 5, [0, 9], [0, 1], CL) }}>{head}</div>
        </div>
        {/* il neurone: cresce, si ripara, resta acceso */}
        <svg width={250} height={NH} viewBox={`0 0 250 ${NH}`} style={{ position: "absolute", left: CX, top: T + 98, overflow: "visible", filter: "drop-shadow(0 0 8px rgba(212,255,186,0.5))" }}>
          {[[-58, -52], [-74, -8], [-52, 44], [10, -70], [16, 66]].map(([dx, dy], i) => {
            const a = interpolate(grow, [i * 0.12, 0.5 + i * 0.12], [0, 1], CL);
            return (
              <g key={i} stroke={KIT.mint} strokeWidth={6} strokeLinecap="round" opacity={a > 0 ? 1 : 0}>
                <line x1={92} y1={NH / 2} x2={92 + dx * a} y2={NH / 2 + dy * a} />
                {a >= 1 ? <line x1={92 + dx} y1={NH / 2 + dy} x2={92 + dx * 1.3 + dy * 0.2} y2={NH / 2 + dy * 1.3 - dx * 0.2} strokeWidth={4} /> : null}
              </g>
            );
          })}
          {/* assone con l'interruzione che si chiude */}
          <line x1={92} y1={NH / 2} x2={92 + 62 * grow} y2={NH / 2} stroke={KIT.mint} strokeWidth={8} strokeLinecap="round" />
          <line x1={92 + 62 + 34 * (1 - heal)} y1={NH / 2} x2={92 + 62 + 34 + 62 * grow} y2={NH / 2} stroke={KIT.mint} strokeWidth={8} strokeLinecap="round" opacity={grow > 0.6 ? 1 : 0} />
          {heal > 0 && heal < 1 ? <circle cx={92 + 79} cy={NH / 2} r={8 + heal * 26} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - heal} /> : null}
          {heal >= 1 ? <line x1={92 + 56} y1={NH / 2} x2={92 + 100} y2={NH / 2} stroke={KIT.mint} strokeWidth={8} strokeLinecap="round" /> : null}
          {alive >= 0 ? [0, 16].map((o) => { const f = ((alive + o) % 32) / 32; return <circle key={o} cx={92} cy={NH / 2} r={30 + f * 46} fill="none" stroke={KIT.mint} strokeWidth={4} opacity={0.8 * (1 - f)} />; }) : null}
          <circle cx={92} cy={NH / 2} r={30 * interpolate(grow, [0, 0.4], [0.5, 1], CL)} fill={alive >= 0 ? KIT.mint : "#1B3A12"} stroke={KIT.mint} strokeWidth={7} />
          <circle cx={92} cy={NH / 2} r={10} fill={alive >= 0 ? KIT.deep : KIT.mint} />
        </svg>
        <div style={{ position: "absolute", left: CX + 280, top: T + 98, width: CW - 280 }}>
          {rows.map((s, i) => {
            const a = interpolate(cues[i], [0, 11], [0, 1], { ...CL, easing: EX });
            return <div key={i} style={{ height: RH, display: "flex", alignItems: "center" }}><Big t={s} w={CW - 300} max={84} a={a} /></div>;
          })}
        </div>
        {el.foot ? <div style={{ position: "absolute", left: CX + 280, top: T + 98 + NH + 2, opacity: interpolate(cf, [0, 9], [0, 1], CL), transform: `translateY(${((1 - interpolate(cf, [0, 9], [0, 1], { ...CL, easing: EX })) * 20).toFixed(1)}px)` }}><Small t={el.foot} a={1} size={76} /></div> : null}
      </AbsoluteFill>
    );
  }

  if (mode === "brain") {
    const labels = el.labels ?? [], h = 270, cDots = cueF(el, 0, fps, 0.6), cZone = cueF(el, 1, fps, 2);
    const cl = labels.map((_, i) => local - cueF(el, i + 2, fps, 3 + i)), cur = cl.reduce((acc, v, i) => (v >= 0 ? i : acc), -1);
    return (
      <AbsoluteFill>
        <Capsule top={T} h={h} l={local} out={outK} draw="brain" t={t} cues={[cDots, cZone]} local={local}>
          {cur >= 0 ? <Big key={cur} t={labels[cur]} w={TW} max={108} a={interpolate(cl[cur], [0, 10], [0, 1], { ...CL, easing: EX })} lime={cur > 0} /> : null}
        </Capsule>
      </AbsoluteFill>
    );
  }

  if (mode === "link" || mode === "mem") {
    const h = 250, c1 = local - cueF(el, 0, fps, 0.4), c2 = local - cueF(el, 1, fps, 1.2);
    return (
      <AbsoluteFill>
        <Capsule top={T} h={h} l={local} out={outK} draw={mode === "link" ? "link" : "mem"} t={t}>
          {mode === "link" && el.small ? <Small t={el.small} a={interpolate(c1, [0, 9], [0, 1], CL)} size={fit(el.small, CW - h - 40, 68, 0.39)} /> : null}
          <Big t={el.big ?? ""} w={CW - h - 60} max={116} a={interpolate(mode === "link" ? c2 : c1, [0, 11], [0, 1], { ...CL, easing: EX })} lime={mode === "link"} />
          {mode === "mem" && el.small ? <Small t={el.small} a={interpolate(c2, [0, 9], [0, 1], CL)} size={fit(el.small, CW - h - 40, 68, 0.39)} /> : null}
        </Capsule>
      </AbsoluteFill>
    );
  }

  if (mode === "duo") {
    const items: [string, Draw][] = [[el.a ?? "", "mem"], [el.b ?? "", "target"]], h = 126, gap = 16;
    return (
      <AbsoluteFill>
        {items.map(([s, d], i) => {
          const l = local - cueF(el, i, fps, 0.2 + i * 0.8);
          if (l < 0) return null;
          const pop = interpolate(l, [0, 5, 10], [0, 1.08, 1], CL), open = interpolate(l - 4, [0, 12], [0, 1], { ...CL, easing: EX }), fs = fit(s, 560, 84), full = h + 40 + s.length * fs * 0.5 + 44, w = h + (full - h) * open;
          return (
            <div key={i} style={{ position: "absolute", left: CX + (i ? 70 : 0), top: T + i * (h + gap), width: w, height: h, borderRadius: h / 2, overflow: "hidden", opacity: 1 - outK, transform: `translateY(${(outK * 30).toFixed(1)}px) scale(${open > 0 ? 1 : pop})`, transformOrigin: `${h / 2}px 50%`, ...GLASS }}>
              <div style={{ position: "absolute", left: 9, top: 9, width: h - 22, height: h - 22, borderRadius: "50%", background: "radial-gradient(circle at 38% 30%, #24512F 0%, #183C09 55%, #10260A 100%)", border: `3px solid ${KIT.mint}` }}><Lens draw={d} l={l} t={t} /></div>
              <div style={{ position: "absolute", left: h + 16, top: 0, height: h - 6, display: "flex", alignItems: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5, opacity: interpolate(open, [0.3, 0.9], [0, 1], CL) }}>{s}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }

  // focus: messa a fuoco attorno a Daniele
  const fx = (el.cx ?? 0.5) * W, fy = (el.cyP ?? 0.3) * H, r1 = el.r ?? 330, c0 = cueF(el, 0, fps, 0.3);
  const fk = el.hardIn ? 1 : interpolate(local - c0, [0, 22], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.15, 1) }), R = interpolate(fk, [0, 1], [1500, r1]) + Math.sin(t * 2.2) * 4;
  const mask = `radial-gradient(circle at ${fx}px ${fy}px, transparent ${R.toFixed(0)}px, #000 ${(R + 90).toFixed(0)}px)`;
  const bk = fk * (1 - outK), h = 250, c1 = local - cueF(el, 1, fps, 1.2), c2 = local - cueF(el, 2, fps, 2.4), B = 64;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backdropFilter: `blur(${(9 * bk).toFixed(1)}px) brightness(${(1 - 0.3 * bk).toFixed(2)}) saturate(${(1 - 0.3 * bk).toFixed(2)})`, WebkitBackdropFilter: `blur(${(9 * bk).toFixed(1)}px) brightness(${(1 - 0.3 * bk).toFixed(2)}) saturate(${(1 - 0.3 * bk).toFixed(2)})`, maskImage: mask, WebkitMaskImage: mask }} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: bk, filter: "drop-shadow(0 0 8px rgba(212,255,186,0.55))" }}>
        <circle cx={fx} cy={fy} r={R + 8} fill="none" stroke={KIT.mint} strokeWidth={4} opacity={0.85} />
        {/* mirino: quattro angoli */}
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => {
          const d = (R + 8) * 0.7071 + 34, x = fx + sx * d, y = fy + sy * d;
          return <polyline key={i} points={`${x - sx * B},${y} ${x},${y} ${x},${y - sy * B}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />;
        })}
      </svg>
      {el.big ? (
        <Capsule top={T} h={h} l={local - c0 - 6} out={outK} draw="target" t={t}>
          <Big t={el.big} w={CW - h - 60} max={104} a={interpolate(c1, [0, 11], [0, 1], { ...CL, easing: EX })} />
          {el.small ? <Small t={el.small} a={interpolate(c2, [0, 9], [0, 1], CL)} size={fit(el.small, CW - h - 40, 68, 0.39)} /> : null}
        </Capsule>
      ) : null}
    </AbsoluteFill>
  );
};
