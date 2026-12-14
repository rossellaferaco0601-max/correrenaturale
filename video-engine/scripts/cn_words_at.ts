// Tempi (nel reel, in secondi) di ogni parola detta: serve per agganciare le grafiche a mano (`onAt`) quando la parola cade prima di `at`.
// Uso: npx tsx scripts/cn_words_at.ts N8-senzamale
import { ALL as R, } from "./f_series";
import { layout, remapWords, tailFrames } from "../src/cn/timeline";
for (const id of process.argv.slice(2)) { const p = R.find((x) => x.id === id)!.props; const { items } = layout(p.segments, p.blendFrames, tailFrames(p.tailSeconds));
  console.log(remapWords(p.words, items, p.wordFix, p.wordOffset).map((w) => `${(w.start / 30).toFixed(2)} ${w.text}`).join(" | ")); }
