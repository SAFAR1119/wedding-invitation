"use client";

import { useState, useTransition } from "react";
import type { Lang, WeddingEvent } from "@/data/wedding";
import { bongabdo, formatDate, formatTime, toCalStamp } from "@/lib/bangla";
import { saveRsvp } from "@/app/i/[token]/actions";
import type { T } from "./i18n";
import { downloadIcs } from "./ics";

interface EventCardProps {
  event: WeddingEvent;
  lang: Lang;
  t: T;
  token: string;
  rsvpDeadline: string;
  initialRsvp: boolean | null;
  onYes: () => void;
}

export default function EventCard({
  event,
  lang,
  t,
  token,
  rsvpDeadline,
  initialRsvp,
  onYes,
}: EventCardProps) {
  const [rsvp, setRsvp] = useState<boolean | null>(initialRsvp);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  const title = lang === "bn" ? event.bengaliTitle : event.title;
  const q = encodeURIComponent(event.mapQuery);

  // Built on click so the guest's own link is included (window is client-only).
  const gcal = (pageUrl: string) =>
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${toCalStamp(event.startAt)}/${toCalStamp(event.endAt)}` +
    `&location=${encodeURIComponent(`${event.venueText.en}, ${event.addressText.en}`)}` +
    `&details=${encodeURIComponent(pageUrl)}`;

  function answer(attending: boolean) {
    const previous = rsvp;
    setRsvp(attending);
    setFailed(false);
    if (attending) onYes();
    startTransition(async () => {
      const ok = await saveRsvp(token, event.id, attending);
      if (!ok) {
        setRsvp(previous);
        setFailed(true);
      }
    });
  }

  const rows: { label: string; value: string; small?: string }[] = [
    {
      label: t("date"),
      value: formatDate(event.startAt, lang),
      small: lang === "bn" ? bongabdo(event.startAt) : undefined,
    },
    {
      label: t("time"),
      value: `${formatTime(event.startAt, lang)} – ${formatTime(event.endAt, lang)}`,
    },
    {
      label: t("venue"),
      value: event.venueText[lang],
      small: event.addressText[lang],
    },
  ];

  const extra: { label: string; value: string; small?: string }[] = [];
  if (event.landmark[lang])
    extra.push({
      label: t("landmark"),
      value: event.landmark[lang],
      small: event.parking[lang] ? `${t("parking")}: ${event.parking[lang]}` : undefined,
    });
  else if (event.parking[lang]) extra.push({ label: t("parking"), value: event.parking[lang] });
  if (event.dress[lang]) extra.push({ label: t("dress"), value: event.dress[lang] });

  return (
    <article className={`event-card t-${event.section} theme-${event.theme}`}>
      <h3>{title}</h3>

      <dl>
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>
              {r.value}
              {r.small && <small>{r.small}</small>}
            </dd>
          </div>
        ))}
      </dl>

      {extra.length > 0 && (
        <dl>
          {extra.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                {r.value}
                {r.small && <small>{r.small}</small>}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="btn-row">
        <a className="chip" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
          📍 {t("map")}
        </a>
        <a className="chip" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">
          🧭 {t("directions")}
        </a>
        <a className="chip" href="https://pathao.com/" target="_blank" rel="noopener noreferrer">
          🛵 Pathao
        </a>
        <a
          className="chip"
          href={`https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${q}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          🚗 Uber
        </a>
      </div>

      <div className="btn-row">
        <a
          className="chip"
          href={gcal("")}
          onClick={(e) => (e.currentTarget.href = gcal(window.location.href))}
          target="_blank"
          rel="noopener noreferrer"
        >
          📅 {t("gcal")}
        </a>
        <button
          type="button"
          className="chip"
          onClick={() =>
            downloadIcs({
              filename: `${event.id}.ics`,
              title,
              start: event.startAt,
              end: event.endAt,
              location: `${event.venueText.en}, ${event.addressText.en}`,
              description: window.location.href,
            })
          }
        >
          ⬇ {t("ics")}
        </button>
      </div>

      <form className="rsvp" onSubmit={(e) => e.preventDefault()}>
        <h4>{t("coming")}</h4>
        <div className="seg">
          <button
            type="button"
            className={rsvp === true ? "on yes" : ""}
            aria-pressed={rsvp === true}
            disabled={pending}
            onClick={() => answer(true)}
          >
            {t("yes")}
          </button>
          <button
            type="button"
            className={rsvp === false ? "on no" : ""}
            aria-pressed={rsvp === false}
            disabled={pending}
            onClick={() => answer(false)}
          >
            {t("no")}
          </button>
        </div>
        {rsvp !== null && !failed && (
          <p className="rsvp-thanks">{rsvp ? t("thanksYes") : t("thanksNo")}</p>
        )}
        {failed && <p className="rsvp-error">{t("rsvpError")}</p>}
        <small className="deadline">
          {t("deadline")}: {formatDate(rsvpDeadline, lang)}
        </small>
      </form>
    </article>
  );
}
