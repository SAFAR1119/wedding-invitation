// =====================================================================
//  "Noor Mahal" theme — Mughal palace motifs drawn as inline SVG.
//  Colours come from CSS variables in src/app/i/invite.css.
// =====================================================================

/** Round to 2 decimals so server & client render identical SVG strings. */
export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Hidden SVG holding the shared ogee (onion) arch clip path.
 *  Use on any element with `clip-path: url(#ogee)`. */
export function SharedDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="ogee" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V0.36 C0,0.2 0.32,0.16 0.5,0 C0.68,0.16 1,0.2 1,0.36 V1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Eight-point-star jaali lattice used as a faint background texture. */
export const jaaliPattern = (() => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'>
<g fill='none' stroke='%23d4af6a' stroke-width='0.8' opacity='0.55'>
<rect x='16' y='16' width='24' height='24'/>
<rect x='16' y='16' width='24' height='24' transform='rotate(45 28 28)'/>
<circle cx='28' cy='28' r='4'/>
<path d='M0 0 L11 11 M56 0 L45 11 M0 56 L11 45 M56 56 L45 45'/>
</g></svg>`;
  return `url("data:image/svg+xml,${svg.replace(/\n/g, "").replace(/"/g, "'").replace(/#/g, "%23")}")`;
})();

/** Small eight-petal rosette (pietra-dura inlay flower). */
function Rosette({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-9" rx="3.6" ry="8" transform={`rotate(${i * 45})`} fill="url(#petalGrad)" opacity="0.9" />
      ))}
      <circle r="4" fill="var(--gold)" />
      <circle r="1.6" fill="var(--crimson)" />
    </g>
  );
}

/** Marble pishtaq frame around the palace gates (300 × 440). */
export function PortalFrame() {
  const inner = "M40 440 V196.8 C40 136 110.4 120.8 150 60 C189.6 120.8 260 136 260 196.8 V440";
  return (
    <svg className="portal-frame" viewBox="0 0 300 440" aria-hidden="true">
      <defs>
        <linearGradient id="marble" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="0.55" stopColor="#f2eadb" />
          <stop offset="1" stopColor="#e2d5bd" />
        </linearGradient>
        <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e2a8" />
          <stop offset="0.5" stopColor="#c99a4b" />
          <stop offset="1" stopColor="#f1d79a" />
        </linearGradient>
        <radialGradient id="petalGrad">
          <stop offset="0" stopColor="#e7a3a6" />
          <stop offset="1" stopColor="#b8475a" />
        </radialGradient>
      </defs>
      <path d={`M0 0 H300 V440 H0 Z ${inner} Z`} fill="url(#marble)" fillRule="evenodd" />
      <rect x="9" y="9" width="282" height="431" fill="none" stroke="url(#goldLine)" strokeWidth="2" />
      <rect x="15" y="15" width="270" height="425" fill="none" stroke="url(#goldLine)" strokeWidth="0.8" />
      <path d={inner} fill="none" stroke="url(#goldLine)" strokeWidth="5" />
      <path
        d="M30 440 V194 C30 128 104 112 150 44 C196 112 270 128 270 194 V440"
        fill="none"
        stroke="url(#goldLine)"
        strokeWidth="1"
      />
      {/* vine in the spandrels */}
      <path d="M26 120 C40 80 70 60 108 46 M274 120 C260 80 230 60 192 46" fill="none" stroke="#7a9a7e" strokeWidth="1.4" />
      {[
        [40, 92],
        [64, 64],
        [260, 92],
        [236, 64],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="3" ry="6.5" fill="#6f9378" transform={`rotate(${i < 2 ? 40 : -40} ${x} ${y})`} />
      ))}
      <Rosette x={52} y={40} s={0.9} />
      <Rosette x={248} y={40} s={0.9} />
      <Rosette x={150} y={28} s={0.7} />
    </svg>
  );
}

/** Night-time palace skyline with domes, minarets and chhatris (400 × 230). */
export function Palace() {
  const minaret = (x: number) => (
    <g key={x}>
      <rect x={x - 5} y="62" width="10" height="148" fill="url(#stone)" />
      {[96, 140, 182].map((y) => (
        <rect key={y} x={x - 8} y={y} width="16" height="4" rx="1" fill="var(--gold-deep)" />
      ))}
      <path d={`M${x - 7} 64 C${x - 8} 52 ${x - 2} 48 ${x} 40 C${x + 2} 48 ${x + 8} 52 ${x + 7} 64Z`} fill="url(#stone)" />
      <line x1={x} y1="40" x2={x} y2="32" stroke="var(--gold)" strokeWidth="1.2" />
    </g>
  );
  const chhatri = (x: number) => (
    <g key={x}>
      <rect x={x - 11} y="106" width="22" height="12" fill="url(#stone)" />
      <rect x={x - 7} y="109" width="4" height="9" fill="var(--glow)" opacity="0.8" />
      <rect x={x + 3} y="109" width="4" height="9" fill="var(--glow)" opacity="0.8" />
      <path d={`M${x - 13} 107 C${x - 14} 92 ${x - 3} 88 ${x} 80 C${x + 3} 88 ${x + 14} 92 ${x + 13} 107Z`} fill="url(#stone)" />
      <line x1={x} y1="80" x2={x} y2="72" stroke="var(--gold)" strokeWidth="1.2" />
    </g>
  );
  return (
    <svg className="palace" viewBox="0 0 400 230" aria-hidden="true">
      <defs>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4ead8" />
          <stop offset="1" stopColor="#bfae92" />
        </linearGradient>
        <radialGradient id="iwanGlow" cx="0.5" cy="0.8" r="0.7">
          <stop offset="0" stopColor="#ffe9b0" />
          <stop offset="1" stopColor="#d39a3e" />
        </radialGradient>
      </defs>
      {/* plinth */}
      <rect x="30" y="200" width="340" height="30" fill="url(#stone)" opacity="0.85" />
      <rect x="30" y="200" width="340" height="2" fill="var(--gold)" />
      {minaret(56)}
      {minaret(344)}
      {/* main hall */}
      <rect x="104" y="116" width="192" height="84" fill="url(#stone)" />
      <rect x="104" y="116" width="192" height="3" fill="var(--gold)" />
      {/* central iwan */}
      <path d="M176 200 V160 C176 146 190 142 200 128 C210 142 224 146 224 160 V200Z" fill="url(#iwanGlow)" />
      <path d="M170 200 V158 C170 140 188 136 200 120 C212 136 230 140 230 158 V200" fill="none" stroke="var(--gold)" strokeWidth="1.5" />
      {/* side arches */}
      {[124, 148, 252, 276].map((x) => (
        <g key={x}>
          <path d={`M${x - 8} 196 V176 C${x - 8} 168 ${x - 3} 166 ${x} 160 C${x + 3} 166 ${x + 8} 168 ${x + 8} 176 V196Z`} fill="var(--glow)" opacity="0.85" />
          <path d={`M${x - 8} 150 V140 C${x - 8} 135 ${x - 3} 133 ${x} 129 C${x + 3} 133 ${x + 8} 135 ${x + 8} 140 V150Z`} fill="var(--glow)" opacity="0.6" />
        </g>
      ))}
      {chhatri(126)}
      {chhatri(274)}
      {/* drum + great dome */}
      <rect x="166" y="96" width="68" height="20" fill="url(#stone)" />
      <path d="M160 98 C146 62 182 48 200 18 C218 48 254 62 240 98Z" fill="url(#stone)" />
      <path d="M160 98 C146 62 182 48 200 18 C218 48 254 62 240 98" fill="none" stroke="var(--gold)" strokeWidth="0.8" opacity="0.7" />
      <line x1="200" y1="18" x2="200" y2="2" stroke="var(--gold)" strokeWidth="1.6" />
      <circle cx="200" cy="9" r="2.4" fill="var(--gold)" />
      <path d="M196 4 a5 5 0 1 0 8 0 a4 4 0 1 1 -8 0" fill="var(--gold)" />
    </svg>
  );
}

/** Tall cypress tree silhouette. */
export function Cypress({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 30 120" aria-hidden="true">
      <path d="M15 0 C26 30 28 70 22 108 L8 108 C2 70 4 30 15 0Z" fill="#2c0910" />
      <path d="M15 6 C22 34 23 70 19 104" fill="none" stroke="#4e1520" strokeWidth="2" />
      <rect x="13" y="106" width="4" height="14" fill="#2a1d12" />
    </svg>
  );
}

/** Hanging brass lantern. `lit` turns the flame on. */
export function Lantern({ lit }: { lit: boolean }) {
  return (
    <svg className={`lantern${lit ? " lit" : ""}`} viewBox="0 0 120 260" aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a6428" />
          <stop offset="0.45" stopColor="#f1d79a" />
          <stop offset="1" stopColor="#8a6428" />
        </linearGradient>
        <radialGradient id="flame" cx="0.5" cy="0.6" r="0.5">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.45" stopColor="#ffd56b" />
          <stop offset="1" stopColor="#ff9a2e" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* chain */}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="60" cy={6 + i * 10} rx="3" ry="5.5" fill="none" stroke="url(#brass)" strokeWidth="1.8" />
      ))}
      <circle cx="60" cy="66" r="5" fill="url(#brass)" />
      {/* cap dome */}
      <path d="M30 104 C28 84 48 78 60 66 C72 78 92 84 90 104Z" fill="url(#brass)" />
      <rect x="24" y="102" width="72" height="8" rx="2" fill="url(#brass)" />
      {/* glass body */}
      <path className="lantern-glass" d="M30 110 L90 110 L98 176 L84 206 L36 206 L22 176Z" />
      <g className="lantern-flame">
        <ellipse cx="60" cy="160" rx="30" ry="40" fill="url(#flame)" />
        <path d="M60 136 C68 150 70 162 60 172 C50 162 52 150 60 136Z" fill="#fff4cf" />
      </g>
      {/* jaali ribs */}
      <path
        d="M30 110 L22 176 L36 206 M90 110 L98 176 L84 206 M50 110 L46 206 M70 110 L74 206 M22 176 H98"
        fill="none"
        stroke="url(#brass)"
        strokeWidth="3"
      />
      {[124, 146].map((y) => (
        <path key={y} d={`M${34 - (y - 110) / 10} ${y} H${86 + (y - 110) / 10}`} stroke="url(#brass)" strokeWidth="1.2" />
      ))}
      <rect x="32" y="204" width="56" height="8" rx="2" fill="url(#brass)" />
      <path d="M40 212 C44 228 54 232 60 246 C66 232 76 228 80 212Z" fill="url(#brass)" />
      <circle cx="60" cy="252" r="4" fill="url(#brass)" />
    </svg>
  );
}

/** Gold ornamental divider with a lotus in the middle. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 240 24" aria-hidden="true">
      <path d="M4 12 H92 M148 12 H236" stroke="var(--gold)" strokeWidth="1" />
      <path d="M20 12 H86 M154 12 H220" stroke="var(--gold)" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
      <circle cx="96" cy="12" r="2" fill="var(--gold)" />
      <circle cx="144" cy="12" r="2" fill="var(--gold)" />
      <path d="M120 2 C127 8 127 16 120 22 C113 16 113 8 120 2Z" fill="var(--gold)" />
      <path d="M120 22 C112 20 104 14 102 8 C110 9 116 14 120 22Z" fill="var(--gold)" opacity="0.75" />
      <path d="M120 22 C128 20 136 14 138 8 C130 9 124 14 120 22Z" fill="var(--gold)" opacity="0.75" />
    </svg>
  );
}

/** Pointed arch head that sits on top of a jharokha card (200 × 92). */
export function ArchTop({ children }: { children?: React.ReactNode }) {
  return (
    <div className="arch-top">
      <svg viewBox="0 0 200 92" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 92 V62 C0 40 70 34 100 0 C130 34 200 40 200 62 V92"
          fill="var(--card)"
          stroke="var(--gold)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M10 92 V64 C10 46 76 40 100 12 C124 40 190 46 190 64 V92"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.55"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {children && <div className="arch-top-inner">{children}</div>}
    </div>
  );
}

/** Bengali alpana — white rice-paste floor art. Lines draw in, then it slowly turns. */
export function Alpana({ className = "" }: { className?: string }) {
  const petals = (n: number, r1: number, r2: number, w: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 360;
      return (
        <path
          key={`${n}-${i}`}
          d={`M0 ${-r1} C${w} ${-(r1 + r2) / 2} ${w * 0.6} ${-r2 + 4} 0 ${-r2} C${-w * 0.6} ${-r2 + 4} ${-w} ${-(r1 + r2) / 2} 0 ${-r1}Z`}
          transform={`rotate(${a})`}
          pathLength={1}
        />
      );
    });
  return (
    <svg className={`alpana ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      <g className="alpana-spin">
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle r="10" pathLength={1} />
          <circle r="22" pathLength={1} />
          {petals(8, 22, 48, 12)}
          <circle r="54" pathLength={1} strokeDasharray="0.004 0.012" />
          {petals(16, 58, 76, 6)}
          <circle r="80" pathLength={1} />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return (
              <path
                key={i}
                d={`M${r2(Math.cos(a) * 80)} ${r2(Math.sin(a) * 80)} q${r2(Math.cos(a + 0.6) * 10)} ${r2(Math.sin(a + 0.6) * 10)} ${r2(Math.cos(a) * 12)} ${r2(Math.sin(a) * 12)}`}
                pathLength={1}
              />
            );
          })}
        </g>
        <g fill="currentColor">
          <circle r="4" />
          {Array.from({ length: 32 }, (_, i) => {
            const a = (i / 32) * Math.PI * 2;
            return <circle key={i} cx={r2(Math.cos(a) * 96)} cy={r2(Math.sin(a) * 96)} r="1.8" className="alpana-dot" />;
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            return <circle key={i} cx={r2(Math.cos(a) * 38)} cy={r2(Math.sin(a) * 38)} r="2.4" />;
          })}
        </g>
      </g>
    </svg>
  );
}
