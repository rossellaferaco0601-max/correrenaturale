import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* N10 v2 (16/12) «il manifesto»: identità più emozionale e istituzionale: verde profondo, corsivo con grazie grande, filetti sottili.
   Modi di `einst`:
   "poster" = apertura a manifesto: Daniele dentro una finestra AD ARCO su fondo verde, sotto la domanda del titolo (riga piccola + corsivo grande), leggibile dal fotogramma 0;
              a `open` (secondi) l'arco si allarga fino a coincidere con il video. `clip` = spezzone che parte al secondo 0 dell'elemento; `fx`,`fy` = centro del volto nel fotogramma.
   "screen" = schermata a tutto schermo con la frase (riga piccola + corsivo grande) e un punto che diventa un grande cerchio (piccolo passo → grande differenza).
   "name"   = breve schermata con il nome: entra ed esce con una tendina verticale.
   "plate"  = targa sotto il mento: filetto, riga piccola, riga grande (con `num` il numero grande a sinistra).
   "word"   = una parola grande alla volta (`items`, `onAt` una per parola), con il filetto che si ridisegna. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const GREEN = "radial-gradient(ellipse at 50% 38%, #24520F 0%, #183C09 52%, #0F2606 100%)";
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const fit = (t: string, w: number, max: number, em = 0.48, min = 64) => Math.max(min, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const Paper: React.FC = () => <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "soft-light", opacity: 0.5 }} />;

export const EInst: React.FC<P<"einst">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 12], [0, 1], { ...CL, easing: EX });

  if (mode === "poster") {
    const oF = Math.round((el.open ?? el.dur - 0.6) * fps), k = interpolate(local, [oF, durF - 1], [0, 1], { ...CL, easing: Easing.bezier(0.65, 0, 0.3, 1) });
    if (k >= 1) return null;   // ultimo fotogramma: la finestra coincide con il video vero
    const AW = 660, AH = 830, AX = (W - AW) / 2, AY = 150, s0 = el.scale ?? 0.8, fx = el.fx ?? 0.5, fy = el.fy ?? 0.36;
    const x = AX * (1 - k), y = AY * (1 - k), w = AW + (W - AW) * k, h = AH + (H - AH) * k, s = s0 + (1 - s0) * k;
    // posizione assoluta del video: il volto al centro della finestra, poi a tutto schermo
    const vx = (AX + AW / 2 - fx * W * s0) * (1 - k), vy = (AY + AH * 0.47 - fy * H * s0) * (1 - k);
    const breathe = 1 + 0.012 * Math.sin(t * 1.4) * (1 - k), tk = 1 - interpolate(k, [0, 0.45], [0, 1], CL);
    const big = Math.min(...lines.map((l) => fit(l, 940, 150, 0.4, 96)));
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: GREEN, opacity: k < 0.98 ? 1 : 0 }} />
        <Paper />
        {/* filetto di cornice */}
        <div style={{ position: "absolute", left: 40, top: 96, width: W - 80, height: H * 0.8 - 150, border: "2px solid rgba(212,255,186,0.35)", borderRadius: 6, opacity: tk }} />
        <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: `${((AW / 2) * (1 - k)).toFixed(1)}px ${((AW / 2) * (1 - k)).toFixed(1)}px ${(10 * (1 - k)).toFixed(1)}px ${(10 * (1 - k)).toFixed(1)}px`, boxShadow: k < 1 ? "0 30px 70px rgba(0,0,0,0.5)" : undefined, transform: `scale(${breathe.toFixed(4)})` }}>
          <OffthreadVideo muted src={staticFile(el.clip ?? "")} style={{ position: "absolute", left: vx - x, top: vy - y, width: W * s, height: H * s, filter: GRADE }} />
        </div>
        {k < 0.5 ? <div style={{ position: "absolute", left: AX - 12, top: AY - 12, width: AW + 24, height: AH + 24, borderRadius: `${AW / 2 + 12}px ${AW / 2 + 12}px 18px 18px`, border: `3px solid ${KIT.mint}`, opacity: 0.8 * tk }} /> : null}
        <div style={{ position: "absolute", left: 0, top: AY + AH + 46, width: W, textAlign: "center", opacity: tk, transform: `translateY(${((1 - tk) * 60).toFixed(1)}px)` }}>
          {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: KIT.mint, textTransform: "uppercase", letterSpacing: 5, whiteSpace: "nowrap" }}>{el.small}</div> : null}
          {lines.map((l, i) => <div key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: big, lineHeight: 1.0, color: "#fff", whiteSpace: "nowrap" }}>{l}</div>)}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "screen") {
    const c0 = local - cueF(el, 0, fps, 0.25), c1 = local - cueF(el, 1, fps, 1.2);
    const ring = interpolate(c1, [0, 34], [0, 1], { ...CL, easing: EX }), big = Math.min(...lines.map((l) => fit(l, 864, 230, 0.43, 110)));   // scritte entro 972 px a destra (zona sicura)
    return (
      <AbsoluteFill style={{ background: GREEN }}>
        <Paper />
        <div style={{ position: "absolute", left: 40, top: 96, width: W - 80, height: H * 0.8 - 150, border: "2px solid rgba(212,255,186,0.35)", borderRadius: 6 }} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* il piccolo passo: un punto; la grande differenza: i cerchi che partono da lì */}
          {[0, 1, 2].map((i) => <circle key={i} cx={W / 2} cy={520} r={26 + ring * (150 + i * 105)} fill="none" stroke={KIT.mint} strokeWidth={i ? 3 : 6} opacity={ring > 0 ? (0.8 - i * 0.24) : 0} strokeDasharray={i === 1 ? "4 16" : undefined} />)}
          <circle cx={W / 2} cy={520} r={26 * interpolate(c0, [0, 5, 10], [0, 1.3, 1], CL) * (1 + 0.08 * Math.sin(t * 4))} fill={KIT.mint} />
        </svg>
        <div style={{ position: "absolute", left: 0, top: 880, width: W, textAlign: "center" }}>
          {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 84, lineHeight: 1.1, color: KIT.mint, textTransform: "uppercase", letterSpacing: 5, whiteSpace: "nowrap", opacity: interpolate(c0, [0, 8], [0, 1], CL), transform: `translateY(${((1 - interpolate(c0, [0, 10], [0, 1], { ...CL, easing: EX })) * 24).toFixed(1)}px)` }}>{el.small}</div> : null}
          {lines.map((l, i) => {
            const a = interpolate(c1 - i * 5, [0, 12], [0, 1], { ...CL, easing: EX });
            return <div key={i} style={{ clipPath: a < 1 ? "inset(-20px -60px -16px -60px)" : undefined }}><div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: big, lineHeight: 0.98, color: "#fff", whiteSpace: "nowrap", opacity: a > 0 ? 1 : 0, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{l}</div></div>;
          })}
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "name") {
    // tendina verticale: si apre dal centro e si richiude
    const op = interpolate(local, [0, 9], [0, 1], { ...CL, easing: EX }), cl = interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) }), hh = (op * (1 - cl)) * 50;
    const c0 = local - cueF(el, 0, fps, 0.2), big = el.big ?? "", fs = fit(big, 864, 150, 0.49);
    const rule = interpolate(c0, [0, 16], [0, 1], { ...CL, easing: EX });
    return (
      <AbsoluteFill style={{ clipPath: `inset(${(50 - hh).toFixed(2)}% 0 ${(50 - hh).toFixed(2)}% 0)` }}>
        <AbsoluteFill style={{ background: GREEN }} />
        <Paper />
        <div style={{ position: "absolute", left: 0, top: 640, width: W, textAlign: "center" }}>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 110, lineHeight: 1.0, color: KIT.mint, opacity: interpolate(c0, [0, 8], [0, 1], CL) }}>{el.small}</div> : null}
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, transform: `scale(${interpolate(c0 - 3, [0, 12], [0.9, 1], { ...CL, easing: EX }).toFixed(3)})`, opacity: interpolate(c0 - 3, [0, 6], [0, 1], CL) }}>{big}</div>
          <div style={{ width: 620 * rule, height: 6, backgroundColor: KIT.mint, margin: "22px auto 0 auto", borderRadius: 3 }} />
        </div>
      </AbsoluteFill>
    );
  }

  if (mode === "plate") {
    const c0 = local - cueF(el, 0, fps, 0.15), c1 = local - cueF(el, 1, fps, 0.7), big = el.big ?? "", NW = el.num ? 230 : 0;
    const rule = interpolate(local, [0, 14], [0, 1], { ...CL, easing: EX }), fsB = fit(big, CW - NW - 30, 124);
    return (
      <AbsoluteFill style={{ opacity: 1 - outK }}>
        {/* ombra morbida dietro la targa: sfuma sopra E sotto (mai una fascia piena con il bordo netto: regola del 10/11) */}
        <div style={{ position: "absolute", left: 0, top: T - 130, width: W, height: 620, background: "linear-gradient(180deg, rgba(12,28,8,0) 0%, rgba(12,28,8,0.72) 26%, rgba(10,22,8,0.76) 58%, rgba(10,22,8,0) 100%)", opacity: inK }} />
        <div style={{ position: "absolute", left: CX, top: T, width: CW * rule, height: 5, backgroundColor: KIT.mint, borderRadius: 3 }} />
        <div style={{ position: "absolute", left: CX, top: T + 22, width: CW, display: "flex", alignItems: "center", gap: 26 }}>
          {el.num ? <div style={{ width: NW - 26, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 236, lineHeight: 0.9, color: KIT.mint, textShadow: SOFT, transform: `scale(${interpolate(c0, [0, 5, 11], [0.6, 1.1, 1], CL).toFixed(3)})`, opacity: c0 >= 0 ? 1 : 0 }}>{el.num}</div> : null}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 84, lineHeight: 1.0, color: "#fff", textShadow: SOFT, whiteSpace: "nowrap", opacity: interpolate(c0, [0, 9], [0, 1], CL) }}>{el.small}</div> : null}
            <div style={{ clipPath: c1 < 12 ? "inset(-10px -40px -6px -40px)" : undefined }}>
              <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsB, lineHeight: 1.06, color: "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.5, opacity: c1 >= 0 ? 1 : 0, transform: `translateY(${((1 - interpolate(c1, [0, 12], [0, 1], { ...CL, easing: EX })) * 105).toFixed(1)}%)` }}>{big}</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // word: una parola grande alla volta
  const items = el.items ?? [], cues = items.map((_, i) => local - cueF(el, i, fps, 0.2 + i * 1.2)), cur = cues.reduce((acc, v, i) => (v >= 0 ? i : acc), -1);
  if (cur < 0) return null;
  const l = cues[cur], a = interpolate(l, [0, 11], [0, 1], { ...CL, easing: EX }), s = items[cur], fs = fit(s, 864, 190, 0.5), rule = interpolate(l, [0, 14], [0, 1], { ...CL, easing: EX });
  return (
    <AbsoluteFill style={{ opacity: 1 - outK }}>
      <div style={{ position: "absolute", left: 0, top: T - 130, width: W, height: 560, background: "linear-gradient(180deg, rgba(12,28,8,0) 0%, rgba(12,28,8,0.7) 28%, rgba(10,22,8,0.74) 55%, rgba(10,22,8,0) 100%)" }} />
      <div style={{ position: "absolute", left: 0, top: T, width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 300 * rule, height: 5, backgroundColor: KIT.mint, borderRadius: 3, marginBottom: 10 }} />
        <div style={{ clipPath: a < 1 ? "inset(-10px -60px -8px -60px)" : undefined }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.04, color: "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 2, transform: `translateY(${((1 - a) * 105).toFixed(1)}%)` }}>{s}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
