import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { BRAND, W, H } from "./types";
import { EDGE, FONT, INK, CREAM, CORAL, clamp01, cueF, fit, stroke, out8, ProCtx, small2 } from "./Elements11";
import type { P } from "./Elements11";

/* Serie J · J13 allungato (Ross 6/12 sera: «non ha senso così, fanne un video più lungo attaccando la parte su pro e contro di allenarsi
   la mattina o la sera»). Una sola famiglia di grafiche per tutto il riassunto, parente delle due schede finali (`proscons2`):
   `verdict` = targhetta scura con il momento della giornata (sole che sorge / luna), il nome («Mattina», «Sera») e il bollino «più» lime
   o «meno» corallo; sotto la frase chiave (parola lime su `lime`) e, se c'è, una riga piccola. I pro entrano da sinistra, i contro da destra.
   Cue 0 = frase, cue 1 = riga piccola (o seconda riga `big2`). */

const GLOW = `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`;
const pop = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 13, stiffness: 280, mass: 0.7 } });
const soft = (frame: number, fps: number) => spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
const SMALL = (serif: boolean): React.CSSProperties => ({ fontWeight: 700, fontSize: 62, lineHeight: 1, color: CREAM, textShadow: EDGE, ...stroke(5), ...small2(serif, 60), whiteSpace: "nowrap" });
const BIG = (fs: number, lime: boolean): React.CSSProperties => ({ fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : BRAND.white, textShadow: lime ? GLOW : EDGE, ...stroke(Math.max(6, fs * 0.05)), whiteSpace: "nowrap" });
const slam = (l: number, fps: number, k = 0.4): React.CSSProperties => ({ opacity: clamp01(l / 3), filter: l < 5 ? `blur(${Math.max(0, 1 - l / 5) * 12}px)` : undefined, transform: `scale(${1 + (1 - pop(l, fps)) * k})` });
const rise = (l: number): React.CSSProperties => ({ opacity: clamp01(l / 4), transform: `translateY(${(1 - clamp01(l / 5)) * 16}px)` });

/** frase con una parte lime: «Freschezza fisica e mentale» + lime «mentale» */
const Phrase: React.FC<{ text: string; lime?: string; fs: number }> = ({ text, lime, fs }) => {
  const i = lime ? text.toLowerCase().indexOf(lime.toLowerCase()) : -1;
  if (i < 0 || !lime) return <span style={BIG(fs, false)}>{text}</span>;
  return (
    <span style={{ whiteSpace: "nowrap" }}>
      {i > 0 ? <span style={BIG(fs, false)}>{text.slice(0, i)}</span> : null}
      <span style={BIG(fs, true)}>{text.slice(i, i + lime.length)}</span>
      {i + lime.length < text.length ? <span style={BIG(fs, false)}>{text.slice(i + lime.length)}</span> : null}
    </span>
  );
};

export const Verdict: React.FC<P<"verdict">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const pro = el.sign === "pro", night = /sera/i.test(el.side), l0 = local - cueF(el, 0, fps, 0.5), l1 = local - cueF(el, 1, fps, 1.6);
  const e = soft(local, fps), PH = 84, fl = 48, IC = 54, BD = 62, lw = el.side.length * fl * 0.62, PW = 26 + IC + 14 + lw + 16 + BD + 18;
  const fs = Math.min(fit(el.big, el.bare ? 840 : 940, el.max ?? 92), el.big2 ? fit(el.big2, 940, el.max ?? 92) : 999);
  const b = pop(local - 5, fps);
  const badge = (size: number, style: React.CSSProperties) => (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ overflow: "visible", ...style }}>
      <circle cx={30} cy={30} r={25} fill={pro ? BRAND.lime : CORAL} stroke={INK} strokeWidth={6} />
      <path d={pro ? "M30 17 V43 M17 30 H43" : "M17 30 H43"} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
  // `bare` (inquadrature strette, mento basso): niente targhetta, solo il bollino accanto alla frase, su una riga: resta lontano dai sottotitoli
  if (el.bare) return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: out8(local, durF) }}>
      {badge(Math.round(fs * 0.86), { flexShrink: 0, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.55))", opacity: clamp01(local / 3), transform: `scale(${pop(local, fps)}) rotate(${(1 - pop(local, fps)) * (pro ? -120 : 120)}deg)` })}
      <div style={slam(l0, fps, 0.3)}><Phrase text={el.big} lime={el.lime} fs={fs} /></div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", textAlign: "center", opacity: out8(local, durF) }}>
      {/* targhetta: momento della giornata + bollino */}
      <div style={{ position: "relative", left: (W - PW) / 2, width: PW, height: PH, borderRadius: PH, boxSizing: "border-box", background: "rgba(11,15,10,0.88)", border: `6px solid ${INK}`, boxShadow: "0 0 0 4px rgba(244,241,229,0.8), 0 10px 18px rgba(0,0,0,0.6)", opacity: clamp01(local / 3), transform: `translateX(${(1 - e) * (pro ? -90 : 90)}px) scale(${0.86 + 0.14 * e})` }}>
        <svg width={IC} height={IC} viewBox="0 0 64 64" style={{ position: "absolute", left: 20, top: (PH - 12 - IC) / 2, overflow: "visible" }}>
          {night ? (
            <path d="M42 8 A26 26 0 1 0 56 44 A20 20 0 1 1 42 8 Z" fill={CREAM} />
          ) : (
            <>
              <path d="M14 44 A18 18 0 0 1 50 44 Z" fill={CREAM} />
              <path d="M4 50 H60" stroke={CREAM} strokeWidth={6} strokeLinecap="round" />
              {[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M32 16 V6" stroke={CREAM} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a} 32 44)`} />)}
            </>
          )}
        </svg>
        <div style={{ position: "absolute", left: 20 + IC + 14, top: (PH - 12 - fl) / 2 - 2, fontWeight: 900, fontSize: fl, lineHeight: 1, color: BRAND.white, whiteSpace: "nowrap" }}>{el.side}</div>
        {badge(BD, { position: "absolute", right: 10, top: (PH - 12 - BD) / 2, transform: `scale(${b}) rotate(${(1 - b) * (pro ? -120 : 120)}deg)` })}
      </div>
      {/* frase chiave */}
      <div style={{ marginTop: 14, ...slam(l0, fps, 0.35) }}><Phrase text={el.big} lime={el.lime} fs={fs} /></div>
      {el.big2 ? <div style={{ marginTop: 4, ...slam(l1, fps, 0.35) }}><Phrase text={el.big2} lime={el.lime} fs={fs} /></div> : null}
      {el.small ? <div style={{ marginTop: 8, ...SMALL(serif), fontSize: serif ? 68 : 58, ...rise(el.big2 ? l1 - 4 : l1) }}>{el.small}</div> : null}
    </div>
  );
};
