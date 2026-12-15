import React from "react";

/* Disegni «a matita con il colore fuori registro» del restyling di novembre 2026 (pagine degli appunti del brand kit):
   contorno a inchiostro che si disegna + macchia di colore spostata di qualche pixel, come una stampa a due passate.
   Solo OGGETTI (uovo, farfalla, foglia…), mai persone. Tutti su una tela 160×160. */
export type DoodleKind = "egg" | "butterfly" | "leaf";
export type DoodleP = { kind: DoodleKind; size: number; draw?: number; crack?: number; flap?: number; ink?: string; fill?: string };

const EGG = "M80 14 C 108 14, 130 62, 130 96 C 130 126, 108 148, 80 148 C 52 148, 30 126, 30 96 C 30 62, 52 14, 80 14 Z";
const WING_UP = "M85 70 C 96 32, 142 20, 149 52 C 153 75, 118 87, 85 81 Z";
const WING_LOW = "M85 85 C 112 88, 135 101, 127 123 C 118 141, 92 123, 85 95 Z";
const LEAF = "M80 12 C 122 40, 126 100, 80 136 C 34 100, 38 40, 80 12 Z";

export const Doodle: React.FC<DoodleP> = ({ kind, size, draw = 1, crack = 0, flap = 0, ink = "#181F22", fill = "#D4FFBA" }) => {
  const d = Math.max(0, Math.min(1, draw)), fo = Math.max(0, Math.min(1, (d - 0.45) / 0.55));
  const line = (extra?: React.SVGProps<SVGPathElement>) => ({ fill: "none", stroke: ink, strokeWidth: 6.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - d, ...extra });
  const thin = (k: number) => ({ fill: "none", stroke: ink, strokeWidth: 4.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - Math.max(0, Math.min(1, k)) });
  const crk = Math.max(0, Math.min(1, crack));
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" style={{ display: "block", overflow: "visible" }}>
      {kind === "egg" ? (
        <>
          <path d={EGG} fill={fill} opacity={fo} transform="translate(8 6)" />
          <path d={EGG} {...line()} />
          <path d="M54 66 C 57 50, 63 40, 71 34" {...thin((d - 0.6) * 2.5)} />
          {crk > 0 ? (
            <>
              <path d="M31 92 L50 80 L64 98 L80 78 L96 98 L112 82 L129 94" fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crk} />
              <path d="M80 78 L74 58 L84 46" {...thin((crk - 0.5) * 2)} />
              <path d="M96 98 L104 116" {...thin((crk - 0.6) * 2.5)} />
            </>
          ) : null}
        </>
      ) : null}
      {kind === "butterfly" ? (
        <>
          {[1, -1].map((s) => (
            <g key={s} transform={`translate(80 0) scale(${(s * (1 - 0.62 * flap)).toFixed(3)} 1) translate(-80 0)`}>
              <path d={WING_UP} fill={fill} opacity={fo} transform="translate(7 6)" />
              <path d={WING_LOW} fill={fill} opacity={fo} transform="translate(7 6)" />
              <path d={WING_UP} {...line()} />
              <path d={WING_LOW} {...line()} />
              <circle cx={124} cy={55} r={7} fill={ink} opacity={fo} />
              <path d="M96 100 C 104 102, 112 106, 116 114" {...thin((d - 0.6) * 2.5)} />
            </g>
          ))}
          <path d="M80 54 C 75 72, 75 98, 80 120 C 85 98, 85 72, 80 54 Z" fill={ink} opacity={Math.min(1, d * 2)} />
          <path d="M79 56 C 75 40, 67 31, 56 28" {...thin(d * 1.5)} />
          <path d="M81 56 C 85 40, 93 31, 104 28" {...thin(d * 1.5)} />
        </>
      ) : null}
      {kind === "leaf" ? (
        <g transform="rotate(22 80 80)">
          <path d={LEAF} fill={fill} opacity={fo} transform="translate(8 5)" />
          <path d={LEAF} {...line()} />
          <path d="M80 32 L80 156" {...thin((d - 0.3) * 2)} />
          {["M80 58 L101 45", "M80 58 L59 45", "M80 84 L106 69", "M80 84 L54 69", "M80 108 L99 97", "M80 108 L61 97"].map((p, i) => <path key={i} d={p} {...thin((d - 0.5 - i * 0.05) * 3)} />)}
          {crk > 0 ? <path d="M40 80 L60 90 L72 72 L88 92 L100 74 L121 86" fill="none" stroke={ink} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crk} /> : null}
        </g>
      ) : null}
    </svg>
  );
};
