import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";
import { Doodle } from "./doodles";

/* «Quaderno degli esercizi» (M6 v2, 15/12): il linguaggio degli appunti del brand kit di novembre 2026 portato dentro il reel.
   Ogni esercizio è un capitolo su cartoncino: numero verde + nome in Saira nero + disegno a matita dell'oggetto + riga a mano;
   dopo `big` secondi il cartoncino si riduce a una linguetta (il nome resta, discreto) e sotto passa una nota alla volta:
   riga su striscia di carta, esito nel riquadro verde, e il disegno reagisce (si incrina, scivola via, vola via, spunta verde).
   Niente movimenti continui: ogni cosa si muove una volta, sulla parola. Tutto sotto il mento (bordo alto = `y`). */
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const L = 108, WID = 864;
const paper = (): React.CSSProperties => ({ backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover" });
const SHADOW = "0 3px 0 rgba(24,31,34,0.12), 0 16px 36px rgba(0,0,0,0.4)";

const Check: React.FC<{ k: number; size: number }> = ({ k, size }) => (
  <div style={{ width: size, height: size, borderRadius: size, backgroundColor: KIT.green, boxShadow: "0 0 0 6px #fff, 0 8px 18px rgba(0,0,0,0.35)", transform: `scale(${interpolate(k, [0, 1], [0.3, 1], { ...CL, easing: EX }).toFixed(3)})`, opacity: Math.min(1, k * 3) }}>
    <svg width={size} height={size} viewBox="0 0 64 64"><path d="M17 33 L28 44 L47 21" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - Math.max(0, Math.min(1, (k - 0.25) / 0.75)))} /></svg>
  </div>
);

export const EChap: React.FC<P<"echap">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, bigF = Math.round((el.big ?? 1.7) * fps);
  const inK = interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX }), out = interpolate(local, [durF - 8, durF], [0, 1], CL);
  const ck = interpolate(local, [bigF, bigF + 13], [0, 1], { ...CL, easing: Easing.bezier(0.65, 0, 0.2, 1) });
  const NUM = 76, NAME = 68, estW = NUM * 1.05 + 18 + el.name.length * NAME * 0.5 + 50, sBig = Math.min(2.15, (WID - 70) / estW), s = sBig + (1 - sBig) * ck;
  const draw = interpolate(local, [3, 22], [0, 1], CL);
  // note: quale è a schermo, e che cosa fa il disegno
  const n = el.notes.length, aF = (i: number) => cueF(el, 2 * i, fps, (bigF + 16) / fps + i * 2.6), rF = (i: number) => cueF(el, 2 * i + 1, fps, (bigF + 16) / fps + i * 2.6 + 1), endF = (i: number) => (i < n - 1 ? aF(i + 1) - 3 : durF);
  let cur = -1; for (let i = 0; i < n; i++) if (local >= aF(i)) cur = i;
  const fxOf = (i: number) => (i >= 0 ? el.notes[i].fx : undefined), fxF = (i: number) => (el.notes[i].fx !== "ok" && el.onAt?.[2 * i + 1] !== undefined ? rF(i) : aF(i));
  let crack = 0, flap = 0, ok = 0, dx = 0, dy = 0, rot = 0;
  if (cur >= 0) {
    const f = fxOf(cur), t = local - fxF(cur);
    if (f === "crack") { crack = interpolate(t, [0, 7], [0, 1], CL); rot = t >= 0 ? Math.sin(t * 1.9) * 5 * Math.max(0, 1 - t / 12) : 0; }
    if (f === "ok") ok = interpolate(t, [0, 10], [0, 1], CL);
    if (f === "flap") flap = t >= 0 && t < 30 ? Math.abs(Math.sin((t / 30) * Math.PI * 3)) * (1 - t / 40) : 0;
    if (f === "slip") { const k = interpolate(t, [0, 13], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) }); dy = k * 210; rot = k * 24; }
    if (f === "fly") { const k = interpolate(t, [0, 16], [0, 1], { ...CL, easing: Easing.in(Easing.quad) }); dy = -k * 220; dx = k * 90; rot = -k * 20; flap = t >= 0 ? Math.abs(Math.sin(t * 0.7)) * 0.6 * (1 - k) + 0 : 0; }
    // il disegno uscito con la nota precedente rientra dall'alto all'inizio di questa
    const pf = fxOf(cur - 1);
    if ((pf === "slip" || pf === "fly") && f !== "slip" && f !== "fly" || ((pf === "slip" || pf === "fly") && local < fxF(cur))) {
      const k = interpolate(local - aF(cur), [0, 11], [1, 0], { ...CL, easing: EX });
      if (local < fxF(cur) || (f !== "slip" && f !== "fly")) { dy = -k * 200; dx = 0; rot = -k * 10; }
    }
  }
  const BH = el.icon ? 384 : 306, NT = el.icon ? 180 : 104, NR = el.icon ? 106 : 100;
  const SQ = 176, ix = (L + 44) + (L + WID - SQ - (L + 44)) * ck, iy = T + 196 + (-4 - 196) * ck;
  return (
    <AbsoluteFill style={{ opacity: inK * (1 - out), transform: `translateY(${((1 - inK) * 60 + out * 30).toFixed(1)}px)` }}>
      <div style={{ position: "absolute", left: L, top: T, width: WID, transform: `rotate(${el.rot ?? -1.2}deg)`, transformOrigin: "0 0" }}>
        {/* cartoncino grande del capitolo: sparisce quando il titolo diventa linguetta */}
        {ck < 1 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: WID, height: BH, ...paper(), borderRadius: 12, boxShadow: SHADOW, opacity: 1 - ck, transform: `scale(${(1 - 0.3 * ck).toFixed(3)})`, transformOrigin: "0 0" }}>
            <div style={{ position: "absolute", right: 90, top: -22, width: 170, height: 44, transform: "rotate(-3deg)", backgroundColor: "rgba(212,255,186,0.88)", boxShadow: "0 2px 6px rgba(0,0,0,0.18)" }} />
            <div style={{ position: "absolute", left: el.icon ? 250 : 56, top: el.icon ? 222 : 204, fontFamily: HAND, fontSize: 80, lineHeight: 1.1, color: KIT.green, WebkitTextStroke: `1.8px ${KIT.green}`, transform: "rotate(-3deg)", whiteSpace: "nowrap", clipPath: `inset(-20% ${((1 - interpolate(local, [6, 17], [0, 1], CL)) * 100).toFixed(1)}% -30% -5%)` }}>{el.hand}</div>
          </div>
        ) : null}
        {/* numero + nome: grandi sul cartoncino, poi linguetta */}
        <div style={{ position: "absolute", ...(el.right ? { right: 30 * (1 - ck) } : { left: 30 * (1 - ck) }), top: 22 * (1 - ck), transform: `scale(${s.toFixed(4)})`, transformOrigin: el.right ? "100% 0" : "0 0" }}>
          <div style={{ position: "relative", display: "inline-flex", alignItems: "baseline", gap: 18, padding: "4px 28px 8px 22px", whiteSpace: "nowrap" }}>
            <div style={{ position: "absolute", inset: 0, ...paper(), borderRadius: 8, boxShadow: SHADOW, opacity: ck }} />
            <span style={{ position: "relative", fontFamily: SAIRA, fontWeight: 900, fontSize: NUM, lineHeight: 1.12, color: KIT.green }}>{el.n}</span>
            <span style={{ position: "relative", fontFamily: SAIRA, fontWeight: 900, fontSize: NAME, lineHeight: 1.12, color: KIT.ink, textTransform: "uppercase" }}>{el.name}</span>
          </div>
        </div>
      </div>
      {/* disegno: sul cartoncino accanto alla riga a mano, poi nel suo riquadro a destra della linguetta */}
      {el.icon ? <div style={{ position: "absolute", left: ix, top: iy, width: SQ, height: SQ, transform: `rotate(${(-7 + 10 * ck).toFixed(2)}deg)` }}>
        <div style={{ position: "absolute", inset: 0, ...paper(), borderRadius: 14, boxShadow: SHADOW, opacity: ck }} />
        <div style={{ position: "absolute", inset: 0, overflow: ck > 0.5 ? "hidden" : "visible", borderRadius: 14 }}>
          {/* quando il disegno è scivolato o volato via resta la sua traccia leggera: il riquadro non sembra vuoto per errore */}
          {Math.abs(dy) > 60 ? <div style={{ position: "absolute", left: 10, top: 10, opacity: Math.min(0.14, (Math.abs(dy) - 60) / 600) }}><Doodle kind={el.icon} size={SQ - 20} fill="transparent" /></div> : null}
          <div style={{ position: "absolute", left: 10, top: 10, transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)` }}>
            <Doodle kind={el.icon} size={SQ - 20} draw={draw} crack={crack} flap={flap} />
          </div>
        </div>
        {ok > 0 ? <div style={{ position: "absolute", right: -20, bottom: -20 }}><Check k={ok} size={72} /></div> : null}
      </div> : null}
      {/* una nota alla volta: riga su carta, poi l'esito nel riquadro verde */}
      {el.notes.map((nt, i) => {
        if (local < aF(i) || local >= endF(i)) return null;
        const t = local - aF(i), k = interpolate(t, [0, 9], [0, 1], { ...CL, easing: EX }), o = i < n - 1 ? interpolate(local, [endF(i) - 5, endF(i)], [1, 0], CL) : 1;
        const rk = nt.r ? interpolate(local - rF(i), [0, 9], [0, 1], { ...CL, easing: EX }) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: L, top: T + NT, opacity: o, transform: `translateX(${((1 - k) * -26).toFixed(1)}px) rotate(-1deg)`, clipPath: `inset(-30% ${((1 - k) * 100).toFixed(1)}% -30% -5%)` }}>
              <div style={{ ...paper(), borderRadius: 6, boxShadow: SHADOW, padding: "4px 24px 8px 24px", fontFamily: SAIRA, fontWeight: 700, fontSize: 72, lineHeight: 1.14, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{nt.t}</div>
            </div>
            {nt.r && local >= rF(i) ? (
              <div style={{ position: "absolute", left: L + 64, top: T + NT + NR, opacity: o * Math.min(1, rk * 3), transform: `scale(${(0.72 + 0.28 * rk).toFixed(3)}) rotate(1.2deg)`, transformOrigin: "0 50%" }}>
                <div style={{ backgroundColor: KIT.green, borderRadius: 6, boxShadow: "0 14px 30px rgba(0,0,0,0.42)", padding: "2px 26px 8px 26px", fontFamily: SAIRA, fontWeight: 900, fontSize: Math.max(64, Math.min(78, Math.floor(760 / (nt.r.length * 0.46)))), lineHeight: 1.14, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{nt.r}</div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const ETrio: React.FC<P<"etrio">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, n = el.items.length, gap = 24, cw = (WID - gap * (n - 1)) / n, out = interpolate(local, [durF - 8, durF], [0, 1], CL);
  const hF = cueF(el, n, fps, 2.5), hk = interpolate(local - hF, [0, 10], [0, 1], { ...CL, easing: EX });
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${(out * 30).toFixed(1)}px)` }}>
      {el.items.map((it, i) => {
        const cF = cueF(el, i, fps, i * 0.5), t = local - cF; if (t < 0) return null;
        const k = interpolate(t, [0, 11], [0, 1], { ...CL, easing: EX }), tilt = [-3, 2, -2.2][i % 3];
        return (
          <div key={i} style={{ position: "absolute", left: L + i * (cw + gap), top: T, width: cw, height: 238, ...paper(), borderRadius: 12, boxShadow: SHADOW, opacity: Math.min(1, k * 3), transform: `translateY(${((1 - k) * 70).toFixed(1)}px) rotate(${(tilt * k + (1 - k) * 9).toFixed(2)}deg) scale(${(0.7 + 0.3 * k).toFixed(3)})` }}>
            <div style={{ position: "absolute", left: "50%", top: -16, width: 96, height: 32, marginLeft: -48, transform: `rotate(${-tilt * 1.5}deg)`, backgroundColor: "rgba(212,255,186,0.9)", boxShadow: "0 2px 6px rgba(0,0,0,0.18)" }} />
            <div style={{ position: "absolute", left: (cw - 132) / 2, top: 18 }}><Doodle kind={it.icon} size={132} draw={interpolate(t, [2, 16], [0, 1], CL)} flap={it.icon === "butterfly" && t < 24 ? Math.abs(Math.sin((t / 24) * Math.PI * 2)) * 0.5 : 0} /></div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: 66, lineHeight: 1.15, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{it.name}</div>
          </div>
        );
      })}
      {el.hand && local >= hF ? (
        <div style={{ position: "absolute", left: L, width: WID, top: T + 262, display: "flex", justifyContent: "center", opacity: Math.min(1, hk * 3), transform: `translateY(${((1 - hk) * 26).toFixed(1)}px) rotate(-1.4deg)` }}>
          <div style={{ ...paper(), borderRadius: 8, boxShadow: SHADOW, padding: "2px 14px 12px 14px", fontFamily: HAND, fontSize: 64, lineHeight: 1.25, color: KIT.green, WebkitTextStroke: `1.6px ${KIT.green}`, whiteSpace: "nowrap", clipPath: `inset(-30% ${((1 - interpolate(local - hF, [0, 16], [0, 1], CL)) * 100).toFixed(1)}% -30% -5%)` }}>{el.hand}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Oggetto 3D in bilico: un fotogramma di Blender per ogni inclinazione (61 da -45° a +45°), scelto qui in funzione del tempo;
    il resto dell'angolo si aggiunge ruotando l'immagine attorno al perno, così il movimento è continuo. L'uovo rotola senza strisciare. */
export const EProp: React.FC<P<"eprop">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, h = el.h ?? 150, u = h / 2.55, contact = H * el.y + h, ks = el.keys;
  let th = ks[0][1];
  if (t >= ks[ks.length - 1][0]) th = ks[ks.length - 1][1];
  else for (let i = 0; i < ks.length - 1; i++) if (t >= ks[i][0] && t < ks[i + 1][0]) { const k = (t - ks[i][0]) / (ks[i + 1][0] - ks[i][0]); th = ks[i][1] + (ks[i + 1][1] - ks[i][1]) * (0.5 - 0.5 * Math.cos(Math.PI * k)); }
  const N = 61, AMAX = 45, step = (2 * AMAX) / (N - 1), idx = Math.max(0, Math.min(N - 1, Math.round((th + AMAX) / step))), res = th - (-AMAX + idx * step);
  const dx = u * (th * Math.PI) / 180;
  let hy = 0; for (const ht of el.hops ?? []) { const k = (t - ht) / 0.56; if (k > 0 && k < 1) hy = -58 * Math.sin(Math.PI * k); }
  const out = interpolate(local, [durF - 8, durF], [0, 1], CL), okK = el.ok !== undefined ? interpolate(t - el.ok, [0, 0.34], [0, 1], CL) : 0;
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${(out * 30).toFixed(1)}px)` }}>
      <div style={{ position: "absolute", left: el.x + dx - 46, top: contact - 8, width: 92, height: 16, borderRadius: "50%", backgroundColor: "rgba(0,0,0,0.42)", filter: "blur(5px)", opacity: 1 + hy / 80, transform: `scale(${(1 + hy / 140).toFixed(3)})` }} />
      <Img src={staticFile(`cn/props/egg/egg_${String(idx).padStart(3, "0")}.webp`)} style={{ position: "absolute", left: el.x + dx - 1.9 * u, top: contact - 2.75 * u + hy, width: 3.8 * u, height: 3.0 * u, transform: `rotate(${res.toFixed(3)}deg)`, transformOrigin: "50% 58.33%", filter: "saturate(1.6) brightness(1.05) drop-shadow(0 5px 8px rgba(0,0,0,0.3))" }} />
      {okK > 0 ? <div style={{ position: "absolute", left: el.x - 150, top: contact - 104 }}><Check k={okK} size={72} /></div> : null}
    </AbsoluteFill>
  );
};

/** Cartellini di carta con frecce a mano (M1 v2, «mani → piedi»): righe impilate, ogni riga cartellino chiaro → freccia → cartellino verde. */
const HandArrow: React.FC<{ k: number; w: number; h: number }> = ({ k, w: rw, h: rh }) => { const w = 104, h = 104 * (rh / rw); return (
  <svg width={rw} height={rh} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.55))" }}>
    <path d={`M6 ${h * 0.62} C ${w * 0.3} ${h * 0.3}, ${w * 0.6} ${h * 0.34}, ${w - 10} ${h * 0.5}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, k * 1.5)} />
    <path d={`M${w - 30} ${h * 0.5 - 20} L${w - 8} ${h * 0.5} L${w - 34} ${h * 0.5 + 18}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, (k - 0.55) * 2.4))} />
  </svg>
); };
export const ETags: React.FC<P<"etags">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, n = el.rows.length, out = interpolate(local, [durF - 8, durF], [0, 1], CL), AW = 104;
  // corpo unico per tutte le righe: quello che fa stare la riga più lunga (mai sotto 64)
  const need = Math.max(...el.rows.map((r) => ((r.a?.length ?? 0) + (r.b?.length ?? 0)) * 0.47)), fixed = Math.max(...el.rows.map((r) => (r.a ? 52 : 0) + (r.b ? 56 : 0) + (r.a && r.b ? (r.arrow ? AW + 20 : 18) : !r.a && r.arrow ? 92 : 0)));
  const hasArrow = el.rows.some((r) => r.a && r.b && r.arrow), fs = Math.max(64, Math.min(el.max ?? 96, Math.floor((WID - fixed - (el.stagger ?? 0) * (n - 1)) / (need + (hasArrow ? 0.55 : 0))))), rowH = fs * 1.14 + 14, gap = el.gap ?? 16, AWs = Math.max(AW, fs * 1.15);
  const hF = cueF(el, 2 * n, fps, 2), hk = interpolate(local - hF, [0, 14], [0, 1], CL);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${(out * 30).toFixed(1)}px)` }}>
      {el.rows.map((r, i) => {
        const aF = cueF(el, 2 * i, fps, i * 0.6), bF = cueF(el, 2 * i + 1, fps, i * 0.6 + 0.4);
        const ak = interpolate(local - aF, [0, 9], [0, 1], { ...CL, easing: EX }), bk = interpolate(local - bF, [0, 10], [0, 1], { ...CL, easing: EX }), rk = interpolate(local - bF, [-6, 6], [0, 1], CL);
        return (
          <div key={i} style={{ position: "absolute", left: L + (el.center ? 0 : (el.stagger ?? 0) * i), width: el.center ? WID : undefined, top: T + i * (rowH + gap), height: rowH, display: "flex", alignItems: "center", justifyContent: el.center ? "center" : "flex-start", gap: r.arrow ? 10 : 18 }}>
            {r.a ? (
              <div style={{ opacity: local >= aF ? 1 : 0, transform: `translateX(${((1 - ak) * -24).toFixed(1)}px) rotate(${i % 2 ? 0.9 : -1.1}deg)`, clipPath: `inset(-30% ${((1 - ak) * 100).toFixed(1)}% -30% -5%)` }}>
                <div style={{ ...paper(), borderRadius: 6, boxShadow: SHADOW, padding: "2px 26px 8px 26px", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.14, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.a}</div>
              </div>
            ) : null}
            {r.a && r.b && r.arrow ? <div style={{ width: AWs, height: AWs * 0.62, flexShrink: 0, opacity: local >= bF - 6 ? 1 : 0 }}><HandArrow k={rk} w={AWs} h={AWs * 0.62} /></div> : null}
            {!r.a && r.b && r.arrow ? (
              <svg width={74} height={rowH} viewBox={`0 0 74 ${rowH}`} style={{ flexShrink: 0, overflow: "visible", filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.55))", opacity: local >= bF - 6 ? 1 : 0 }}>
                <path d={`M12 4 C 10 ${rowH * 0.42}, 20 ${rowH * 0.56}, 60 ${rowH * 0.56}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, rk * 1.5)} />
                <path d={`M42 ${rowH * 0.56 - 20} L64 ${rowH * 0.56} L40 ${rowH * 0.56 + 18}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, (rk - 0.55) * 2.4))} />
              </svg>
            ) : null}
            {r.b ? (
              <div style={{ opacity: local >= bF ? Math.min(1, bk * 3) : 0, transform: `scale(${(0.7 + 0.3 * bk).toFixed(3)}) rotate(${i % 2 ? -1 : 1.2}deg)`, transformOrigin: "0 50%" }}>
                <div style={{ backgroundColor: KIT.green, borderRadius: 6, boxShadow: "0 14px 30px rgba(0,0,0,0.42)", padding: "2px 28px 8px 28px", fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.14, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.b}</div>
              </div>
            ) : null}
          </div>
        );
      })}
      {el.hand && local >= hF ? (
        <div style={{ position: "absolute", left: L, width: WID, top: T + n * (rowH + gap) + 4, display: "flex", justifyContent: el.center ? "center" : "flex-start", transform: "rotate(-1.4deg)" }}>
          <div style={{ ...paper(), borderRadius: 8, boxShadow: SHADOW, padding: "2px 22px 12px 22px", fontFamily: HAND, fontSize: 66, lineHeight: 1.25, color: KIT.green, WebkitTextStroke: `1.6px ${KIT.green}`, whiteSpace: "nowrap", clipPath: `inset(-30% ${((1 - hk) * 100).toFixed(1)}% -30% -5%)` }}>{el.hand}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
