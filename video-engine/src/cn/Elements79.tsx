import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* SERIE Q, secondo giro (16/12) «le feste»: identità calda e quotidiana, Natale appena accennato (lucine, carta, bigliettini), pochi testi.
   Un solo tipo, `efesta`, con un motivo diverso per ogni reel:
   Q1 la strada con le luci (`road`, `roadcard`) · Q2 il bigliettino e il calore (`tag`, `glow`) · Q3 i passi e il cronometro (`timer`, `stops`, `timer3`)
   Q4 il calendario (`week`, `tags`, `times`) · Q5 la sveglia (`dawn`) · Q6 il regalo e le scene DIETRO Daniele (`scene`, `words`)
   Q7 il piatto (`plate`) · Q8 le due righe (`blocks`) · Q9 i due cerchi e l'anno (`venn`, `year`).
   Modi comuni: `title` (cartello del titolo leggibile dal fotogramma 0, decorazione secondo `motif`), `caps` (righe grandi sul busto), `word` (riga in corsivo con il tratto a mano).
   Niente calorie, bilance, tossine o cibo «da compensare»: il brief della serie li esclude. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const WARM = "#FFD58A", CREAM = "#FFF7E8", NIGHT = "#16261D";
const SHADOW = "0 22px 58px rgba(0,0,0,0.46), 0 4px 12px rgba(0,0,0,0.28)";
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.7), 0 0 5px rgba(8,12,8,0.8)";
const paper = (): React.CSSProperties => ({ backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover" });
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const e = Math.min(a1, a0 + Math.PI * 2 - 0.002), p = (a: number) => `${(cx + r * Math.sin(a)).toFixed(2)} ${(cy - r * Math.cos(a)).toFixed(2)}`;
  return `M${p(a0)} A${r} ${r} 0 ${e - a0 > Math.PI ? 1 : 0} 1 ${p(e)}`;
};

// filo di lucine: `lit(i)` = quanto è accesa la lampadina i (0-1)
const Festoon: React.FC<{ w: number; sag: number; n: number; lit: (i: number) => number; t: number; wire?: string; r?: number }> = ({ w, sag, n, lit, t, wire = "rgba(24,31,34,0.6)", r = 10 }) => {
  const y = (u: number) => 5 + sag * (1 - (2 * u - 1) ** 2);
  const d = Array.from({ length: 25 }, (_, i) => `${i ? "L" : "M"}${((w * i) / 24).toFixed(1)} ${y(i / 24).toFixed(1)}`).join(" ");
  return (
    <svg width={w} height={sag + r * 5 + 10} viewBox={`0 0 ${w} ${sag + r * 5 + 10}`} style={{ display: "block", overflow: "visible" }}>
      <path d={d} fill="none" stroke={wire} strokeWidth={Math.max(2, r * 0.3)} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.5) / n, a = Math.max(0, Math.min(1, lit(i))) * (0.82 + 0.18 * Math.sin(t * 3.1 + i * 1.9)), cx = w * u, cy = y(u) + r + r * 0.6;
        return (
          <g key={i}>
            <rect x={cx - r * 0.3} y={y(u)} width={r * 0.6} height={r * 0.7} fill={wire} />
            <circle cx={cx} cy={cy} r={r * 2.7} fill={WARM} opacity={0.36 * a} />
            <circle cx={cx} cy={cy} r={r} fill={a > 0.04 ? WARM : "#a9aca4"} opacity={0.5 + 0.5 * a} />
          </g>
        );
      })}
    </svg>
  );
};

const Swoosh: React.FC<{ w: number; k: number; color?: string; seed?: number }> = ({ w, k, color = WARM, seed = 0 }) => {
  const d = `M6 ${16 + (seed % 2) * 4} C ${w * 0.22} ${4 + seed * 2}, ${w * 0.42} ${26 - seed * 2}, ${w * 0.62} 14 S ${w * 0.9} ${8 + seed * 3}, ${w - 6} ${18 - seed * 2}`;
  return <svg width={w} height={34} viewBox={`0 0 ${w} 34`} style={{ display: "block", overflow: "visible" }}><path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, k))} /></svg>;
};

// cronometro: l'arco verde va da mezzogiorno in senso orario fino a `frac` di giro (60 minuti = un giro)
const Stopwatch: React.FC<{ size: number; frac: number; ink?: string; fill?: string; face?: string }> = ({ size, frac, ink = KIT.ink, fill = KIT.green, face = "#fff" }) => {
  const a = Math.max(0.0001, Math.min(1, frac)) * Math.PI * 2;
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 100 110" style={{ display: "block", overflow: "visible" }}>
      <rect x={44} y={1} width={12} height={10} rx={2.5} fill={ink} />
      <rect x={75} y={14} width={10} height={7} rx={2} fill={ink} transform="rotate(42 80 17.5)" />
      <circle cx={50} cy={60} r={45} fill={face} stroke={ink} strokeWidth={3.4} />
      {Array.from({ length: 12 }, (_, i) => {
        const q = (i * Math.PI) / 6, big = i % 3 === 0, r0 = 45 - (big ? 8 : 4.5);
        return <line key={i} x1={50 + r0 * Math.sin(q)} y1={60 - r0 * Math.cos(q)} x2={50 + 43 * Math.sin(q)} y2={60 - 43 * Math.cos(q)} stroke={ink} strokeWidth={big ? 2.4 : 1.3} strokeLinecap="round" opacity={0.75} />;
      })}
      <path d={arc(50, 60, 33, 0, a)} fill="none" stroke={fill} strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
};

// sveglia: `ring` 0-1 = quanto sta suonando; lancette in radianti
const Alarm: React.FC<{ size: number; ring: number; t: number; hh: number; mm: number; ink?: string; face?: string; nums?: boolean }> = ({ size, ring, t, hh, mm, ink = KIT.ink, face = "#fff" }) => {
  const sh = ring * 3.4 * Math.sin(t * 71);
  return (
    <svg width={size} height={size * 1.08} viewBox="0 0 120 130" style={{ display: "block", overflow: "visible", transform: `rotate(${sh.toFixed(2)}deg)` }}>
      <line x1={32} y1={106} x2={22} y2={124} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <line x1={88} y1={106} x2={98} y2={124} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={30} cy={30} r={16} fill={WARM} stroke={ink} strokeWidth={3.4} transform={`rotate(${(ring * 7 * Math.sin(t * 71 + 1)).toFixed(2)} 30 30)`} />
      <circle cx={90} cy={30} r={16} fill={WARM} stroke={ink} strokeWidth={3.4} transform={`rotate(${(ring * 7 * Math.sin(t * 71 + 2.4)).toFixed(2)} 90 30)`} />
      <rect x={56} y={12} width={8} height={16} rx={3} fill={ink} />
      <circle cx={60} cy={72} r={45} fill={face} stroke={ink} strokeWidth={3.8} />
      {Array.from({ length: 12 }, (_, i) => {
        const q = (i * Math.PI) / 6, big = i % 3 === 0, r0 = 45 - (big ? 9 : 5);
        return <line key={i} x1={60 + r0 * Math.sin(q)} y1={72 - r0 * Math.cos(q)} x2={60 + 42.5 * Math.sin(q)} y2={72 - 42.5 * Math.cos(q)} stroke={ink} strokeWidth={big ? 2.6 : 1.3} strokeLinecap="round" opacity={0.7} />;
      })}
      <line x1={60} y1={72} x2={60 + 20 * Math.sin(hh)} y2={72 - 20 * Math.cos(hh)} stroke={ink} strokeWidth={4.6} strokeLinecap="round" />
      <line x1={60} y1={72} x2={60 + 31 * Math.sin(mm)} y2={72 - 31 * Math.cos(mm)} stroke={KIT.green} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={60} cy={72} r={4} fill={ink} />
      {ring > 0.05 ? [-1, 1].map((s) => [0, 1].map((j) => <path key={`${s}${j}`} d={`M${60 + s * (62 + j * 10)} ${14 - j * 4} q${s * 7} 12 0 ${24 + j * 8}`} fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" opacity={ring * (0.45 + 0.4 * Math.sin(t * 20 + j * 2))} />)) : null}
    </svg>
  );
};

// piatto visto dall'alto: k = 0 posate ai lati, 1 posate appoggiate sul piatto
const Plate: React.FC<{ size: number; k: number; ink?: string }> = ({ size, k, ink = KIT.ink }) => {
  const e = Math.max(0, Math.min(1, k)), fx = 20 + 66 * e, kx = 180 - 62 * e, rot = 38 * e;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>
      <circle cx={100} cy={100} r={72} fill="#fff" stroke={ink} strokeWidth={4.2} />
      <circle cx={100} cy={100} r={49} fill="none" stroke={ink} strokeWidth={2.4} opacity={0.3} />
      <g transform={`translate(${fx.toFixed(1)} 100) rotate(${rot.toFixed(1)})`} fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <line x1={0} y1={-22} x2={0} y2={62} />
        <path d="M-10 -62 L-10 -40 Q-10 -24 0 -22 Q10 -24 10 -40 L10 -62" />
        <line x1={0} y1={-62} x2={0} y2={-38} />
      </g>
      <g transform={`translate(${kx.toFixed(1)} 100) rotate(${rot.toFixed(1)})`}>
        <path d="M0 -64 Q15 -44 11 -6 L0 -6 Z" fill={ink} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
        <line x1={2} y1={-6} x2={2} y2={62} stroke={ink} strokeWidth={7} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// anello dell'anno: tratto breve (Natale → Epifania) e tratto lungo (Epifania → Natale)
const Year: React.FC<{ size: number; k0: number; k1: number; ink?: string }> = ({ size, k0, k1, ink = KIT.ink }) => {
  const A0 = (354 * Math.PI) / 180, A1 = (366 * Math.PI) / 180, B0 = (6 * Math.PI) / 180;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
      <circle cx={50} cy={50} r={40} fill="none" stroke={ink} strokeWidth={2.2} opacity={0.22} />
      {Array.from({ length: 12 }, (_, i) => { const q = (i * Math.PI) / 6; return <line key={i} x1={50 + 31 * Math.sin(q)} y1={50 - 31 * Math.cos(q)} x2={50 + 34.5 * Math.sin(q)} y2={50 - 34.5 * Math.cos(q)} stroke={ink} strokeWidth={1.6} strokeLinecap="round" opacity={0.5} />; })}
      {k1 > 0 ? <path d={arc(50, 50, 40, B0, B0 + (A0 - B0) * Math.min(1, k1))} fill="none" stroke={KIT.green} strokeWidth={9} strokeLinecap="round" /> : null}
      {k0 > 0 ? <path d={arc(50, 50, 40, A0, A0 + (A1 - A0) * Math.min(1, k0))} fill="none" stroke="#E0A23C" strokeWidth={9} strokeLinecap="round" /> : null}
      {/* due tacche sottili ai due giorni: il tratto breve (12 giorni) deve restare visibile fra l'una e l'altra */}
      {[A0, B0].map((q, i) => <line key={`d${i}`} x1={50 + 33 * Math.sin(q)} y1={50 - 33 * Math.cos(q)} x2={50 + 47.5 * Math.sin(q)} y2={50 - 47.5 * Math.cos(q)} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />)}
    </svg>
  );
};

// la strada al tramonto con i fili di lucine che vengono incontro (Q1): solo oggetti, nessuna persona
const Road: React.FC<{ t: number }> = ({ t }) => {
  const VX = 540, VY = 980, SP = 0.24, ph = (t * SP / 0.5) % 1, ph2 = (t * SP / 0.9) % 1;
  const dash = Array.from({ length: 10 }, (_, i) => 0.5 + ((i + 1 - ph + 10) % 10) * 0.5);
  const rows = Array.from({ length: 6 }, (_, j) => 0.42 + ((j + 1 - ph2 + 6) % 6) * 0.9).sort((a, b) => b - a);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="q1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12241b" /><stop offset="0.5" stopColor="#2b4a3a" /><stop offset="0.86" stopColor="#c58a55" /><stop offset="1" stopColor="#f3c580" /></linearGradient>
        <linearGradient id="q1road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2f2b" /><stop offset="1" stopColor="#141815" /></linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={VY + 62} fill="url(#q1sky)" />
      <rect x={0} y={VY + 60} width={W} height={H - VY - 60} fill="#101a14" />
      <ellipse cx={VX} cy={VY + 60} rx={520} ry={70} fill="#ffd9a0" opacity={0.3} />
      <polygon points={`${VX - 71},${VY + 60} ${VX + 71},${VY + 60} ${VX + 1150},${H} ${VX - 1150},${H}`} fill="url(#q1road)" />
      {dash.map((d, i) => {
        const y1 = VY + 520 / (d + 0.16), y2 = Math.min(H + 40, VY + 520 / d), w1 = 11 / (d + 0.16), w2 = 11 / d;
        return y1 > VY + 62 ? <polygon key={i} points={`${VX - w1},${y1} ${VX + w1},${y1} ${VX + w2},${y2} ${VX - w2},${y2}`} fill={CREAM} opacity={Math.min(0.85, 0.2 + 1 / d)} /> : null;
      })}
      {rows.map((d, j) => {
        const s = 1 / d, xl = VX - 700 * s, xr = VX + 700 * s, top = VY - 560 * s, base = VY + 520 * s, sag = 74 * s, r = Math.max(2.2, 15 * s), o = interpolate(d, [4.6, 5.4], [1, 0], CL);
        const yy = (u: number) => top + sag * (1 - (2 * u - 1) ** 2);
        const dd = Array.from({ length: 17 }, (_, i) => `${i ? "L" : "M"}${(xl + ((xr - xl) * i) / 16).toFixed(1)} ${yy(i / 16).toFixed(1)}`).join(" ");
        return (
          <g key={j} opacity={o}>
            <line x1={xl} y1={top} x2={xl} y2={base} stroke="#0c120e" strokeWidth={Math.max(2, 9 * s)} />
            <line x1={xr} y1={top} x2={xr} y2={base} stroke="#0c120e" strokeWidth={Math.max(2, 9 * s)} />
            <path d={dd} fill="none" stroke="#0c120e" strokeWidth={Math.max(1.4, 3.4 * s)} />
            {Array.from({ length: 9 }, (_, i) => {
              const u = (i + 0.5) / 9, cx = xl + (xr - xl) * u, cy = yy(u) + r * 1.5, a = 0.82 + 0.18 * Math.sin(t * 3.3 + i * 1.7 + j);
              return <g key={i}><circle cx={cx} cy={cy} r={r * 3} fill={WARM} opacity={0.3 * a} /><circle cx={cx} cy={cy} r={r} fill={WARM} opacity={a} /></g>;
            })}
          </g>
        );
      })}
    </svg>
  );
};

// percorso che sale serpeggiando dietro Daniele (Q6)
const route = (u: number) => ({ x: 540 + (170 + 250 * u) * Math.sin(u * 6.6 + 0.4), y: 1500 - 1440 * u });

export const EFesta: React.FC<P<"efesta">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [], items = el.items ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX });
  const cardT: React.CSSProperties = { opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 46 + outK * 50).toFixed(1)}px)` };
  const cue = (i: number, def: number) => local - cueF(el, i, fps, def);
  const pop = (c: number) => interpolate(c, [0, 4, 9], [0, 1.07, 1], CL);
  const fade = (c: number, n = 8) => interpolate(c, [0, n], [0, 1], CL);
  const cutV = el.cut ? <Sequence from={Math.round((el.cutFrom ?? 0) * fps)} layout="none"><OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} /></Sequence> : null;

  if (mode === "title") {
    const tone = el.tone ?? "paper", motif = el.motif ?? "luci", ink = tone === "paper" ? KIT.ink : "#fff";
    const bg: React.CSSProperties = tone === "paper" ? paper() : tone === "deep" ? { background: `linear-gradient(165deg, ${KIT.green} 0%, ${KIT.deep} 72%)` } : { background: "linear-gradient(160deg, rgba(38,30,22,0.96) 0%, rgba(20,17,14,0.97) 100%)", border: "2px solid rgba(255,213,138,0.34)" };
    const boxS: React.CSSProperties = tone === "paper" ? { backgroundColor: KIT.green, color: CREAM } : tone === "deep" ? { backgroundColor: KIT.mint, color: KIT.deep } : { backgroundColor: WARM, color: KIT.ink };
    const side = motif === "sveglia" || motif === "piatto" || motif === "anno", ribbon = motif === "regalo";
    const TW = side ? CW - 300 : ribbon ? CW - 176 : CW - 96, c0 = cue(0, 99), ring = c0 >= 0 ? interpolate(c0, [0, 3, 40, 52], [0, 1, 1, 0], CL) : 0;
    const text = (
      <div style={{ display: "flex", flexDirection: "column", alignItems: side || ribbon ? "flex-start" : "center", gap: 2 }}>
        {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, TW, 96), lineHeight: 1.05, color: ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>)}
        {el.box ? <div style={{ ...boxS, marginTop: 6, padding: "0 20px 7px 20px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, TW - 44, 104), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div> : null}
      </div>
    );
    const swing = motif === "tag" ? 1.1 * Math.sin(t * 1.5) : 0;
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, opacity: 1 - outK, transform: `translateY(${(outK * 60).toFixed(1)}px) rotate(${swing.toFixed(2)}deg)`, transformOrigin: "50% -70px" }}>
        {motif === "tag" ? <svg width={120} height={74} viewBox="0 0 120 74" style={{ position: "absolute", left: CW / 2 - 60, top: -48, overflow: "visible" }}><path d="M60 0 L44 66 M60 0 L76 66" stroke={WARM} strokeWidth={5} strokeLinecap="round" fill="none" /></svg> : null}
        <div style={{ position: "relative", borderRadius: motif === "calendario" ? 22 : 34, overflow: "hidden", boxShadow: SHADOW, ...bg }}>
          {motif === "calendario" ? <div style={{ height: 34, backgroundColor: KIT.green }} /> : null}
          {ribbon ? <div style={{ position: "absolute", left: 66, top: 0, bottom: 0, width: 46, backgroundColor: KIT.green, boxShadow: "inset 6px 0 0 rgba(255,255,255,0.14), inset -6px 0 0 rgba(0,0,0,0.14)" }} /> : null}
          <div style={{ display: "flex", flexDirection: side ? "row" : "column", alignItems: "center", gap: side ? 30 : 6, padding: side ? "24px 34px 28px 34px" : ribbon ? "26px 20px 30px 136px" : motif === "tag" ? "44px 0 28px 0" : "16px 0 28px 0" }}>
            {motif === "luci" ? <Festoon w={CW - 70} sag={26} n={11} t={t} wire={tone === "paper" ? "rgba(24,31,34,0.6)" : "rgba(255,255,255,0.5)"} lit={(i) => interpolate(local - 3 - i * 3, [0, 8], [0, 1], CL)} /> : null}
            {motif === "tag" ? <div style={{ position: "absolute", left: CW / 2 - 17, top: 10, width: 34, height: 34, borderRadius: "50%", backgroundColor: "rgba(20,16,12,0.78)", border: `4px solid ${WARM}`, boxSizing: "border-box" }} /> : null}
            {motif === "passi" ? (() => {
              const w = CW - 150, k = interpolate(local, [0, durF], [0.04, 0.96], CL), yy = (u: number) => 30 + 16 * Math.sin(u * 9.4);
              return (
                <svg width={w} height={64} viewBox={`0 0 ${w} 64`} style={{ display: "block", overflow: "visible", marginTop: 6 }}>
                  {Array.from({ length: 30 }, (_, i) => { const u = (i + 0.5) / 30; return <circle key={i} cx={w * u} cy={yy(u)} r={u <= k ? 6.5 : 5} fill={u <= k ? KIT.green : ink} opacity={u <= k ? 1 : 0.3} />; })}
                  <circle cx={w * k} cy={yy(k)} r={17} fill={KIT.green} /><circle cx={w * k} cy={yy(k)} r={7} fill={CREAM} />
                  <circle cx={w - 4} cy={yy(1)} r={13} fill="none" stroke={ink} strokeWidth={4} opacity={0.6} />
                </svg>
              );
            })() : null}
            {motif === "calendario" ? (
              <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                {["L", "M", "M", "G", "V", "S", "D"].map((d, i) => { const on = [1, 3, 5].indexOf(i), a = on >= 0 ? interpolate(local - 18 - on * 16, [0, 7], [0, 1], CL) : 0; return <div key={i} style={{ width: 66, height: 66, borderRadius: 12, boxSizing: "border-box", border: `3px solid rgba(24,31,34,${a > 0 ? 0 : 0.32})`, backgroundColor: `rgba(73,118,46,${a.toFixed(3)})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 40, color: a > 0.5 ? "#fff" : "rgba(24,31,34,0.6)" }}>{d}</div>; })}
              </div>
            ) : null}
            {motif === "righe" ? <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 9, margin: "10px 0 4px 0" }}><div style={{ width: interpolate(local, [0, 14], [60, 250], { ...CL, easing: EX }), height: 7, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.45)" }} /><div style={{ width: interpolate(local, [6, 22], [60, 560], { ...CL, easing: EX }), height: 7, borderRadius: 4, backgroundColor: WARM }} /></div> : null}
            {motif === "sveglia" ? <Alarm size={220} ring={ring} t={t} hh={-0.9 + t * 0.02} mm={t * 0.5} ink={tone === "paper" ? KIT.ink : "#0f1412"} /> : null}
            {motif === "piatto" ? <div style={{ margin: "0 -6px 0 -10px", flexShrink: 0 }}><Plate size={216} k={interpolate(local, [durF - 50, durF - 30], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) })} ink={KIT.ink} /></div> : null}
            {motif === "anno" ? <div style={{ margin: "0 -4px 0 -8px", flexShrink: 0 }}><Year size={200} k0={1} k1={interpolate(local, [10, durF - 20], [0, 1], CL)} ink={ink} /></div> : null}
            {text}
          </div>
          {ribbon ? (
            <svg width={190} height={120} viewBox="0 0 190 120" style={{ position: "absolute", left: -6, top: -8, overflow: "visible", transform: `scale(${(1 + 0.03 * Math.sin(t * 2.2)).toFixed(3)})`, transformOrigin: "95px 70px" }}>
              <path d="M95 70 C40 10 0 30 18 66 C28 86 70 80 95 70 Z" fill={KIT.green} stroke={KIT.deep} strokeWidth={4} strokeLinejoin="round" />
              <path d="M95 70 C150 10 190 30 172 66 C162 86 120 80 95 70 Z" fill={KIT.green} stroke={KIT.deep} strokeWidth={4} strokeLinejoin="round" />
              <path d="M88 74 L62 118 M102 74 L128 118" stroke={KIT.green} strokeWidth={15} strokeLinecap="round" />
              <circle cx={95} cy={70} r={15} fill={KIT.deep} />
            </svg>
          ) : null}
        </div>
      </div>
    );
  }

  if (mode === "caps") {
    // righe grandi direttamente sul busto; `box` = ultima riga in riquadro; `hi` = riga in lime
    const all = el.box ? [...lines, el.box] : lines;
    return (
      <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: 1 - outK }}>
        {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 78, lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(local - 1) }}>{el.small}</div> : null}
        {all.map((s, i) => {
          const c = cue(i, 0.1 + i * 0.35), k = interpolate(c, [0, 9], [0, 1], { ...CL, easing: EX }), isBox = !!el.box && i === all.length - 1, fs = fit(s, isBox ? 880 : 960, el.max ?? 150);
          return (
            <div key={i} style={{ visibility: k <= 0 ? "hidden" : "visible", clipPath: `inset(${((1 - k) * 100).toFixed(1)}% -30px -30px -30px)`, transform: `translateY(${((1 - k) * 30).toFixed(1)}px)` }}>
              <div style={isBox ? { backgroundColor: CREAM, color: KIT.ink, padding: "0 24px 8px 24px", borderRadius: 16, boxShadow: SHADOW, fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.08, textTransform: "uppercase", whiteSpace: "nowrap" } : { fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.02, color: el.hi === s ? "#95FF00" : "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (mode === "word") {
    const c0 = cue(0, 0.15), c1 = cue(1, 0.7), big = el.big ?? "", fs = Math.max(96, Math.min(el.max ?? 170, Math.floor(960 / (big.length * 0.4))));
    return (
      <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
        {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", letterSpacing: 4, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(c0) }}>{el.small}</div> : null}
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fs, lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", clipPath: `inset(-10px ${((1 - interpolate(c1, [0, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) })) * 100).toFixed(1)}% -28px -10px)` }}>{big}</div>
        <div style={{ marginTop: 2 }}><Swoosh w={Math.min(820, big.length * fs * 0.36)} k={interpolate(c1, [12, 26], [0, 1], CL)} seed={big.length % 3} /></div>
      </div>
    );
  }

  if (mode === "words") {
    // una parola in corsivo alla volta, con i puntini di avanzamento
    const idx = items.reduce((a, _, i) => (cue(i, i * 1.2) >= 0 ? i : a), -1);
    if (idx < 0) return null;
    const c = cue(idx, idx * 1.2), s = items[idx], fs = Math.max(96, Math.min(el.max ?? 190, Math.floor(940 / (s.length * 0.4))));
    return (
      <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fs, lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(c, 6), transform: `translateY(${((1 - interpolate(c, [0, 9], [0, 1], { ...CL, easing: EX })) * 26).toFixed(1)}px)` }}>{s}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 14 }}>{items.map((_, i) => <div key={i} style={{ width: i === idx ? 54 : 16, height: 16, borderRadius: 8, backgroundColor: i <= idx ? WARM : "rgba(255,255,255,0.5)", boxShadow: "0 2px 10px rgba(0,0,0,0.5)" }} />)}</div>
      </div>
    );
  }

  if (mode === "road") {
    // Q1: inserto a tutto schermo sull'inquadratura dei «30-40 minuti»
    const c0 = cue(0, 0.2), c1 = cue(1, 1.0), c2 = cue(2, 1.6), big = el.big ?? "";
    return (
      <AbsoluteFill style={{ backgroundColor: NIGHT, opacity: inK * (1 - outK) }}>
        <Road t={t} />
        <div style={{ position: "absolute", left: 0, top: 210, width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 84, lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(cue(3, 0.05)) }}>{el.small}</div> : null}
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(400, Math.floor(1000 / (big.length * 0.5))), lineHeight: 0.98, color: CREAM, textShadow: "0 6px 0 rgba(10,16,12,0.45), 0 14px 50px rgba(0,0,0,0.6)", whiteSpace: "nowrap", transform: `scale(${pop(c0).toFixed(3)})`, opacity: c0 >= 0 ? 1 : 0 }}>{big}</div>
          {el.unit ? <div style={{ marginTop: 4, backgroundColor: CREAM, color: KIT.ink, padding: "0 30px 10px 30px", borderRadius: 18, fontFamily: SAIRA, fontWeight: 900, fontSize: 150, lineHeight: 1.06, textTransform: "uppercase", whiteSpace: "nowrap", boxShadow: SHADOW, transform: `scale(${pop(c1).toFixed(3)})`, opacity: c1 >= 0 ? 1 : 0 }}>{el.unit}</div> : null}
          {el.note ? <div style={{ marginTop: 22, fontFamily: SERIF, fontStyle: "italic", fontSize: 96, lineHeight: 1.0, color: WARM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(c2) }}>{el.note}</div> : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "roadcard") {
    // Q1, chiusura: la strada in movimento dentro una finestra sotto il mento
    const hh = 250, sc = 0.64;
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, ...cardT }}>
        <div style={{ position: "relative", height: hh, borderRadius: 34, overflow: "hidden", boxShadow: SHADOW, border: `3px solid ${CREAM}`, backgroundColor: NIGHT }}>
          <div style={{ position: "absolute", left: CW / 2 - 540 * sc, top: hh * 0.52 - 980 * sc, width: W, height: H, transform: `scale(${sc})`, transformOrigin: "0 0" }}><Road t={t} /></div>
          {el.big ? <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.big, CW - 80, 104, 0.4), lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(cue(0, 0.3)) }}>{el.big}</div> : null}
        </div>
      </div>
    );
  }

  if (mode === "glow") {
    // Q2: il calore che torna, DIETRO Daniele (`cut` = scontorno) + riga sotto il mento
    const k = interpolate(local, [0, durF * 0.75], [0.25, 1], CL) * inK * (1 - outK), c0 = cue(0, 0.3), cx = el.fx ?? 0.5, cy = el.fy ?? 0.42;
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ backgroundColor: `rgba(30,18,8,${(0.52 * inK * (1 - outK)).toFixed(3)})` }} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at ${cx * 100}% ${cy * 100}%, rgba(255,214,140,${(0.92 * k).toFixed(3)}) 0%, rgba(255,170,90,${(0.55 * k).toFixed(3)}) 26%, rgba(255,170,90,0) 60%)` }} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 1, 2].map((i) => { const u = ((t * 0.55 + i / 3) % 1 + 1) % 1; return <circle key={i} cx={cx * W} cy={cy * H} r={260 + u * 620} fill="none" stroke={WARM} strokeWidth={7 - u * 5} opacity={(1 - u) * 0.6 * k} />; })}
        </svg>
        {cutV}
        <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
          {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", letterSpacing: 4, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(cue(1, 0.05)) }}>{el.small}</div> : null}
          {el.big ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(96, Math.min(180, Math.floor(960 / ((el.big ?? "").length * 0.4)))), lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(c0), transform: `scale(${(0.92 + 0.08 * fade(c0, 12)).toFixed(3)})` }}>{el.big}</div> : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "tag") {
    // Q2: il bigliettino appeso (frase di accompagnamento, non attribuita al parlato)
    const sw = 1.6 * Math.sin(t * 1.7) * (1 - 0.4 * inK) - (1 - inK) * 7;
    return (
      <div style={{ position: "absolute", left: CX + 60, top: T, width: CW - 120, opacity: Math.min(1, inK * 1.8) * (1 - outK), transform: `rotate(${sw.toFixed(2)}deg) translateY(${(outK * 40).toFixed(1)}px)`, transformOrigin: "50% -80px" }}>
        <svg width={120} height={80} viewBox="0 0 120 80" style={{ position: "absolute", left: (CW - 120) / 2 - 60, top: -52, overflow: "visible" }}><path d="M60 0 L44 70 M60 0 L76 70" stroke={WARM} strokeWidth={5} strokeLinecap="round" fill="none" /></svg>
        <div style={{ position: "relative", borderRadius: 30, ...paper(), boxShadow: SHADOW, padding: "52px 0 30px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <div style={{ position: "absolute", left: (CW - 120) / 2 - 17, top: 12, width: 34, height: 34, borderRadius: "50%", backgroundColor: "rgba(20,16,12,0.78)", border: `4px solid ${KIT.green}`, boxSizing: "border-box" }} />
          {lines.map((s, i) => (
            <React.Fragment key={i}>
              <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 220, 104), lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>
              {i === 0 && el.box ? <div style={{ backgroundColor: KIT.green, color: CREAM, margin: "4px 0 2px 0", padding: "0 22px 8px 22px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, CW - 270, 112), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap", transform: `scale(${pop(cue(0, 0.5)).toFixed(3)})` }}>{el.box}</div> : null}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (mode === "timer") {
    // Q3: schermata numerica a tutto schermo con il cronometro
    const c0 = cue(0, 0.2), k = interpolate(c0, [0, 22], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), frac = (el.frac ?? 1 / 3) * k, big = el.big ?? "";
    const wipe = el.hardOut ? 0 : interpolate(local, [durF - 10, durF], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) });
    return (
      <AbsoluteFill style={{ ...paper(), opacity: el.hardIn ? 1 : fade(local, 5), clipPath: `inset(0 0 ${(wipe * 100).toFixed(1)}% 0)` }}>
        <div style={{ position: "absolute", left: 0, top: 236, width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ position: "relative", width: 700, height: 770 }}>
            <Stopwatch size={700} frac={frac} />
            <div style={{ position: "absolute", left: 0, top: 70, width: 700, height: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 380, lineHeight: 1, color: KIT.ink, transform: `scale(${(1 + 0.05 * Math.sin(Math.PI * Math.min(1, k))).toFixed(3)})` }}>{big}</div>
          </div>
          {el.unit ? <div style={{ marginTop: 26, backgroundColor: KIT.green, color: CREAM, padding: "0 34px 12px 34px", borderRadius: 20, fontFamily: SAIRA, fontWeight: 900, fontSize: 170, lineHeight: 1.06, textTransform: "uppercase", whiteSpace: "nowrap", transform: `scale(${pop(cue(1, 0.7)).toFixed(3)})` }}>{el.unit}</div> : null}
          {el.small ? <div style={{ marginTop: 20, fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, 940, 96, 0.4), lineHeight: 1.0, color: KIT.ink, whiteSpace: "nowrap", opacity: fade(cue(2, 1.2)) }}>{el.small}</div> : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "timer3") {
    // Q3: «20, 45 o 60 minuti?» + riga di accompagnamento
    const marks = el.marks ?? [], vals = marks.map((m) => Math.min(1, (parseFloat(m) || 0) / 60));
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, padding: "16px 0 24px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, ...paper(), boxShadow: SHADOW, ...cardT }}>
        {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 100, 92), lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>)}
        <div style={{ display: "flex", gap: 44, marginTop: 2 }}>
          {marks.map((m, i) => {
            const c = cue(i, 0.3 + i * 0.6), k = interpolate(c, [0, 14], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
            return (
              <div key={i} style={{ position: "relative", width: 168, height: 185, opacity: 0.35 + 0.65 * fade(c, 5), transform: `scale(${(1 + 0.08 * Math.sin(Math.PI * k)).toFixed(3)})` }}>
                <Stopwatch size={168} frac={vals[i] * k} />
                <div style={{ position: "absolute", left: 0, top: 17, width: 168, height: 168, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 70, lineHeight: 1, color: KIT.ink }}>{m}</div>
              </div>
            );
          })}
        </div>
        {el.note ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.note, CW - 70, 80, 0.4), lineHeight: 1.0, color: KIT.green, whiteSpace: "nowrap", opacity: fade(cue(marks.length, 2.2)) }}>{el.note}</div> : null}
      </div>
    );
  }

  if (mode === "stops") {
    // Q3: le tre conseguenze, come tappe lungo il percorso (freccia in giù = si riduce, in su = migliora)
    const dirs = el.dirs ?? [];
    return (
      <div style={{ position: "absolute", left: CX + 40, top: T, width: CW - 80, borderRadius: 34, padding: "18px 0 22px 0", ...paper(), boxShadow: SHADOW, ...cardT }}>
        <div style={{ position: "absolute", left: 84, top: 56, bottom: 60, width: 0, borderLeft: `6px dotted rgba(24,31,34,0.35)` }} />
        {items.map((s, i) => {
          const c = cue(i, 0.3 + i * 1.3), a = pop(c), up = dirs[i] === "up";
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, padding: "5px 0 5px 44px", opacity: 0.28 + 0.72 * fade(c, 5) }}>
              <div style={{ width: 82, height: 82, borderRadius: "50%", backgroundColor: c >= 0 ? KIT.green : KIT.paper, border: `5px solid ${c >= 0 ? KIT.green : "rgba(24,31,34,0.35)"}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${(c >= 0 ? a : 1).toFixed(3)})`, flexShrink: 0 }}>
                <svg width={46} height={46} viewBox="0 0 46 46" style={{ transform: up ? "rotate(180deg)" : undefined, opacity: c >= 0 ? 1 : 0 }}><path d="M23 6 L23 38 M10 26 L23 39 L36 26" fill="none" stroke={CREAM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 300, 92), lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (mode === "week") {
    // Q4: il foglio del calendario; i giorni `on` si timbrano uno alla volta, poi il numero
    const on = el.on ?? [], c0 = cue(0, 0.3), c1 = cue(1, 1.4), hit = interpolate(c1, [0, 4, 10], [0, 1, 0], CL);
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, ...cardT }}>
        <div style={{ position: "relative", borderRadius: 22, overflow: "hidden", ...paper(), boxShadow: SHADOW }}>
          <div style={{ height: 40, backgroundColor: KIT.green }} />
          <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "16px 0 4px 0" }}>
            {["L", "M", "M", "G", "V", "S", "D"].map((d, i) => {
              const o = on.indexOf(i), c = o >= 0 ? c0 - o * 14 : -1, a = o >= 0 ? interpolate(c, [0, 3, 8], [0, 1.15, 1], CL) : 0;
              return (
                <div key={i} style={{ position: "relative", width: 112, height: 112, borderRadius: 16, boxSizing: "border-box", border: "3px solid rgba(24,31,34,0.3)", display: "flex", alignItems: "flex-start", justifyContent: "flex-start" }}>
                  <span style={{ margin: "2px 0 0 10px", fontFamily: SAIRA, fontWeight: 900, fontSize: 44, lineHeight: 1.1, color: "rgba(24,31,34,0.55)" }}>{d}</span>
                  {a > 0 ? <div style={{ position: "absolute", left: 40, top: 40, width: 62, height: 62, borderRadius: "50%", backgroundColor: KIT.green, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${a.toFixed(3)}) rotate(-8deg)` }}><svg width={36} height={36} viewBox="0 0 44 44"><path d="M8 23 L18 33 L36 12" fill="none" stroke={CREAM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg></div> : null}
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 18, padding: "0 0 16px 0", opacity: c1 >= 0 ? 1 : 0, transform: `scale(${(1 + hit * 0.06).toFixed(3)})` }}>
            <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 150, lineHeight: 1.0, color: KIT.green, whiteSpace: "nowrap" }}>{el.big}</span>
            <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.small ?? "", 560, 84), lineHeight: 1.0, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.small}</span>
          </div>
        </div>
        <svg width={70} height={70} viewBox="0 0 70 70" style={{ position: "absolute", right: -14, top: -22, overflow: "visible", transform: `rotate(${(8 * Math.sin(t * 1.3)).toFixed(1)}deg)` }}><path d="M35 2 L42 28 L68 35 L42 42 L35 68 L28 42 L2 35 L28 28 Z" fill={WARM} stroke={KIT.ink} strokeWidth={3} strokeLinejoin="round" /></svg>
      </div>
    );
  }

  if (mode === "tags") {
    // etichette che compaiono una alla volta (Q4: corsa, camminata, corsa-camminata)
    return (
      <div style={{ position: "absolute", left: 60, top: T, width: W - 120, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px 18px", opacity: 1 - outK }}>
        {items.map((s, i) => { const c = cue(i, 0.2 + i * 0.7), a = pop(c); return <div key={i} style={{ ...paper(), boxShadow: SHADOW, borderRadius: 60, padding: "2px 40px 10px 40px", fontFamily: SAIRA, fontWeight: 900, fontSize: el.max ?? 88, lineHeight: 1.1, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", opacity: c >= 0 ? 1 : 0, transform: `scale(${a.toFixed(3)})` }}>{s}</div>; })}
      </div>
    );
  }

  if (mode === "times") {
    // Q4: schermata numerica, la stessa ora spezzata in due o in tre
    const rows = el.rows ?? [], wipe = el.hardIn ? 1 : interpolate(local, [0, 9], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
    return (
      <AbsoluteFill style={{ ...paper(), clipPath: `inset(${((1 - wipe) * 100).toFixed(1)}% 0 0 0)`, opacity: 1 - outK }}>
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 60, backgroundColor: KIT.green }} />
        <div style={{ position: "absolute", left: 0, top: el.small ? 330 : 150, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 70 }}>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 104, lineHeight: 1.0, color: KIT.green, whiteSpace: "nowrap" }}>{el.small}</div> : null}
          {rows.map(([n, m, u], i) => {
            const c = cue(i, 0.3 + i * 1.4), cnt = parseInt(n, 10) || 1, a = fade(c, 6);
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: a }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 22, transform: `scale(${(c >= 0 ? pop(c) : 1).toFixed(3)})` }}>
                  <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 250, lineHeight: 0.95, color: KIT.ink }}>{n}</span>
                  <span style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 150, lineHeight: 0.95, color: KIT.green }}>×</span>
                  <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 250, lineHeight: 0.95, color: KIT.ink }}>{m}</span>
                  <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 100, lineHeight: 0.95, color: KIT.ink, textTransform: "uppercase" }}>{u}</span>
                </div>
                <div style={{ display: "flex", gap: 14, width: 860 }}>
                  {Array.from({ length: cnt }, (_, j) => <div key={j} style={{ flex: 1, height: 44, borderRadius: 14, backgroundColor: "rgba(24,31,34,0.14)", overflow: "hidden" }}><div style={{ width: `${(interpolate(c - 4 - j * 6, [0, 10], [0, 1], CL) * 100).toFixed(1)}%`, height: "100%", backgroundColor: KIT.green }} /></div>)}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "dawn") {
    // Q5: pagina dell'alba con la sveglia che suona; le lancette girano senza fermarsi su un'ora precisa
    const sun = interpolate(local, [0, durF], [0, 1], CL), wipe = el.hardOut ? 0 : interpolate(local, [durF - 10, durF], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) });
    const ring = interpolate(local, [2, 6, durF - 16, durF - 8], [0, 1, 1, 0], CL), all = el.box ? [...lines, el.box] : lines;
    // entra salendo dal basso (mai in dissolvenza: la sveglia non deve vedersi in trasparenza sul volto)
    const rise = el.hardIn ? 1 : interpolate(local, [0, 8], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
    return (
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #1c2a44 0%, #5a4a6e 38%, #e08f5a 64%, #ffd08a 78%, #1b2a20 78.1%, #121b15 100%)", clipPath: `inset(${((1 - rise) * 100).toFixed(1)}% 0 ${(wipe * 100).toFixed(1)}% 0)` }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><clipPath id="q5sky"><rect x={0} y={0} width={W} height={H * 0.78} /></clipPath></defs>
          <g clipPath="url(#q5sky)">
            <circle cx={540} cy={H * 0.78 + 90 - sun * 150} r={330} fill="#ffe3a8" opacity={0.3} />
            <circle cx={540} cy={H * 0.78 + 90 - sun * 150} r={190} fill="#fff1c9" />
          </g>
        </svg>
        <div style={{ position: "absolute", left: 0, top: 120, width: W, display: "flex", justifyContent: "center" }}><Alarm size={520} ring={ring} t={t} hh={t * 0.9} mm={t * 5.2} face={CREAM} /></div>
        <div style={{ position: "absolute", left: 0, top: 740, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          {all.map((s, i) => {
            const c = cue(i, 0.25 + i * 0.4), k = interpolate(c, [0, 9], [0, 1], { ...CL, easing: EX }), isBox = !!el.box && i === all.length - 1, fs = fit(s, isBox ? 860 : 940, 170);
            return <div key={i} style={{ opacity: Math.min(1, k * 2), transform: `translateY(${((1 - k) * 30).toFixed(1)}px)`, ...(isBox ? { backgroundColor: CREAM, color: KIT.ink, padding: "0 26px 10px 26px", borderRadius: 18, boxShadow: SHADOW } : { color: "#fff", textShadow: SOFT }), fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.06, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>;
          })}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "scene") {
    // Q6: atmosfera DIETRO Daniele (`cut`): percorsi nuovi, lucine, corsa in compagnia + una riga in corsivo sotto il mento
    const v = el.variant ?? "luci", vis = inK * (1 - outK), k = interpolate(local, [0, durF * 0.8], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
    const pts = Array.from({ length: 61 }, (_, i) => route(i / 60)), c0 = cue(0, 0.25), big = el.big ?? "";
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ backgroundColor: v === "luci" ? "rgba(26,14,6,0.46)" : "rgba(20,26,20,0.3)", opacity: vis }} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: vis }}>
          {v !== "luci" ? pts.map((p, i) => (v === "insieme" || i / 60 <= k ? <circle key={i} cx={p.x} cy={p.y} r={7} fill={CREAM} opacity={v === "insieme" ? 0.55 : 0.9} /> : null)) : null}
          {v === "percorsi" ? (() => { const p = route(k); return <g><circle cx={p.x} cy={p.y} r={46 + 6 * Math.sin(t * 4)} fill={WARM} opacity={0.35} /><circle cx={p.x} cy={p.y} r={24} fill={WARM} /><circle cx={p.x} cy={p.y} r={9} fill={KIT.ink} /></g>; })() : null}
          {v === "insieme" ? [0, 1, 2].map((i) => { const u = Math.max(0, Math.min(1, 0.12 + k * 0.8 - i * 0.045)), p = route(u), col = [WARM, CREAM, KIT.mint][i]; return <g key={i}><circle cx={p.x} cy={p.y} r={44} fill={col} opacity={0.3} /><circle cx={p.x} cy={p.y} r={25 - i * 2} fill={col} /></g>; }) : null}
          {v === "luci" ? Array.from({ length: 16 }, (_, i) => { const x = (i * 397 + 120) % W, y = (i * 263 + 90) % 1250, r = 26 + ((i * 53) % 46), a = fade(local - i * 2, 12) * (0.5 + 0.5 * Math.sin(t * 2.1 + i * 1.3)); return <circle key={i} cx={x} cy={y} r={r} fill={WARM} opacity={0.3 * a} />; }) : null}
        </svg>
        {v === "luci" ? [[80, 70, 13], [300, 96, 11], [540, 60, 12]].map(([y, sag, n], j) => <div key={j} style={{ position: "absolute", left: -40, top: y, opacity: vis }}><Festoon w={W + 80} sag={sag} n={n} r={15} t={t + j} wire="rgba(20,14,8,0.85)" lit={(i) => interpolate(local - 4 - j * 5 - i * 2, [0, 8], [0, 1], CL)} /></div>) : null}
        {cutV}
        {big ? (
          <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(96, Math.min(170, Math.floor(960 / (big.length * 0.4)))), lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", clipPath: `inset(-10px ${((1 - interpolate(c0, [0, 15], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) })) * 100).toFixed(1)}% -28px -10px)` }}>{big}</div>
            <Swoosh w={Math.min(760, big.length * 52)} k={interpolate(c0, [12, 25], [0, 1], CL)} seed={big.length % 3} />
          </div>
        ) : null}
      </AbsoluteFill>
    );
  }

  if (mode === "plate") {
    // Q7: il piatto; a `onAt[0]` le posate si appoggiano, a `onAt[1]` i due respiri
    const c0 = cue(0, 0.6), c1 = cue(1, 99), k = interpolate(c0, [0, 16], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, padding: "20px 34px 24px 34px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 30, ...paper(), boxShadow: SHADOW, ...cardT }}>
        <div style={{ position: "relative", width: 250, height: 250, flexShrink: 0 }}>
          {c1 >= 0 ? [0, 1].map((i) => { const u = interpolate(c1 - i * 30, [0, 34], [0, 1], CL); return u > 0 && u < 1 ? <div key={i} style={{ position: "absolute", left: 125 - 90 - u * 60, top: 125 - 90 - u * 60, width: 180 + u * 120, height: 180 + u * 120, borderRadius: "50%", border: `6px solid ${KIT.green}`, boxSizing: "border-box", opacity: (1 - u) * 0.8 }} /> : null; }) : null}
          <Plate size={250} k={k} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
          {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 370, 100), lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>)}
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, CW - 370, 92, 0.4), lineHeight: 1.0, color: KIT.green, whiteSpace: "nowrap", opacity: fade(c1) }}>{el.small}</div> : null}
        </div>
      </div>
    );
  }

  if (mode === "blocks") {
    // Q8: la frase centrale occupa lo schermo, in due blocchi; Daniele resta in una finestra tonda in basso
    const c0 = cue(0, 0.15), c1 = cue(1, 2.4), k1 = interpolate(c1, [0, 10], [0, 1], { ...CL, easing: EX }), wipe = el.hardIn ? 1 : interpolate(local, [0, 9], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
    const sc = el.scale ?? 1.0, fx = el.fx ?? 0.5, fy = el.fy ?? 0.215, R = 182, CYW = 1252; // la testa sta TUTTA nel tondo (scala ~0,46) e il tondo sta sotto l'ultima riga
    return (
      <AbsoluteFill style={{ clipPath: `inset(0 0 ${((1 - wipe) * 100).toFixed(1)}% 0)`, opacity: 1 - outK }}>
        <AbsoluteFill style={{ background: `linear-gradient(170deg, ${KIT.green} 0%, ${KIT.deep} 62%)` }} />
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "multiply", opacity: 0.5 }} />
        <div style={{ position: "absolute", left: 0, top: 330 - k1 * 220, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - 0.55 * k1, transform: `scale(${(1 - 0.3 * k1).toFixed(3)})`, transformOrigin: "50% 0" }}>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
            {lines.map((s, i) => { const k = interpolate(c0 - i * 7, [0, 8], [0, 1], { ...CL, easing: EX }); return <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, 960, 240), lineHeight: 0.98, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", opacity: Math.min(1, k * 2), transform: `translateY(${((1 - k) * 40).toFixed(1)}px)` }}>{s}</div>; })}
            <div style={{ position: "absolute", left: "-3%", top: "50%", width: `${(k1 * 106).toFixed(1)}%`, height: 16, borderRadius: 8, backgroundColor: WARM, transform: "rotate(-4deg)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, top: 400, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          {items.map((s, i) => {
            const c = c1 - 4 - i * 7, k = interpolate(c, [0, 4, 9], [0, 1.06, 1], CL), hi = el.hi === s;
            return <div key={i} style={{ opacity: c >= 0 ? 1 : 0, transform: `scale(${k.toFixed(3)})`, ...(hi ? { backgroundColor: "#95FF00", color: KIT.ink, padding: "0 26px 10px 26px", borderRadius: 18 } : { color: "#fff" }), fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, hi ? 900 : 960, 250), lineHeight: 1.0, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>;
          })}
        </div>
        {el.clip ? (
          <div style={{ position: "absolute", left: 540 - R, top: CYW - R, width: R * 2, height: R * 2, borderRadius: "50%", overflow: "hidden", border: `6px solid ${CREAM}`, boxShadow: SHADOW, boxSizing: "border-box" }}>
            <OffthreadVideo muted src={staticFile(el.clip)} style={{ position: "absolute", width: W * sc, height: H * sc, left: R - fx * W * sc, top: R - fy * H * sc, filter: GRADE }} />
          </div>
        ) : null}
      </AbsoluteFill>
    );
  }

  if (mode === "venn") {
    // Q9: la parola in alto, poi i due cerchi (ognuno quando Daniele lo nomina) che si avvicinano; dove si incontrano si accende il centro.
    // onAt: [parola, cerchio a, cerchio b, incontro]
    const cE = cue(0, 0.1), cA = cue(1, 0.9), cB = cue(2, 1.8), cM = cue(3, 2.0), k = interpolate(cM, [0, 16], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), off = 270 - 204 * k, r = 88, big = el.big ?? "";
    const pop = (c: number) => interpolate(c, [0, 5, 9], [0, 1.08, 1], CL);
    return (
      <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - outK }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.min(150, Math.floor(900 / (Math.max(1, big.length) * 0.4))), lineHeight: 1.0, color: CREAM, textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(cE, 6), transform: `translateY(${((1 - fade(cE, 9)) * 26).toFixed(1)}px)` }}>{big}</div>
        <div style={{ width: 940, display: "flex", justifyContent: "space-between", marginTop: 14 }}>
          {[el.a, el.b].map((s, i) => { const c = i ? cB : cA; return <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 72, lineHeight: 1.1, color: i ? KIT.mint : WARM, textTransform: "uppercase", textShadow: SOFT, whiteSpace: "nowrap", opacity: fade(c, 5), transform: `translateY(${((1 - fade(c, 8)) * 18).toFixed(1)}px)` }}>{s}</div>; })}
        </div>
        <svg width={700} height={r * 2 + 16} viewBox={`0 0 700 ${r * 2 + 16}`} style={{ overflow: "visible", marginTop: 6 }}>
          <defs><clipPath id="q9lens"><circle cx={350 + off} cy={r + 8} r={r} /></clipPath></defs>
          <g opacity={fade(cA, 4)} transform={`translate(${350 - off} ${r + 8}) scale(${pop(cA).toFixed(3)})`}><circle r={r} fill="rgba(60,44,20,0.62)" stroke={WARM} strokeWidth={8} /><circle r={r - 4} fill="rgba(255,213,138,0.3)" /></g>
          <g opacity={fade(cB, 4)} transform={`translate(${350 + off} ${r + 8}) scale(${pop(cB).toFixed(3)})`}><circle r={r} fill="rgba(24,52,30,0.62)" stroke={KIT.mint} strokeWidth={8} /><circle r={r - 4} fill="rgba(212,255,186,0.3)" /></g>
          <circle cx={350 - off} cy={r + 8} r={r - 4} fill="#95FF00" opacity={0.95 * fade(cM - 11, 7)} clipPath="url(#q9lens)" />
        </svg>
      </div>
    );
  }

  if (mode === "year") {
    // Q9: l'anello dell'anno; prima il tratto breve (riga `a`), poi quello lungo (riga `b`)
    const c0 = cue(0, 0.3), c1 = cue(1, 2.6), k0 = interpolate(c0, [0, 10], [0, 1], CL), k1 = interpolate(c1, [0, 34], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, padding: "20px 30px 22px 30px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, ...paper(), boxShadow: SHADOW, ...cardT }}>
        <div style={{ flexShrink: 0 }}><Year size={220} k0={k0} k1={k1} /></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: fade(c0) * (1 - 0.5 * fade(c1)) }}><div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: "#E0A23C" }} /><div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.a ?? "", CW - 350, 76, 0.4), lineHeight: 1.0, color: KIT.ink, whiteSpace: "nowrap" }}>{el.a}</div></div>
          <div style={{ backgroundColor: KIT.green, borderRadius: 14, padding: "2px 18px 10px 18px", opacity: fade(c1), transform: `scale(${(c1 >= 0 ? pop(c1) : 1).toFixed(3)})`, transformOrigin: "0 50%" }}><div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.b ?? "", CW - 350, 80, 0.4), lineHeight: 1.0, color: CREAM, whiteSpace: "nowrap" }}>{el.b}</div></div>
        </div>
      </div>
    );
  }

  return null;
};
