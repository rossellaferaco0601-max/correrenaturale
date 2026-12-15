import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { GRADE } from "./Elements11";
import type { P } from "./Elements11";
import { KIT, HookCard } from "./Elements57";

/* Scheda «sportiva» a tutto schermo (M3 v2, 15/12): poche parole, grandi, gerarchia forte. Fondo quasi nero del brand (#181F22) con il muro di
   parole a solo contorno; Daniele è un adesivo finché nel sorgente è nitido, poi esce e la scheda resta: nome dell'atleta in composizione
   tipografica (mai immagini di terzi), finestra «foto col nastro» con uno spezzone VERO di Daniele, due parole giganti. Alla fine la scheda
   si sfila verso l'alto e sotto c'è il video; con `hard` sparisce di colpo (da usare quando `reveal` cade su uno stacco:
   nessun bordo passa davanti al volto). */
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const STICK = "drop-shadow(10px 0 0 #fff) drop-shadow(-10px 0 0 #fff) drop-shadow(0 10px 0 #fff) drop-shadow(0 -10px 0 #fff) drop-shadow(0 18px 20px rgba(0,0,0,0.45))";
const paper = (): React.CSSProperties => ({ backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover" });

/** riga che sale da sotto la sua linea di base (maschera) */
const Rise: React.FC<{ k: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ k, children, style }) => (
  <div style={{ overflow: "hidden", padding: "0 12px", margin: "0 -12px", ...style }}>
    <div style={{ transform: `translateY(${((1 - k) * 105).toFixed(1)}%)` }}>{children}</div>
  </div>
);

export const EBoard: React.FC<P<"eboard">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, f = (s: number) => Math.round(s * fps);
  const rF = f(el.reveal), WIPE = 17, wk = el.hard ? (local >= rF ? 1 : 0) : interpolate(local, [rF, rF + WIPE], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 0.2, 1) });
  if (wk >= 1) return null;
  const yL = (1 - wk) * (H + 260) - 40, yR = yL - 190;
  const clip = `polygon(0px -40px, ${W}px -40px, ${W}px ${yR.toFixed(1)}px, 0px ${yL.toFixed(1)}px)`;
  const wfs = 250, rowH = wfs * 0.9, rows = Math.ceil(H / rowH) + 1;
  const soF = f(el.stickerOut), sk = interpolate(local, [soF - 10, soF], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) });
  const io = (a: number, b: number) => interpolate(local, [f(a), f(a) + 8, f(b) - 7, f(b)], [0, 1, 1, 0], CL);
  const up = (a: number, d = 11) => interpolate(local - f(a), [0, d], [0, 1], { ...CL, easing: EX });
  const nm = el.name, cp = el.clip, bg = el.big;
  return (
    <AbsoluteFill style={{ clipPath: clip }}>
      <AbsoluteFill style={{ backgroundColor: KIT.ink, overflow: "hidden" }}>
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", opacity: 0.35, mixBlendMode: "multiply" }} />
        {Array.from({ length: rows }, (_, i) => {
          const dir = i % 2 === 0 ? -1 : 1, txt = el.wall[i % el.wall.length], shift = (dir < 0 ? -local * 1.6 : -900 + local * 1.6) - (i % 3) * 140;
          return (
            <div key={i} style={{ position: "absolute", left: 0, top: i * rowH - 46, height: rowH, whiteSpace: "nowrap", transform: `translateX(${shift.toFixed(1)}px)`, fontFamily: SAIRA, fontWeight: 900, fontSize: wfs, lineHeight: `${rowH}px`, color: "transparent", WebkitTextStroke: "2.5px rgba(212,255,186,0.13)", textTransform: "uppercase", letterSpacing: 2 }}>
              {Array.from({ length: 8 }, (_, j) => <span key={j} style={{ marginRight: wfs * 0.2 }}>{txt}</span>)}
            </div>
          );
        })}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(73,118,46,0.28) 0%, rgba(24,31,34,0) 62%)" }} />
        {/* filetti da tabellone */}
        <div style={{ position: "absolute", left: 108, top: 96, width: 864 * interpolate(local, [0, 20], [0.2, 1], { ...CL, easing: EX }), height: 6, backgroundColor: KIT.green }} />
      </AbsoluteFill>
      {/* Daniele adesivo finché il sorgente è nitido; poi scivola fuori */}
      {local < soF ? (
        <AbsoluteFill style={{ transform: `translate(${(sk * 120).toFixed(1)}px, ${(sk * H * 0.55).toFixed(1)}px) rotate(${(sk * 7).toFixed(2)}deg)`, opacity: 1 - sk * sk }}>
          <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
            <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, filter: `${GRADE} ${STICK}` }} />
          </Sequence>
        </AbsoluteFill>
      ) : null}
      {/* nome dell'atleta: composizione tipografica */}
      {nm && t >= nm.at && t < nm.to ? (
        <div style={{ position: "absolute", left: 90, width: 900, top: 190, opacity: io(nm.at, nm.to) }}>
          <Rise k={up(nm.at)}><div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 124, lineHeight: 1.05, color: "#fff", textTransform: "uppercase", letterSpacing: 10 }}>{nm.small}</div></Rise>
          <Rise k={up(nm.at + 0.1, 13)}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(250, Math.floor(880 / (nm.big.length * 0.5))), lineHeight: 1.02, color: KIT.mint, textTransform: "uppercase", whiteSpace: "nowrap" }}>{nm.big}</div></Rise>
          <div style={{ height: 8, width: 900 * up(nm.at + 0.25, 16), backgroundColor: KIT.green, marginTop: 18 }} />
          <div style={{ position: "relative", height: 130, marginTop: 26 }}>
            {nm.notes.map((nt, i) => {
              const end = i < nm.notes.length - 1 ? nm.notes[i + 1].at - 0.1 : nm.to;
              if (t < nt.at || t >= end) return null;
              const o = i < nm.notes.length - 1 ? interpolate(local, [f(end) - 5, f(end)], [1, 0], CL) : 1;
              return (
                <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
                  <Rise k={up(nt.at, 10)}>
                    {nt.hand ? <div style={{ fontFamily: HAND, fontSize: 92, lineHeight: 1.3, color: KIT.mint, WebkitTextStroke: `2px ${KIT.mint}`, whiteSpace: "nowrap", transform: "rotate(-2deg)", transformOrigin: "0 50%" }}>{nt.t}</div>
                      : <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(110, Math.floor(880 / (nt.t.length * 0.47))), lineHeight: 1.15, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{nt.t}</div>}
                  </Rise>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
      {/* finestra «foto col nastro» con uno spezzone vero + cartellini */}
      {cp && t >= cp.at && t < cp.to ? (
        <AbsoluteFill style={{ opacity: io(cp.at, cp.to) }}>
          <div style={{ position: "absolute", left: 110, top: 280, width: 860, transform: `rotate(${(-2.2 + (1 - up(cp.at)) * 6).toFixed(2)}deg) translateY(${((1 - up(cp.at)) * 90).toFixed(1)}px)` }}>
            <div style={{ ...paper(), padding: "22px 22px 30px 22px", borderRadius: 8, boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}>
              <div style={{ position: "relative", width: 816, height: 458, overflow: "hidden", borderRadius: 3, backgroundColor: "#000" }}>
                <Sequence from={f(cp.at)} layout="none">
                  <OffthreadVideo muted src={staticFile(cp.src)} style={{ position: "absolute", left: 0, top: 0, width: 816, height: 458, objectFit: "cover", filter: GRADE }} />
                </Sequence>
              </div>
            </div>
            <div style={{ position: "absolute", left: "50%", top: -24, width: 190, height: 48, marginLeft: -95, transform: "rotate(3deg)", backgroundColor: "rgba(212,255,186,0.9)", boxShadow: "0 2px 6px rgba(0,0,0,0.3)" }} />
            {cp.hand ? <div style={{ position: "absolute", right: 34, bottom: -98, fontFamily: HAND, fontSize: 84, color: KIT.mint, WebkitTextStroke: `2px ${KIT.mint}`, transform: "rotate(-4deg)", whiteSpace: "nowrap", clipPath: `inset(-30% ${((1 - interpolate(local - f(cp.at) - 8, [0, 12], [0, 1], CL)) * 100).toFixed(1)}% -30% -5%)` }}>{cp.hand}</div> : null}
          </div>
          {cp.tags.map((tg, i) => {
            if (t < tg.at) return null;
            const k = up(tg.at, 10), fs = Math.max(64, Math.min(120, Math.floor((864 - 60) / (tg.t.length * 0.47))));
            return (
              <div key={i} style={{ position: "absolute", left: 108, top: 985 + i * 172, transform: `translateX(${((1 - k) * -30).toFixed(1)}px) rotate(${i % 2 ? 1 : -1.2}deg)`, clipPath: `inset(-30% ${((1 - k) * 100).toFixed(1)}% -30% -5%)` }}>
                <div style={{ ...(tg.green ? { backgroundColor: KIT.green } : paper()), borderRadius: 6, boxShadow: "0 14px 30px rgba(0,0,0,0.5)", padding: "2px 28px 8px 28px", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.14, color: tg.green ? "#fff" : KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{tg.t}</div>
              </div>
            );
          })}
        </AbsoluteFill>
      ) : null}
      {/* due parole giganti: la schermata più importante */}
      {bg && t >= bg.at && t < bg.to ? (
        <div style={{ position: "absolute", left: 90, width: 900, top: 470, opacity: interpolate(local, [f(bg.at), f(bg.at) + 6], [0, 1], CL) }}>
          <Rise k={up(bg.at, 12)}><div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(260, Math.floor(880 / (bg.a.length * 0.5))), lineHeight: 1.04, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{bg.a}</div></Rise>
          {t >= bg.bAt ? (
            <div style={{ display: "inline-block", marginTop: 26, transform: `scale(${(0.6 + 0.4 * up(bg.bAt, 10)).toFixed(3)}) rotate(-2deg)`, transformOrigin: "0 50%", opacity: Math.min(1, up(bg.bAt, 10) * 3) }}>
              <div style={{ backgroundColor: KIT.green, padding: "0 34px 10px 34px", fontFamily: SAIRA, fontWeight: 900, fontSize: Math.min(260, Math.floor(820 / (bg.b.length * 0.5))), lineHeight: 1.08, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>{bg.b}</div>
            </div>
          ) : null}
        </div>
      ) : null}
      <HookCard el={el} local={local} durF={f(el.card)} />
    </AbsoluteFill>
  );
};
