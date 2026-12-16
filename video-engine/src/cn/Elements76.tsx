import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* P5 v2 (16/12) «la giornata»: quando correre e quante volte. Motivo ricorrente: l'arco del sole che attraversa la giornata e la settimana a sette tondi.
   Modi di `eday`:
   "title" = cartello del titolo (leggibile dal fotogramma 0) con l'arco della giornata: il sole lo percorre piano da sinistra a destra.
   "slot"  = un momento della giornata: luce del cielo DIETRO Daniele (`cut` = scontorno, `cutFrom` s) con l'arco e il sole al suo posto (`phase` 0 mattina, 1 pranzo, 2 sera)
             + targa con la parola (`big`) e il beneficio (`small`).
   "ask"   = seconda domanda («Quante volte a settimana?»): cartello breve con i sette tondi vuoti.
   "week"  = la settimana: sette tondi con le iniziali, `on` = giorni pieni, `maybe` = giorni tratteggiati (facoltativi); numero grande `big` + `small`; `note` = riga in corsivo.
   "close" = riga piccola + riga grande in corsivo, con l'arco che si chiude. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const GLASS: React.CSSProperties = { background: "linear-gradient(160deg, rgba(24,31,34,0.96) 0%, rgba(16,22,24,0.97) 100%)", border: "2px solid rgba(232,248,254,0.3)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.3)" };
const LIGHT: React.CSSProperties = { backgroundColor: KIT.sky, border: `3px solid ${KIT.ink}`, boxShadow: "0 20px 54px rgba(0,0,0,0.42), 0 4px 12px rgba(0,0,0,0.28)" };
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const SUN = ["#FFC24D", "#FFE27A", "#FF9A5A"];
const SKY = [
  "linear-gradient(180deg, rgba(255,178,102,0.62) 0%, rgba(255,226,150,0.34) 55%, rgba(255,240,200,0.12) 100%)",
  "linear-gradient(180deg, rgba(120,196,255,0.58) 0%, rgba(200,236,255,0.3) 55%, rgba(232,248,254,0.1) 100%)",
  "linear-gradient(180deg, rgba(44,40,104,0.72) 0%, rgba(150,84,120,0.42) 55%, rgba(255,150,96,0.26) 100%)",
];
const DAYS = ["L", "M", "M", "G", "V", "S", "D"];

// arco della giornata dentro un riquadro w×h: u = 0 alba (sinistra) … 1 tramonto (destra)
const arcPt = (u: number, w: number, h: number) => ({ x: 30 + (w - 60) * u, y: h - 8 - Math.sin(Math.PI * u) * (h - 26) });
const Arc: React.FC<{ w: number; h: number; u: number; color: string; sun: string; r?: number; moon?: boolean }> = ({ w, h, u, color, sun, r = 16, moon }) => {
  const d = Array.from({ length: 41 }, (_, i) => { const p = arcPt(i / 40, w, h); return `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(" "), s = arcPt(u, w, h);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" opacity={0.7} />
      <line x1={10} y1={h - 6} x2={w - 10} y2={h - 6} stroke={color} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <circle cx={s.x} cy={s.y} r={r * 1.9} fill={sun} opacity={0.25} />
      <circle cx={s.x} cy={s.y} r={r} fill={sun} />
      {moon ? <circle cx={s.x + r * 0.45} cy={s.y - r * 0.3} r={r * 0.82} fill={KIT.ink} /> : null}
    </svg>
  );
};

const Week: React.FC<{ on: number[]; maybe: number[]; k: (i: number) => number; dark?: boolean; size?: number }> = ({ on, maybe, k, dark, size = 104 }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
    {DAYS.map((dd, i) => {
      const full = on.includes(i), opt = maybe.includes(i), a = full || opt ? k(i) : 0, ink = dark ? "#fff" : KIT.ink;
      return (
        <div key={i} style={{ width: size, height: size, borderRadius: "50%", boxSizing: "border-box", border: opt && !full ? `5px dashed ${KIT.green}` : `5px solid ${full && a > 0 ? KIT.green : dark ? "rgba(255,255,255,0.4)" : "rgba(24,31,34,0.3)"}`, backgroundColor: full ? `rgba(73,118,46,${a.toFixed(3)})` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${(1 + 0.12 * Math.sin(Math.PI * Math.min(1, a))).toFixed(3)})`, opacity: opt && !full ? 0.35 + 0.65 * a : 1 }}>
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: size * 0.56, lineHeight: 1, color: full && a > 0.5 ? "#fff" : ink, opacity: full || opt ? 1 : 0.5 }}>{dd}</span>
        </div>
      );
    })}
  </div>
);

export const EDay: React.FC<P<"eday">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX });
  const cardT: React.CSSProperties = { opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 46 + outK * 50).toFixed(1)}px)` };

  if (mode === "title") {
    const u = interpolate(local, [0, durF], [0.08, 0.92], CL), sun = u < 0.33 ? SUN[0] : u < 0.7 ? SUN[1] : SUN[2];
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 36, padding: "14px 0 26px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, ...GLASS, opacity: 1 - outK, transform: `translateY(${(outK * 60).toFixed(1)}px)` }}>
        <Arc w={CW - 120} h={92} u={u} color={KIT.sky} sun={sun} r={15} />
        {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 110, 92), lineHeight: 1.05, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", marginTop: i ? 0 : 6 }}>{s}</div>)}
        {el.box ? <div style={{ backgroundColor: KIT.sky, color: KIT.ink, padding: "0 22px 7px 22px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, CW - 170, 104), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div> : null}
      </div>
    );
  }

  if (mode === "slot") {
    // arco grande DIETRO Daniele: ellisse che sale a sinistra, passa sopra la testa e scende a destra; il sole a mezzogiorno è alto a sinistra della testa
    const ph = el.phase ?? 0, u0 = [0.1, 0.3, 0.9][ph], u = u0 + 0.025 * interpolate(local, [0, durF], [-1, 1], CL);
    const pt = (v: number) => ({ x: 540 - 430 * Math.cos(Math.PI * v), y: 900 - 760 * Math.sin(Math.PI * v) }), p = pt(u), R = ph === 1 ? 62 : 54;
    const d = Array.from({ length: 41 }, (_, i) => { const q = pt(i / 40); return `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(" ");
    const c0 = local - cueF(el, 0, fps, 0.15), a = interpolate(c0, [0, 4, 9], [0, 1.06, 1], CL), vis = inK * (1 - outK);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: SKY[ph], opacity: vis }} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: vis }}>
          <path d={d} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="2 16" strokeLinecap="round" opacity={0.75} />
          <circle cx={p.x} cy={p.y} r={R * (2.5 + 0.2 * Math.sin(t * 2.2))} fill={SUN[ph]} opacity={0.28} />
          <circle cx={p.x} cy={p.y} r={R} fill={SUN[ph]} />
        </svg>
        {el.cut ? <Sequence from={Math.round((el.cutFrom ?? 0) * fps)} layout="none"><OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} /></Sequence> : null}
        <div style={{ position: "absolute", left: CX, top: T, width: CW, display: "flex", justifyContent: "center", opacity: 1 - outK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, borderRadius: 30, padding: "6px 34px 12px 24px", ...LIGHT, opacity: a > 0 ? 1 : 0, transform: `scale(${a.toFixed(3)})` }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: i === ph ? KIT.green : "transparent", border: `4px solid ${i === ph ? KIT.green : "rgba(24,31,34,0.35)"}`, boxSizing: "border-box" }} />)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.big ?? "", 700, 128), lineHeight: 1.02, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.big}</div>
              {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 84, lineHeight: 0.98, color: KIT.green, whiteSpace: "nowrap", opacity: interpolate(local - cueF(el, 1, fps, 0.9), [0, 8], [0, 1], CL) }}>{el.small}</div> : null}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "ask") {
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 36, padding: "20px 0 28px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, ...GLASS, ...cardT }}>
        {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 110, 100), lineHeight: 1.05, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>)}
        <Week on={[]} maybe={[]} k={() => 0} dark size={92} />
      </div>
    );
  }

  if (mode === "week") {
    const on = el.on ?? [], maybe = el.maybe ?? [], c0 = local - cueF(el, 0, fps, 0.3), c1 = local - cueF(el, 1, fps, 1.2);
    // `prev`: la scheda continua da quella prima (stessi tondi accesi e stesso numero) finché non arriva la parola nuova
    const pv = el.prev && c0 < 0 ? el.prev : null, held = el.prev?.on ?? [];
    const k = (i: number) => { if (pv || held.includes(i)) return 1; const order = [...on, ...maybe].filter((j) => !held.includes(j)).indexOf(i); return interpolate(c0 - order * 4, [0, 8], [0, 1], CL); };
    const hit = interpolate(c1, [0, 4, 10], [0, 1, 0], CL);
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 36, padding: "20px 0 24px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, ...LIGHT, ...cardT }}>
        <Week on={pv ? pv.on : on} maybe={pv ? pv.maybe : maybe} k={k} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, opacity: pv || c1 >= 0 ? 1 : 0, transform: `scale(${(1 + hit * 0.06).toFixed(3)})` }}>
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 150, lineHeight: 1.0, color: KIT.green, whiteSpace: "nowrap" }}>{pv ? pv.big : el.big}</span>
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 84, lineHeight: 1.0, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{pv ? pv.small : el.small}</span>
        </div>
        {el.note ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 76, lineHeight: 1.0, color: KIT.ink, whiteSpace: "nowrap", overflow: "hidden", height: interpolate(local - cueF(el, 2, fps, 2.2), [-7, 1], [0, 84], { ...CL, easing: EX }), marginTop: interpolate(local - cueF(el, 2, fps, 2.2), [-7, 1], [-10, 0], CL), opacity: interpolate(local - cueF(el, 2, fps, 2.2), [0, 9], [0, 1], CL) }}>{el.note}</div> : null}
      </div>
    );
  }

  // close: stesso cartello scuro del titolo (la giornata si chiude), così la riga in corsivo non si perde sul logo della maglietta
  const c0 = local - cueF(el, 0, fps, 0.2), c1 = local - cueF(el, 1, fps, 1.0), big = el.big ?? "", kin = interpolate(c0, [0, 10], [0, 1], { ...CL, easing: EX });
  return (
    <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 36, padding: "16px 0 30px 0", display: "flex", flexDirection: "column", alignItems: "center", ...GLASS, opacity: Math.min(1, kin * 1.6) * (1 - outK), transform: `translateY(${((1 - kin) * 46).toFixed(1)}px)` }}>
      <Arc w={520} h={84} u={interpolate(c0, [0, durF], [0.1, 0.9], CL)} color="#fff" sun={SUN[1]} r={13} />
      {el.small ? <div style={{ marginTop: 8, fontFamily: SAIRA, fontWeight: 700, fontSize: 72, lineHeight: 1.1, color: KIT.sky, textTransform: "uppercase", letterSpacing: 4, whiteSpace: "nowrap" }}>{el.small}</div> : null}
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(72, Math.min(170, Math.floor((CW - 80) / (big.length * 0.4)))), lineHeight: 1.05, color: "#fff", whiteSpace: "nowrap", clipPath: `inset(-10px ${((1 - interpolate(c1, [0, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) })) * 100).toFixed(1)}% -24px -10px)` }}>{big}</div>
    </div>
  );
};
