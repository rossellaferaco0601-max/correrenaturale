// Finale di ogni reel: fine vera dell'ultima parola, fine del taglio, inizio della parola dopo nel sorgente, stacco d'inquadratura più vicino.
// Serve per la regola della CTA (6/12): il taglio finisce almeno 0,15 s dopo l'ultima parola e prima della parola seguente.
// Uso: npx tsx scripts/cn_endinfo.ts H [J K …]   (prefissi di serie o ID interi)
import { readFileSync, existsSync } from "node:fs";
import { ALL, dirOf } from "./f_series";
const pre = process.argv.slice(2);
for (const r of ALL.filter((x) => pre.some((p) => x.id.startsWith(p)))) {
  const p = r.props, seg = p.segments[p.segments.length - 1], w = p.words.map((x) => ({ t: x.text, a: x.startMs / 1000, b: x.endMs / 1000 }));
  const inside = w.filter((x) => x.a >= seg.from - 0.05 && x.a < seg.to), last = inside[inside.length - 1], next = w.find((x) => x.a >= seg.to - 0.001);
  const sp = `work/${dirOf(r)}_shots.json`, shots: { from: number; to: number }[] = existsSync(sp) ? JSON.parse(readFileSync(sp, "utf8")) : [];
  const cut = shots.map((s) => s.to).filter((t) => t > (last?.b ?? 0) - 0.3 && t < seg.to + 1.2);
  const first = p.segments[0], w0 = w.filter((x) => x.a >= first.from - 0.05).slice(0, 6).map((x) => x.t).join(" ");
  console.log(`${r.id.padEnd(16)} ultima «${last?.t}» ${last?.b.toFixed(2)} · taglio ${seg.to.toFixed(2)} (+${(seg.to - (last?.b ?? 0)).toFixed(2)}) · dopo «${next?.t}» ${next?.a.toFixed(2)} · stacchi ${cut.map((c) => c.toFixed(2)).join(",") || "-"} · tail ${p.tailSeconds}/${p.tailSlow ?? "-"} lead ${p.ctaLead} · apre «${w0}»`);
}
