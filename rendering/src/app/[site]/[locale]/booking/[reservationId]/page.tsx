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

import {
  getReservation,
  getReferenceNationalities,
  getReferenceCountryCodes,
} from "src/mh-web-core/sdk-api/src/booking-reservation-api";
import type {
  GetReservationData,
  Nationality,
  CountryCode,
} from "src/mh-web-core/sdk-api/src/booking-reservation-api";

type PageProps = {
  params: Promise<{ site: string; locale: string; reservationId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const SITECORE_PAGE_SEGMENTS = ["booking"];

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
 * Dedicated booking route for path-style URLs:
 *   /{site}/{locale}/booking/{reservationId}
 *
 * Fetches:
 * 1. The Sitecore `booking` page layout (SSR).
 * 2. The booking detail, reference nationalities, and reference country codes
 *    via the generated reservation/reference endpoints, and prefetches them
 *    server-side for hydration of the BookingStateProvider.
 */
export default async function BookingPage({
  params,
}: PageProps) {
  const { site, locale, reservationId } = await params;

  setRequestLocale(`${site}_${locale}`);

  const page = await client.getPage(SITECORE_PAGE_SEGMENTS, { site, locale });

  if (!page) {
    notFound();
  }

  let initialBookingDetail: GetReservationData | null = null;
  let initialNationalities: Nationality[] | null = null;
  let initialCountryCodes: CountryCode[] | null = null;
  let initialBookingError: string | null = null;

  const trimmedReservationId = reservationId.trim();
  if (trimmedReservationId) {
    try {
      const session = await auth();
      const authorization = resolveSessionAuthorization(session);
      const headers: Record<string, string> = {};
      if (authorization) {
        headers["Authorization"] = authorization;
      }

      const [resResult, natResult, ccResult] = await Promise.all([
        getReservation(trimmedReservationId, { headers }),
        getReferenceNationalities({ headers }),
        getReferenceCountryCodes({ headers }),
      ]);

      if (resResult.status === 200 && natResult.status === 200 && ccResult.status === 200) {
        initialBookingDetail = resResult.data.data;
        initialNationalities = natResult.data.data;
        initialCountryCodes = ccResult.data.data;
      } else {
        throw new Error("One or more required API calls failed to return status 200");
      }
    } catch (error) {
      const raw = error instanceof Error ? error.message.trim() : "";
      initialBookingError =
        raw.includes("404")
          ? `No data found for reservation "${trimmedReservationId}"`
          : raw || `Failed to load data for reservation "${trimmedReservationId}"`;
    }
  }

  return (
    <NextIntlClientProvider>
      <Providers
        page={page}
        pathSegments={[...SITECORE_PAGE_SEGMENTS, trimmedReservationId]}
        initialBookingState={{
          reservationId: trimmedReservationId,
          detail: initialBookingDetail,
          nationalities: initialNationalities,
          countryCodes: initialCountryCodes,
          error: initialBookingError,
        }}
      >
        <Layout page={page} pathSegments={[...SITECORE_PAGE_SEGMENTS, reservationId]} />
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
      "Booking",
  };
};
