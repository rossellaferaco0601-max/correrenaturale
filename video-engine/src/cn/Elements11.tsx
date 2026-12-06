import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import type { Element } from "./types";
import { BRAND, W, H, ZONE } from "./types";
import { paginate } from "./Captions";
import type { RWord } from "./timeline";
import GLYPHS from "./blinker900.json";

/* Serie H (YTCN 32) · STILE «PRO» (bacheca Pinterest «Reel CN» di Ross, 5/12): niente scatole scure, scritte grandi a due livelli che
   stanno sul petto (riga piccola + parola GRANDE), parole che arrivano sfocate e si fermano di colpo, carte che galleggiano, un momento
   «palco» con Daniele scontornato su fondo verde e il titolo dietro la testa, suoni sugli arrivi. Tutte le grafiche hanno `y` = bordo ALTO
   (frazione dell'altezza): il controllo del volto (scripts/f_facecheck.ts) confronta il mento con quel bordo.
   `tier` = pagine a due livelli agganciate alle parole · `xlist` = righe che arrivano e vengono cancellate · `miles` = traguardi su una linea
   · `pillar` = carta numerata con icona · `stagepro` = palco. */

export const FONT = "Blinker, sans-serif";
export const INK = "#0B0F0A";
export const CREAM = "#F4F1E5";
export const CORAL = "#FF6B4A";
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export type P<K extends Element["kind"]> = { el: Extract<Element, { kind: K }>; start: number };
export const cueF = (el: Element, i: number, fps: number, def: number) => Math.round((el.onAt?.[i] ?? def) * fps);
const glyph = GLYPHS as unknown as Record<string, number>;
/** larghezza (em) di una scritta in Blinker 900 maiuscolo */
export const em = (t: string) => [...t.toUpperCase()].reduce((a, c) => a + (glyph[c] ?? 0.56), 0);
export const fit = (t: string, w: number, max: number) => Math.min(max, Math.floor(w / Math.max(0.1, em(t))));
/** contorno scuro + ombra: leggibile su prato, maglia e cielo senza nessuna scatola */
export const EDGE = "0 0 14px rgba(11,15,10,0.55), 0 5px 0 rgba(11,15,10,0.9), 0 12px 30px rgba(0,0,0,0.75)";
export const stroke = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
export const out8 = (local: number, durF: number) => interpolate(local, [durF - 7, durF], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** secondo carattere (Ross 5/12: «un altro carattere che sta bene con Blinker», Blinker resta il principale): Instrument Serif corsivo,
 *  solo sulle righe piccole di accompagnamento. `serif` arriva dal reel (`font2: "serif"`). */
export const ProCtx = React.createContext<{ serif: boolean }>({ serif: false });
export const small2 = (serif: boolean, size: number): React.CSSProperties => (serif ? { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400, textTransform: "none", letterSpacing: 0, fontSize: Math.round(size * 1.3), WebkitTextStroke: `4px ${INK}`, lineHeight: 1 } : {});

/* ───────── sottotitoli «pro»: senza scatola, parola per parola, a due pesi (paroline piccole e leggere, parole piene grandi) ───────── */
const STOP = new Set("a ad al alla alle allo ai agli e ed o il lo la i gli le un una uno di del della dei delle dello da dal dalla in nel nella con su sul sulla sui per tra fra che se non ho ha hai mi ti si ci vi è ma più né cioè".split(" "));
const isStop = (t: string) => STOP.has(t.toLowerCase().replace(/[^a-zàèéìòù']/g, ""));
export const CaptionsPro: React.FC<{ words: RWord[]; size?: number; endFrame: number; startFrame?: number; gfx?: [number, number][] }> = ({ words, size = 64, endFrame, startFrame = 0, gfx = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= endFrame || frame < startFrame) return null;
  const pages = paginate(words).filter((p) => p.start >= startFrame);
  const page = pages.find((p) => frame >= p.start && frame < p.end);
  if (!page) return null;
  // Ross 6/12: «i sottotitoli sono troppo ravvicinati alle animazioni, che oltretutto hanno gli stessi colori». Se durante la pagina c'è una
  // grafica a schermo, la pagina è «quieta»: targhetta scura, parola detta bianca piena, le altre più tenui, NIENTE lime (il lime resta
  // solo nella grafica), un po' più piccola e più in basso. Si decide per pagina intera: lo stile non cambia a metà riga.
  const quiet = gfx.some(([a, b]) => a < page.end && b > page.start), sz = quiet ? size * 0.86 : size;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * ZONE.capTop + (quiet ? 16 : 0), height: H * (ZONE.capBottom - ZONE.capTop), display: "flex", justifyContent: "center", alignItems: "center" }}>
      {/* alone scuro sfumato dietro la riga: sulla maglia c'è il logo verde, il lime da solo non si leggerebbe */}
      {quiet ? null : <div style={{ position: "absolute", left: 90, width: W - 180, top: -34, bottom: -34, background: "radial-gradient(closest-side, rgba(11,15,10,0.62) 0%, rgba(11,15,10,0.38) 55%, rgba(11,15,10,0) 100%)", opacity: clamp01((frame - page.start + 2) / 4) }} />}
      <div style={{ position: "relative", display: "flex", alignItems: "baseline", justifyContent: "center", gap: "0.34em", fontFamily: FONT, fontSize: sz, lineHeight: 1, textTransform: "uppercase", whiteSpace: "nowrap", ...(quiet ? { padding: `${sz * 0.26}px ${sz * 0.5}px ${sz * 0.2}px`, borderRadius: sz * 0.38, background: "rgba(11,15,10,0.8)", boxShadow: "0 8px 18px rgba(0,0,0,0.4), inset 0 0 0 2px rgba(244,241,229,0.14)" } : {}) }}>
        {page.words.map((w, i) => {
          const l = frame - w.start, active = frame >= w.start && frame < w.end, small = isStop(w.text);
          // la parola arriva quando viene detta: sale di poco, da sfocata a nitida, e resta fino al cambio pagina
          const k = clamp01((l + 2) / 4), pop = active ? spring({ frame: l, fps, config: { damping: 11, stiffness: 260, mass: 0.6 } }) : 0;
          if (quiet) return (
            <span key={i} style={{ display: "inline-block", fontWeight: small ? 600 : 800, fontSize: small ? sz * 0.88 : sz, color: active ? BRAND.white : "rgba(244,241,229,0.74)", opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
              {w.text}
            </span>
          );
          return (
            <span key={i} style={{ display: "inline-block", fontWeight: small ? 700 : 900, fontSize: small ? size * 0.88 : size * 1.08, color: active ? BRAND.lime : small ? CREAM : BRAND.white, opacity: k, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined, transform: `translateY(${(1 - k) * 22}px) scale(${active ? 1.02 + 0.05 * pop : 1})`, transformOrigin: "50% 80%", textShadow: active ? `${EDGE}, 0 0 26px rgba(149,255,0,0.45)` : EDGE, ...stroke(small ? 5 : 6) }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── colore e vignetta sul video (solo sguardo: nessun fondo scuro, il volto resta com'è) ───────── */
export const GRADE = "contrast(1.07) saturate(1.12) brightness(1.01)";
export const Vignette: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "radial-gradient(120% 78% at 50% 36%, rgba(0,0,0,0) 52%, rgba(6,14,5,0.42) 100%)" }} />
    <div style={{ position: "absolute", left: 0, width: W, top: H * 0.56, height: H * 0.44, background: "linear-gradient(180deg, rgba(11,15,10,0) 0%, rgba(11,15,10,0.34) 45%, rgba(11,15,10,0.5) 100%)" }} />
  </>
);

/* ───────── suoni (niente musica): un colpo per ogni arrivo, agganciato come le grafiche ───────── */
export const Sfx: React.FC<{ list: { frame: number; file: string; vol?: number }[] }> = ({ list }) => (
  <>
    {list.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s.frame)} durationInFrames={90} layout="none">
        <Audio src={staticFile(`rs/assets/sfx/${s.file}.mp3`)} volume={s.vol ?? 0.4} />
      </Sequence>
    ))}
  </>
);

/* ───────── tier: pagine a due livelli. Riga piccola (crema) + parola GRANDE; ogni pagina entra sulla sua parola e sostituisce la precedente ───────── */
export const Check: React.FC<{ k: number; size: number }> = ({ k, size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ flex: "none", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))" }}>
    <circle cx={50} cy={50} r={46} fill={BRAND.lime} transform={`translate(50 50) scale(${Math.min(1, k * 1.4)}) translate(-50 -50)`} />
    <path d="M27 52 L44 68 L74 34" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01((k - 0.35) / 0.65)} />
  </svg>
);
/** fotogrammi dell'urto di ogni pagina `slam` (per la scossa della camera) */
export const tierImpacts = (el: Extract<Element, { kind: "tier" }>, start: number, fps: number) => ((el.fx ?? "slam") === "slam" ? el.pages.map((pg, i) => start + cueF(el, i, fps, i * 1.2) + Math.round((pg.bigAt ?? 0) * fps) + 3) : []);
export const proShake = (frame: number, hits: number[]) => {
  for (const h of hits) { const l = frame - h; if (l >= 0 && l < 9) { const a = (1 - l / 9) ** 2; return { dx: Math.sin(l * 2.4) * 11 * a, dy: Math.cos(l * 3.1) * 15 * a, sc: 1 + 0.028 * a }; } }
  return { dx: 0, dy: 0, sc: 1 };
};
export const Tier: React.FC<P<"tier">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { serif } = React.useContext(ProCtx);
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const cues = el.pages.map((_, i) => cueF(el, i, fps, i * 1.2));
  let n = 0; cues.forEach((c, i) => { if (local >= c) n = i; });
  const pg = el.pages[n], l0 = local - cues[n], l = l0 - Math.round((pg.bigAt ?? 0) * fps), fx = el.fx ?? "slam"; // l0 = dall'inizio della pagina, l = dall'arrivo della parola grande
  const maxW = el.w ?? 900, big = fit(pg.big, maxW, el.max ?? 190), small = el.small ?? 66;
  const sp = spring({ frame: l, fps, config: fx === "slam" ? { damping: 13, stiffness: 300, mass: 0.7 } : { damping: 14, stiffness: 170, mass: 0.8 } });
  const k = clamp01(l / 4);
  // slam: arriva grande e sfocata e si ferma di colpo · roll: sale da sotto come un rullo · track: le lettere si stringono
  const bigT = fx === "slam" ? `scale(${1 + (1 - sp) * 0.9})` : fx === "roll" ? `translateY(${(1 - sp) * big * 0.9}px)` : `scale(${0.94 + 0.06 * sp})`;
  const blur = fx === "track" ? (1 - k) * 6 : (1 - clamp01(l / 5)) * 14;
  const strikeK = pg.strike ? clamp01((l0 - (pg.strikeAt !== undefined ? Math.round(pg.strikeAt * fps) : 14)) / 6) : 0;
  const checkK = pg.check ? clamp01((l - 5) / 9) : 0;
  const sm = pg.small ? (
    <div style={{ fontWeight: 700, fontSize: small, color: CREAM, letterSpacing: 1, textShadow: EDGE, ...stroke(5), ...small2(serif, small), opacity: clamp01((l0 - Math.round((pg.smallAt ?? 0) * fps)) / 4), transform: `translateY(${(1 - clamp01((l0 - Math.round((pg.smallAt ?? 0) * fps)) / 5)) * 18}px)` }}>{pg.small}</div>
  ) : null;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontFamily: FONT, textTransform: "uppercase", lineHeight: 0.98, opacity: out8(local, durF) }}>
      {pg.below ? null : sm}
      <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: k, filter: blur > 0.3 ? `blur(${blur}px)` : undefined, transform: bigT, transformOrigin: "50% 60%", overflow: fx === "roll" ? "visible" : undefined }}>
        {pg.check ? <Check k={checkK} size={big * 0.72} /> : null}
        <div style={{ position: "relative", fontWeight: 900, fontSize: big, letterSpacing: fx === "track" ? `${(1 - sp) * 0.14}em` : 0, color: pg.lime ? BRAND.lime : BRAND.white, textShadow: pg.lime ? `${EDGE}, 0 0 44px rgba(149,255,0,0.4)` : EDGE, ...stroke(Math.max(6, big * 0.05)), opacity: 1 - 0.4 * strikeK, whiteSpace: "nowrap" }}>
          {pg.big}
          {pg.strike ? <div style={{ position: "absolute", left: "-3%", top: "46%", height: Math.max(12, big * 0.11), width: `${106 * strikeK}%`, background: CORAL, borderRadius: 8, boxShadow: "0 4px 10px rgba(0,0,0,0.6)", transform: "rotate(-3deg)", transformOrigin: "0 50%" }} /> : null}
        </div>
      </div>
      {pg.big2 ? (() => { const l2 = l0 - Math.round((pg.big2At ?? 0) * fps), s2 = spring({ frame: l2, fps, config: { damping: 13, stiffness: 240, mass: 0.7 } }), b2 = fit(pg.big2, maxW, el.max ?? 190); return (
        <div style={{ fontWeight: 900, fontSize: b2, color: BRAND.lime, textShadow: `${EDGE}, 0 0 44px rgba(149,255,0,0.4)`, ...stroke(Math.max(6, b2 * 0.05)), whiteSpace: "nowrap", opacity: clamp01(l2 / 3), filter: l2 < 5 ? `blur(${Math.max(0, 1 - l2 / 5) * 12}px)` : undefined, transform: `translateY(${(1 - s2) * b2 * 0.7}px)` }}>{pg.big2}</div>
      ); })() : null}
      {pg.below ? sm : null}
    </div>
  );
};

/* ───────── xlist: righe grandi senza scatola; ognuna arriva sulla sua parola da un lato e viene cancellata da una riga corallo ───────── */
export const XList: React.FC<P<"xlist">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const size = el.size ?? 84, lh = size * 1.14, top0 = el.title ? 74 : 0, check = el.mode === "check";
  const widest = Math.max(...el.items.map((t) => em(t) * fit(t, check ? 800 : 900, size)));
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, fontFamily: FONT, textTransform: "uppercase", opacity: out8(local, durF) }}>
      {el.title ? <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 700, fontSize: 64, lineHeight: 1, color: CREAM, letterSpacing: 2, textShadow: EDGE, ...stroke(5), opacity: clamp01(local / 4), transform: `translateY(${(1 - clamp01(local / 5)) * 16}px)` }}>{el.title}</div> : null}
      {el.items.map((t, i) => {
        const l = local - cueF(el, i, fps, i * 1.2); if (l < 0) return null;
        const sp = spring({ frame: l, fps, config: { damping: 15, stiffness: 210, mass: 0.7 } });
        const fs = fit(t, check ? 800 : 900, size);
        if (check) {
          // spunta: la riga sale da sotto dentro una maschera (rullo), la spunta lime si disegna subito dopo; l'ultima detta resta lime
          const last = !el.items.some((_, j) => j > i && local >= cueF(el, j, fps, j * 1.2));
          return (
            <div key={i} style={{ position: "absolute", left: (W - widest - size * 1.05) / 2, top: top0 + i * lh, height: lh, display: "flex", alignItems: "center", gap: size * 0.25, overflow: "hidden", paddingRight: 30 }}>
              <Check k={clamp01((l - 3) / 9)} size={size * 0.8} />
              <div style={{ fontWeight: 900, fontSize: fs, lineHeight: 1, color: last ? BRAND.lime : BRAND.white, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap", transform: `translateY(${(1 - sp) * lh}px)`, filter: l < 4 ? `blur(${(1 - l / 4) * 8}px)` : undefined }}>{t}</div>
            </div>
          );
        }
        const sk = clamp01((l - (el.strikeAfter !== undefined ? Math.round(el.strikeAfter * fps) : 12)) / 6), dir = i % 2 ? 1 : -1;
        return (
          <div key={i} style={{ position: "absolute", left: 0, width: W, top: top0 + i * lh, display: "flex", justifyContent: "center", transform: `translateX(${dir * (1 - sp) * 240}px)`, opacity: clamp01(l / 3), filter: l < 5 ? `blur(${(1 - l / 5) * 10}px)` : undefined }}>
            <div style={{ position: "relative", fontWeight: 900, fontSize: fs, lineHeight: 1, color: BRAND.white, opacity: 1 - 0.2 * sk, textShadow: EDGE, ...stroke(6), whiteSpace: "nowrap" }}>
              {t}
              <div style={{ position: "absolute", left: "-3%", top: "47%", height: 8, width: `${106 * sk}%`, background: CORAL, borderRadius: 6, boxShadow: "0 3px 8px rgba(0,0,0,0.6)", transform: `rotate(${dir * 1.5}deg)`, transformOrigin: "0 50%" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ───────── miles: traguardi su una linea; un punto lime corre e accende ogni traguardo quando viene detto ───────── */
export const Miles: React.FC<P<"miles">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const n = el.items.length, x0 = 150, x1 = W - 230, xs = el.items.map((_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  const cues = el.items.map((_, i) => cueF(el, i, fps, 0.4 + i * 1.2));
  // posizione del punto: fermo sul traguardo acceso, corre al successivo nei 9 fotogrammi prima della sua parola
  let px = x0 - 60; cues.forEach((c, i) => { if (local >= c - 9) px = interpolate(local, [c - 9, c], [i ? xs[i - 1] : x0 - 60, xs[i]], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }); });
  const inK = clamp01(local / 8), lineY = 150;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * el.y, height: 330, fontFamily: FONT, opacity: out8(local, durF) }}>
      {el.title ? <div style={{ position: "absolute", left: 0, width: W, top: 0, textAlign: "center", fontWeight: 700, fontSize: 66, color: CREAM, textTransform: "uppercase", letterSpacing: 2, textShadow: EDGE, ...stroke(5), opacity: inK, transform: `translateY(${(1 - inK) * 16}px)` }}>{el.title}</div> : null}
      <div style={{ position: "absolute", left: x0 - 50, top: lineY - 7, height: 14, width: (x1 - x0 + 100) * inK, borderRadius: 5, background: "rgba(244,241,229,0.85)", boxShadow: "0 4px 12px rgba(0,0,0,0.7)" }} />
      <div style={{ position: "absolute", left: x0 - 50, top: lineY - 7, height: 14, width: Math.max(0, px - x0 + 50), borderRadius: 5, background: BRAND.lime, boxShadow: "0 0 18px rgba(149,255,0,0.7)" }} />
      {el.items.map((it, i) => {
        const l = local - cues[i], on = l >= 0, sp = on ? spring({ frame: l, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } }) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: xs[i] - 21, top: lineY - 21, width: 42, height: 42, borderRadius: 21, background: on ? BRAND.lime : CREAM, border: `7px solid ${INK}`, boxSizing: "border-box", opacity: inK, transform: `scale(${1 + 0.35 * sp * (1 - clamp01((l - 6) / 8))})`, boxShadow: on ? "0 0 22px rgba(149,255,0,0.8)" : "0 4px 10px rgba(0,0,0,0.6)" }} />
            <div style={{ position: "absolute", left: xs[i] - 150, width: 300, top: lineY + 34, textAlign: "center", opacity: on ? 1 : 0.0, transform: `translateY(${(1 - sp) * 26}px) scale(${0.7 + 0.3 * sp})`, transformOrigin: "50% 0" }}>
              <div style={{ fontWeight: 900, fontSize: 122, lineHeight: 0.95, color: on && (i === n - 1 || local < (cues[i + 1] ?? 1e9)) ? BRAND.lime : BRAND.white, textShadow: EDGE, ...stroke(7) }}>{it.n}</div>
              <div style={{ fontWeight: 800, fontSize: 48, lineHeight: 1, color: CREAM, textTransform: "uppercase", letterSpacing: 1, textShadow: EDGE, ...stroke(4) }}>{it.label}</div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: px - 17, top: lineY - 17, width: 34, height: 34, borderRadius: 17, background: BRAND.white, boxShadow: "0 0 0 8px rgba(149,255,0,0.45), 0 0 26px rgba(149,255,0,0.9)", opacity: inK }} />
    </div>
  );
};

/* ───────── pillar: carta verde numerata che galleggia (inclinata in 3D), titolo sulla prima parola, riga sotto e icona sulla seconda ───────── */
const Icon: React.FC<{ kind: "chip" | "gear" | "bolt"; t: number; k: number }> = ({ kind, t, k }) => {
  const c = BRAND.lime;
  if (kind === "chip") {
    // processore: i piedini si accendono a onda, dentro lampeggia il cursore del codice
    return (
      <svg width={170} height={170} viewBox="0 0 170 170">
        {[0, 1, 2, 3].map((s) => [0, 1, 2].map((i) => { const a = 0.35 + 0.65 * clamp01(Math.sin(t * 5 - (s * 3 + i) * 0.5) * 0.5 + 0.5); const p = 53 + i * 32; return s < 2 ? <rect key={`${s}${i}`} x={p - 5} y={s ? 142 : 6} width={10} height={22} rx={4} fill={c} opacity={a * k} /> : <rect key={`${s}${i}`} x={s === 2 ? 6 : 142} y={p - 5} width={22} height={10} rx={4} fill={c} opacity={a * k} />; }))}
        <rect x={32} y={32} width={106} height={106} rx={18} fill={INK} stroke={c} strokeWidth={7} />
        <path d="M66 66 L50 85 L66 104 M104 66 L120 85 L104 104" fill="none" stroke={CREAM} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={80} y={100} width={12} height={7} fill={c} opacity={Math.floor(t * 3) % 2 ? 1 : 0.15} transform="rotate(-70 85 85)" />
      </svg>
    );
  }
  if (kind === "gear") {
    // due ingranaggi che girano in presa
    const gear = (cx: number, cy: number, r: number, teeth: number, rot: number, fill: string) => (
      <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
        {Array.from({ length: teeth }, (_, i) => <rect key={i} x={-r * 0.16} y={-r * 1.22} width={r * 0.32} height={r * 0.5} rx={3} fill={fill} transform={`rotate(${(360 / teeth) * i})`} />)}
        <circle r={r} fill={fill} /><circle r={r * 0.42} fill={INK} />
      </g>
    );
    return <svg width={170} height={170} viewBox="0 0 170 170">{gear(64, 100, 44, 8, t * 70, c)}{gear(126, 50, 27, 6, -t * 93.3 + 30, CREAM)}</svg>;
  }
  // batteria che si carica con il fulmine
  const lv = 0.18 + 0.82 * clamp01(((t * 0.55) % 1.25));
  return (
    <svg width={170} height={170} viewBox="0 0 170 170">
      <rect x={66} y={8} width={38} height={16} rx={5} fill={CREAM} />
      <rect x={38} y={22} width={94} height={140} rx={18} fill={INK} stroke={CREAM} strokeWidth={7} />
      <rect x={50} y={34 + 116 * (1 - lv)} width={70} height={116 * lv} rx={9} fill={c} />
      <path d="M92 52 L64 96 L84 96 L76 134 L108 86 L88 86 Z" fill={INK} stroke={CREAM} strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};
export const Pillar: React.FC<P<"pillar">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps, side = el.n % 2 ? -1 : 1;
  const sp = spring({ frame: local, fps, config: { damping: 14, stiffness: 150, mass: 0.9 } });
  const exit = interpolate(local, [durF - 8, durF], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const c1 = cueF(el, 0, fps, 0.3), c2 = cueF(el, 1, fps, 1.6);
  const k1 = spring({ frame: local - c1, fps, config: { damping: 12, stiffness: 240, mass: 0.6 } }), k2 = clamp01((local - c2) / 6);
  // galleggia: piccola oscillazione continua, entra ruotando da un lato, esce dall'altro
  const ry = side * (1 - sp) * 55 + Math.sin(t * 1.3) * 4 - side * exit * 50, rx = Math.cos(t * 1.1) * 2.5, ty = Math.sin(t * 1.7) * 6;
  const cw = 900, ch = 300;
  return (
    <div style={{ position: "absolute", left: (W - cw) / 2, width: cw, top: H * el.y, height: ch, perspective: 1400, fontFamily: FONT }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "linear-gradient(135deg, #5C9439 0%, #49762E 45%, #2F4D1E 100%)", border: "3px solid rgba(244,241,229,0.55)", boxShadow: "0 26px 60px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.25)", transform: `translate(${side * (1 - sp) * 520 - side * exit * 700}px, ${ty}px) rotateY(${ry}deg) rotateX(${rx}deg)`, opacity: clamp01(local / 4) * (1 - exit), overflow: "hidden" }}>
        {/* riflesso che attraversa la carta all'arrivo */}
        <div style={{ position: "absolute", top: -40, left: -200 + clamp01((local - 6) / 16) * 1300, width: 130, height: ch + 80, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.28), rgba(255,255,255,0))", transform: "skewX(-18deg)" }} />
        <div style={{ position: "absolute", left: 34, top: 24, fontWeight: 800, fontSize: 52, color: CREAM, letterSpacing: 3, textTransform: "uppercase" }}>Pilastro {el.n}<span style={{ opacity: 0.55 }}> / {el.of}</span></div>
        <div style={{ position: "absolute", right: 36, top: 36, display: "flex", gap: 10 }}>{Array.from({ length: el.of }, (_, i) => <div key={i} style={{ width: i + 1 === el.n ? 54 : 22, height: 22, borderRadius: 11, background: i + 1 <= el.n ? BRAND.lime : "rgba(244,241,229,0.35)" }} />)}</div>
        <div style={{ position: "absolute", left: 34, top: 88, fontWeight: 900, fontSize: fit(el.title, 640, 122), lineHeight: 1, color: BRAND.white, textTransform: "uppercase", textShadow: "0 5px 0 rgba(11,15,10,0.55)", transform: `scale(${0.6 + 0.4 * k1})`, transformOrigin: "0 60%", opacity: clamp01((local - c1 + 1) / 3) }}>{el.title}</div>
        <div style={{ position: "absolute", left: 36, top: 212, fontWeight: 800, fontSize: 64, lineHeight: 1, color: BRAND.lime, textTransform: "uppercase", letterSpacing: 1, opacity: k2, transform: `translateX(${(1 - k2) * -30}px)`, textShadow: "0 3px 0 rgba(11,15,10,0.6)" }}>{el.sub}</div>
        <div style={{ position: "absolute", right: 40, top: 96, opacity: clamp01((local - c1) / 6), transform: `scale(${0.7 + 0.3 * k1})` }}><Icon kind={el.icon} t={t} k={1} /></div>
      </div>
    </div>
  );
};

/* ───────── stagepro: momento «palco». Fondo verde brand che si apre a cerchio DIETRO Daniele (scontornato con RVM, scripts/ai/cutout.py),
   lui arretra un po' (ancorato in basso) e il titolo gigante sta dietro la testa: la testa copre appena il bordo basso delle lettere ───────── */
export const StagePro: React.FC<P<"stagepro">> = ({ el, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  const t = local / fps;
  // prima si apre il cerchio verde (lo scontorno combacia con il video sotto: nessun doppio), poi Daniele arretra; si chiude con uno
  // stacco netto sul cambio di inquadratura del girato (niente animazione di uscita)
  const { serif } = React.useContext(ProCtx);
  const k = el.hardIn ? 1 : interpolate(local, [0, 8], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const bk = interpolate(local, el.hardIn ? [0, 11] : [5, 17], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const back = el.scale ?? 0.8, sc = 1 - (1 - back) * bk - 0.01 * t * bk;
  const c1 = cueF(el, 0, fps, 0.25), l1 = local - c1;
  const sp = spring({ frame: l1, fps, config: { damping: 12, stiffness: 260, mass: 0.7 } });
  const big = el.lines[0], bigSize = fit(big, 1010, 210), top = el.titleY ?? 0.112;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ clipPath: `circle(${k * 135}% at 50% 42%)`, background: "radial-gradient(90% 60% at 50% 38%, #6BA640 0%, #49762E 46%, #2F4D1E 100%)" }}>
        {/* raggi lenti dietro la testa: il fondo non resta fermo */}
{el.bg === "rings" ? (
          // anelli che partono da dietro Daniele a 180 battiti al minuto (la cadenza)
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 6 }, (_, i) => { const ph = (t * 3 + i) % 6, rr = 120 + ph * 230; return <circle key={i} cx={W / 2} cy={H * 0.62} r={rr} fill="none" stroke={CREAM} strokeWidth={10 - ph} opacity={0.3 * (1 - ph / 6)} />; })}
          </svg>
        ) : el.bg === "dots" ? (
          // griglia di punti con un'onda che parte da dietro Daniele (il rimbalzo)
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 9 * 15 }, (_, i) => { const x = 60 + (i % 9) * 120, y = 70 + Math.floor(i / 9) * 124, d = Math.hypot(x - W / 2, y - H * 0.62), w = Math.sin(t * 6.5 - d * 0.011); return <circle key={i} cx={x} cy={y - Math.max(0, w) * 16} r={9 + 7 * Math.max(0, w)} fill={CREAM} opacity={0.12 + 0.16 * Math.max(0, w)} />; })}
          </svg>
        ) : el.bg === "waves" ? (
          // onde orizzontali che scorrono dietro Daniele (l'elasticità)
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 11 }, (_, i) => { const y0 = 150 + i * 170, d = Array.from({ length: 28 }, (_, j) => `${j ? "L" : "M"}${j * 40} ${y0 + Math.sin(j * 0.55 + t * 4.2 + i * 0.9) * (26 + 10 * Math.sin(t * 2 + i))}`).join(" "); return <path key={i} d={d} fill="none" stroke={CREAM} strokeWidth={9} strokeLinecap="round" opacity={0.16} />; })}
          </svg>
        ) : el.bg === "chevrons" ? (
          // frecce che salgono in colonna dietro Daniele (le marce che si innestano)
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 5 * 9 }, (_, i) => { const cxx = 108 + (i % 5) * 216, row = Math.floor(i / 5), yy = ((row * 250 - t * 330 + (i % 5) * 60) % 2250 + 2250) % 2250 - 160; return <path key={i} d={`M${cxx - 70} ${yy + 60} L${cxx} ${yy} L${cxx + 70} ${yy + 60}`} fill="none" stroke={CREAM} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={0.14} />; })}
          </svg>
        ) : el.bg === "stripes" ? (
          // fasce oblique che scorrono dietro Daniele
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 12 }, (_, i) => { const x = ((i * 260 + t * 150) % 3120) - 1300; return <path key={i} d={`M${x} ${H + 60} L${x + 1100} -60`} fill="none" stroke={CREAM} strokeWidth={i % 2 ? 46 : 90} opacity={i % 2 ? 0.1 : 0.07} />; })}
          </svg>
        ) : el.bg === "bubbles" ? (
          // cerchi che salgono piano dietro Daniele
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 16 }, (_, i) => { const r = 40 + ((i * 37) % 90), x = 60 + ((i * 263) % 980), y = ((((i * 331) % 2200) - t * (70 + (i % 5) * 26)) % 2200 + 2200) % 2200 - 140; return <circle key={i} cx={x + Math.sin(t * 1.3 + i) * 18} cy={y} r={r} fill="none" stroke={CREAM} strokeWidth={10} opacity={0.14} />; })}
          </svg>
        ) : el.bg === "orbits" ? (
          // tre orbite che girano intorno a un centro dietro Daniele (la sinergia)
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((i) => { const an = t * 26 + i * 60, a2 = (t * (1.5 + i * 0.35) + i * 2.1), rx = 620, ry = 230; return <g key={i} transform={`translate(${W / 2} ${H * 0.6}) rotate(${an})`}><ellipse rx={rx} ry={ry} fill="none" stroke={CREAM} strokeWidth={9} opacity={0.17} /><circle cx={Math.cos(a2) * rx} cy={Math.sin(a2) * ry} r={26} fill={CREAM} opacity={0.3} /></g>; })}
          </svg>
        ) : el.bg === "bars" ? (
          // colonne che salgono e scendono dietro Daniele, a tempo (il ritmo)
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 13 }, (_, i) => { const hh = 420 + 300 * Math.sin(t * 5.8 + i * 1.7) * Math.sin(t * 2.1 + i * 0.6) + 180 * Math.sin(i * 0.9); return <rect key={i} x={20 + i * 81} y={H - 250 - hh} width={56} height={hh + 250} rx={28} fill={CREAM} opacity={0.13} />; })}
          </svg>
        ) : (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.16 }}>
          <g transform={`translate(${W / 2} ${H * 0.42}) rotate(${t * 9})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-70 -1700 L70 -1700 Z" fill={CREAM} transform={`rotate(${(360 / 14) * i})`} />)}</g>
        </svg>
        )}
        <div style={{ position: "absolute", left: 0, width: W, top: H * top, display: "flex", flexDirection: "column", alignItems: "center", textTransform: "uppercase", lineHeight: 0.92 }}>
          {el.kicker ? <div style={{ fontWeight: 800, fontSize: 66, color: CREAM, letterSpacing: 4, marginBottom: 10, ...small2(serif, 66), WebkitTextStroke: undefined, opacity: clamp01((local - 3) / 5) }}>{el.kicker}</div> : null}
          <div style={{ fontWeight: 900, fontSize: bigSize, color: BRAND.lime, textShadow: "0 8px 0 rgba(11,15,10,0.55), 0 0 60px rgba(149,255,0,0.35)", opacity: clamp01((l1 + 1) / 3), filter: l1 < 5 ? `blur(${Math.max(0, 1 - l1 / 5) * 16}px)` : undefined, transform: `scale(${1 + (1 - sp) * 0.7})`, whiteSpace: "nowrap" }}>{big}</div>
          {el.lines.slice(1).map((ln, i) => { const l = local - (el.lineAt?.[i] !== undefined ? Math.round(el.lineAt[i] * fps) : c1 + Math.round((0.55 + i * 0.4) * fps)), s2 = spring({ frame: l, fps, config: { damping: 13, stiffness: 220, mass: 0.7 } }); return <div key={i} style={{ fontWeight: 900, fontSize: fit(ln, 900, el.lineSize ?? 150), color: BRAND.white, textShadow: "0 7px 0 rgba(11,15,10,0.55)", opacity: clamp01((l + 1) / 3), transform: `translateY(${(1 - s2) * 60}px)`, whiteSpace: "nowrap" }}>{ln}</div>; })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${sc})`, transformOrigin: "50% 100%", filter: `drop-shadow(0 0 ${40 * bk}px rgba(11,15,10,0.45))` }}>
        {/* `cutW`: scontorno più largo del quadro (figura intera, scripts/h_stage.py): centrato, così al rientro spalle e braccia non sono tagliate. Lo scontorno parte a `cutFrom` (secondi del master): corre nel tempo del reel, fotogramma per fotogramma come il video sotto */}
        <Sequence from={Math.round(el.cutFrom * fps)} layout="none">
          <OffthreadVideo transparent muted src={staticFile(el.cut)} style={{ position: "absolute", left: (W - (el.cutW ?? W)) / 2, top: 0, width: el.cutW ?? W, height: H }} />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
