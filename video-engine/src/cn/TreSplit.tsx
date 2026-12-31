import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { KIT } from "./Elements57";
import { Box, DarkBg, Hand } from "../avvento/Reel25";
import { SHORT as T, Subs, Tag, CL, big, rise, sp, c01, soft } from "./Tre";
import faces from "./respiroFace.json";

/* SCHERMO DIVISO IN DUE con i due modi di respirare (Ross 31/12: «all'inizio lo schermo semplicemente diviso in due con i due modi
   di respirare» + «un altro video solo con i due modi di respirare a confronto con delle parole descrittive e poi la scritta leggi la
   caption»). Correzione di Ross sulla prima versione (31/12): «non mi piace la banda verde sopra, fai tutto video a tutto schermo e
   le scritte e i sottotitoli in basso e togli i suoni che hai aggiunto». Quindi: le due strisce partono dal bordo ALTO dello schermo,
   niente fascia; titolo, parole e sottotitoli stanno tutti in basso, sopra una sfumatura scura; nessun suono aggiunto.
   I volti dei due spezzoni sono larghi quasi quanto mezza inquadratura: ogni spezzone è all'80% (864x1536: di più il viso esce, misurato) e il ritaglio SEGUE il
   volto (centro del viso da respiroFace.json, misurato con YuNet), così resta sempre intero; il fondo è lo stesso video a grandezza piena e sfocato, e il video
   all'80% ci sfuma dentro negli ultimi 215 px (mai una riga dove finisce). Le parole dei due lati stanno sotto il mento (righe a y 960/1050); da y 1150 in giù niente oltre x 950 (pulsanti).
   Due composizioni: `V1-tremotivi-split` (versione breve: apertura divisa, poi l'autoscatto a tutto schermo con le parole sotto
   il mento, e lo schermo diviso che torna su «fiatone / una bella corsa») e `LC46-duemodi` (10,4 s, con il respiro vero dei due spezzoni: solo il confronto). */
const SAIRA = "'Saira Condensed', sans-serif", BARLOW = "'Barlow', sans-serif";
const SHADOW = "0 4px 20px rgba(0,0,0,0.6)";
const CW = 864, CH = 1536, R1 = 965, R2 = 1055;
type Side = "calmo" | "fiatone";
/** centro del viso (frazione della larghezza) al secondo `t` dello spezzone, quasi senza smussatura: il ritaglio deve stargli dietro */
const faceX = (side: Side, t: number) => {
  const d = (faces as Record<Side, number[][]>)[side];
  let s = 0, w = 0;
  for (const [tt, cx] of d) { const k = Math.max(0, 1 - Math.abs(tt - t) / 0.26); s += cx * k; w += k; }
  return w > 0 ? s / w : 0.5;
};
/** pezzo di uno spezzone: dal fotogramma `a` del reel si vede lo spezzone a partire dal suo fotogramma `from` */
type Seg = { a: number; b: number; from: number };
const Strip: React.FC<{ f: number; side: Side; x: number; segs: Seg[]; dim: number }> = ({ f, side, x, segs, dim }) => {
  const g = segs.find((q) => f >= q.a && f < q.b);
  if (!g) return null;
  const t = (g.from + (f - g.a)) / 30;
  const left = Math.max(540 - CW, Math.min(0, 270 - faceX(side, t) * CW));
  return (
    <div style={{ position: "absolute", left: x, top: 0, width: 540, height: 1920, overflow: "hidden", background: "#000" }}>
      <Sequence from={g.a} durationInFrames={g.b - g.a} layout="none">
        {/* sotto: lo stesso video a grandezza piena e sfocato (in basso c'è la maglia); sopra: il video all'80% che sfuma dentro, senza riga */}
        <OffthreadVideo src={staticFile(`respiro/${side}.mp4`)} muted startFrom={g.from} style={{ position: "absolute", left: left * 1.25 - 40, top: -40, width: 1160, height: 2000, maxWidth: "none", objectFit: "fill", filter: "blur(26px)" }} />
        <OffthreadVideo src={staticFile(`respiro/${side}.mp4`)} muted startFrom={g.from} style={{ position: "absolute", left, top: 0, width: CW, height: CH, maxWidth: "none", WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 86%, rgba(0,0,0,0) 100%)", maskImage: "linear-gradient(180deg, #000 0%, #000 86%, rgba(0,0,0,0) 100%)" }} />
      </Sequence>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: `rgba(8,20,4,${0.68 * dim})` }} />
    </div>
  );
};
/** lo schermo diviso: fascia del titolo, due strisce, riga in mezzo. `focus`: -1 = si guarda a sinistra, 1 = a destra, 0 = tutte e due */
const Duo: React.FC<{ f: number; left: Seg[]; right: Seg[]; focus: number; children?: React.ReactNode }> = ({ f, left, right, focus, children }) => (
  <AbsoluteFill style={{ background: "#0a1a05" }}>
    <Strip f={f} side="calmo" x={0} segs={left} dim={c01(focus)} />
    <Strip f={f} side="fiatone" x={540} segs={right} dim={c01(-focus)} />
    <div style={{ position: "absolute", left: 537, top: 0, width: 6, height: 1920, background: "linear-gradient(180deg, #fff 0%, #fff 70%, rgba(255,255,255,0) 86%)" }} />
    {/* sfumatura in basso: stacca titolo, parole e sottotitoli senza fare una fascia */}
    <div style={{ position: "absolute", left: 0, top: 1040, width: 1080, height: 880, background: "linear-gradient(180deg, rgba(6,12,4,0) 0%, rgba(6,12,4,0.36) 26%, rgba(6,12,4,0.58) 55%, rgba(6,12,4,0.72) 80%, rgba(6,12,4,0.8) 100%)" }} />
    {children}
  </AbsoluteFill>
);
/** titolo in basso (centrato un po' a sinistra: a destra, da y 1150, ci sono i pulsanti) */
const Title: React.FC<{ f: number; top?: number }> = ({ f, top = 1190 }) => (
  <div style={{ position: "absolute", left: 0, width: 1010, top, textAlign: "center" }}>
    <div style={{ ...big(132, "#fff"), textShadow: SHADOW }}>2 modi di</div>
    <div style={{ marginTop: 8 }}><Box size={86} k={1 + 0.03 * Math.max(0, Math.sin(((f - 24) / 30) * Math.PI * 1.4))}>approcciare la corsa</Box></div>
  </div>
);
/** parola sotto il mento di una striscia, centrata nella striscia */
const Word: React.FC<{ f: number; at: number; until?: number; side: "l" | "r"; y: number; t: string; kind?: "mint" | "green" | "ink"; size?: number }> = ({ f, at, until = 1e9, side, y, t, kind = "mint", size = 68 }) => {
  if (f < at || f > until + 5) return null;
  const e = sp(f, at, 11, 170, 0.6), o = interpolate(f, [until, until + 5], [1, 0], CL);
  return (
    <div style={{ position: "absolute", left: side === "l" ? 0 : 540, width: 540, top: y, textAlign: "center", opacity: o * c01(e * 2) }}>
      {kind === "ink" ? <Tag size={size} rot={side === "l" ? -1.5 : 1.5} k={0.75 + 0.25 * e}>{t}</Tag> : <Box size={size} green={kind === "green"} rot={side === "l" ? -1.5 : 1.5} k={0.75 + 0.25 * e}>{t}</Box>}
    </div>
  );
};

/* =====================  LC46 · solo il confronto, poi «Leggi la caption» (7 s, muto)  ===================== */
export const DUO = { FRAMES: 312 };      // 10,4 s (Ross 31/12: «deve durare almeno 10 secondi»)
/* pezzi dei due spezzoni: ogni stacco cade mentre quella striscia è in ombra. Calmo: solo 0,2 s → 7,0 s (mento sempre alto).
   Fiatone: MAI oltre 6,3 s: dopo passa un'altra persona sullo sfondo e a 7 s entra anche nel ritaglio che segue il viso (visto sui fotogrammi). */
const L_SEG: Seg[] = [{ a: 0, b: 170, from: 6 }, { a: 170, b: 400, from: 60 }];
const R_SEG: Seg[] = [{ a: 0, b: 124, from: 30 }, { a: 124, b: 400, from: 0 }];
const LcTag: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const k = sp(f, at, 11, 170, 0.6), bob = 10 * Math.abs(Math.sin(((f - at) / 30) * Math.PI * 1.3));
  return (
    <div style={{ position: "absolute", left: 205, width: 600, top: 1500, display: "flex", justifyContent: "center", opacity: c01(k * 2.5), transform: `rotate(2deg) scale(${0.7 + 0.3 * k})` }}>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", color: KIT.ink, fontFamily: SAIRA, fontWeight: 900, fontSize: 68, lineHeight: 1, padding: "12px 28px 16px 32px", borderRadius: 8, textTransform: "uppercase", boxShadow: "0 3px 0 rgba(24,31,34,0.12), 0 12px 28px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>
        <div style={{ position: "absolute", left: 26, top: -17, width: 112, height: 32, transform: "rotate(-5deg)", backgroundColor: "rgba(212,255,186,0.88)", boxShadow: "0 2px 5px rgba(0,0,0,0.18)" }} />
        <span>Leggi la caption</span>
        <svg width={48} height={62} viewBox="0 0 54 70" style={{ transform: `translateY(${bob * 0.6}px)` }}>
          <path d="M28 6 C 25 22, 29 38, 27 58 M9 40 C 16 46, 22 53, 27 61 C 32 52, 39 45, 46 38" fill="none" stroke={KIT.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};
/** prima si guarda a sinistra (la destra va in ombra), poi a destra, poi tutte e due con la parola finale e il cartellino */
const duoFocus = (f: number) => -soft(f, 14) + 2 * soft(f, 128) - soft(f, 232);        // 0 → -1 → 1 → 0
/* audio del reel (Ross 31/12: «devi mettere audio del respiro»): il respiro VERO di ogni spezzone, in sincrono con la sua striscia;
   si sente il lato illuminato (l'altro resta appena sotto), tutti e due nel finale. Nessun suono aggiunto. */
const duoVol = (f: number, side: 1 | -1, cut: number) => (1 - 0.88 * c01(side * duoFocus(f))) * interpolate(f, [0, 6, DUO.FRAMES - 12, DUO.FRAMES - 1], [0, 1, 1, 0], CL) * interpolate(f, [cut - 6, cut, cut + 6], [1, 0, 1], CL);
export const DuoCaption: React.FC = () => {
  const f = useCurrentFrame();
  const focus = duoFocus(f);
  return (
    <Duo f={f} left={L_SEG} right={R_SEG} focus={focus}>
      {L_SEG.map((g, i) => (
        <Sequence key={"l" + i} from={g.a} durationInFrames={g.b - g.a} layout="none"><Audio src={staticFile("respiro/calmo_lc.m4a")} startFrom={g.from} volume={(fr) => duoVol(fr + g.a, 1, L_SEG[1].a)} /></Sequence>
      ))}
      {R_SEG.map((g, i) => (
        <Sequence key={"r" + i} from={g.a} durationInFrames={g.b - g.a} layout="none"><Audio src={staticFile("respiro/fiatone_lc.m4a")} startFrom={g.from} volume={(fr) => duoVol(fr + g.a, -1, R_SEG[1].a)} /></Sequence>
      ))}
      <Title f={f} />
      <Word f={f} at={24} until={228} side="l" y={R1} t="dal naso" />
      <Word f={f} at={58} until={228} side="l" y={R2} t="corsa lenta" kind="green" />
      <Word f={f} at={138} until={228} side="r" y={R1} t="bocca aperta" kind="ink" />
      <Word f={f} at={170} until={228} side="r" y={R2} t="fiatone" kind="ink" />
      <Word f={f} at={238} side="l" y={R1 + 40} t="ti rigenera" size={76} />
      <Word f={f} at={246} side="r" y={R1 + 40} t="ti distrugge" kind="ink" size={76} />
      <LcTag f={f} at={258} />
    </Duo>
  );
};
export const DuoCover: React.FC = () => (
  <Duo f={40} left={[{ a: 0, b: 400, from: 80 }]} right={[{ a: 0, b: 400, from: 30 }]} focus={0}>
    <Title f={24} />
    <Word f={200} at={0} side="l" y={R1 + 40} t="ti rigenera" size={76} />
    <Word f={200} at={0} side="r" y={R1 + 40} t="ti distrugge" kind="ink" size={76} />
    <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: 385, top: 1486, width: 240 }} />
  </Duo>
);

/* =====================  V1 · versione breve: apertura divisa, poi l'autoscatto a tutto schermo  ===================== */
const A = T.A, TALK = T.talk, CTA = T.ctaAt;
const BACK = A(113.11), CALM = A(116.37);            // lo schermo diviso torna su «siamo con il fiatone» / «una bella corsa»
type K = { a: number; b: number; t: string; t2?: [number, string]; kind: "mint" | "green" | "ink"; size?: number; n?: string };
const KEYS: K[] = [
  { a: A(1.96), b: A(5.45), t: "3 motivi", kind: "mint", size: 110 }, { a: A(5.64), b: A(7.5) - 2, t: "a casa distrutto", kind: "ink" },
  { a: A(9.86), b: A(12.3), t: "non sai correre bene", kind: "mint", size: 76, n: "1" },
  { a: A(29.2), b: A(31.25), t: "massacrato", kind: "ink", size: 110 }, { a: A(31.6), b: A(33.6), t: "fatto bene", kind: "mint", size: 110 },
  { a: A(34.54), b: A(36.5), t: "farti bene", kind: "mint" }, { a: A(36.66), b: A(38.3) - 2, t: "non distrutto", kind: "ink" },
  { a: A(41.78), b: A(44.3), t: "un corpo da corsa", kind: "mint", size: 76, n: "2" },
  { a: A(46.12), b: A(50.2), t: "i piedi", kind: "mint", size: 120 },
  { a: A(50.38), b: A(53.6), t: "cura", t2: [A(52.2), "cura · allenamento"], kind: "ink", size: 80 }, { a: A(53.78), b: A(55.1) - 2, t: "manutenzione", kind: "ink", size: 80 },
  { a: A(56.6), b: A(58.6), t: "piedi poco elastici", kind: "green", size: 80 }, { a: A(58.7), b: A(60.0), t: "poco mobili, poco forti", kind: "green", size: 76 },
  { a: A(76.9), b: A(78.5), t: "senza farsi male", kind: "mint" },
  { a: A(85.5), b: A(89.7), t: "non sapersi allenare", kind: "mint", size: 76, n: "3" },
];
const Key: React.FC<{ f: number }> = ({ f }) => {
  const it = KEYS.find((x) => f >= x.a && f <= x.b);
  if (!it) return null;
  const size = it.size ?? 92, txt = it.t2 && f >= it.t2[0] ? it.t2[1] : it.t;
  const e = sp(f, it.a, 10, 170, 0.6), o = interpolate(f, [it.b - 4, it.b], [1, 0], CL);
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: 1392 - Math.max(0, size - 92), display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: o * c01(e * 2) }}>
      {it.n ? <div style={{ width: 104, height: 104, borderRadius: 52, background: KIT.mint, border: "5px solid #fff", boxSizing: "border-box", ...big(84, KIT.deep), textAlign: "center", lineHeight: "88px", flex: "0 0 auto", transform: `scale(${1.6 - 0.6 * e}) rotate(${(1 - e) * -20}deg)`, boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }}>{it.n}</div> : null}
      {it.kind === "ink" ? <Tag size={size} rot={-1.5} k={0.75 + 0.25 * e}>{txt}</Tag> : <Box size={size} green={it.kind === "green"} k={0.75 + 0.25 * e}>{txt}</Box>}
    </div>
  );
};
const H_L: Seg[] = [{ a: 0, b: TALK, from: 6 }], H_R: Seg[] = [{ a: 0, b: TALK, from: 30 }];
const B_L: Seg[] = [{ a: BACK, b: CALM, from: 150 }, { a: CALM, b: T.frames, from: 9 }];
const B_R: Seg[] = [{ a: BACK, b: CALM, from: 30 }, { a: CALM, b: T.frames, from: 27 }];
const Cta: React.FC<{ f: number }> = ({ f }) => {
  const l = (f - CTA) * T.ctaK;
  if (l < 0) return null;
  const up = interpolate(l, [0, 22], [0, 1], { ...CL, easing: Easing.bezier(0.3, 0, 0.12, 1) });
  const tap = l > 150 ? 1 - 0.06 * Math.max(0, 1 - Math.abs(l - 156) / 6) : 1;
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - up) * 1920}px)`, boxShadow: "0 -30px 60px rgba(0,0,0,0.6)" }}>
      <DarkBg />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 330, textAlign: "center" }}>
        <div style={{ display: "inline-block", ...rise(sp(l, 16)) }}><Hand size={76} color={KIT.mint} rot={-3}>e tu?</Hand></div>
        <div style={{ ...big(128, "#fff"), marginTop: 26, ...rise(sp(l, 24)) }}>vuoi tornare a casa</div>
        <div style={{ marginTop: 8, ...rise(sp(l, 34), 0) }}><Box size={150} k={0.7 + 0.3 * sp(l, 34)}>rigenerato?</Box></div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 22, marginTop: 110, ...rise(sp(l, 58)) }}>
          <div style={{ fontFamily: SAIRA, fontWeight: 700, fontSize: 104, lineHeight: 1, color: "#fff" }}>Commenta</div>
          <Box size={118} rot={-2} k={(0.7 + 0.3 * sp(l, 64)) * tap}>percorso</Box>
        </div>
        <div style={{ marginTop: 46, fontFamily: BARLOW, fontStyle: "italic", fontWeight: 600, fontSize: 64, lineHeight: "78px", color: "#fff", ...rise(sp(l, 80)) }}>
          <div>ti mandiamo tutte le info sul</div>
          <div style={{ color: KIT.mint }}>coaching personalizzato</div>
        </div>
      </div>
      <Img src={staticFile("avvento/logo-bianco.png")} style={{ position: "absolute", left: 370, top: 1330, width: 340, opacity: c01(sp(l, 96) * 2) }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1520, textAlign: "center", fontFamily: BARLOW, fontWeight: 600, fontSize: 64, color: KIT.mint, opacity: c01(sp(l, 104) * 2) }}>@correrenaturale</div>
    </AbsoluteFill>
  );
};
export const TreSplit: React.FC = () => {
  const f = useCurrentFrame();
  const back = f >= BACK;
  return (
    <AbsoluteFill style={{ background: KIT.deep }}>
      {f >= TALK && !back ? (
        <>
          <Sequence from={TALK} layout="none"><OffthreadVideo src={staticFile(T.video)} muted style={{ width: 1080, height: 1920 }} /></Sequence>
          <div style={{ position: "absolute", left: 0, top: 1300, width: 1080, height: 620, background: "linear-gradient(180deg, rgba(10,26,5,0) 0%, rgba(10,26,5,0.45) 40%, rgba(10,26,5,0.9) 100%)" }} />
          <Key f={f} />
        </>
      ) : null}
      {/* apertura: lo schermo diviso in due, poi stacco netto sul video */}
      {f < TALK ? (
        <Duo f={f} left={H_L} right={H_R} focus={0}>
          <Title f={f} top={1230} />
          <Word f={f} at={14} side="l" y={R1 + 40} t="ti rigenera" size={76} />
          <Word f={f} at={28} side="r" y={R1 + 40} t="ti distrugge" kind="ink" size={76} />
        </Duo>
      ) : null}
      {/* lo schermo diviso torna: prima il fiatone (a destra), poi la corsa lenta (a sinistra) */}
      {back ? (
        <Duo f={f} left={B_L} right={B_R} focus={f < CALM ? 1 : 1 - 2 * soft(f, CALM)}>
          {f < CALM ? (
            <div style={{ position: "absolute", left: 0, width: 1010, top: 1150, textAlign: "center" }}>
              <div style={{ display: "inline-block", ...rise(sp(f, BACK + 2)) }}><Hand size={80} color={KIT.mint} rot={-3}>siamo con il…</Hand></div>
              <div style={{ ...big(200, "#fff"), textShadow: SHADOW, marginTop: 6, opacity: c01(sp(f, A(113.74)) * 2), transform: `scale(${1.4 - 0.4 * sp(f, A(113.74), 9, 170, 0.7)})` }}>fiatone</div>
            </div>
          ) : (
            <div style={{ position: "absolute", left: 0, width: 1010, top: 1140, textAlign: "center" }}>
              <div style={{ display: "inline-block", ...rise(sp(f, CALM + 2)) }}><Hand size={72} color={KIT.mint} rot={-3}>invece di goderci…</Hand></div>
              <div style={{ ...big(116, "#fff"), textShadow: SHADOW, marginTop: 6, ...rise(sp(f, A(116.52))) }}>una bella corsa</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 18 }}>
                {([["lenta", 119.12, false], ["che rigenera", 120.7, true], ["aerobica", 122.94, false]] as [string, number, boolean][]).map(([t, at, g], i) => (
                  <span key={i} style={{ opacity: c01(sp(f, A(at)) * 2) }}><Box size={70} green={g} rot={i % 2 ? 1.5 : -1.5} k={0.7 + 0.3 * sp(f, A(at), 10, 170, 0.6)}>{t}</Box></span>
                ))}
              </div>
            </div>
          )}
        </Duo>
      ) : null}
      {f >= TALK + 4 ? <Subs f={f} T={T} /> : null}
      <Cta f={f} />
      <Sequence from={0} durationInFrames={TALK} layout="none"><Audio src={staticFile("respiro/fiatone.m4a")} volume={(fr) => interpolate(fr, [0, 8, TALK - 8, TALK], [0, 1, 1, 0], CL)} /></Sequence>
      <Sequence from={TALK} layout="none"><Audio src={staticFile(T.voice)} volume={(fr) => interpolate(fr, [CTA - TALK - 10, CTA - TALK + 6], [1, 0], CL)} /></Sequence>
    </AbsoluteFill>
  );
};
