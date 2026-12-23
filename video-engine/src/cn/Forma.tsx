import React, { useMemo } from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { KIT } from "./Elements57";
import poseA from "./poses/forma_a.json";

/* Reel «tecnica di corsa, punto per punto» (Ross 23/12, da una reference: corsa di profilo al rallentatore con linee e scritte
   agganciate al corpo). Qui il corridore è DANIELE e le scritte sono le SETTE FONDAMENTA della corsa come le dice lui
   (video del manuale «Come correre bene»: postura, ritmo, relax, appoggio del piede, posizione della testa, uso delle braccia,
   parabola; dettagli dal webinar del 17/11 e dalla sintesi ufficiale del metodo): niente indicazioni prese dalla reference.
   · sotto: ripresa in pista al rallentatore vero (50 fotogrammi al secondo portati a 25), ingrandita e tenuta su Daniele;
   · i punti del corpo vengono da scripts/ai/pose_run.py (un fotogramma del sorgente = un fotogramma del reel);
   · una fondamenta alla volta: numero e nome nel riquadro del brand kit, una riga che la spiega, il segno sul corpo;
   · volto sempre libero (nessun segno sopra la testa: la freccia dello sguardo parte davanti al viso), scritte da 64 px in su,
     tra 220 e 1640 px, niente logo, niente musica. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadBarlow("italic", { weights: ["500", "600"], subsets: ["latin"] });
const SAIRA = "'Saira Condensed', sans-serif";
const BARLOW = "'Barlow', sans-serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const POSES: Record<string, { pts: number[][][] }> = { a: poseA as { pts: number[][][] } };

export type FormaKind = "postura" | "ritmo" | "relax" | "appoggio" | "testa" | "braccia" | "parabola";
export type FormaItem = { at: number; dur: number; kind: FormaKind; name: string; hint: string };
export type FormaProps = {
  bg: string; pose: string; zoom: number; footY: number;   // footY = dove stanno i piedi nel reel (px)
  kicker: string; title: string; titleHint: string;          // blocco in alto prima della prima fondamenta e nel riepilogo
  items: FormaItem[]; recapAt: number;                       // secondi
};

type Pt = { x: number; y: number };
const N = { naso: 0, orecchioDx: 4, spallaSx: 5, spallaDx: 6, gomitoDx: 8, polsoSx: 9, polsoDx: 10, ancaSx: 11, ancaDx: 12, ginSx: 13, ginDx: 14, cavSx: 15, cavDx: 16, allSx: 17, talSx: 19, allDx: 20, talDx: 22 };

/** tratto con il bordo scuro sotto (si legge sul prato e sulla pista) */
const Stroke: React.FC<{ d: string; w?: number; dash?: string; k?: number; len?: number; color?: string }> = ({ d, w = 8, dash, k = 1, len, color = KIT.mint }) => {
  const da = len ? `${len}` : dash, off = len ? len * (1 - k) : 0;
  return (
    <>
      <path d={d} fill="none" stroke={KIT.deep} strokeOpacity={0.9} strokeWidth={w + 7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={da} strokeDashoffset={off} opacity={len ? 1 : k} />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={da} strokeDashoffset={off} opacity={len ? 1 : k} />
    </>
  );
};
const Dot: React.FC<{ p: Pt; k?: number; r?: number }> = ({ p, k = 1, r = 13 }) => (
  <g opacity={Math.min(1, k * 1.5)}>
    <circle cx={p.x} cy={p.y} r={(r + 5) * k} fill={KIT.deep} />
    <circle cx={p.x} cy={p.y} r={r * k} fill="#fff" />
    <circle cx={p.x} cy={p.y} r={r * 0.45 * k} fill={KIT.green} />
  </g>
);
const Ring: React.FC<{ p: Pt; r: number; a: number }> = ({ p, r, a }) => (
  <g opacity={a}>
    <circle cx={p.x} cy={p.y} r={r} fill="none" stroke={KIT.deep} strokeWidth={13} />
    <circle cx={p.x} cy={p.y} r={r} fill="none" stroke={KIT.mint} strokeWidth={7} />
  </g>
);
const L = (...p: Pt[]) => p.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" ");
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

export const Forma: React.FC<FormaProps> = ({ bg, pose, zoom, footY, kicker, title, titleHint, items, recapAt }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const P = POSES[pose].pts;
  // la «cinepresa» segue Daniele senza seguire il rimbalzo del passo: centro delle anche lisciato su un secondo, altezza fissa
  const cam = useMemo(() => {
    const hx = P.map((f) => (f[N.ancaSx][0] + f[N.ancaDx][0]) / 2), n = hx.length, R = 25;
    const cx = hx.map((_, i) => { let s = 0, c = 0; for (let j = Math.max(0, i - R); j <= Math.min(n - 1, i + R); j++) { s += hx[j]; c++; } return s / c; });
    const low = P.map((f) => Math.max(f[N.allSx][1], f[N.talSx][1], f[N.allDx][1], f[N.talDx][1])).sort((a, b) => a - b);
    return { cx, ground: low[Math.floor(n * 0.9)] };
  }, [P]);
  const i = Math.min(P.length - 1, frame);
  const cx = cam.cx[i];
  const S = (x: number, y: number): Pt => ({ x: (x - cx) * zoom + 540, y: (y - cam.ground) * zoom + footY });
  const at = (k: number, j = i): Pt => S(P[j][k][0], P[j][k][1]);
  const mid = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const hip = mid(at(N.ancaSx), at(N.ancaDx)), sho = mid(at(N.spallaSx), at(N.spallaDx)), ear = at(N.orecchioDx), nose = at(N.naso);
  const ground = footY;
  // piede d'appoggio = quello più in basso
  const fSx = mid(at(N.allSx), at(N.talSx)), fDx = mid(at(N.allDx), at(N.talDx));
  const stance = fSx.y > fDx.y ? fSx : fDx;

  const recap = t >= recapAt;
  const cur = recap ? undefined : items.find((it) => t >= it.at && t < it.at + it.dur);
  const idx = cur ? items.indexOf(cur) : -1;
  const on = (kind: FormaKind) => {   // 0-1: quanto è «acceso» il segno di questa fondamenta
    if (recap) return interpolate(t - recapAt - items.findIndex((x) => x.kind === kind) * 0.12, [0, 0.35], [0, 1], { ...CL, easing: EX });
    const it = items.find((x) => x.kind === kind);
    if (!it) return 0;
    return interpolate(t, [it.at, it.at + 0.4, it.at + it.dur - 0.2, it.at + it.dur], [0, 1, 1, 0], { ...CL, easing: EX });
  };
  const pulse = (ph = 0) => 0.5 + 0.5 * Math.sin((t * 2.2 + ph) * Math.PI * 2);

  // ── segni sul corpo ──
  const kPost = on("postura"), kRit = on("ritmo"), kRel = on("relax"), kApp = on("appoggio"), kTes = on("testa"), kBra = on("braccia"), kPar = on("parabola");
  const headTop: Pt = { x: ear.x, y: ear.y - 150 * (zoom / 1.35) };
  const lineX = hip.x;
  const elbow = at(N.gomitoDx), wrist = at(N.polsoDx), shoulder = at(N.spallaDx);
  // parabola: il percorso delle anche nell'ultimo secondo e mezzo, lasciato dietro come una scia (qui «dietro» è a sinistra)
  const trail = useMemo(() => {
    const pts: Pt[] = [];
    for (let j = Math.max(0, i - 44); j <= i; j += 2) { const h = (P[j][N.ancaSx][1] + P[j][N.ancaDx][1]) / 2; pts.push({ x: hip.x - (i - j) * 7.2, y: (h - cam.ground) * zoom + footY - 250 * (zoom / 1.35) }); }
    return pts;
  }, [i, P, hip.x, cam.ground, zoom, footY]);

  // ── blocco in alto ──
  const head = recap || !cur
    ? { n: "", name: title, hint: titleHint, k: recap ? interpolate(t - recapAt, [0, 0.35], [0, 1], { ...CL, easing: EX }) : 1 }
    : { n: String(idx + 1), name: cur.name, hint: cur.hint, k: interpolate(t - cur.at, [0, 0.3], [0, 1], { ...CL, easing: EX }) };
  const out = Math.min(1, (durationInFrames / fps - t) / 0.01);

  return (
    <AbsoluteFill style={{ background: KIT.ink }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - cx * zoom}px, ${footY - cam.ground * zoom}px) scale(${zoom})` }}>
        <OffthreadVideo src={staticFile(bg)} muted style={{ width: 1080, height: 1920 }} />
      </div>
      {/* velo verde scuro in alto (regge il titolo) e un filo in basso */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 760, background: "linear-gradient(180deg, rgba(14,36,8,0.62) 0px, rgba(14,36,8,0.74) 230px, rgba(14,36,8,0.66) 520px, rgba(14,36,8,0) 760px)" }} />
      <div style={{ position: "absolute", left: 0, top: 1560, width: 1080, height: 360, background: "linear-gradient(180deg, rgba(14,36,8,0) 0px, rgba(14,36,8,0.55) 100%)" }} />

      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: out }}>
        {/* 1 · postura: testa, bacino e piedi sulla stessa linea */}
        {kPost > 0 && (
          <g>
            {/* la linea salta la testa (riparte dal collo): niente segni sul capo di Daniele */}
            <Stroke d={L({ x: lineX, y: sho.y - 34 }, { x: lineX, y: ground + 6 })} dash="22 20" k={kPost} w={7} />
            <Dot p={{ x: lineX, y: headTop.y - 30 }} k={kPost} r={10} />
            <Dot p={{ x: lineX, y: hip.y }} k={kPost} />
            <Dot p={{ x: lineX, y: ground + 6 }} k={kPost} />
          </g>
        )}
        {/* 2 · ritmo: un battito a ogni appoggio */}
        {kRit > 0 && [fSx, fDx].map((f, j) => {
          const down = interpolate(ground - f.y, [8, 60], [1, 0], CL);
          return (
            <g key={j} opacity={kRit}>
              <Ring p={{ x: f.x, y: ground + 4 }} r={30 + 26 * down} a={0.35 + 0.65 * down} />
              <Stroke d={L({ x: f.x - 44, y: ground + 26 }, { x: f.x + 44, y: ground + 26 })} w={7} k={0.4 + 0.6 * down} />
            </g>
          );
        })}
        {/* 3 · relax: spalle e mani senza tensione (mai cerchi sul viso) */}
        {kRel > 0 && [shoulder, wrist, at(N.polsoSx)].map((p, j) => (
          <g key={j} opacity={kRel}>
            <Ring p={p} r={34 + 14 * pulse(j * 0.3)} a={0.55 + 0.45 * (1 - pulse(j * 0.3))} />
            <Dot p={p} r={9} />
          </g>
        ))}
        {/* 4 · appoggio: il piede atterra sotto il baricentro */}
        {kApp > 0 && (
          <g>
            <Stroke d={L({ x: hip.x, y: hip.y }, { x: hip.x, y: ground + 6 })} dash="22 20" k={kApp} w={7} />
            <Dot p={hip} k={kApp} />
            <Stroke d={L({ x: hip.x - 120, y: ground + 26 }, { x: hip.x + 120, y: ground + 26 })} w={9} k={kApp} />
            <Ring p={{ x: stance.x, y: ground + 2 }} r={40} a={kApp * interpolate(ground - stance.y, [8, 50], [1, 0.15], CL)} />
          </g>
        )}
        {/* 5 · testa: sguardo all'orizzonte (la freccia parte davanti al viso) */}
        {kTes > 0 && (() => {
          const y = (ear.y + nose.y) / 2 - 18, x0 = nose.x + 46, x1 = x0 + 250 * kTes;
          return (
            <g>
              <Stroke d={L({ x: x0, y }, { x: x1, y })} k={kTes} w={8} />
              <Stroke d={L({ x: x1 - 34, y: y - 26 }, { x: x1, y }, { x: x1 - 34, y: y + 26 })} k={kTes} w={8} />
            </g>
          );
        })()}
        {/* 6 · braccia: compatte, vicine al corpo */}
        {kBra > 0 && (() => {
          const d = L(shoulder, elbow, wrist), len = dist(shoulder, elbow) + dist(elbow, wrist);
          return (
            <g>
              <Stroke d={d} len={len} k={kBra} w={9} />
              <Dot p={shoulder} k={kBra} r={10} /><Dot p={elbow} k={kBra} /><Dot p={wrist} k={kBra} r={10} />
            </g>
          );
        })()}
        {/* 7 · parabola: il rimbalzo del passo, basso e in avanti */}
        {kPar > 0 && trail.length > 2 && (
          <g opacity={kPar}>
            <Stroke d={L({ x: trail[0].x, y: Math.min(...trail.map((p) => p.y)) - 26 }, { x: hip.x + 40, y: Math.min(...trail.map((p) => p.y)) - 26 })} dash="6 18" w={5} color="#fff" />
            <Stroke d={L(...trail)} w={8} />
            <Dot p={trail[trail.length - 1]} r={10} />
          </g>
        )}
      </svg>

      {/* blocco in alto: occhiello, riquadro con numero e nome, riga che spiega */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 236, textAlign: "center", fontFamily: SAIRA, opacity: out }}>
        <div style={{ fontWeight: 900, fontSize: 70, lineHeight: 1, letterSpacing: 2, color: "#fff", textTransform: "uppercase", textShadow: "0 3px 0 rgba(14,34,8,0.6), 0 6px 22px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{kicker}</div>
        <div style={{ marginTop: 18, display: "inline-flex", alignItems: "stretch", transform: `rotate(-1.5deg) scale(${0.9 + 0.1 * head.k})`, opacity: head.k, boxShadow: "0 10px 26px rgba(0,0,0,0.35)", border: "4px solid rgba(255,255,255,0.9)" }}>
          {head.n && <div style={{ background: KIT.deep, color: KIT.mint, fontWeight: 900, fontSize: 104, lineHeight: 1, padding: "2px 26px 12px" }}>{head.n}</div>}
          <div style={{ background: KIT.mint, color: KIT.deep, fontWeight: 900, fontSize: 104, lineHeight: 1, padding: "2px 30px 12px", textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{head.name}</div>
        </div>
        <div style={{ marginTop: 22, fontFamily: BARLOW, fontStyle: "italic", fontWeight: 600, fontSize: 64, lineHeight: "74px", color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.7)", whiteSpace: "nowrap", opacity: head.k, transform: `translateY(${(1 - head.k) * 14}px)` }}>{head.hint}</div>
      </div>
    </AbsoluteFill>
  );
};
