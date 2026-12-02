"use client";

import { useMemo, useRef, useState } from "react";
import type { Lang, WeddingEvent } from "@/data/wedding";
import type { T } from "./i18n";
import Palki from "./Palki";

/** A short "kring-kring" made with the Web Audio API (no sound file needed). */
function ringBell() {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.16].forEach((at) => {
      [2400, 3150].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + at);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + at + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.32);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + at);
        osc.stop(ctx.currentTime + at + 0.35);
      });
    });
    window.setTimeout(() => ctx.close(), 900);
  } catch {
    /* sound is optional */
  }
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#2c140e" strokeWidth="4" />
      <g className="rk-spokes">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={Math.round((cx + Math.cos(a) * (r - 2)) * 100) / 100}
              y2={Math.round((cy + Math.sin(a) * (r - 2)) * 100) / 100}
              stroke="#8a6a3a"
              strokeWidth="1.2"
            />
          );
        })}
      </g>
      <circle cx={cx} cy={cy} r="3.5" fill="#c4301c" />
    </g>
  );
}

function RickshawSvg() {
  return (
    <svg viewBox="0 0 230 150" aria-hidden="true">
      <ellipse cx="118" cy="142" rx="100" ry="5" fill="#2c140e" opacity="0.12" />
      {/* frame */}
      <path d="M42 120 L70 92 L156 112" fill="none" stroke="#2c140e" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 92 L64 70 M54 68 H72" fill="none" stroke="#2c140e" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M82 84 H100" stroke="#2c140e" strokeWidth="6" strokeLinecap="round" />
      <path d="M90 84 L96 108" stroke="#2c140e" strokeWidth="3" />
      {/* bell */}
      <g className="rk-bell">
        <circle cx="58" cy="63" r="5" fill="#e0b24a" stroke="#b8862f" />
        <circle cx="58" cy="63" r="1.6" fill="#b8862f" />
      </g>
      {/* passenger box with painted panel */}
      <rect x="120" y="74" width="62" height="30" rx="6" fill="#c4301c" />
      <rect x="126" y="79" width="50" height="20" rx="4" fill="#f2b21f" />
      <circle cx="140" cy="89" r="5" fill="#2e7d32" />
      <circle cx="151" cy="89" r="5" fill="#d62839" />
      <circle cx="162" cy="89" r="5" fill="#1e5aa8" />
      <circle cx="151" cy="89" r="2" fill="#fffaf0" />
      <rect x="116" y="68" width="70" height="8" rx="4" fill="#2e7d32" />
      {/* hood, striped like the painted rickshaws of Dhaka */}
      <path d="M120 72 Q122 22 172 18 Q200 20 200 72 L190 72 Q188 32 170 30 Q132 32 130 72Z" fill="#233d8c" />
      <path d="M124 60 Q128 26 172 24 Q196 26 196 60" fill="none" stroke="#f2b21f" strokeWidth="3" />
      <path d="M127 48 Q132 30 172 29 Q192 30 194 48" fill="none" stroke="#d62839" strokeWidth="2.4" />
      {[128, 140, 154, 168, 182, 194].map((x, i) => (
        <g key={x} className="rk-tassel" style={{ animationDelay: `${-i * 0.2}s` }}>
          <line x1={x} y1={24 + Math.abs(3 - i) * 3} x2={x} y2={30 + Math.abs(3 - i) * 3} stroke="#e0b24a" />
          <circle cx={x} cy={32 + Math.abs(3 - i) * 3} r="2.2" fill={i % 2 ? "#d62839" : "#f2b21f"} />
        </g>
      ))}
      <Wheel cx={42} cy={120} r={20} />
      <Wheel cx={160} cy={114} r={26} />
    </svg>
  );
}

interface RickshawProps {
  events: WeddingEvent[];
  lang: Lang;
  t: T;
}

/** Ring the rickshaw bell — each ring shows the next travel tip. */
export default function Rickshaw({ events, lang, t }: RickshawProps) {
  const [n, setN] = useState(0);
  const [ringing, setRinging] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const tips = useMemo(() => {
    const list: string[] = [];
    for (const e of events) {
      const name = lang === "bn" ? e.bengaliTitle : e.title;
      if (e.landmark[lang]) list.push(`${name} — ${t("landmark")}: ${e.landmark[lang]}`);
      if (e.parking[lang]) list.push(`${name} — ${t("parking")}: ${e.parking[lang]}`);
    }
    list.push(t("tipRide"), t("tipEarly"), t("tipShawl"));
    return list;
  }, [events, lang, t]);

  function ring() {
    ringBell();
    setN((v) => v + 1);
    setRinging(false);
    window.clearTimeout(timer.current);
    // next frame so the class re-applies and the shake restarts
    requestAnimationFrame(() => setRinging(true));
    timer.current = window.setTimeout(() => setRinging(false), 1200);
  }

  return (
    <div className="ride">
      <Palki t={t} />
      <button type="button" className={`rickshaw${ringing ? " ringing" : ""}`} onClick={ring} aria-label={t("rideTap")}>
        <span className={`kring${ringing ? " show" : ""}`} aria-hidden="true">
          {t("kring")}
        </span>
        <RickshawSvg />
      </button>
      {n === 0 && <p className="tap-hint">{t("rideTap")}</p>}
      <div className="detail-box" key={n} aria-live="polite">
        {n === 0 ? t("tipFirst") : tips[(n - 1) % tips.length]}
      </div>
    </div>
  );
}
