import type { Meta, StoryObj } from "@storybook/react";

import { Carousel } from "./Carousel";
import { overlayItems, overlayItemsWithoutEyebrow, variableWidthItems, badgePriceItems } from "./mockData";

const meta = {
  title: "Atoms/Carousel",
  component: Carousel,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Multi-card carousel supporting three variants:\n\n" +
          "- **autoplay-overlay**: Portrait fixed-width cards with text overlaid on images. Autoplay enabled, no arrows. Pauses on hover/focus, stops when off-screen.\n" +
          "- **variable-width**: Cards with mixed widths based on title length, arrow navigation below. No autoplay.\n" +
          "- **badge-price-overlay**: Same as Variant 1 but with a customizable badge label (e.g. \"Most Popular\") and a price line. Autoplay enabled, no arrows.\n\n" +
          "**Sitecore Integration:** Stateless with respect to business data. All content passed via props.\n\n" +
          "**Accessibility:** `aria-roledescription=\"carousel\"` on container. Arrow buttons have ARIA labels and are disabled at scroll boundaries. Autoplay pauses on pointer enter and focus. Keyboard arrow keys navigate variable-width variant.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
      variant: {
      control: "select",
      options: ["autoplay-overlay", "variable-width", "badge-price-overlay", "things-to-do"],
      description: "Carousel visual variant.",
    },
    title: { control: "text", description: "Section heading title." },
    visibleCards: {
      control: { type: "number", min: 1, max: 6 },
      description: "Number of visible cards (responsive to viewport).",
    },
    autoplayInterval: {
      control: { type: "number", min: 1000, step: 500 },
      description: "Autoplay interval in milliseconds (variants 1 & 5 only).",
    },
    background: {
      control: "text",
      description:
        "Section background. Enter a CSS color (e.g. `#f5f0eb`) or an image URL (e.g. `https://cdn.example.com/bg.jpg`).",
    },
    titleColor: {
      control: "color",
      description:
        "Title + eyebrow text color. Defaults to #13213C. Set to #ffffff when using a dark background.",
    },
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof Carousel>;

export const AutoplayOverlay: Story = {
  name: "Autoplay Overlay",
  args: {
    variant: "autoplay-overlay",
    title: "Find Your Kind of Escape",
    eyebrow: "curated experiences",
    items: overlayItems,
    background: "#dfd7cf",
    titleColor: "#13213C",
  },
};

export const VariableWidth: Story = {
  name: "Variable Width with Arrows",
  args: {
    variant: "variable-width",
    title: "Stay Somewhere Extraordinary",
    items: variableWidthItems,
    eyebrow: "Places to Discover"
  },
};

export const BadgePriceOverlay: Story = {
  name: "Badge Price Overlay",
  args: {
    variant: "badge-price-overlay",
    title: "Featured Properties",
    items: badgePriceItems,
    background: "#13213C",
    titleColor: "#ffffff",
  },
};

export const WithSectionEyebrow: Story = {
  name: "With Section Eyebrow",
  args: {
    variant: "autoplay-overlay",
    title: "Find Your Kind of Escape",
    eyebrow: "curated experiences",
    items: overlayItemsWithoutEyebrow,
  },
};

export const WithoutSectionEyebrow: Story = {
  name: "Without Section Eyebrow",
  args: {
    variant: "autoplay-overlay",
    title: "Find Your Kind of Escape",
    items: overlayItemsWithoutEyebrow,
  },
};

export const ThreeItems: Story = {
  name: "Three Items",
  args: {
    variant: "autoplay-overlay",
    title: "Featured Stays",
    eyebrow: "curated experiences",
    items: overlayItems.slice(0, 3),
    background: "#e8e0d6",
  },
};

export const ThingsToDo: Story = {
  name: "Things To Do",
  args: {
    variant: "things-to-do",
    title: "Things To Do",
    eyebrow: "EXPLORE PHUKET",
    items: [
      {
        id: "td-1",
        title: "Phang Nga Bay",
        description: "Famous limestone cliffs",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
        tag: "Nature",
        rating: "4.9/5",
      },
      {
        id: "td-2",
        title: "Phi Phi Islands",
        description: "Crystal clear waters and white sand beaches",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        tag: "Island",
        rating: "4.8/5",
      },
      {
        id: "td-3",
        title: "Old Phuket Town",
        description: "Historic Sino-Portuguese architecture",
        imageUrl: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
        tag: "Culture",
        rating: "4.7/5",
      },
      {
        id: "td-4",
        title: "Big Buddha",
        description: "Iconic 45-metre marble statue",
        imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
        tag: "Landmark",
        rating: "4.6/5",
      },
    ],
  },
};

export const SingleItem: Story = {
  name: "Single Item",
  args: {
    variant: "variable-width",
    title: "Featured Stay",
    items: [variableWidthItems[0]],
  },
};

export const EmptyState: Story = {
  name: "Empty",
  args: {
    variant: "autoplay-overlay",
    title: "Featured Stays",
    items: [],
  },
};



