"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { wedding, type Lang, type WeddingEvent } from "@/data/wedding";
import { formatDate, graphemes } from "@/lib/bangla";
import { makeT, type T } from "./i18n";
import Envelope from "./Envelope";
import Couple from "./Couple";
import EventCard from "./EventCard";
import Closing from "./Closing";
import { Alpana, Garland, LeafRow, Palki, kanthaPattern, r2 } from "./decor";

interface InviteExperienceProps {
  token: string;
  guestName: string;
  salutation: string;
  events: WeddingEvent[];
  rsvps: Record<string, boolean>;
}

const CONFETTI_COLORS = ["#f6c21c", "#f28c0f", "#c8203a", "#2f8a3a", "#d4a646", "#fff7e6"];

/** Burst of confetti inside the nearest `.confetti-layer`. */
function burst(layer: HTMLElement | null) {
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 46; i++) {
    const p = document.createElement("i");
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    p.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    p.style.animationDelay = `${Math.random() * 0.25}s`;
    p.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
    p.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    layer.appendChild(p);
    window.setTimeout(() => p.remove(), 3400);
  }
}

/** Big title that pops in one letter at a time. */
function PopTitle({ text, as: Tag = "h1", className }: { text: string; as?: "h1" | "h2"; className: string }) {
  let n = 0;
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="word">
            {graphemes(word).map((ch, i) => (
              <span key={i} className="ch" style={{ animationDelay: `${0.12 + n++ * 0.07}s` }}>
                {ch}
              </span>
            ))}
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

export default function InviteExperience({
  token,
  guestName,
  salutation,
  events,
  rsvps,
}: InviteExperienceProps) {
  const [lang, setLang] = useState<Lang>("bn");
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const alpanaRef = useRef<HTMLElement>(null);

  const t: T = useMemo(() => makeT(lang), [lang]);
  const { couple, photos, host } = wedding;

  const holudEvents = events.filter((e) => e.section === "holud");
  const biyeEvents = events.filter((e) => e.section === "biye");
  const firstSection = holudEvents.length ? "holud" : "biye";

  const names = { bride: couple.short.bride[lang], groom: couple.short.groom[lang] };
  const guestLine = `${salutation ? `${salutation} ` : ""}${guestName}`;

  // Countdown to the main wedding if invited, otherwise the first event.
  const mainEvent = biyeEvents.find((e) => e.id === "wedding") ?? biyeEvents[0] ?? events[0];
  const lastEvent = events[events.length - 1];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Hide the music button if /audio/wedding.mp3 hasn't been added yet.
  // (The load error can fire before React hydrates, so check the state too.)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const check = () => {
      if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        setMusicAvailable(false);
      }
    };
    const timer = window.setTimeout(check, 1500);
    audio.addEventListener("error", check);
    return () => {
      window.clearTimeout(timer);
      audio.removeEventListener("error", check);
    };
  }, []);

  // Reveal `.pop` elements as they scroll into view.
  useEffect(() => {
    if (!opened) return;
    const els = rootRef.current?.querySelectorAll(".pop:not(.in)") ?? [];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened, lang]);

  // Scroll-driven alpana drawing + hide scroll hint.
  useEffect(() => {
    function onScroll() {
      if (window.scrollY > 120) setScrolled(true);
      const el = alpanaRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (total || 1)));
      el.style.setProperty("--p", p.toFixed(3));
    }
    onScroll();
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

  const onYes = useCallback((e: HTMLElement | null) => {
    burst(e?.closest("section")?.querySelector(".confetti-layer") as HTMLElement | null);
  }, []);

  const groomCard = (
    <div className="card-person" key="groom">
      <p className="parents">{couple.groomParentsLine[lang]}</p>
      <h3 className="person-name deco">{couple.groomFull[lang]}</h3>
      {couple.groomAddress[lang] && <p className="addr">{couple.groomAddress[lang]}</p>}
    </div>
  );
  const brideCard = (
    <div className="card-person" key="bride">
      <p className="parents">{couple.brideParentsLine[lang]}</p>
      <h3 className="person-name deco">{couple.brideFull[lang]}</h3>
      {couple.brideAddress[lang] && <p className="addr">{couple.brideAddress[lang]}</p>}
    </div>
  );
  const [firstPerson, secondPerson] = host.side === "bride" ? [brideCard, groomCard] : [groomCard, brideCard];

  const cardsFor = (list: WeddingEvent[]) =>
    list.map((event) => (
      <div className="pop" key={event.id}>
        <EventCardWithBurst
          event={event}
          lang={lang}
          t={t}
          token={token}
          rsvpDeadline={wedding.rsvpDeadline}
          initialRsvp={event.id in rsvps ? rsvps[event.id] : null}
          onYes={onYes}
        />
      </div>
    ));

  return (
    <div className={`invite-page lang-${lang}`}>
      <audio ref={audioRef} src={wedding.music} loop preload="metadata" onError={() => setMusicAvailable(false)} />

      <div className={`toolbar${opened ? " show" : ""}`}>
        <button type="button" onClick={() => setLang(lang === "bn" ? "en" : "bn")} aria-label="Change language">
          {lang === "bn" ? "EN" : "বাং"}
        </button>
        {musicAvailable && (
          <button type="button" onClick={toggleMusic} aria-label={musicOn ? t("musicOff") : t("musicOn")}>
            {musicOn ? "🔊" : "🔇"}
          </button>
        )}
      </div>

      <main ref={rootRef} className={`invite has-${firstSection}${opened ? " opened" : ""}`}>
        {/* ======================= GAYE HOLUD ======================= */}
        {holudEvents.length > 0 && (
          <section className="holud">
            <div className="kantha-bg" style={{ backgroundImage: kanthaPattern }} />
            <Garland
              rope="#3e8e2e"
              colors={[
                ["#f28c0f", "#f6c21c"],
                ["#f6c21c", "#fff1a8"],
                ["#e9a30c", "#f28c0f"],
              ]}
            />

            <div className="holud-hero">
              <PopTitle text={t("holudTitle")} className="holud-title deco" />
              <p className="holud-names deco">
                {names.bride} <span>&amp;</span> {names.groom}
              </p>
              <Couple variant="holud" groomHead={photos.groomHead} brideHead={photos.brideHead} t={t} />
              <LeafRow />
            </div>

            <div className="name-ribbon" aria-label={guestLine}>
              <div className="ribbon-track" aria-hidden="true">
                {Array.from({ length: 2 }, (_, k) => (
                  <span key={k}>
                    {Array.from({ length: 6 }, () => `${guestLine} ✿ `).join("")}
                  </span>
                ))}
              </div>
            </div>

            <p className="holud-tagline pop">{t("holudTagline")}</p>

            <div className="kula-peek pop" aria-hidden="true">
              <div className="peek-head">
                <div className="sticker">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photos.brideHead} alt="" />
                </div>
              </div>
              <svg className="kula" viewBox="0 0 160 120">
                <path d="M10 110 Q0 30 80 8 Q160 30 150 110 Q80 124 10 110Z" fill="#e2b04a" />
                <path d="M10 110 Q0 30 80 8 Q160 30 150 110" fill="none" stroke="#a06a12" strokeWidth="4" />
                {Array.from({ length: 9 }, (_, i) => (
                  <path key={i} d={`M${22 + i * 14} 108 Q${30 + i * 12} 50 80 14`} stroke="#c58a1e" strokeWidth="1.4" fill="none" />
                ))}
                <circle cx="80" cy="62" r="20" fill="#c8203a" />
                <circle cx="80" cy="62" r="12" fill="#fff7e6" />
                <circle cx="80" cy="62" r="5" fill="#2f8a3a" />
                {Array.from({ length: 10 }, (_, i) => {
                  const a = (i / 10) * Math.PI * 2;
                  return <circle key={i} cx={r2(80 + Math.cos(a) * 30)} cy={r2(62 + Math.sin(a) * 30)} r="3.5" fill="#fff7e6" />;
                })}
              </svg>
              <p className="deco">{t("shyBride")}</p>
            </div>

            <div className="cards">{cardsFor(holudEvents)}</div>
            <div className="confetti-layer" aria-hidden="true" />
          </section>
        )}

        {/* =================== YELLOW → RED TRANSITION ================== */}
        {holudEvents.length > 0 && biyeEvents.length > 0 && (
          <section className="alpana-transition" ref={alpanaRef} style={{ "--p": 0 } as CSSProperties}>
            <div className="alpana-sticky">
              <Alpana />
              <p className="alpana-text deco">{t("transition")}</p>
            </div>
          </section>
        )}

        {/* ======================== SHUBHO BIBAHO ======================== */}
        {biyeEvents.length > 0 && (
          <section className="biye">
            <div className="biye-bg" />
            <div className="petals" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <i
                  key={i}
                  style={
                    {
                      left: `${(i * 27) % 100}%`,
                      animationDelay: `${-i * 1.7}s`,
                      animationDuration: `${i % 2 ? 12 : 9}s`,
                      "--drift": `${i % 2 ? 60 : -60}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <Garland
              rope="#e2b04a"
              colors={[
                ["#c8203a", "#f6c4c4"],
                ["#fff7e6", "#f6dc8a"],
                ["#f28c0f", "#f6c21c"],
              ]}
            />

            <div className="biye-hero">
              <p className="opening-line">{t("bismillah")}</p>
              <PopTitle as="h2" text={t("biyeTitle")} className="biye-title deco" />
              <p className="biye-names deco">
                {names.bride} <span>♥</span> {names.groom}
              </p>
              <p className="biye-date-pill">{formatDate(mainEvent.startAt, lang)}</p>
              <Couple variant="biye" groomHead={photos.groomHead} brideHead={photos.brideHead} t={t} />
              <LeafRow tint="#2f7a38" />
            </div>

            <div className="wedding-card pop">
              <div className="polaroid">
                <i className="tape" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos.couple} alt={`${names.bride} & ${names.groom}`} />
              </div>
              <p className="card-kicker">✿ {t("biyeTitle")} ✿</p>
              <p className="card-line">{host.line[lang]}</p>
              {firstPerson}
              <p className="joiner deco">— {t("with")} —</p>
              {secondPerson}
              <div className="card-from">
                <p className="nibedok-label">{t("from")}</p>
                <p className="nibedok">{host.from[lang]}</p>
              </div>
            </div>

            <section className="palki-scene" aria-hidden="true">
              <div className="dusk-sky" />
              <div className="moon" />
              <svg className="hills" viewBox="0 0 400 80" preserveAspectRatio="none">
                <path d="M0 80 L0 46 Q60 18 120 42 Q180 64 240 34 Q310 6 400 40 L400 80Z" fill="#3b0a12" />
              </svg>
              <div className="field" />
              <div className="palki-walker">
                <div className="palki-flip">
                  <div className="palki-bob">
                    <Palki />
                  </div>
                </div>
              </div>
              <div className="road-edge" />
              <p className="palki-caption deco">{t("palki")}</p>
            </section>

            <div className="biye-events">
              <h3 className="events-heading deco pop">{t("schedule")}</h3>
              <div className="cards">{cardsFor(biyeEvents)}</div>
            </div>
            <div className="confetti-layer" aria-hidden="true" />
          </section>
        )}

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
          {t("specially")} <strong className="deco">{guestLine}</strong>
        </p>
      </main>

      {opened && (
        <div className={`scroll-hint${scrolled ? " hide" : ""}`} aria-hidden="true">
          <span>{t("scroll")}</span>
          <i className="chev" />
          <i className="chev" />
        </div>
      )}

      {!opened && (
        <Envelope
          salutation={salutation}
          guestName={guestName}
          monogram={couple.monogram[lang]}
          variant={firstSection}
          t={t}
          onOpenStart={startMusic}
          onOpened={() => setOpened(true)}
        />
      )}
    </div>
  );
}

/** EventCard + confetti from the card's own section. */
function EventCardWithBurst(
  props: Omit<React.ComponentProps<typeof EventCard>, "onYes"> & {
    onYes: (el: HTMLElement | null) => void;
  }
) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref}>
      <EventCard {...props} onYes={() => props.onYes(ref.current)} />
    </div>
  );
}
