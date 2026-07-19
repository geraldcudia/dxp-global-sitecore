import { getRequestConfig, GetRequestConfigParams } from 'next-intl/server';
import { routing } from './routing';
import client from 'src/lib/sitecore-client';

function resolveRequestLocale(locale: string | undefined): string {
  const normalized = locale?.trim().toLowerCase();
  if (!normalized) {
    return routing.defaultLocale;
  }

  if (normalized === 'th' || normalized === 'th-th') {
    return 'th-TH';
  }

  return (
    routing.locales.find((candidate) => candidate.toLowerCase() === normalized) ??
    routing.defaultLocale
  );
}

export default getRequestConfig(async ({ requestLocale }: GetRequestConfigParams) => {
  // Provide a static locale, fetch a user setting,
  // read from `cookies()`, `headers()`, etc.
  // Since this function is executed during the Server Components render pass, you can call functions like cookies() and headers() to return configuration that is request-specific. https://next-intl.dev/docs/usage/configuration
  
  // set by the catch-all route setRequestLocale
  // to support SSG and multisite here we expect both site and locale in the format {site}_{locale}
  const requested = await requestLocale;
  const [parsedSite, parsedLocale] = requested?.split('_') || [];
  const locale = resolveRequestLocale(parsedLocale);

  const messages: Record<string, object> = {};
  messages[parsedSite] = await client.getDictionary({
    locale,
    site: parsedSite,
  });

  return {
    locale,
    messages,
  };
});
