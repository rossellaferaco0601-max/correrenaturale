// Stile «pro»: rifà SOLO l'audio di un reel già renderizzato (voce del master + suoni `sfx` + clic della CTA) e lo rimonta sul video grezzo
// di una versione precedente, senza rifare il render. Serve quando una correzione tocca solo i suoni (Ross 5/12: «troppo alti, troppi,
// sempre gli stessi»). Stessi tempi del motore: i suoni si agganciano alle parole con resolveStart, la voce sfuma negli ultimi fotogrammi
// del master, il clic della CTA parte a T_TAP + 4 fotogrammi dall'inizio del pannello.
// Uso: npx tsx scripts/h_audio.ts H1-segreto v1 v2     → out/<serie>/H1-segreto_v2_raw.mp4 (poi scripts/cn_finish.sh ID v2)
import { execFileSync } from "node:child_process";
import { ALL, dirOf } from "./f_series";
import { layout, remapWords, resolveStart, tailFrames } from "../src/cn/timeline";
import type { Element } from "../src/cn/types";
const [id, from, to] = process.argv.slice(2);
const r = ALL.find((x) => x.id === id)!; const p = r.props, dir = `out/${dirOf(r)}`;
const tailF = tailFrames(p.tailSeconds), { items, total } = layout(p.segments, p.blendFrames, tailF);
const words = remapWords(p.words, items, p.wordFix, p.wordOffset);
const lead = p.ctaLead !== undefined ? Math.round(p.ctaLead * 30) : -1, xfade = p.ctaLead !== undefined ? Math.max(6, tailF + lead) : Math.max(9, tailF - Math.round((p.tailHold ?? 0) * 30));
const T_TAP = 138, ctaF = Math.round(p.ctaSeconds * 30), dur = (total + ctaF) / 30, fade = p.ctaLead !== undefined ? Math.min(tailF, 15) : 15;
const list = (p.sfx ?? []).map((s) => ({ f: Math.max(0, resolveStart({ at: s.at, word: s.word, dur: 1, kind: "pill", text: "" } as Element, words) + Math.round((s.off ?? 0) * 30)), file: `public/rs/assets/sfx/${s.file}.mp3`, vol: s.vol ?? 0.4 }));
if (ctaF > 0) list.push({ f: total - xfade + T_TAP + 4, file: "public/sfx/click.wav", vol: 0.8 });
const args = ["-loglevel", "error", "-y", "-i", `${dir}/${id}_${from}_raw.mp4`, "-i", `public/${p.master}`];
list.forEach((s) => args.push("-i", s.file));
const fc = [`[1:a]atrim=0:${(total / 30).toFixed(4)},afade=t=out:st=${((total - fade) / 30).toFixed(4)}:d=${(fade / 30).toFixed(4)},aresample=48000,aformat=channel_layouts=stereo[v0]`];
list.forEach((s, i) => fc.push(`[${i + 2}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${s.vol},adelay=${Math.round((s.f / 30) * 1000)}:all=1[s${i}]`));
fc.push(`[v0]${list.map((_, i) => `[s${i}]`).join("")}amix=inputs=${list.length + 1}:normalize=0:duration=longest,apad,atrim=0:${dur.toFixed(4)}[a]`);
args.push("-filter_complex", fc.join(";"), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-t", dur.toFixed(4), `${dir}/${id}_${to}_raw.mp4`);
execFileSync("ffmpeg", args, { stdio: "inherit" });
console.log(`${dir}/${id}_${to}_raw.mp4: ${list.length} suoni (${list.map((s) => `${(s.f / 30).toFixed(2)}s ${s.file.split("/").pop()!.replace(/\..*/, "")} ${s.vol}`).join(" · ")})`);
