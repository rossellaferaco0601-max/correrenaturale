import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";
import { BRAIN_PATH } from "./Elements67";

/* P4 v2 (16/12) «gli anelli»: il cervello continua a cambiare anche dopo i 60 anni → anelli di crescita, come quelli di un albero: se ne aggiunge sempre uno.
   Pagina color menta, inchiostro e verde scuro: scientifico ma positivo, niente immagini di anziani.
   Modi di `ering`:
   "open"  = pagina menta con Daniele in una finestra tonda e gli anelli che crescono attorno; sotto il titolo, leggibile dal fotogramma 0.
             A `open` (secondi) il tondo si allarga fino a coincidere con il video. `clip` = il master, `fx`,`fy`,`scale` = volto nella finestra.
   "flow"  = targa chiara sotto il mento: una corrente di puntini che scorre + la scritta (flusso sanguigno).
   "sigla" = targa con la sigla grande (`big`) e sotto la spiegazione (`small`, a `onAt[1]`), con i vasi che si ramificano ai lati.
   "page"  = pagina numerica: anello a sei spicchi che si riempie + numero grande (`num`, `unit`); a `onAt[1]` il numero si fa da parte e nell'anello compare
             il cervello con l'ippocampo evidenziato (`big`, `small`).
   "pair"  = due targhe una sotto l'altra (`a`, `b`).
   "badge" = targa finale con gli anelli che si allargano dietro la scritta (`small` + `big`). */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const PLATE: React.CSSProperties = { backgroundColor: KIT.mint, border: `3px solid ${KIT.deep}`, boxShadow: "0 20px 54px rgba(0,0,0,0.42), 0 4px 12px rgba(0,0,0,0.28)" };
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));

// anelli di crescita: ne nasce uno nuovo ogni `every` secondi e tutti si allargano piano
const Rings: React.FC<{ cx: number; cy: number; r0: number; t: number; n?: number; step?: number; color?: string; op?: number }> = ({ cx, cy, r0, t, n = 7, step = 74, color = KIT.deep, op = 1 }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
    {Array.from({ length: n }, (_, i) => {
      const ph = (t * 0.22 + i / n) % 1, r = r0 + ph * n * step;
      return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={i % 2 ? 2.5 : 5} strokeDasharray={i % 3 === 1 ? "3 14" : undefined} opacity={op * Math.min(1, ph * 6) * (1 - ph) * 0.7} />;
    })}
  </svg>
);

export const ERing: React.FC<P<"ering">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX });
  const plateT: React.CSSProperties = { opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 46 + outK * 50).toFixed(1)}px)` };

  if (mode === "open") {
    const oF = Math.round((el.open ?? el.dur - 0.6) * fps), k = interpolate(local, [oF, durF - 1], [0, 1], { ...CL, easing: Easing.bezier(0.65, 0, 0.3, 1) });
    if (k >= 1) return null;   // ultimo fotogramma: il tondo coincide con il video vero
    // `shots`: [da (s dall'inizio), fx, fy, scala] per ogni inquadratura sotto il tondo: la testa resta INTERA nel tondo anche quando cambia la ripresa (P4, 16/12)
    const sh = [...(el.shots ?? [])].reverse().find((q) => local >= Math.round(q[0] * fps));
    const R0 = 272, WX = W / 2, WY = 468, s0 = sh ? sh[3] : el.scale ?? 1, fx = sh ? sh[1] : el.fx ?? 0.5, fy = sh ? sh[2] : el.fy ?? 0.33;
    // due tempi: prima il video cresce DENTRO il tondo fino alla grandezza vera (kA), poi il tondo si apre (kB): il bordo del video non si vede mai
    const kA = interpolate(k, [0, 0.45], [0, 1], CL), kB = interpolate(k, [0.45, 1], [0, 1], CL);
    const R = R0 + (1560 - R0) * kB, cx = WX + (W / 2 - WX) * kB, cy = WY + (H / 2 - WY) * kB, s = s0 + (1 - s0) * kA;
    const vx = (WX - fx * W * s0) * (1 - kA), vy = (WY - fy * H * s0) * (1 - kA), tk = 1 - interpolate(k, [0, 0.4], [0, 1], CL);
    const big = Math.min(...lines.map((l) => fit(l, 960, 100)));
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ backgroundColor: KIT.mint }} />
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "multiply", opacity: 0.5 }} />
        <Rings cx={WX} cy={WY} r0={R0 + 10} t={t} op={tk} />
        <AbsoluteFill style={{ clipPath: `circle(${R.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)` }}>
          <OffthreadVideo muted src={staticFile(el.clip ?? "")} style={{ position: "absolute", left: vx, top: vy, width: W * s, height: H * s, filter: GRADE }} />
        </AbsoluteFill>
        {k < 0.4 ? <div style={{ position: "absolute", left: WX - R0 - 9, top: WY - R0 - 9, width: 2 * R0 + 18, height: 2 * R0 + 18, borderRadius: "50%", border: `6px solid ${KIT.deep}`, boxSizing: "border-box", opacity: tk }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 826, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, opacity: tk, transform: `translateY(${((1 - tk) * 70).toFixed(1)}px)` }}>
          {lines.map((l, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: big, lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{l}</div>)}
          {el.box ? (
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 20, backgroundColor: KIT.deep, borderRadius: 22, padding: "2px 30px 10px 30px" }}>
              {el.small ? <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 84, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.small}</span> : null}
              <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 196, lineHeight: 0.98, color: KIT.mint, transform: `scale(${(1 + 0.03 * Math.sin(t * 2.4)).toFixed(3)})` }}>{el.box}</span>
              {el.unit ? <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 84, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.unit}</span> : null}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "flow") {
    const c0 = local - cueF(el, 0, fps, 0.2), a = interpolate(c0, [0, 9], [0, 1], { ...CL, easing: EX });
    const wave = (x: number) => 34 + 13 * Math.sin(x / 58 + 0.6);
    const d = Array.from({ length: 48 }, (_, i) => `${i ? "L" : "M"}${(i * 18).toFixed(0)} ${wave(i * 18).toFixed(1)}`).join(" ");
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, overflow: "hidden", ...PLATE, ...plateT }}>
        <svg width={CW} height={70} viewBox={`0 0 ${CW} 70`} style={{ display: "block", marginTop: 16 }}>
          <path d={d} fill="none" stroke={KIT.green} strokeWidth={20} strokeLinecap="round" opacity={0.26} />
          {Array.from({ length: 9 }, (_, i) => { const x = ((t * 250 + i * 110) % (CW + 60)) - 30; return <circle key={i} cx={x} cy={wave(x)} r={i % 3 === 0 ? 9 : 6.5} fill={KIT.green} />; })}
        </svg>
        <div style={{ padding: "0 0 22px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.big ?? "", CW - 90, 120), lineHeight: 1.04, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", clipPath: `inset(0 ${((1 - a) * 100).toFixed(1)}% 0 0)` }}>{el.big}</div>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 76, lineHeight: 1.0, color: KIT.deep, opacity: interpolate(c0, [8, 16], [0, 1], CL) }}>{el.small}</div> : null}
        </div>
      </div>
    );
  }

  if (mode === "sigla") {
    const c0 = local - cueF(el, 0, fps, 0.15), c1 = local - cueF(el, 1, fps, 1.3), letters = (el.big ?? "").split("");
    const gr = interpolate(c1, [0, 26], [0, 1], { ...CL, easing: Easing.out(Easing.quad) });
    // vasi che si ramificano ai due lati della targa
    const twig = (sx: number, dir: number) => [[0, 0, 62, -16], [62, -16, 112, -52], [62, -16, 122, 6], [112, -52, 150, -58], [112, -52, 128, -92], [122, 6, 158, 30]].map(([x1, y1, x2, y2], i) => {
      const p = Math.max(0, Math.min(1, gr * 3 - Math.floor(i / 2) * 0.8)); if (p <= 0) return null;
      return <g key={`${dir}${i}`}><line x1={sx + dir * x1} y1={y1} x2={sx + dir * (x1 + (x2 - x1) * p)} y2={y1 + (y2 - y1) * p} stroke={KIT.green} strokeWidth={8 - Math.floor(i / 2) * 2} strokeLinecap="round" />{p >= 1 && i > 2 ? <circle cx={sx + dir * x2} cy={y2} r={6} fill={KIT.green} /> : null}</g>;
    });
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, overflow: "hidden", padding: "8px 0 24px 0", display: "flex", flexDirection: "column", alignItems: "center", ...PLATE, ...plateT }}>
        <svg width={CW} height={220} viewBox={`0 -130 ${CW} 220`} style={{ position: "absolute", left: 0, top: 0 }}>{twig(0, 1)}{twig(CW, -1)}</svg>
        <div style={{ position: "relative", display: "flex", gap: 14 }}>
          {letters.map((ch, i) => { const a = interpolate(c0 - i * 2.5, [0, 4, 9], [0, 1.14, 1], CL); return <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 196, lineHeight: 1.0, color: KIT.deep, opacity: a > 0 ? 1 : 0, transform: `scale(${a.toFixed(3)})` }}>{ch}</div>; })}
        </div>
        {el.small ? <div style={{ position: "relative", fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.small, CW - 100, 82), lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", opacity: interpolate(c1, [0, 8], [0, 1], CL), transform: `translateY(${((1 - interpolate(c1, [0, 10], [0, 1], { ...CL, easing: EX })) * 24).toFixed(1)}px)` }}>{el.small}</div> : null}
      </div>
    );
  }

  if (mode === "page") {
    const c0 = local - cueF(el, 0, fps, 0.3), c1 = local - cueF(el, 1, fps, 2.3);
    const m = interpolate(c1, [0, 10], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.2, 1) }), n = el.n ?? 6;
    const RX = W / 2, RY = 520, R = 300, zone = interpolate(c1, [8, 30], [0, 1], { ...CL, easing: EX });
    const arc = (i: number) => {
      const a0 = (i / n) * Math.PI * 2 + 0.05, a1 = ((i + 1) / n) * Math.PI * 2 - 0.05;
      return `M${RX + R * Math.sin(a0)} ${RY - R * Math.cos(a0)} A${R} ${R} 0 0 1 ${RX + R * Math.sin(a1)} ${RY - R * Math.cos(a1)}`;
    };
    return (
      <AbsoluteFill style={{ backgroundColor: KIT.mint, clipPath: el.hardIn ? undefined : `circle(${interpolate(local, [0, 9], [400, 2520], { ...CL, easing: Easing.bezier(0.5, 0, 0.3, 1) }).toFixed(0)}px at ${RX}px ${H + 400}px)` }}>
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "multiply", opacity: 0.5 }} />
        <Rings cx={RX} cy={RY} r0={R + 40} t={t} n={5} step={90} op={0.55} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: n }, (_, i) => {
            const on = interpolate(c0 - i * 5, [0, 6], [0, 1], CL);
            return <g key={i}><path d={arc(i)} fill="none" stroke={KIT.deep} strokeOpacity={0.16} strokeWidth={34} /><path d={arc(i)} fill="none" stroke={KIT.green} strokeWidth={34} opacity={on} /></g>;
          })}
          {/* secondo tempo: il cervello dentro l'anello, con l'ippocampo che si accende e cresce */}
          {c1 >= 0 ? (
            <g opacity={interpolate(c1, [2, 10], [0, 1], CL)}>
              <g transform={`translate(${RX - 204}, ${RY - 204}) scale(17)`}><path d={BRAIN_PATH} fill={KIT.deep} /></g>
              <circle cx={RX + 12} cy={RY + 18} r={30 + zone * 34 + 4 * Math.sin(t * 4)} fill="#95FF00" opacity={0.3} />
              <circle cx={RX + 12} cy={RY + 18} r={20 + zone * 20} fill="#95FF00" stroke={KIT.deep} strokeWidth={4} />
            </g>
          ) : null}
        </svg>
        {/* primo tempo: il numero dentro l'anello, poi si fa da parte */}
        <div style={{ position: "absolute", left: 0, top: RY - 190, width: W, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 400, lineHeight: 0.95, color: KIT.deep, opacity: 1 - m, transform: `scale(${(interpolate(c0, [0, 5, 10], [0.7, 1.08, 1], CL) * (1 - m * 0.5)).toFixed(3)})` }}>{el.num}</div>
        <div style={{ position: "absolute", left: 0, top: 890, width: W, textAlign: "center", opacity: 1 - m }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 190, lineHeight: 1.0, color: KIT.ink, textTransform: "uppercase", letterSpacing: 4 }}>{el.unit}</div>
          {lines[0] ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 84, lineHeight: 1.1, color: KIT.deep }}>{lines[0]}</div> : null}
        </div>
        {c1 >= 0 ? (
          <div style={{ position: "absolute", left: 0, top: 890, width: W, textAlign: "center", opacity: interpolate(c1, [6, 13], [0, 1], CL) }}>
            <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.big ?? "", 940, 190), lineHeight: 1.0, color: KIT.ink, textTransform: "uppercase" }}>{el.big}</div>
            {el.small ? <div style={{ display: "inline-block", marginTop: 8, backgroundColor: KIT.deep, color: KIT.mint, borderRadius: 16, padding: "0 26px 8px 26px", fontFamily: SAIRA, fontWeight: 900, fontSize: 104, lineHeight: 1.1, textTransform: "uppercase" }}>{el.small}</div> : null}
          </div>
        ) : null}
        {/* il numero resta in alto come promemoria */}
        {c1 >= 0 ? <div style={{ position: "absolute", left: 0, top: 120, width: W, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 70, color: KIT.deep, textTransform: "uppercase", letterSpacing: 4, opacity: interpolate(c1, [6, 13], [0, 1], CL) }}>{`${el.num ?? ""} ${el.unit ?? ""}`}</div> : null}
      </AbsoluteFill>
    );
  }

  if (mode === "pair") {
    const rows = [el.a ?? "", el.b ?? ""];
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: 1 - outK }}>
        {rows.map((s, i) => {
          const c = local - cueF(el, i, fps, 0.2 + i * 0.9), a = interpolate(c, [0, 4, 9], [0, 1.08, 1], CL);
          return <div key={i} style={{ borderRadius: 26, padding: "0 34px 8px 34px", fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 100, 112), lineHeight: 1.12, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", opacity: a > 0 ? 1 : 0, transform: `scale(${a.toFixed(3)})`, ...PLATE }}>{s}</div>;
        })}
      </div>
    );
  }

  // badge
  const c0 = local - cueF(el, 0, fps, 0.25), hit = interpolate(c0, [0, 4, 10], [0, 1, 0], CL);
  return (
    <div style={{ position: "absolute", left: CX, top: T, width: CW, height: 250, borderRadius: 40, overflow: "hidden", ...PLATE, ...plateT }}>
      <svg width={CW} height={250} viewBox={`0 0 ${CW} 250`} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.3 + i / 6) % 1; return <circle key={i} cx={CW / 2} cy={125} r={60 + ph * 520} fill="none" stroke={KIT.green} strokeWidth={i % 2 ? 3 : 6} opacity={(1 - ph) * 0.5} />; })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
        {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 96, color: KIT.deep, whiteSpace: "nowrap" }}>{el.small}</div> : null}
        <div style={{ backgroundColor: KIT.deep, color: KIT.mint, borderRadius: 22, padding: "0 30px 10px 30px", fontFamily: SAIRA, fontWeight: 900, fontSize: 176, lineHeight: 1.05, textTransform: "uppercase", whiteSpace: "nowrap", opacity: c0 >= 0 ? 1 : 0, transform: `scale(${(1 + hit * 0.08).toFixed(3)})` }}>{el.big}</div>
      </div>
    </div>
  );
};
