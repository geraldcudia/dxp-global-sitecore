import type { Meta, StoryObj } from "@storybook/react";

import { Maps } from "./maps";
import { BANGKOK_CENTER, sampleMarkers, singleMarker } from "./mock-data";

const MAP_ID =
  process.env.STORYBOOK_GOOGLE_MAP_ID ??
  process.env.NEXT_PUBLIC_GOOGLE_MAP_ID ??
  "";

const API_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ??
  process.env.STORYBOOK_GOOGLE_MAPS_API_KEY ??
  "";

const meta = {
  title: "Atoms/Maps",
  component: Maps,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Property listing map component. Renders a Google Map with custom compact markers, zoom controls, and multiple style variants.\n\n" +
          "**Expanded Marker:** Clicking a compact marker shows an expanded tooltip card with images, hotel name, rate, and a 'View Room Rate' action. " +
          "Only one marker can be expanded at a time. Clicking outside the card dismisses it.\n\n" +
          "**Sitecore Integration:** Stateless component. All data is passed via props from a Sitecore rendering wrapper.\n\n" +
          "**Accessibility:** Zoom controls support keyboard navigation and ARIA labels. Markers have accessible names.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["light", "dark"],
      description: "Map style variant.",
    },
    zoom: {
      control: { type: "range", min: 1, max: 20, step: 1 },
      description: "Initial zoom level.",
    },
    height: {
      control: "text",
      description: "Map container height (CSS value).",
    },
    onViewRoomRate: { action: "viewRoomRate" },
  },
} satisfies Meta<typeof Maps>;

export default meta;
type Story = StoryObj<typeof Maps>;

export const Light: Story = {
  name: "Light",
  args: {
    apiKey: API_KEY,
    mapId: MAP_ID,
    center: BANGKOK_CENTER,
    zoom: 13,
    variant: "light",
    markers: sampleMarkers,
    height: "600px",
    newLabel: "New"
  },
};

export const Dark: Story = {
  name: "Dark",
  args: {
    apiKey: API_KEY,
    mapId: MAP_ID,
    center: BANGKOK_CENTER,
    zoom: 13,
    variant: "dark",
    markers: sampleMarkers,
    height: "600px",
    newLabel: "New",
    viewRoomRateLabel: "VIEW Room rate"
  },
};

export const SingleHotel: Story = {
  name: "Single Hotel",
  args: {
    apiKey: API_KEY,
    mapId: MAP_ID,
    center: BANGKOK_CENTER,
    zoom: 15,
    variant: "light",
    markers: singleMarker,
    height: "600px",
    newLabel: "New"
  },
};

export const EmptyMarkers: Story = {
  name: "No Markers",
  args: {
    apiKey: API_KEY,
    mapId: "",
    center: BANGKOK_CENTER,
    zoom: 12,
    variant: "light",
    markers: [],
    height: "400px",
  },
};

export const MissingApiKey: Story = {
  name: "Missing API Key",
  args: {
    apiKey: "",
    mapId: "",
    center: BANGKOK_CENTER,
    zoom: 12,
    markers: [],
    height: "300px",
    fallback: "Map requires a Google Maps API key.",
  },
};

export const InvalidCenter: Story = {
  name: "Invalid Center",
  args: {
    apiKey: API_KEY,
    mapId: MAP_ID,
    center: { lat: 999, lng: 999 },
    zoom: 12,
    markers: [],
    height: "300px",
  },
};
