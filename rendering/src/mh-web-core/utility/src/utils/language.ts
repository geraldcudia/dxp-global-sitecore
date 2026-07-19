export interface LanguageMetadata {
  label: string;
  nativeLabel: string;
}

export interface LanguageRoutingConfig {
  locales: readonly string[];
  defaultLocale: string;
  languageMetadata?: Record<string, LanguageMetadata>;
}

const DEFAULT_LANGUAGE_CONFIG: LanguageRoutingConfig = {
  locales: ["en"],
  defaultLocale: "en",
  languageMetadata: {
    en: { label: "English", nativeLabel: "English" },
  },
};

/**
 * Detect browser language from Accept-Language header
 */
export function detectBrowserLanguage(
  acceptLanguage: string | null | undefined,
  config: LanguageRoutingConfig = DEFAULT_LANGUAGE_CONFIG
): string {
  if (!acceptLanguage) {
    return config.defaultLocale;
  }

  // Parse Accept-Language header
  const languages = acceptLanguage
    .split(",")
    .map((lang) => {
      const [locale, q = "1"] = lang.trim().split(";q=");
      return {
        locale: locale.toLowerCase().split("-")[0],
        quality: parseFloat(q),
      };
    })
    .sort((a, b) => b.quality - a.quality);

  // Try to match full locale first (e.g., zh-Hans)
  for (const lang of languages) {
    // Check for exact matches first
    const exactMatch = acceptLanguage.split(",").find((l) => {
      const locale = l.trim().split(";")[0].toLowerCase();
      return config.locales.includes(locale);
    });
    if (exactMatch) {
      return exactMatch.trim().split(";")[0].toLowerCase();
    }

    // Check for partial matches
    const partialMatch = config.locales.find((locale) => {
      const localeBase = locale.split("-")[0].toLowerCase();
      return localeBase === lang.locale;
    });
    if (partialMatch) {
      return partialMatch;
    }
  }

  return config.defaultLocale;
}

/**
 * Get stored language preference from localStorage
 */
export function getStoredLanguagePreference(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem("mh-language-preference");
}

/**
 * Check if user has selected a language before
 */
export function hasSelectedLanguage(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return localStorage.getItem("mh-language-selected") === "true";
}

/**
 * Get language metadata for a locale
 */
export function getLanguageMetadata(
  locale: string,
  config: LanguageRoutingConfig = DEFAULT_LANGUAGE_CONFIG
) {
  return config.languageMetadata?.[locale];
}

/**
 * Check if a locale is RTL
 */
export function isRTLLocale(locale: string): boolean {
  return locale === "ar";
}
