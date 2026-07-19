import type { Preview } from "@storybook/react";
import React from "react";
import "../src/mh-web-core/globals.css";

const storybookFontVariables = {
  "--font-plus-jakarta-sans": '"Plus Jakarta Sans"',
  "--font-noto-sans": '"Noto Sans"',
  "--font-display": '"Manuka"',
} as React.CSSProperties;

const preview: Preview = {
  decorators: [
    (Story) =>
      React.createElement(
        "div",
        { style: storybookFontVariables },
        React.createElement(Story),
      ),
  ],
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "fullscreen",
  },
};

export default preview;
