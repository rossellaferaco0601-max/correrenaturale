import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { KIT } from "./Elements57";

/* Serie S · reel «a frasi» (Ross 23/12: «I primi quattro hanno il testo a schermo»): video muto di 17-19 secondi a più inquadrature
   e una frase alla volta a schermo, nei tempi dati da Ross; ogni frase cambia insieme allo stacco (taglio netto). Stessa grafica
   della serie LC (brand kit di novembre: Saira Condensed nero maiuscolo, riga chiave nel riquadro verde chiaro, velo verde scuro,
   cartellino «Leggi la caption» su carta). La prima frase c'è tutta dal fotogramma 0; le altre entrano in un quarto di secondo.
   Volto sempre libero: ogni frase dice se sta in alto o in basso (`pos`) secondo l'inquadratura che ha sotto. Scritte da 64 px in
   su, tra 220 e 1640 px. Niente logo (solo in copertina), niente sottotitoli (non c'è parlato), niente musica. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadBarlow("italic", { weights: ["500"], subsets: ["latin"] });
const BARLOW = "'Barlow', sans-serif";
const SUB = 64, SUB_LH = 74;
const SAIRA = "'Saira Condensed', sans-serif";
const SHADOW = "0 3px 0 rgba(14,34,8,0.6), 0 6px 22px rgba(0,0,0,0.6)";
const VEIL = "14,36,8";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);

export type FraseRow = string | { b: string; t?: string };   // riga bianca, oppure riga nel riquadro (con `t` = parola bianca prima del riquadro)
export type Frase = {
  at: number; rows: FraseRow[]; pos: "alto" | "basso"; top?: number; tag?: boolean; veil?: number;
  sub?: string[];      // righe piccole in corsivo sotto il titolo (come la promessa della serie LC)
  tagY?: number;       // y del cartellino, se non sta subito sotto il titolo
  tilt?: number;       // gradi: il blocco entra con un colpo ed è leggermente inclinato (le «voci» di S8 v2)
};
/** `push`: avvicinamento lento su ogni inquadratura (0,07 = +7% dall'inizio alla fine della frase): più movimento senza toccare gli stacchi */
export type FrasiProps = { bg: string; frasi: Frase[]; push?: number };

const fit = (s: string, max: number, px: number) => Math.min(px, Math.floor(max / (s.length * 0.47)));

export const Frasi: React.FC<FrasiProps> = ({ bg, frasi, push = 0 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const k = frasi.reduce((a, f, i) => (frame >= Math.round(f.at * fps) ? i : a), 0);
  const f = frasi[k], lf = frame - Math.round(f.at * fps), first = k === 0;
  const white = f.rows.filter((r): r is string => typeof r === "string");
  const size = white.length ? Math.min(...white.map((l) => fit(l, 980, 100))) : 100;
  const boxSize = (r: { b: string; t?: string }) => Math.max(64, fit((r.t ? r.t + "  " : "") + r.b, 900, 100));
  const hRow = (r: FraseRow) => (typeof r === "string" ? size : boxSize(r) + 12 + 16);
  const blockH = f.rows.reduce((s, r) => s + hRow(r), 0) + (f.sub ? 20 + f.sub.length * SUB_LH : 0);
  const inline = f.tag && f.tagY === undefined;
  const TAG_H = 104;
  const y0 = f.top ?? (f.pos === "alto" ? 240 : 1470 - blockH - (inline ? TAG_H + 50 : 0));
  const v = (a: number) => `rgba(${VEIL},${(a * (f.veil ?? 1)).toFixed(3)})`;
  const bottom = y0 + blockH + (inline ? TAG_H + 50 : 0);
  const end = Math.round((frasi[k + 1]?.at ?? durationInFrames / fps) * fps), start = Math.round(f.at * fps);
  const zoom = 1 + push * (lf / Math.max(1, end - start));
  const hit = f.tilt !== undefined && !first ? spring({ frame: lf, fps, config: { damping: 9, stiffness: 220, mass: 0.5 } }) : 1;
  const enter = (i: number) => (first ? 1 : interpolate(lf, [i * 2, i * 2 + 7], [0, 1], { ...CL, easing: EX }));
  const pop = (i: number) => (first ? 1 : spring({ frame: lf - i * 2, fps, config: { damping: 12, stiffness: 190, mass: 0.6 } }));
  const kt = spring({ frame: lf - (first ? Math.round(0.4 * fps) : f.rows.length * 2 + 3), fps, config: { damping: 11, stiffness: 170, mass: 0.6 } });
  const bob = 10 * Math.abs(Math.sin((lf / fps) * Math.PI * 1.3));
  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      <OffthreadVideo src={staticFile(bg)} muted style={{ width: 1080, height: 1920, transform: `scale(${zoom})` }} />
      {f.pos === "alto" ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: bottom + 150, background: `linear-gradient(180deg, ${v(0.5)} 0px, ${v(0.72)} 200px, ${v(0.72)} ${bottom - 40}px, ${v(0)} ${bottom + 150}px)` }} />
      ) : (
        <div style={{ position: "absolute", left: 0, top: y0 - 170, width: 1080, height: 1920 - y0 + 170, background: `linear-gradient(180deg, ${v(0)} 0px, ${v(0.72)} 190px, ${v(0.78)} 100%)` }} />
      )}
      <div style={{ position: "absolute", left: 0, width: 1080, top: y0, textAlign: "center", fontFamily: SAIRA, transform: `rotate(${f.tilt ?? 0}deg) scale(${0.82 + 0.18 * hit})` }}>
        {f.rows.map((r, i) => {
          const e = enter(i), st: React.CSSProperties = { opacity: e, transform: `translateY(${(1 - e) * 20}px)` };
          if (typeof r === "string") return <div key={`${k}-${i}`} style={{ ...st, height: size, fontWeight: 900, fontSize: size, lineHeight: `${size}px`, letterSpacing: 1, color: "#fff", textTransform: "uppercase", textShadow: SHADOW, whiteSpace: "nowrap" }}>{r}</div>;
          const bs = boxSize(r), p = pop(i);
          return (
            <div key={`${k}-${i}`} style={{ ...st, height: bs + 12, margin: "8px 0", display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
              {r.t && <span style={{ fontWeight: 900, fontSize: bs, lineHeight: 1, letterSpacing: 1, color: "#fff", textTransform: "uppercase", textShadow: SHADOW, whiteSpace: "nowrap" }}>{r.t}</span>}
              <span style={{ display: "inline-block", background: KIT.mint, color: KIT.deep, fontWeight: 900, fontSize: bs, lineHeight: 1, padding: "2px 28px 10px", border: "4px solid rgba(255,255,255,0.9)", textTransform: "uppercase", transform: `rotate(-1.5deg) scale(${0.9 + 0.1 * p})`, boxShadow: "0 8px 22px rgba(0,0,0,0.38)", whiteSpace: "nowrap" }}>{r.b}</span>
            </div>
          );
        })}
        {f.sub && (
          <div style={{ marginTop: 20, opacity: enter(f.rows.length), fontFamily: BARLOW, fontStyle: "italic", fontWeight: 500, fontSize: SUB, lineHeight: `${SUB_LH}px`, color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.8), 0 0 3px rgba(0,0,0,0.65)", whiteSpace: "nowrap" }}>
            {f.sub.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        )}
      </div>
      {f.tag && (
        <div style={{ position: "absolute", left: 240, width: 600, top: f.tagY ?? y0 + blockH + 44, display: "flex", justifyContent: "center", opacity: first ? 1 : Math.min(1, kt * 2), transform: `rotate(2deg) scale(${0.9 + 0.1 * kt})` }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", color: KIT.ink, fontFamily: SAIRA, fontWeight: 900, fontSize: 68, lineHeight: 1, padding: "16px 30px 20px 34px", borderRadius: 8, textTransform: "uppercase", boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 12px 28px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
            <div style={{ position: "absolute", left: 26, top: -17, width: 112, height: 32, transform: "rotate(-5deg)", backgroundColor: "rgba(212,255,186,0.88)", boxShadow: "0 2px 5px rgba(0,0,0,0.18)" }} />
            <span>Leggi la caption</span>
            <svg width={54} height={70} viewBox="0 0 54 70" style={{ transform: `translateY(${bob}px)` }}>
              <path d="M28 6 C 25 22, 29 38, 27 58 M9 40 C 16 46, 22 53, 27 61 C 32 52, 39 45, 46 38" fill="none" stroke={KIT.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
