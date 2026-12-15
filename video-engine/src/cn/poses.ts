/* Punti del corpo seguiti fotogramma per fotogramma (scripts/ai/pose.py): {from: secondo del master, pts: [fotogramma][punto][x, y]}.
   Punti: naso, spalla sx, spalla dx, gomito sx, gomito dx, polso sx, polso dx, mano sx, mano dx («sx»/«dx» della PERSONA). */
import m2test from "./poses/M2_test.json";
export const POSES: Record<string, { from: number; pts: number[][][] }> = { M2_test: m2test as { from: number; pts: number[][][] } };
