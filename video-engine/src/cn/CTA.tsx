import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { H } from "./types";
import { BRAND, W } from "./types";
import type { CTA as CTAT } from "./types";

const FONT = "Blinker, sans-serif";

/** Ingresso fluido del pannello (Ross 15/12: «l'ingresso della CTA non è mai fluido, sempre a scatti»). Il pannello è un foglio con gli
 *  angoli alti arrotondati che sale in `rise` fotogrammi con partenza dolce e arrivo lungo; il bordo ha la SFOCATURA DI MOVIMENTO vera
 *  (quattordici copie del foglio alle posizioni attraversate nel mezzo fotogramma prima, con opacità a scala: dove il foglio corre il bordo
 *  sfuma, quando rallenta torna netto), così a 30 fps non si vedono i gradini. I contenuti stanno fermi nel fotogramma (non salgono con
 *  il foglio) ed entrano quando il foglio si è posato. Sotto, il video arretra e si sfoca (`ctaSettle` in CNReel). */
export const sheetUp = (f: number, rise: number) => interpolate(f, [0, rise], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.3, 0, 0.12, 1) });
const SHEET_R = 72, COPIES = 14, SHUTTER = 0.6;
const Sheet: React.FC<{ rise: number; children: React.ReactNode }> = ({ rise, children }) => {
  const frame = useCurrentFrame();
  const top = (f: number) => (1 - sheetUp(f, rise)) * (H + 40) - SHEET_R;   // a fine corsa gli angoli escono sopra il fotogramma
  const settled = frame >= rise + 1;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: BRAND.white }}>
      {settled ? <AbsoluteFill style={{ background: BRAND.green }} /> : Array.from({ length: COPIES }, (_, j) => {
        // j = 0: posizione di adesso (la più avanti, la più trasparente) … j = COPIES-1: posizione di mezzo fotogramma fa (piena)
        const y = top(frame - (SHUTTER * j) / (COPIES - 1));
        return <div key={j} style={{ position: "absolute", left: 0, width: W, top: y, height: H + SHEET_R + 80, background: BRAND.green, borderRadius: `${SHEET_R}px ${SHEET_R}px 0 0`, opacity: 1 / (COPIES - j), boxShadow: j === COPIES - 1 ? "0 -18px 70px rgba(0,0,0,0.38)" : "none" }} />;
      })}
      {children}
    </AbsoluteFill>
  );
};

/** `rise` = fotogrammi della salita fluida (foglio con sfocatura di movimento); senza, la vecchia salita a pannello rigido */
type CTAProps = { cta: CTAT; frames: number; soft?: boolean; rise?: number; clickVol?: number };
const Panel: React.FC<{ rise?: number; up: number; children: React.ReactNode }> = ({ rise, up, children }) =>
  rise ? <Sheet rise={rise}>{children}</Sheet> : <AbsoluteFill style={{ background: BRAND.green, transform: `translateY(${(1 - up) * 100}%)`, fontFamily: FONT, color: BRAND.white }}>{children}</AbsoluteFill>;

/** CTA coaching: chiara e ordinata (Ross 11/11: «troppo incasinata, troppe cose da leggere in troppo poco tempo»).
 *  Tre passi, uno alla volta, dall'alto in basso: 1) la domanda + «coaching personalizzato di Correre Naturale®» evidenziato;
 *  2) «Commenta» + la parola, scritta e pubblicata (con il suono del tocco); 3) la notifica con il logo. Niente coriandoli, niente «Segui», niente ombre né attenuazioni: tutto pieno e nitido. */
const CTAClassic: React.FC<CTAProps> = ({ cta, frames, soft, rise, clickVol = 0.8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (delay: number, cfg = { damping: 16, stiffness: 130 }) => spring({ frame: frame - delay, fps, config: cfg });
  // ingresso: il pannello sale dal basso in 9 fotogrammi (niente dissolvenza: nessun velo verde sul video)
  // `soft` (serie G, 24/11): 12 fotogrammi con partenza e arrivo morbidi, cominciando prima della fine del parlato
  const WIPE = soft ? 12 : 9, x = Math.min(1, frame / WIPE);
  const up = soft ? (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) : 1 - Math.pow(1 - x, 3);

  // tempi (fotogrammi): ogni blocco ha il tempo di essere letto prima del successivo
  const T_TITLE = rise ? Math.max(8, rise - 4) : 8, T_HL = 34, T_WORD = 72, T_BOX = 96, T_TYPE = 108, T_TAP = 138, T_PUB = 146, T_DM = 166;
  const toType = cta.typed ?? cta.word, typeF = Math.min(26, Math.max(22, toType.length));
  const typed = cta.save ? toType : toType.slice(0, Math.floor(interpolate(frame, [T_TYPE, T_TYPE + typeF], [0, toType.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const offer = cta.offer ?? ["coaching personalizzato", "di Correre Naturale®"], sub = cta.sub ?? "Te lo insegniamo con il";
  const published = frame >= T_PUB;
  const tap = s(T_TAP, { damping: 9, stiffness: 260 });
  const hl = s(T_HL, { damping: 20, stiffness: 90 });
  return (
    <Panel rise={rise} up={up}>
      {/* suono del tocco su «Pubblica» (unico suono della CTA, discreto) */}
      <Sequence from={T_TAP + 4} layout="none"><Audio src={staticFile("sfx/click.wav")} volume={clickVol} /></Sequence>

      {/* 1 · domanda + frase evidenziata */}
      <div style={{ position: "absolute", top: 250, left: 0, width: W, textAlign: "center", padding: "0 80px", boxSizing: "border-box", opacity: s(T_TITLE), transform: `translateY(${(1 - s(T_TITLE)) * 40}px)` }}>
        <div style={{ fontWeight: 900, fontSize: cta.title.length > 44 ? 74 : 84, lineHeight: 1.04, textTransform: "uppercase" }}>{cta.title}</div>
        <div style={{ marginTop: 40, opacity: hl, transform: `scale(${0.9 + 0.1 * hl})` }}>
          {sub ? <div style={{ fontWeight: 600, fontSize: 44, color: BRAND.cream, marginBottom: 12 }}>{sub}</div> : null}
          {offer.length ? (
            <div style={{ display: "inline-block", background: BRAND.lime, color: BRAND.ink, fontWeight: 900, fontSize: 52, lineHeight: 1.12, padding: "14px 30px", borderRadius: 18 }}>
              {offer.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap" }}>{l}</div>)}
            </div>
          ) : null}
        </div>
      </div>

      {/* 2 · commenta la parola: campo che si scrive e si pubblica */}
      <div style={{ position: "absolute", top: 800, left: 0, width: W, textAlign: "center", opacity: s(T_WORD), transform: `translateY(${(1 - s(T_WORD)) * 40}px)` }}>
        <div style={{ fontWeight: 700, fontSize: 52, color: BRAND.cream }}>{cta.label ?? "Commenta"}</div>
        <div style={{ fontWeight: 900, fontSize: Math.min(170, Math.floor(1650 / cta.word.length)), lineHeight: 1, color: BRAND.lime }}>{cta.word}</div>
      </div>
      <div style={{ position: "absolute", top: 1070, left: 90, width: W - 180, transform: `translateY(${(1 - s(T_BOX)) * 50}px)`, opacity: s(T_BOX) }}>
        <div style={{ background: BRAND.white, borderRadius: 999, height: 112, display: "flex", alignItems: "center", padding: "0 20px 0 36px" }}>
          <div style={{ flex: 1, textAlign: "left", fontSize: 48, fontWeight: 700, color: typed ? BRAND.ink : "#9aa" }}>
            {typed || "Aggiungi un commento…"}
            {!cta.save && frame >= T_TYPE && frame < T_PUB && Math.floor(frame / 8) % 2 === 0 ? <span style={{ color: BRAND.green }}>|</span> : null}
          </div>
          <div style={{ background: published ? BRAND.lime : BRAND.green, color: published ? BRAND.ink : BRAND.white, borderRadius: 999, padding: "18px 34px", fontWeight: 900, fontSize: 38, transform: `scale(${1 - 0.15 * Math.sin(Math.PI * Math.min(1, tap))})` }}>
            {cta.save ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
                <svg width={34} height={44} viewBox="0 0 34 44"><path d="M4 3 H30 V40 L17 29 L4 40 Z" fill={published ? BRAND.ink : "none"} stroke={published ? BRAND.ink : BRAND.white} strokeWidth={5} strokeLinejoin="round" /></svg>
                {published ? "Salvato" : "Salva"}
              </span>
            ) : published ? "✓ Pubblicato" : "Pubblica"}
          </div>
        </div>
        {frame >= T_TAP - 8 && frame < T_PUB + 6 ? (
          <div style={{ position: "absolute", right: 70, top: 20, width: 72, height: 72, borderRadius: 36, border: `6px solid ${BRAND.lime}`, background: "rgba(149,255,0,0.35)", transform: `scale(${1.6 - 0.6 * tap})`, opacity: 0.9 }} />
        ) : null}
      </div>

      {/* 3 · notifica con il logo */}
      <div style={{ position: "absolute", top: 1250, left: 90, width: W - 180, transform: `translateY(${(1 - s(T_DM)) * 70}px)`, opacity: s(T_DM) }}>
        <div style={{ background: "rgba(11,15,10,0.92)", borderRadius: 30, padding: "24px 30px", display: "flex", gap: 24, alignItems: "center" }}>
          <div style={{ width: 116, height: 116, borderRadius: 58, background: BRAND.green, border: `3px solid ${BRAND.lime}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Img src={staticFile("brand/logo-cn-bianco.png")} style={{ width: 104, height: 104 }} />
          </div>
          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={{ fontWeight: 800, fontSize: 36, color: BRAND.lime }}>Correre Naturale®</div>
            <div style={{ fontWeight: 700, fontSize: 46, lineHeight: 1.15 }}>{cta.dm ?? "Ti mando tutte le info"}</div>
          </div>
        </div>
      </div>
    </Panel>
  );
};

/** CTA di interazione (secondo giro, 14/12): una domanda a cui è facile rispondere, le opzioni una alla volta, l'invito e il gesto
 *  (commento scritto, «Salva», «Condividi», tag). Stesso pannello verde e stessa salita dal basso; il tocco cade allo stesso fotogramma
 *  della CTA classica (138), così la finitura audio non cambia. Niente notifica finale. */
const CTAAsk: React.FC<CTAProps> = ({ cta, soft, rise, clickVol = 0.8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = cta.ask!;
  const s = (delay: number, cfg = { damping: 16, stiffness: 130 }) => spring({ frame: frame - delay, fps, config: cfg });
  const WIPE = soft ? 12 : 9, x = Math.min(1, frame / WIPE);
  const up = soft ? (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) : 1 - Math.pow(1 - x, 3);
  const opts = a.options ?? [], T_TITLE = rise ? Math.max(8, rise - 4) : 8, T_Q = rise ? 36 : 30, T_OPT = a.q ? 54 : 44, STEP = 13, T_INV = T_OPT + opts.length * STEP + 8, T_BOX = T_INV + 12, T_TYPE = T_BOX + 10, T_TAP = 138, T_PUB = 146;
  const toType = a.typed ?? "", typed = toType.slice(0, Math.floor(interpolate(frame, [T_TYPE, Math.min(T_TAP - 8, T_TYPE + Math.max(14, toType.length))], [0, toType.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const done = frame >= T_PUB, tap = s(T_TAP, { damping: 9, stiffness: 260 }), press = 1 - 0.15 * Math.sin(Math.PI * Math.min(1, tap));
  const titleFs = cta.title.length > 44 ? 74 : cta.title.length > 26 ? 84 : 96, optFs = Math.min(66, Math.floor(1330 / Math.max(8, ...opts.map((o) => o.length))));
  const field = a.action === "comment" || a.action === "tag";
  const btnLabel = a.action === "save" ? (done ? "Salvato" : "Salva") : a.action === "share" ? (done ? "Inviato" : "Condividi") : done ? "✓ Pubblicato" : "Pubblica";
  const icon = a.action === "save" ? (
    <svg width={40} height={52} viewBox="0 0 34 44"><path d="M4 3 H30 V40 L17 29 L4 40 Z" fill={done ? BRAND.ink : "none"} stroke={BRAND.ink} strokeWidth={5} strokeLinejoin="round" /></svg>
  ) : (
    <svg width={54} height={50} viewBox="0 0 54 50"><path d="M4 6 L50 24 L4 44 L13 25 Z M13 25 L50 24" fill={done ? BRAND.ink : "none"} stroke={BRAND.ink} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /></svg>
  );
  return (
    <Panel rise={rise} up={up}>
      <Sequence from={T_TAP + 4} layout="none"><Audio src={staticFile("sfx/click.wav")} volume={clickVol} /></Sequence>
      <div style={{ position: "absolute", top: 240, height: 1100, left: 0, width: W, textAlign: "center", padding: "0 70px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {/* 1 · la domanda */}
        <div style={{ fontWeight: 900, fontSize: titleFs, lineHeight: 1.04, textTransform: "uppercase", opacity: s(T_TITLE), transform: `translateY(${(1 - s(T_TITLE)) * 40}px)` }}>{cta.title}</div>
        {a.q ? <div style={{ marginTop: 26, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: BRAND.cream, opacity: s(T_Q), transform: `translateY(${(1 - s(T_Q)) * 30}px)` }}>{a.q}</div> : null}
        {/* 2 · le opzioni, una alla volta */}
        {opts.length ? (
          <div style={{ marginTop: 46, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            {opts.map((o, i) => { const e = s(T_OPT + i * STEP, { damping: 13, stiffness: 190 }); return (
              <div key={i} style={{ background: BRAND.lime, color: BRAND.ink, fontWeight: 900, fontSize: optFs, lineHeight: 1, padding: "20px 44px", borderRadius: 999, textTransform: "uppercase", whiteSpace: "nowrap", opacity: Math.min(1, e * 1.4), transform: `scale(${0.7 + 0.3 * e})` }}>{o}</div>
            ); })}
          </div>
        ) : null}
        {/* 3 · l'invito e il gesto */}
        <div style={{ marginTop: opts.length ? 56 : 70, fontWeight: 800, fontSize: opts.length ? 56 : 66, lineHeight: 1.12, opacity: s(T_INV), transform: `translateY(${(1 - s(T_INV)) * 30}px)` }}>{a.invite}</div>
        <div style={{ marginTop: opts.length ? 34 : 64, width: W - 180, opacity: s(T_BOX), transform: `translateY(${(1 - s(T_BOX)) * 40}px)`, position: "relative", display: "flex", justifyContent: "center" }}>
          {field ? (
            <div style={{ background: BRAND.white, borderRadius: 999, height: 112, width: "100%", display: "flex", alignItems: "center", padding: "0 20px 0 36px", boxSizing: "border-box" }}>
              <div style={{ flex: 1, textAlign: "left", fontSize: 46, fontWeight: 700, color: typed ? BRAND.ink : "#9aa", whiteSpace: "nowrap", overflow: "hidden" }}>
                {typed || "Aggiungi un commento…"}
                {frame >= T_TYPE && frame < T_PUB && Math.floor(frame / 8) % 2 === 0 ? <span style={{ color: BRAND.green }}>|</span> : null}
              </div>
              <div style={{ background: done ? BRAND.lime : BRAND.green, color: done ? BRAND.ink : BRAND.white, borderRadius: 999, padding: "18px 34px", fontWeight: 900, fontSize: 38, transform: `scale(${press})` }}>{btnLabel}</div>
            </div>
          ) : (
            <div style={{ background: done ? BRAND.lime : BRAND.white, color: BRAND.ink, borderRadius: 999, height: 150, padding: "0 72px", display: "inline-flex", alignItems: "center", gap: 26, fontWeight: 900, fontSize: 68, transform: `scale(${press})` }}>{icon}{btnLabel}</div>
          )}
          {frame >= T_TAP - 8 && frame < T_PUB + 6 ? (
            <div style={{ position: "absolute", right: field ? 70 : "calc(50% + 80px)", top: field ? 22 : 39, width: 72, height: 72, borderRadius: 36, border: `6px solid ${BRAND.lime}`, background: "rgba(149,255,0,0.35)", transform: `scale(${1.6 - 0.6 * tap})`, opacity: 0.9 }} />
          ) : null}
        </div>
      </div>
      {/* marchio in basso, dentro la zona sicura */}
      <div style={{ position: "absolute", top: 1390, left: 0, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: s(T_INV) }}>
        <Img src={staticFile("brand/logo-cn-bianco.png")} style={{ width: 96, height: 96 }} />
        <div style={{ fontWeight: 800, fontSize: 40, color: BRAND.cream }}>Correre Naturale®</div>
      </div>
    </Panel>
  );
};

export const CTA: React.FC<CTAProps> = (props) => (props.cta.ask ? <CTAAsk {...props} /> : <CTAClassic {...props} />);
