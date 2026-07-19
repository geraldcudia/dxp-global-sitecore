import { defineConfig } from "@sitecore-content-sdk/nextjs/config";
/**
 * @type {import('@sitecore-content-sdk/nextjs/config').SitecoreConfig}
 * See the documentation for `defineConfig`:
 * https://doc.sitecore.com/xmc/en/developers/content-sdk/the-sitecore-configuration-file.html
 */
const missingConfigErrorText =
  "Configuration error: provide either Edge contextId (api.edge.contextId) or local credentials (api.local.apiHost + api.local.apiKey).";

let config: ReturnType<typeof defineConfig>;

try {
  config = defineConfig({});
} catch (error) {
  if (
    error instanceof Error &&
    error.message.includes(missingConfigErrorText)
  ) {
    console.warn(
      "[sitecore.config] Missing Sitecore credentials. Falling back to minimal local config.",
    );
    config = {
      defaultLanguage: "en",
      generateStaticPaths: false,
    } as unknown as ReturnType<typeof defineConfig>;
  } else {
    throw error;
  }
}

export default config;
