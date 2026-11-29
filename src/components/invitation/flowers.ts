// Flower effects: marigolds, rose petals, rajanigandha and leaves.
// Pieces are added to a fixed, full-screen layer and animated with the
// Web Animations API, then removed.

const KINDS = ["marigold", "marigold", "rose", "rose", "white", "leaf", "pink"];

function reduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function piece(layer: HTMLElement) {
  const el = document.createElement("i");
  el.className = `fl ${KINDS[Math.floor(Math.random() * KINDS.length)]}`;
  const size = 10 + Math.random() * 10;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  layer.appendChild(el);
  return el;
}

/** Flowers burst out of a point (screen coordinates) and fall down. */
export function flowerBurst(layer: HTMLElement | null, x: number, y: number, count = 22) {
  if (!layer || reduced()) return;
  for (let i = 0; i < count; i++) {
    const el = piece(layer);
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const power = 90 + Math.random() * 140;
    const dx = Math.cos(angle) * power;
    const dy = Math.sin(angle) * power;
    const fall = 220 + Math.random() * 260;
    const rot = (Math.random() - 0.5) * 900;
    const anim = el.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(0.3) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx}px, ${y + dy}px) scale(1) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${x + dx * 1.4}px, ${y + dy + fall}px) scale(0.9) rotate(${rot}deg)`, opacity: 0 },
      ],
      { duration: 1600 + Math.random() * 900, easing: "cubic-bezier(.2,.65,.35,1)", fill: "forwards" }
    );
    anim.onfinish = () => el.remove();
  }
}

/** A shower of flowers falling from the top of the screen. */
export function flowerRain(layer: HTMLElement | null, count = 60) {
  if (!layer || reduced()) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < count; i++) {
    const el = piece(layer);
    const x = Math.random() * w;
    const drift = (Math.random() - 0.5) * 160;
    const rot = (Math.random() - 0.5) * 1000;
    const anim = el.animate(
      [
        { transform: `translate(${x}px, -30px) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + drift}px, ${h + 30}px) rotate(${rot}deg)`, opacity: 0.85 },
      ],
      {
        duration: 2400 + Math.random() * 2000,
        delay: Math.random() * 900,
        easing: "cubic-bezier(.3,.1,.6,1)",
        fill: "both",
      }
    );
    anim.onfinish = () => el.remove();
  }
}

/** Centre of an element, for keyboard presses (which have no pointer position). */
export function pointOf(e: { clientX: number; clientY: number; currentTarget: Element }) {
  if (e.clientX || e.clientY) return { x: e.clientX, y: e.clientY };
  const r = e.currentTarget.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 3 };
}
