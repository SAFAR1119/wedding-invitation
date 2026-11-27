// Decorative SVG artwork for the invitation (all original, no images).

import type { CSSProperties } from "react";

/** Round SVG coordinates so server and browser render identical HTML. */
export const r2 = (n: number) => Math.round(n * 100) / 100;

/* ---------------------------------------------------------------- */
/*  Marigold flower                                                  */
/* ---------------------------------------------------------------- */

export function Marigold({
  color = "#f28c0f",
  inner = "#f6c21c",
  size = 18,
}: {
  color?: string;
  inner?: string;
  size?: number;
}) {
  const petals = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return (
      <circle key={i} cx={r2(10 + Math.cos(a) * 6)} cy={r2(10 + Math.sin(a) * 6)} r={4} fill={color} />
    );
  });
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      {petals}
      <circle cx="10" cy="10" r="6" fill={inner} />
      <circle cx="10" cy="10" r="3.2" fill={color} opacity=".7" />
      <circle cx="10" cy="10" r="1.4" fill="#7a3d05" opacity=".5" />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/*  Garland: rope + hanging marigold strands                         */
/* ---------------------------------------------------------------- */

export function Garland({
  rope,
  colors,
  strands = 13,
}: {
  rope: string;
  colors: [string, string][];
  strands?: number;
}) {
  return (
    <div className="garlands" aria-hidden="true">
      <div className="garland-rope" style={{ background: rope }} />
      <div className="garland-row">
        {Array.from({ length: strands }, (_, i) => {
          // Longer strands in the middle, shorter at the edges → a gentle swag.
          const mid = (strands - 1) / 2;
          const length = 3 + Math.round(2 * (1 - Math.abs(i - mid) / mid));
          return (
            <div
              key={i}
              className="garland-strand"
              style={{ animationDelay: `${-(i % 5) * 0.6}s` } as CSSProperties}
            >
              <span className="strand-thread" style={{ background: rope }} />
              {Array.from({ length }, (_, j) => {
                const [c, inner] = colors[(i + j) % colors.length];
                return <Marigold key={j} color={c} inner={inner} size={j === length - 1 ? 14 : 17} />;
              })}
              <svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
                <path d="M5 0 C9 5 9 11 5 16 C1 11 1 5 5 0Z" fill="#2f8a3a" />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/*  Foreground banana / betel leaves                                 */
/* ---------------------------------------------------------------- */

export function LeafRow({ tint = "#2f8a3a" }: { tint?: string }) {
  const leaves = [
    { r: -28, s: 1.1, x: -6 },
    { r: -10, s: 0.85, x: 16 },
    { r: 6, s: 0.7, x: 46 },
    { r: 14, s: 0.9, x: 72 },
    { r: 30, s: 1.15, x: 92 },
  ];
  return (
    <div className="fg-layer" aria-hidden="true">
      <div className="fg-row">
        {leaves.map((l, i) => (
          <svg
            key={i}
            className="fg-leaf"
            viewBox="0 0 60 140"
            style={
              {
                left: `${l.x}%`,
                "--r": `${l.r}deg`,
                "--s": l.s,
                animationDelay: `${-i * 0.7}s`,
              } as CSSProperties
            }
          >
            <path d="M30 140 C2 100 0 40 30 0 C60 40 58 100 30 140Z" fill={tint} />
            <path d="M30 138 L30 8" stroke="#1d5e27" strokeWidth="2" fill="none" />
            {Array.from({ length: 7 }, (_, k) => (
              <g key={k} stroke="#1d5e27" strokeWidth="1" opacity=".55">
                <path d={`M30 ${24 + k * 15} L${12 + k} ${14 + k * 15}`} />
                <path d={`M30 ${24 + k * 15} L${48 - k} ${14 + k * 15}`} />
              </g>
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/*  Alpana (rice-paste floor art) — drawn as you scroll              */
/* ---------------------------------------------------------------- */

export function Alpana() {
  const petals = (n: number, r1: number, r2: number, w: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 360;
      return (
        <path
          key={`${n}-${i}`}
          d={`M0 ${-r1} C${w} ${-(r1 + r2) / 2} ${w} ${-r2} 0 ${-r2} C${-w} ${-r2} ${-w} ${-(r1 + r2) / 2} 0 ${-r1}Z`}
          transform={`rotate(${a})`}
          pathLength={1}
        />
      );
    });
  return (
    <svg className="alpana-svg" viewBox="-110 -110 220 220" aria-hidden="true">
      <g className="alpana-lines" fill="none" stroke="#fff7e6" strokeWidth="1.6" strokeLinecap="round">
        <circle r="10" pathLength={1} />
        <circle r="22" pathLength={1} strokeDasharray="0.02 0.03" />
        {petals(8, 22, 52, 14)}
        <circle r="58" pathLength={1} />
        {petals(16, 58, 82, 9)}
        <circle r="88" pathLength={1} strokeDasharray="0.01 0.015" />
        {petals(24, 88, 104, 5)}
      </g>
      <g fill="#fff7e6">
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <circle key={i} cx={r2(Math.cos(a) * 70)} cy={r2(Math.sin(a) * 70)} r="2" />;
        })}
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/*  Palki (palanquin) carried by two bearers                         */
/* ---------------------------------------------------------------- */

function Bearer({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx="0" cy="34" r="6" fill="#3a1c12" />
      <path d="M-6 30 Q0 22 6 30" fill="#f6f1ea" />
      <path d="M-5 41 L5 41 L6 66 L-6 66Z" fill="#f6f1ea" />
      <path d="M-6 52 L6 52 L5 60 L-5 60Z" fill="#c8203a" />
      <g className="leg leg-a">
        <path d="M-2 64 L-4 86" stroke="#3a1c12" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g className="leg leg-b">
        <path d="M2 64 L4 86" stroke="#3a1c12" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <path d="M-4 44 L-2 30" stroke="#3a1c12" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Palki() {
  return (
    <svg className="palki-svg" viewBox="0 0 240 92" aria-hidden="true">
      {/* carrying pole */}
      <rect x="0" y="27" width="240" height="4" rx="2" fill="#7a3d05" />
      <Bearer x={22} />
      <Bearer x={218} />
      {/* palanquin body */}
      <path d="M70 18 Q120 -8 170 18Z" fill="#8e0e1c" />
      <circle cx="120" cy="3" r="4" fill="#d4a646" />
      <rect x="72" y="18" width="96" height="46" rx="3" fill="#c8203a" />
      <rect x="72" y="18" width="96" height="6" fill="#d4a646" />
      <rect x="72" y="58" width="96" height="6" fill="#d4a646" />
      <rect x="96" y="28" width="48" height="26" rx="13" fill="#5c0914" />
      <path d="M96 41 Q120 30 144 41 L144 54 L96 54Z" fill="#f28c0f" opacity=".85" />
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={80 + i * 16} cy={67} r="2.5" fill="#d4a646" />
      ))}
      <rect x="78" y="64" width="4" height="10" fill="#7a3d05" />
      <rect x="158" y="64" width="4" height="10" fill="#7a3d05" />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/*  Bobble-head bodies                                                */
/* ---------------------------------------------------------------- */

export function GroomBody({ variant }: { variant: "holud" | "biye" }) {
  const kurta = variant === "holud" ? "#f6c21c" : "#fff7e6";
  const trim = variant === "holud" ? "#2f8a3a" : "#d4a646";
  return (
    <svg className="body" viewBox="0 0 100 110" aria-hidden="true">
      <path d="M20 22 Q50 8 80 22 L88 110 L12 110Z" fill={kurta} />
      <path d="M50 14 L50 80" stroke={trim} strokeWidth="3" />
      {[28, 40, 52, 64].map((y) => (
        <circle key={y} cx="50" cy={y} r="2.4" fill={trim} />
      ))}
      <path d="M20 22 Q50 8 80 22" stroke={trim} strokeWidth="4" fill="none" />
      {variant === "biye" && (
        <path d="M24 20 Q50 70 76 20" stroke="#c8203a" strokeWidth="6" fill="none" opacity=".9" />
      )}
    </svg>
  );
}

export function BrideBody({ variant }: { variant: "holud" | "biye" }) {
  const saree = variant === "holud" ? "#f6c21c" : "#c8203a";
  const border = variant === "holud" ? "#c8203a" : "#d4a646";
  return (
    <svg className="body" viewBox="0 0 100 110" aria-hidden="true">
      <path d="M22 22 Q50 10 78 22 L90 110 L10 110Z" fill={saree} />
      <path d="M78 22 L24 110 L40 110 L84 38Z" fill={border} opacity=".95" />
      <path d="M22 22 Q50 10 78 22" stroke={border} strokeWidth="4" fill="none" />
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={30 + i * 9} cy={70 + (i % 2) * 8} r="2" fill="#fff7e6" opacity=".8" />
      ))}
    </svg>
  );
}

/** Kantha stitch background (running-stitch pattern). */
export const kanthaPattern =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cg fill='none' stroke='%23e9a30c' stroke-width='1.4' stroke-dasharray='4 4' opacity='.55'%3E%3Cpath d='M0 12h48M0 36h48'/%3E%3Cpath d='M24 0l12 12-12 12-12-12z'/%3E%3C/g%3E%3C/svg%3E\")";
