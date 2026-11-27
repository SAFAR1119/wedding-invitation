// =====================================================================
//  One animated scene per programme, drawn in SVG and animated in CSS
//  (see "EVENT SCENES" in invite.css).
//
//   mehendi – a hand on which a henna cone draws the mehedi design
//   holud   – bride & groom in yellow on pidis, relatives dab holud
//   wedding – flower-arch stage, curtains part, the aarshi (mirror)
//   walima  – reception: couple in formal wear under a chandelier
// =====================================================================

import type { CSSProperties, ReactNode } from "react";

const SKIN = "#cf9a6e";
const SKIN_2 = "#c0865a";
const INK = "#3a1a0a";

const d = (n: number) => ({ "--d": n }) as CSSProperties;
const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

/* ----------------------------- helpers ----------------------------- */

/** Flowers strung along a sagging line (marigold swag). */
function Swag({ x0, w, y, sag, n, r, colors }: { x0: number; w: number; y: number; sag: number; n: number; r: number; colors: string[] }) {
  return (
    <g>
      <path d={`M${x0} ${y} Q${x0 + w / 2} ${y + sag * 2} ${x0 + w} ${y}`} fill="none" stroke="#7a5a1a" strokeWidth="0.8" />
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        return <circle key={i} cx={x0 + w * t} cy={y + sag * 4 * t * (1 - t)} r={r} fill={colors[i % colors.length]} />;
      })}
    </g>
  );
}

/** A vertical string of flowers hanging from the top that sways. */
function Strand({ x, n, colors, wait = 0, gap = 9, r = 3.8 }: { x: number; n: number; colors: string[]; wait?: number; gap?: number; r?: number }) {
  return (
    <g className="es-swing" style={delay(wait)}>
      <line x1={x} y1="0" x2={x} y2={n * gap} stroke="#7a5a1a" strokeWidth="0.8" />
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={x} cy={6 + i * gap} r={i === n - 1 ? r * 0.8 : r} fill={colors[i % colors.length]} />
      ))}
    </g>
  );
}

/** Clay pradip with a flickering flame. */
function Diya({ x, y, wait = 0 }: { x: number; y: number; wait?: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 7} r="11" fill="#ffd36b" opacity="0.22" className="es-glow" style={delay(wait)} />
      <path d={`M${x - 11} ${y} Q${x} ${y + 10} ${x + 11} ${y} Z`} fill="#a8471a" />
      <path d={`M${x - 11} ${y} H${x + 11}`} stroke="#e8a04c" strokeWidth="1.5" />
      <path
        className="es-flame"
        style={delay(wait)}
        d={`M${x} ${y - 13} C${x + 4.5} ${y - 7} ${x + 3.5} ${y - 1} ${x} ${y - 1} C${x - 3.5} ${y - 1} ${x - 4.5} ${y - 7} ${x} ${y - 13}Z`}
        fill="#ffc53d"
      />
    </g>
  );
}

/** Four-point twinkle star. */
function Sparkle({ x, y, s = 1, wait = 0, fill = "#fff4cf" }: { x: number; y: number; s?: number; wait?: number; fill?: string }) {
  return (
    <path
      className="es-twinkle"
      style={delay(wait)}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -6 C1 -1.5 1.5 -1 6 0 C1.5 1 1 1.5 0 6 C-1 1.5 -1.5 1 -6 0 C-1.5 -1 -1 -1.5 0 -6Z"
      fill={fill}
    />
  );
}

/* ============================= MEHENDI ============================= */

const FINGERS = [
  { x: 128, y: 40, w: 15, h: 64 },
  { x: 145, y: 28, w: 15, h: 74 },
  { x: 162, y: 34, w: 15, h: 68 },
  { x: 179, y: 52, w: 13, h: 52 },
];
const HENNA = "#8f3510";

function Mehendi() {
  const petals = Array.from({ length: 8 }, (_, i) => (
    <path
      key={i}
      className="henna"
      pathLength={1}
      style={d(1)}
      transform={`rotate(${i * 45} 160 128)`}
      d="M160 117 C155 112 156 106 160 101 C164 106 165 112 160 117Z"
    />
  ));
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      {/* garlands of marigold & leaves */}
      <Strand x={22} n={11} colors={["#ff9f1c", "#5c8f2e", "#ffc93c"]} />
      <Strand x={50} n={7} colors={["#ffc93c", "#5c8f2e", "#ff9f1c"]} wait={-1.3} />
      <Strand x={270} n={7} colors={["#ff9f1c", "#5c8f2e", "#ffc93c"]} wait={-0.6} />
      <Strand x={298} n={11} colors={["#ffc93c", "#5c8f2e", "#ff9f1c"]} wait={-2} />
      <Swag x0={0} w={320} y={2} sag={9} n={30} r={3.4} colors={["#ff9f1c", "#ffc93c", "#e85d04"]} />

      <Sparkle x={86} y={60} s={0.9} />
      <Sparkle x={238} y={46} s={0.7} wait={-1} />
      <Sparkle x={228} y={120} s={1.1} wait={-2} />
      <Sparkle x={92} y={140} s={0.6} wait={-0.5} />

      {/* the hand */}
      <g className="es-hand" fill={SKIN}>
        <rect x="140" y="150" width="40" height="60" rx="10" />
        <rect x="127" y="88" width="66" height="80" rx="26" />
        {FINGERS.map((f) => (
          <rect key={f.x} x={f.x} y={f.y} width={f.w} height={f.h} rx={f.w / 2} />
        ))}
        <rect x="121" y="92" width="16" height="56" rx="8" transform="rotate(-30 129 148)" />
        {/* creases */}
        <path d="M133 140 Q150 134 168 142" fill="none" stroke={SKIN_2} strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* henna design — drawn in when the card scrolls into view */}
      <g fill="none" stroke={HENNA} strokeWidth="1.3" strokeLinecap="round">
        <circle className="henna" pathLength={1} style={d(0)} cx="160" cy="128" r="10" />
        {petals}
        <circle className="henna-fill" style={d(2)} cx="160" cy="128" r="4" fill={HENNA} stroke="none" />
        <g className="henna-fill" style={d(3)} fill={HENNA} stroke="none">
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <circle key={i} cx={160 + Math.cos(a) * 24} cy={128 + Math.sin(a) * 24} r="1.3" />;
          })}
        </g>
        <path
          className="henna"
          pathLength={1}
          style={d(4)}
          d="M132 154 Q139 161 146 154 Q153 161 160 154 Q167 161 174 154 Q181 161 188 154"
        />
        <path className="henna" pathLength={1} style={d(5)} d="M134 98 H186 M134 102 H186" />
        {FINGERS.map((f, i) => (
          <g key={f.x}>
            <rect className="henna-fill" style={d(6 + i)} x={f.x} y={f.y} width={f.w} height="13" rx={f.w / 2} fill={HENNA} stroke="none" />
            <path
              className="henna"
              pathLength={1}
              style={d(6 + i)}
              d={`M${f.x + 2} ${f.y + 21} H${f.x + f.w - 2} M${f.x + 2} ${f.y + 25} H${f.x + f.w - 2}`}
            />
            <circle className="henna-fill" style={d(6.5 + i)} cx={f.x + f.w / 2} cy={f.y + 34} r="2.2" fill={HENNA} stroke="none" />
          </g>
        ))}
        <g transform="rotate(-30 129 148)">
          <rect className="henna-fill" style={d(10)} x="121" y="92" width="16" height="12" rx="8" fill={HENNA} stroke="none" />
          <path className="henna" pathLength={1} style={d(10)} d="M123 112 H135 M123 116 H135" />
        </g>
        <path className="henna" pathLength={1} style={d(11)} d="M142 172 H178 M142 176 H178" />
        <path
          className="henna"
          pathLength={1}
          style={d(11.5)}
          d="M142 180 L146 184 L150 180 L154 184 L158 180 L162 184 L166 180 L170 184 L174 180 L178 184"
        />
        <path className="henna" pathLength={1} style={d(12)} d="M160 186 C154 190 166 194 160 200" />
        <path className="henna" pathLength={1} style={d(12.5)} d="M160 190 C152 186 150 192 156 194 M160 196 C168 192 170 198 164 199" />
      </g>

      {/* mehendi cone travelling over the hand */}
      <g className="es-cone">
        <path d="M0 0 L5 -7 L30 -46 L41 -39 L8 -3Z" fill="#4f7a24" />
        <path d="M12 -12 L22 -6 M18 -21 L28 -15 M24 -30 L34 -24" stroke="#c5a332" strokeWidth="1.4" />
        <path d="M30 -46 L37 -56 L44 -50 L41 -39Z" fill="#d9c27a" />
        <circle cx="0.5" cy="-0.5" r="1.6" fill={HENNA} />
      </g>

      <Diya x={70} y={186} />
      <Diya x={250} y={186} wait={-0.7} />
    </svg>
  );
}

/* ============================== HOLUD ============================== */

/** A relative's arm (bangles on) that reaches in to dab holud. Fingertip at 0,0. */
function DabArm({ side }: { side: "l" | "r" }) {
  return (
    <g className={`es-dab ${side}`}>
      <path d="M0 0 L-150 56" stroke={SKIN_2} strokeWidth="9" strokeLinecap="round" />
      <path d="M-58 16 l4 10 M-63 18 l4 10" stroke="#d62828" strokeWidth="2.2" />
      <path d="M-68 20 l4 10" stroke="#2a9d3f" strokeWidth="2.2" />
      <circle cx="-2" cy="1" r="5.5" fill={SKIN_2} />
      <circle cx="1" cy="-1" r="3" fill="#f2a900" />
    </g>
  );
}

/** Puff of holud powder from the point a dab lands. */
function Puff({ x, y, side }: { x: number; y: number; side: "l" | "r" }) {
  return (
    <g className={`es-puff ${side}`} transform={`translate(${x} ${y})`} fill="#ffb703">
      <circle cx="-6" cy="-6" r="1.8" />
      <circle cx="5" cy="-8" r="1.4" />
      <circle cx="8" cy="2" r="1.6" />
      <circle cx="-8" cy="4" r="1.3" />
      <circle cx="0" cy="-11" r="1.2" />
    </g>
  );
}

function Pidi({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 34} y="166" width="68" height="9" rx="2" fill="#9c4a14" />
      <path d={`M${x - 30} 170.5 H${x + 30}`} stroke="#fff3dc" strokeWidth="1" strokeDasharray="2 3" />
      <rect x={x - 30} y="175" width="6" height="8" fill="#7a3a10" />
      <rect x={x + 24} y="175" width="6" height="8" fill="#7a3a10" />
    </g>
  );
}

function Holud() {
  const marigold = ["#ff8c00", "#ffc300", "#f77f00"];
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      {/* banana leaves at the sides */}
      <g className="es-leaf">
        <path d="M-6 200 C0 140 18 96 42 70 C36 110 30 150 22 200Z" fill="#3f8f2f" />
        <path d="M-6 200 C6 150 22 110 42 70" stroke="#2b6b20" strokeWidth="1.2" fill="none" />
      </g>
      <g className="es-leaf r">
        <path d="M326 200 C320 140 302 96 278 70 C284 110 290 150 298 200Z" fill="#3f8f2f" />
        <path d="M326 200 C314 150 298 110 278 70" stroke="#2b6b20" strokeWidth="1.2" fill="none" />
      </g>

      {/* marigold swags + strands */}
      <Swag x0={0} w={160} y={4} sag={10} n={18} r={4.4} colors={marigold} />
      <Swag x0={160} w={160} y={4} sag={10} n={18} r={4.4} colors={marigold} />
      <Strand x={4} n={8} colors={marigold} gap={9.5} r={4.2} />
      <Strand x={160} n={5} colors={marigold} gap={9.5} r={4.2} wait={-1} />
      <Strand x={316} n={8} colors={marigold} gap={9.5} r={4.2} wait={-2} />

      {/* rug */}
      <rect x="0" y="182" width="320" height="18" fill="#c1121f" />
      <path d="M0 185 H320" stroke="#ffc300" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* ---------- bride ---------- */}
      <Pidi x={108} />
      <g className="es-bob">
        <path d="M80 168 C82 138 90 116 108 106 C126 116 134 138 136 168 Z" fill="#ffd60a" />
        <path d="M80 166 H136" stroke="#d62828" strokeWidth="5" />
        <path d="M80 162 H136" stroke="#2a9d3f" strokeWidth="1.6" />
        {/* anchal across */}
        <path d="M95 112 L132 158 L124 163 L91 120Z" fill="#d62828" />
        <path d="M95 112 L132 158" stroke="#ffc300" strokeWidth="1" strokeDasharray="1.5 2.5" />
        {/* hands in lap with bangles */}
        <circle cx="102" cy="148" r="5" fill={SKIN} />
        <circle cx="113" cy="149" r="5" fill={SKIN} />
        <path d="M99 142 l6 1 M110 143 l6 1" stroke="#d62828" strokeWidth="2" />
        {/* neck + head */}
        <rect x="104" y="96" width="8" height="12" fill={SKIN} />
        <circle cx="108" cy="88" r="14" fill={SKIN} />
        <path d="M94 88 C93 70 123 70 122 88 C119 79 97 79 94 88Z" fill="#1d0f0a" />
        <circle cx="122" cy="80" r="7" fill="#1d0f0a" />
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={96 + i * 4} cy={77 - Math.sin((i / 6) * Math.PI) * 3} r="2.4" fill={marigold[i % 3]} />
        ))}
        <circle cx="122" cy="80" r="3" fill="#ffc300" />
        {/* face */}
        <path d="M101 88 q3 3 6 0 M110 88 q3 3 6 0" stroke={INK} strokeWidth="1.2" fill="none" />
        <path d="M104 95 q4 4 8 0" stroke="#a4161a" strokeWidth="1.4" fill="none" />
        <circle cx="94" cy="92" r="1.8" fill="#ffc300" />
        <circle cx="122" cy="92" r="1.8" fill="#ffc300" />
        {/* holud on cheeks & forehead */}
        <ellipse cx="100" cy="93" rx="3.6" ry="2.4" fill="#f2a900" opacity="0.9" />
        <ellipse cx="116" cy="93" rx="3.6" ry="2.4" fill="#f2a900" opacity="0.9" />
        <ellipse cx="108" cy="80" rx="3" ry="1.8" fill="#f2a900" opacity="0.8" />
        {/* flower mala */}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={97 + i * 2.75} cy={104 + Math.sin((i / 8) * Math.PI) * 14} r="2.3" fill={marigold[i % 3]} />
        ))}
      </g>

      {/* ---------- groom ---------- */}
      <Pidi x={212} />
      <g className="es-bob b2">
        <path d="M178 172 C178 156 246 156 246 172Z" fill="#fff8e7" />
        <path d="M190 110 Q212 102 234 110 L240 160 L184 160Z" fill="#ffd60a" />
        <path d="M212 108 V140" stroke="#e0a800" strokeWidth="1.4" />
        <circle cx="212" cy="118" r="1.2" fill="#c1121f" />
        <circle cx="212" cy="126" r="1.2" fill="#c1121f" />
        {/* gamchha */}
        <path d="M194 110 Q212 124 230 110 L235 144 L228 144 L224 118 Q212 128 200 118 L196 144 L189 144Z" fill="#e63946" />
        <path d="M191 136 H197 M227 136 H234" stroke="#fff" strokeWidth="1.4" />
        {/* hands on knees */}
        <circle cx="190" cy="160" r="5" fill={SKIN_2} />
        <circle cx="234" cy="160" r="5" fill={SKIN_2} />
        {/* head */}
        <rect x="208" y="96" width="8" height="12" fill={SKIN_2} />
        <circle cx="212" cy="88" r="14" fill={SKIN_2} />
        <path d="M198 86 C197 70 227 70 226 86 C222 77 202 77 198 86Z" fill="#140a06" />
        <circle cx="206" cy="88" r="1.5" fill={INK} />
        <circle cx="218" cy="88" r="1.5" fill={INK} />
        <path d="M207 95 q5 4 10 0" stroke={INK} strokeWidth="1.4" fill="none" />
        <ellipse cx="203" cy="93" rx="3.8" ry="2.5" fill="#f2a900" opacity="0.9" />
        <ellipse cx="221" cy="93" rx="3.8" ry="2.5" fill="#f2a900" opacity="0.9" />
        <ellipse cx="212" cy="79" rx="3.5" ry="1.8" fill="#f2a900" opacity="0.8" />
      </g>

      {/* kula with holud bowl and pradip between them */}
      <g>
        <path d="M138 182 Q136 160 160 155 Q184 160 182 182Z" fill="#e3b768" />
        <path d="M143 178 Q142 164 160 160 Q178 164 177 178" fill="none" stroke="#c1121f" strokeWidth="1.2" strokeDasharray="2 2" />
        <ellipse cx="152" cy="172" rx="8" ry="4" fill="#fff" />
        <ellipse cx="152" cy="170" rx="6" ry="3" fill="#f2a900" />
        <circle cx="172" cy="174" r="3" fill="#ff8c00" />
        <circle cx="166" cy="177" r="2.6" fill="#ffc300" />
        <Diya x={164} y={166} wait={-0.4} />
      </g>

      {/* the dabbing hands */}
      <g transform="translate(97 93)">
        <DabArm side="l" />
      </g>
      <Puff x={98} y={92} side="l" />
      <g transform="translate(224 93) scale(-1 1)">
        <DabArm side="r" />
      </g>
      <Puff x={222} y={92} side="r" />

      {/* holud dust floating up */}
      {[40, 72, 148, 182, 250, 286].map((x, i) => (
        <circle key={x} className="es-float" style={delay(-i * 1.1)} cx={x} cy={170} r={1.6 + (i % 3) * 0.6} fill="#ffb703" />
      ))}
    </svg>
  );
}

/* ============================= WEDDING ============================= */

function Wedding() {
  const arch = Array.from({ length: 35 }, (_, i) => {
    const a = Math.PI - (i / 34) * Math.PI;
    return { x: 160 + Math.cos(a) * 128, y: 198 - Math.sin(a) * 170 };
  });
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      {/* fairy lights */}
      {Array.from({ length: 22 }, (_, i) => (
        <circle
          key={i}
          className="es-twinkle"
          style={delay(-(i % 7) * 0.45)}
          cx={(i * 47 + 13) % 320}
          cy={(i * 29 + 8) % 120}
          r={i % 3 ? 1.1 : 1.6}
          fill="#ffe8a3"
        />
      ))}

      {/* rajanigandha & rose strings hanging inside the arch */}
      {[92, 112, 132, 188, 208, 228].map((x, i) => (
        <Strand key={x} x={x} n={4 + (i % 3)} colors={["#fff6e8", "#fff6e8", "#e11d48"]} gap={8} r={2.6} wait={-i * 0.7} />
      ))}

      {/* flower arch */}
      {arch.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="5.4" fill={i % 3 === 0 ? "#e11d48" : i % 3 === 1 ? "#fff6e8" : "#f2c14e"} />
      ))}
      {arch.map((p, i) => i % 2 === 0 && <circle key={`g${i}`} cx={p.x} cy={p.y} r="1.6" fill="#7a0c1e" />)}

      {/* stage + gold sofa */}
      <rect x="0" y="180" width="320" height="20" fill="#5c0718" />
      <path d="M0 181 H320" stroke="#f2c14e" strokeWidth="1.5" />
      <path d="M86 156 Q86 104 160 100 Q234 104 234 156Z" fill="#d4a64a" />
      <path d="M94 156 Q94 112 160 108 Q226 112 226 156Z" fill="#9e0f26" />
      <path d="M94 156 Q94 112 160 108 Q226 112 226 156" fill="none" stroke="#f6d77d" strokeWidth="1" strokeDasharray="2 3" />
      <rect x="80" y="156" width="160" height="16" rx="4" fill="#d4a64a" />
      <rect x="86" y="172" width="6" height="9" fill="#a37b2c" />
      <rect x="228" y="172" width="6" height="9" fill="#a37b2c" />

      {/* ---------- bride in red benarasi with ghomta ---------- */}
      <g>
        <path d="M104 170 C106 140 112 122 130 114 C148 122 152 140 154 170Z" fill="#c8102e" />
        <path d="M104 168 H154" stroke="#f2c14e" strokeWidth="5" />
        {[116, 126, 136, 144].map((x, i) => (
          <circle key={x} cx={x} cy={142 + (i % 2) * 10} r="1.4" fill="#f2c14e" />
        ))}
        {/* ghomta (behind), then the face it frames */}
        <path d="M114 106 C112 78 148 78 146 106 L152 128 Q130 136 108 128Z" fill="#b00d27" />
        <circle cx="130" cy="99" r="11" fill={SKIN} />
        <path d="M119 99 C118 86 142 86 141 99 C138 91 122 91 119 99Z" fill="#2a0a0a" />
        <path d="M125 100 q2.5 1.6 5 0 M132 100 q2.5 1.6 5 0" stroke={INK} strokeWidth="1" fill="none" />
        <path d="M127.5 105.5 q2.5 1.6 5 0" stroke="#a4161a" strokeWidth="1.4" fill="none" />
        <circle cx="133" cy="103" r="2.2" fill="none" stroke="#f2c14e" strokeWidth="0.9" />
        <path d="M117 100 C114 80 146 80 143 100" fill="none" stroke="#f2c14e" strokeWidth="2" />
        <path d="M130 90 L130 93" stroke="#f2c14e" strokeWidth="1.2" />
        <circle cx="130" cy="94.5" r="2" fill="#f2c14e" />
        {/* gold necklace */}
        <path d="M122 112 Q130 122 138 112" fill="none" stroke="#f2c14e" strokeWidth="2.4" />
      </g>

      {/* ---------- groom in sherwani & pagri ---------- */}
      <g>
        <path d="M166 170 L170 124 Q190 112 210 124 L214 170Z" fill="#f3e3c0" />
        <path d="M190 118 V168" stroke="#d4a64a" strokeWidth="1.2" />
        {[128, 138, 148, 158].map((y) => (
          <circle key={y} cx="190" cy={y} r="1.3" fill="#b8862b" />
        ))}
        <path d="M172 124 L206 168 L198 170 L168 132Z" fill="#7a0c1e" />
        <rect x="186" y="106" width="8" height="10" fill={SKIN_2} />
        <circle cx="190" cy="98" r="11" fill={SKIN_2} />
        <circle cx="186" cy="99" r="1.2" fill={INK} />
        <circle cx="194" cy="99" r="1.2" fill={INK} />
        <path d="M186 104 q4 3 8 0" stroke={INK} strokeWidth="1.2" fill="none" />
        {/* pagri with kalgi */}
        <path d="M177 96 C175 76 205 76 203 96 C196 90 184 90 177 96Z" fill="#f2c14e" />
        <path d="M178 90 Q190 84 202 90 M178 94 Q190 88 202 94" stroke="#c8102e" strokeWidth="1.2" fill="none" />
        <circle cx="190" cy="84" r="2.6" fill="#c8102e" stroke="#f2c14e" strokeWidth="0.8" />
        <path className="es-plume" d="M190 82 C186 72 194 66 192 58 C198 64 196 74 190 82Z" fill="#fff6e8" />
        {/* groom's mala */}
        {Array.from({ length: 11 }, (_, i) => (
          <circle key={i} cx={178 + i * 2.4} cy={116 + Math.sin((i / 10) * Math.PI) * 22} r="2.2" fill={i % 2 ? "#e11d48" : "#fff6e8"} />
        ))}
      </g>

      {/* the aarshi (mirror) between them */}
      <g className="es-mirror">
        <rect x="157" y="146" width="6" height="18" rx="2" fill="#d4a64a" />
        <ellipse cx="160" cy="132" rx="13" ry="16" fill="#d4a64a" />
        <ellipse cx="160" cy="132" rx="10" ry="13" fill="#fde7c8" />
        <path className="es-glint" d="M152 126 L162 120 L166 124 L154 132Z" fill="#fff" />
        <path
          className="es-heart"
          d="M160 140 C152 134 154 127 158 127 C159.5 127 160 128.5 160 129 C160 128.5 160.5 127 162 127 C166 127 168 134 160 140Z"
          fill="#e11d48"
        />
        <circle cx="148" cy="148" r="4.4" fill={SKIN} />
        <circle cx="172" cy="148" r="4.4" fill={SKIN_2} />
      </g>

      {/* petals falling */}
      {[60, 110, 170, 230, 270].map((x, i) => (
        <ellipse key={x} className="es-fall" style={delay(-i * 1.4)} cx={x} cy="-8" rx="2.6" ry="1.6" fill={i % 2 ? "#ff4d6d" : "#fff0f3"} />
      ))}

      {/* curtains that part when the card comes into view */}
      <g className="es-curtain l">
        <rect x="-4" y="0" width="166" height="200" fill="#7a0a1c" />
        {[20, 50, 80, 110, 140].map((x) => (
          <path key={x} d={`M${x} 0 V200`} stroke="#5a0614" strokeWidth="6" />
        ))}
        <path d="M160 0 V200" stroke="#f2c14e" strokeWidth="3" />
      </g>
      <g className="es-curtain r">
        <rect x="158" y="0" width="166" height="200" fill="#7a0a1c" />
        {[180, 210, 240, 270, 300].map((x) => (
          <path key={x} d={`M${x} 0 V200`} stroke="#5a0614" strokeWidth="6" />
        ))}
        <path d="M160 0 V200" stroke="#f2c14e" strokeWidth="3" />
      </g>
    </svg>
  );
}

/* ============================== WALIMA ============================= */

function Walima() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      {/* arched windows with the night outside */}
      {[46, 274].map((x) => (
        <g key={x}>
          <path d={`M${x - 26} 150 V70 Q${x} 30 ${x + 26} 70 V150Z`} fill="#1f3566" stroke="#cdb57a" strokeWidth="1.5" />
          <path d={`M${x} 46 V150 M${x - 26} 100 H${x + 26}`} stroke="#cdb57a" strokeWidth="0.8" opacity="0.6" />
        </g>
      ))}
      <path d="M282 62 A9 9 0 1 1 270 74 A7 7 0 1 0 282 62Z" fill="#f6e7b5" />
      <Sparkle x={36} y={70} s={0.5} wait={-0.3} />
      <Sparkle x={58} y={88} s={0.4} wait={-1.2} />
      <Sparkle x={264} y={112} s={0.45} wait={-0.8} />

      {/* light cone + spotlight on the floor */}
      <path d="M148 24 L172 24 L240 190 L80 190Z" fill="#fff" opacity="0.05" />
      <rect x="0" y="180" width="320" height="20" fill="#0a1430" />
      <path d="M0 180 H320" stroke="#cdb57a" strokeWidth="0.8" opacity="0.6" />
      <ellipse cx="158" cy="190" rx="78" ry="8" fill="#fff" opacity="0.1" />

      {/* string lights */}
      {[0, 186].map((x0) => (
        <g key={x0}>
          <path d={`M${x0} 22 Q${x0 + 67} 50 ${x0 + 134} 22`} fill="none" stroke="#6b5a2e" strokeWidth="0.7" />
          {Array.from({ length: 9 }, (_, i) => {
            const t = (i + 0.5) / 9;
            return (
              <circle
                key={i}
                className="es-twinkle"
                style={delay(-i * 0.37)}
                cx={x0 + 134 * t}
                cy={22 + 28 * 2 * t * (1 - t)}
                r="1.8"
                fill="#ffe29a"
              />
            );
          })}
        </g>
      ))}

      {/* chandelier */}
      <g>
        <path d="M160 0 V14" stroke="#cdb57a" strokeWidth="1.2" />
        <ellipse cx="160" cy="16" rx="22" ry="3.5" fill="#e8d6a8" />
        <path d="M136 18 Q160 38 184 18" fill="none" stroke="#e8d6a8" strokeWidth="1.6" />
        <path d="M144 18 Q160 30 176 18" fill="none" stroke="#e8d6a8" strokeWidth="1.2" />
        {[136, 148, 160, 172, 184].map((x, i) => (
          <g key={x}>
            <rect x={x - 1.2} y="10" width="2.4" height="6" fill="#fff8e6" />
            <path className="es-flame" style={delay(-i * 0.3)} d={`M${x} 5 C${x + 2} 8 ${x + 1.6} 10 ${x} 10 C${x - 1.6} 10 ${x - 2} 8 ${x} 5Z`} fill="#ffd36b" />
          </g>
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            className="es-twinkle"
            style={delay(-i * 0.5)}
            cx={140 + i * 5}
            cy={26 + Math.sin((i / 8) * Math.PI) * 6}
            r="1.7"
            fill="#ffffff"
          />
        ))}
        <path d="M160 34 L163 40 L160 46 L157 40Z" fill="#fff" className="es-twinkle" />
      </g>

      {/* round tables in the background */}
      {[52, 268].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 26} 162 H${x + 26} L${x + 30} 182 H${x - 30}Z`} fill="#efe8da" />
          <ellipse cx={x} cy="162" rx="26" ry="4" fill="#fbf7ef" />
          <rect x={x - 1.5} y="148" width="3" height="12" fill="#fff8e6" />
          <path className="es-flame" style={delay(-i * 0.6)} d={`M${x} 141 C${x + 2.5} 145 ${x + 2} 148 ${x} 148 C${x - 2} 148 ${x - 2.5} 145 ${x} 141Z`} fill="#ffd36b" />
          <circle cx={x - 8} cy="159" r="3" fill="#e7a3a6" />
          <circle cx={x + 8} cy="159" r="3" fill="#fbf7ef" stroke="#e7a3a6" strokeWidth="0.8" />
        </g>
      ))}

      {/* the couple, swaying together */}
      <g className="es-dance">
        {/* bride — blush gown & dupatta */}
        <path d="M124 106 Q136 100 148 106 L150 128 Q168 160 170 190 L102 190 Q104 160 122 128Z" fill="#f3d3c8" />
        <path d="M130 132 Q125 160 118 188 M142 132 Q147 160 154 188" stroke="#d9aea2" strokeWidth="1" fill="none" />
        <path d="M122 128 Q136 133 150 128" stroke="#d4af6a" strokeWidth="2.6" fill="none" />
        <path d="M124 110 L122 134" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M148 110 L156 134" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round" />
        {/* bouquet */}
        <path d="M121 140 L117 152 M121 140 L124 152" stroke="#4f7a24" strokeWidth="1.2" />
        <circle cx="118" cy="138" r="3.2" fill="#f2c9c7" />
        <circle cx="124" cy="137" r="3.2" fill="#fff" />
        <circle cx="121" cy="133" r="3.2" fill="#e7a3a6" />
        {/* head */}
        <rect x="132" y="96" width="8" height="10" fill={SKIN} />
        <circle cx="136" cy="89" r="10.5" fill={SKIN} />
        <path d="M125.5 90 C124 76 148 76 146.5 90 C144 82 128 82 125.5 90Z" fill="#1d0f0a" />
        <path d="M131 90 q2.4 1.6 4.8 0 M137.5 90 q2.4 1.6 4.8 0" stroke={INK} strokeWidth="1" fill="none" />
        <path d="M133.5 95.5 q2.5 1.8 5 0" stroke="#b5304a" strokeWidth="1.3" fill="none" />
        <circle cx="136" cy="80.5" r="1.8" fill="#f2c14e" />
        <path d="M128 106 Q136 114 144 106" fill="none" stroke="#f2c14e" strokeWidth="1.6" />
        {/* sheer dupatta over the head */}
        <path
          d="M124 92 C120 72 152 72 148 92 L154 130 Q152 134 149 128 L145 96 C143 82 129 82 127 96 L123 128 Q119 132 118 126Z"
          fill="#fbe9e1"
          opacity="0.82"
        />
        <path d="M124 92 C120 72 152 72 148 92" fill="none" stroke="#d4af6a" strokeWidth="1" />

        {/* groom — black suit, bow tie, pocket square */}
        <rect x="169" y="152" width="8" height="36" fill="#14141c" />
        <rect x="180" y="152" width="8" height="36" fill="#14141c" />
        <ellipse cx="172" cy="190" rx="6" ry="2.4" fill="#000" />
        <ellipse cx="185" cy="190" rx="6" ry="2.4" fill="#000" />
        <path d="M162 106 Q178 100 194 106 L197 158 L159 158Z" fill="#1b1b26" />
        <path d="M172 104 L178 128 L184 104Z" fill="#fff" />
        <path d="M172 104 L178 128 L167 112Z M184 104 L178 128 L189 112Z" fill="#2c2c3c" />
        <path d="M174 105 L178 107.5 L174 110Z M182 105 L178 107.5 L182 110Z" fill="#7a0c1e" />
        <circle cx="178" cy="136" r="1.1" fill="#555" />
        <circle cx="178" cy="145" r="1.1" fill="#555" />
        <path d="M185 116 L190 114 L191 118Z" fill="#fff" />
        <path d="M163 110 L157 134" stroke="#1b1b26" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M193 110 L197 150" stroke="#1b1b26" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="197.5" cy="153" r="3.4" fill={SKIN_2} />
        <circle cx="157" cy="136" r="3.8" fill={SKIN_2} />
        <rect x="174" y="95" width="8" height="10" fill={SKIN_2} />
        <circle cx="178" cy="88" r="10.5" fill={SKIN_2} />
        <path d="M167.5 88 C166 73 191 73 189 87 C186 80 175 78 167.5 88Z" fill="#140a06" />
        <circle cx="174" cy="89" r="1.2" fill={INK} />
        <circle cx="182" cy="89" r="1.2" fill={INK} />
        <path d="M174.5 94 q3.5 2.6 7 0" stroke={INK} strokeWidth="1.2" fill="none" />
      </g>

      {/* champagne-gold bokeh floating up */}
      {[30, 96, 140, 206, 248, 300].map((x, i) => (
        <circle key={x} className="es-float slow" style={delay(-i * 1.6)} cx={x} cy={175} r={2.5 + (i % 3)} fill="#f1d79a" opacity="0.35" />
      ))}

      {/* camera flashes — the photo session */}
      {[
        [78, 120, 0],
        [250, 60, -2.1],
        [112, 52, -3.4],
        [228, 140, -1.2],
      ].map(([x, y, w]) => (
        <g key={`${x}`} className="es-flash" style={delay(w)} transform={`translate(${x} ${y})`}>
          <circle r="10" fill="#fff" opacity="0.35" />
          <path d="M0 -11 L2 -2 L11 0 L2 2 L0 11 L-2 2 L-11 0 L-2 -2Z" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}

/* ============================== export ============================= */

const SCENES: Record<string, () => ReactNode> = {
  mehendi: Mehendi,
  holud: Holud,
  wedding: Wedding,
  walima: Walima,
};

/** The animated scene for an event's theme (nothing for an unknown theme). */
export default function EventScene({ theme, caption }: { theme: string; caption?: string }) {
  const Scene = SCENES[theme];
  if (!Scene) return null;
  return (
    <figure className="ev-figure">
      <div className={`ev-scene es-${theme}`}>
        <Scene />
      </div>
      {caption && <figcaption className="ev-caption script">{caption}</figcaption>}
    </figure>
  );
}
