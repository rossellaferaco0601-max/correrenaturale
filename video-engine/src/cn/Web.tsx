import React from "react";
import { Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadHand } from "@remotion/google-fonts/NothingYouCouldDo";
import type { WebCfg, WebRect } from "./types";
import { BRAND } from "./types";
import { CREAM, INK } from "./Elements11";
import type { P } from "./Elements11";
import { KIT } from "./Elements57";

/* Reel «a pannello» (serie W, 17/12): il sorgente è un webinar ORIZZONTALE fatto di slide, con Daniele in un riquadro piccolo in un angolo.
   Ritagliarlo in verticale non ha senso (o si vede la slide o si vede lui), quindi il reel si impagina da capo su fondo verde:
   · in alto il PANNELLO con la parte di slide di cui si sta parlando (`views`: riquadri del sorgente, con passaggi morbidi tra uno e l'altro
     e un avvicinamento lentissimo, così la slide non è mai ferma);
   · sotto la FINESTRA con Daniele (il suo riquadro ingrandito; sugli stacchi interni alterna due grandezze, come un cambio di inquadratura);
   · sotto ancora i sottotitoli; il volto non è mai coperto perché niente passa nella finestra.
   Il master (scripts/w_master.py) è il sorgente orizzontale tagliato e basta: qui lo si usa due volte, una per il pannello e una per la finestra. */
loadSaira("normal", { weights: ["700", "900"], subsets: ["latin"] });
loadHand("normal", { weights: ["400"], subsets: ["latin"] });
const SAIRA = "'Saira Condensed', sans-serif";
const HAND = "'Nothing You Could Do', cursive";
const SERIF = "'Instrument Serif', serif";
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EX = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.45, 0, 0.15, 1);

/** zona del pannello (x, larghezza, alto, altezza) e finestra di Daniele (lato, alto) */
export const WEB = { zx: 40, zw: 1000, zy: 215, zh: 730, win: 440, wy: 962 };
export const webPanel = (r: WebRect, zone?: [number, number]) => {
  const zy = zone?.[0] ?? WEB.zy, zh = (zone?.[1] ?? WEB.zy + WEB.zh) - zy, s = Math.min(WEB.zw / r[2], zh / r[3]), w = r[2] * s, h = r[3] * s;
  return { x: 540 - w / 2, y: zy + (zh - h) / 2, w, h, s };
};

/* comandi del lettore video che nel sorgente compaiono in alto a destra (analisi della corsa): da x 1260 fino a y 215 */
const CTRL = [1260, 215];
/** etichetta PRIMA/DOPO nell'angolo in alto a destra del pannello: copre i comandi del lettore quando il ritaglio li include */
const WBadge: React.FC<{ text: string; left: number; bottom: number; w: number }> = ({ text, left, bottom, w }) => {
  const x = Math.min(Math.max(left, 0), w - 236), h = Math.max(bottom, 88), dopo = /dopo/i.test(text);
  return (
    <div style={{ position: "absolute", left: x - 2, top: -2, width: w - x + 4, height: h + 2, borderBottomLeftRadius: 30, background: dopo ? "#3E7A22" : "#A63F26", boxShadow: "0 0 0 4px rgba(244,241,229,0.92)", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 4 }}>
      <span style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: 60, letterSpacing: 3, color: dopo ? "#C9F24B" : "#F4F1E5", textTransform: "uppercase", lineHeight: 1 }}>{text}</span>
    </div>
  );
};

/** riquadro lime sulla parte nominata (W64-W65): scivola da una parte all'altra, il resto del pannello si scurisce */
const WSpot: React.FC<{ spots: NonNullable<WebCfg["spots"]>; dr: WebRect; s2: number }> = ({ spots, dr, s2 }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig();
  let ci = -1; spots.forEach((v, i) => { if (frame >= Math.round(v.at * fps)) ci = i; });
  if (ci < 0) return null;
  const cur = spots[ci], prev = ci > 0 ? spots[ci - 1] : null, a = Math.round(cur.at * fps);
  let r: WebRect, op: number;
  if (cur.rect && prev?.rect) { const k = interpolate(frame, [a, a + Math.round((cur.move ?? 0.4) * fps)], [0, 1], { ...CL, easing: IO }); r = prev.rect.map((p, j) => p + (cur.rect![j] - p) * k) as WebRect; op = 1; }
  else if (cur.rect) { r = cur.rect; op = interpolate(frame, [a, a + 8], [0, 1], CL); }
  else if (prev?.rect) { r = prev.rect; op = interpolate(frame, [a, a + 8], [1, 0], CL); }
  else return null;
  if (op <= 0) return null;
  const pulse = 0.5 + 0.5 * Math.sin((frame - a) / 6);
  return (
    <div style={{ position: "absolute", left: (r[0] - dr[0]) * s2, top: (r[1] - dr[1]) * s2, width: r[2] * s2, height: r[3] * s2, borderRadius: 22, border: `6px solid ${BRAND.lime}`, opacity: op,
      boxShadow: `0 0 0 3000px rgba(6,18,3,${(0.55 * op).toFixed(3)}), 0 0 ${(18 + 10 * pulse).toFixed(1)}px rgba(201,242,75,0.55), inset 0 0 18px rgba(201,242,75,0.35)` }} />
  );
};

export const WebStage: React.FC<{ master: string; web: WebCfg; total: number; fade: number; cuts: number[]; grade?: string; video: boolean }> = ({ master, web, total, fade, cuts, grade, video }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig();
  const volume = interpolate(frame, [total - fade, total], [1, 0], CL);
  const vs = web.views; let ci = -1; vs.forEach((v, i) => { if (frame >= Math.round(v.at * fps)) ci = i; });
  let rect: WebRect | null = null, inK = 1, drift = 0;
  if (ci >= 0 && vs[ci].rect) {
    const cur = vs[ci], a = Math.round(cur.at * fps), prev = ci > 0 && vs[ci - 1].rect ? vs[ci - 1] : null, end = ci < vs.length - 1 ? Math.round(vs[ci + 1].at * fps) : total;
    if (prev) { const mv = Math.round((cur.move ?? 0.7) * fps), k = mv > 0 ? interpolate(frame, [a, a + mv], [0, 1], cur.lin ? CL : { ...CL, easing: IO }) : 1; rect = prev.rect!.map((p, j) => p + (cur.rect![j] - p) * k) as WebRect; }
    else { rect = cur.rect!; inK = interpolate(frame, [a, a + 14], [0, 1], { ...CL, easing: EX }); }
    drift = interpolate(frame, [a, end], [0, 1], CL);
  }
  const pip = (web.pips ?? []).reduce((b, x) => (frame >= Math.round(x.at * fps) ? x.box : b), web.pip);
  const punch = (cuts.filter((c) => frame >= c).length - 1) % 2 ? 1.1 : 1, ws = WEB.win / pip[2];
  let panel: React.ReactNode = null;
  const badge = ci >= 0 && vs[ci].rect ? (vs[ci].badge ?? web.badge) : undefined;
  if (rect && video) {
    const b = webPanel(rect, web.zone), z = 1 - 0.035 * drift, dr: WebRect = [rect[0] + (rect[2] * (1 - z)) / 2, rect[1] + (rect[3] * (1 - z)) / 2, rect[2] * z, rect[3] * z], s2 = b.w / dr[2];
    panel = (
      <div style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 34, overflow: "hidden", boxShadow: "0 0 0 4px rgba(244,241,229,0.92), 0 26px 60px rgba(0,0,0,0.5)", transform: `translateY(${((1 - inK) * 54).toFixed(1)}px) scale(${(0.96 + 0.04 * inK).toFixed(4)})` }}>
        {web.still
          ? <Img src={staticFile(web.still.src)} style={{ position: "absolute", left: -dr[0] * s2, top: -dr[1] * s2, width: web.still.w * s2, height: web.still.h * s2, maxWidth: "none" }} />
          : <OffthreadVideo muted src={staticFile(master)} style={{ position: "absolute", left: -dr[0] * s2, top: -dr[1] * s2, width: 1920 * s2, height: 1080 * s2, maxWidth: "none" }} />}
        {web.spots ? <WSpot spots={web.spots} dr={dr} s2={s2} /> : null}
        {badge ? <WBadge text={badge} left={(CTRL[0] - dr[0]) * s2} bottom={(CTRL[1] - dr[1]) * s2} w={b.w} /> : null}
      </div>
    );
  }
  return (
    <>
      {/* fondo: verde profondo del brand con una grana di carta appena accennata */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 70% at 50% 30%, #2E5B1D 0%, #1B3F0E 52%, #0E2406 100%)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", mixBlendMode: "overlay", opacity: 0.22 }} />
      {panel}
      {video ? (
        <div style={{ position: "absolute", left: 540 - WEB.win / 2, top: WEB.wy, width: WEB.win, height: WEB.win, borderRadius: 64, overflow: "hidden", boxShadow: "0 0 0 8px #F4F1E5, 0 0 0 12px rgba(24,60,9,0.9), 0 28px 54px rgba(0,0,0,0.55)" }}>
          <OffthreadVideo volume={volume} src={staticFile(master)} style={{ position: "absolute", left: -pip[0] * ws, top: -pip[1] * ws, width: 1920 * ws, height: 1080 * ws, maxWidth: "none", filter: grade, transform: `scale(${punch})`, transformOrigin: `${((pip[0] + pip[2] / 2) * ws).toFixed(1)}px ${((pip[1] + pip[3] * 0.36) * ws).toFixed(1)}px` }} />
        </div>
      ) : null}
    </>
  );
};

/* ───────────── grafiche della zona del pannello (`eweb`) ───────────── */
const sairaFit = (t: string, w: number, max: number) => Math.min(max, Math.floor(w / (0.5 * Math.max(1, t.length))));

/** titolo d'apertura: cartoncino di carta nella zona del pannello, leggibile dal fotogramma 0; esce negli ultimi 8 fotogrammi (sullo stacco entra la slide) */
const WTitle: React.FC<P<"eweb"> & { local: number; durF: number }> = ({ el, local, durF }) => {
  const lines = el.lines ?? [], all = el.box ? [...lines, el.box] : lines, fs = Math.min(...all.map((l) => sairaFit(l, 800, el.max ?? 150)));
  const set = interpolate(local, [0, 16], [1.03, 1], { ...CL, easing: EX }), out = interpolate(local, [durF - 8, durF], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) });
  const ak = interpolate(local, [8, 26], [0, 1], CL);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: WEB.zy, height: WEB.zh, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "relative", width: 940, transform: `rotate(-1.4deg) scale(${set.toFixed(4)}) translateY(${(-out * 70).toFixed(1)}px)`, opacity: 1 - out, backgroundColor: KIT.paper, backgroundImage: `url(${staticFile("cn/brand/carta.jpg")})`, backgroundSize: "cover", borderRadius: 14, boxShadow: "0 4px 0 rgba(24,31,34,0.14), 0 30px 60px rgba(0,0,0,0.5)", padding: "44px 40px 56px", textAlign: "center" }}>
        <div style={{ position: "absolute", left: "50%", top: -24, width: 190, height: 48, marginLeft: -95, transform: "rotate(2.4deg)", backgroundColor: "rgba(212,255,186,0.9)", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }} />
        {el.kicker ? (
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 16, height: 84, marginBottom: 14 }}>
            <div style={{ fontFamily: HAND, fontSize: 66, lineHeight: 1.1, color: KIT.green, WebkitTextStroke: `1.6px ${KIT.green}`, transform: "rotate(-2.5deg)", whiteSpace: "nowrap" }}>{el.kicker}</div>
            <svg width={110} height={70} viewBox="0 0 110 70" style={{ overflow: "visible", marginBottom: -22 }}>
              <path d="M4 12 C 40 2, 78 14, 92 50" fill="none" stroke={KIT.ink} strokeWidth={5} strokeLinecap="round" strokeDasharray={120} strokeDashoffset={120 * (1 - Math.min(1, ak * 1.4))} />
              <path d="M72 44 L 93 54 L 100 30" fill="none" stroke={KIT.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - Math.max(0, Math.min(1, (ak - 0.6) * 2.5)))} />
            </svg>
          </div>
        ) : null}
        {lines.map((l, i) => <div key={i} style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.04, color: KIT.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{l}</div>)}
        {el.box ? (
          <div style={{ display: "inline-block", position: "relative", marginTop: 12, padding: `0 ${Math.round(fs * 0.16)}px`, fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.12, textTransform: "uppercase", whiteSpace: "nowrap" }}>
            <span style={{ position: "absolute", inset: "4% 0 2% 0", backgroundColor: KIT.green, transform: "rotate(-1deg)" }} />
            <span style={{ position: "relative", color: "#fff" }}>{el.box}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** passo di un elenco: numero e nome sopra il pannello, avanzamento sotto (il tratto del passo in corso si riempie per tutta la sua durata) */
const WStep: React.FC<P<"eweb"> & { local: number; durF: number }> = ({ el, local, durF }) => {
  const n = el.n ?? 1, of = el.of ?? 3, y = el.y ?? 236, y2 = el.y2 ?? 852;
  const bk = interpolate(local, [0, 10], [0, 1], { ...CL, easing: Easing.out(Easing.back(1.8)) }), tk = interpolate(local, [2, 16], [0, 1], { ...CL, easing: EX }), out = interpolate(local, [durF - 6, durF], [1, 0], CL);
  const fs = sairaFit(el.label ?? "", 760, 88), fill = interpolate(local, [0, durF], [0, 1], CL);
  return (
    <div style={{ opacity: out }}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: y, height: 108, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
        <div style={{ width: 104, height: 104, borderRadius: 52, backgroundColor: CREAM, color: KIT.deep, fontFamily: SAIRA, fontWeight: 900, fontSize: 78, lineHeight: "104px", textAlign: "center", transform: `scale(${(0.5 + 0.5 * bk).toFixed(3)})`, boxShadow: "0 10px 22px rgba(0,0,0,0.35)" }}>{n}</div>
        <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1, color: CREAM, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, clipPath: `inset(-10% ${((1 - tk) * 100).toFixed(1)}% -10% 0)`, transform: `translateX(${((1 - tk) * -18).toFixed(1)}px)`, textShadow: "0 6px 18px rgba(0,0,0,0.35)" }}>{el.label}</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: y2, display: "flex", justifyContent: "center", gap: 18 }}>
        {Array.from({ length: of }).map((_, i) => (
          <div key={i} style={{ position: "relative", width: 210, height: 12, borderRadius: 6, backgroundColor: "rgba(244,241,229,0.22)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(i < n - 1 ? 100 : i === n - 1 ? fill * 100 : 0).toFixed(1)}%`, backgroundColor: CREAM, borderRadius: 6 }} />
          </div>
        ))}
      </div>
    </div>
  );
};

/** parola chiave: riga piccola in corsivo (e una seconda, quando viene detta), al posto della parola un riquadro tratteggiato che aspetta;
 *  la parola gigante in lime entra quando viene detta, poi la nota e le voci dell'elenco una alla volta (con `cross` vengono barrate).
 *  Agganci (`cues`/`onAt`), nell'ordine: seconda riga (se c'è), parola, nota (se c'è), voci. */
const WKey: React.FC<P<"eweb"> & { local: number; durF: number }> = ({ el, local, durF }) => {
  const { fps } = useVideoConfig(), on = (i: number, def: number) => Math.round((el.onAt?.[i] ?? def) * fps);
  const big = el.big ?? "", fs = sairaFit(big, 900, el.max ?? 300), items = el.items ?? [];
  const i2 = el.small2 ? 0 : -1, iB = i2 + 1, iN = el.note ? iB + 1 : -1, iI = Math.max(iB, iN) + 1;
  const sk = interpolate(local, [0, 12], [0, 1], { ...CL, easing: EX }), bl = local - on(iB, 0.8), bk = interpolate(bl, [0, 12], [0, 1], { ...CL, easing: EX }), out = interpolate(local, [durF - 6, durF], [1, 0], CL);
  const s2 = el.small2 ? interpolate(local - on(i2, 1), [0, 10], [0, 1], { ...CL, easing: EX }) : 0, wait = interpolate(local, [6, 16], [0, 1], CL) * (bl < 0 ? 1 : 0), pulse = 0.5 + 0.5 * Math.sin(local / 5);
  const serif = (size: number): React.CSSProperties => ({ fontFamily: SERIF, fontStyle: "italic", fontSize: size, lineHeight: 1.12, color: CREAM, whiteSpace: "nowrap" });
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: WEB.zy, height: WEB.zh, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: out }}>
      <div style={{ ...serif(76), transform: `translateY(${((1 - sk) * 26).toFixed(1)}px)` }}>{el.small}</div>
      {el.small2 ? <div style={{ ...serif(76), opacity: local < on(i2, 1) ? 0 : 1, transform: `translateY(${((1 - s2) * 20).toFixed(1)}px)` }}>{el.small2}</div> : null}
      <div style={{ position: "relative", marginTop: 10 }}>
        <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1.02, color: BRAND.lime, textTransform: "uppercase", whiteSpace: "nowrap", opacity: bl < 0 ? 0 : 1, transform: `scale(${(1.22 - 0.22 * bk).toFixed(4)})`, filter: bk < 1 ? `blur(${((1 - bk) * 10).toFixed(1)}px)` : undefined, textShadow: "0 10px 34px rgba(0,0,0,0.45)" }}>{big}</div>
        {wait > 0 ? <div style={{ position: "absolute", inset: "12% -3% 10% -3%", borderRadius: 26, border: `6px dashed rgba(244,241,229,${(0.4 + 0.3 * pulse).toFixed(3)})`, opacity: wait, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SAIRA, fontWeight: 900, fontSize: fs * 0.62, color: `rgba(244,241,229,${(0.45 + 0.3 * pulse).toFixed(3)})` }}>?</div> : null}
      </div>
      {el.note ? <div style={{ ...serif(68), marginTop: 18, opacity: local < on(iN, 1.6) ? 0 : 1, transform: `translateY(${((1 - interpolate(local - on(iN, 1.6), [0, 10], [0, 1], { ...CL, easing: EX })) * 20).toFixed(1)}px)` }}>{el.note}</div> : null}
      {items.length ? (
        <div style={{ marginTop: el.note ? 8 : 26, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          {items.map((t, i) => {
            const l = local - on(iI + i, 2 + i * 0.6), k = interpolate(l, [0, 9], [0, 1], { ...CL, easing: EX }), x = interpolate(l, [7, 17], [0, 1], { ...CL, easing: IO });
            return (
              <div key={i} style={{ position: "relative", fontFamily: SAIRA, fontWeight: 700, fontSize: 74, lineHeight: 1.08, color: CREAM, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, opacity: l < 0 ? 0 : el.cross ? 1 - 0.2 * x : 1, transform: `translateY(${((1 - k) * 22).toFixed(1)}px)` }}>
                {t}
                {el.cross ? <div style={{ position: "absolute", left: "-4%", top: "52%", height: 5, width: `${(x * 108).toFixed(1)}%`, backgroundColor: CREAM, borderRadius: 4, transform: "rotate(-2deg)", transformOrigin: "0 50%" }} /> : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

/** frasi a righe (tipografia cinetica nella zona del pannello): ogni riga entra quando viene detta (un aggancio per riga) e resta.
 *  Stili: `serif` = corsivo piccolo d'accompagnamento · `mid` = maiuscolo medio · `big` = maiuscolo grande · `lime` = la parola chiave ·
 *  `pair` = «NOME|corsivo» sulla stessa riga. Con `x` la riga viene barrata dopo essere entrata. Le righe non ancora dette occupano già
 *  il loro posto: niente si sposta quando arriva la successiva. */
const WLines: React.FC<P<"eweb"> & { local: number; durF: number }> = ({ el, local, durF }) => {
  const { fps } = useVideoConfig(), rows = el.rows ?? [], out = interpolate(local, [durF - 6, durF], [1, 0], CL);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: WEB.zy, height: WEB.zh, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: el.gap ?? 14, opacity: out }}>
      {rows.map((r, i) => {
        const l = local - Math.round((el.onAt?.[i] ?? i * 0.8) * fps), k = interpolate(l, [0, 11], [0, 1], { ...CL, easing: EX }), st = r.s ?? "big", x = r.x ? interpolate(l, [8, 18], [0, 1], { ...CL, easing: IO }) : 0;
        const [a, b2] = r.t.split("|");
        const fs = st === "serif" ? 76 : st === "mid" ? sairaFit(r.t, 900, 96) : st === "pair" ? Math.min(128, sairaFit(a, 520, 128)) : sairaFit(r.t, 900, st === "lime" ? el.max ?? 230 : el.max ?? 170);
        const base: React.CSSProperties = st === "serif" ? { fontFamily: SERIF, fontStyle: "italic", fontSize: fs, lineHeight: 1.12, color: CREAM } : { fontFamily: SAIRA, fontWeight: st === "mid" ? 700 : 900, fontSize: fs, lineHeight: 1.02, color: st === "lime" ? BRAND.lime : CREAM, textTransform: "uppercase", letterSpacing: st === "mid" ? 1 : 0, textShadow: "0 8px 28px rgba(0,0,0,0.4)" };
        return (
          <div key={i} style={{ position: "relative", whiteSpace: "nowrap", opacity: l < 0 ? 0 : 1 - 0.25 * x, ...(st === "serif" ? { transform: `translateY(${((1 - k) * 22).toFixed(1)}px)` } : { clipPath: `inset(${((1 - k) * 100).toFixed(1)}% 0 -12% 0)`, transform: `translateY(${((1 - k) * 34).toFixed(1)}px)${st === "lime" ? ` scale(${(1.08 - 0.08 * k).toFixed(4)})` : ""}` }) }}>
            {st === "pair" ? (
              <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
                <span style={{ ...base }}>{a}</span>
                <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: Math.round(fs * 0.74), color: CREAM }}>{b2}</span>
              </div>
            ) : <div style={base}>{r.t}</div>}
            {r.x ? <div style={{ position: "absolute", left: "-3%", top: "50%", height: Math.max(5, Math.round(fs * 0.06)), width: `${(x * 106).toFixed(1)}%`, backgroundColor: CREAM, borderRadius: 4, transform: "rotate(-1.6deg)", transformOrigin: "0 50%" }} /> : null}
          </div>
        );
      })}
    </div>
  );
};

/** etichetta sopra il pannello (analisi di corsa, 18/12): il pannello col video sta più in basso (`web.zone`), nella fascia libera sopra
 *  (da `y`, alta `h`) c'è UNA parola alla volta, quella appena nominata (entra quando viene detta e resta fino alla successiva), con i
 *  pallini dell'elenco sotto. `items` = testi (un aggancio per testo); `last` = testo in lime (es. «DOPO»). */
const WTags: React.FC<P<"eweb"> & { local: number; durF: number }> = ({ el, start, local, durF }) => {
  const { fps } = useVideoConfig(), items = el.items ?? [], out = interpolate(local, [durF - 6, durF], [1, 0], CL), y = el.y ?? WEB.zy, h = el.h ?? 157;
  const at = items.map((_, i) => Math.round((el.onAt?.[i] ?? i * 0.8) * fps)); let cur = -1; at.forEach((a, i) => { if (local >= a) cur = i; });
  if (cur < 0) return null;
  const t = items[cur], l = local - at[cur], k = start === 0 && cur === 0 ? 1 : interpolate(l, [0, 10], [0, 1], { ...CL, easing: EX }), fs = sairaFit(t, 940, el.max ?? 104), lime = el.last !== undefined && t === el.last;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: out }}>
      <div style={{ fontFamily: SAIRA, fontWeight: 900, fontSize: fs, lineHeight: 1, color: lime ? BRAND.lime : CREAM, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 1, clipPath: `inset(-10% ${((1 - k) * 100).toFixed(1)}% -10% 0)`, transform: `translateX(${((1 - k) * -18).toFixed(1)}px)`, textShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>{t}</div>
      {items.length > 1 ? (
        <div style={{ display: "flex", gap: 14 }}>
          {items.map((_, i) => <div key={i} style={{ width: i === cur ? 46 : 16, height: 16, borderRadius: 8, backgroundColor: i <= cur ? (i === cur && lime ? BRAND.lime : CREAM) : "rgba(244,241,229,0.25)" }} />)}
        </div>
      ) : null}
    </div>
  );
};

export const EWeb: React.FC<P<"eweb">> = ({ el, start }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), local = frame - start, durF = Math.round(el.dur * fps);
  if (local < 0 || local >= durF) return null;
  if (el.v === "title") return <WTitle el={el} start={start} local={local} durF={durF} />;
  if (el.v === "step") return <WStep el={el} start={start} local={local} durF={durF} />;
  if (el.v === "lines") return <WLines el={el} start={start} local={local} durF={durF} />;
  if (el.v === "tags") return <WTags el={el} start={start} local={local} durF={durF} />;
  return <WKey el={el} start={start} local={local} durF={durF} />;
};
void INK;
