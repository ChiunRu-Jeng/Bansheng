import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "伴生乳酪 — 日日相伴的乳酪甜點",
  description:
    "伴生乳酪，以北海道乳酪為核心，手工製作一口乳酪球與冷藏生乳酪蛋糕。相伴而生的乳酪甜點，陪你度過每一個值得的日常。",
};

const notoSans = Noto_Sans_TC({
  weight: ["300", "400", "500", "700"],
  preload: false,
  display: "swap",
  variable: "--font-noto-sans",
});

const notoSerif = Noto_Serif_TC({
  weight: ["300", "400", "500", "600", "700"],
  preload: false,
  display: "swap",
  variable: "--font-noto-serif",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSans.variable} ${notoSerif.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
