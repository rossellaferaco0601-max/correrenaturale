import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useVideoConfig, interpolate, useCurrentFrame, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Blinker";
import { useMemo } from "react";
import type { CNReelProps, Element } from "./types";
import { FPS, TAIL_FRAMES, H } from "./types";
import { layout, remapWords, resolveStart, resolveCues, secToFrames, tailFrames } from "./timeline";
import { Captions } from "./Captions";
import { Hook } from "./Hook";
import { ElementView } from "./Elements";
import { Text3D, Wave, Sphere3D, Gauge3D, ECG, Steps, Bars } from "./Elements3D";
import { CTA } from "./CTA";
import { Stairs, SplitCard, splitCamera, SPLIT_CARD_H, Metronome, Road3D, Graph, Toggles } from "./Elements2";
import { Clip, Compare, Step, Airflow, Filter, Beats, Ring, Duo, Slam, Orbit, Drill, slamImpact, slamShake, orbitCam } from "./Elements5";
import { Pair, Lifebar, Fulltext, Slides } from "./Elements6";
import { Flow, Renew, Versus, Grid4, Plan, Lights, Cycle, Beat } from "./Elements7";
import { TopWord, Counter, BigPointer, Wall, Side, SIDE, sideK } from "./Elements8";
import { Fog, Layers, HangTag, Gust, Rings, Duel, Gem, WinHeader, Kin, Dose, Ticks, Takeaway, Banner, Ambient, Intro } from "./Elements10";
import { Loop, Drain, Progress, Scale2, Stamp, Chips, Switches, Pressure, Journey, Receipt, Bill, Quad, Rise } from "./Elements9";
import { Rush, Load, Trio, Hop, Coil, Spot, Gauges, Rebound } from "./Elements14";
import { Ask, Passo, Duetto, Power, FirstStep } from "./Elements15";
import { Slab, Tacho, Cogs, Shifter } from "./Elements16";
import { Why, Fuel, Pulse, Ramp } from "./Elements17";
import { Stretch, Pills3, Silos, Invest, Levels, Plus } from "./Elements19";
import { Echo, Puzzle, Circled, SCard, Icons3, Neon } from "./Elements20";
import { Soft2, Route, Dayline, Rewrite, Alarm, Press, Halo } from "./Elements21";
import { GOpen, NotBut, Beatline, Link2, Loop2, Balance, Study, Sync, Week } from "./Elements22";
import { Hook5, StepN, Charge, Dial, Guard, Seal, SWave, Zzz, Bricks, Halves } from "./Elements23";
import { Contro, Minus2, Hinge, Drop, Warm, LowBars, Tank, Plate, Downline } from "./Elements24";
import { Slice, HoursBar, Rings2, Capped, Flame, Winter } from "./Elements25";
import { Dawn, ClockBack, Vise, Resize, CalmLine, Todo3 } from "./Elements26";
import { Tabs, FillWord, DayCurve, Kin3, DuelBars, Bolt, HourTape } from "./Elements27";
import { Release, Seesaw, PlusBurst, UTurn, Stars5, Deep, Zones3 } from "./Elements28";
import { Caution, Swap, LagWord, Surge, Buffer } from "./Elements29";
import { AskCon, Droop, SliderDown, Dusk, Slots, Bump3, Snip, Notif, Glitch, DotsOk, MorphFit } from "./Elements30";
import { RaysDown, SunBeams, Blinds } from "./Elements31";
import { CrownQ, Poll2, ProsCons2, Tags4 } from "./Elements32";
import { Deflate, NumRoll, Cracks, SameBoth, Relearn, Sustain } from "./Elements33";
import { Marquee, BackWord, Sparkle, MirrorFlip, Burst, Rewind2, Scribble2, Undervalue } from "./Elements40";
import { QRing, Shuffle, DuoTile, Muscle3, StampOk, Forge } from "./Elements41";
import { Joint, Relief, Toggle, Steps3 } from "./Elements42";
import { Nerves, Foundation, Improve2 } from "./Elements43";
import { LevelBar, Chip, OffLoop, Sonar, Regrid, PlusStack, Steady2 } from "./Elements44";
import { StarFall, BulbOff, PinMap, YearRoll, PaperScan, TickList } from "./Elements45";
import { Aura, Taiji, NoExpert, Hourglass, LifeLine } from "./Elements46";
import { FanClips } from "./Elements47";
import { Hilite, NoteCard, ChatPair, CoverTitle } from "./Elements48";
import { Stickers, TypeBack } from "./Elements49";
import { Polaroids, AskArrow, Planner, TagCloud, Swap3 } from "./Elements50";
import { SearchBar, LensClip, Settle2, Emg } from "./Elements51";
import { FocusIn, StripClip, Weak2, UpArrow, Stops3 } from "./Elements52";
import { Opener, BigNum, Sprout, PathSteps, Flow3 } from "./Elements55";
import { ELine, EBack, EList, EBody, EBars, EToggle, ETrack, EGrid } from "./Elements56";
import { Verdict } from "./Elements53";
import { SideList, SideSteps } from "./Elements54";
import { Kick, Donut, Trend, Listen, Unlock, Gate } from "./Elements18";
import { Tier, XList, Miles, Pillar, StagePro, CaptionsPro, Vignette, Sfx, GRADE, tierImpacts, proShake, ProCtx } from "./Elements11";
import { Blocks, Formula, Level } from "./Elements12";
import { Metro, AppCard, Flip, Steady } from "./Elements13";
import { EHook } from "./Elements57";
import { EChap, ETrio, EProp, ETags } from "./Elements58";
import { EBoard } from "./Elements59";
import { EMood, ESolve } from "./Elements60";
import { EPage, ESpread, EHarmony, EBehind, EWords } from "./Elements61";
import { EGauge } from "./Elements62";
import { EIndex } from "./Elements63";
import { EWatch, ETiles, ELab } from "./Elements64";
import { ETech } from "./Elements65";
import { EHeart } from "./Elements66";
import { ENeuro } from "./Elements67";
import { ENight } from "./Elements68";
import { EScan } from "./Elements69";
import { EInst } from "./Elements70";
import { ECount } from "./Elements71";
import { ESpot } from "./Elements72";
import { EQuarter } from "./Elements73";
import { ESprout } from "./Elements74";
import { ERing } from "./Elements75";
import { EDay } from "./Elements76";
import { EMeter } from "./Elements77";
import { EFace } from "./Elements78";
import { EFesta } from "./Elements79";
import { EWeb, WebStage } from "./Web";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { Title, Mouth, Runner, Lungs, Horizon, Chat, BigStrike, Stack, Guide, Question, NameTag } from "./Elements4";

loadFont("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400"], subsets: ["latin"] });

/** elementi che occupano tutto il fotogramma: fuori dallo spostamento/scala della zona grafiche */
// fuori dalla zona grafiche (non si spostano né si rimpiccioliscono con gfxShift/gfxScale): schede a tutto schermo e, nei selfie, le parole
// sopra la testa, il richiamo alla CTA, il muro di parole e il pannello laterale
const FULLSCREEN = new Set<Element["kind"]>(["sidelist", "sidesteps", "orbit", "drill", "guide", "pair", "lifebar", "fulltext", "slides", "renew", "versus", "plan", "topword", "pointer", "wall", "side", "bill", "takeaway", "ambient", "tier", "xlist", "miles", "pillar", "stagepro", "blocks", "formula", "level", "metro", "appcard", "flip", "steady", "rush", "load", "trio", "hop", "coil", "spot", "gauges", "rebound", "ask", "passo", "duetto", "power", "firststep", "slab", "tacho", "cogs", "shifter", "why", "fuel", "pulse", "ramp", "kick", "donut", "trend", "listen", "unlock", "gate", "stretch", "pills3", "silos", "invest", "levels", "plus", "echo", "puzzle", "circled", "scard", "icons3", "neon", "soft2", "route", "dayline", "rewrite", "alarm", "press", "halo", "gopen", "notbut", "beatline", "link2", "loop2", "balance", "study", "sync", "week", "hook5", "stepn", "charge", "dial", "guard", "seal", "swave", "zzz", "bricks", "halves", "contro", "minus2", "hinge", "drop", "warm", "lowbars", "tank", "plate", "downline", "slice", "hoursbar", "rings2", "capped", "flame", "winter", "dawn", "clockback", "vise", "resize", "calmline", "todo3", "tabs", "fillword", "daycurve", "kin3", "duelbars", "bolt", "hourtape", "release", "seesaw", "plusburst", "uturn", "stars5", "deep", "zones3", "caution", "swap", "lagword", "surge", "buffer", "askcon", "droop", "sliderdown", "dusk", "slots", "bump3", "snip", "notif", "glitch", "dotsok", "morphfit", "raysdown", "sunbeams", "blinds", "crownq", "poll2", "proscons2", "tags4", "deflate", "numroll", "cracks", "sameboth", "relearn", "sustain", "marquee", "backword", "sparkle", "mirrorflip", "burst", "rewind2", "scribble2", "undervalue", "qring", "shuffle", "duotile", "muscle3", "stampok", "forge", "joint", "relief", "toggle", "steps3", "nerves", "foundation", "improve2", "levelbar", "chip", "offloop", "sonar", "regrid", "plusstack", "steady2", "starfall", "bulboff", "pinmap", "yearroll", "paperscan", "ticklist", "aura", "taiji", "noexpert", "hourglass", "lifeline", "fanclips", "covertitle", "hilite", "notecard", "chatpair", "stickers", "typeback", "polaroids", "askarrow", "planner", "tagcloud", "swap3", "searchbar", "lensclip", "settle2", "emg", "focusin", "stripclip", "weak2", "uparrow", "stops3", "verdict", "opener", "bignum", "sprout", "pathsteps", "flow3", "eline", "ehook", "echap", "etrio", "eprop", "etags", "eboard", "emood", "esolve", "epage", "espread", "eharmony", "ebehind", "ewords", "egauge", "eindex", "ewatch", "etiles", "elab", "etech", "eheart", "eneuro", "enight", "escan", "einst", "ecount", "espot", "equarter", "esprout", "ering", "eday", "emeter", "eface", "efesta", "eweb", "eback", "elist", "ebody", "ebars", "etoggle", "etrack", "egrid"]);

const AnyElement: React.FC<{ el: Element; start: number }> = ({ el, start }) => {
  switch (el.kind) {
    case "text3d": return <Text3D el={el} start={start} />;
    case "wave": return <Wave el={el} start={start} />;
    case "sphere3d": return <Sphere3D el={el} start={start} />;
    case "gauge3d": return <Gauge3D el={el} start={start} />;
    case "ecg": return <ECG el={el} start={start} />;
    case "steps": return <Steps el={el} start={start} />;
    case "bars": return <Bars el={el} start={start} />;
    case "stairs": return <Stairs el={el} start={start} />;
    case "split": return <SplitCard el={el} start={start} />;
    case "metronome": return <Metronome el={el} start={start} />;
    case "road3d": return <Road3D el={el} start={start} />;
    case "graph": return <Graph el={el} start={start} />;
    case "toggles": return <Toggles el={el} start={start} />;
    case "title": return <Title el={el} start={start} />;
    case "mouth": return <Mouth el={el} start={start} />;
    case "runner": return <Runner el={el} start={start} />;
    case "lungs": return <Lungs el={el} start={start} />;
    case "horizon": return <Horizon el={el} start={start} />;
    case "chat": return <Chat el={el} start={start} />;
    case "bigstrike": return <BigStrike el={el} start={start} />;
    case "stack": return <Stack el={el} start={start} />;
    case "guide": return <Guide el={el} start={start} />;
    case "question": return <Question el={el} start={start} />;
    case "pair": return <Pair el={el} start={start} />;
    case "lifebar": return <Lifebar el={el} start={start} />;
    case "fulltext": return <Fulltext el={el} start={start} />;
    case "slides": return <Slides el={el} start={start} />;
    case "flow": return <Flow el={el} start={start} />;
    case "renew": return <Renew el={el} start={start} />;
    case "versus": return <Versus el={el} start={start} />;
    case "grid4": return <Grid4 el={el} start={start} />;
    case "plan": return <Plan el={el} start={start} />;
    case "lights": return <Lights el={el} start={start} />;
    case "pointer": return <BigPointer el={el} start={start} />;
    case "topword": return <TopWord el={el} start={start} />;
    case "counter": return <Counter el={el} start={start} />;
    case "wall": return <Wall el={el} start={start} />;
    case "side": return <Side el={el} start={start} />;
    case "cycle": return <Cycle el={el} start={start} />;
    case "beat": return <Beat el={el} start={start} />;
    case "clip": return <Clip el={el} start={start} />;
    case "compare": return <Compare el={el} start={start} />;
    case "step": return <Step el={el} start={start} />;
    case "airflow": return <Airflow el={el} start={start} />;
    case "filter": return <Filter el={el} start={start} />;
    case "beats": return <Beats el={el} start={start} />;
    case "ring": return <Ring el={el} start={start} />;
    case "duo": return <Duo el={el} start={start} />;
    case "slam": return <Slam el={el} start={start} />;
    case "orbit": return <Orbit el={el} start={start} />;
    case "drill": return <Drill el={el} start={start} />;
    case "nametag": return <NameTag el={el} start={start} />;
    case "loop": return <Loop el={el} start={start} />;
    case "drain": return <Drain el={el} start={start} />;
    case "progress": return <Progress el={el} start={start} />;
    case "scale2": return <Scale2 el={el} start={start} />;
    case "stamp": return <Stamp el={el} start={start} />;
    case "chips": return <Chips el={el} start={start} />;
    case "switches": return <Switches el={el} start={start} />;
    case "pressure": return <Pressure el={el} start={start} />;
    case "journey": return <Journey el={el} start={start} />;
    case "receipt": return <Receipt el={el} start={start} />;
    case "bill": return <Bill el={el} start={start} />;
    case "quad": return <Quad el={el} start={start} />;
    case "rise": return <Rise el={el} start={start} />;
    case "fog": return <Fog el={el} start={start} />;
    case "gem": return <Gem el={el} start={start} />;
    case "kin": return <Kin el={el} start={start} />;
    case "takeaway": return <Takeaway el={el} start={start} />;
    case "ambient": return <Ambient el={el} start={start} />;
    case "dose": return <Dose el={el} start={start} />;
    case "ticks": return <Ticks el={el} start={start} />;
    case "layers": return <Layers el={el} start={start} />;
    case "hangtag": return <HangTag el={el} start={start} />;
    case "gust": return <Gust el={el} start={start} />;
    case "rings": return <Rings el={el} start={start} />;
    case "duel": return <Duel el={el} start={start} />;
    case "tier": return <Tier el={el} start={start} />;
    case "xlist": return <XList el={el} start={start} />;
    case "miles": return <Miles el={el} start={start} />;
    case "pillar": return <Pillar el={el} start={start} />;
    case "stagepro": return <StagePro el={el} start={start} />;
    case "blocks": return <Blocks el={el} start={start} />;
    case "formula": return <Formula el={el} start={start} />;
    case "level": return <Level el={el} start={start} />;
    case "metro": return <Metro el={el} start={start} />;
    case "appcard": return <AppCard el={el} start={start} />;
    case "flip": return <Flip el={el} start={start} />;
    case "steady": return <Steady el={el} start={start} />;
    case "rush": return <Rush el={el} start={start} />;
    case "load": return <Load el={el} start={start} />;
    case "trio": return <Trio el={el} start={start} />;
    case "hop": return <Hop el={el} start={start} />;
    case "coil": return <Coil el={el} start={start} />;
    case "spot": return <Spot el={el} start={start} />;
    case "gauges": return <Gauges el={el} start={start} />;
    case "rebound": return <Rebound el={el} start={start} />;
    case "ask": return <Ask el={el} start={start} />;
    case "passo": return <Passo el={el} start={start} />;
    case "duetto": return <Duetto el={el} start={start} />;
    case "power": return <Power el={el} start={start} />;
    case "firststep": return <FirstStep el={el} start={start} />;
    case "slab": return <Slab el={el} start={start} />;
    case "tacho": return <Tacho el={el} start={start} />;
    case "cogs": return <Cogs el={el} start={start} />;
    case "shifter": return <Shifter el={el} start={start} />;
    case "why": return <Why el={el} start={start} />;
    case "fuel": return <Fuel el={el} start={start} />;
    case "pulse": return <Pulse el={el} start={start} />;
    case "ramp": return <Ramp el={el} start={start} />;
    case "kick": return <Kick el={el} start={start} />;
    case "donut": return <Donut el={el} start={start} />;
    case "trend": return <Trend el={el} start={start} />;
    case "listen": return <Listen el={el} start={start} />;
    case "unlock": return <Unlock el={el} start={start} />;
    case "gate": return <Gate el={el} start={start} />;
    case "stretch": return <Stretch el={el} start={start} />;
    case "pills3": return <Pills3 el={el} start={start} />;
    case "silos": return <Silos el={el} start={start} />;
    case "invest": return <Invest el={el} start={start} />;
    case "levels": return <Levels el={el} start={start} />;
    case "plus": return <Plus el={el} start={start} />;
    case "echo": return <Echo el={el} start={start} />;
    case "puzzle": return <Puzzle el={el} start={start} />;
    case "circled": return <Circled el={el} start={start} />;
    case "scard": return <SCard el={el} start={start} />;
    case "icons3": return <Icons3 el={el} start={start} />;
    case "neon": return <Neon el={el} start={start} />;
    case "soft2": return <Soft2 el={el} start={start} />;
    case "route": return <Route el={el} start={start} />;
    case "dayline": return <Dayline el={el} start={start} />;
    case "rewrite": return <Rewrite el={el} start={start} />;
    case "alarm": return <Alarm el={el} start={start} />;
    case "press": return <Press el={el} start={start} />;
    case "halo": return <Halo el={el} start={start} />;
    case "gopen": return <GOpen el={el} start={start} />;
    case "notbut": return <NotBut el={el} start={start} />;
    case "beatline": return <Beatline el={el} start={start} />;
    case "link2": return <Link2 el={el} start={start} />;
    case "loop2": return <Loop2 el={el} start={start} />;
    case "balance": return <Balance el={el} start={start} />;
    case "study": return <Study el={el} start={start} />;
    case "hook5": return <Hook5 el={el} start={start} />;
    case "stepn": return <StepN el={el} start={start} />;
    case "charge": return <Charge el={el} start={start} />;
    case "dial": return <Dial el={el} start={start} />;
    case "guard": return <Guard el={el} start={start} />;
    case "seal": return <Seal el={el} start={start} />;
    case "swave": return <SWave el={el} start={start} />;
    case "zzz": return <Zzz el={el} start={start} />;
    case "bricks": return <Bricks el={el} start={start} />;
    case "halves": return <Halves el={el} start={start} />;
    case "contro": return <Contro el={el} start={start} />;
    case "minus2": return <Minus2 el={el} start={start} />;
    case "hinge": return <Hinge el={el} start={start} />;
    case "drop": return <Drop el={el} start={start} />;
    case "warm": return <Warm el={el} start={start} />;
    case "lowbars": return <LowBars el={el} start={start} />;
    case "tank": return <Tank el={el} start={start} />;
    case "plate": return <Plate el={el} start={start} />;
    case "downline": return <Downline el={el} start={start} />;
    case "slice": return <Slice el={el} start={start} />;
    case "hoursbar": return <HoursBar el={el} start={start} />;
    case "rings2": return <Rings2 el={el} start={start} />;
    case "capped": return <Capped el={el} start={start} />;
    case "flame": return <Flame el={el} start={start} />;
    case "winter": return <Winter el={el} start={start} />;
    case "dawn": return <Dawn el={el} start={start} />;
    case "clockback": return <ClockBack el={el} start={start} />;
    case "vise": return <Vise el={el} start={start} />;
    case "resize": return <Resize el={el} start={start} />;
    case "calmline": return <CalmLine el={el} start={start} />;
    case "todo3": return <Todo3 el={el} start={start} />;
    case "tabs": return <Tabs el={el} start={start} />;
    case "fillword": return <FillWord el={el} start={start} />;
    case "daycurve": return <DayCurve el={el} start={start} />;
    case "kin3": return <Kin3 el={el} start={start} />;
    case "duelbars": return <DuelBars el={el} start={start} />;
    case "bolt": return <Bolt el={el} start={start} />;
    case "hourtape": return <HourTape el={el} start={start} />;
    case "release": return <Release el={el} start={start} />;
    case "seesaw": return <Seesaw el={el} start={start} />;
    case "plusburst": return <PlusBurst el={el} start={start} />;
    case "uturn": return <UTurn el={el} start={start} />;
    case "stars5": return <Stars5 el={el} start={start} />;
    case "deep": return <Deep el={el} start={start} />;
    case "zones3": return <Zones3 el={el} start={start} />;
    case "caution": return <Caution el={el} start={start} />;
    case "swap": return <Swap el={el} start={start} />;
    case "lagword": return <LagWord el={el} start={start} />;
    case "surge": return <Surge el={el} start={start} />;
    case "buffer": return <Buffer el={el} start={start} />;
    case "askcon": return <AskCon el={el} start={start} />;
    case "droop": return <Droop el={el} start={start} />;
    case "sliderdown": return <SliderDown el={el} start={start} />;
    case "dusk": return <Dusk el={el} start={start} />;
    case "slots": return <Slots el={el} start={start} />;
    case "bump3": return <Bump3 el={el} start={start} />;
    case "snip": return <Snip el={el} start={start} />;
    case "notif": return <Notif el={el} start={start} />;
    case "glitch": return <Glitch el={el} start={start} />;
    case "dotsok": return <DotsOk el={el} start={start} />;
    case "morphfit": return <MorphFit el={el} start={start} />;
    case "raysdown": return <RaysDown el={el} start={start} />;
    case "sunbeams": return <SunBeams el={el} start={start} />;
    case "blinds": return <Blinds el={el} start={start} />;
    case "crownq": return <CrownQ el={el} start={start} />;
    case "poll2": return <Poll2 el={el} start={start} />;
    case "proscons2": return <ProsCons2 el={el} start={start} />;
    case "tags4": return <Tags4 el={el} start={start} />;
    case "deflate": return <Deflate el={el} start={start} />;
    case "numroll": return <NumRoll el={el} start={start} />;
    case "cracks": return <Cracks el={el} start={start} />;
    case "sameboth": return <SameBoth el={el} start={start} />;
    case "relearn": return <Relearn el={el} start={start} />;
    case "sustain": return <Sustain el={el} start={start} />;
    case "marquee": return <Marquee el={el} start={start} />;
    case "backword": return <BackWord el={el} start={start} />;
    case "sparkle": return <Sparkle el={el} start={start} />;
    case "mirrorflip": return <MirrorFlip el={el} start={start} />;
    case "burst": return <Burst el={el} start={start} />;
    case "rewind2": return <Rewind2 el={el} start={start} />;
    case "scribble2": return <Scribble2 el={el} start={start} />;
    case "undervalue": return <Undervalue el={el} start={start} />;
    case "qring": return <QRing el={el} start={start} />;
    case "shuffle": return <Shuffle el={el} start={start} />;
    case "duotile": return <DuoTile el={el} start={start} />;
    case "muscle3": return <Muscle3 el={el} start={start} />;
    case "stampok": return <StampOk el={el} start={start} />;
    case "forge": return <Forge el={el} start={start} />;
    case "joint": return <Joint el={el} start={start} />;
    case "relief": return <Relief el={el} start={start} />;
    case "toggle": return <Toggle el={el} start={start} />;
    case "steps3": return <Steps3 el={el} start={start} />;
    case "nerves": return <Nerves el={el} start={start} />;
    case "foundation": return <Foundation el={el} start={start} />;
    case "improve2": return <Improve2 el={el} start={start} />;
    case "levelbar": return <LevelBar el={el} start={start} />;
    case "chip": return <Chip el={el} start={start} />;
    case "offloop": return <OffLoop el={el} start={start} />;
    case "sonar": return <Sonar el={el} start={start} />;
    case "regrid": return <Regrid el={el} start={start} />;
    case "plusstack": return <PlusStack el={el} start={start} />;
    case "steady2": return <Steady2 el={el} start={start} />;
    case "starfall": return <StarFall el={el} start={start} />;
    case "bulboff": return <BulbOff el={el} start={start} />;
    case "pinmap": return <PinMap el={el} start={start} />;
    case "yearroll": return <YearRoll el={el} start={start} />;
    case "paperscan": return <PaperScan el={el} start={start} />;
    case "ticklist": return <TickList el={el} start={start} />;
    case "aura": return <Aura el={el} start={start} />;
    case "taiji": return <Taiji el={el} start={start} />;
    case "noexpert": return <NoExpert el={el} start={start} />;
    case "hourglass": return <Hourglass el={el} start={start} />;
    case "lifeline": return <LifeLine el={el} start={start} />;
    case "fanclips": return <FanClips el={el} start={start} />;
    case "hilite": return <Hilite el={el} start={start} />;
    case "notecard": return <NoteCard el={el} start={start} />;
    case "stickers": return <Stickers el={el} start={start} />;
    case "polaroids": return <Polaroids el={el} start={start} />;
    case "askarrow": return <AskArrow el={el} start={start} />;
    case "planner": return <Planner el={el} start={start} />;
    case "tagcloud": return <TagCloud el={el} start={start} />;
    case "swap3": return <Swap3 el={el} start={start} />;
    case "searchbar": return <SearchBar el={el} start={start} />;
    case "lensclip": return <LensClip el={el} start={start} />;
    case "settle2": return <Settle2 el={el} start={start} />;
    case "emg": return <Emg el={el} start={start} />;
    case "focusin": return <FocusIn el={el} start={start} />;
    case "stripclip": return <StripClip el={el} start={start} />;
    case "weak2": return <Weak2 el={el} start={start} />;
    case "uparrow": return <UpArrow el={el} start={start} />;
    case "verdict": return <Verdict el={el} start={start} />;
    case "sidelist": return <SideList el={el} start={start} />;
    case "sidesteps": return <SideSteps el={el} start={start} />;
    case "stops3": return <Stops3 el={el} start={start} />;
    case "opener": return <Opener el={el} start={start} />;
    case "bignum": return <BigNum el={el} start={start} />;
    case "sprout": return <Sprout el={el} start={start} />;
    case "pathsteps": return <PathSteps el={el} start={start} />;
    case "flow3": return <Flow3 el={el} start={start} />;
    case "eline": return <ELine el={el} start={start} />;
    case "ehook": return <EHook el={el} start={start} />;
    case "echap": return <EChap el={el} start={start} />;
    case "etrio": return <ETrio el={el} start={start} />;
    case "eprop": return <EProp el={el} start={start} />;
    case "etags": return <ETags el={el} start={start} />;
    case "eboard": return <EBoard el={el} start={start} />;
    case "emood": return <EMood el={el} start={start} />;
    case "esolve": return <ESolve el={el} start={start} />;
    case "epage": return <EPage el={el} start={start} />;
    case "espread": return <ESpread el={el} start={start} />;
    case "eharmony": return <EHarmony el={el} start={start} />;
    case "ebehind": return <EBehind el={el} start={start} />;
    case "ewords": return <EWords el={el} start={start} />;
    case "egauge": return <EGauge el={el} start={start} />;
    case "eindex": return <EIndex el={el} start={start} />;
    case "ewatch": return <EWatch el={el} start={start} />;
    case "etiles": return <ETiles el={el} start={start} />;
    case "elab": return <ELab el={el} start={start} />;
    case "etech": return <ETech el={el} start={start} />;
    case "eheart": return <EHeart el={el} start={start} />;
    case "eneuro": return <ENeuro el={el} start={start} />;
    case "enight": return <ENight el={el} start={start} />;
    case "escan": return <EScan el={el} start={start} />;
    case "einst": return <EInst el={el} start={start} />;
    case "ecount": return <ECount el={el} start={start} />;
    case "espot": return <ESpot el={el} start={start} />;
    case "equarter": return <EQuarter el={el} start={start} />;
    case "esprout": return <ESprout el={el} start={start} />;
    case "ering": return <ERing el={el} start={start} />;
    case "eday": return <EDay el={el} start={start} />;
    case "emeter": return <EMeter el={el} start={start} />;
    case "eface": return <EFace el={el} start={start} />;
    case "efesta": return <EFesta el={el} start={start} />;
    case "eweb": return <EWeb el={el} start={start} />;
    case "eback": return <EBack el={el} start={start} />;
    case "elist": return <EList el={el} start={start} />;
    case "ebody": return <EBody el={el} start={start} />;
    case "ebars": return <EBars el={el} start={start} />;
    case "etoggle": return <EToggle el={el} start={start} />;
    case "etrack": return <ETrack el={el} start={start} />;
    case "egrid": return <EGrid el={el} start={start} />;
    case "typeback": return <TypeBack el={el} start={start} />;
    case "chatpair": return <ChatPair el={el} start={start} />;
    case "covertitle": return <CoverTitle el={el} start={start} />;
    case "sync": return <Sync el={el} start={start} />;
    case "week": return <Week el={el} start={start} />;
    default: return <ElementView el={el} start={start} />;
  }
};

/** Il master (già montato con FFmpeg) scorre continuo: niente seek tra i tagli, niente lampi. */
const Master: React.FC<{ src: string; total: number; fade?: number; grade?: string }> = ({ src, total, fade, grade }) => {
  const frame = useCurrentFrame();
  const tail = fade ?? secToFrames(0.5);
  const volume = interpolate(frame, [total - tail, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <OffthreadVideo src={staticFile(src)} volume={volume} style={{ width: "100%", height: "100%", filter: grade }} />;
};

export const CNReel: React.FC<CNReelProps> = (p) => {
  const { fps } = useVideoConfig();
  // con `intro` il reel si apre con una scheda a tutto schermo: il video (e tutti i suoi tempi) parte dopo quei fotogrammi
  const introF = p.intro ? Math.round(p.intro.seconds * fps) : 0;
  const frame = useCurrentFrame() - introF;
  const tailF = tailFrames(p.tailSeconds);
  const { items, total } = useMemo(() => layout(p.segments, p.blendFrames, tailF), [p.segments, p.blendFrames, tailF]);
  const words = useMemo(() => remapWords(p.words, items, p.wordFix, p.wordOffset), [p.words, items, p.wordFix, p.wordOffset]);
  const starts = useMemo(() => p.elements.map((el) => resolveStart(el, words)), [p.elements, words]);
  const ctaFrames = Math.round(p.ctaSeconds * fps);
  // la CTA parte al taglio e sale dal basso mentre il video (coda) continua sotto; con `tailHold` parte quei secondi dopo il taglio
  // (respiro dopo l'ultima parola: Ross 18/11, «stacco troppo netto prima della CTA»)
  // con `ctaLead` il pannello comincia a salire PRIMA della fine del parlato e finisce di coprire nella coda: dopo l'ultima parola non resta
  // video «muto» (Ross 24/11: «si vede che parla ma non c'è suono», «stacco troppo netto»)
  const lead = p.ctaLead !== undefined ? Math.round(p.ctaLead * fps) : -1;
  const xfade = p.ctaLead !== undefined ? Math.max(6, tailF + lead) : Math.max(9, tailF - Math.round((p.tailHold ?? 0) * fps));
  const tailPush = 1;
  // ingresso fluido della CTA (Ross 15/12): mentre il foglio sale, tutta la scena arretra un poco e si sfoca: il passaggio al
  // rallentatore della coda non si legge più come un blocco e la posa successiva di Daniele non si distingue
  const settle = p.ctaLead !== undefined && ctaFrames > 0 && p.layer === undefined ? interpolate(frame, [total - xfade, total - 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.3, 0, 0.2, 1) }) : 0;
  const videoFade = 1; // niente dissolvenza verde sul video: il pannello della CTA lo copre salendo
  // camera del titolo spezzato: il video scende sotto la scheda a tutta larghezza (la testa resta intera)
  let cam = 0;
  p.elements.forEach((el, i) => { if (el.kind === "split") cam = Math.max(cam, splitCamera(frame, starts[i], Math.round(el.dur * fps))); });
  const camShift = H * SPLIT_CARD_H * cam;
  // push-in lento durante l'hook (tutto in Remotion: niente doppia immagine al rilascio)
  const hookF = p.hook ? Math.round(p.hook.dur * fps) : 0;
  const hookZoom = p.hookZoom && hookF ? interpolate(frame, [0, hookF, hookF + 15], [1, p.hookZoom, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }) : 1;

  // avvicinamenti lenti nei passaggi senza grafica; `hard` = stacco ravvicinato netto (entra ed esce di colpo: cambio di inquadratura
  // nei passaggi di concetto e sui tagli interni, secondo giro del 14/12)
  let zoom = 1, zoomDy = 0;
  (p.zooms ?? []).forEach((z) => { const a = Math.round(z.at * fps), b = a + Math.round(z.dur * fps); const k = z.hard ? (frame >= a && frame < b ? 1 : 0) : interpolate(frame, [a, b - 14, b], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }); if (1 + (z.scale - 1) * k > zoom) { zoom = 1 + (z.scale - 1) * k; zoomDy = z.oy !== undefined ? (0.3 - z.oy) * (zoom - 1) * H : 0; } });

  // schianto: scossa della camera sull'urto della parola
  let shake = { dx: 0, dy: 0, sc: 1 };
  p.elements.forEach((el, i) => { if (el.kind === "slam") { const sh = slamShake(frame, slamImpact({ ...el, onAt: resolveCues(el, starts[i], words) } as Extract<Element, { kind: "slam" }>, starts[i], fps)); if (sh.sc !== 1) shake = sh; } });

  // stile «pro»: scossa sull'urto delle parole grandi (`tier` a schianto)
  const pro = p.look === "pro";
  if (pro) { const hits = p.elements.flatMap((el, i) => (el.kind === "tier" ? tierImpacts({ ...el, onAt: resolveCues(el, starts[i], words) } as Extract<Element, { kind: "tier" }>, starts[i], fps) : [])); const sh = proShake(frame, hits); if (sh.sc !== 1) shake = sh; }
  const sfx = useMemo(() => (p.sfx ?? []).map((s) => ({ frame: resolveStart({ at: s.at, word: s.word, dur: 1, kind: "pill", text: "" } as Element, words) + Math.round((s.off ?? 0) * fps), file: s.file, vol: s.vol })), [p.sfx, words, fps]);

  // orbita: il video continua a scorrere ma arretra (ancorato in basso), su fondo brand
  let orb = 0, orbBack = 0.72;
  p.elements.forEach((el, i) => { if (el.kind === "orbit") { const z = orbitCam(el, starts[i], frame, fps); if (z > orb) { orb = z; orbBack = el.back ?? 0.72; } } });
  const orbScale = 1 - (1 - orbBack) * orb;
  // selfie: mentre una grafica occupa la fascia bassa (tutte tranne parole sopra la testa, pannello laterale e muro) niente sottotitoli
  const capHidden = p.elements.some((el, i) => {
    const l = frame - starts[i];
    if (el.hideCapsFrom !== undefined) return l >= Math.round(el.hideCapsFrom * fps) && l < Math.round(el.dur * fps) + 2;
    if (!el.hideCaps && (!p.capHideOnGfx || el.kind === "side" || el.kind === "wall" || (el.kind === "topword" && el.zone !== "strip"))) return false;
    return l >= -2 && l < Math.round(el.dur * fps) + 2;
  });
  // pannello laterale: il video si ritira a sinistra (sempre visibile) e lascia la colonna di destra a un elenco o a una mappa
  let sd = 0;
  p.elements.forEach((el, i) => { if (el.kind === "side") { const l = frame - starts[i], d = Math.round(el.dur * fps); if (l >= 0 && l < d) sd = Math.max(sd, sideK(l, d)); } });

  // export a livelli (CapCut): fondo trasparente, niente video, solo il livello chiesto
  const L = p.layer, only = (k: number | string) => L === undefined || L === k;
  return (
    <ProCtx.Provider value={{ serif: p.font2 === "serif" }}>
    <AbsoluteFill style={{ background: L === undefined || L === "video" ? "#2F4D1E" : "transparent", fontFamily: "Blinker, sans-serif" }}>
      <Sequence from={introF} durationInFrames={total} layout="none">
        <AbsoluteFill style={settle > 0 ? { transform: `scale(${1 - 0.045 * settle})`, transformOrigin: "50% 38%", filter: `blur(${(settle * 9).toFixed(2)}px) brightness(${(1 - 0.22 * settle).toFixed(3)})`, borderRadius: 40 * settle, overflow: "hidden" } : undefined}>
        {cam > 0 ? <AbsoluteFill style={{ background: "#E9E4D2", opacity: cam }} /> : null}
        {orb > 0 || sd > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg,#1C3D15 0%,#0B0F0A 100%)" }} /> : null}
        <AbsoluteFill style={{ transform: `translate(${sd * SIDE.x}px, ${sd * SIDE.y}px) scale(${1 - (1 - SIDE.scale) * sd})`, transformOrigin: "0 0", borderRadius: sd > 0 ? 60 * sd : 0, overflow: sd > 0 ? "hidden" : "visible" }}>
        <AbsoluteFill style={{ transform: `scale(${orbScale})`, transformOrigin: "50% 100%", borderRadius: 44 * orb, overflow: "hidden", boxShadow: orb > 0 ? "0 -20px 80px rgba(0,0,0,0.6)" : "none" }}>
        <AbsoluteFill style={{ opacity: videoFade, transform: `translate(${shake.dx}px, ${camShift + shake.dy + zoomDy}px) scale(${hookZoom * shake.sc * tailPush * zoom})`, transformOrigin: "50% 30%" }}>
          {p.web ? <WebStage master={p.master} web={p.web} total={total} fade={Math.min(tailF, 15)} cuts={items.map((x) => x.start)} grade={pro ? GRADE : undefined} video={only("video")} /> : only("video") ? <Master src={p.master} total={total} fade={p.ctaLead !== undefined ? Math.min(tailF, 15) : undefined} grade={pro ? GRADE : undefined} /> : null}
        </AbsoluteFill>
        </AbsoluteFill>
        </AbsoluteFill>
        {/* reel a finestra: i bordi del video sfumano nel verde del fondo (niente riga netta tra video e fasce) */}
        {p.winFeather && only("video") ? [0, 1].map((b) => { const h = b ? p.winFeather! : p.winFeatherTop ?? p.winFeather!; return <div key={b} style={{ position: "absolute", left: 0, width: 1080, top: b ? 1380 - h : 580, height: h, background: `linear-gradient(${b ? 0 : 180}deg, #49762E 0%, rgba(73,118,46,0.75) 30%, rgba(73,118,46,0) 100%)` }} />; }) : null}
        {pro && !p.web && only("video") ? <Vignette /> : null}
        {pro && only("video") ? <Sfx list={sfx} /> : null}
        {p.hook ? <Hook hook={p.hook} /> : null}
        <AbsoluteFill style={{ transform: `translateY(${p.gfxShift ?? 0}px) scale(${p.gfxScale ?? 1})`, transformOrigin: `50% ${H * 0.44}px` }}>
          {/* l'intestazione sparisce 1,3 s prima della fine del parlato e non torna per pochi fotogrammi dopo l'ultima grafica */}
          {p.winHeader && only("header") ? <WinHeader {...p.winHeader} show={Math.min(...p.elements.map((el, i) => { const l = frame - starts[i], d = Math.round(el.dur * fps); return l < -8 ? Math.min(1, (-8 - l) / 6) : l > d + 2 ? Math.min(1, (l - d - 2) / 6) : 0; }), 1) * Math.min(1, Math.max(0, (total - tailF - 40 - frame) / 6))} /> : null}
          {p.elements.map((el, i) => (FULLSCREEN.has(el.kind) || !only(i) ? null : el.dy || el.shiftAt !== undefined ? (
            <AbsoluteFill key={i} style={{ transform: `translateY(${(el.dy ?? 0) + (el.shiftAt !== undefined && frame - starts[i] >= Math.round(el.shiftAt * fps) ? el.shiftDy ?? 0 : 0)}px)` }}><AnyElement el={{ ...el, onAt: resolveCues(el, starts[i], words) } as Element} start={starts[i]} /></AbsoluteFill>
          ) : (
            <AnyElement key={i} el={{ ...el, onAt: resolveCues(el, starts[i], words) } as Element} start={starts[i]} />
          )))}
        </AbsoluteFill>
        {/* le grafiche a tutto schermo non si spostano né si rimpiccioliscono: devono coprire tutto il fotogramma (Ross 11/11: banda in alto) */}
        {p.elements.map((el, i) => (FULLSCREEN.has(el.kind) && only(i) ? (
          <AnyElement key={i} el={{ ...el, onAt: resolveCues(el, starts[i], words) } as Element} start={starts[i]} />
        ) : null))}
        {capHidden || !only("caps") ? null : (
          <AbsoluteFill style={{ transform: `translateY(${p.capShift ?? 0}px)` }}>
            {pro ? <CaptionsPro words={words} size={p.capSize} endFrame={total - 4} startFrame={Math.round((p.capFrom ?? 0) * fps)} gfx={p.capQuiet ? p.elements.map((el, i) => [starts[i] - 2, starts[i] + Math.round(el.dur * fps) + 2] as [number, number]) : undefined} /> : <Captions words={words} size={p.capSize} endFrame={total - 4} startFrame={Math.round((p.capFrom ?? 0) * fps)} />}
          </AbsoluteFill>
        )}
        {p.banner && only("banner") ? <Banner {...p.banner} /> : null}
        </AbsoluteFill>
      </Sequence>
      {/* ctaSeconds: 0 = reel senza pannello finale (video «spontanei»: la chiusa la dice chi parla) */}
      {ctaFrames > 0 && only("cta") ? (
        <Sequence from={introF + total - xfade} durationInFrames={ctaFrames + xfade} layout="none">
          <CTA cta={p.cta} frames={ctaFrames} soft={p.ctaLead !== undefined} rise={p.ctaLead !== undefined ? xfade : undefined} />
        </Sequence>
      ) : null}
      {p.intro && only("intro") ? <Intro frames={introF} kicker={p.intro.kicker} lines={p.intro.lines} accent={p.intro.accent} /> : null}
    </AbsoluteFill>
    </ProCtx.Provider>
  );
};

export const reelDuration = (p: CNReelProps) => layout(p.segments, p.blendFrames, tailFrames(p.tailSeconds)).total + Math.round(p.ctaSeconds * FPS) + (p.intro ? Math.round(p.intro.seconds * FPS) : 0);
