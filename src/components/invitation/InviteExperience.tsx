"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Languages, Volume2, VolumeX } from "lucide-react";
import { wedding, type Lang, type WeddingEvent } from "@/data/wedding";
import { bongabdo, dateParts, formatDate, formatTime } from "@/lib/bangla";
import { makeT, type T } from "./i18n";
import PalaceGates from "./PalaceGates";
import EventCard from "./EventCard";
import Closing from "./Closing";
import BengalScene from "./BengalScene";
import { Alpana, ArchTop, Cypress, Divider, Lantern, Palace, SharedDefs, jaaliPattern } from "./decor";

interface InviteExperienceProps {
  token: string;
  guestName: string;
  salutation: string;
  events: WeddingEvent[];
  rsvps: Record<string, boolean>;
}

const SPARK_COLORS = ["#f1d79a", "#d4af6a", "#fff6dc", "#e7a3a6", "#b8475a"];

/** Burst of gold sparkles & rose petals from the top of the screen. */
function burst(layer: HTMLElement | null) {
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 44; i++) {
    const p = document.createElement("i");
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
    p.style.animationDuration = `${1.8 + Math.random() * 1.6}s`;
    p.style.animationDelay = `${Math.random() * 0.3}s`;
    p.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    p.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    layer.appendChild(p);
    window.setTimeout(() => p.remove(), 3800);
  }
}

export default function InviteExperience({ token, guestName, salutation, events, rsvps }: InviteExperienceProps) {
  const [lang, setLang] = useState<Lang>("bn");
  const [opened, setOpened] = useState(false);
  const [lit, setLit] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);

  const t: T = useMemo(() => makeT(lang), [lang]);
  const { couple, photos, host } = wedding;

  const names = { bride: couple.short.bride[lang], groom: couple.short.groom[lang] };
  const guestLine = `${salutation ? `${salutation} ` : ""}${guestName}`;

  // Countdown/date reveal use the main wedding if invited, otherwise the first event.
  const mainEvent = events.find((e) => e.id === "wedding") ?? events.find((e) => e.section === "biye") ?? events[0];
  const lastEvent = events[events.length - 1];
  const main = dateParts(mainEvent.startAt, lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Hide the music button if /audio/wedding.mp3 hasn't been added yet.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const check = () => {
      if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setMusicAvailable(false);
    };
    const timer = window.setTimeout(check, 1500);
    audio.addEventListener("error", check);
    return () => {
      window.clearTimeout(timer);
      audio.removeEventListener("error", check);
    };
  }, []);

  // Reveal `.rise` elements as they scroll into view.
  useEffect(() => {
    if (!opened) return;
    const els = rootRef.current?.querySelectorAll(".rise:not(.in)") ?? [];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened, lang]);

  useEffect(() => {
    const onScroll = () => window.scrollY > 80 && setScrolled(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !musicAvailable) return;
    audio.volume = 0.55;
    audio
      .play()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false));
  }, [musicAvailable]);

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      startMusic();
    }
  }

  function lightLantern() {
    if (lit) return;
    setLit(true);
    burst(sparkRef.current);
  }

  const onYes = useCallback(() => burst(sparkRef.current), []);

  const person = (who: "bride" | "groom") => (
    <div className="person" key={who}>
      <h3 className="person-name script">{who === "bride" ? couple.brideFull[lang] : couple.groomFull[lang]}</h3>
      <p className="parents">{who === "bride" ? couple.brideParentsLine[lang] : couple.groomParentsLine[lang]}</p>
      {couple[`${who}Address`][lang] && <p className="addr">{couple[`${who}Address`][lang]}</p>}
    </div>
  );
  const [first, second] = host.side === "bride" ? (["bride", "groom"] as const) : (["groom", "bride"] as const);

  return (
    <div className={`invite-page lang-${lang}`} style={{ "--jaali": jaaliPattern } as CSSProperties}>
      <SharedDefs />
      <audio ref={audioRef} src={wedding.music} loop preload="metadata" onError={() => setMusicAvailable(false)} />

      <div className={`toolbar${opened ? " show" : ""}`}>
        <button type="button" onClick={() => setLang(lang === "bn" ? "en" : "bn")} aria-label="Change language">
          <Languages size={16} aria-hidden /> {lang === "bn" ? "EN" : "বাং"}
        </button>
        {musicAvailable && (
          <button type="button" onClick={toggleMusic} aria-label={musicOn ? t("musicOff") : t("musicOn")}>
            {musicOn ? <Volume2 size={17} aria-hidden /> : <VolumeX size={17} aria-hidden />}
          </button>
        )}
      </div>

      <div className="petals" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i
            key={i}
            style={
              {
                left: `${(i * 37 + 5) % 100}%`,
                animationDelay: `${-i * 1.9}s`,
                animationDuration: `${11 + (i % 4) * 2}s`,
                "--drift": `${i % 2 ? 70 : -70}px`,
                "--s": `${0.7 + (i % 3) * 0.25}`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <main ref={rootRef} className={`invite${opened ? " opened" : ""}`}>
        {/* ============================ HERO ============================ */}
        <section className="hero">
          <div className="stars" aria-hidden="true" />
          <div className="moon" aria-hidden="true" />

          <div className="hero-text">
            <p className="caps hero-kicker">{t("bismillah")}</p>
            <p className="hero-grace">{t("grace")}</p>
            <h1 className="hero-names script gold-text">
              <span>{names.bride}</span>
              <span className="amp">{lang === "bn" ? "ও" : "&"}</span>
              <span>{names.groom}</span>
            </h1>
            <p className="hero-invite">{t("heroInvite")}</p>
            <Divider />
            <p className="hero-date caps">{formatDate(mainEvent.startAt, lang)}</p>
          </div>

          <div className="hero-scene" aria-hidden="true">
            <Cypress className="cypress c1" />
            <Cypress className="cypress c2" />
            <Palace />
            <Cypress className="cypress c3" />
            <Cypress className="cypress c4" />
            <div className="pool">
              <div className="pool-reflect">
                <Palace />
              </div>
              <i className="ripple" />
              <i className="ripple r2" />
            </div>
          </div>
        </section>

        {/* ======================= INVITATION CARD ====================== */}
        <section className="card-section">
          <Alpana className="bg-alpana a1" />
          <Alpana className="bg-alpana a2" />
          <article className="marble-card rise">
            <ArchTop />
            <div className="mc-body">
              <div className="portrait">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos.couple} alt={`${names.bride} & ${names.groom}`} />
              </div>
              <p className="caps mc-kicker">{t("biyeTitle")}</p>
              <Divider />
              <BengalScene caption={t("palki")} />
              <p className="mc-line">{host.line[lang]}</p>
              {person(first)}
              <p className="joiner script">{t("with")}</p>
              {person(second)}
              <div className="mc-from">
                <p className="caps">{t("from")}</p>
                <p className="nibedok">{host.from[lang]}</p>
              </div>
            </div>
          </article>
        </section>

        {/* ======================= LANTERN REVEAL ======================= */}
        <section className={`lantern-section${lit ? " lit" : ""}`}>
          <div className="lantern-halo" aria-hidden="true" />
          <h2 className="section-title script gold-text rise">{t("lanternTitle")}</h2>
          <button type="button" className="lantern-btn" onClick={lightLantern} aria-label={t("lanternTap")} aria-pressed={lit}>
            <Lantern lit={lit} />
          </button>
          {!lit && <p className="lantern-hint caps">{t("lanternTap")}</p>}
          <div className="date-reveal" aria-hidden={!lit}>
            <p className="caps">{t("saveDate")}</p>
            <div className="date-row">
              <span className="dr-side">{main.weekday}</span>
              <span className="dr-day gold-text">{main.day}</span>
              <span className="dr-side">
                {main.month}
                <br />
                {main.year}
              </span>
            </div>
            <p className="dr-time">
              {formatTime(mainEvent.startAt, lang)} · {mainEvent.venueText[lang]}
            </p>
            {lang === "bn" && <p className="dr-bangla">{bongabdo(mainEvent.startAt)}</p>}
          </div>
        </section>

        {/* ========================= PROGRAMME ========================== */}
        <section className="programme">
          <div className="programme-head rise">
            <h2 className="section-title script gold-text">{t("schedule")}</h2>
            <Divider />
            <p className="section-sub">{t("scheduleSub")}</p>
          </div>
          <div className="cards">
            {events.map((event, i) => (
              <div className="rise" key={event.id}>
                <EventCard
                  event={event}
                  index={i}
                  lang={lang}
                  t={t}
                  token={token}
                  rsvpDeadline={wedding.rsvpDeadline}
                  initialRsvp={event.id in rsvps ? rsvps[event.id] : null}
                  onYes={onYes}
                />
              </div>
            ))}
          </div>
        </section>

        <Closing
          lang={lang}
          t={t}
          target={mainEvent.startAt}
          lastEventDate={lastEvent.dateISO}
          monogram={couple.monogram[lang]}
          footer={`${t("biyeTitle")} · ${names.bride} ${lang === "bn" ? "ও" : "&"} ${names.groom}`}
          contacts={wedding.contacts}
        />

        <p className="invited-foot">
          {t("specially")} <strong className="script">{guestLine}</strong>
        </p>
      </main>

      <div className="spark-layer" ref={sparkRef} aria-hidden="true" />

      {opened && (
        <div className={`scroll-hint${scrolled ? " hide" : ""}`} aria-hidden="true">
          <span>{t("scroll")}</span>
          <i className="chev" />
        </div>
      )}

      {!opened && (
        <PalaceGates
          salutation={salutation}
          guestName={guestName}
          monogram={couple.monogram[lang]}
          t={t}
          onOpenStart={startMusic}
          onOpened={() => setOpened(true)}
        />
      )}
    </div>
  );
}
