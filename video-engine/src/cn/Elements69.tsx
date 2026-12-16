import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N7 v2 (16/12) «lo scanner»: la sagoma del corpo è il corridore 3D in creta scura (scripts/b3d/body_zones.py: un fotogramma ogni 6°, più una png per zona);
   Remotion decide il giro e quale zona si accende. Niente persone disegnate.
   Modi di `escan`:
   "title"  = cartello del titolo sotto il mento (leggibile dal fotogramma 0), con la riga di scansione che passa.
   "page"   = schermata a tutto schermo: titolo in testa, figura che gira di scatto da una vista all'altra, elenco delle zone che si accendono una alla volta (`onAt`: una per zona).
   "window" = finestra nella metà bassa con il busto ingrandito: zone (`onAt` una per zona), poi la parola grande `big` (`onAt` ultimo).
   "full"   = schermata con la figura intera, tutte le zone accese, e la frase grande.
   "mini"   = cartello con un riquadro piccolo (figura intera o parte alta) e due righe.
   `zones` = nomi delle png (fianchi, polpacci, glutei, gambe, addominali, schiena, alto); `labels` = scritte; `turn` = angolo di partenza e angolo per ogni zona. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2, STEP = 6, IW = 760, IH = 1140;
const GLASS: React.CSSProperties = { background: "linear-gradient(160deg, rgba(30,44,36,0.95) 0%, rgba(18,26,22,0.96) 60%, rgba(12,18,16,0.97) 100%)", border: "2px solid rgba(212,255,186,0.26)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.35)" };
const PAGE = "radial-gradient(ellipse at 50% 46%, #1F3A1A 0%, #142512 48%, #0C140E 100%)";
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const pad3 = (n: number) => String(n).padStart(3, "0");
const src = (name: string, a: number) => staticFile(`cn/props/corpo/${name}_${pad3(((Math.round(a / STEP) * STEP) % 360 + 360) % 360)}.png`);

// la figura: fotogramma dell'angolo più vicino; le zone sopra, con l'alone
const Body: React.FC<{ angle: number; zones: Record<string, number>; h: number; t: number; style?: React.CSSProperties }> = ({ angle, zones, h, t, style }) => {
  const w = (h * IW) / IH, pulse = 0.82 + 0.18 * Math.sin(t * 5.2);
  return (
    <div style={{ position: "absolute", width: w, height: h, ...style }}>
      <Img src={src("corpo", angle)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      {Object.entries(zones).map(([n, o]) => o > 0.01 ? (
        <Img key={n} src={src(n, angle)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, opacity: Math.min(1, o) * pulse, filter: `drop-shadow(0 0 ${Math.round(h / 70)}px rgba(149,255,0,0.85)) drop-shadow(0 0 ${Math.round(h / 28)}px rgba(149,255,0,0.45))` }} />
      ) : null)}
    </div>
  );
};
// giro a scatti: tra una vista e l'altra in 13 fotogrammi
const angleAt = (local: number, cues: number[], turn: number[]) => {
  let a = turn[0] ?? 0;
  cues.forEach((c, i) => { const to = turn[i + 1] ?? a, k = interpolate(local - c + 5, [0, 13], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.15, 1) }); a = a + (to - a) * k; });
  return a;
};
const Scanline: React.FC<{ x: number; y: number; w: number; h: number; t: number }> = ({ x, y, w, h, t }) => {
  const f = (t * 0.42) % 1;
  return <div style={{ position: "absolute", left: x, top: y + f * h, width: w, height: 5, background: `linear-gradient(90deg, rgba(212,255,186,0) 0%, ${KIT.mint} 22%, ${KIT.mint} 78%, rgba(212,255,186,0) 100%)`, opacity: 0.55 * Math.sin(Math.PI * f), boxShadow: "0 0 18px rgba(212,255,186,0.7)" }} />;
};
const Corners: React.FC<{ x: number; y: number; w: number; h: number; s?: number }> = ({ x, y, w, h, s = 46 }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
    {[[0, 0, 1, 1], [1, 0, -1, 1], [1, 1, -1, -1], [0, 1, 1, -1]].map(([fx, fy, sx, sy], i) => {
      const px = x + fx * w, py = y + fy * h;
      return <polyline key={i} points={`${px + sx * s},${py} ${px},${py} ${px},${py + sy * s}`} fill="none" stroke={KIT.mint} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />;
    })}
  </svg>
);
const Title: React.FC<{ lines: string[]; box?: string; w: number; max1: number; max2: number }> = ({ lines, box, w, max1, max2 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
    {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, w, max1), lineHeight: 1.06, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5 }}>{s}</div>)}
    {box ? <div style={{ backgroundColor: KIT.mint, color: KIT.ink, padding: "0 24px 8px 24px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(box, w - 60, max2), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{box}</div> : null}
  </div>
);

export const EScan: React.FC<P<"escan">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode;
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX });
  const zones = el.zones ?? [], labels = el.labels ?? [], turn = el.turn ?? [30];
  const cues = zones.map((_, i) => cueF(el, i, fps, 0.6 + i * 0.9));
  const lit = (i: number) => interpolate(local - cues[i], [0, 3, 6, 9], [0, 1, 0.35, 1], CL);

  if (mode === "title") {
    const lines = el.lines ?? [], CH = lines.length * fit(lines[0] ?? "", CW - 110, 100) * 1.06 + (el.box ? fit(el.box, CW - 170, 124) * 1.1 + 18 : 0) + 64;
    return (
      <AbsoluteFill style={{ opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 50 + outK * 40).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: CX, top: T, width: CW, height: CH, borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", ...GLASS }}>
          <Title lines={lines} box={el.box} w={CW - 110} max1={100} max2={124} />
          <Scanline x={0} y={0} w={CW} h={CH} t={t} />
        </div>
        <Corners x={CX - 14} y={T - 14} w={CW + 28} h={CH + 28} />
      </AbsoluteFill>
    );
  }

  if (mode === "page" || mode === "full") {
    const lines = el.lines ?? [], full = mode === "full";
    // la pagina esce scivolando giù (se non è su uno stacco)
    const slide = el.hardOut ? 0 : interpolate(local, [durF - 11, durF], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) });
    const a = full ? (turn[0] ?? 20) + (local / fps) * 34 : angleAt(local, cues, turn);
    const zs: Record<string, number> = {};
    if (full) zones.forEach((z, i) => { zs[z] = interpolate(local - 2 - i * 2, [0, 5], [0, 1], CL); });
    else zones.forEach((z, i) => { const next = cues[i + 1] ?? Infinity; zs[z] = Math.max(zs[z] ?? 0, local >= cues[i] && local < next + 4 ? lit(i) * (local >= next ? 1 - (local - next) / 4 : 1) : 0); });
    const BH = full ? 1010 : 1040, bx = full ? (W - (BH * IW) / IH) / 2 : 20, by = full ? 250 : 470;
    const c0 = local - cueF(el, 0, fps, 0.2);
    return (
      <AbsoluteFill style={{ transform: `translateY(${(slide * H).toFixed(0)}px)` }}>
        <AbsoluteFill style={{ background: PAGE }} />
        <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(212,255,186,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(212,255,186,0.055) 2px, transparent 2px)", backgroundSize: "90px 90px" }} />
        {/* pedana */}
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          {[1, 0.72, 0.44].map((s, i) => <ellipse key={i} cx={bx + (BH * IW) / IH / 2} cy={by + BH * 0.915} rx={300 * s} ry={64 * s} fill={i === 2 ? "rgba(212,255,186,0.1)" : "none"} stroke={KIT.mint} strokeWidth={i ? 3 : 5} opacity={0.5 - i * 0.1} strokeDasharray={i === 1 ? "6 16" : undefined} />)}
        </svg>
        <Body angle={a} zones={zs} h={BH} t={t} style={{ left: bx, top: by }} />
        <Scanline x={bx + 40} y={by + 40} w={(BH * IW) / IH - 80} h={BH - 120} t={t} />
        {!full ? (
          <>
            <div style={{ position: "absolute", left: 0, top: 170, width: W }}><Title lines={lines} box={el.box} w={CW - 60} max1={96} max2={118} /></div>
            {el.small ? <div style={{ position: "absolute", left: 0, top: 170 + (lines.length ? 250 : 0), width: W, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, 940, 72, 0.39), color: KIT.mint, whiteSpace: "nowrap", opacity: interpolate(local - 4, [0, 10], [0, 1], CL) }}>{el.small}</div> : null}
            <div style={{ position: "absolute", left: 640, top: 760, width: 400, display: "flex", flexDirection: "column", gap: 20 }}>
              {labels.map((s, i) => {
                const on = local >= cues[i], k = interpolate(local - cues[i], [0, 9], [0, 1], { ...CL, easing: EX }), cur = on && local < (cues[i + 1] ?? Infinity);
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, opacity: on ? 1 : 0.28, transform: `translateX(${((1 - k) * (on ? 40 : 0)).toFixed(1)}px)` }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", backgroundColor: on ? "#95FF00" : "rgba(255,255,255,0.5)", boxShadow: cur ? "0 0 16px rgba(149,255,0,0.9)" : undefined, flexShrink: 0 }} />
                    <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, 340, 86), lineHeight: 1.05, color: cur ? KIT.ink : "#fff", backgroundColor: cur ? KIT.mint : "transparent", padding: "0 12px 4px 12px", marginLeft: -12, borderRadius: 10, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div style={{ position: "absolute", left: 0, top: 1245, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            {lines.map((s, i) => {
              const k = interpolate(c0 - i * 4, [0, 11], [0, 1], { ...CL, easing: EX });
              return <div key={i} style={{ clipPath: k < 1 ? "inset(-10px -60px -6px -60px)" : undefined }}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, 930, 150), lineHeight: 1.04, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, textShadow: "0 6px 24px rgba(0,0,0,0.6)", opacity: k > 0 ? 1 : 0, transform: `translateY(${((1 - k) * 105).toFixed(1)}%)` }}>{s}</div></div>;
            })}
            {el.box ? <div style={{ backgroundColor: KIT.mint, color: KIT.ink, padding: "0 26px 8px 26px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, 870, 168), lineHeight: 1.08, textTransform: "uppercase", whiteSpace: "nowrap", transform: `scale(${interpolate(c0 - 8, [0, 5, 10], [0, 1.08, 1], CL).toFixed(3)})` }}>{el.box}</div> : null}
          </div>
        )}
        <Corners x={36} y={130} w={W - 72} h={H * 0.8 - 150} s={60} />
      </AbsoluteFill>
    );
  }

  if (mode === "window") {
    // finestra con il busto ingrandito (vita 0,2 → collo 0,69 della figura): la figura è alta 2,05 volte la finestra
    const WH = Math.round(H * 0.8 - T - 6), FW = 430, BH = WH * 2.3, a = angleAt(local, cues, turn), cb = local - cueF(el, zones.length, fps, 3);
    const zs: Record<string, number> = {}; zones.forEach((z, i) => { zs[z] = local >= cues[i] ? lit(i) : 0; });
    const big = el.big ?? "", bk = interpolate(cb, [0, 5, 11], [0, 1.1, 1], CL);
    return (
      <AbsoluteFill style={{ opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 90 + outK * 50).toFixed(1)}px)` }}>
        <div style={{ position: "absolute", left: CX, top: T, width: CW, height: WH, borderRadius: 44, overflow: "hidden", ...GLASS }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: FW, height: WH, overflow: "hidden", background: PAGE, borderRight: "2px solid rgba(212,255,186,0.26)" }}>
            <Body angle={a} zones={zs} h={BH} t={t} style={{ left: FW / 2 - (BH * IW) / IH / 2, top: -BH * 0.215 }} />
            <Scanline x={20} y={10} w={FW - 40} h={WH - 30} t={t} />
          </div>
          <div style={{ position: "absolute", left: FW + 34, top: 0, width: CW - FW - 60, height: WH, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
            {labels.map((s, i) => {
              const on = local >= cues[i], k = interpolate(local - cues[i], [0, 9], [0, 1], { ...CL, easing: EX });
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, opacity: on ? 1 : 0, transform: `translateX(${((1 - k) * 40).toFixed(1)}px)` }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "#95FF00", boxShadow: "0 0 14px rgba(149,255,0,0.9)", flexShrink: 0 }} />
                  <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - FW - 110, 88), lineHeight: 1.05, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>
                </div>
              );
            })}
            {big ? (
              <div style={{ marginTop: 10, opacity: cb >= 0 ? 1 : 0 }}>
                {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 64, lineHeight: 1.05, color: KIT.mint, whiteSpace: "nowrap" }}>{el.small}</div> : null}
                <div style={{ display: "inline-block", backgroundColor: KIT.mint, color: KIT.ink, padding: "0 18px 6px 18px", borderRadius: 12, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(big, CW - FW - 110, 104), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap", transform: `scale(${bk.toFixed(3)})`, transformOrigin: "0% 50%" }}>{big}</div>
              </div>
            ) : null}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // mini: riquadro piccolo + due righe
  const CH = 250, top = el.crop === "alto", BH = top ? 560 : 236, a = (turn[0] ?? 20) + Math.sin(t * 1.3) * 14, c1 = local - cueF(el, 0, fps, 0.3), c2 = local - cueF(el, 1, fps, 1.2);
  const zs: Record<string, number> = {}; zones.forEach((z) => { zs[z] = interpolate(c1, [0, 3, 6, 9], [0, 1, 0.35, 1], CL); });
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 60 + outK * 36).toFixed(1)}px)` }}>
      <div style={{ position: "absolute", left: CX, top: T, width: CW, height: CH, borderRadius: 40, overflow: "hidden", ...GLASS }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 230, height: CH, overflow: "hidden", background: PAGE, borderRight: "2px solid rgba(212,255,186,0.26)" }}>
          <Body angle={a} zones={zs} h={BH} t={t} style={{ left: 115 - (BH * IW) / IH / 2, top: top ? -62 : 6 }} />
        </div>
        <div style={{ position: "absolute", left: 262, top: 0, width: CW - 290, height: CH - 4, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
          <div style={{ clipPath: "inset(-10px -40px -4px -40px)" }}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.big ?? "", CW - 300, 104), lineHeight: 1.08, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", transform: `translateY(${((1 - interpolate(c1, [0, 11], [0, 1], { ...CL, easing: EX })) * 105).toFixed(1)}%)` }}>{el.big}</div></div>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, CW - 296, 70, 0.39), lineHeight: 1.08, color: KIT.mint, whiteSpace: "nowrap", opacity: interpolate(c2, [0, 9], [0, 1], CL) }}>{el.small}</div> : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
