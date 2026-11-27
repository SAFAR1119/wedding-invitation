// =====================================================================
//  Animated Bengali village scene shown on the invitation card:
//  a palki carried by four beharas along the river bank at dusk,
//  a pal-tola nouka drifting on the river, swaying banana trees,
//  a coconut palm and birds flying home. All motion is CSS (invite.css).
// =====================================================================

const SKIN = "#7a4426";
const SKIN_DARK = "#5e321b";

/** One palki bearer (behara), standing at x with the pole on his shoulder. */
function Bearer({ x }: { x: number }) {
  return (
    <g>
      {/* legs (animated) */}
      <rect className="leg" x={x - 5} y="76" width="4" height="24" rx="2" fill={SKIN_DARK} />
      <rect className="leg leg-b" x={x + 1} y="76" width="4" height="24" rx="2" fill={SKIN} />
      {/* dhoti */}
      <path d={`M${x - 8} 62 H${x + 8} L${x + 9} 82 L${x} 78 L${x - 9} 82Z`} fill="#f6eedc" />
      <path d={`M${x - 8} 64 H${x + 8}`} stroke="#c8203a" strokeWidth="2" />
      {/* torso */}
      <path d={`M${x - 7} 47 Q${x} 43 ${x + 7} 47 L${x + 6} 64 L${x - 6} 64Z`} fill={SKIN} />
      {/* gamchha over shoulder */}
      <path d={`M${x - 6} 47 L${x + 5} 62`} stroke="#c8203a" strokeWidth="2.4" />
      {/* arm up to the pole */}
      <path d={`M${x + 5} 49 L${x + 9} 43 L${x + 6} 39`} fill="none" stroke={SKIN} strokeWidth="3" strokeLinecap="round" />
      {/* head + red headband */}
      <circle cx={x} cy="37" r="6" fill={SKIN} />
      <path d={`M${x - 6} 34 Q${x} 30 ${x + 6} 34`} stroke="#c8203a" strokeWidth="3" fill="none" />
    </g>
  );
}

/** The decorated palki (palanquin) with its bearers. viewBox 260 × 104. */
function Palki() {
  return (
    <svg className="palki" viewBox="0 0 260 104" aria-hidden="true">
      {/* back bearers */}
      <Bearer x={22} />
      <Bearer x={236} />
      {/* bamboo pole (bends a little under the weight) */}
      <path d="M0 45 Q130 52 260 45" stroke="#6b3a12" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M0 44 Q130 51 260 44" stroke="#a86a2c" strokeWidth="1.5" fill="none" />
      {/* roof */}
      <path d="M70 50 C76 22 108 14 130 6 C152 14 184 22 190 50Z" fill="#9c0f24" />
      <path d="M70 50 C76 22 108 14 130 6 C152 14 184 22 190 50" fill="none" stroke="#e3b862" strokeWidth="2" />
      <path d="M92 48 C98 30 116 22 130 16 C144 22 162 30 168 48" fill="none" stroke="#e3b862" strokeWidth="1" opacity="0.7" />
      <circle cx="130" cy="5" r="3.5" fill="#e3b862" />
      <path d="M127 2 L130 -6 L133 2Z" fill="#e3b862" />
      {/* jhalar fringe */}
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} cx={74 + i * 9.4} cy="53" r="2.4" fill={i % 2 ? "#f6c21c" : "#e3b862"} />
      ))}
      {/* body */}
      <rect x="78" y="54" width="104" height="34" rx="3" fill="#c3172f" />
      <rect x="78" y="54" width="104" height="4" fill="#e3b862" />
      <rect x="78" y="84" width="104" height="4" fill="#e3b862" />
      {/* side panels with flowers */}
      {[90, 170].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="71" r="6" fill="none" stroke="#e3b862" strokeWidth="1.2" />
          <circle cx={cx} cy="71" r="2" fill="#f6c21c" />
        </g>
      ))}
      {/* window with the bride peeking out */}
      <path d="M110 84 V70 C110 63 122 62 130 58 C138 62 150 63 150 70 V84Z" fill="#3a0610" />
      <g className="bride">
        <path d="M120 84 C119 72 124 66 131 66 C138 66 142 72 141 84Z" fill="#d61f3a" />
        <circle cx="131" cy="74" r="5" fill="#c98a5c" />
        <path d="M125 72 C126 65 136 65 137 72 C136 68 126 68 125 72Z" fill="#d61f3a" />
        <circle cx="131" cy="70.5" r="0.9" fill="#ffd56b" />
      </g>
      {/* half-drawn curtains */}
      <path d="M110 84 V70 C110 63 116 62 122 60 C118 68 116 76 117 84Z" fill="#f6c21c" opacity="0.9" />
      <path d="M150 84 V70 C150 63 144 62 138 60 C142 68 144 76 143 84Z" fill="#f6c21c" opacity="0.9" />
      {/* feet */}
      <rect x="84" y="88" width="5" height="8" fill="#6b3a12" />
      <rect x="171" y="88" width="5" height="8" fill="#6b3a12" />
      {/* front bearers (drawn over the pole) */}
      <Bearer x={46} />
      <Bearer x={212} />
    </svg>
  );
}

/** Pal-tola nouka — country boat with a patched sail and a boatman. 140 × 90 */
function Nouka() {
  return (
    <svg className="nouka" viewBox="0 0 140 90" aria-hidden="true">
      {/* sail */}
      <line x1="70" y1="6" x2="70" y2="66" stroke="#4a2710" strokeWidth="2" />
      <path d="M71 8 L108 14 L104 58 L71 60Z" fill="#f3e2c0" />
      <path d="M71 22 L106 26 M71 40 L105 42" stroke="#c9a77a" strokeWidth="1" />
      <rect x="84" y="28" width="12" height="10" fill="#c8203a" opacity="0.85" />
      <rect x="74" y="46" width="10" height="9" fill="#2c4f86" opacity="0.7" />
      {/* chhoi (bamboo hut) */}
      <path d="M34 66 C36 50 62 48 66 66Z" fill="#8a5a2b" />
      <path d="M38 64 C40 54 60 52 62 64" fill="none" stroke="#c49a5c" strokeWidth="1" />
      {/* boatman with lagi pole */}
      <circle cx="22" cy="46" r="4" fill={SKIN} />
      <path d="M18 51 H26 L25 66 H19Z" fill="#f6eedc" />
      <line x1="10" y1="34" x2="34" y2="84" stroke="#4a2710" strokeWidth="1.6" />
      {/* hull */}
      <path d="M4 64 C30 76 110 76 136 60 C128 74 112 82 70 82 C28 82 12 74 4 64Z" fill="#3b1d0c" />
      <path d="M8 66 C34 76 106 76 132 62" fill="none" stroke="#a86a2c" strokeWidth="1.4" />
    </svg>
  );
}

function BananaTree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 200) scale(${s})`}>
      <g className="sway">
        <path d="M-3 0 C-4 -30 -2 -50 0 -62 C2 -50 4 -30 3 0Z" fill="#5a2a12" />
        {[
          "M0 -60 C-20 -74 -40 -70 -48 -58 C-34 -62 -18 -60 0 -56Z",
          "M0 -60 C18 -76 40 -72 48 -60 C34 -64 18 -60 0 -56Z",
          "M0 -62 C-8 -84 -24 -94 -32 -96 C-22 -86 -12 -76 -2 -58Z",
          "M0 -62 C10 -84 24 -92 34 -92 C22 -84 12 -74 2 -58Z",
          "M0 -58 C-14 -56 -30 -44 -34 -34 C-22 -42 -10 -50 0 -54Z",
        ].map((d, i) => (
          <path key={i} d={d} fill={i % 2 ? "#4f1218" : "#5f1820"} />
        ))}
      </g>
    </g>
  );
}

function Palm({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 202)`}>
      <path d="M-2 0 C0 -40 8 -80 16 -112 L19 -111 C12 -80 5 -40 3 0Z" fill="#4a1a10" />
      <g transform="translate(17 -112)">
        <g className="sway slow">
        {[-160, -125, -90, -55, -20, 15].map((a) => (
          <path
            key={a}
            d="M0 0 C14 -6 30 -4 44 8 C30 2 16 2 0 4Z"
            fill="#4a1018"
            transform={`rotate(${a + 90}) `}
          />
        ))}
        </g>
      </g>
    </g>
  );
}

export default function BengalScene({ caption }: { caption: string }) {
  return (
    <figure className="bengal-scene">
      {/* static backdrop */}
      <svg className="bs-back" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="bsSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6e1424" />
            <stop offset="0.5" stopColor="#d9623a" />
            <stop offset="1" stopColor="#ffd08a" />
          </linearGradient>
          <linearGradient id="bsRiver" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7b979" />
            <stop offset="1" stopColor="#b8475a" />
          </linearGradient>
          <linearGradient id="bsBank" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6a1c1a" />
            <stop offset="1" stopColor="#2c070e" />
          </linearGradient>
          <radialGradient id="bsSun">
            <stop offset="0" stopColor="#fff6d8" />
            <stop offset="0.5" stopColor="#ffe09a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffb35c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill="url(#bsSky)" />
        <circle className="bs-sun" cx="290" cy="136" r="46" fill="url(#bsSun)" />
        <circle cx="290" cy="136" r="18" fill="#fff3cf" />
        {/* far village tree-line with huts */}
        <path
          d="M0 140 Q20 124 40 136 Q60 120 84 134 Q110 118 132 134 L150 134 L158 126 L166 134 Q200 122 226 136 Q250 124 270 138 L400 138 L400 146 L0 146Z"
          fill="#5a1420"
          opacity="0.75"
        />
        {/* river */}
        <rect y="142" width="400" height="44" fill="url(#bsRiver)" />
        {[152, 162, 172].map((y, i) => (
          <path key={y} className={`shimmer s${i}`} d={`M${250 - i * 20} ${y} h${60 + i * 16}`} stroke="#fff3cf" strokeWidth="1.4" strokeLinecap="round" />
        ))}
        {/* near bank and the mud path */}
        <path d="M0 186 Q120 178 220 184 Q320 190 400 182 V260 H0Z" fill="url(#bsBank)" />
        <path d="M0 214 Q200 204 400 214 V226 Q200 216 0 226Z" fill="#8a3a22" opacity="0.55" />
        <BananaTree x={28} s={1.05} />
        <Palm x={64} />
        <BananaTree x={372} s={0.95} />
        <BananaTree x={346} s={0.7} />
        {/* marigold bushes in the foreground */}
        {[12, 120, 236, 330, 392].map((x, i) => (
          <g key={x}>
            <ellipse cx={x} cy="252" rx="22" ry="12" fill="#3a0a10" />
            {[-10, 0, 10].map((d) => (
              <circle key={d} cx={x + d} cy={246 - Math.abs(d) / 3 - (i % 2) * 2} r="3.2" fill={d ? "#f6a21c" : "#ffd36b"} />
            ))}
          </g>
        ))}
      </svg>

      {/* birds flying home */}
      <svg className="bs-birds" viewBox="0 0 80 30" aria-hidden="true">
        {[
          [6, 14],
          [24, 6],
          [40, 18],
          [58, 10],
        ].map(([x, y]) => (
          <path key={x} className="wing" d={`M${x} ${y} q5 -5 10 0 q5 -5 10 0`} fill="none" stroke="#3a0a10" strokeWidth="1.6" />
        ))}
      </svg>

      <div className="bs-boat">
        <Nouka />
      </div>

      <div className="bs-walk">
        <div className="bs-bob">
          <Palki />
        </div>
      </div>

      <figcaption className="bs-caption script">{caption}</figcaption>
    </figure>
  );
}
