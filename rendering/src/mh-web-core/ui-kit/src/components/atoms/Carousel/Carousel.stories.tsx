import type { Meta, StoryObj } from "@storybook/react";

import { Carousel } from "./Carousel";
import { overlayItems, variableWidthItems, badgePriceItems } from "./mockData";

const meta = {
  title: "Atoms/Carousel",
  component: Carousel,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
## Overview

Carousel is a multi-card carousel component supporting four distinct variants. It uses Embla Carousel for smooth scrolling and loop behavior. Each variant serves a different content type and interaction pattern.

---

## Variants

### Discovery Carousel (\`variant="discovery-carousel"\`)
- Portrait fixed-width cards with text overlaid on images
- Default: autoplay mode (auto-scroll, no controls)
- Can be overridden with \`sliderMode\` prop
- Ideal for curated experiences, featured stays

### Destination Showcase (\`variant="destination-showcase"\`)
- Cards with mixed widths based on title length
- Default: arrows mode (left/right navigation)
- Can be overridden with \`sliderMode\` prop
- Ideal for place discovery, destination browsing

### Offers Showcase (\`variant="offers-showcase"\`)
- Same as discovery but with customizable badge label and price line
- Default: autoplay mode
- Can be overridden with \`sliderMode\` prop
- Ideal for featured properties, pricing promotions

### Activity Guide Carousel (\`variant="activity-guide-carousel"\`)
- Activity guide cards with image, tag, title, description, and rating
- Default: arrows mode
- Can be overridden with \`sliderMode\` prop
- Ideal for activities, experiences, POI discovery

---

## Slider Modes

The \`sliderMode\` prop controls the navigation UI. Each variant has a default mode, but it can be overridden.

| Mode | Behavior | Autoplay? | Interactive? |
|------|----------|-----------|-------------|
| \`"autoplay"\` | Auto-scroll, no controls | Yes | No |
| \`"dots"\` | Progress bar indicator, manual swipe | No | No (indicator only) |
| \`"arrows"\` | Arrow buttons ← → | No | Yes |

### Dots Indicator Visual
\`\`\`
━━━ · ·    (slide 1 — active bar)
· ━━━ ·    (slide 2)
· · ━━━    (slide 3)
\`\`\`

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`variant\` | \`"discovery-carousel" \\| "destination-showcase" \\| "offers-showcase" \\| "activity-guide-carousel"\` | — | **Required.** Carousel visual variant. |
| \`title\` | \`string\` | — | Section heading title. |
| \`eyebrow\` | \`string\` | — | Eyebrow text above section title. |
| \`items\` | \`CarouselItem[]\` | — | **Required.** Array of items to display. |
| \`visibleCards\` | \`number\` | Responsive | Number of visible cards (responsive to viewport). |
| \`autoplayInterval\` | \`number\` | \`3000\` | Autoplay interval in milliseconds (autoplay mode only). |
| \`background\` | \`string\` | — | Section background. CSS color or image URL. |
| \`titleColor\` | \`string\` | \`#13213C\` | Title + eyebrow text color. Defaults to white in dark mode. |
| \`sliderMode\` | \`"autoplay" \\| "dots" \\| "arrows"\` | Variant default | Navigation mode override. |
| \`ariaLabel\` | \`string\` | Falls back to \`title\` | Accessible label for the carousel region. |
| \`emptyStateText\` | \`string\` | \`"No items to display."\` | Text shown when items array is empty. |
| \`previousLabel\` | \`string\` | \`"Previous items"\` | Accessible label for the previous button. |
| \`nextLabel\` | \`string\` | \`"Next items"\` | Accessible label for the next button. |
| \`isDynamic\` | \`boolean\` | — | Placeholder flag for future BFF dynamic data integration. |
| \`mobileItemsPerView\` | \`number\` | \`1\` | Number of items visible on mobile. |
| \`onSlideChange\` | \`(index: number) => void\` | — | Fires when the visible slide index changes. |
| \`onItemClick\` | \`(item: CarouselItem, index: number) => void\` | — | Fires when an item is clicked. |
| \`onAutoplayPause\` | \`() => void\` | — | Fires when autoplay is paused. |
| \`onAutoplayResume\` | \`() => void\` | — | Fires when autoplay resumes. |
| \`showCounter\` | \`boolean\` | \`false\` | Show slide counter text (e.g. "1 / 4") next to arrow navigation. |

### CarouselItem

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| \`id\` | \`string\` | Yes | Unique identifier for the item. |
| \`title\` | \`string\` | Yes | Item title displayed prominently. |
| \`imageUrl\` | \`string\` | Yes | URL of the item image. |
| \`href\` | \`string\` | No | Link URL for the item. |
| \`eyebrow\` | \`string\` | No | Small text above title (overlay variants). |
| \`description\` | \`string\` | No | Body text (activity-guide-carousel variant). |
| \`tag\` | \`string\` | No | Category tag (activity-guide-carousel variant). |
| \`rating\` | \`string\` | No | Rating display (activity-guide-carousel variant). |
| \`badgeLabel\` | \`string\` | No | Badge text (offers-showcase variant). |
| \`price\` | \`number\` | No | Price value (offers-showcase variant). |
| \`priceLabelPrefix\` | \`string\` | \`"From"\` | Price prefix text. |
| \`priceLabelSuffix\` | \`string\` | \`"/ night"\` | Price suffix text. |
| \`currency\` | \`string\` | — | Currency code (e.g. "USD", "THB"). |

---

## Responsive Behavior

- **Desktop (≥640px)**: Shows multiple cards based on \`visibleCards\` prop
- **Mobile (<640px)**: Shows \`mobileItemsPerView\` cards (default 1)
- Card dimensions scale: mobile uses smaller widths/heights, desktop uses larger
- Font sizes adapt: card titles, descriptions, prices all scale down on mobile
- Section padding: \`px-4\` mobile → \`px-[48px]\` desktop

---

## Theming

Uses semantic Tailwind design tokens:
- Light mode: \`text-brand-1000\` for primary text
- Dark mode: \`dark:text-white\`, \`dark:bg-gray-neutral-800\`, etc.
- \`background\` prop accepts CSS colors or image URLs
- \`titleColor\` prop for custom title/eyebrow colors

---

## Accessibility

- \`aria-roledescription="carousel"\` on container
- Arrow buttons have ARIA labels and 44px minimum touch targets
- Arrow buttons disabled at scroll boundaries
- Autoplay pauses on pointer enter and focus
- Respects \`prefers-reduced-motion\` — disables autoplay
- Keyboard arrow keys navigate destination-showcase variant
- \`aria-live="polite"\` on slide counters

---

## Sitecore Integration

All content is passed via props — component is stateless with respect to business data. Sitecore wrapper parses:

| Sitecore Field | Maps To |
|----------------|---------|
| \`title\` | \`title\` |
| \`subTitle\` | \`eyebrow\` |
| \`children.results\` | \`items\` (mapped to CarouselItem[]) |
| \`params.isDynamic\` | \`isDynamic\` |
| \`params.mobileItemsPerView\` | \`mobileItemsPerView\` |

---

## Edge Cases

- **Empty items**: Renders \`emptyStateText\` in a centered container
- **Single item**: Works normally, scrolling disabled
- **Missing optional fields**: Sections gracefully hidden
- **Long titles**: Text truncation with ellipsis
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "discovery-carousel",
        "destination-showcase",
        "offers-showcase",
        "activity-guide-carousel",
      ],
      description: "Carousel visual variant.",
    },
    sliderMode: {
      control: "select",
      options: ["autoplay", "dots", "arrows"],
      description:
        "Navigation mode: autoplay (auto-scroll), dots (progress bar indicator), arrows (left/right buttons). Defaults based on variant.",
    },
    title: { control: "text", description: "Section heading title." },
    eyebrow: {
      control: "text",
      description: "Eyebrow text above section title.",
    },
    visibleCards: {
      control: { type: "number", min: 1, max: 6 },
      description: "Number of visible cards (responsive to viewport).",
    },
    autoplayInterval: {
      control: { type: "number", min: 1000, step: 500 },
      description:
        "Autoplay interval in milliseconds (autoplay variants only).",
    },
    background: {
      control: "text",
      description: "Section background. CSS color or image URL.",
    },
    titleColor: {
      control: "color",
      description:
        "Title + eyebrow text color. Defaults to #13213C in light, white in dark.",
    },
    ariaLabel: {
      control: "text",
      description:
        "Accessible label for the carousel region. Falls back to title.",
    },
    emptyStateText: {
      control: "text",
      description: "Text shown when items array is empty.",
    },
    previousLabel: {
      control: "text",
      description: "Accessible label for the previous button.",
    },
    nextLabel: {
      control: "text",
      description: "Accessible label for the next button.",
    },
    isDynamic: {
      control: "boolean",
      description: "Placeholder flag for future BFF dynamic data integration.",
    },
    showCounter: {
      control: "boolean",
      description:
        "Show slide counter text (e.g. '1 / 4') next to arrow navigation.",
    },
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof Carousel>;

export const DiscoveryCarousel: Story = {
  name: "Discovery Carousel",
  args: {
    variant: "discovery-carousel",
    title: "Find Your Kind of Escape",
    eyebrow: "curated experiences",
    items: overlayItems,
    background: "#ffffff",
    titleColor: "#13213C",
    sliderMode: "arrows",
    showCounter: false
  },
};

export const DestinationShowcase: Story = {
  name: "Destination Showcase",
  args: {
    variant: "destination-showcase",
    title: "Stay Somewhere Extraordinary",
    eyebrow: "Places to Discover",
    items: variableWidthItems,
  },
};

export const OffersShowcase: Story = {
  name: "Offers Showcase",
  args: {
    variant: "offers-showcase",
    title: "Featured Properties",
    items: badgePriceItems,
    background: "#13213C",
    titleColor: "#ffffff",
  },
};

export const ActivityGuideCarousel: Story = {
  name: "Activity Guide Carousel",
  args: {
    variant: "activity-guide-carousel",
    title: "Things To Do",
    eyebrow: "EXPLORE PHUKET",
    items: [
      {
        id: "td-1",
        title: "Phang Nga Bay",
        description: "Famous limestone cliffs",
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
        tag: "Nature",
        rating: "4.9/5",
      },
      {
        id: "td-2",
        title: "Phi Phi Islands",
        description: "Crystal clear waters and white sand beaches",
        imageUrl:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        tag: "Island",
        rating: "4.8/5",
      },
      {
        id: "td-3",
        title: "Old Phuket Town",
        description: "Historic Sino-Portuguese architecture",
        imageUrl:
          "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
        tag: "Culture",
        rating: "4.7/5",
      },
      {
        id: "td-4",
        title: "Big Buddha",
        description: "Iconic 45-metre marble statue",
        imageUrl:
          "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
        tag: "Landmark",
        rating: "4.6/5",
      },
    ],
  },
};

export const EmptyState: Story = {
  name: "Empty",
  args: {
    variant: "discovery-carousel",
    title: "Featured Stays",
    items: [],
  },
};

export const DiscoveryWithDots: Story = {
  name: "Discovery — Dots Mode",
  args: {
    variant: "discovery-carousel",
    sliderMode: "dots",
    title: "Find Your Kind of Escape",
    eyebrow: "curated experiences",
    items: overlayItems,
    background: "#dfd7cf",
    titleColor: "#13213C",
  },
};

export const DiscoveryWithArrows: Story = {
  name: "Discovery — Arrows Mode",
  args: {
    variant: "discovery-carousel",
    sliderMode: "arrows",
    title: "Find Your Kind of Escape",
    eyebrow: "curated experiences",
    items: overlayItems,
    background: "#dfd7cf",
    titleColor: "#13213C",
  },
};

export const DestinationWithDots: Story = {
  name: "Destination — Dots Mode",
  args: {
    variant: "destination-showcase",
    sliderMode: "dots",
    title: "Stay Somewhere Extraordinary",
    eyebrow: "Places to Discover",
    items: variableWidthItems,
  },
};

export const OffersWithDots: Story = {
  name: "Offers — Dots Mode",
  args: {
    variant: "offers-showcase",
    sliderMode: "arrows",
    title: "Featured Properties",
    items: badgePriceItems,
    background: "#FFFFFF",
    titleColor: "#13213C",
  },
};

export const DestinationWithCounter: Story = {
  name: "Destination — With Counter",
  args: {
    variant: "destination-showcase",
    sliderMode: "arrows",
    showCounter: true,
    title: "Stay Somewhere Extraordinary",
    eyebrow: "Places to Discover",
    items: variableWidthItems,
  },
};
