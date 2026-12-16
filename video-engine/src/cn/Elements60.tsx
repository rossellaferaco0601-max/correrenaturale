import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { GRADE, cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* M4 v2 (15/12) «i due errori»: i cartellini SI COMPORTANO come le mani di cui parlano.
   `emood` rigid = cartellino stretto in una morsa (due ganasce verdi lo schiacciano, resta un tremito);
   `emood` loose = cartellino appeso a una puntina sola, che penzola e oscilla senza fermarsi;
   `esolve` = la soluzione: Daniele adesivo su carta verde, il cartellino oscilla, si smorza e si mette IN BOLLA (livella sotto). */
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const L = 108, WID = 864;
const SHADOW = "0 3px 0 rgba(24,31,34,0.12), 0 16px 36px rgba(0,0,0,0.4)";
const STICK = "drop-shadow(10px 0 0 #fff) drop-shadow(-10px 0 0 #fff) drop-shadow(0 10px 0 #fff) drop-shadow(0 -10px 0 #fff) drop-shadow(0 18px 20px rgba(0,0,0,0.35))";
const paper = (): React.CSSProperties => ({ backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover" });
const fit = (t: string, max: number, pad = 56) => Math.max(64, Math.min(max, Math.floor((WID - pad) / (t.length * 0.47))));
const tag = (fs: number, green?: boolean): React.CSSProperties => ({ ...(green ? { backgroundColor: KIT.green } : paper()), borderRadius: 6, boxShadow: SHADOW, padding: "2px 28px 8px 28px", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.14, color: green ? "#fff" : KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", display: "inline-block" });

const Tab: React.FC<{ t: string; k: number }> = ({ t, k }) => (
  <div style={{ display: "inline-block", clipPath: `inset(-20% ${((1 - k) * 100).toFixed(1)}% -20% -5%)`, transform: "rotate(-1.2deg)" }}>
    <div style={{ backgroundColor: KIT.ink, borderRadius: 6, boxShadow: SHADOW, padding: "0 22px 6px 22px", fontFamily: SAIRA, fontWeight: 900, fontSize: 64, lineHeight: 1.18, color: KIT.mint, textTransform: "uppercase", letterSpacing: 3, whiteSpace: "nowrap" }}>{t}</div>
  </div>
);

export const EMood: React.FC<P<"emood">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, out = interpolate(local, [durF - 8, durF], [0, 1], CL), t = local / fps;
  const tabF = cueF(el, 0, fps, 0), tF = cueF(el, 1, fps, 0.3), eF = cueF(el, 2, fps, 1.2), hF = cueF(el, 3, fps, 2);
  const fs = Math.min(fit(el.title, el.max ?? 110), el.eq ? fit(el.eq, el.max ?? 110) : 999), rowH = fs * 1.14 + 10, top0 = el.tab ? 98 : 0;
  const tk = interpolate(local - tF, [0, 6], [0, 1], { ...CL, easing: EX }), ek = interpolate(local - eF, [0, 8], [0, 1], { ...CL, easing: EX }), hk = interpolate(local - hF, [0, 14], [0, 1], CL);
  const rigid = el.mood === "rigid";
  // rigid: le ganasce arrivano (fotogrammi 4-10), stringono (10-16) e resta un tremito
  const jaw = interpolate(local - tF, [4, 10], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) }), sq = interpolate(local - tF, [10, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const tremX = rigid && local > tF + 12 ? Math.sin(local * 1.9) * 1.7 : 0, tremR = rigid && local > tF + 12 ? Math.sin(local * 2.3) * 0.28 : 0, sx = rigid ? 1 - 0.05 * sq : 1;
  // loose: appeso a una puntina, oscilla senza fermarsi (due onde sovrapposte: mai uguale)
  const tl = Math.max(0, (local - tF) / fps), drop = interpolate(local - tF, [0, 12], [0, 1], { ...CL, easing: Easing.out(Easing.quad) });
  const sw = rigid ? 0 : drop * (4 + 2.5 * Math.sin(tl * 2.2) + 1.0 * Math.sin(tl * 3.5 + 1)), sw2 = rigid ? 0 : 2.5 + 3 * Math.sin(tl * 2.7 + 0.8);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${(out * 30).toFixed(1)}px)` }}>
      {el.tab && local >= tabF ? <div style={{ position: "absolute", left: L, top: T }}><Tab t={el.tab} k={interpolate(local - tabF, [0, 9], [0, 1], { ...CL, easing: EX })} /></div> : null}
      {local >= tF ? (
        <div style={{ position: "absolute", left: L + (rigid ? 22 : 0), top: T + top0, transformOrigin: rigid ? "50% 50%" : "30px 16px", transform: rigid ? `translateX(${tremX.toFixed(2)}px) rotate(${tremR.toFixed(3)}deg)` : `rotate(${sw.toFixed(2)}deg)`, opacity: Math.min(1, tk * 3) }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <div style={{ transform: `scale(${((rigid ? 1.16 - 0.16 * tk : 1) * sx).toFixed(4)}, ${(rigid ? 1.16 - 0.16 * tk : 1).toFixed(4)})`, transformOrigin: "50% 50%" }}>
              <div style={tag(fs)}>{el.title}</div>
            </div>
            {rigid ? (
              <>
                <div style={{ position: "absolute", left: `calc(${(sq * 2.5).toFixed(2)}% - ${(20 + (1 - jaw) * 46).toFixed(1)}px)`, top: -10, width: 18, bottom: -10, backgroundColor: KIT.green, borderRadius: 4, boxShadow: "0 8px 18px rgba(0,0,0,0.4)", opacity: Math.min(1, jaw * 4) }} />
                <div style={{ position: "absolute", right: `calc(${(sq * 2.5).toFixed(2)}% - ${(20 + (1 - jaw) * 46).toFixed(1)}px)`, top: -10, width: 18, bottom: -10, backgroundColor: KIT.green, borderRadius: 4, boxShadow: "0 8px 18px rgba(0,0,0,0.4)", opacity: Math.min(1, jaw * 4) }} />
              </>
            ) : (
              <div style={{ position: "absolute", left: 18, top: 4, width: 24, height: 24, borderRadius: 12, backgroundColor: KIT.mint, border: `4px solid ${KIT.ink}`, boxShadow: "0 3px 6px rgba(0,0,0,0.4)" }} />
            )}
          </div>
          {el.eq && local >= eF ? (
            <div style={{ position: "absolute", left: rigid ? 0 : 6, top: rowH + 14, transformOrigin: "30px 0px", transform: rigid ? `scale(${(1.12 - 0.12 * ek).toFixed(4)})` : `rotate(${(sw2 * ek).toFixed(2)}deg)`, opacity: Math.min(1, ek * 3) }}>
              <div style={tag(fs, true)}>{el.eq}</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {el.hand && local >= hF ? (
        <div style={{ position: "absolute", left: L, top: T + top0 + rowH * (el.eq ? 2 : 1) + (el.eq ? 34 : 22), transform: "rotate(-1.4deg)" }}>
          <div style={{ ...paper(), borderRadius: 8, boxShadow: SHADOW, padding: "2px 22px 12px 22px", fontFamily: HAND, fontSize: 66, lineHeight: 1.25, color: KIT.green, WebkitTextStroke: `1.6px ${KIT.green}`, whiteSpace: "nowrap", clipPath: `inset(-30% ${((1 - hk) * 100).toFixed(1)}% -30% -5%)` }}>{el.hand}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const ESolve: React.FC<P<"esolve">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, tF = cueF(el, 0, fps, 0.2), aF = cueF(el, 1, fps, 2), bF = cueF(el, 2, fps, 2.6);
  const wfs = 236, rowH = wfs * 0.9, rows = Math.ceil(H / rowH) + 1;
  const tau = Math.max(0, (local - tF) / fps), swing = 9 * Math.exp(-2.1 * tau) * Math.cos(7 * tau), bub = 200 * Math.exp(-1.7 * tau) * Math.cos(6 * tau);
  const fs = fit(el.title, el.max ?? 120), th = fs * 1.14 + 10, tk = interpolate(local - tF, [0, 7], [0, 1], { ...CL, easing: EX }), sk = interpolate(local, [0, 10], [0, 1], CL);
  const fs2 = Math.max(64, Math.min(104, Math.floor((WID - 56 - 56 - 18) / (((el.a?.length ?? 0) + (el.b?.length ?? 0)) * 0.47)))), LW = 560;
  const ak = interpolate(local - aF, [0, 9], [0, 1], { ...CL, easing: EX }), bk = interpolate(local - bF, [0, 9], [0, 1], { ...CL, easing: EX });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: KIT.green, overflow: "hidden" }}>
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", opacity: 0.55, mixBlendMode: "multiply" }} />
        {Array.from({ length: rows }, (_, i) => {
          const dir = i % 2 === 0 ? -1 : 1, txt = el.wall[i % el.wall.length], shift = (dir < 0 ? -local * 2.2 : -900 + local * 2.2) - (i % 3) * 140;
          return (
            <div key={i} style={{ position: "absolute", left: 0, top: i * rowH - 46, height: rowH, whiteSpace: "nowrap", transform: `translateX(${shift.toFixed(1)}px)`, fontFamily: SAIRA, fontWeight: 900, fontSize: wfs, lineHeight: `${rowH}px`, color: "rgba(212,255,186,0.2)", textTransform: "uppercase", letterSpacing: -2 }}>
              {Array.from({ length: 8 }, (_, j) => <span key={j} style={{ marginRight: wfs * 0.2 }}>{txt}</span>)}
            </div>
          );
        })}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0) 45%, rgba(24,31,34,0.16) 100%)" }} />
      </AbsoluteFill>
      {el.cuts.map((c, i) => (
        <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.round(c.dur * fps)} layout="none">
          <OffthreadVideo transparent muted src={staticFile(c.src)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: `${GRADE} ${STICK}` }} />
        </Sequence>
      ))}
      {el.small ? <div style={{ position: "absolute", left: L + 6, top: T, fontFamily: HAND, fontSize: 84, lineHeight: 1.2, color: "#fff", WebkitTextStroke: "2px #fff", textShadow: "0 4px 14px rgba(0,0,0,0.35)", transform: "rotate(-3deg)", whiteSpace: "nowrap", clipPath: `inset(-30% ${((1 - sk) * 100).toFixed(1)}% -30% -5%)` }}>{el.small}</div> : null}
      {local >= tF ? (
        <>
          <div style={{ position: "absolute", left: L, width: WID, top: T + (el.small ? 104 : 0), display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `rotate(${swing.toFixed(2)}deg) scale(${(1.1 - 0.1 * tk).toFixed(4)})`, opacity: Math.min(1, tk * 3) }}><div style={tag(fs)}>{el.title}</div></div>
          </div>
          {/* livella: la bolla oscilla e si ferma al centro */}
          <div style={{ position: "absolute", left: W / 2 - LW / 2, top: T + (el.small ? 104 : 0) + th + 30, width: LW, height: 44, opacity: Math.min(1, tk * 2) }}>
            <div style={{ position: "absolute", left: 0, top: 6, width: LW, height: 32, borderRadius: 16, border: "4px solid #fff", backgroundColor: "rgba(24,31,34,0.28)", boxShadow: "0 8px 18px rgba(0,0,0,0.25)" }} />
            <div style={{ position: "absolute", left: LW / 2 - 30, top: 6, width: 4, height: 32, backgroundColor: "#fff" }} />
            <div style={{ position: "absolute", left: LW / 2 + 26, top: 6, width: 4, height: 32, backgroundColor: "#fff" }} />
            <div style={{ position: "absolute", left: LW / 2 - 15 + bub, top: 7, width: 30, height: 30, borderRadius: 15, backgroundColor: KIT.mint, boxShadow: "inset -3px -3px 0 rgba(73,118,46,0.35)" }} />
          </div>
        </>
      ) : null}
      {el.a || el.b ? (
        <div style={{ position: "absolute", left: L, width: WID, top: T + (el.small ? 104 : 0) + th + 100, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
          {el.a ? <div style={{ opacity: local >= aF ? 1 : 0, transform: `rotate(-1.1deg)`, clipPath: `inset(-30% ${((1 - ak) * 100).toFixed(1)}% -30% -5%)` }}><div style={tag(fs2)}>{el.a}</div></div> : null}
          {el.b ? <div style={{ opacity: local >= bF ? Math.min(1, bk * 3) : 0, transform: `scale(${(0.7 + 0.3 * bk).toFixed(3)}) rotate(1.2deg)`, transformOrigin: "0 50%" }}><div style={{ ...tag(fs2), backgroundColor: KIT.ink, backgroundImage: "none", color: KIT.mint }}>{el.b}</div></div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
