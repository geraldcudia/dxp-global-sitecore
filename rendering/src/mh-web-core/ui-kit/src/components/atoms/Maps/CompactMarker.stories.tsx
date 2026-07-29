import type { Meta, StoryObj } from "@storybook/react";

import { CompactMarker } from "./CompactMarker";

const meta = {
  title: "Atoms/Maps/CompactMarker",
  component: CompactMarker,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Compact map marker showing room rate with an anchor pointer.\n\n" +
          "**Default:** Dark (ink) background with white text, small rounded corners, triangle anchor at bottom.\n\n" +
          "Supports optional `New` badge above the price box.\n\n" +
          "**Sitecore Integration:** Receives `rate`, `currencyCode`, and `isNew` via props.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    rate: {
      control: "text",
      description: "Room rate value without currency (e.g. '5,000').",
    },
    currencyCode: {
      control: "text",
      description: "Currency code displayed after rate (e.g. 'THB').",
    },
    isNew: {
      control: "boolean",
      description: "Show 'New' badge above rate.",
    },
    onClick: { action: "clicked" },
  },
} satisfies Meta<typeof CompactMarker>;

export default meta;
type Story = StoryObj<typeof CompactMarker>;

export const Default: Story = {
  name: "Default",
  args: {
    rate: "5,000",
    currencyCode: "THB",
    isNew: false,
  },
};

export const WithNewBadge: Story = {
  name: "Compact + NEW",
  args: {
    rate: "6,800",
    currencyCode: "THB",
    isNew: true,
    newLabel: "New",
  },
};

export const WithHotelName: Story = {
  name: "Compact + Hotel Name + Rate",
  args: {
    rate: "12,500",
    currencyCode: "THB",
    isNew: true,
    hotelName: "Anantara Siam Bangkok Hotel",
    newLabel: "New",
  },
};

export const LongHotelName: Story = {
  name: "Compact + Long Hotel Name (truncation)",
  args: {
    rate: "5,000",
    currencyCode: "THB",
    isNew: true,
    hotelName: "The Most Luxurious Anantara Siam Bangkok Hotel & Resort",
    newLabel: "New",
  },
};
