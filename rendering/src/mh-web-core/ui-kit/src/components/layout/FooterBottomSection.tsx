"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import type {
  FooterLanguageSelectorProps,
  FooterLink,
  FooterWrapperProps,
} from "./footer-types";

const SUPPORTED_LOCALES = ["en", "th-TH", "zh"] as const;

function normalizeLocaleSegment(
  segment: string | undefined,
): string | undefined {
  const normalized = segment?.trim().toLowerCase();
  if (!normalized) {
    return undefined;
  }

  if (normalized === "th" || normalized === "th-th") {
    return "th-TH";
  }

  return SUPPORTED_LOCALES.find(
    (locale) => locale.toLowerCase() === normalized,
  );
}

function getLocaleFromPath(path: string | undefined): string | undefined {
  if (!path) return undefined;
  const segment = path.replace(/^\/+/, "").split("/")[0];
  return normalizeLocaleSegment(segment);
}

export function FooterBottomSection({
  children,
  className,
}: FooterWrapperProps) {
  return (
    <div
      data-slot="footer-bottom"
      className={cn(
        "border-t border-white/20 bg-[#333333]",
        "container mx-auto flex flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Copyright text. Maps to: copyright.
 */
export function FooterCopyRight({ text }: { text: string }) {
  return (
    <span data-slot="footer-copyright" className="text-xs text-white/80">
      {text}
    </span>
  );
}

/**
 * Legal / footer menus. Maps to: legalLinks.
 */
export function FooterMenus({ items }: { items: FooterLink[] }) {
  if (items.length === 0) return null;
  return (
    <ul
      data-slot="footer-legal-links"
      className="flex flex-wrap items-center gap-2 text-xs"
    >
      {items.map((link, index) => (
        <li
          key={link.id ?? `footer-legal-${index}`}
          className="flex items-center gap-2"
        >
          {index !== 0 && (
            <span className="text-white/60" aria-hidden="true">
              ▲
            </span>
          )}
          <a
            data-slot="footer-legal-link"
            href={link.href}
            className="text-white/80 transition-colors hover:text-white"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Language selector for footer. Used by RootLayout.
 */
export function FooterLanguageSelector({
  languageSelector,
  currentLocale,
  pathname,
}: FooterLanguageSelectorProps) {
  const pathForLocale =
    typeof pathname === "string" && pathname.length > 0
      ? pathname
      : typeof window !== "undefined"
        ? window.location.pathname
        : "";
  const localeFromPath = getLocaleFromPath(pathForLocale);
  const resolvedLocale =
    localeFromPath ?? currentLocale ?? languageSelector.currentLanguage.code;

  const handleDefaultLanguageChange = React.useCallback((code: string) => {
    if (typeof window === "undefined") return;
    const currentPath = window.location.pathname;
    const segments = currentPath.split("/").filter(Boolean);
    const pathWithoutLocale =
      segments.length > 0 && normalizeLocaleSegment(segments[0])
        ? `/${segments.slice(1).join("/")}` || "/"
        : currentPath;
    const newPath =
      pathWithoutLocale === "/" ? `/${code}` : `/${code}${pathWithoutLocale}`;
    window.location.replace(newPath);
  }, []);

  const effectiveOnLanguageChange =
    languageSelector.onLanguageChange ??
    (currentLocale && pathname ? handleDefaultLanguageChange : undefined);

  const onLanguageChangeRef = React.useRef(effectiveOnLanguageChange);
  onLanguageChangeRef.current = effectiveOnLanguageChange;

  if (languageSelector.languages.length === 0) return null;

  return (
    <div
      data-slot="footer-language-selector"
      className="flex items-center gap-2"
    >
      <select
        key={resolvedLocale}
        value={
          languageSelector.languages.some((l) => l.code === resolvedLocale)
            ? resolvedLocale
            : languageSelector.currentLanguage.code
        }
        onChange={(e) => {
          onLanguageChangeRef.current?.(e.target.value);
        }}
        disabled={languageSelector.languages.length <= 1}
        className={cn(
          "w-fit min-w-0 bg-transparent text-white border border-white/20 rounded px-2 py-0.5 text-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-white/50",
          "disabled:opacity-50 disabled:cursor-not-allowed",
        )}
      >
        {languageSelector.languages.map((lang) => (
          <option
            key={lang.code}
            value={lang.code}
            className="text-text-on-light-strong bg-white"
          >
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}
