import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF, GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* M5 v2 (15/12) «la pagina»: il reel più editoriale della serie. Poche parole grandi, pulite, animate con delicatezza.
   `epage` = apertura a pagina di rivista: il video VERO sta in una finestra (niente scontorno), sotto il titolo composto come in pagina;
   poi la finestra si allarga fino a tutto schermo (il bordo si allontana dal volto, non ci passa mai sopra).
   `espread` = due etichette contrapposte ai lati di un filetto (TROPPA TENSIONE | POCO CONTROLLO), senza scatole.
   `eharmony` = la parola ARMONIA con una fila di aste: prima ognuna per conto suo, poi tutte nella stessa onda; le due esterne (le mani) si accendono. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const SOFT = "0 3px 0 rgba(8,12,8,0.3), 0 8px 30px rgba(0,0,0,0.66), 0 0 4px rgba(8,12,8,0.75)";
const carta = (x: number, y: number): React.CSSProperties => ({ backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: `${W}px ${H}px`, backgroundPosition: `${-x}px ${-y}px` });
/** riga che sale da sotto la sua linea e si mette a fuoco */
const Rise: React.FC<{ l: number; d?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ l, d = 16, children, style }) => {
  const k = interpolate(l, [0, d], [0, 1], { ...CL, easing: EX });
  return (
    <div style={{ ...style, clipPath: k < 1 ? "inset(-40px -200px -4px -200px)" : undefined }}>
      <div style={{ transform: `translateY(${((1 - k) * 105).toFixed(1)}%)`, opacity: l < 0 ? 0 : 1, filter: k < 0.98 ? `blur(${((1 - k) * 6).toFixed(1)}px)` : undefined }}>{children}</div>
    </div>
  );
};

export const EPage: React.FC<P<"epage">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const oF = Math.round(el.open * fps), k = interpolate(local, [oF, durF], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.25, 1) });
  // finestra: da (x0,y0,x1,y1) a tutto schermo
  const x0 = 84 * (1 - k) - 12 * k, x1 = 996 * (1 - k) + (W + 12) * k, y0 = 64 * (1 - k) - 12 * k, y1 = H * el.y * (1 - k) + (H + 12) * k;
  const fsB = Math.max(64, Math.min(el.max ?? 104, Math.floor(880 / (el.title.length * 0.47)))), fsC = Math.max(64, Math.min(124, Math.floor((880 - 56) / (el.box.length * 0.47))));
  const uk = interpolate(local, [10, 26], [0, 1], CL);
  return (
    <AbsoluteFill>
      {/* quattro pezzi di carta attorno alla finestra */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: Math.max(0, y0), ...carta(0, 0) }} />
      <div style={{ position: "absolute", left: 0, top: y1, width: W, height: Math.max(0, H - y1), overflow: "hidden", ...carta(0, y1) }}>
      {/* titolo in pagina: tutto leggibile dal fotogramma 0 */}
        <div style={{ position: "absolute", left: 84, top: H * el.y + 26 - y1, width: 912 }}>
          {el.kicker ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 92, lineHeight: 1.02, color: KIT.green, whiteSpace: "nowrap" }}>{el.kicker}</div> : null}
          <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsB, lineHeight: 1.08, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", marginTop: 2 }}>{el.title}</div>
          <div style={{ display: "inline-block", backgroundColor: KIT.green, padding: "0 26px 8px 26px", marginTop: 6, marginLeft: -6, transform: "rotate(-1.2deg)", fontFamily: SAIRA, fontWeight: 900, fontSize: fsC, lineHeight: 1.1, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div>
          {el.sub ? (
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 14 }}>
              <div style={{ width: 120 * uk, height: 5, backgroundColor: KIT.ink }} />
              <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: KIT.ink, textTransform: "uppercase", letterSpacing: 4, whiteSpace: "nowrap" }}>{el.sub}</div>
            </div>
          ) : null}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: y0, width: Math.max(0, x0), height: y1 - y0, ...carta(0, y0) }} />
      <div style={{ position: "absolute", left: x1, top: y0, width: Math.max(0, W - x1), height: y1 - y0, ...carta(x1, y0) }} />
      {/* filetto della finestra + nastro */}
      <div style={{ position: "absolute", left: x0 - 4, top: y0 - 4, width: x1 - x0 + 8, height: y1 - y0 + 8, border: `4px solid ${KIT.ink}`, boxSizing: "border-box", opacity: 1 - k }} />
      <div style={{ position: "absolute", left: x1 - 150, top: y0 - 26, width: 190, height: 50, transform: "rotate(4deg)", backgroundColor: "rgba(73,118,46,0.85)", boxShadow: "0 2px 6px rgba(0,0,0,0.25)", opacity: 1 - k * 2 }} />
    </AbsoluteFill>
  );
};

export const ESpread: React.FC<P<"espread">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, aF = cueF(el, 0, fps, 0.2), bF = cueF(el, 1, fps, 2), out = interpolate(local, [durF - 9, durF], [0, 1], CL);
  const fs = Math.max(64, Math.min(el.max ?? 104, Math.floor(410 / (Math.max(...[...el.a, ...el.b].map((x) => x.length)) * 0.47)))), lh = fs * 1.06, CX = 540;
  const rk = interpolate(local - aF, [0, 18], [0, 1], { ...CL, easing: EX });
  const col = (lines: [string, string], small: string | undefined, cF: number, left: boolean) => (
    <div style={{ position: "absolute", top: T, ...(left ? { right: W - CX + 28 } : { left: CX + 28 }), textAlign: left ? "right" : "left" }}>
      <Rise l={local - cF}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: `${lh}px`, color: "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap" }}>{lines[0]}</div></Rise>
      <Rise l={local - cF - 3}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: `${lh}px`, color: KIT.mint, textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap" }}>{lines[1]}</div></Rise>
      {small ? <Rise l={local - cF - 8} style={{ marginTop: 10 }}><div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 66, lineHeight: 1.1, color: "#F3F3F0", textShadow: SOFT, whiteSpace: "nowrap" }}>{small}</div></Rise> : null}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: 1 - out, filter: out > 0 ? `blur(${(out * 8).toFixed(1)}px)` : undefined }}>
      <div style={{ position: "absolute", left: 0, top: T - 90, width: W, height: lh * 2 + 76 + 200, background: "radial-gradient(ellipse at 50% 50%, rgba(8,12,8,0.62) 0%, rgba(8,12,8,0.36) 45%, rgba(8,12,8,0) 72%)", opacity: Math.min(1, rk * 2) }} />
      <div style={{ position: "absolute", left: CX - 2, top: T + 6, width: 4, height: (lh * 2 + 70) * rk, backgroundColor: "#fff", boxShadow: "0 0 12px rgba(0,0,0,0.6)" }} />
      {col(el.a, el.as, aF, true)}
      {col(el.b, el.bs, bF, false)}
    </AbsoluteFill>
  );
};

export const EHarmony: React.FC<P<"eharmony">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, sF = cueF(el, 0, fps, 0.1), wF = cueF(el, 1, fps, 2), hF = cueF(el, 2, fps, 3.2), out = interpolate(local, [durF - 9, durF], [0, 1], CL);
  const n = el.n ?? 11, GAP = 62, BW = 12, AH = 132, t = local / fps;
  const sync = interpolate(local - wF, [0, 22], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) }), hi = interpolate(local - hF, [0, 10], [0, 1], CL);
  const second = local >= hF, sw = second ? interpolate(local - hF, [0, 8], [0, 1], CL) : interpolate(local - hF, [-6, 0], [1, 0], CL);
  const fsW = Math.max(64, Math.min(el.max ?? 128, Math.floor(860 / (el.big.length * 0.47 + (el.big.length - 1) * 0.11))));
  const bars0 = W / 2 - ((n - 1) * GAP) / 2, bk = interpolate(local - sF, [0, 14], [0, 1], { ...CL, easing: EX });
  return (
    <AbsoluteFill style={{ opacity: 1 - out, filter: out > 0 ? `blur(${(out * 8).toFixed(1)}px)` : undefined }}>
      <div style={{ position: "absolute", left: 0, top: T - 80, width: W, height: 560, background: "radial-gradient(ellipse at 50% 48%, rgba(8,12,8,0.52) 0%, rgba(8,12,8,0.28) 46%, rgba(8,12,8,0) 72%)", opacity: bk }} />
      <div style={{ position: "absolute", left: 0, width: W, top: T, textAlign: "center", opacity: sw }}>
        <Rise l={second ? local - hF : local - sF}><div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 70, lineHeight: 1.1, color: second ? KIT.mint : "#F3F3F0", textShadow: SOFT, whiteSpace: "nowrap" }}>{second && el.small2 ? el.small2 : el.small}</div></Rise>
      </div>
      {/* le aste: ognuna per conto suo, poi tutte nella stessa onda */}
      {Array.from({ length: n }, (_, i) => {
        const own = 0.5 + 0.5 * Math.sin(t * (2.3 + ((i * 37) % 11) * 0.31) + i * 1.9), wave = 0.5 + 0.5 * Math.sin(t * 3.4 - i * 0.55);
        const v = own * (1 - sync) + wave * sync, h = (34 + v * (AH - 34)) * bk, edge = i === 0 || i === n - 1, lit = edge ? hi : 0;
        return <div key={i} style={{ position: "absolute", left: bars0 + i * GAP - BW / 2 - lit * 3, top: T + 96 + (AH - h) / 2, width: BW + lit * 6, height: h, borderRadius: 9, backgroundColor: lit > 0.5 ? KIT.mint : "#fff", boxShadow: lit > 0.5 ? "0 0 22px rgba(212,255,186,0.7), 0 4px 14px rgba(0,0,0,0.5)" : "0 4px 14px rgba(0,0,0,0.5)", opacity: 0.55 + 0.45 * Math.max(sync, lit) }} />;
      })}
      {local >= wF ? (
        <div style={{ position: "absolute", left: 0, width: W, top: T + 96 + AH + 14, display: "flex", justifyContent: "center" }}>
          {[...el.big].map((ch, i) => (
            <Rise key={i} l={local - wF - i * 1.6} d={18}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsW, lineHeight: 1.06, color: "#fff", textShadow: SOFT, textTransform: "uppercase", margin: `0 ${(fsW * 0.055).toFixed(1)}px` }}>{ch}</div></Rise>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** `ebehind` = una parola sola, enorme, in corsivo con grazie, che passa piano DIETRO la persona (scontorno dell'inquadratura); sul petto una riga piccola.
    `onAt`: riga piccola, parola. */
export const EBehind: React.FC<P<"ebehind">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const k = Math.min(interpolate(local, [0, 10], [0, 1], CL), el.hardOut ? 1 : interpolate(durF - local, [0, 8], [0, 1], CL));
  const lS = local - cueF(el, 0, fps, 0.1), lW = local - cueF(el, 1, fps, 0.9), fs = el.size ?? 340, n = el.big.length;
  // la parola è più larga del fotogramma: entra da destra e continua a scivolare piano verso sinistra
  const drift = interpolate(lW, [0, durF], [el.from ?? 70, el.to ?? -210], { ...CL, easing: Easing.out(Easing.quad) });
  const fsS = Math.max(64, Math.min(80, Math.floor(900 / ((el.small ?? " ").length * 0.4))));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backdropFilter: `blur(${(k * 7).toFixed(1)}px) saturate(${1 - 0.3 * k})`, WebkitBackdropFilter: `blur(${(k * 7).toFixed(1)}px) saturate(${1 - 0.3 * k})` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(24,60,9,${0.62 * k}) 0%, rgba(24,31,34,${0.5 * k}) 60%, rgba(24,31,34,${0.3 * k}) 100%)` }} />
      <div style={{ position: "absolute", left: drift, top: H * el.cy - fs * 0.62, whiteSpace: "nowrap", fontFamily: SERIF, fontStyle: "italic", fontSize: fs, lineHeight: 1.2, color: KIT.mint, opacity: k, textShadow: "0 10px 60px rgba(0,0,0,0.45)" }}>
        {el.big.split("").map((ch, i) => {
          const a = interpolate(lW - i * 1.6, [0, 14], [0, 1], { ...CL, easing: EX });
          return <span key={i} style={{ display: "inline-block", opacity: a, transform: `translateY(${((1 - a) * 46).toFixed(1)}px)`, filter: a < 0.98 ? `blur(${((1 - a) * 10).toFixed(1)}px)` : undefined }}>{ch}</span>;
        })}
        {/* filetto sotto la parola, come una riga di pentagramma */}
        <div style={{ position: "absolute", left: 0, top: fs * 1.08, height: 5, width: `${(interpolate(lW - n * 1.6, [0, 26], [0, 100], { ...CL, easing: EX })).toFixed(1)}%`, background: KIT.paper, opacity: 0.85 }} />
      </div>
      <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
        <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: GRADE }} />
      </Sequence>
      {el.small ? (
        <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, textAlign: "center", opacity: k }}>
          <Rise l={lS} d={16}>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fsS, lineHeight: 1.15, color: "#fff", textShadow: SOFT }}>{el.small}</div>
          </Rise>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** `ewords` = due righe composte come in pagina: la prima in bastone bianco, la seconda GRANDE in corsivo con grazie color menta, con un filetto che si disegna sotto.
    `onAt`: riga a, riga b. */
export const EWords: React.FC<P<"ewords">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, aF = cueF(el, 0, fps, 0.2), bF = cueF(el, 1, fps, 1.4), out = interpolate(local, [durF - 6, durF], [0, 1], CL);
  const fsA = Math.max(64, Math.min(el.max ?? 112, Math.floor(900 / (el.a.length * 0.47)))), fsB = Math.max(96, Math.min(el.maxB ?? 190, Math.floor(940 / (el.b.length * 0.4))));
  const rk = interpolate(local - bF - 4 - (el.slow ?? 0) * el.b.length * 0.6, [0, el.slow ? 30 : 14], [0, 1], { ...CL, easing: EX }), sk = interpolate(local - aF, [0, 12], [0, 1], CL);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, filter: out > 0 ? `blur(${(out * 8).toFixed(1)}px)` : undefined }}>
      <div style={{ position: "absolute", left: 0, top: T - 90, width: W, height: fsA * 1.1 + fsB * 1.1 + 200, background: "radial-gradient(ellipse at 50% 50%, rgba(8,12,8,0.62) 0%, rgba(8,12,8,0.36) 45%, rgba(8,12,8,0) 72%)", opacity: sk }} />
      <div style={{ position: "absolute", left: 0, top: T, width: W, textAlign: "center" }}>
        <Rise l={local - aF}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fsA, lineHeight: 1.08, color: "#fff", textShadow: SOFT, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1 }}>{el.a}</div></Rise>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fsB, lineHeight: 1.02, color: KIT.mint, textShadow: SOFT, whiteSpace: "nowrap", marginTop: -6 }}>
          {el.b.split("").map((ch, i) => {
            const a = interpolate(local - bF - i * (el.slow ?? 0.8), [0, el.slow ? 14 : 8], [0, 1], { ...CL, easing: EX });
            return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: a, transform: `translateY(${((1 - a) * 30).toFixed(1)}px)`, filter: a < 0.98 ? `blur(${((1 - a) * 8).toFixed(1)}px)` : undefined }}>{ch}</span>;
          })}
        </div>
        <div style={{ margin: "10px auto 0", height: 5, width: (el.b.length * fsB * 0.36) * rk, backgroundColor: "#fff", boxShadow: "0 0 12px rgba(0,0,0,0.6)" }} />
      </div>
    </AbsoluteFill>
  );
};
