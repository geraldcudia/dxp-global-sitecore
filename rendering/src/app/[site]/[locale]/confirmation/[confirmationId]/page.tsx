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
  fetchReservation,
  type ReservationData,
} from "src/mh-web-core/sdk-api/src/reservation-api";

type PageProps = {
  params: Promise<{ site: string; locale: string; confirmationId: string }>;
};

const SITECORE_PAGE_SEGMENTS = ["confirmation"];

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

export default async function BookingConfirmationPage({ params }: PageProps) {
  const { site, locale, confirmationId } = await params;

  setRequestLocale(`${site}_${locale}`);

  const page = await client.getPage(SITECORE_PAGE_SEGMENTS, { site, locale });

  if (!page) {
    notFound();
  }

  if (!confirmationId) {
    notFound();
  }

  let reservation: ReservationData | null = null;
  let confirmationError: string | undefined;

  const trimmedConfirmationId = confirmationId.trim();
  if (trimmedConfirmationId) {
    try {
      const session = await auth();
      const authorization = resolveSessionAuthorization(session);

      reservation = await fetchReservation(trimmedConfirmationId, {
        headers: authorization ? { Authorization: authorization } : undefined,
      });
    } catch (error) {
      const raw = error instanceof Error ? error.message.trim() : "";
      confirmationError = raw.includes("404")
        ? `No reservation found for "${trimmedConfirmationId}"`
        : raw || `Failed to load reservation "${trimmedConfirmationId}"`;
    }
  }

  if (!reservation && !confirmationError) {
    notFound();
  }

  return (
    <NextIntlClientProvider>
      <Providers
        page={page}
        pathSegments={[...SITECORE_PAGE_SEGMENTS, trimmedConfirmationId]}
        initialConfirmationState={{
          reservationData: reservation,
          error: confirmationError ?? null,
        }}
      >
        <Layout
          page={page}
          pathSegments={[...SITECORE_PAGE_SEGMENTS, confirmationId]}
        />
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
      (
        page?.layout.sitecore.route?.fields as RouteFields
      )?.Title?.value?.toString() || "Booking Confirmation",
  };
};
