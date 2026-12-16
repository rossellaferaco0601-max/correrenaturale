import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { W, H } from "./types";
import { cueF } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* P6 v2 (16/12) «le due barre»: il reel ha due domande, quindi due blocchi riconoscibili: 1 DURATA e 2 RITMO, ciascuno con la sua barra orizzontale.
   Cartoncini chiari da strumento di misura; nessun valore inventato (niente battiti, niente numeri che Daniele non dice).
   Modi di `emeter`:
   "title" = cartello con la domanda (`lines`, `box`) e le due linguette 1 · 2 (accesa quella di `tab`); leggibile dal fotogramma 0.
   "time"  = barra del tempo da 0 a 30 minuti: si riempie fino a 10 (`onAt[0]`) e poi fino a 30 (`onAt[1]`); sotto, numero + nota (`a`, `b` = [numero, nota]).
   "zone"  = barra a cinque zone: riga piccola (`small`, a `onAt[0]`), poi la zona `zone` si accende con la scritta grande (`big`, a `onAt[1]`).
   "ease"  = cursore dell'intensità comoda → affanno: il cursore resta nella parte comoda e «respira»; scritta `big` (a `onAt[0]`) e poi `box` (a `onAt[1]`).
   "end"   = riga piccola + riga grande in corsivo, con la barra calma sotto. */
const SAIRA = "'Saira Condensed', sans-serif";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const CW = 924, CX = (W - CW) / 2, BW = CW - 96;
const CARD: React.CSSProperties = { backgroundColor: KIT.paper, border: `3px solid ${KIT.ink}`, boxShadow: "0 20px 54px rgba(0,0,0,0.42), 0 4px 12px rgba(0,0,0,0.28)" };
const fit = (t: string, w: number, max: number, em = 0.48) => Math.max(64, Math.min(max, Math.floor(w / (Math.max(1, t.length) * em))));
const Paper: React.FC = () => <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "multiply", opacity: 0.5 }} />;

const Tabs: React.FC<{ tab: number; names: string[]; dark?: boolean }> = ({ tab, names, dark }) => (
  <div style={{ display: "flex", gap: 12 }}>
    {names.map((n, i) => {
      const on = i + 1 === tab;
      return (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, borderRadius: 12, padding: "0 16px 4px 8px", backgroundColor: on ? KIT.green : "transparent", border: `3px solid ${on ? KIT.green : dark ? "rgba(255,255,255,0.4)" : "rgba(24,31,34,0.35)"}`, opacity: on ? 1 : 0.75 }}>
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 64, lineHeight: 1.0, color: on ? "#fff" : dark ? "#fff" : KIT.ink }}>{i + 1}</span>
          <span style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 64, lineHeight: 1.0, color: on ? "#fff" : dark ? "#fff" : KIT.ink, textTransform: "uppercase", letterSpacing: 2 }}>{n}</span>
        </div>
      );
    })}
  </div>
);

export const EMeter: React.FC<P<"emeter">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const T = H * el.y, t = frame / fps, mode = el.mode, lines = el.lines ?? [], names = el.names ?? ["Durata", "Ritmo"];
  const outK = el.hardOut ? 0 : interpolate(local, [durF - 9, durF], [0, 1], { ...CL, easing: Easing.in(Easing.quad) });
  const inK = el.hardIn ? 1 : interpolate(local, [0, 11], [0, 1], { ...CL, easing: EX });
  const cardT: React.CSSProperties = { opacity: Math.min(1, inK * 1.6) * (1 - outK), transform: `translateY(${((1 - inK) * 46 + outK * 50).toFixed(1)}px)` };
  const card: React.CSSProperties = { position: "absolute", left: CX, top: T, width: CW, borderRadius: 30, overflow: "hidden", ...CARD, ...cardT };

  if (mode === "title") {
    return (
      <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, padding: "18px 0 26px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, background: "linear-gradient(160deg, rgba(24,31,34,0.96) 0%, rgba(16,22,24,0.97) 100%)", border: "2px solid rgba(243,243,240,0.3)", boxShadow: "0 22px 60px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.3)", ...cardT }}>
        <Tabs tab={el.tab ?? 1} names={names} dark />
        {lines.map((s, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(s, CW - 110, 96), lineHeight: 1.05, color: "#fff", textTransform: "uppercase", whiteSpace: "nowrap", marginTop: i ? 0 : 6 }}>{s}</div>)}
        {el.box ? <div style={{ backgroundColor: KIT.mint, color: KIT.ink, padding: "0 22px 7px 22px", borderRadius: 14, fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box, CW - 170, 108), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{el.box}</div> : null}
        {el.bar ? (() => {
          // barretta del tempo: il cursore arriva a 10' quando Daniele lo dice
          const c = local - cueF(el, 0, fps, 2.5), f = interpolate(c, [0, 16], [0, 1 / 3], { ...CL, easing: EX });
          return (
            <svg width={BW} height={64} viewBox={`0 0 ${BW} 64`} style={{ display: "block", marginTop: 10, overflow: "visible" }}>
              <rect x={0} y={22} width={BW} height={20} rx={10} fill="rgba(255,255,255,0.22)" />
              <rect x={0} y={22} width={Math.max(20, BW * f)} height={20} rx={10} fill={KIT.mint} opacity={f > 0 ? 1 : 0} />
              {[10, 20, 30].map((m) => <line key={m} x1={(BW * m) / 30 - (m === 30 ? 2 : 0)} y1={8} x2={(BW * m) / 30 - (m === 30 ? 2 : 0)} y2={22} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />)}
              <circle cx={Math.max(12, BW * f)} cy={32} r={19} fill="#fff" stroke={KIT.ink} strokeWidth={4} opacity={f > 0 ? 1 : 0} />
            </svg>
          );
        })() : null}
      </div>
    );
  }

  if (mode === "screen") {
    // schermata a tutto schermo del primo blocco: due righe, la seconda si accende a `onAt[0]` mentre la barra va da 10 a 30
    const c0 = local - cueF(el, 0, fps, 2.3), f = 1 / 3 + interpolate(c0, [0, 22], [0, 2 / 3], { ...CL, easing: EX }), rows = [el.a ?? ["", "", ""], el.b ?? ["", "", ""]];
    const SBW = W - 214;   // il «30'» finisce a 938 px: dentro la zona sicura (972)
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, backgroundColor: KIT.paper, clipPath: el.hardIn ? undefined : `inset(0 0 ${((1 - interpolate(local, [0, 9], [0, 1], { ...CL, easing: EX })) * 100).toFixed(1)}% 0)` }}>
        <Paper />
        <div style={{ position: "absolute", left: 78, top: 150, transform: "scale(1.25)", transformOrigin: "0 0" }}><Tabs tab={el.tab ?? 1} names={names} /></div>
        <svg width={SBW} height={120} viewBox={`0 0 ${SBW} 120`} style={{ position: "absolute", left: 78, top: 290, overflow: "visible" }}>
          <rect x={0} y={26} width={SBW} height={36} rx={18} fill="rgba(24,31,34,0.14)" />
          <rect x={0} y={26} width={SBW * f} height={36} rx={18} fill={KIT.green} />
          {[0, 5, 10, 15, 20, 25, 30].map((m) => <line key={m} x1={(SBW * m) / 30} y1={m % 10 === 0 ? 4 : 14} x2={(SBW * m) / 30} y2={26} stroke={KIT.ink} strokeWidth={m % 10 === 0 ? 4 : 2.5} strokeLinecap="round" opacity={m === 0 ? 0 : 1} />)}
          {[10, 30].map((m) => <text key={m} x={(SBW * m) / 30 - (m === 30 ? 6 : 0)} y={112} textAnchor={m === 30 ? "end" : "middle"} fontFamily={SAIRA} fontWeight={900} fontSize={54} fill={m === 10 || c0 >= 0 ? KIT.green : KIT.ink} opacity={m === 10 || c0 >= 0 ? 1 : 0.45}>{`${m}'`}</text>)}
          <circle cx={SBW * f} cy={44} r={28} fill="#fff" stroke={KIT.ink} strokeWidth={5} />
        </svg>
        {rows.map((r, i) => {
          const on = i === 0 || c0 >= 0, pop = i === 1 ? interpolate(c0, [0, 4, 10], [0.9, 1.05, 1], CL) : 1;
          return (
            <div key={i} style={{ position: "absolute", left: 78, top: 470 + i * 410, width: SBW, opacity: on ? 1 : 0.22, transform: `scale(${pop.toFixed(3)})`, transformOrigin: "0% 50%" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
                <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 290, lineHeight: 0.9, color: KIT.green }}>{r[0]}</span>
                <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 128, lineHeight: 1.0, color: KIT.ink, textTransform: "uppercase", letterSpacing: 2 }}>{r[1]}</span>
              </div>
              <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(r[2] ?? "", SBW, 88, 0.4), lineHeight: 1.05, color: KIT.ink, whiteSpace: "nowrap", marginTop: 4 }}>{r[2]}</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (mode === "time") {
    const c0 = local - cueF(el, 0, fps, 0.6), c1 = local - cueF(el, 1, fps, 4.5), a = el.a ?? ["", ""], b = el.b ?? ["", ""];
    const fill = interpolate(c0, [0, 16], [0, 1 / 3], { ...CL, easing: EX }) + interpolate(c1, [0, 22], [0, 2 / 3], { ...CL, easing: EX });
    const second = c1 >= 0, cur = second ? b : a, pop = interpolate(second ? c1 : c0, [0, 4, 9], [0.8, 1.06, 1], CL);
    return (
      <div style={{ ...card, padding: "16px 48px 22px 48px", boxSizing: "border-box" }}>
        <Paper />
        <div style={{ position: "relative" }}><Tabs tab={1} names={names} /></div>
        <svg width={BW} height={92} viewBox={`0 0 ${BW} 92`} style={{ position: "relative", display: "block", marginTop: 12, overflow: "visible" }}>
          <rect x={0} y={20} width={BW} height={30} rx={15} fill="rgba(24,31,34,0.14)" />
          <rect x={0} y={20} width={Math.max(30, BW * fill)} height={30} rx={15} fill={KIT.green} opacity={fill > 0 ? 1 : 0} />
          {[0, 5, 10, 15, 20, 25, 30].map((m) => <line key={m} x1={(BW * m) / 30} y1={m % 10 === 0 ? 4 : 12} x2={(BW * m) / 30} y2={20} stroke={KIT.ink} strokeWidth={m % 10 === 0 ? 4 : 2.5} strokeLinecap="round" opacity={m === 0 ? 0 : 1} />)}
          {[10, 30].map((m) => { const on = m === 10 ? c0 >= 0 : second; return <text key={m} x={(BW * m) / 30 - (m === 30 ? 6 : 0)} y={90} textAnchor={m === 30 ? "end" : "middle"} fontFamily={SAIRA} fontWeight={900} fontSize={46} fill={on ? KIT.green : KIT.ink} opacity={on ? 1 : 0.45}>{`${m}'`}</text>; })}
          <circle cx={Math.max(15, BW * fill)} cy={35} r={23} fill="#fff" stroke={KIT.ink} strokeWidth={5} opacity={fill > 0 ? 1 : 0} />
        </svg>
        <div style={{ position: "relative", display: "flex", alignItems: "baseline", gap: 20, marginTop: 2, opacity: c0 >= 0 ? 1 : 0, transform: `scale(${pop.toFixed(3)})`, transformOrigin: "0% 60%" }}>
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 124, lineHeight: 1.0, color: KIT.green, textTransform: "uppercase", whiteSpace: "nowrap" }}>{cur[0]}</span>
          <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(cur[1], BW - 430, 78, 0.4), lineHeight: 1.0, color: KIT.ink, whiteSpace: "nowrap" }}>{cur[1]}</span>
        </div>
      </div>
    );
  }

  if (mode === "zone") {
    const c0 = local - cueF(el, 0, fps, 0.3), c1 = local - cueF(el, 1, fps, 2.0), z = (el.zone ?? 2) - 1, n = 5, gap = 12, sw = (BW - gap * (n - 1)) / n;
    const lit = interpolate(c1, [0, 6], [0, 1], CL), hit = interpolate(c1, [0, 4, 10], [0, 1, 0], CL);
    return (
      <div style={{ ...card, padding: "16px 48px 22px 48px", boxSizing: "border-box" }}>
        <Paper />
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Tabs tab={2} names={names} />
        </div>
        <div style={{ position: "relative", display: "flex", gap, marginTop: 16 }}>
          {Array.from({ length: n }, (_, i) => (
            <div key={i} style={{ width: sw, height: 46, borderRadius: 14, boxSizing: "border-box", backgroundColor: i === z ? `rgba(73,118,46,${lit.toFixed(3)})` : "rgba(24,31,34,0.14)", border: i === z ? `4px solid ${KIT.green}` : "4px solid transparent", transform: i === z ? `scaleY(${(1 + hit * 0.25).toFixed(3)})` : undefined, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 38, color: i === z && lit > 0.5 ? "#fff" : "rgba(24,31,34,0.45)" }}>{i + 1}</span>
            </div>
          ))}
        </div>
        <div style={{ position: "relative", display: "flex", alignItems: "baseline", gap: 22, marginTop: 8, minHeight: 130 }}>
          <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 132, lineHeight: 1.0, color: KIT.green, textTransform: "uppercase", whiteSpace: "nowrap", opacity: c1 >= 0 ? 1 : 0, transform: `scale(${(1 + hit * 0.06).toFixed(3)})`, transformOrigin: "0% 60%" }}>{el.big}</span>
          {el.small ? <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: fit(el.small, BW - 400, 80, 0.4), lineHeight: 1.0, color: KIT.ink, whiteSpace: "nowrap", opacity: interpolate(c0, [0, 8], [0, 1], CL) }}>{el.small}</span> : null}
        </div>
      </div>
    );
  }

  if (mode === "ease") {
    const c0 = local - cueF(el, 0, fps, 0.3), c1 = local - cueF(el, 1, fps, 2.4);
    // il cursore entra da destra (affanno) e si ferma nella parte comoda, dove oscilla col respiro
    const base = interpolate(local, [0, 22], [0.8, 0.27], { ...CL, easing: EX }), pos = base + 0.035 * Math.sin(t * 1.9), second = c1 >= 0;
    const wave = Array.from({ length: 60 }, (_, i) => `${i ? "L" : "M"}${((BW * i) / 59).toFixed(0)} ${(22 + 15 * Math.sin(i / 4.2 - t * 1.9) * (1 - (i / 59) * 0.3)).toFixed(1)}`).join(" ");
    return (
      <div style={{ ...card, padding: "16px 48px 22px 48px", boxSizing: "border-box" }}>
        <Paper />
        <div style={{ position: "relative" }}><Tabs tab={2} names={names} /></div>
        <svg width={BW} height={108} viewBox={`0 0 ${BW} 108`} style={{ position: "relative", display: "block", marginTop: 10, overflow: "visible" }}>
          <defs><linearGradient id="comodo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={KIT.green} /><stop offset="0.5" stopColor={KIT.green} /><stop offset="0.72" stopColor="#B9C2B4" /><stop offset="1" stopColor="#8D9690" /></linearGradient></defs>
          <path d={wave} fill="none" stroke={KIT.green} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
          <rect x={0} y={54} width={BW} height={30} rx={15} fill="url(#comodo)" />
          <circle cx={BW * pos} cy={69} r={25} fill="#fff" stroke={KIT.ink} strokeWidth={5} />
          <text x={2} y={108} fontFamily={SAIRA} fontWeight={700} fontSize={32} fill={KIT.ink} letterSpacing={2}>{(el.a?.[0] ?? "").toUpperCase()}</text>
          <text x={BW - 2} y={108} textAnchor="end" fontFamily={SAIRA} fontWeight={700} fontSize={32} fill={KIT.ink} opacity={0.6} letterSpacing={2}>{(el.a?.[1] ?? "").toUpperCase()}</text>
        </svg>
        <div style={{ position: "relative", marginTop: 6, minHeight: 118, display: "flex", alignItems: "center" }}>
          {!second ? <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.big ?? "", BW, 112), lineHeight: 1.04, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap", opacity: interpolate(c0, [0, 7], [0, 1], CL) }}>{el.big}</div> : null}
          {second ? <div style={{ backgroundColor: KIT.ink, color: KIT.mint, borderRadius: 16, padding: "0 24px 8px 24px", fontFamily: SAIRA, fontWeight: 900, fontSize: fit(el.box ?? "", BW - 60, 112), lineHeight: 1.1, textTransform: "uppercase", whiteSpace: "nowrap", transform: `scale(${interpolate(c1, [0, 4, 9], [0.85, 1.05, 1], CL).toFixed(3)})`, transformOrigin: "0% 50%" }}>{el.box}</div> : null}
        </div>
      </div>
    );
  }

  // end: sul cartoncino del reel (come le altre schede), così la riga in corsivo non si perde su maglietta e mani
  const c0 = local - cueF(el, 0, fps, 0.2), c1 = local - cueF(el, 1, fps, 1.0), big = el.big ?? "", kin = interpolate(c0, [0, 10], [0, 1], { ...CL, easing: EX });
  return (
    <div style={{ position: "absolute", left: CX, top: T, width: CW, borderRadius: 34, padding: "18px 0 30px 0", display: "flex", flexDirection: "column", alignItems: "center", ...CARD, opacity: Math.min(1, kin * 1.6) * (1 - outK), transform: `translateY(${((1 - kin) * 46).toFixed(1)}px)` }}>
      {el.small ? <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 72, lineHeight: 1.1, color: KIT.green, textTransform: "uppercase", letterSpacing: 4, whiteSpace: "nowrap" }}>{el.small}</div> : null}
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.max(72, Math.min(170, Math.floor((CW - 80) / (big.length * 0.4)))), lineHeight: 1.05, color: KIT.ink, whiteSpace: "nowrap", clipPath: `inset(-10px ${((1 - interpolate(c1, [0, 16], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) })) * 100).toFixed(1)}% -24px -10px)` }}>{big}</div>
      <div style={{ marginTop: 18, width: 560, height: 14, borderRadius: 7, backgroundColor: "rgba(24,31,34,0.16)", overflow: "hidden" }}>
        <div style={{ width: `${(27 + 3.5 * Math.sin(t * 1.9)).toFixed(1)}%`, height: "100%", borderRadius: 7, backgroundColor: KIT.green }} />
      </div>
    </div>
  );
};
