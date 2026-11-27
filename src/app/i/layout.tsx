import type { Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Galada, Pinyon_Script, Tiro_Bangla } from "next/font/google";
import "./invite.css";

// Latin fonts come first in each stack; Bengali glyphs fall through to the Bangla font.
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });
const scriptBn = Galada({ weight: "400", subsets: ["bengali", "latin"], variable: "--font-script-bn", display: "swap" });
const serif = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});
const serifBn = Tiro_Bangla({ weight: "400", subsets: ["bengali", "latin"], variable: "--font-serif-bn", display: "swap" });
const caps = Cinzel({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-caps", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#22060b",
  width: "device-width",
  initialScale: 1,
};

export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${script.variable} ${scriptBn.variable} ${serif.variable} ${serifBn.variable} ${caps.variable} invite-fonts`}
    >
      {children}
    </div>
  );
}
