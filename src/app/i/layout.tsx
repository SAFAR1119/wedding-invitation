import type { Viewport } from "next";
import { Cinzel, Galada, Hind_Siliguri, Pinyon_Script, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./invite.css";

// Latin fonts come first in each stack; Bengali glyphs fall through to the Bangla font.
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });
const scriptBn = Galada({ weight: "400", subsets: ["bengali", "latin"], variable: "--font-script-bn", display: "swap" });
const caps = Cinzel({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-caps", display: "swap" });
const sans = Plus_Jakarta_Sans({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-sans", display: "swap" });
const sansBn = Hind_Siliguri({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  variable: "--font-sans-bn",
  display: "swap",
});

// Bengali digits only (০–৯) from Noto Sans Bengali: Hind Siliguri draws "১"
// small and hooked, which is hard to read in dates and times. The
// unicode-range makes the browser use this font for digits and nothing else.
const bnDigits = localFont({
  src: "./fonts/noto-sans-bengali-digits.woff2",
  weight: "400 700",
  variable: "--font-bn-digits",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+09E6-09EF" }],
});

export const viewport: Viewport = {
  themeColor: "#fdf3e2",
  width: "device-width",
  initialScale: 1,
};

export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${script.variable} ${scriptBn.variable} ${caps.variable} ${sans.variable} ${sansBn.variable} ${bnDigits.variable} invite-fonts`}>
      {children}
    </div>
  );
}
