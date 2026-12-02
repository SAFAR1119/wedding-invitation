"use client";

import { useState, type ComponentType } from "react";
import {
  Bike,
  CalendarDays,
  CalendarPlus,
  Car,
  Clock,
  Download,
  Landmark,
  MapPin,
  Navigation,
  Shirt,
} from "lucide-react";
import type { Lang, WeddingEvent } from "@/data/wedding";
import { bongabdo, formatDate, formatTime, toCalStamp } from "@/lib/bangla";
import type { StringKey, T } from "./i18n";
import { downloadIcs } from "./ics";

type Icon = ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;

/* ------------------------- the sweets (SVG) ------------------------ */

function Roshogolla() {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true">
      <path d="M4 22 Q24 46 44 22Z" fill="#b5651d" />
      <path d="M4 22 H44" stroke="#8a4a14" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="24" cy="23" rx="18" ry="3" fill="#f5d38a" opacity="0.8" />
      <circle cx="17" cy="18" r="8" fill="#fffaf0" stroke="#eadcb8" />
      <circle cx="31" cy="18" r="8" fill="#fffdf6" stroke="#eadcb8" />
      <circle cx="14.5" cy="15" r="2" fill="#fff" />
      <circle cx="28.5" cy="15" r="2" fill="#fff" />
    </svg>
  );
}

function Sandesh() {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true">
      <path d="M24 6 C38 6 44 20 42 32 H6 C4 20 10 6 24 6Z" fill="#f6e7b0" stroke="#d9b85c" />
      <path d="M24 32 L24 8 M24 32 L14 10 M24 32 L34 10 M24 32 L8 20 M24 32 L40 20" stroke="#d9b85c" strokeWidth="1" />
      <circle cx="24" cy="18" r="3" fill="#7cb342" />
      <rect x="4" y="32" width="40" height="3" rx="1.5" fill="#e2c46e" />
    </svg>
  );
}

function Chomchom() {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true">
      <ellipse cx="22" cy="28" rx="17" ry="8" fill="#c97b52" />
      <ellipse cx="27" cy="17" rx="17" ry="8" fill="#e8a07a" />
      {[
        [18, 14],
        [26, 12],
        [34, 15],
        [22, 19],
        [31, 20],
        [14, 27],
        [24, 30],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="3" height="1.4" rx="0.7" fill="#fffaf0" />
      ))}
    </svg>
  );
}

function MishtiDoi() {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true">
      <path d="M8 12 H40 L35 36 Q24 40 13 36Z" fill="#a0522d" />
      <path d="M11 24 Q24 28 37 24" fill="none" stroke="#7e3f21" strokeWidth="1.2" />
      <ellipse cx="24" cy="12" rx="16" ry="4.5" fill="#d29455" />
      <ellipse cx="24" cy="12" rx="12" ry="3" fill="#e9b877" />
      <path d="M8 12 Q24 18 40 12" fill="none" stroke="#7e3f21" strokeWidth="1.4" />
    </svg>
  );
}

const SWEETS: { key: StringKey; Icon: () => React.JSX.Element }[] = [
  { key: "sweet_roshogolla", Icon: Roshogolla },
  { key: "sweet_sandesh", Icon: Sandesh },
  { key: "sweet_chomchom", Icon: Chomchom },
  { key: "sweet_doi", Icon: MishtiDoi },
];

const KNOWN = ["mehendi", "holud", "wedding", "walima"];

/* --------------------------- the picker --------------------------- */

interface SweetPickerProps {
  events: WeddingEvent[];
  lang: Lang;
  t: T;
}

export default function SweetPicker({ events, lang, t }: SweetPickerProps) {
  const [idx, setIdx] = useState(0);
  const event = events[idx];
  const title = lang === "bn" ? event.bengaliTitle : event.title;
  const q = encodeURIComponent(event.mapQuery);
  const sweet = (i: number) => SWEETS[i % SWEETS.length];

  // Built on click so the guest's own link is included (window is client-only).
  const gcal = (pageUrl: string) =>
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${toCalStamp(event.startAt)}/${toCalStamp(event.endAt)}` +
    `&location=${encodeURIComponent(`${event.venueText.en}, ${event.addressText.en}`)}` +
    `&details=${encodeURIComponent(pageUrl)}`;

  const startTime = formatTime(event.startAt, lang);
  const endTime = formatTime(event.endAt, lang);
  // "রাত ৮:০০ থেকে" / "রাত ১১:০০ পর্যন্ত" — both ends spelled out, same size.
  const timeText =
    lang === "bn"
      ? `${startTime} ${t("fromTime")} ${endTime} ${t("until")}`
      : `${startTime} – ${endTime}`;

  const rows: { icon: Icon; label: string; value: string; small?: string }[] = [
    {
      icon: CalendarDays,
      label: t("date"),
      value: formatDate(event.startAt, lang),
      small: lang === "bn" ? bongabdo(event.startAt) : undefined,
    },
    { icon: Clock, label: t("time"), value: timeText },
    { icon: MapPin, label: t("venue"), value: event.venueText[lang], small: event.addressText[lang] },
  ];
  if (event.landmark[lang]) rows.push({ icon: Landmark, label: t("landmark"), value: event.landmark[lang] });
  if (event.parking[lang]) rows.push({ icon: Car, label: t("parking"), value: event.parking[lang] });
  if (event.dress[lang]) rows.push({ icon: Shirt, label: t("dress"), value: event.dress[lang] });

  return (
    <div className="sweets">
      <div className="sweet-grid" role="tablist">
        {events.map((e, i) => {
          const { key, Icon } = sweet(i);
          return (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`sweet-btn${i === idx ? " active" : ""}`}
              onClick={() => setIdx(i)}
            >
              <span className="sweet-ico">
                <Icon />
              </span>
              <span>{t(key)}</span>
            </button>
          );
        })}
      </div>

      <div className={`fn-box tone-${event.theme}`} key={event.id} role="tabpanel">
        <p className="fn-from">
          {t(sweet(idx).key)} →
        </p>
        <h3 className="fn-title">{title}</h3>
        {KNOWN.includes(event.theme) && <p className="fn-desc">{t(`scene_${event.theme}` as StringKey)}</p>}

        <dl className="rows">
          {rows.map(({ icon: RowIcon, label, value, small }) => (
            <div key={label}>
              <dt>
                <RowIcon size={15} strokeWidth={1.8} aria-hidden />
                {label}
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
      </div>
    </div>
  );
}
