import type { Lang } from "@/data/wedding";

const strings = {
  specially: { bn: "বিশেষভাবে আমন্ত্রিত", en: "Specially invited" },
  tapToOpen: { bn: "খুলতে ট্যাপ করুন", en: "Tap to open" },
  tapUs: { bn: "আমাদের ট্যাপ করুন", en: "Tap us!" },
  splat: { bn: "ছপাৎ!", en: "Splash!" },
  holudTitle: { bn: "গায়ে হলুদ", en: "Gaye Holud" },
  holudTagline: { bn: "হলুদ, গান আর হাসির সন্ধ্যা!", en: "An evening of turmeric, songs and laughter!" },
  shyBride: { bn: "কনে লজ্জা পাচ্ছে…", en: "The bride is feeling shy…" },
  transition: { bn: "হলুদের রং মিশে যাক লালে…", en: "Let the yellow melt into red…" },
  bismillah: { bn: "বিসমিল্লাহির রাহমানির রাহিম", en: "Bismillahir Rahmanir Rahim" },
  biyeTitle: { bn: "শুভ বিবাহ", en: "The Wedding" },
  with: { bn: "এর সাথে", en: "with" },
  from: { bn: "নিবেদক", en: "With best compliments" },
  palki: { bn: "পালকি চড়ে বধূ চলেছে শ্বশুরবাড়ি…", en: "The bride rides the palki to her new home…" },
  schedule: { bn: "অনুষ্ঠানসূচি", en: "Programme" },
  date: { bn: "তারিখ", en: "Date" },
  time: { bn: "সময়", en: "Time" },
  venue: { bn: "স্থান", en: "Venue" },
  landmark: { bn: "চেনার উপায়", en: "Landmark" },
  parking: { bn: "পার্কিং", en: "Parking" },
  dress: { bn: "পোশাক", en: "Dress code" },
  map: { bn: "ম্যাপ", en: "Map" },
  directions: { bn: "দিকনির্দেশ", en: "Directions" },
  gcal: { bn: "গুগল ক্যালেন্ডার", en: "Google Calendar" },
  ics: { bn: "ক্যালেন্ডার ফাইল", en: "Calendar file" },
  coming: { bn: "আসছেন তো?", en: "Will you join us?" },
  yes: { bn: "হ্যাঁ, আসছি", en: "Yes, I'll be there" },
  no: { bn: "আসতে পারছি না", en: "Sorry, can't come" },
  thanksYes: { bn: "ধন্যবাদ! আপনার অপেক্ষায় থাকলাম।", en: "Thank you! We can't wait to see you." },
  thanksNo: { bn: "জানানোর জন্য ধন্যবাদ, আপনাকে মিস করব।", en: "Thanks for letting us know — we'll miss you." },
  rsvpError: { bn: "উত্তরটি সংরক্ষণ করা যায়নি, আবার চেষ্টা করুন।", en: "Couldn't save your reply. Please try again." },
  deadline: { bn: "উত্তর দেওয়ার শেষ তারিখ", en: "Please reply by" },
  countdown: { bn: "শুভক্ষণ আর মাত্র", en: "The big moment is in" },
  days: { bn: "দিন", en: "Days" },
  hours: { bn: "ঘণ্টা", en: "Hours" },
  minutes: { bn: "মিনিট", en: "Minutes" },
  seconds: { bn: "সেকেন্ড", en: "Seconds" },
  started: { bn: "শুভক্ষণ এসে গেছে!", en: "The day is here!" },
  remind: { bn: "পরে জানাব — মনে করিয়ে দিন", en: "Decide later — remind me" },
  remindWhen: { bn: "কবে মনে করাব?", en: "When should we remind you?" },
  remindSave: { bn: "রিমাইন্ডার সেভ করুন", en: "Save reminder" },
  remindTitle: { bn: "দাওয়াতের উত্তর দিন", en: "Reply to the wedding invitation" },
  contact: { bn: "যোগাযোগ করুন", en: "Get in touch" },
  groomSide: { bn: "বরপক্ষ", en: "Groom's side" },
  brideSide: { bn: "কনেপক্ষ", en: "Bride's side" },
  closing: { bn: "আপনার উপস্থিতিই আমাদের আনন্দ", en: "Your presence is our joy" },
  scroll: { bn: "নিচে স্ক্রল করুন", en: "Scroll down" },
  musicOn: { bn: "গান চালু করুন", en: "Play music" },
  musicOff: { bn: "গান বন্ধ করুন", en: "Mute music" },
} as const;

export type StringKey = keyof typeof strings;

export function makeT(lang: Lang) {
  return (key: StringKey) => strings[key][lang];
}

export type T = ReturnType<typeof makeT>;
