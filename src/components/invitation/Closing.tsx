"use client";

import { useEffect, useState } from "react";
import type { Bilingual, Lang } from "@/data/wedding";
import { BellRing, CalendarPlus, Download, MessageCircle } from "lucide-react";
import { num, toCalStamp } from "@/lib/bangla";
import { Divider, Kolka } from "./ornaments";
import type { T } from "./i18n";
import { downloadIcs } from "./ics";

interface ClosingProps {
  lang: Lang;
  t: T;
  target: string;
  lastEventDate: string;
  monogram: string;
  footer: string;
  contacts: { groomSide: string; brideSide: string; message: Bilingual };
}

function useCountdown(target: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  if (now === null) return null;
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    now,
    done: diff === 0,
    d: Math.floor(diff / 86400000),
    h: Math.floor(diff / 3600000) % 24,
    m: Math.floor(diff / 60000) % 60,
    s: Math.floor(diff / 1000) % 60,
  };
}

export default function Closing({
  lang,
  t,
  target,
  lastEventDate,
  monogram,
  footer,
  contacts,
}: ClosingProps) {
  const left = useCountdown(target);
  const [remindDate, setRemindDate] = useState("");
  // Today's date in Dhaka (YYYY-MM-DD), once the clock is running.
  const today = left ? new Date(left.now + 6 * 3600000).toISOString().slice(0, 10) : undefined;

  const units: [string, number | undefined][] = [
    [t("days"), left?.d],
    [t("hours"), left?.h],
    [t("minutes"), left?.m],
    [t("seconds"), left?.s],
  ];

  function saveReminder() {
    if (!remindDate) return;
    // 10:00–10:15 AM Dhaka time on the chosen day.
    const start = `${remindDate}T10:00:00+06:00`;
    const end = `${remindDate}T10:15:00+06:00`;
    downloadIcs({
      filename: "reminder.ics",
      title: t("remindTitle"),
      start,
      end,
      description: window.location.href,
      alarmMinutes: 0,
    });
  }

  const gcalReminder = remindDate
    ? "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent(t("remindTitle"))}` +
      `&dates=${toCalStamp(`${remindDate}T10:00:00+06:00`)}/${toCalStamp(`${remindDate}T10:15:00+06:00`)}` +
      `&details=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`
    : "";

  const wa = (n: string) =>
    `https://wa.me/${n}?text=${encodeURIComponent(contacts.message[lang])}`;

  return (
    <section className="closing">
      {left?.done ? (
        <p className="count-label script">{t("started")}</p>
      ) : (
        <>
          <p className="count-label caps">{t("countdown")}</p>
          <div className="countdown">
            {units.map(([label, value]) => (
              <div key={label}>
                <b>{value === undefined ? "–" : num(String(value).padStart(2, "0"), lang)}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <details className="remind">
        <summary>
          <BellRing size={16} aria-hidden /> {t("remind")}
        </summary>
        <label>
          {t("remindWhen")}
          <input
            type="date"
            min={today}
            max={lastEventDate}
            value={remindDate}
            onChange={(e) => setRemindDate(e.target.value)}
          />
        </label>
        <div className="btn-row center">
          <button type="button" className="chip" disabled={!remindDate} onClick={saveReminder}>
            <Download size={15} aria-hidden /> {t("remindSave")}
          </button>
          {remindDate && (
            <a className="chip" href={gcalReminder} target="_blank" rel="noopener noreferrer">
              <CalendarPlus size={15} aria-hidden /> {t("gcal")}
            </a>
          )}
        </div>
      </details>

      {(contacts.groomSide || contacts.brideSide) && (
        <>
          <p className="contact-label caps">{t("contact")}</p>
          <div className="btn-row center">
            {contacts.groomSide && (
              <a className="chip wa" href={wa(contacts.groomSide)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={15} aria-hidden /> {t("groomSide")}
              </a>
            )}
            {contacts.brideSide && (
              <a className="chip wa" href={wa(contacts.brideSide)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={15} aria-hidden /> {t("brideSide")}
              </a>
            )}
          </div>
        </>
      )}

      <Divider className="closing-divider" />
      <p className="closing-line script">{t("closing")}</p>
      <div className="closing-mono">
        <Kolka className="k-l" />
        <Kolka className="k-r" />
        <span className="script">{monogram}</span>
      </div>
      <p className="closing-foot">{footer}</p>
    </section>
  );
}
