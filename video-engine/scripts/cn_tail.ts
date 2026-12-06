// Correzione del SOLO FINALE di un reel già consegnato (Ross 6/12 sera: «la CTA si sovrappone alle ultime parole», su reel che per il resto
// vanno bene): si rifà il master con la coda nuova (rallentatore), si renderizzano con Remotion soltanto gli ultimi secondi (da `back`
// secondi prima della fine del parlato fino alla fine della CTA) e si attaccano al video già consegnato, che fino a lì resta identico.
// Poi l'audio si rifà per intero (voce del master + suoni + clic della CTA) con h_audio.ts, e la finitura con cn_finish.sh.
// Prima: props del reel aggiornate (tailSeconds/tailSlow/ctaLead, fine dell'ultimo taglio, eventuale CTA nuova) e master rifatto.
// Uso: npx tsx scripts/cn_tail.ts H1-segreto v3 v4 [back=1.6]     → out/<serie>/H1-segreto_v4_raw.mp4
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { ALL, dirOf } from "./f_series";
import { layout, tailFrames } from "../src/cn/timeline";
const [id, from, to, backS] = process.argv.slice(2);
const r = ALL.find((x) => x.id === id)!; const p = r.props, dir = `out/${dirOf(r)}`;
const tailF = tailFrames(p.tailSeconds), { total } = layout(p.segments, p.blendFrames, tailF), ctaF = Math.round(p.ctaSeconds * 30), end = total + ctaF;
const F0 = total - tailF - Math.round(+(backS ?? 1.6) * 30), old = `${dir}/consegna/${id}_${from}.mp4`, tail = `${dir}/${id}_tail.mp4`, tmp = `${dir}/${id}_tailtmp_raw.mp4`;
console.log(`${id}: parlato fino a ${((total - tailF) / 30).toFixed(2)} s, finale rifatto da ${(F0 / 30).toFixed(2)} s (fotogramma ${F0}) a ${(end / 30).toFixed(2)} s`);
execFileSync("npx", ["remotion", "render", id, tail, `--frames=${F0}-${end - 1}`, "--codec=h264", "--crf=16", "--muted", "--log=error"], { stdio: "inherit" });
// il primo fotogramma del finale nuovo deve coincidere con lo stesso fotogramma del video consegnato (stesso master, stesse grafiche)
const log = (() => { try { return execFileSync("bash", ["-c", `ffmpeg -hide_banner -i "${old}" -i "${tail}" -filter_complex "[0:v]select='eq(n\\,${F0})',setpts=PTS-STARTPTS[a];[1:v]select='eq(n\\,0)',setpts=PTS-STARTPTS[b];[a][b]psnr" -frames:v 1 -f null - 2>&1 | grep -o "average:[0-9.a-z]*"`], { encoding: "utf8" }).trim(); } catch { return "average:?"; } })();
const psnr = parseFloat(log.split(":")[1]); console.log(`giunzione: PSNR ${log.split(":")[1]} dB ${psnr >= 32 || log.includes("inf") ? "ok" : "✗ I DUE VIDEO NON COMBACIANO (master diverso?)"}`);
if (!(psnr >= 32 || log.includes("inf"))) process.exit(1);
execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", old, "-i", tail, "-filter_complex", `[0:v]trim=end_frame=${F0},setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0,fps=30[v]`, "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p", tmp], { stdio: "inherit" });
execFileSync("npx", ["tsx", "scripts/h_audio.ts", id, "tailtmp", to], { stdio: "inherit" });
rmSync(tail); rmSync(tmp);
