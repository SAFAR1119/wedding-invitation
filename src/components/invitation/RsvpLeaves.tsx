"use client";

import { useState, useTransition, type MouseEvent } from "react";
import { X } from "lucide-react";
import type { Lang, WeddingEvent } from "@/data/wedding";
import { formatDate } from "@/lib/bangla";
import { saveRsvp } from "@/app/i/[token]/actions";
import { flowerBurst, pointOf } from "./flowers";
import type { T } from "./i18n";

/** Heart-shaped paan (betel) leaf. */
function PaanLeaf() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22 C5 16 2 11 4.5 7 C6.5 4 10 4.5 12 7.5 C14 4.5 17.5 4 19.5 7 C22 11 19 16 12 22Z" fill="currentColor" />
      <path d="M12 21 V8 M12 15 L8 11 M12 15 L16 11 M12 11 L9.5 8.5 M12 11 L14.5 8.5" stroke="rgba(255,255,255,.55)" strokeWidth="0.9" fill="none" />
    </svg>
  );
}

interface RowProps {
  event: WeddingEvent;
  lang: Lang;
  t: T;
  token: string;
  initial: boolean | null;
  layer: HTMLElement | null;
}

function RsvpRow({ event, lang, t, token, initial, layer }: RowProps) {
  const [rsvp, setRsvp] = useState<boolean | null>(initial);
  const [failed, setFailed] = useState(false);
  const [swing, setSwing] = useState(false);
  const [pending, startTransition] = useTransition();

  function answer(attending: boolean, e: MouseEvent<HTMLButtonElement>) {
    const previous = rsvp;
    setRsvp(attending);
    setFailed(false);
    if (attending) {
      setSwing(false);
      requestAnimationFrame(() => setSwing(true));
      const { x, y } = pointOf(e);
      flowerBurst(layer, x, y, 16);
    }
    startTransition(async () => {
      const ok = await saveRsvp(token, event.id, attending);
      if (!ok) {
        setRsvp(previous);
        setFailed(true);
      }
    });
  }

  return (
    <div className={`rsvp-row tone-${event.theme}`}>
      <div className="rsvp-head">
        <h3>{lang === "bn" ? event.bengaliTitle : event.title}</h3>
        <span>{formatDate(event.startAt, lang)}</span>
      </div>
      <div className="rsvp-btns">
        <button
          type="button"
          className={`leaf-btn${rsvp === true ? " on" : ""}${swing ? " swinging" : ""}`}
          aria-pressed={rsvp === true}
          disabled={pending}
          onClick={(e) => answer(true, e)}
          onAnimationEnd={() => setSwing(false)}
        >
          <PaanLeaf /> {t("yes")}
        </button>
        <button
          type="button"
          className={`no-btn${rsvp === false ? " on" : ""}`}
          aria-pressed={rsvp === false}
          disabled={pending}
          onClick={(e) => answer(false, e)}
        >
          <X size={15} aria-hidden /> {t("no")}
        </button>
      </div>
      {rsvp !== null && !failed && <p className="rsvp-msg">{rsvp ? t("thanksYes") : t("thanksNo")}</p>}
      {failed && <p className="rsvp-msg error">{t("rsvpError")}</p>}
    </div>
  );
}

interface RsvpLeavesProps {
  events: WeddingEvent[];
  lang: Lang;
  t: T;
  token: string;
  rsvps: Record<string, boolean>;
  deadline: string;
  layer: HTMLElement | null;
}

export default function RsvpLeaves({ events, lang, t, token, rsvps, deadline, layer }: RsvpLeavesProps) {
  return (
    <div className="rsvp-list">
      {events.map((e) => (
        <RsvpRow
          key={e.id}
          event={e}
          lang={lang}
          t={t}
          token={token}
          initial={e.id in rsvps ? rsvps[e.id] : null}
          layer={layer}
        />
      ))}
      <p className="deadline">
        {t("deadline")}: {formatDate(deadline, lang)}
      </p>
    </div>
  );
}
