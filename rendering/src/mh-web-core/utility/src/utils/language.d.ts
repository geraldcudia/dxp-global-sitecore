export interface LanguageMetadata {
  label: string;
  nativeLabel: string;
}
export interface LanguageRoutingConfig {
  locales: readonly string[];
  defaultLocale: string;
  languageMetadata?: Record<string, LanguageMetadata>;
}
/**
 * Detect browser language from Accept-Language header
 */
export declare function detectBrowserLanguage(
  acceptLanguage: string | null | undefined,
  config?: LanguageRoutingConfig
): string;
/**
 * Get stored language preference from localStorage
 */
export declare function getStoredLanguagePreference(): string | null;
/**
 * Check if user has selected a language before
 */
export declare function hasSelectedLanguage(): boolean;
/**
 * Get language metadata for a locale
 */
export declare function getLanguageMetadata(
  locale: string,
  config?: LanguageRoutingConfig
): LanguageMetadata | undefined;
/**
 * Check if a locale is RTL
 */
export declare function isRTLLocale(locale: string): boolean;
