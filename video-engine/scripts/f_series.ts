// Serie montate con il master per inquadratura (scripts/cn_master_shots.py): F = YTCN 22, G = YTCN 26, H = YTCN 32, J = YTCN 30, K = YTCN 27.
// La cartella di lavoro (work/<video>, public/<video>, out/<video>) si ricava dal sorgente del reel.
import { REELS22 } from "../src/cn/reels22";
import { REELS26 } from "../src/cn/reels26";
import { REELS32 } from "../src/cn/reels32";
import { REELS30 } from "../src/cn/reels30";
import { REELS27 } from "../src/cn/reels27";
export const ALL = [...REELS22, ...REELS26, ...REELS32, ...REELS30, ...REELS27];
export const dirOf = (r: { props: { src: string } }) => r.props.src.split("/")[0];
