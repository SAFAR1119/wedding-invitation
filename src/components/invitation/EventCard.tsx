"use client";

import { useState, useTransition, type ComponentType } from "react";
import {
  Bike,
  CalendarDays,
  CalendarPlus,
  Car,
  Check,
  Clock,
  Download,
  Flower2,
  Gem,
  Hand,
  Landmark,
  MapPin,
  Moon,
  Navigation,
  Shirt,
  Sparkles,
  X,
} from "lucide-react";
import type { Lang, WeddingEvent } from "@/data/wedding";
import { bongabdo, formatDate, formatTime, toCalStamp } from "@/lib/bangla";
import { saveRsvp } from "@/app/i/[token]/actions";
import type { StringKey, T } from "./i18n";
import { downloadIcs } from "./ics";
import { ArchTop } from "./decor";
import EventScene from "./EventScene";

interface EventCardProps {
  event: WeddingEvent;
  index: number;
  lang: Lang;
  t: T;
  token: string;
  rsvpDeadline: string;
  initialRsvp: boolean | null;
  onYes: () => void;
}

type Icon = ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;

/** Motif shown in the arch of each event (keyed by `event.theme`). */
const MOTIFS: Record<string, Icon> = {
  mehendi: Hand,
  holud: Flower2,
  wedding: Gem,
  walima: Moon,
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export default function EventCard({ event, index, lang, t, token, rsvpDeadline, initialRsvp, onYes }: EventCardProps) {
  const [rsvp, setRsvp] = useState<boolean | null>(initialRsvp);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  const title = lang === "bn" ? event.bengaliTitle : event.title;
  const q = encodeURIComponent(event.mapQuery);
  const Motif = MOTIFS[event.theme] ?? Sparkles;
  const sceneKey = `scene_${event.theme}` as StringKey;
  const sceneCaption = event.theme in MOTIFS ? t(sceneKey) : undefined;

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

  const rows: { icon: Icon; label: string; value: string; small?: string }[] = [
    {
      icon: CalendarDays,
      label: t("date"),
      value: formatDate(event.startAt, lang),
      small: lang === "bn" ? bongabdo(event.startAt) : undefined,
    },
    {
      icon: Clock,
      label: t("time"),
      value: `${formatTime(event.startAt, lang)} – ${formatTime(event.endAt, lang)}`,
    },
    {
      icon: MapPin,
      label: t("venue"),
      value: event.venueText[lang],
      small: event.addressText[lang],
    },
  ];
  if (event.landmark[lang])
    rows.push({
      icon: Landmark,
      label: t("landmark"),
      value: event.landmark[lang],
      small: event.parking[lang] ? `${t("parking")}: ${event.parking[lang]}` : undefined,
    });
  else if (event.parking[lang]) rows.push({ icon: Car, label: t("parking"), value: event.parking[lang] });
  if (event.dress[lang]) rows.push({ icon: Shirt, label: t("dress"), value: event.dress[lang] });

  return (
    <article className={`jharokha theme-${event.theme}`}>
      <ArchTop>
        <span className="motif">
          <Motif size={22} strokeWidth={1.5} aria-hidden />
        </span>
      </ArchTop>

      <div className="j-body">
        <p className="j-num caps">{ROMAN[index] ?? index + 1}</p>
        <h3 className="j-title script">{title}</h3>
        <EventScene theme={event.theme} caption={sceneCaption} />

        <dl className="j-rows">
          {rows.map(({ icon: RowIcon, label, value, small }) => (
            <div key={label}>
              <dt>
                <RowIcon size={16} strokeWidth={1.6} aria-hidden />
                <span>{label}</span>
              </dt>
              <dd>
                {value}
                {small && <small>{small}</small>}
              </dd>
            </div>
          ))}
        </dl>

        <div className="btn-grid">
          <a className="chip" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
            <MapPin size={15} aria-hidden /> {t("map")}
          </a>
          <a className="chip" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">
            <Navigation size={15} aria-hidden /> {t("directions")}
          </a>
          <a className="chip" href="https://pathao.com/" target="_blank" rel="noopener noreferrer">
            <Bike size={15} aria-hidden /> Pathao
          </a>
          <a
            className="chip"
            href={`https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${q}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Car size={15} aria-hidden /> Uber
          </a>
          <a
            className="chip"
            href={gcal("")}
            onClick={(e) => (e.currentTarget.href = gcal(window.location.href))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CalendarPlus size={15} aria-hidden /> {t("gcal")}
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
            <Download size={15} aria-hidden /> {t("ics")}
          </button>
        </div>

        <form className="rsvp" onSubmit={(e) => e.preventDefault()}>
          <h4 className="script">{t("coming")}</h4>
          <div className="seg">
            <button
              type="button"
              className={rsvp === true ? "on yes" : ""}
              aria-pressed={rsvp === true}
              disabled={pending}
              onClick={() => answer(true)}
            >
              <Check size={16} aria-hidden /> {t("yes")}
            </button>
            <button
              type="button"
              className={rsvp === false ? "on no" : ""}
              aria-pressed={rsvp === false}
              disabled={pending}
              onClick={() => answer(false)}
            >
              <X size={16} aria-hidden /> {t("no")}
            </button>
          </div>
          {rsvp !== null && !failed && <p className="rsvp-thanks">{rsvp ? t("thanksYes") : t("thanksNo")}</p>}
          {failed && <p className="rsvp-error">{t("rsvpError")}</p>}
          <small className="deadline">
            {t("deadline")}: {formatDate(rsvpDeadline, lang)}
          </small>
        </form>
      </div>
    </article>
  );
}
