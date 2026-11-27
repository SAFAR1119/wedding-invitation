"use client";

import { useRef, useState } from "react";
import { BrideBody, GroomBody } from "./decor";
import type { T } from "./i18n";

interface CoupleProps {
  variant: "holud" | "biye";
  groomHead: string;
  brideHead: string;
  t: T;
}

/** Bobble-head couple. Tap a head to make it wobble. In the holud
 *  variant tapping the groom smears turmeric on him ("ছপাৎ!"); in the
 *  biye variant tapping the bride lifts her veil. */
export default function Couple({ variant, groomHead, brideHead, t }: CoupleProps) {
  const [boing, setBoing] = useState<{ groom: number; bride: number }>({ groom: 0, bride: 0 });
  const [smear, setSmear] = useState(0);
  const [splat, setSplat] = useState(false);
  const [veilUp, setVeilUp] = useState(false);
  const [tapped, setTapped] = useState(false);
  const splatTimer = useRef<number | undefined>(undefined);

  function tap(who: "groom" | "bride") {
    setTapped(true);
    setBoing((b) => ({ ...b, [who]: b[who] + 1 }));

    if (variant === "holud" && who === "groom") {
      setSmear((s) => Math.min(s + 1, 3));
      setSplat(true);
      window.clearTimeout(splatTimer.current);
      splatTimer.current = window.setTimeout(() => setSplat(false), 900);
    }
    if (variant === "biye" && who === "bride") {
      setVeilUp((v) => !v);
    }
    navigator.vibrate?.(15);
  }

  return (
    <div className={`couple couple-${variant}`}>
      <button
        type="button"
        className="bobble groom"
        onClick={() => tap("groom")}
        aria-label="Groom"
      >
        {/* key change restarts the wobble animation */}
        <div className="head-spring" key={`g${boing.groom}`} data-boing={boing.groom > 0}>
          <div className="sticker">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={groomHead} alt="" draggable={false} />
            {variant === "holud" && (
              <span className="smear" style={{ opacity: smear * 0.3 }} />
            )}
          </div>
          {variant === "holud" && (
            <span className={`splat-bubble deco${splat ? " show" : ""}`}>{t("splat")}</span>
          )}
        </div>
        <div className="coil" />
        <GroomBody variant={variant} />
      </button>

      <button
        type="button"
        className="bobble bride"
        onClick={() => tap("bride")}
        aria-label="Bride"
      >
        <div className="head-spring" key={`b${boing.bride}`} data-boing={boing.bride > 0}>
          <div className={`sticker${variant === "holud" && boing.bride > 0 ? " blush" : ""}`}>
            {variant === "biye" && <i className={`ghomta${veilUp ? " up" : ""}`} />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brideHead} alt="" draggable={false} />
          </div>
        </div>
        <div className="coil" />
        <BrideBody variant={variant} />
      </button>

      {variant === "holud" && (
        <span className={`holud-hand${splat ? " smack" : ""}`} aria-hidden="true">
          🖐️
        </span>
      )}

      {!tapped && <span className="tap-hint">{t("tapUs")}</span>}
    </div>
  );
}
