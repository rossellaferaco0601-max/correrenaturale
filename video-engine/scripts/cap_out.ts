// Serie LC · reel «Leggi la caption» (21/12): fogli di controllo e file di consegna, con un solo bundle e un reel alla volta.
// Uso: npx tsx scripts/cap_out.ts schede             → video-editing/consegne/caption/SCHEDE.md
//      npx tsx scripts/cap_out.ts fogli [ID …]     → out/chk/cap/st/<ID>.jpg (inizio, metà, fine del reel + copertina) da GUARDARE
//      npx tsx scripts/cap_out.ts consegna v1 [ID …] → out/caption/consegna/<ID>_v1.mp4 (muto, con traccia audio silenziosa),
//                                                     <ID>_copertina.jpg, <ID>_didascalia.txt (+ copertina e didascalia in video-editing/consegne/caption/)
import { bundle } from "@remotion/bundler";
import { renderStill, renderMedia, selectComposition, openBrowser } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import path from "node:path";
import { CAP_REELS as LC } from "../src/cn/reelsCap";
import { S_REELS } from "../src/cn/reelsS";

// SERIE=S: serie «storie del runner» (src/cn/reelsS.ts), cartelle out/storie e video-editing/consegne/storie
const S = process.env.SERIE === "S";
const CAP_REELS: any[] = S ? S_REELS : LC;
const DIR = S ? "storie" : "caption", CHK = S ? "out/chk/storie" : "out/chk/cap/st";

const [mode, ...rest] = process.argv.slice(2);
const ver = mode === "consegna" ? rest.shift()! : "";
const reels = rest.length ? CAP_REELS.filter((r) => rest.includes(r.id) || rest.includes(r.id.split("-")[0])) : CAP_REELS;
const ff = (...a: string[]) => execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", ...a]);

(async () => {
  if (mode === "schede" && !S) {   // schede per la dashboard, nel formato fisso (riga in grassetto + un paragrafo)
    const righe = CAP_REELS.map((r) => `**${r.id.replace("-", " ")} · ${r.giorno} · CTA ${r.cta}**\n${r.tipo} (da ${r.fonte}). Titolo a schermo: «${[...r.props.lines, r.props.box].join(" ")}». ${r.tema}\n`);
    writeFileSync("../video-editing/consegne/caption/SCHEDE.md", `## Reel «Leggi la caption» (serie LC, ${CAP_REELS.length} reel, dal 21/12; LC21-LC45 «i dubbi dei runner» il 22/12)\n\n${righe.join("\n")}`);
    console.log("schede scritte:", CAP_REELS.length); process.exit(0);
  }
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), symlinkPublicDir: true } as any);
  const browser = await openBrowser("chrome", { browserExecutable: process.env.REMOTION_BROWSER ?? "/opt/pw-browsers/chromium", chromiumOptions: { gl: "swangle" } });
  const still = async (id: string, frame: number, output: string, scale: number) => {
    const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser });
    await renderStill({ composition, serveUrl, output, frame: Math.min(frame, composition.durationInFrames - 1), imageFormat: "jpeg", jpegQuality: 92, scale, puppeteerInstance: browser, logLevel: "error" });
  };
  if (mode === "fogli") {
    mkdirSync(CHK, { recursive: true });
    for (const r of reels) {
      const fr: number[] = r.fogli ?? [0, Math.round(r.frames / 2), r.frames - 1], files: string[] = [];
      for (let i = 0; i < fr.length; i++) { const o = `${CHK}/_${r.id}_${i}.jpg`; await still(r.id, fr[i], o, 0.375); files.push(o); }
      const c = `${CHK}/_${r.id}_c.jpg`; await still(`${r.id}-copertina`, 0, c, 0.375); files.push(c);
      ff(...files.flatMap((f) => ["-i", f]), "-filter_complex", `hstack=inputs=${files.length}`, "-q:v", "3", `${CHK}/${r.id}.jpg`);
      files.forEach((f) => rmSync(f)); console.log("foglio", r.id);
    }
  } else if (mode === "consegna") {
    const OUT = `out/${DIR}/consegna`, DOC = `../video-editing/consegne/${DIR}`;
    mkdirSync(OUT, { recursive: true }); mkdirSync(DOC, { recursive: true }); mkdirSync(`out/${DIR}/raw`, { recursive: true });
    for (const r of reels) {
      const composition = await selectComposition({ serveUrl, id: r.id, puppeteerInstance: browser });
      const raw = `out/${DIR}/raw/${r.id}.mp4`, fin = `${OUT}/${r.id}_${ver}.mp4`;
      await renderMedia({ composition, serveUrl, codec: "h264", crf: 16, muted: true, outputLocation: raw, puppeteerInstance: browser, logLevel: "error", concurrency: 2 });
      // traccia audio silenziosa: alcuni telefoni e Instagram trattano male i file senza audio
      ff("-i", raw, "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-shortest", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", fin);
      rmSync(raw);
      await still(`${r.id}-copertina`, 0, `${OUT}/${r.id}_copertina.jpg`, 1);
      copyFileSync(`${OUT}/${r.id}_copertina.jpg`, `${DOC}/${r.id}_copertina.jpg`);
      // didascalia vuota = nei video Daniele non risponde al titolo: non si scrive nessun file (si chiede una fonte a Ross)
      if (r.didascalia) { writeFileSync(`${OUT}/${r.id}_didascalia.txt`, r.didascalia + "\n"); copyFileSync(`${OUT}/${r.id}_didascalia.txt`, `${DOC}/${r.id}_didascalia.txt`); }
      console.log("pronto", fin, r.didascalia.length, "caratteri di didascalia");
    }
  } else console.log("uso: cap_out.ts fogli [ID …] | consegna v1 [ID …]");
  await browser.close({ silent: true } as any);
  process.exit(0);
})();
