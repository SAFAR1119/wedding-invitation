import type { Lang } from "@/data/wedding";

const strings = {
  specially: { bn: "বিশেষভাবে আমন্ত্রিত", en: "Specially invited" },
  openGates: { bn: "প্রাসাদের দরজা খুলতে ট্যাপ করুন", en: "Tap to open the palace gates" },
  bismillah: { bn: "বিসমিল্লাহির রাহমানির রাহিম", en: "Bismillahir Rahmanir Rahim" },
  grace: { bn: "মহান আল্লাহর অশেষ রহমতে", en: "By the infinite grace of Allah" },
  heroInvite: {
    bn: "আমাদের শুভ বিবাহে আপনাকে সাদর আমন্ত্রণ",
    en: "request the honour of your presence at their wedding",
  },
  biyeTitle: { bn: "শুভ বিবাহ", en: "The Wedding" },
  with: { bn: "এর সাথে", en: "with" },
  from: { bn: "নিবেদক", en: "With best compliments" },
  palki: {
    bn: "পালকি চলে দুলকি চালে…",
    en: "Here comes the palki, swaying along…",
  },
  scene_mehendi: { bn: "মেহেদির রঙে রাঙা হাত", en: "Hands painted in henna" },
  scene_holud: { bn: "হলুদ ছোঁয়ায় শুভ সূচনা", en: "A touch of turmeric, a blessed beginning" },
  scene_wedding: { bn: "কবুল বলার শুভক্ষণ", en: "The moment of Qabul" },
  scene_walima: { bn: "প্রীতিভোজে সবার নিমন্ত্রণ", en: "Join us for the Walima feast" },
  lanternTitle: { bn: "প্রদীপ জ্বালিয়ে দেখুন শুভ দিনটি", en: "Light the lantern to reveal the day" },
  lanternTap: { bn: "প্রদীপে ট্যাপ করুন", en: "Tap the lantern" },
  saveDate: { bn: "শুভ দিন", en: "Save the date" },
  schedule: { bn: "অনুষ্ঠানসূচি", en: "The Celebrations" },
  scheduleSub: {
    bn: "প্রতিটি আয়োজনে আপনার উপস্থিতি কামনা করছি",
    en: "We would be honoured to have you at each of these",
  },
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
  yes: { bn: "হ্যাঁ, আসছি", en: "Joyfully accept" },
  no: { bn: "আসতে পারছি না", en: "Regretfully decline" },
  thanksYes: { bn: "ধন্যবাদ! আপনার অপেক্ষায় থাকলাম।", en: "Thank you! We can't wait to see you." },
  thanksNo: { bn: "জানানোর জন্য ধন্যবাদ, আপনাকে মিস করব।", en: "Thanks for letting us know — we'll miss you." },
  rsvpError: { bn: "উত্তরটি সংরক্ষণ করা যায়নি, আবার চেষ্টা করুন।", en: "Couldn't save your reply. Please try again." },
  deadline: { bn: "উত্তর দেওয়ার শেষ তারিখ", en: "Kindly reply by" },
  countdown: { bn: "শুভক্ষণ আর মাত্র", en: "Counting down to the big day" },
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
