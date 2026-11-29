// Small Bengali decorations: toran garland, kantha-stitch divider, paisley (kolka).

import type { CSSProperties } from "react";

/** Mango leaves and marigold strings across the top — sways gently. */
export function Toran({ count = 13, swing = false }: { count?: number; swing?: boolean }) {
  return (
    <div className={`toran${swing ? " swing" : ""}`} aria-hidden="true">
      <i className="toran-rope" />
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={i % 2 ? "t-marigold" : "t-leaf"}
          style={{ animationDelay: `${-(i % 5) * 0.4}s`, "--len": i % 4 === 1 ? 4 : 3 } as CSSProperties}
        >
          {i % 2 ? (
            Array.from({ length: i % 4 === 1 ? 4 : 3 }, (_, j) => <b key={j} />)
          ) : (
            <b />
          )}
        </span>
      ))}
    </div>
  );
}

/** Paisley (kolka) — a classic Bengali textile motif. */
export function Kolka({ className = "" }: { className?: string }) {
  return (
    <svg className={`kolka ${className}`} viewBox="0 0 40 56" aria-hidden="true">
      <path
        d="M22 54 C6 50 2 34 8 22 C14 10 30 8 34 18 C38 28 28 34 22 30 C17 27 19 20 24 21"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M22 54 C10 46 8 34 14 26" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      <circle cx="14" cy="40" r="1.4" fill="currentColor" />
      <circle cx="10" cy="32" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Running-stitch line with a little flower in the middle. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <i />
      <svg viewBox="0 0 24 24">
        {Array.from({ length: 6 }, (_, i) => (
          <ellipse key={i} cx="12" cy="6" rx="3" ry="5.5" transform={`rotate(${i * 60} 12 12)`} />
        ))}
        <circle cx="12" cy="12" r="3" />
      </svg>
      <i />
    </div>
  );
}
