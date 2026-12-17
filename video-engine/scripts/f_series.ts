// Serie montate con il master per inquadratura (scripts/cn_master_shots.py): F = YTCN 22, G = YTCN 26, H = YTCN 32, J = YTCN 30, K = YTCN 27, M = YTCN 36, N = YTCN 31, P = YTCN 33, Q = YTCN 28, W = webinar del 17 novembre (master orizzontale: scripts/w_master.py).
// La cartella di lavoro (work/<video>, public/<video>, out/<video>) si ricava dal sorgente del reel.
import { REELS22 } from "../src/cn/reels22";
import { REELS26 } from "../src/cn/reels26";
import { REELS32 } from "../src/cn/reels32";
import { REELS30 } from "../src/cn/reels30";
import { REELS27 } from "../src/cn/reels27";
import { REELS36 } from "../src/cn/reels36";
import { REELS31 } from "../src/cn/reels31";
import { REELS33 } from "../src/cn/reels33";
import { REELS28 } from "../src/cn/reels28";
import { REELSW } from "../src/cn/reelsW";
export const ALL = [...REELS22, ...REELS26, ...REELS32, ...REELS30, ...REELS27, ...REELS36, ...REELS31, ...REELS33, ...REELS28, ...REELSW];
export const dirOf = (r: { props: { src: string } }) => r.props.src.split("/")[0];
