import { Composition } from "remotion";
import { FORMATS } from "./lib/formats";
import { CNReel, reelDuration } from "./cn/CNReel";
import { REELS } from "./cn/reels51";
import { CNCover } from "./cn/CNCover";
import { Cap, CapCover } from "./cn/Cap";
import { Flex, FlexCover, FLEX } from "./cn/Flex";
import { Anno, AnnoCover, ANNO } from "./cn/Anno";
import { Story1, Story2, Story3, Story4, ST } from "./cn/StoriesGuida";
import { Tre, TreBreve, TreCover, TRE } from "./cn/Tre";
import { TreCine } from "./cn/TreCine";
import { TreSplit, DuoCaption, DuoCover, DUO } from "./cn/TreSplit";
import { Miti, MITI } from "./cn/Miti";
import { Grazie, GrazieCover, GRAZIE } from "./cn/Grazie";
import { Forma, FormaCover, FORMA_FRAMES } from "./cn/Forma";
import { CAP_REELS } from "./cn/reelsCap";
import { Frasi } from "./cn/Frasi";
import { S_REELS } from "./cn/reelsS";
import { Quad4, QUAD_FRAMES } from "./cn/Quad4";
import { Vest, VEST_FPS, VEST_FRAMES } from "./cn/Vest";
import { CNLong, longDuration } from "./cn/CNLong";
import { LONGS } from "./cn/long";
import { RSReel, rsDuration } from "./rs/RSReel";
import rsDemo from "./rs/demo.json";
import { AV } from "./avvento/Avvento";
import { AvventoCasa, AvventoLancio, AvventoPost, CASA } from "./avvento/Casetta";
import { AvventoNatale } from "./avvento/Natale";
import { Reel25, REEL25_FRAMES } from "./avvento/Reel25";
import { CtaPercorso, ctaPercorsoFrames } from "./cn/CtaPercorso";
import { Quaderno, quadernoFrames } from "./cn/Quaderno";

const reel = FORMATS.reel;

export const RemotionRoot: React.FC = () => (
  <>
    {/* Calendario dell'Avvento (stories, 1/12): casetta 3D. Video di lancio, una composizione per casella, post fisso 4:5 */}
    <Composition id="Avvento-calendario" component={AvventoLancio} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.CAL_FRAMES} />
    {(["a", "b", "c"] as const).map((v) => (
      <Composition key={`post${v}`} id={`Avvento-post-${v}`} component={AvventoPost} width={CASA.POST_W} height={CASA.POST_H} fps={AV.FPS} durationInFrames={1} defaultProps={{ v }} />
    ))}
    {Array.from({ length: 24 }).map((_, i) => (
      <Composition key={`avv${i}`} id={`Avvento-${String(i + 1).padStart(2, "0")}`} component={AvventoCasa} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.DAY_FRAMES} defaultProps={{ n: i + 1 }} />
    ))}
    {/* le due metà a parte: solo l'apertura (finisce nella luce) e solo la schermata del regalo (parte dalla luce) */}
    {Array.from({ length: 24 }).flatMap((_, i) => [
      <Composition key={`avva${i}`} id={`Avvento-${String(i + 1).padStart(2, "0")}-apertura`} component={AvventoCasa} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.OPEN_FRAMES} defaultProps={{ n: i + 1, part: "apertura" as const }} />,
      <Composition key={`avvr${i}`} id={`Avvento-${String(i + 1).padStart(2, "0")}-regalo`} component={AvventoCasa} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.GIFT_FRAMES} defaultProps={{ n: i + 1, part: "regalo" as const }} />,
    ])}
    {/* casella 25 (Natale): la casetta ha 24 sportelli, si aprono tutti insieme */}
    <Composition id="Avvento-25" component={AvventoNatale} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.DAY_FRAMES} defaultProps={{ part: "tutto" as const }} />
    <Composition id="Avvento-25-apertura" component={AvventoNatale} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.OPEN_FRAMES} defaultProps={{ part: "apertura" as const }} />
    <Composition id="Avvento-25-regalo" component={AvventoNatale} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={CASA.GIFT_FRAMES} defaultProps={{ part: "regalo" as const }} />
    {/* reel del 26/12 «Ti sei perso qualcosa!»: la casella 25 riaperta, con le teste animate di Daniele (copione di Ross) */}
    <Composition id="A25-regalo" component={Reel25} width={AV.W} height={AV.H} fps={AV.FPS} durationInFrames={REEL25_FRAMES} />
    {/* reel della sola CTA «PERCORSO», generico, per le testimonianze (9/12) */}
    <Composition id="CTA-percorso" component={CtaPercorso} durationInFrames={ctaPercorsoFrames} width={1080} height={1920} fps={30} />
    {/* reel «quaderno» (14/12): frase a matita su un quaderno, sfondi veri che cambiano ogni decimo di secondo; `cover` = copertina */}
    <Composition id="Quaderno-telefono" component={Quaderno} durationInFrames={quadernoFrames} width={1080} height={1920} fps={30} defaultProps={{ cover: false }} />
    <Composition id="Quaderno-telefono-copertina" component={Quaderno} durationInFrames={1} width={1080} height={1920} fps={30} defaultProps={{ cover: true, coverBg: 53 }} />
    {REELS.map((r) => (
      <Composition key={r.id} id={r.id} component={CNReel} durationInFrames={reelDuration(r.props)} {...reel} defaultProps={r.props} />
    ))}
    {/* copertine: stesso formato per tutti i reel che hanno `cover` (id del reel + «-copertina»). Composition a 30 fps e non Still (che va a 1 fps): così `frame` è il fotogramma del master */}
    {REELS.filter((r) => r.cover).map((r) => (

      <Composition key={`${r.id}-copertina`} id={`${r.id}-copertina`} component={CNCover} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ ...r.cover!, master: (r.cover!.master ?? r.props.master).replace("_fx.mp4", ".mp4").replace("C6-metronomo-manuale", "C6-metronomo"), frame: r.cover!.frame ?? 60 }} />
    ))}
    {/* G13 · reel veloce a schermo diviso in quattro (i quattro esercizi del circuito, muti) con banner della guida */}
    <Composition id="G13-quattro" component={Quad4} durationInFrames={QUAD_FRAMES} {...reel} defaultProps={{ kicker: "Prima di correre al freddo", title: ["4 esercizi", "per scaldarti in casa"], guide: ["e scarica la guida gratuita"], word: "CIRCUITO" }} />
    {/* G14 · reel-infografica «Correre al freddo: come vestirsi» (21/12): video di Daniele sotto, capi veri come adesivi, banner della guida */}
    {[false, true].map((still) => (
      <Composition key={`g14${still}`} id={still ? "G14-vestirsi-fermo" : "G14-vestirsi"} component={Vest} width={1080} height={1920} fps={VEST_FPS} durationInFrames={still ? 1 : VEST_FRAMES} defaultProps={{ still, bg: "ytcn26/vest/bg.mp4", cover: "ytcn26/vest/guida.jpg", title: "Correre al freddo", box: "Come vestirsi", word: "FREDDO", guide: "e scarica la guida completa", rows: [
        { at: 20, img: "ytcn26/vest/base.png", name: "Base termica", note: "traspirante, tecnica da corsa", rot: -3 },
        { at: 80, img: "ytcn26/vest/gilet.png", name: "Strato leggero", note: "isolante, tipo gilet antivento", rot: 3 },
        { at: 146, img: "ytcn26/vest/giacca.png", name: "Strato esterno", note: "antivento e idrorepellente", rot: -3 },
        { at: 202, img: ["ytcn26/vest/guanti.png", "ytcn26/vest/cappello.png"], name: "Mani e testa", note: "guanti, fascia o cappello", rot: 0, grow: 0.4 },
      ] }} />
    ))}
    <Composition id="G14-vestirsi-copertina" component={CNCover} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ master: "ytcn26/vest/bg.mp4", frame: 36, shiftY: -0.2, kicker: "Correre al freddo", lines: ["Come vestirsi", "a strati"], accent: "a strati" }} />
    {/* Y1 · «Il vero traguardo» (27/12): una frase sopra i volti degli allievi delle testimonianze (src/cn/Flex.tsx, scripts/flex_bg.sh) */}
    <Composition id="Y1-traguardo" component={Flex} width={1080} height={1920} fps={FLEX.FPS} durationInFrames={FLEX.FRAMES} />
    <Composition id="Y1-traguardo-copertina" component={FlexCover} width={1080} height={1920} fps={FLEX.FPS} durationInFrames={1} />
    {/* Y2 · «Il 2027 sta arrivando» (28/12): reference tradotta, scritte pulite sopra Daniele di spalle + banner «scarica la guida» (src/cn/Anno.tsx, scripts/anno_bg.sh) */}
    <Composition id="Y2-2027" component={Anno} width={1080} height={1920} fps={ANNO.FPS} durationInFrames={ANNO.FRAMES} defaultProps={{ word: "GUIDA" }} />
    <Composition id="Y2-2027-copertina" component={AnnoCover} width={1080} height={1920} fps={ANNO.FPS} durationInFrames={1} defaultProps={{ word: "GUIDA" }} />
    {/* V1 · «3 motivi per cui torni a casa distrutto» (30/12): autoscatti in corsa di Daniele, video nel riquadro + lavagna (src/cn/Tre.tsx, scripts/tre_bg.sh) */}
    <Composition id="V1-tremotivi" component={Tre} width={1080} height={1920} fps={TRE.FPS} durationInFrames={TRE.FRAMES} />
    <Composition id="V1-tremotivi-breve" component={TreBreve} width={1080} height={1920} fps={TRE.FPS} durationInFrames={TRE.FRAMES_BREVE} />
    <Composition id="V1-tremotivi-cine" component={TreCine} width={1080} height={1920} fps={TRE.FPS} durationInFrames={TRE.FRAMES_BREVE} />
    <Composition id="V1-tremotivi-split" component={TreSplit} width={1080} height={1920} fps={TRE.FPS} durationInFrames={TRE.FRAMES_BREVE} />
    <Composition id="LC46-duemodi" component={DuoCaption} width={1080} height={1920} fps={30} durationInFrames={DUO.FRAMES} />
    <Composition id="LC46-duemodi-copertina" component={DuoCover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="MV1-miti" component={Miti} width={1080} height={1920} fps={30} durationInFrames={MITI.FRAMES} defaultProps={{ word: "GUIDA" }} />
    <Composition id="MV1-miti-immagine" component={Miti} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ word: "GUIDA", still: true }} />
    <Composition id="Y3-grazie" component={Grazie} width={1080} height={1920} fps={30} durationInFrames={GRAZIE.FRAMES} />
    <Composition id="Y3-grazie-copertina" component={GrazieCover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V1-tremotivi-copertina" component={TreCover} width={1080} height={1920} fps={TRE.FPS} durationInFrames={1} />
    {/* stories per rilanciare il reel Y2 e la guida 2027 (28/12, src/cn/StoriesGuida.tsx) */}
    {[Story1, Story2, Story3, Story4].map((C, i) => <Composition key={`st2027-${i + 1}`} id={`ST2027-${i + 1}`} component={C} width={1080} height={1920} fps={ST.FPS} durationInFrames={ST.FRAMES} />)}
    {/* serie LC · «Leggi la caption» (21/12): video muto di 7 s + titolo; il contenuto è nella didascalia (src/cn/reelsCap.ts) */}
    {CAP_REELS.flatMap((r) => [
      <Composition key={r.id} id={r.id} component={Cap} width={1080} height={1920} fps={r.fps} durationInFrames={r.frames} defaultProps={r.props} />,
      <Composition key={`${r.id}-copertina`} id={`${r.id}-copertina`} component={CapCover} width={1080} height={1920} fps={r.fps} durationInFrames={1} defaultProps={{ master: r.props.bg, ...r.cover }} />,
    ])}
    {/* serie S · «storie del runner» (23/12): testi di Ross; quattro reel a frasi (src/cn/Frasi.tsx) e tre «leggi la caption» (src/cn/reelsS.ts) */}
    {S_REELS.flatMap((r) => [
      <Composition key={r.id} id={r.id} component={(r.comp === "cap" ? Cap : Frasi) as React.FC<any>} width={1080} height={1920} fps={r.fps} durationInFrames={r.frames} defaultProps={r.props as any} />,
      <Composition key={`${r.id}-copertina`} id={`${r.id}-copertina`} component={CapCover} width={1080} height={1920} fps={r.fps} durationInFrames={1} defaultProps={{ master: r.props.bg, ...r.cover }} />,
    ])}
    {/* «Le 7 fondamenta» (23/12): Daniele di profilo al rallentatore, segni agganciati al corpo (src/cn/Forma.tsx, punti da scripts/ai/pose_run.py) */}
    <Composition id="T1-fondamenta" component={Forma} width={1080} height={1920} fps={25} durationInFrames={FORMA_FRAMES} defaultProps={{
      bg: "forma/t1.mp4", zoom: 1.25, zoomMove: 1.43, footY: 1590, kicker: "Correre bene", title: "Le 7 fondamenta", follow: ["Segui per altri", "consigli sulla corsa"] }} />
    <Composition id="T1-fondamenta-copertina" component={FormaCover} width={1080} height={1920} fps={25} durationInFrames={1} defaultProps={{
      bg: "forma/t1.mp4", frame: 60, zoom: 1.7, cx: 470, cy: 900, kicker: "Tecnica di corsa", lines: ["Correre bene:", "le 7 fondamenta"] }} />
    <Composition id="G13-quattro-copertina" component={CNCover} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ master: "ytcn26/masters/G4-casa.mp4", frame: 868, kicker: "Correre al freddo", lines: ["4 esercizi per", "scaldarti in casa"], accent: "scaldarti in casa" }} />
    {LONGS.map((r) => (
      <Composition key={r.id} id={r.id} component={CNLong} durationInFrames={longDuration(r.props)} width={1920} height={1080} fps={30} defaultProps={r.props} />
    ))}
    {/* Motore ReelStudio (project.json del PC): props = scripts/rs_props.ts */}
    <Composition
      id="RSReel"
      component={RSReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={150}
      defaultProps={rsDemo as any}
      calculateMetadata={({ props }: any) => ({ durationInFrames: rsDuration(props), fps: props.fps || 30 })}
    />
  </>
);
