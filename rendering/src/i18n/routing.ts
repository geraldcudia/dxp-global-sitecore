import { defineRouting } from "next-intl/routing";
import sitecoreConfig from "sitecore.config";

const defaultLocale = sitecoreConfig.defaultLanguage || "en";

// Parse supported locales from environment variable, falling back to the default list of locales.
const envLocales = process.env.NEXT_PUBLIC_SUPPORTED_LOCALES
  ? process.env.NEXT_PUBLIC_SUPPORTED_LOCALES.split(",").map((lang) =>
      lang.trim(),
    )
  : [];

const fallbackLocales = ["en"];

const localesList = envLocales.length > 0 ? envLocales : fallbackLocales;

export const routing = defineRouting({
  // All URL `[locale]` segments the app may serve (BFF uses the same value in Accept-Language).
  locales: Array.from(new Set([defaultLocale, ...localesList])),

  // Used when no locale matches
  defaultLocale,

  // No prefix is added for the default locale ("as-needed").
  // For other configuration options, refer to the next-intl documentation:
  // https://next-intl.dev/docs/routing/configuration
  localePrefix: "as-needed",
});
