"use client";

// =====================================================================
//  The bride & groom on the opening page. Hand-drawn in SVG.
//   groom – ivory-gold sherwani, maroon stole, pagri with kalgi
//   bride – red Benarasi saree with gold border, ghomta, tikli, nath
//  They sway and blink; tapping one makes them hop, say a line, and
//  throws flowers from the tap point.
// =====================================================================

import { useRef, useState, type MouseEvent } from "react";
import { flowerBurst, pointOf } from "./flowers";
import type { T } from "./i18n";

const SKIN_G = "#d49a72";
const SKIN_B = "#e3b08a";
const HAIR = "#2a1a12";
const GOLD = "#e0b24a";
const GOLD_D = "#b8862f";
const RED = "#c4301c";
const RED_D = "#9e2215";

/** Flowers strung on a U-shaped garland. */
function Garland({ x1, x2, y, drop }: { x1: number; x2: number; y: number; drop: number }) {
  const colors = ["#fffaf0", RED, "#fffaf0", "#f2a516"];
  const n = 13;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const x = x1 + (x2 - x1) * t;
        const yy = y + drop * 4 * t * (1 - t);
        return <circle key={i} cx={x} cy={yy} r={i === Math.floor(n / 2) ? 4.4 : 3.4} fill={colors[i % colors.length]} stroke="#e8d9b5" strokeWidth="0.5" />;
      })}
    </g>
  );
}

function Eyes({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g className="cp-eyes">
      <ellipse cx={x1} cy={y} rx="2.6" ry="3.3" fill={HAIR} />
      <ellipse cx={x2} cy={y} rx="2.6" ry="3.3" fill={HAIR} />
      <circle cx={x1 + 0.9} cy={y - 1.1} r="0.9" fill="#fff" />
      <circle cx={x2 + 0.9} cy={y - 1.1} r="0.9" fill="#fff" />
    </g>
  );
}

function Groom() {
  return (
    <svg viewBox="0 0 160 300" aria-hidden="true">
      <ellipse cx="80" cy="294" rx="52" ry="6" fill="#2c140e" opacity="0.12" />
      {/* nagra shoes & churidar */}
      <ellipse cx="66" cy="288" rx="13" ry="6" fill={GOLD_D} />
      <ellipse cx="94" cy="288" rx="13" ry="6" fill={GOLD_D} />
      <rect x="62" y="240" width="15" height="48" rx="6" fill="#efe3c8" />
      <rect x="83" y="240" width="15" height="48" rx="6" fill="#efe3c8" />

      {/* sleeves & hands */}
      <path d="M46 120 Q30 162 35 206 L51 206 Q51 166 60 132Z" fill="#f2deb2" />
      <path d="M114 120 Q130 162 125 206 L109 206 Q109 166 100 132Z" fill="#f2deb2" />
      <rect x="34" y="200" width="18" height="6" rx="2" fill={GOLD} />
      <rect x="108" y="200" width="18" height="6" rx="2" fill={GOLD} />
      <circle cx="43" cy="213" r="7" fill={SKIN_G} />
      <circle cx="117" cy="213" r="7" fill={SKIN_G} />

      {/* sherwani */}
      <path d="M46 118 Q80 104 114 118 L124 254 Q80 264 36 254 Z" fill="#f6e7c4" stroke={GOLD_D} strokeWidth="1" />
      <path d="M38 248 Q80 258 122 248" fill="none" stroke={GOLD} strokeWidth="5" />
      <line x1="80" y1="112" x2="80" y2="259" stroke={GOLD_D} strokeWidth="1" />
      {[132, 148, 164, 180, 196, 212].map((y) => (
        <circle key={y} cx="80" cy={y} r="2.2" fill={GOLD_D} />
      ))}
      {[52, 64, 96, 108].map((x, i) => (
        <circle key={x} cx={x} cy={i % 3 ? 226 : 232} r="1.6" fill={GOLD} />
      ))}

      {/* maroon stole across the chest */}
      <path d="M52 116 Q72 164 110 252 L120 247 Q88 168 66 112Z" fill="#8c1d2c" />
      <path d="M52 116 Q72 164 110 252" fill="none" stroke={GOLD} strokeWidth="1.4" />

      {/* neck & bandhgala collar */}
      <rect x="72" y="88" width="16" height="22" fill={SKIN_G} />
      <path d="M66 112 Q80 102 94 112 L92 118 Q80 110 68 118Z" fill={GOLD} />

      <Garland x1={58} x2={102} y={114} drop={48} />

      {/* head */}
      <circle cx="53" cy="74" r="6" fill={SKIN_G} />
      <circle cx="107" cy="74" r="6" fill={SKIN_G} />
      <circle cx="80" cy="72" r="27" fill={SKIN_G} />
      <path d="M53 70 Q54 50 80 48 Q106 50 107 70 L104 62 Q80 54 56 62Z" fill={HAIR} />
      {/* short beard & moustache */}
      <path d="M55 74 Q57 100 80 102 Q103 100 105 74 Q101 90 80 92 Q59 90 55 74Z" fill={HAIR} opacity="0.88" />
      <path d="M72 84 Q80 80.5 88 84 Q80 86.5 72 84Z" fill={HAIR} />
      <path d="M74 88.5 Q80 92 86 88.5" fill="none" stroke="#7a2e1d" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M64 63 Q70 60 75 63 M85 63 Q90 60 96 63" fill="none" stroke={HAIR} strokeWidth="2" strokeLinecap="round" />
      <Eyes x1={70} x2={90} y={71} />
      <circle cx="64" cy="80" r="3.5" fill="#e98a7a" opacity="0.35" />
      <circle cx="96" cy="80" r="3.5" fill="#e98a7a" opacity="0.35" />

      {/* pagri (turban) with kalgi */}
      <path d="M50 60 Q48 26 80 22 Q112 26 110 60 Q80 46 50 60Z" fill="#ecc76f" />
      <path d="M54 50 Q80 33 106 50 M52 41 Q80 27 108 42" fill="none" stroke={GOLD_D} strokeWidth="1.2" />
      <path d="M50 60 Q80 46 110 60" fill="none" stroke={GOLD_D} strokeWidth="3" />
      <g className="cp-kalgi">
        <path d="M80 40 Q84 20 98 8 Q90 24 83 40Z" fill="#fffaf0" stroke={GOLD_D} strokeWidth="0.8" />
        <circle cx="80" cy="42" r="4.5" fill={RED} stroke={GOLD} strokeWidth="1.6" />
      </g>
    </svg>
  );
}

function Bride() {
  return (
    <svg viewBox="0 0 160 300" aria-hidden="true">
      <ellipse cx="80" cy="294" rx="58" ry="6" fill="#2c140e" opacity="0.12" />
      {/* back hair & the anchal falling behind */}
      <path d="M106 110 Q128 150 130 256 L114 256 Q112 166 98 120Z" fill={RED_D} />
      <circle cx="80" cy="74" r="30" fill={HAIR} />

      {/* saree skirt with pleats, booti and zari border */}
      <path d="M50 148 L110 148 L134 290 Q80 298 26 290 Z" fill={RED} />
      <path d="M70 188 L62 292 M80 188 L80 295 M90 188 L98 292" stroke={RED_D} strokeWidth="1.2" />
      {[
        [44, 230],
        [112, 236],
        [58, 262],
        [104, 270],
        [70, 214],
        [92, 218],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill={GOLD} />
      ))}
      <path d="M27 284 Q80 292 133 284" fill="none" stroke={GOLD} strokeWidth="7" />
      <path d="M29 276 Q80 284 131 276" fill="none" stroke={GOLD} strokeWidth="1.2" />

      {/* blouse */}
      <path d="M52 112 Q80 102 108 112 L112 154 L48 154Z" fill={RED_D} />

      {/* arms with churi, holding a bouquet */}
      <path d="M54 118 Q42 152 72 168" fill="none" stroke={SKIN_B} strokeWidth="10" strokeLinecap="round" />
      <path d="M106 118 Q118 152 88 168" fill="none" stroke={SKIN_B} strokeWidth="10" strokeLinecap="round" />
      <path d="M58 156 l8 8 M61 153 l8 8" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M102 156 l-8 8 M99 153 l-8 8" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />

      {/* anchal across the body */}
      <path d="M102 108 Q116 112 116 132 L62 184 L46 172 Z" fill={RED} />
      <path d="M104 110 L48 172" fill="none" stroke={GOLD} strokeWidth="3" />

      {/* bouquet */}
      <g className="cp-bouquet">
        <path d="M74 176 L80 196 L86 176Z" fill="#3f7d34" />
        <ellipse cx="70" cy="170" rx="6" ry="3.5" fill="#3f7d34" transform="rotate(-30 70 170)" />
        <ellipse cx="90" cy="170" rx="6" ry="3.5" fill="#3f7d34" transform="rotate(30 90 170)" />
        <circle cx="74" cy="166" r="5" fill={RED} />
        <circle cx="86" cy="166" r="5" fill="#fffaf0" />
        <circle cx="80" cy="160" r="5.5" fill="#f2a516" />
        <circle cx="80" cy="171" r="4.5" fill="#f7a1b0" />
      </g>

      <Garland x1={62} x2={98} y={112} drop={30} />

      {/* neck & jewellery */}
      <rect x="73" y="90" width="14" height="20" fill={SKIN_B} />
      <path d="M70 102 Q80 112 90 102" fill="none" stroke={GOLD} strokeWidth="4" />
      {[72, 76, 80, 84, 88].map((x, i) => (
        <circle key={x} cx={x} cy={106 + (i === 2 ? 4 : i % 2 ? 2.4 : 0)} r="1.6" fill={GOLD} />
      ))}

      {/* face */}
      <circle cx="55" cy="78" r="5" fill={SKIN_B} />
      <circle cx="105" cy="78" r="5" fill={SKIN_B} />
      <path d="M52 84 h6 l-1 6 h-4z M102 84 h6 l-1 6 h-4z" fill={GOLD} />
      <circle cx="80" cy="76" r="25" fill={SKIN_B} />
      <path d="M56 72 Q58 52 80 50 Q102 52 104 72 Q100 60 80 58 Q60 60 56 72Z" fill={HAIR} />
      <path d="M65 68 Q71 65 76 68 M84 68 Q89 65 95 68" fill="none" stroke={HAIR} strokeWidth="1.8" strokeLinecap="round" />
      <Eyes x1={71} x2={89} y={76} />
      <path d="M66.5 73.5 l-2 -1.6 M93.5 73.5 l2 -1.6" stroke={HAIR} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M80 79 Q81.5 84 79 85" fill="none" stroke="#b77c58" strokeWidth="1" />
      <path d="M75 90 Q80 93.5 85 90 Q80 91.6 75 90Z" fill="#b3202a" stroke="#b3202a" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="66" cy="85" r="4" fill="#f19a9a" opacity="0.45" />
      <circle cx="94" cy="85" r="4" fill="#f19a9a" opacity="0.45" />
      {/* nath (nose ring) with chain */}
      <circle cx="84" cy="83.5" r="3" fill="none" stroke={GOLD} strokeWidth="1.2" />
      <path d="M87 82.5 Q97 80 104 76" fill="none" stroke={GOLD} strokeWidth="0.7" />
      {/* tikli */}
      <line x1="80" y1="50" x2="80" y2="58" stroke={GOLD} strokeWidth="1.4" />
      <circle cx="80" cy="61" r="3.4" fill={GOLD} />
      <circle cx="80" cy="61" r="1.4" fill={RED} />

      {/* ghomta / orna over the head */}
      <path
        className="cp-veil"
        d="M47 80 Q44 36 80 32 Q116 36 113 80 Q118 112 124 150 L112 150 Q108 112 104 84 Q102 50 80 46 Q58 50 56 84 Q52 112 48 150 L36 150 Q42 112 47 80Z"
        fill="#d43b28"
        opacity="0.94"
      />
      <path
        d="M47 80 Q44 36 80 32 Q116 36 113 80 Q118 112 124 150 M36 150 Q42 112 47 80"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.4"
      />
    </svg>
  );
}

interface CoupleProps {
  t: T;
  names: { bride: string; groom: string };
  layer: HTMLElement | null;
}

export default function Couple({ t, names, layer }: CoupleProps) {
  const [talking, setTalking] = useState<"bride" | "groom" | null>(null);
  const [hop, setHop] = useState<{ who: "bride" | "groom"; n: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  function tap(who: "bride" | "groom", e: MouseEvent<HTMLButtonElement>) {
    const { x, y } = pointOf(e);
    flowerBurst(layer, x, y);
    setHop((h) => ({ who, n: (h?.n ?? 0) + 1 }));
    setTalking(who);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTalking(null), 1800);
  }

  const person = (who: "bride" | "groom") => (
    <button
      type="button"
      className={`cp cp-${who}`}
      onClick={(e) => tap(who, e)}
      aria-label={`${t(who)}: ${names[who]}`}
    >
      <span className={`cp-bubble${talking === who ? " show" : ""}`} aria-live="polite">
        {talking === who ? t(who === "bride" ? "brideSays" : "groomSays") : ""}
      </span>
      {/* key restarts the hop animation on every tap */}
      <span className={`cp-fig${hop?.who === who ? " hop" : ""}`} key={hop?.who === who ? hop.n : 0}>
        {who === "bride" ? <Bride /> : <Groom />}
      </span>
      <span className="cp-name">{names[who]}</span>
    </button>
  );

  return (
    <div className="couple">
      {person("groom")}
      {person("bride")}
    </div>
  );
}
