import { SitecoreClient } from '@sitecore-content-sdk/nextjs/client';
import scConfig from 'sitecore.config';

const missingConfigErrorText =
  'Configuration error: provide either Edge contextId (api.edge.contextId) or local credentials (api.local.apiHost + api.local.apiKey).';

const hasSitecoreCredentials = Boolean(
  process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID ||
  process.env.SITECORE_EDGE_CONTEXT_ID ||
    (process.env.SITECORE_API_HOST && process.env.SITECORE_API_KEY)
);

function createFallbackClient(error: Error): SitecoreClient {
  const fallback = {
    getDictionary: async () => ({}),
    getHeadLinks: () => [],
    getErrorPage: async () => null,
    getPage: async () => null,
    getComponentData: async () => ({}),
    getAppRouterStaticParams: async () => [],
    getPreview: async () => null,
    getDesignLibraryData: async () => null,
  };

  return new Proxy(fallback as unknown as SitecoreClient, {
    get(target, prop, receiver) {
      if (prop in target) {
        return Reflect.get(target, prop, receiver);
      }

      return () => {
        throw error;
      };
    },
  });
}

let client: SitecoreClient;

if (!hasSitecoreCredentials) {
  console.warn(
    '[sitecore-client] Missing Sitecore credentials. Using fallback client for local/CI build compatibility.'
  );
  client = createFallbackClient(new Error(missingConfigErrorText));
} else {
  try {
    client = new SitecoreClient({
      ...scConfig,
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes(missingConfigErrorText)) {
      console.warn(
        '[sitecore-client] Missing Sitecore credentials. Using fallback client for local/CI build compatibility.'
      );
      client = createFallbackClient(error);
    } else {
      throw error;
    }
  }
}

if (!client) {
  client = createFallbackClient(new Error(missingConfigErrorText));
}

export default client;