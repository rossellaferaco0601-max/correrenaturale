import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* P3 v2 (16/12) «il quarto d'ora»: reel brevissimo con UN solo dato. Motivo ricorrente: il quadrante dell'orologio con un quarto colorato (15 minuti)
   e cento puntini dai quali ne cadono ventisei. Carta chiara, inchiostro, verde del marchio: divulgazione pulita, nessuna citazione in grafica.
   Modi di `equarter`:
   "title" = cartoncino del titolo sotto il mento, leggibile dal fotogramma 0: quadrante + righe + parola chiave in riquadro.
   "page"  = pagina di carta a tutto schermo con Daniele dentro una finestra a foto (`clip` = il master, `fx`,`fy` = centro del volto, `scale`):
             prima «15 minuti al giorno» con il quadrante che si riempie (finisce a `onAt[0]`), poi (`onAt[1]`) i cento puntini e (`onAt[2]`) il numero grande `num`. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2;
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const Paper: React.FC<{ o?: number }> = ({ o = 0.55 }) => <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "multiply", opacity: o }} />;

// quadrante: il settore colorato va da mezzogiorno in senso orario fino a `k` × 90 gradi (un quarto d'ora)
const Dial: React.FC<{ size: number; k: number; stroke?: string; fill?: string; pulse?: number }> = ({ size, k, stroke = KIT.ink, fill = KIT.green, pulse = 0 }) => {
  const r = 46, a = (Math.max(0.001, Math.min(1, k)) * Math.PI) / 2, x = 50 + r * Math.sin(a), y = 50 - r * Math.cos(a);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible", transform: `scale(${(1 + pulse * 0.08).toFixed(3)})` }}>
      <circle cx={50} cy={50} r={r} fill="#fff" stroke={stroke} strokeWidth={3.4} />
      <path d={`M50 50 L50 ${50 - r} A${r} ${r} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`} fill={fill} />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i * Math.PI) / 6, big = i % 3 === 0, r0 = r - (big ? 9 : 5);
        return <line key={i} x1={50 + r0 * Math.sin(t)} y1={50 - r0 * Math.cos(t)} x2={50 + (r - 1.5) * Math.sin(t)} y2={50 - (r - 1.5) * Math.cos(t)} stroke={stroke} strokeWidth={big ? 2.6 : 1.4} strokeLinecap="round" />;
      })}
      <line x1={50} y1={50} x2={50 + (r - 12) * Math.sin(a)} y2={50 - (r - 12) * Math.cos(a)} stroke={stroke} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={50} cy={50} r={4.2} fill={stroke} />
    </svg>
  );
};

export const EQuarter: React.FC<P<"equarter">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, lines = el.lines ?? [];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });

  if (el.mode === "title") {
    // il quarto si colora nel primo secondo, poi la lancetta «respira» appena
    const k = interpolate(local, [3, 26], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.2, 1) });
    const tw = CW - 190 - 70;
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, backgroundColor: KIT.paper, boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.3)", overflow: "hidden", opacity: 1 - outK, transform: `translateY(${(outK * 60).toFixed(1)}px)` }}>
        <Paper />
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 30, padding: "24px 36px 28px 34px" }}>
          <div style={{ flex: "0 0 auto" }}><Dial size={190} k={k} pulse={interpolate(local, [26, 30, 36], [0, 1, 0], CL)} /></div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
            {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, tw, i === 0 ? 104 : 84), lineHeight: 1.04, color: i === 0 ? KIT.green : KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{s}</div>)}
            {el.box ? <div style={{ marginTop: 6, backgroundColor: KIT.ink, color: KIT.mint, padding: "0 18px 6px 18px", borderRadius: 12, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, tw - 36, 100), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div> : null}
          </div>
        </div>
      </div>
    );
  }

  // pagina: finestra tonda con Daniele + il dato
  const c0 = cueF(el, 0, fps, 1.8), c1 = local - cueF(el, 1, fps, 3.5), c2 = local - cueF(el, 2, fps, 5.4);
  const R = 262, WX = W / 2, WY = 420, s = el.scale ?? 1, fx = el.fx ?? 0.5, fy = el.fy ?? 0.33;
  const sweep = interpolate(local, [0, c0], [0, 1], { ...CL, easing: Easing.bezier(0.3, 0, 0.4, 1) });
  const hit = interpolate(local - c0, [0, 4, 10], [0, 1, 0], CL);
  // secondo tempo: il blocco dei 15 minuti si rimpicciolisce in una riga; puntini e numero prendono la scena
  const m = interpolate(c1, [0, 9], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.2, 1) });
  const slam = interpolate(c2, [0, 5], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const COLS = 25, ROWS = 4, PITCH = 33, DOT = 23, gone = el.gone ?? 26, DX = (W - COLS * PITCH + (PITCH - DOT)) / 2, DY = 1262;
  return (
    <AbsoluteFill style={{ backgroundColor: KIT.paper }}>
      <Paper o={0.7} />
      {/* finestra: una foto appoggiata sulla pagina, appena ruotata */}
      <div style={{ position: "absolute", left: WX - R, top: WY - R, width: 2 * R, height: 2 * R, transform: "rotate(-2deg)" }}>
        <div style={{ position: "absolute", left: 14, top: 16, width: 2 * R, height: 2 * R, borderRadius: 46, backgroundColor: KIT.green }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 2 * R, height: 2 * R, borderRadius: 46, overflow: "hidden", boxShadow: "0 14px 40px rgba(24,31,34,0.28)" }}>
          <OffthreadVideo muted src={staticFile(el.clip ?? "")} style={{ position: "absolute", left: R - fx * W * s, top: R - fy * H * s, width: W * s, height: H * s, filter: GRADE }} />
        </div>
      </div>
      {/* primo tempo: 15 minuti al giorno */}
      <div style={{ position: "absolute", left: 0, top: 760 - m * 40, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 44, transform: `scale(${(1 - m * 0.5).toFixed(3)})`, transformOrigin: "50% 0%", opacity: 1 - Math.min(1, m * 1.6) }}>
        <Dial size={330} k={sweep} pulse={hit} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 330, lineHeight: 0.84, color: KIT.green, transform: `scale(${(1 + hit * 0.06).toFixed(3)})`, transformOrigin: "0% 60%" }}>{el.big ?? "15"}</div>
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 122, lineHeight: 1.0, color: KIT.ink, textTransform: "uppercase", letterSpacing: 2 }}>{el.unit ?? "minuti"}</div>
          {el.small ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 92, lineHeight: 1.0, color: KIT.ink }}>{el.small}</div> : null}
        </div>
      </div>
      {/* secondo tempo: i 15 minuti restano in una riga sola (mai sotto i 64 px), poi la riga che spiega, il numero grande, i cento puntini */}
      {m > 0 ? (
        <div style={{ position: "absolute", left: 0, top: 712, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: interpolate(m, [0.4, 1], [0, 1], CL) }}>
          <Dial size={92} k={1} />
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 80, lineHeight: 1.0, color: KIT.green, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.big ?? "15"} {el.unit ?? "minuti"}</span>
          {el.small ? <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 80, lineHeight: 1.0, color: KIT.ink, whiteSpace: "nowrap" }}>{el.small}</span> : null}
        </div>
      ) : null}
      {c2 >= 0 ? (
        <div style={{ position: "absolute", left: 0, top: 952, width: W, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 318, lineHeight: 0.92, color: KIT.ink, whiteSpace: "nowrap", transform: `scale(${(1.35 - 0.35 * slam).toFixed(3)})`, transformOrigin: "50% 55%", opacity: Math.min(1, slam * 2) }}>
          <span style={{ display: "inline-block", lineHeight: 0.92, backgroundColor: KIT.ink, color: "#95FF00", padding: "0 30px 16px 22px", borderRadius: 26 }}>{el.num ?? "−26%"}</span>
        </div>
      ) : null}
      {el.label && c1 >= 0 ? (
        <div style={{ position: "absolute", left: 0, top: 824, width: W, textAlign: "center", fontFamily: SAIRA, fontWeight: 700, fontSize: 96, lineHeight: 1.05, color: KIT.ink, textTransform: "uppercase", letterSpacing: 3, whiteSpace: "nowrap", opacity: interpolate(c1, [3, 10], [0, 1], CL) }}>{el.label}</div>
      ) : null}
      {c1 >= 0 ? Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = i % COLS, row = Math.floor(i / COLS), pop = interpolate(c1 - 4 - col * 0.45 - row, [0, 5], [0, 1], { ...CL, easing: EX });
        // i ventisei che cadono: le ultime colonne, dall'alto in basso
        const order = (COLS - 1 - col) * ROWS + row, out = order < gone;
        const fall = out ? interpolate(c2 - 1 - order * 0.32, [0, 12], [0, 1], { ...CL, easing: Easing.in(Easing.quad) }) : 0;
        return <div key={i} style={{ position: "absolute", left: DX + col * PITCH, top: DY + row * PITCH + fall * 58, width: DOT, height: DOT, borderRadius: "50%", backgroundColor: out && c2 >= 0 ? "transparent" : KIT.green, border: out && c2 >= 0 ? `3px solid ${KIT.green}` : undefined, boxSizing: "border-box", opacity: pop * (1 - fall * 0.6), transform: `scale(${pop.toFixed(3)})` }} />;
      }) : null}
    </AbsoluteFill>
  );
};
