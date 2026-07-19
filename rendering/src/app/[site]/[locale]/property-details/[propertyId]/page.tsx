import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { auth } from "@mhadm/sdk-next";
import { SiteInfo } from "@sitecore-content-sdk/nextjs";
import client from "src/lib/sitecore-client";
import Layout, { RouteFields } from "src/Layout";
import Providers from "src/Providers";
import sites from ".sitecore/sites.json";
import scConfig from "sitecore.config";
import { routing } from "src/i18n/routing";
import { fetchPropertyDetailsContent } from "src/mh-web-core/sdk-api/src/property-details-content-api";
import type { PropertyDetailContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container";
import { mapPropertyDetailToContainerProps } from "src/lib/property-detail/map-property-detail-container-props";

type PageProps = {
  params: Promise<{ site: string; locale: string; propertyId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const SITECORE_PAGE_SEGMENTS = ["property-details"];

function resolveSessionAuthorization(session: unknown): string | undefined {
  if (!session || typeof session !== "object") return undefined;

  const root =
    "accessToken" in session && typeof session.accessToken === "string"
      ? session.accessToken.trim()
      : "";
  if (root.length > 0) return `Bearer ${root}`;

  const user =
    "user" in session && session.user && typeof session.user === "object"
      ? session.user
      : null;
  const userToken =
    user && "accessToken" in user && typeof user.accessToken === "string"
      ? user.accessToken.trim()
      : "";

  return userToken.length > 0 ? `Bearer ${userToken}` : undefined;
}

/**
 * Dedicated property-details route for path-style URLs:
 *   /{site}/{locale}/property-details/{propertyId}
 *
 * Fetches:
 * 1. The Sitecore `property-details` page layout (SSR).
 * 2. The property detail API data via the generated content endpoint, mapped
 *    to `PropertyDetailContainerProps` and prefetched server-side for hydration
 *    of the plural `PropertyDetailsStateProvider`.
 */
export default async function PropertyDetailsPage({
  params,
}: PageProps) {
  const { site, locale, propertyId } = await params;

  setRequestLocale(`${site}_${locale}`);

  const page = await client.getPage(SITECORE_PAGE_SEGMENTS, { site, locale });

  if (!page) {
    notFound();
  }

  let initialContainerProps: PropertyDetailContainerProps | null = null;
  let initialPropertyDetailsError: string | undefined;

  const trimmedPropertyId = propertyId.trim();
  if (trimmedPropertyId) {
    try {
      const session = await auth();
      const authorization = resolveSessionAuthorization(session);

      const property = await fetchPropertyDetailsContent({
        propertyId: trimmedPropertyId,
        acceptLanguage: locale,
        authorization,
      });

      initialContainerProps = mapPropertyDetailToContainerProps(property);
    } catch (error) {
      const raw = error instanceof Error ? error.message.trim() : "";
      initialPropertyDetailsError =
        raw.includes("404")
          ? `No data found for property "${trimmedPropertyId}"`
          : raw || `Failed to load data for property "${trimmedPropertyId}"`;
    }
  }

  return (
    <NextIntlClientProvider>
      <Providers
        page={page}
        pathSegments={[...SITECORE_PAGE_SEGMENTS, trimmedPropertyId]}
        initialPropertyDetailsState={{
          containerProps: initialContainerProps,
          error: initialPropertyDetailsError ?? null,
        }}
      >
        <Layout page={page} pathSegments={[...SITECORE_PAGE_SEGMENTS, propertyId]} />
      </Providers>
    </NextIntlClientProvider>
  );
}

export const generateStaticParams = async () => {
  if (process.env.NODE_ENV !== "development" && scConfig.generateStaticPaths) {
    const defaultSite = scConfig.defaultSite;
    const allowedSites = defaultSite
      ? sites
          .filter((site: SiteInfo) => site.name === defaultSite)
          .map((site: SiteInfo) => site.name)
      : sites.map((site: SiteInfo) => site.name);

    return await client.getAppRouterStaticParams(
      allowedSites,
      routing.locales.slice(),
    );
  }
  return [];
};

export const generateMetadata = async ({ params }: PageProps) => {
  const { site, locale } = await params;

  const page = await client.getPage(SITECORE_PAGE_SEGMENTS, { site, locale });

  return {
    title:
      (page?.layout.sitecore.route?.fields as RouteFields)?.Title?.value?.toString() ||
      "Property Details",
  };
};