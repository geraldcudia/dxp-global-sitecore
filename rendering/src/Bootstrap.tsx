'use client';
import { useEffect, JSX } from 'react';
import { CloudSDK } from '@sitecore-cloudsdk/core/browser';
import '@sitecore-cloudsdk/events/browser';
import config from 'sitecore.config';

const HARDCODED_SITECORE_EDGE_CONTEXT_ID = '1KvdZCQV1VekESurUPZAwU';
const HARDCODED_SITE_NAME = 'MH';
const HARDCODED_SITECORE_EDGE_URL = 'https://edge-platform.sitecorecloud.io';

const Bootstrap = ({
  siteName,
  isPreviewMode,
}: {
  siteName: string;
  isPreviewMode: boolean;
}): JSX.Element | null => {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.debug('Browser Events SDK is not initialized in development environment');
      return;
    }

    if (isPreviewMode) {
      console.debug('Browser Events SDK is not initialized in edit and preview modes');
      return;
    }

    const sitecoreEdgeContextId =
      process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID ||
      config.api.edge?.clientContextId ||
      HARDCODED_SITECORE_EDGE_CONTEXT_ID;
    const sitecoreEdgeUrl =
      process.env.NEXT_PUBLIC_SITECORE_EDGE_URL ||
      config.api.edge?.edgeUrl ||
      HARDCODED_SITECORE_EDGE_URL;
    const resolvedSiteName =
      siteName ||
      process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME ||
      config.defaultSite ||
      HARDCODED_SITE_NAME;

    if (sitecoreEdgeContextId) {
      CloudSDK({
        sitecoreEdgeUrl,
        sitecoreEdgeContextId,
        siteName: resolvedSiteName,
        enableBrowserCookie: true,
        cookieDomain: window.location.hostname.replace(/^www\./, ''),
      })
        .addEvents()
        .initialize();
    } else {
      console.error('Client Edge API settings missing from configuration');
    }
  }, [siteName, isPreviewMode]);

  return null;
};

export default Bootstrap;
