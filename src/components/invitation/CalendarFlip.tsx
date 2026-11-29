"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Lang, WeddingEvent } from "@/data/wedding";
import { bongabdo, dateParts, formatTime } from "@/lib/bangla";
import type { T } from "./i18n";

interface CalendarFlipProps {
  events: WeddingEvent[];
  lang: Lang;
  t: T;
}

/** A wall calendar — turn the page to go from one function to the next. */
export default function CalendarFlip({ events, lang, t }: CalendarFlipProps) {
  const [idx, setIdx] = useState(0);
  const event = events[idx];
  const p = dateParts(event.startAt, lang);
  const go = (step: number) => setIdx((i) => (i + step + events.length) % events.length);

  return (
    <div className="cal">
      <div className="cal-rings" aria-hidden="true">
        <i />
        <i />
      </div>
      <button type="button" className={`cal-sheet tone-${event.theme}`} onClick={() => go(1)} aria-label={t("calNext")}>
        <span className="cal-month">
          {p.month} {p.year}
        </span>
        {/* key re-runs the page-turn animation */}
        <span className="cal-page" key={idx} aria-live="polite">
          <strong className="cal-day">{p.day}</strong>
          <span className="cal-weekday">{p.weekday}</span>
          <span className="cal-event">{lang === "bn" ? event.bengaliTitle : event.title}</span>
          <span className="cal-time">
            {formatTime(event.startAt, lang)} · {event.venueText[lang]}
          </span>
          {lang === "bn" && <span className="cal-bangla">{bongabdo(event.startAt)}</span>}
        </span>
      </button>

      {events.length > 1 && (
        <div className="cal-nav">
          <button type="button" className="round-btn" onClick={() => go(-1)} aria-label={t("calPrev")}>
            <ChevronLeft size={18} aria-hidden />
          </button>
          <div className="cal-dots" aria-hidden="true">
            {events.map((e, i) => (
              <i key={e.id} className={i === idx ? "on" : ""} />
            ))}
          </div>
          <button type="button" className="btn-pill" onClick={() => go(1)}>
            {t("calNext")} <ChevronRight size={16} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
