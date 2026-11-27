"use client";

import { useEffect, useState } from "react";
import type { T } from "./i18n";

interface EnvelopeProps {
  salutation: string;
  guestName: string;
  monogram: string;
  variant: "holud" | "biye";
  t: T;
  /** Called on the tap (start music here — it needs a user gesture). */
  onOpenStart: () => void;
  /** Called when the opening animation has finished. */
  onOpened: () => void;
}

/** Full-screen envelope that covers the invitation until tapped. */
export default function Envelope({
  salutation,
  guestName,
  monogram,
  variant,
  t,
  onOpenStart,
  onOpened,
}: EnvelopeProps) {
  const [opening, setOpening] = useState(false);

  // Lock page scroll while the envelope is on screen.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  function open() {
    if (opening) return;
    setOpening(true);
    onOpenStart();
    window.setTimeout(onOpened, 2100);
  }

  const [left, heart, right] = monogram.split(" ");

  return (
    <div
      className={`envelope-screen env-${variant}${opening ? " opening" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={t("tapToOpen")}
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
    >
      <div className="door door-l" />
      <div className="door door-r" />

      <div className="env-card-wrap">
        <div className="env-body">
          <div className="env-back" />
          <div className="env-card">
            <small>{t("specially")}</small>
            <strong className="deco">
              {salutation ? `${salutation} ` : ""}
              {guestName}
            </strong>
          </div>
          <div className="env-front" />
          <div className="env-flap" />
          <div className="env-seal">
            <span>
              {left} <i>{heart}</i> {right}
            </span>
          </div>
        </div>
      </div>

      <p className="env-hint">{t("tapToOpen")}</p>
    </div>
  );
}
