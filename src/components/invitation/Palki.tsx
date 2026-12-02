import type { T } from "./i18n";

/** One behara (palki bearer) with swinging legs. */
function Bearer({ x, delay }: { x: number; delay: string }) {
  return (
    <g transform={`translate(${x} -12)`}>
      {/* legs */}
      <g className="pk-leg" style={{ animationDelay: delay }}>
        <path d="M0 92 L-6 132" stroke="#6b3a22" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="pk-leg pk-leg-b" style={{ animationDelay: delay }}>
        <path d="M2 92 L8 132" stroke="#5a2f1a" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* white dhoti */}
      <path d="M-8 72 H10 L12 96 H-10Z" fill="#fffaf0" stroke="#e8cf9d" />
      {/* body, arm up holding the pole */}
      <path d="M-7 50 Q1 44 9 50 L10 74 H-8Z" fill="#8a4a2a" />
      <path d="M8 52 L12 34" stroke="#8a4a2a" strokeWidth="4" strokeLinecap="round" />
      {/* red gamchha on the shoulder */}
      <path d="M-7 52 L9 66" stroke="#c4301c" strokeWidth="4" strokeLinecap="round" />
      {/* head + turban */}
      <circle cx="1" cy="40" r="7" fill="#8a4a2a" />
      <path d="M-7 37 Q1 27 9 37 Q1 33 -7 37Z" fill="#f2b21f" />
    </g>
  );
}

function PalkiSvg() {
  return (
    <svg viewBox="0 0 260 128" aria-hidden="true">
      <ellipse cx="130" cy="122" rx="118" ry="4" fill="#2c140e" opacity="0.1" />

      <Bearer x={26} delay="0s" />
      <Bearer x={236} delay="-0.35s" />

      <g className="pk-body">
        {/* bamboo pole across both shoulders */}
        <rect x="6" y="30" width="248" height="6" rx="3" fill="#a8782f" />
        <path d="M30 33 H230" stroke="#d4a847" strokeWidth="1" strokeDasharray="2 10" />

        {/* domed roof with finial */}
        <path d="M78 46 Q80 14 130 12 Q180 14 182 46Z" fill="#c4301c" />
        <path d="M86 44 Q90 20 130 18 Q170 20 174 44" fill="none" stroke="#f2b21f" strokeWidth="2.5" />
        <path d="M100 44 Q104 26 130 24 Q156 26 160 44" fill="none" stroke="#2e7d32" strokeWidth="2" />
        <circle cx="130" cy="9" r="4" fill="#e0b24a" />
        <path d="M130 4 V0" stroke="#e0b24a" strokeWidth="2" strokeLinecap="round" />
        <rect x="74" y="44" width="112" height="6" rx="3" fill="#e0b24a" />

        {/* scalloped jhalar fringe */}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={80 + i * 12.5} cy={52} r="3.2" fill={i % 2 ? "#f2b21f" : "#c4301c"} />
        ))}

        {/* cabin */}
        <rect x="80" y="50" width="100" height="44" rx="4" fill="#a52413" />
        <rect x="84" y="54" width="92" height="36" rx="3" fill="none" stroke="#e0b24a" strokeWidth="1.5" />

        {/* arched window with curtains */}
        <path d="M112 90 V68 Q130 52 148 68 V90Z" fill="#fff5e1" />
        <path d="M112 90 V68 Q119 60 126 58 Q122 74 128 90Z" fill="#f2b21f" />
        <path d="M148 90 V68 Q141 60 134 58 Q138 74 132 90Z" fill="#f2b21f" />
        <circle cx="130" cy="64" r="2.4" fill="#c4301c" />

        {/* side painted panels */}
        <circle cx="97" cy="72" r="7" fill="#2e7d32" />
        <circle cx="97" cy="72" r="3" fill="#f2b21f" />
        <circle cx="163" cy="72" r="7" fill="#2e7d32" />
        <circle cx="163" cy="72" r="3" fill="#f2b21f" />

        {/* base */}
        <rect x="76" y="92" width="108" height="7" rx="3" fill="#e0b24a" />
        <path d="M86 99 V106 M174 99 V106" stroke="#a8782f" strokeWidth="4" strokeLinecap="round" />

        {/* straps from pole to cabin */}
        <path d="M84 36 L88 46 M176 36 L172 46" stroke="#6b3a22" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** A traditional bridal palki, carried by beharas. Decorative only. */
export default function Palki({ t }: { t: T }) {
  return (
    <figure className="palki" role="img" aria-label={t("palkiLabel")}>
      <PalkiSvg />
      <figcaption className="palki-cap">{t("palki")}</figcaption>
    </figure>
  );
}
