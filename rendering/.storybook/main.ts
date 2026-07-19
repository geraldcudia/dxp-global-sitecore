import type { StorybookConfig } from "@storybook/nextjs";

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../src/mh-web-core/ui-kit/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: {
    name: "@storybook/nextjs",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
  staticDirs: ["../public"],
  env: (configEnv) => ({
    ...configEnv,
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ??
      process.env.STORYBOOK_GOOGLE_MAPS_API_KEY ??
      "",
    STORYBOOK_GOOGLE_MAPS_API_KEY:
      process.env.STORYBOOK_GOOGLE_MAPS_API_KEY ??
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ??
      "",
    NEXT_PUBLIC_GOOGLE_MAP_ID:
      process.env.NEXT_PUBLIC_GOOGLE_MAP_ID ??
      process.env.STORYBOOK_GOOGLE_MAP_ID ??
      "",
    STORYBOOK_GOOGLE_MAP_ID:
      process.env.STORYBOOK_GOOGLE_MAP_ID ??
      process.env.NEXT_PUBLIC_GOOGLE_MAP_ID ??
      "",
  }),
};

export default config;


