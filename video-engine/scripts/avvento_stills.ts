// Fogli di controllo del calendario dell'Avvento: un solo bundle, più fotogrammi.  Uso: npx tsx scripts/avvento_stills.ts Avvento-01 out/avv/s 0,40,66 [scala]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import { rmSync } from "node:fs";
(async () => {
  const [id, dir, frames, scale] = process.argv.slice(2);
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), symlinkPublicDir: true } as any);   // collegamento, NON copia: public pesa diversi GB
  const composition = await selectComposition({ serveUrl, id, browserExecutable: process.env.REMOTION_BROWSER ?? "/opt/pw-browsers/chromium" });
  for (const f of frames.split(",").map(Number)) {
    await renderStill({ composition, serveUrl, frame: f, output: `${dir}/${id}_${String(f).padStart(3, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 88, scale: Number(scale ?? 0.5), browserExecutable: process.env.REMOTION_BROWSER ?? "/opt/pw-browsers/chromium" });
  }
  if (serveUrl.includes("remotion-webpack-bundle")) rmSync(serveUrl, { recursive: true, force: true });
  console.log("fatti", frames);
  process.exit(0);
})();
