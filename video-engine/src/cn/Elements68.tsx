import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N6 v2 (16/12) «le tre schermate»: il volto di Daniele si alterna a tre schermate a tutto schermo, una parola e un oggetto ciascuna
   (bacheca 2, schema 2), che sostituiscono un'inquadratura intera: entrano ed escono sullo stacco. Elementi notturni discreti (luna, stelle), non tutto scuro.
   Modi di `enight`:
   "open"   = apertura tutta in grafica (pin del 5/12): pagina del tramonto con la luna e il titolo; a `onAt[0]` la pagina si rimpicciolisce e diventa il cartello sotto il mento.
   "screen" = schermata: numero, oggetto animato (`draw` "breath" respiro che rallenta · "moon" luna e stelle · "clock" orologio che gira), parola grande (`onAt[0]`), riga piccola (`onAt[1]`). `tone` "light" = carta chiara.
   "tag"    = piccola etichetta con la freccia che scende (STRESS). "bar" = tracciato del sonno: i picchi dei risvegli si spianano.
   "toggle" = interruttore luna/sole (sonno ⇄ veglia). "rise" = il sole che sorge + due parole (finale). */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const GLASS: React.CSSProperties = { background: "linear-gradient(160deg, rgba(30,44,36,0.95) 0%, rgba(18,26,22,0.96) 60%, rgba(12,18,16,0.97) 100%)", border: "2px solid rgba(212,255,186,0.26)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.35)" };
const DUSK = "linear-gradient(180deg, #0D1F0A 0%, #183C09 46%, #2B5A1C 80%, #49762E 100%)";
const rnd = (i: number, s: number) => { const x = Math.sin(i * 91.7 + s * 211.3) * 43758.5453; return x - Math.floor(x); };
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));

const Stars: React.FC<{ n: number; t: number; hMax?: number }> = ({ n, t, hMax = 62 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const s = 4 + rnd(i, 3) * 7;
      return <div key={i} style={{ position: "absolute", left: `${(4 + rnd(i, 1) * 92).toFixed(2)}%`, top: `${(3 + rnd(i, 2) * hMax).toFixed(2)}%`, width: s, height: s, borderRadius: "50%", backgroundColor: i % 3 ? "#fff" : KIT.mint, opacity: 0.35 + 0.6 * Math.abs(Math.sin(t * (0.8 + rnd(i, 4) * 1.6) + i)), boxShadow: "0 0 8px rgba(255,255,255,0.7)" }} />;
    })}
  </>
);
// falce di luna: un cerchio menta morso da un cerchio spostato
const Moon: React.FC<{ d: number; glow?: boolean; id: string }> = ({ d, glow = true, id }) => (
  <svg width={d} height={d} viewBox="0 0 100 100" style={{ overflow: "visible", filter: glow ? "drop-shadow(0 0 26px rgba(212,255,186,0.55))" : undefined }}>
    <defs>
      <mask id={id}><rect x={-10} y={-10} width={120} height={120} fill="#fff" /><circle cx={66} cy={38} r={40} fill="#000" /></mask>
    </defs>
    <circle cx={50} cy={50} r={46} fill={KIT.mint} mask={`url(#${id})`} />
  </svg>
);
const Sun: React.FC<{ d: number; t: number; color?: string }> = ({ d, t, color = KIT.mint }) => (
  <svg width={d} height={d} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={50} y1={9} x2={50} y2={19} stroke={color} strokeWidth={5.5} strokeLinecap="round" transform={`rotate(${i * 36 + t * 14} 50 50)`} />)}
    <circle cx={50} cy={50} r={23} fill={color} />
  </svg>
);

export const ENight: React.FC<P<"enight">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode;
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX });
  const card = (h: number, children: React.ReactNode, r = 44) => (
    <div style={{ position: "absolute", left: CX, top: T, width: CW, height: h, borderRadius: r, overflow: "hidden", opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 60 + outK * 36).toFixed(1)}px) scale(${(0.94 + 0.06 * inK).toFixed(3)})`, ...GLASS }}>{children}</div>
  );

  if (mode === "open") {
    const lines = el.lines ?? [], c0 = cueF(el, 0, fps, 2.2), k = interpolate(local - c0, [0, 17], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.1, 1) });
    const f1 = fit(lines[0] ?? "", 960, 100), f2 = 132, BH = f1 * 1.06 + 10 + f2 * 1.1 + 8, S = 1 - 0.1 * k, CH = Math.round(BH * 0.9 + 56);
    const x = CX * k, y = T * k, w = W + (CW - W) * k, h = H + (CH - H) * k, rise = interpolate(local, [0, 40], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
    const md = 400, mcx = w / 2, mcy = interpolate(rise, [0, 1], [700, 560]) * (1 - k) + (h / 2) * k;
    const by = (1010 - BH / 2) * (1 - k) + ((CH - BH * 0.9) / 2 - 2) * k;
    return (
      <AbsoluteFill style={{ opacity: 1 - outK, transform: `translateY(${(outK * 40).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 46 * k, overflow: "hidden", background: DUSK, border: k > 0.5 ? "2px solid rgba(212,255,186,0.26)" : undefined, boxShadow: k > 0 ? "0 22px 60px rgba(0,0,0,0.5)" : undefined }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "46%", background: "radial-gradient(ellipse at 50% 100%, rgba(212,255,186,0.34) 0%, rgba(212,255,186,0) 70%)" }} />
          <Stars n={34} t={t} hMax={k > 0.5 ? 90 : 58} />
          <div style={{ position: "absolute", left: mcx - md / 2, top: mcy - md / 2, opacity: 1 - interpolate(k, [0, 0.7], [0, 1], CL), transform: `scale(${(1 - 0.6 * k).toFixed(3)}) rotate(${(-18 + rise * 6).toFixed(1)}deg)` }}><Moon d={md} id={`m${start}`} /></div>
          <div style={{ position: "absolute", left: 0, top: by, width: w, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, transform: `scale(${S.toFixed(3)})`, transformOrigin: "50% 0%" }}>
            <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: f1, lineHeight: 1.06, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5, textShadow: "0 4px 18px rgba(0,0,0,0.5)" }}>{lines[0]}</div>
            <div style={{ backgroundColor: KIT.mint, color: KIT.ink, padding: "0 26px 8px 26px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: f2, lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "screen") {
    const light = el.tone === "light", ink = light ? KIT.ink : "#fff", acc = light ? KIT.green : KIT.mint, lines = el.lines ?? [];
    const c0 = local - cueF(el, 0, fps, 0.4), c1 = local - cueF(el, 1, fps, 1.6), draw = el.draw ?? "moon";
    // due righe: oggetto più piccolo e testo più su, così l'ultima riga resta a 150 px dai sottotitoli (N6, 16/12)
    const two = lines.length > 1, fs = Math.min(...lines.map((s) => fit(s, 930, two ? 164 : 200)));
    const slow = interpolate(local, [0, durF], [1, 0.45], CL);
    return (
      <AbsoluteFill style={{ background: light ? "#F3F3F0" : DUSK }}>
        {light ? <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", opacity: 0.9 }} /> : <><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "40%", background: "radial-gradient(ellipse at 50% 100%, rgba(212,255,186,0.28) 0%, rgba(212,255,186,0) 70%)" }} /><Stars n={40} t={t} hMax={50} /></>}
        {/* numero della schermata */}
        <div style={{ position: "absolute", left: 78, top: 190, display: "flex", alignItems: "baseline", gap: 14, fontFamily: SAIRA, fontWeight: 900, color: acc }}>
          <div style={{ fontSize: 220, lineHeight: 0.9 }}>{el.num}</div>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, fontSize: 80, color: ink, opacity: 0.75 }}>di 3</div>
        </div>
        {/* oggetto */}
        <div style={{ position: "absolute", left: W / 2 - 280, top: two ? 330 : 440, width: 560, height: 560, display: "flex", alignItems: "center", justifyContent: "center", transform: two ? "scale(0.78)" : undefined }}>
          {draw === "breath" ? (
            <svg width={560} height={560} viewBox="0 0 560 560" style={{ overflow: "visible" }}>
              {[0, 1, 2, 3].map((i) => { const f = (((t * 0.42 * (0.6 + 0.4 * slow)) + i / 4) % 1); return <circle key={i} cx={280} cy={280} r={90 + f * 190} fill="none" stroke={KIT.green} strokeWidth={7 - f * 4} opacity={0.75 * (1 - f)} />; })}
              <circle cx={280} cy={280} r={96 + 22 * Math.sin(t * 2.1 * slow)} fill={KIT.green} />
              <circle cx={280} cy={280} r={50 + 12 * Math.sin(t * 2.1 * slow)} fill={KIT.mint} />
            </svg>
          ) : null}
          {draw === "moon" ? <div style={{ transform: `translateY(${(Math.sin(t * 1.1) * 12).toFixed(1)}px) rotate(-18deg) scale(${interpolate(local, [0, 16], [0.86, 1], { ...CL, easing: EX }).toFixed(3)})` }}><Moon d={470} id={`s${start}`} /></div> : null}
          {draw === "clock" ? (
            <svg width={540} height={540} viewBox="0 0 540 540" style={{ overflow: "visible", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.28))" }}>
              <circle cx={270} cy={270} r={250} fill={KIT.ink} />
              <path d="M 270 20 A 250 250 0 0 1 270 520 Z" fill={KIT.deep} />
              <circle cx={270} cy={270} r={250} fill="none" stroke={KIT.green} strokeWidth={12} />
              {Array.from({ length: 12 }, (_, i) => <line key={i} x1={270} y1={44} x2={270} y2={i % 3 ? 62 : 78} stroke={i % 3 ? "rgba(255,255,255,0.5)" : "#fff"} strokeWidth={i % 3 ? 6 : 10} strokeLinecap="round" transform={`rotate(${i * 30} 270 270)`} />)}
              <g transform="translate(108 232)"><Sun d={76} t={t} /></g>
              <g transform="translate(356 232) rotate(-18 38 38)"><Moon d={76} glow={false} id={`c${start}`} /></g>
              <line x1={270} y1={270} x2={270} y2={130} stroke="#fff" strokeWidth={16} strokeLinecap="round" transform={`rotate(${(local / fps) * 118 + 20} 270 270)`} />
              <line x1={270} y1={270} x2={270} y2={84} stroke={KIT.mint} strokeWidth={10} strokeLinecap="round" transform={`rotate(${(local / fps) * 118 * 4 + 140} 270 270)`} />
              <circle cx={270} cy={270} r={20} fill={KIT.mint} />
            </svg>
          ) : null}
        </div>
        <div style={{ position: "absolute", left: 0, top: two ? 846 : 1040, width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {lines.map((s, i) => {
            const a = interpolate(c0 - i * 4, [0, 11], [0, 1], { ...CL, easing: EX }), boxed = i === lines.length - 1 && el.boxed;
            return (
              <div key={i} style={{ clipPath: a < 1 ? "inset(-10px -60px -6px -60px)" : undefined }}>
                <div style={{ display: "inline-block", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.04, color: boxed ? KIT.ink : ink, backgroundColor: boxed ? KIT.mint : "transparent", padding: boxed ? "0 22px 6px 22px" : 0, borderRadius: 14, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, opacity: a > 0 ? 1 : 0, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{s}</div>
              </div>
            );
          })}
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, 940, 84, 0.39), lineHeight: 1.1, marginTop: 10, color: acc, whiteSpace: "nowrap", opacity: interpolate(c1, [0, 10], [0, 1], CL), transform: `translateY(${((1 - interpolate(c1, [0, 10], [0, 1], { ...CL, easing: EX })) * 22).toFixed(1)}px)` }}>{el.small}</div> : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "tag") {
    const big = el.big ?? "", fs = fit(big, 520, 96), w = 150 + big.length * fs * 0.5 + 50, bounce = ((local % 26) / 26);
    return (
      <AbsoluteFill>
        <div style={{ position: "absolute", left: (W - w) / 2, top: T, width: w, height: 136, borderRadius: 68, opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 50 + outK * 30).toFixed(1)}px)`, ...GLASS }}>
          <div style={{ position: "absolute", left: 12, top: 12, width: 108, height: 108, borderRadius: "50%", backgroundColor: KIT.mint, overflow: "hidden" }}>
            <svg width={108} height={108} viewBox="0 0 108 108"><g transform={`translate(0 ${(-16 + bounce * 26).toFixed(1)})`} opacity={interpolate(bounce, [0, 0.15, 0.8, 1], [0, 1, 1, 0])}><line x1={54} y1={26} x2={54} y2={76} stroke={KIT.ink} strokeWidth={11} strokeLinecap="round" /><polyline points="32,56 54,80 76,56" fill="none" stroke={KIT.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g></svg>
          </div>
          <div style={{ position: "absolute", left: 142, top: 0, height: 130, display: "flex", alignItems: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, color: "#fff", textTransform: "uppercase", letterSpacing: 1.5, whiteSpace: "nowrap" }}>{big}</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "bar") {
    const c0 = local - cueF(el, 0, fps, 0.9), calm = interpolate(c0, [0, 26], [0, 1], { ...CL, easing: Easing.bezier(0.4, 0, 0.2, 1) }), big = el.big ?? "";
    const pts = Array.from({ length: 61 }, (_, i) => {
      const x = 40 + i * 14, spike = [12, 27, 44].reduce((a, c) => a + Math.max(0, 1 - Math.abs(i - c) / 3.2), 0);
      return `${i ? "L" : "M"} ${x} ${(64 - spike * 50 * (1 - calm) + Math.sin(i * 0.5 + t * 2) * 3).toFixed(1)}`;
    }).join(" ");
    return (
      <AbsoluteFill>
        {card(236, <>
          <div style={{ position: "absolute", left: 40, top: 20, right: 40, height: 100, display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ transform: "rotate(-18deg)", marginTop: 4 }}><Moon d={70} glow={false} id={`b${start}`} /></div>
            <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(big, CW - 190, 92), color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{big}</div>
          </div>
          <svg width={CW} height={100} viewBox={`0 0 ${CW} 100`} style={{ position: "absolute", left: 0, top: 124, overflow: "visible" }}>
            <line x1={40} y1={64} x2={CW - 40} y2={64} stroke="rgba(255,255,255,0.14)" strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" />
            <path d={pts} fill="none" stroke={KIT.mint} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 8px rgba(212,255,186,0.5))" }} />
          </svg>
        </>)}
      </AbsoluteFill>
    );
  }

  if (mode === "toggle") {
    const c1 = local - cueF(el, 0, fps, 0.5), c2 = local - cueF(el, 1, fps, 1.4);
    const k = interpolate(c2, [0, 12], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.1, 1.2) }), a = el.a ?? "", b = el.b ?? "", TWd = 250, fs = Math.min(fit(a, 280, 96), fit(b, 280, 96));
    return (
      <AbsoluteFill>
        {card(200, <>
          <div style={{ position: "absolute", left: 0, top: 0, width: (CW - TWd) / 2, height: 196, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, color: k < 0.5 ? KIT.mint : "rgba(255,255,255,0.4)", textTransform: "uppercase", opacity: interpolate(c1, [0, 8], [0, 1], CL) }}>{a}</div>
          <div style={{ position: "absolute", right: 0, top: 0, width: (CW - TWd) / 2, height: 196, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, color: k >= 0.5 ? KIT.mint : "rgba(255,255,255,0.4)", textTransform: "uppercase", opacity: interpolate(c1, [0, 8], [0, 1], CL) }}>{b}</div>
          <div style={{ position: "absolute", left: (CW - TWd) / 2, top: 38, width: TWd, height: 120, borderRadius: 60, backgroundColor: k < 0.5 ? KIT.deep : KIT.green, border: "3px solid rgba(212,255,186,0.5)" }}>
            <div style={{ position: "absolute", left: 8 + k * (TWd - 16 - 98 - 6), top: 8, width: 98, height: 98, borderRadius: "50%", backgroundColor: KIT.ink, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
              {k < 0.5 ? <div style={{ transform: "rotate(-18deg)" }}><Moon d={62} glow={false} id={`t${start}`} /></div> : <Sun d={78} t={t} />}
            </div>
          </div>
        </>, 100)}
      </AbsoluteFill>
    );
  }

  // rise: il sole che sorge + due parole
  const c1 = local - cueF(el, 0, fps, 0.5), c2 = local - cueF(el, 1, fps, 1.6), up = interpolate(local, [4, 44], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) }), a = el.a ?? "", b = el.b ?? "";
  const fs = Math.min(fit(a, CW - 300, 100), fit(b, CW - 300, 100));
  return (
    <AbsoluteFill>
      {card(230, <>
        <div style={{ position: "absolute", left: 34, top: 28, width: 200, height: 174, overflow: "hidden", borderBottom: `6px solid ${KIT.mint}` }}>
          <div style={{ position: "absolute", left: 22, top: 150 - up * 136 }}><Sun d={156} t={t} /></div>
        </div>
        <div style={{ position: "absolute", left: 262, top: 0, width: CW - 290, height: 226, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
          {[a, b].map((s, i) => {
            const al = interpolate((i ? c2 : c1) - 2, [0, 11], [0, 1], { ...CL, easing: EX });
            return (
              <div key={i} style={{ clipPath: al < 1 ? "inset(-10px -40px -4px -40px)" : undefined }}>
                <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.08, color: i ? KIT.mint : "#fff", textTransform: "uppercase", whiteSpace: "nowrap", opacity: al > 0 ? 1 : 0, transform: `translateY(${((1 - al) * 105).toFixed(1)}%)` }}>{s}</div>
              </div>
            );
          })}
        </div>
      </>)}
    </AbsoluteFill>
  );
};
