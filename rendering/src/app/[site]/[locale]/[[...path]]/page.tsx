import { isDesignLibraryPreviewData } from "@sitecore-content-sdk/nextjs/editing";
import { notFound, redirect } from "next/navigation";
import { draftMode } from "next/headers";
import { SiteInfo } from "@sitecore-content-sdk/nextjs";
import { auth, resolveMhAuthContextFromSession } from "@mhadm/sdk-next";
import sites from ".sitecore/sites.json";
import { routing } from "src/i18n/routing";
import scConfig from "sitecore.config";
import client from "src/lib/sitecore-client";
import Layout, { RouteFields } from "src/Layout";
import components from "src/sitecore-component-map";
import Providers from "src/Providers";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { resolveWebAccessDecision } from "src/lib/rbac/access-matrix";
import {
  isLoginPagePath,
  resolveAuthenticatedLoginRedirect,
} from "src/lib/webview/login-redirect-policy";

type PageProps = {
  params: Promise<{
    site: string;
    locale: string;
    path?: string[];
    [key: string]: string | string[] | undefined;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};





export default async function Page({ params, searchParams }: PageProps) {
  const { site, locale, path } = await params;
  const draft = await draftMode();
  const resolvedSearchParams = await searchParams;
  const pathSegments = path ?? [];
  const joinedPath = pathSegments.join("/");
  const isDraftModePreview = draft.isEnabled;
  const shouldBypassRouteAuth = isDraftModePreview;
  let currentSession: unknown | undefined;

  async function getCurrentSession(): Promise<unknown> {
    if (currentSession === undefined) {
      currentSession = await auth();
    }
    return currentSession;
  }

  async function enforceWebAccess(pathname: string, callbackPath: string) {
    const session = await getCurrentSession();
    const routeAccess = resolveWebAccessDecision({
      pathname,
      authContext: resolveMhAuthContextFromSession(session),
    });

    if (!routeAccess.allowed && routeAccess.reason === "anonymous") {
      redirect(
        `/${site}/${locale}/login?callbackUrl=${encodeURIComponent(callbackPath)}`,
      );
    }

    if (!routeAccess.allowed) {
      redirect(`/${site}/${locale}/?access=restricted`);
    }
  }

  async function redirectAuthenticatedLoginPage() {
    if (!isLoginPagePath(pathSegments)) {
      return;
    }

    const session = await getCurrentSession();
    const authContext = resolveMhAuthContextFromSession(session);
    if (!authContext.isAuthenticated) {
      return;
    }

    redirect(
      resolveAuthenticatedLoginRedirect({
        callbackUrl: resolvedSearchParams.callbackUrl,
        site,
        locale,
      }),
    );
  }

  if (!shouldBypassRouteAuth) {
    await redirectAuthenticatedLoginPage();

    const callbackPath =
      pathSegments.length > 0 ? `/${pathSegments.join("/")}` : "/";
    await enforceWebAccess(`/${joinedPath}`, callbackPath);
  }

  // Set site and locale to be available in src/i18n/request.ts for fetching the dictionary
  setRequestLocale(`${site}_${locale}`);

  // Fetch the page data from Sitecore
  let page;
  if (isDraftModePreview) {
    const editingParams = resolvedSearchParams;
    if (isDesignLibraryPreviewData(editingParams)) {
      page = await client.getDesignLibraryData(editingParams);
    } else {
      page = await client.getPreview(editingParams);
    }
  } else {
    page = await client.getPage(path ?? [], { site, locale });
  }

  // If the page is not found, return a 404
  if (!page) {
    notFound();
  }

  // Fetch the component data from Sitecore (Likely will be deprecated)
  const componentProps = await client.getComponentData(
    page.layout,
    {},
    components,
  );





  return (
    <NextIntlClientProvider>
      <Providers
        page={page}
        componentProps={componentProps}
        pathSegments={pathSegments}

      >
        <Layout page={page} pathSegments={pathSegments} />
      </Providers>
    </NextIntlClientProvider>
  );
}

// This function gets called at build and export time to determine
// pages for SSG ("paths", as tokenized array).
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

// Metadata fields for the page.
export const generateMetadata = async ({ params }: PageProps) => {
  const { path, site, locale } = await params;

  const page = await client.getPage(path ?? [], { site, locale });

  return {
    title:
      (
        page?.layout.sitecore.route?.fields as RouteFields
      )?.Title?.value?.toString() || "Page",
  };
};
