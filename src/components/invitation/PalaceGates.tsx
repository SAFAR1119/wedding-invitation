"use client";

import { useEffect, useState } from "react";
import type { T } from "./i18n";
import { Alpana, PortalFrame } from "./decor";

interface PalaceGatesProps {
  salutation: string;
  guestName: string;
  monogram: string;
  t: T;
  /** Called on the tap (start music here — it needs a user gesture). */
  onOpenStart: () => void;
  /** Called when the opening animation has finished. */
  onOpened: () => void;
}

const OPEN_MS = 2600;

/** Full-screen palace gates that cover the invitation until tapped. */
export default function PalaceGates({ salutation, guestName, monogram, t, onOpenStart, onOpened }: PalaceGatesProps) {
  const [opening, setOpening] = useState(false);

  // Lock page scroll while the gates are on screen.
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(onOpened, reduced ? 300 : OPEN_MS);
  }

  const [left, heart, right] = monogram.split(" ");

  return (
    <div
      className={`gates-screen${opening ? " opening" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={t("openGates")}
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
    >
      <div className="stars" aria-hidden="true" />
      <Alpana className="gates-alpana" />

      <div className="gates-top">
        <p className="caps">{t("specially")}</p>
        <p className="gates-guest script gold-text">
          {salutation ? `${salutation} ` : ""}
          {guestName}
        </p>
      </div>

      <div className="portal">
        <div className="portal-opening">
          <div className="portal-light" />
          <div className="door door-l">
            <i className="ring" />
          </div>
          <div className="door door-r">
            <i className="ring" />
          </div>
        </div>
        <PortalFrame />
        <div className="seal" aria-hidden="true">
          <span>
            {left} <i>{heart}</i> {right}
          </span>
        </div>
      </div>

      <p className="gates-hint">
        <span className="tap-dot" aria-hidden="true" />
        {t("openGates")}
      </p>
    </div>
  );
}
