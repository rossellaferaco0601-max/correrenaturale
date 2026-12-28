import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, spring, staticFile, useCurrentFrame } from "remotion";
import { KIT } from "./Elements57";
import { Box, DarkBg, Hand, PaperBg, Tape } from "../avvento/Reel25";

/* Stories per rilanciare il reel Y2 «Il 2027 sta arrivando» e la guida «Il 2027, corriamolo bene» (Ross 28/12: «fai stories per
   rilanciare reel»). Quattro stories da 6 s, mute, grafica del brand kit; i testi vengono dalla guida (pag. 2 «Il problema dei buoni
   propositi», indice, manifesto). Zona sicura delle stories: niente sopra y 250 (barra del profilo) e niente sotto y 1570 (campo di
   risposta). Niente logo: nelle stories c'è già il nome del profilo. Sotto y 1570 e nelle zone vuote Ross può mettere gli adesivi di
   Instagram (sondaggio, link alla pagina della guida). */
const SAIRA = "'Saira Condensed', sans-serif", BARLOW = "'Barlow', sans-serif";
export const ST = { FRAMES: 180, FPS: 30 };
const sp = (f: number, at: number) => spring({ frame: f - at, fps: 30, config: { damping: 12, stiffness: 150, mass: 0.7 } });
const enter = (f: number, at: number, dy = 40): React.CSSProperties => { const k = sp(f, at); return { opacity: Math.min(1, k * 1.6), transform: `translateY(${(1 - k) * dy}px)` }; };
const big = (size: number, color: string): React.CSSProperties => ({ fontFamily: SAIRA, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, textTransform: "uppercase", whiteSpace: "nowrap" });
const SH = "0 3px 16px rgba(0,0,0,0.7)";

/** 1 · gancio, sullo stesso video del reel */
export const Story1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("flex/anno_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,36,8,0.82) 0px, rgba(14,36,8,0.7) 900px, rgba(0,0,0,0.15) 1300px, rgba(0,0,0,0.3) 1920px)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 290, textAlign: "center" }}>
        <div style={{ display: "inline-block", ...enter(f, 0, 0) }}><Hand size={64} color={KIT.mint}>ogni gennaio, la stessa scena</Hand></div>
        <div style={{ ...big(170, "#fff"), textShadow: SH, marginTop: 34 }}>Il 2027</div>
        <div style={{ ...big(140, "#fff"), textShadow: SH }}>sta arrivando.</div>
        <div style={{ marginTop: 46, fontFamily: BARLOW, fontWeight: 600, fontSize: 64, lineHeight: "84px", color: "#fff", textShadow: SH, whiteSpace: "nowrap" }}>
          <div style={enter(f, 24)}>Parti con tanto entusiasmo.</div>
          <div style={enter(f, 44)}>Ti dai obiettivi enormi.</div>
          <div style={enter(f, 64)}>Poi arriva febbraio…</div>
        </div>
        <div style={{ marginTop: 44, ...enter(f, 92, 0) }}><Box size={92} k={0.6 + 0.4 * sp(f, 92)}>e i buoni propositi?</Box></div>
      </div>
    </AbsoluteFill>
  );
};

/** 2 · il problema dei buoni propositi (pag. 2 della guida) */
const CARDS: [string, string][] = [["Troppo forte", "Corpo e testa non reggono."], ["Troppo presto", "Serve solo più tempo."], ["Solo motivazione", "Finisce. Resta l'abitudine."]];
export const Story2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <PaperBg f={f} word="metodo" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 280, textAlign: "center" }}>
        <div style={big(118, KIT.ink)}>Il problema dei</div>
        <div style={{ marginTop: 10 }}><Box size={118} green edge="rgba(255,255,255,0.95)">buoni propositi</Box></div>
      </div>
      {CARDS.map(([t, b], i) => (
        <div key={i} style={{ position: "absolute", left: 60, top: 610 + i * 236, width: 960, height: 206, borderRadius: 22, background: i === 1 ? KIT.green : KIT.deep, boxShadow: "0 12px 28px rgba(24,31,34,0.28)", ...enter(f, 18 + i * 22) }}>
          <div style={{ position: "absolute", left: 40, top: 18, ...big(92, KIT.mint) }}>{t}</div>
          <div style={{ position: "absolute", left: 40, top: 112, fontFamily: BARLOW, fontWeight: 600, fontSize: 64, lineHeight: "76px", color: "#fff", whiteSpace: "nowrap" }}>{b}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1338, textAlign: "center", ...enter(f, 96) }}>
        <div style={big(86, KIT.ink)}>Non ti manca la volontà.</div>
        <div style={{ marginTop: 14 }}><Box size={96} k={1 + 0.03 * Math.max(0, Math.sin(((f - 110) / 30) * Math.PI * 1.3)) * (f > 110 && f < 170 ? 1 : 0)}>ti manca un metodo.</Box></div>
      </div>
    </AbsoluteFill>
  );
};

/** 3 · «nuovo reel»: il reel gira dentro un cartoncino */
export const Story3: React.FC = () => {
  const f = useCurrentFrame();
  const k = sp(f, 14);
  return (
    <AbsoluteFill>
      <DarkBg />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 280, textAlign: "center" }}>
        <div style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * sp(f, 0)})` }}><Box size={96}>nuovo reel</Box></div>
        <div style={{ ...big(112, "#fff"), marginTop: 28 }}>4 cose da portarti</div>
        <div style={big(112, KIT.mint)}>nel 2027</div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 700 + (1 - k) * 80, width: 480, height: 853, opacity: Math.min(1, k * 1.6), transform: "rotate(-3deg)", borderRadius: 26, border: "8px solid #fff", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 22px 50px rgba(0,0,0,0.6)", background: "#000" }}>
        <OffthreadVideo src={staticFile("flex/y2_v3.mp4")} muted startFrom={110} style={{ width: 464, height: 825, display: "block" }} />
      </div>
      <div style={{ position: "absolute", left: 590, top: 880, width: 440, ...enter(f, 50) }}>
        <Hand size={76} color="#fff" rot={-3}>guardalo</Hand>
        <Hand size={76} color="#fff" rot={-3}>e commenta</Hand>
        <div style={{ marginTop: 26 }}><Box size={120} rot={-3} k={1 + 0.04 * Math.max(0, Math.sin(((f - 70) / 30) * Math.PI * 1.3)) * (f > 70 && f < 170 ? 1 : 0)}>guida</Box></div>
        <svg width={220} height={170} viewBox="0 0 220 170" style={{ marginTop: 34, marginLeft: 10, overflow: "visible" }}>
          <path d="M200 12 C 150 110, 90 140, 22 132 M22 132 L 62 104 M22 132 L 58 162" fill="none" stroke={KIT.mint} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, (f - 64) / 16))} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/** 4 · la guida: copertina grande, che cosa c'è dentro, come averla */
const INSIDE = ["3 percorsi", "5 errori", "Il primo mese", "Il manifesto"];
export const Story4: React.FC = () => {
  const f = useCurrentFrame();
  const k = sp(f, 12);
  return (
    <AbsoluteFill>
      <DarkBg />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 280, textAlign: "center" }}>
        <div style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * sp(f, 0)})` }}><Box size={84}>guida gratuita</Box></div>
        <div style={{ ...big(124, "#fff"), marginTop: 26 }}>Il 2027,</div>
        <div style={big(124, "#fff")}>corriamolo bene.</div>
      </div>
      <Img src={staticFile("cn/guide/guida2027.jpg")} style={{ position: "absolute", left: 60, top: 716 + (1 - k) * 80, width: 430, height: 608, opacity: Math.min(1, k * 1.6), borderRadius: 12, border: "8px solid #fff", boxSizing: "border-box", transform: "rotate(-4deg)", boxShadow: "0 22px 50px rgba(0,0,0,0.6)" }} />
      <div style={{ position: "absolute", left: 540, top: 742 }}>
        <div style={{ marginBottom: 18 }}><Hand size={66} color={KIT.mint} rot={-2}>dentro trovi:</Hand></div>
        {INSIDE.map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, height: 118, ...enter(f, 34 + i * 14, 20) }}>
            <svg width={64} height={64} viewBox="0 0 70 70" style={{ flex: "0 0 auto", overflow: "visible" }}>
              <path d="M8 38 C 16 44, 22 52, 28 60 C 36 40, 48 22, 64 8" fill="none" stroke={KIT.mint} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, (f - 40 - i * 14) / 10))} />
            </svg>
            <div style={big(66, "#fff")}>{r}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 1396, width: 900, height: 150, borderRadius: 18, backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", boxShadow: "0 16px 36px rgba(0,0,0,0.5)", transform: "rotate(-1deg)", ...enter(f, 100) }}>
        <Tape left={385} />
        <div style={{ position: "absolute", left: 0, width: 900, top: 30, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontFamily: SAIRA }}>
          <div style={{ fontWeight: 700, fontSize: 76, lineHeight: "90px", color: KIT.ink }}>Scrivici</div>
          <Box size={80} green rot={0} k={1 + 0.04 * Math.max(0, Math.sin(((f - 118) / 30) * Math.PI * 1.3)) * (f > 118 && f < 170 ? 1 : 0)}>guida</Box>
          <div style={{ fontWeight: 700, fontSize: 76, lineHeight: "90px", color: KIT.ink }}>in direct</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
