import type { Meta, StoryObj } from "@storybook/react";
import React from "react";

import { ZoomControls } from "./ZoomControls";

const meta = {
  title: "Atoms/Maps/ZoomControls",
  component: ZoomControls,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Custom zoom in/out controls positioned at the bottom-right of the map.\n\n" +
          "Uses `useMap()` from @vis.gl/react-google-maps to control the map instance.\n\n" +
          "**Note:** In Storybook isolated view, the buttons are rendered but have no map to control. They work when rendered inside a `<Maps>` component.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-gray-neutral-200 p-12 flex items-center justify-center min-h-[200px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ZoomControls>;

export default meta;
type Story = StoryObj<typeof ZoomControls>;

export const Default: Story = {
  name: "Default",
  args: {
    mapZoomControlsLabel: "Map zoom controls",
    zoomInLabel: "Zoom in",
    zoomOutLabel: "Zoom out",
  },
};
