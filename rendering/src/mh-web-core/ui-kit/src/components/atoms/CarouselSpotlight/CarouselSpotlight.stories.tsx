import type { Meta, StoryObj } from "@storybook/react";

import { CarouselSpotlight } from "./CarouselSpotlight";
import { splitItems, splitItemsWithSubtitle, spotlightItems } from "./mockData";

const meta = {
  title: "Atoms/CarouselSpotlight",
  component: CarouselSpotlight,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Single-item carousel supporting two layouts:\n\n" +
          '- **split** (`layout="split"`, Variant 2): Two-column layout — image on the left, text column on the right with navigation (arrows + counter) at the bottom. One item at a time.\n' +
          "  - Left/right ratio configurable via `leftRatio` prop (1-100, default 50).\n" +
          "  - Optional `backgroundImage` covers the entire section with a dark overlay.\n" +
          "  - Item `subtitle` renders as eyebrow above the heading in split layout.\n" +
          '  - Item `ctaLabel` controls the CTA button text (default "discover more").\n' +
          "  - Outer wrapper (`max-w-[1344px] mx-auto`) prevents content from shrinking when image resizes.\n" +
          '- **spotlight** (`layout="spotlight"`, Variant 4): Multiple cards visible at once with the center card spotlighted (image expands downward, full content visible). Arrows shift which card is centered. Optional header with eyebrow, title, and link.\n\n' +
          "**Sitecore Integration:** Stateless with respect to business data. All content passed via props.\n\n" +
          '**Accessibility:** `aria-roledescription="carousel"` on container. Arrow buttons have ARIA labels. Counter uses `aria-live="polite"`. Keyboard arrow keys navigate spotlight layout.',
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["split", "spotlight"],
      description: "Visual layout variant.",
    },
    eyebrow: {
      control: "text",
      description: "Eyebrow text above section title (spotlight only).",
    },
    sectionTitle: {
      control: "text",
      description: "Section heading title (spotlight only).",
    },
    sectionLink: {
      control: "object",
      description: "Optional link with label and href (spotlight only).",
    },
    backgroundImage: {
      control: "text",
      description: "Background image URL covering the entire split section.",
    },
    leftRatio: {
      control: { type: "number", min: 1, max: 100, step: 5 },
      description: "Left (image) section width percentage (1-100, split only). Default 50.",
    },
  },
} satisfies Meta<typeof CarouselSpotlight>;

export default meta;
type Story = StoryObj<typeof CarouselSpotlight>;

export const SplitDefault: Story = {
  name: "Split — Default (50:50)",
  args: {
    layout: "split",
    items: splitItems,
    eyebrow: "Limited Offer"
  },
};

export const SplitSingleItem: Story = {
  name: "Split — Single Item",
  args: {
    layout: "split",
    items: [splitItems[0]],
  },
};

export const SplitWithSubtitle: Story = {
  name: "Split — With Subtitle Eyebrow",
  args: {
    layout: "split",
    items: splitItemsWithSubtitle,
  },
};

export const SplitWithBackgroundImage: Story = {
  name: "Split — With Background Image",
  args: {
    layout: "split",
    items: splitItemsWithSubtitle,
    backgroundImage:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&h=800&fit=crop",
  },
};

export const SplitWithBackgroundLeft40: Story = {
  name: "Split — Background + Image 40%",
  args: {
    layout: "split",
    items: splitItemsWithSubtitle,
    backgroundImage:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&h=800&fit=crop",
    leftRatio: 40,
  },
};

export const SplitCustomImageSize: Story = {
  name: "Split — Custom Image Aspect Ratio 4:5",
  args: {
    layout: "split",

    items: [
      {
        id: "4",
        title: "City",
        subtitle: "Limited time offer",
        imageUrl:
          "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=666&h=888&fit=crop",
        imageWidth: 200,
        imageHeight: 200,
        descriptionHeading: "NH Hotels",
        descriptionSubtext:
          "Experience the vibrant energy of metropolitan luxury in the heart of the world's greatest cities.",
        href: "#",
        ctaLabel: "book now",
      },
    ],

    leftRatio: 50,
    backgroundImage:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&h=800&fit=crop",
  },
};

export const SplitBackgroundCustomRatio: Story = {
  name: "Split — Background + Custom Ratio 70:30",
  args: {
    layout: "split",
    items: splitItemsWithSubtitle,
    backgroundImage:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&h=800&fit=crop",
    leftRatio: 70,
  },
};

export const SpotlightDefault: Story = {
  name: "Spotlight — with Header and Link",
  args: {
    layout: "spotlight",
    items: spotlightItems,
    eyebrow: "Dining",
    sectionTitle: "Unforgettable Feasts Await",
    sectionLink: { label: "View all restaurants", href: "#" },
  },
};

export const SpotlightMultipleItems: Story = {
  name: "Spotlight — Multiple Items",
  args: {
    layout: "spotlight",
    items: spotlightItems,
  },
};

export const SpotlightThreeItems: Story = {
  name: "Spotlight — Three Items",
  args: {
    layout: "spotlight",
    items: spotlightItems.slice(0, 3),
  },
};

export const EmptyState: Story = {
  name: "Empty",
  args: {
    layout: "split",
    items: [],
  },
};
