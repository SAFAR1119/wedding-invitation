"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Languages, Volume2, VolumeX } from "lucide-react";
import { wedding, type Lang, type WeddingEvent } from "@/data/wedding";
import { formatDate } from "@/lib/bangla";
import { makeT, type T } from "./i18n";
import Couple from "./Couple";
import CalendarFlip from "./CalendarFlip";
import SweetPicker from "./SweetPicker";
import Rickshaw from "./Rickshaw";
import RsvpLeaves from "./RsvpLeaves";
import Closing from "./Closing";
import { flowerRain } from "./flowers";
import { Divider, Kolka, Toran } from "./ornaments";

interface InviteExperienceProps {
  token: string;
  guestName: string;
  salutation: string;
  events: WeddingEvent[];
  rsvps: Record<string, boolean>;
}

export default function InviteExperience({ token, guestName, salutation, events, rsvps }: InviteExperienceProps) {
  const [lang, setLang] = useState<Lang>("bn");
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(true);
  const [layer, setLayer] = useState<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const restRef = useRef<HTMLDivElement>(null);

  const t: T = useMemo(() => makeT(lang), [lang]);
  const { couple, host } = wedding;

  const names = { bride: couple.short.bride[lang], groom: couple.short.groom[lang] };
  const amp = lang === "bn" ? "ও" : "&";
  const guestLine = `${salutation ? `${salutation} ` : ""}${guestName}`;

  // Countdown and hero date use the main wedding if invited, otherwise the first event.
  const mainEvent = events.find((e) => e.id === "wedding") ?? events.find((e) => e.section === "biye") ?? events[0];
  const lastEvent = events[events.length - 1];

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
    const els = restRef.current?.querySelectorAll(".rise:not(.in)") ?? [];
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

  function open() {
    startMusic();
    flowerRain(layer);
    setOpened(true);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => restRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" }), smooth ? 900 : 0);
  }

  const person = (who: "bride" | "groom") => (
    <div className="person" key={who}>
      <h3 className="person-name">{who === "bride" ? couple.brideFull[lang] : couple.groomFull[lang]}</h3>
      <p className="parents">{who === "bride" ? couple.brideParentsLine[lang] : couple.groomParentsLine[lang]}</p>
      {couple[`${who}Address`][lang] && <p className="addr">{couple[`${who}Address`][lang]}</p>}
    </div>
  );
  const [first, second] = host.side === "bride" ? (["bride", "groom"] as const) : (["groom", "bride"] as const);

  return (
    <div className={`invite-page lang-${lang}`}>
      <audio ref={audioRef} src={wedding.music} loop preload="metadata" onError={() => setMusicAvailable(false)} />

      <div className="toolbar">
        <button type="button" onClick={() => setLang(lang === "bn" ? "en" : "bn")} aria-label="Change language">
          <Languages size={16} aria-hidden /> {lang === "bn" ? "EN" : "বাং"}
        </button>
        {musicAvailable && opened && (
          <button type="button" onClick={toggleMusic} aria-label={musicOn ? t("musicOff") : t("musicOn")}>
            {musicOn ? <Volume2 size={17} aria-hidden /> : <VolumeX size={17} aria-hidden />}
          </button>
        )}
      </div>

      <main className="wrap">
        {/* ============================ OPENING ============================ */}
        <section className={`hero${opened ? " opened" : ""}`}>
          <Toran swing={opened} />
          <Kolka className="hero-kolka k-l" />
          <Kolka className="hero-kolka k-r" />

          <p className="eyebrow">{t("bismillah")}</p>
          <p className="invited">
            <span>{t("specially")}</span>
            <strong className="script">{guestLine}</strong>
          </p>

          <Couple t={t} names={names} layer={layer} />
          <p className="tap-hint">{t("tapCouple")}</p>

          <h1 className="hero-names script">
            {names.bride} <span className="amp">{amp}</span> {names.groom}
          </h1>
          <p className="hero-sub">
            {t("biyeTitle")} · {formatDate(mainEvent.startAt, lang)}
          </p>

          {opened ? (
            <p className="scroll-cue">
              {t("scroll")} <ChevronDown size={16} aria-hidden />
            </p>
          ) : (
            <button type="button" className="btn-primary" onClick={open}>
              {t("openInvite")}
            </button>
          )}
        </section>

        {opened && (
          <div ref={restRef} className="rest">
            {/* ======================= THE INVITATION ======================= */}
            <section className="card kantha rise">
              <p className="eyebrow">{t("inviteEyebrow")}</p>
              <p className="grace">{t("grace")}</p>
              <Divider />
              <p className="host-line">{host.line[lang]}</p>
              {person(first)}
              <p className="joiner script">{t("with")}</p>
              {person(second)}
              <div className="from">
                <p className="eyebrow">{t("from")}</p>
                <p>{host.from[lang]}</p>
              </div>
            </section>

            {/* ========================== CALENDAR ========================== */}
            <section className="card rise">
              <p className="eyebrow">{t("calEyebrow")}</p>
              <h2>{t("calTitle")}</h2>
              <CalendarFlip events={events} lang={lang} t={t} />
            </section>

            {/* ===================== SWEETS → FUNCTIONS ===================== */}
            <section className="card rise">
              <p className="eyebrow">{t("sweetEyebrow")}</p>
              <h2>{t("sweetTitle")}</h2>
              <p className="sub">{t("sweetSub")}</p>
              <SweetPicker events={events} lang={lang} t={t} />
            </section>

            {/* ========================== RICKSHAW ========================== */}
            <section className="card rise">
              <p className="eyebrow">{t("rideEyebrow")}</p>
              <h2>{t("rideTitle")}</h2>
              <p className="sub">{t("rideSub")}</p>
              <Rickshaw events={events} lang={lang} t={t} />
            </section>

            {/* ============================ RSVP ============================ */}
            <section className="card rise">
              <p className="eyebrow">{t("rsvpEyebrow")}</p>
              <h2>{t("rsvpTitle")}</h2>
              <p className="sub">{t("rsvpSub")}</p>
              <RsvpLeaves
                events={events}
                lang={lang}
                t={t}
                token={token}
                rsvps={rsvps}
                deadline={wedding.rsvpDeadline}
                layer={layer}
              />
            </section>

            <div className="rise">
              <Closing
                lang={lang}
                t={t}
                target={mainEvent.startAt}
                lastEventDate={lastEvent.dateISO}
                monogram={couple.monogram[lang]}
                footer={`${t("biyeTitle")} · ${names.bride} ${amp} ${names.groom}`}
                contacts={wedding.contacts}
              />
            </div>

            <p className="invited-foot">
              {t("specially")} <strong className="script">{guestLine}</strong>
            </p>
          </div>
        )}
      </main>

      <div className="flower-layer" ref={setLayer} aria-hidden="true" />
    </div>
  );
}
