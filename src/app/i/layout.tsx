import type { Viewport } from "next";
import { Galada, Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import "./invite.css";

const deco = Galada({
  weight: "400",
  subsets: ["bengali", "latin"],
  variable: "--font-deco",
  display: "swap",
});

const heading = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f6c21c",
  width: "device-width",
  initialScale: 1,
};

export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${deco.variable} ${heading.variable} ${body.variable} invite-fonts`}>
      {children}
    </div>
  );
}
