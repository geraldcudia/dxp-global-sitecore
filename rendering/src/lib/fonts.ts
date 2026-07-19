import localFont from "next/font/local";
import {
  Noto_Sans,
  Noto_Sans_Thai,
  Noto_Sans_Arabic,
  Noto_Sans_SC,
  Noto_Sans_TC,
  Noto_Sans_JP,
  Noto_Sans_KR,
} from "next/font/google";

/**
 * Self-hosted brand body/subheading font for the MH rendering app.
 */
export const plusJakartaSans = localFont({
  src: [
    {
      path: "../fonts/PlusJakartaSans-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../fonts/PlusJakartaSans-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

/**
 * Self-hosted display font for headings/titles.
 */
export const manuka = localFont({
  src: "../fonts/manuka-bold.woff2",
  variable: "--font-display",
  display: "swap",
});

/**
 * Fallback font for the MH rendering app.
 */
export const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

/**
 * Fallback font for Thai.
 */
export const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

/**
 * Fallback font for Arabic.
 */
export const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-sans-arabic",
  display: "swap",
});

/**
 * Fallback font for Simplified Chinese.
 */
export const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto-sans-sc",
  display: "swap",
});

/**
 * Fallback font for Traditional Chinese.
 */
export const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  variable: "--font-noto-sans-tc",
  display: "swap",
});

/**
 * Fallback font for Japanese.
 */
export const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

/**
 * Fallback font for Korean.
 */
export const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

/**
 * Shared font variable classes for app runtime and Storybook.
 */
export const fontVariablesClassName = `${plusJakartaSans.variable} ${manuka.variable} ${notoSans.variable} ${notoSansThai.variable} ${notoSansArabic.variable} ${notoSansSC.variable} ${notoSansTC.variable} ${notoSansJP.variable} ${notoSansKR.variable}`;
