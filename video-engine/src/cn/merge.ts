import type { CNReelProps, Element, Seg } from "./types";

/* Unire reel già montati in uno più lungo (Ross 6/12 sera: «combinali per farne meno reel ma che abbiano più senso»).
   Le grafiche e i suoni di un reel vecchio si portano nel reel nuovo passando dal tempo del SORGENTE: tempo del reel vecchio → tempo del
   sorgente (con i tagli vecchi) → tempo del reel nuovo (con i tagli nuovi). Quello che cade fuori dai tagli nuovi si perde. */
type Sfx = NonNullable<CNReelProps["sfx"]>[number];
const r4 = (x: number) => Math.round(x * 10000) / 10000;

/** secondi del reel (tagli `from`) → secondi del reel con i tagli `to`; null se quel momento del sorgente non c'è più */
export const remapTime = (t: number, from: Seg[], to: Seg[]): number | null => {
  let acc = 0;
  for (const s of from) {
    const d = s.to - s.from;
    if (t < acc + d - 1e-6) {
      const src = s.from + (t - acc);
      let acc2 = 0;
      for (const n of to) { if (src >= n.from - 1e-6 && src < n.to - 1e-6) return r4(acc2 + (src - n.from)); acc2 += n.to - n.from; }
      return null;
    }
    acc += d;
  }
  return null;
};

/** secondi del SORGENTE → secondi del reel con i tagli `segs` (per scrivere le grafiche nuove di un reel a più pezzi con i tempi del sorgente) */
export const fromSrc = (src: number, segs: Seg[]): number => {
  let acc = 0;
  for (const s of segs) { if (src >= s.from - 1e-6 && src < s.to + 1e-6) return r4(acc + src - s.from); acc += s.to - s.from; }
  throw new Error(`tempo ${src} fuori dai tagli`);
};

/** grafiche e suoni di un reel vecchio nei tempi del reel nuovo. `keep` sceglie le grafiche da portare (indice e grafica del reel vecchio). */
export const carry = (old: { props: Pick<CNReelProps, "segments" | "elements" | "sfx" | "zooms"> }, segs: Seg[], keep: (el: Element, i: number) => boolean = () => true) => {
  const els: Element[] = [], sfx: Sfx[] = [];
  old.props.elements.forEach((el, i) => {
    if (!keep(el, i)) return;
    const at = remapTime(el.at, old.props.segments, segs); if (at === null) return;
    const e = { ...el, at } as Element & { cutFrom?: number };
    if (e.cutFrom !== undefined) { const c = remapTime(e.cutFrom, old.props.segments, segs); e.cutFrom = c ?? at; }
    els.push(e);
  });
  (old.props.sfx ?? []).forEach((s) => { const at = remapTime(s.at, old.props.segments, segs); if (at !== null) sfx.push({ ...s, at }); });
  const zooms = (old.props.zooms ?? []).flatMap((z) => { const at = remapTime(z.at, old.props.segments, segs); return at === null ? [] : [{ ...z, at }]; });
  return { elements: els, sfx, zooms };
};
