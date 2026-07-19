'use client';
import { useEffect, useRef } from 'react';
import { CloudSDK } from '@sitecore-cloudsdk/core/browser';
import { pageView } from '@sitecore-cloudsdk/events/browser'; // 1. Import pageView
import '@sitecore-cloudsdk/events/browser';
import '@sitecore-cloudsdk/personalize/browser';

const HARDCODED_SITECORE_EDGE_CONTEXT_ID = '1KvdZCQV1VekESurUPZAwU';
const HARDCODED_SITE_NAME = 'MH';

export default function CloudSDKInit() {
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;

    const initSDK = async () => {
      try {
        const sitecoreEdgeContextId =
          process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID ||
          HARDCODED_SITECORE_EDGE_CONTEXT_ID;
        const siteName =
          process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME ||
          HARDCODED_SITE_NAME;

        await CloudSDK({
          sitecoreEdgeContextId,
          siteName,
          enableBrowserCookie: true,
        })
        .addEvents()
        .addPersonalize({ 
          enablePersonalizeCookie: true, 
          webPersonalization: true 
        })
        .initialize();

        // 2. Explicitly trigger the page view event
        await pageView({
          channel: 'WEB',
          currency: 'USD',
        });

        isInitialized.current = true;
        console.log("✨ CloudSDK Initialized & PageView Sent");
      } catch (error) {
        console.error("❌ Initialization Failed:", error);
      }
    };

    initSDK();
  }, []);

  return null;
}
