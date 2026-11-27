// Date/number helpers for Bangla + English display (Asia/Dhaka time).

import type { Lang } from "@/data/wedding";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

export function bnDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function num(value: string | number, lang: Lang): string {
  return lang === "bn" ? bnDigits(value) : String(value);
}

const BN_WEEKDAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
const EN_WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const BN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const BONGABDO_MONTHS = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];

/** Wall-clock parts of an instant in Dhaka (UTC+6, no DST). */
function dhaka(iso: string) {
  const d = new Date(new Date(iso).getTime() + 6 * 3600 * 1000);
  return {
    y: d.getUTCFullYear(),
    m: d.getUTCMonth(),
    day: d.getUTCDate(),
    wd: d.getUTCDay(),
    h: d.getUTCHours(),
    min: d.getUTCMinutes(),
  };
}

/** Accepts "YYYY-MM-DD" or a full ISO timestamp. */
function parts(isoOrDate: string) {
  return dhaka(isoOrDate.length === 10 ? `${isoOrDate}T12:00:00+06:00` : isoOrDate);
}

export function formatDate(isoOrDate: string, lang: Lang): string {
  const p = parts(isoOrDate);
  return lang === "bn"
    ? `${BN_WEEKDAYS[p.wd]}, ${bnDigits(p.day)} ${BN_MONTHS[p.m]} ${bnDigits(p.y)}`
    : `${EN_WEEKDAYS[p.wd]}, ${p.day} ${EN_MONTHS[p.m]} ${p.y}`;
}

/** Separate pieces of a date for large decorative display. */
export function dateParts(isoOrDate: string, lang: Lang) {
  const p = parts(isoOrDate);
  return {
    day: num(p.day, lang),
    month: (lang === "bn" ? BN_MONTHS : EN_MONTHS)[p.m],
    weekday: (lang === "bn" ? BN_WEEKDAYS : EN_WEEKDAYS)[p.wd],
    year: num(p.y, lang),
  };
}

/** Bangladesh revised Bengali calendar (1 Boishakh = 14 April). */
export function bongabdo(isoOrDate: string): string {
  const p = parts(isoOrDate);
  const date = Date.UTC(p.y, p.m, p.day);
  let year = p.y - 593;
  let start = Date.UTC(p.y, 3, 14);
  if (date < start) {
    year -= 1;
    start = Date.UTC(p.y - 1, 3, 14);
  }
  // Falgun has 30 days when the following Gregorian year is a leap year.
  const gYearOfFalgun = new Date(start).getUTCFullYear() + 1;
  const leap = (gYearOfFalgun % 4 === 0 && gYearOfFalgun % 100 !== 0) || gYearOfFalgun % 400 === 0;
  const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];

  let days = Math.round((date - start) / 86400000);
  let month = 0;
  while (days >= lengths[month]) {
    days -= lengths[month];
    month += 1;
  }
  return `${bnDigits(days + 1)} ${BONGABDO_MONTHS[month]} ${bnDigits(year)} বঙ্গাব্দ`;
}

export function formatTime(iso: string, lang: Lang): string {
  const { h, min } = dhaka(iso);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const mm = String(min).padStart(2, "0");
  if (lang === "en") return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
  const period =
    h < 4 ? "রাত" : h < 6 ? "ভোর" : h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 18 ? "বিকেল" : h < 20 ? "সন্ধ্যা" : "রাত";
  return `${period} ${bnDigits(`${h12}:${mm}`)}`;
}

/** "20261216T140000Z" — format used by Google Calendar & .ics files. */
export function toCalStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Split text into visible characters (keeps Bangla vowel signs attached). */
export function graphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}
