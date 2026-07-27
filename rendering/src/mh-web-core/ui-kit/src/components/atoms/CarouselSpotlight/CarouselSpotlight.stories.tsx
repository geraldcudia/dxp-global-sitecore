import type { Meta, StoryObj } from "@storybook/react";

import { CarouselSpotlight } from "./CarouselSpotlight";
import { splitItemsWithSubtitle, spotlightItems } from "./mockData";

const meta = {
  title: "Atoms/CarouselSpotlight",
  component: CarouselSpotlight,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
## Overview

CarouselSpotlight is a single-item carousel component supporting two distinct layouts: **primary** and **secondary**. It is designed for showcasing featured content such as resort promotions, dining experiences, or limited-time offers.

- **Primary layout**: Two-column design — image on the left, text content on the right with navigation arrows and optional counter at the bottom. One item displayed at a time. Stacks vertically on mobile.
- **Secondary layout**: Multiple cards visible simultaneously with the center card enlarged (image expands, full content visible). Navigation arrows shift which card is centered. Optional header with eyebrow, title, and link.

---

## Variants

### Primary (\`layout="primary"\`)
- Two-column layout: image (left) + text content (right)
- Left/right ratio configurable via \`leftRatio\` prop (1-100, default 50)
- Optional \`backgroundImage\` covers entire section with dark overlay
- Item \`subtitle\` renders as eyebrow above heading
- Item \`ctaLabel\` controls CTA button text (default "discover more")
- Mobile: stacks vertically (image top, text bottom)

### Secondary (\`layout="secondary"\`)
- Multiple cards visible, center card enlarged
- Image expands downward when active (configurable heights)
- Optional header with eyebrow, title, and section link
- Mobile: shows single card

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`layout\` | \`"primary" \\| "secondary"\` | — | **Required.** Layout variant. |
| \`items\` | \`CarouselSpotlightItem[]\` | — | **Required.** Array of items to display. |
| \`eyebrow\` | \`string\` | — | Eyebrow text above section title (secondary only). |
| \`sectionTitle\` | \`string\` | — | Section heading title (secondary only). |
| \`sectionLink\` | \`{ label: string; href: string }\` | — | Optional link with label and href (secondary only). |
| \`className\` | \`string\` | — | Additional CSS classes for the container. |
| \`backgroundImage\` | \`string\` | — | Background image URL covering entire primary section (primary only). |
| \`leftRatio\` | \`number\` | \`50\` | Left (image) section width percentage 1-100 (primary only). |
| \`primaryAriaLabel\` | \`string\` | \`"Property showcase"\` | Accessible label for primary layout carousel region. |
| \`secondaryAriaLabel\` | \`string\` | Falls back to \`sectionTitle\` | Accessible label for secondary layout carousel region. |
| \`emptyStateText\` | \`string\` | \`"No items to display."\` | Text shown when items array is empty. |
| \`previousLabel\` | \`string\` | \`"Previous item"\` | Accessible label for the previous button. |
| \`nextLabel\` | \`string\` | \`"Next item"\` | Accessible label for the next button. |
| \`defaultCtaLabel\` | \`string\` | \`"discover more"\` | Default CTA label when item has no \`ctaLabel\`. |
| \`exploreMoreLabel\` | \`string\` | \`"Explore more"\` | CTA label for spotlight active card. |
| \`showCounter\` | \`boolean\` | \`true\` | Show/hide the slide counter (e.g. "1 / 5"). |
| \`viewAllOffersLabel\` | \`string\` | — | Label for "View All Offers" button below navigation (primary only). |
| \`viewAllOffersHref\` | \`string\` | — | URL for "View All Offers" button (primary only). |
| \`isDynamic\` | \`boolean\` | — | Placeholder flag for future BFF dynamic data integration. |
| \`onSlideChange\` | \`(index: number) => void\` | — | Fires when the visible slide index changes. |
| \`onItemClick\` | \`(item: CarouselSpotlightItem, index: number) => void\` | — | Fires when a spotlight item is clicked. |

### CarouselSpotlightItem

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| \`id\` | \`string\` | Yes | Unique identifier for the item. |
| \`title\` | \`string\` | Yes | Item title displayed prominently. |
| \`imageUrl\` | \`string\` | Yes | URL of the item image. If empty, image container is hidden. |
| \`href\` | \`string\` | No | Link URL for the item. |
| \`imageWidth\` | \`number\` | No | Custom image width in pixels. |
| \`imageHeight\` | \`number\` | No | Custom image height in pixels. |
| \`descriptionHeading\` | \`string\` | No | Bold heading in split layout text area. |
| \`descriptionSubtext\` | \`string\` | No | Body text in split layout text area. |
| \`ctaLabel\` | \`string\` | No | Custom CTA text (default "discover more"). |
| \`subtitle\` | \`string\` | No | Subtitle/eyebrow text above title. |
| \`description\` | \`string\` | No | Description text (secondary only, visible when active). |

---

## Responsive Behavior

### Primary Layout
- **Desktop (≥640px)**: Two-column layout, image left + text right
- **Mobile (<640px)**: Single column, image top + text bottom
- Image dimensions adapt: mobile uses smaller defaults, desktop uses larger

### Secondary Layout
- **Desktop (≥640px)**: Multiple cards visible, center card expanded
- **Mobile (<640px)**: Single card visible, reduced image height

---

## Theming

Uses semantic Tailwind design tokens:
- Light mode: \`text-base-brand\` for primary text
- Dark mode: \`dark:text-white\`, \`dark:bg-gray-neutral-800\`, etc.
- Title color defaults to navy in light, white in dark
- \`titleColor\` prop available as override

---

## Accessibility

- \`aria-roledescription="carousel"\` on container
- Arrow buttons have ARIA labels and 44px minimum touch targets
- Counter uses \`aria-live="polite"\` for screen reader announcements
- Respects \`prefers-reduced-motion\` — disables autoplay and transitions
- Keyboard navigation supported for arrow buttons
- Secondary cards have \`role="group"\` and \`aria-roledescription="slide"\`

---

## Sitecore Integration

All content is passed via props — component is stateless with respect to business data. Sitecore wrapper parses:

| Sitecore Field | Maps To |
|----------------|---------|
| \`title\` | \`sectionTitle\` |
| \`subTitle\` | \`eyebrow\` |
| \`CTALink\` | \`sectionLink\` |
| \`backgroundImage\` | \`backgroundImage\` |
| \`PrimaryAriaLabel\` | \`primaryAriaLabel\` |
| \`SecondaryAriaLabel\` | \`secondaryAriaLabel\` |
| \`EmptyStateText\` | \`emptyStateText\` |
| \`PreviousLabel\` | \`previousLabel\` |
| \`NextLabel\` | \`nextLabel\` |
| \`DefaultCtaLabel\` | \`defaultCtaLabel\` |
| \`ExploreMoreLabel\` | \`exploreMoreLabel\` |
| \`ViewAllOffersLabel\` | \`viewAllOffersLabel\` |
| \`ViewAllOffersLink\` | \`viewAllOffersHref\` |
| \`params.isDynamic\` | \`isDynamic\` |
| \`params.leftRatio\` | \`leftRatio\` |
| \`params.showCounter\` | \`showCounter\` |

---

## Edge Cases

- **Empty items**: Renders \`emptyStateText\` in a centered container
- **Missing imageUrl**: Image container is hidden (no grey placeholder)
- **Single item**: Works normally, navigation disabled
- **Missing subtitle/CTA**: Sections gracefully hidden
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["primary", "secondary"],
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
      description:
        "Background image URL covering the entire split section (split only).",
    },
    leftRatio: {
      control: { type: "number", min: 1, max: 100, step: 5 },
      description:
        "Left (image) section width percentage 1-100 (split only). Default 50.",
    },
    showCounter: {
      control: "boolean",
      description: "Show/hide the slide counter (e.g. '1 / 5'). Default true.",
    },
    viewAllOffersLabel: {
      control: "text",
      description:
        "Label for 'View All Offers' button below navigation (split only).",
    },
    viewAllOffersHref: {
      control: "text",
      description: "URL for 'View All Offers' button (split only).",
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
    defaultCtaLabel: {
      control: "text",
      description: "Default CTA label when item has no ctaLabel.",
    },
    exploreMoreLabel: {
      control: "text",
      description: "CTA label for spotlight active card.",
    },
    isDynamic: {
      control: "boolean",
      description: "Placeholder flag for future BFF dynamic data integration.",
    },
  },
} satisfies Meta<typeof CarouselSpotlight>;

export default meta;
type Story = StoryObj<typeof CarouselSpotlight>;

export const PrimaryDefault: Story = {
  name: "Primary Default",
  args: {
    layout: "primary",
    items: splitItemsWithSubtitle,
    eyebrow: "Limited Offer",
  },
};

export const PrimaryWithBackground: Story = {
  name: "Primary With Background",
  args: {
    layout: "primary",

    items: [
      {
        id: "1",
        title: "Sea",
        imageUrl: "",
        subtitle: "Limited time offer",
        descriptionHeading: "Maldives Summer Escape",
        descriptionSubtext:
          "Enjoy up to 30% savings on extended stays, including daily breakfast and seaplane transfers for two. Rediscover paradise.",
        href: "#",
        ctaLabel: "view offer",
      },
      {
        id: "2",
        title: "Mountain",
        imageUrl: "",
        subtitle: "Exclusive deal",
        descriptionHeading: "Alpine Winter Retreat",
        descriptionSubtext:
          "Experience world-class skiing and cozy mountain lodge living with our all-inclusive winter package.",
        href: "#",
        ctaLabel: "view offer",
      },
      {
        id: "3",
        title: "Desert",
        imageUrl:
          "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=666&h=888&fit=crop",
        subtitle: "Last chance",
        descriptionHeading: "Desert Overnight Safari",
        descriptionSubtext:
          "Discover the magic of the desert with exclusive access to natural wonders and luxurious glamping accommodations.",
        href: "#",
        ctaLabel: "reserve now",
      },
    ],

    backgroundImage:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&h=800&fit=crop",

    viewAllOffersLabel: "VIEW ALL OFFERS",
    viewAllOffersHref: "#",
  },
};

export const SecondaryDefault: Story = {
  name: "Secondary",
  args: {
    layout: "secondary",

    items: [
      {
        id: "1",
        title: "The Delaunay",
        imageUrl:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=660&h=440&fit=crop",
        subtitle: "The Wolseley hotels",
        description:
          "Experience exquisite overwater dining at Sea in Anantara Kihavah, where stunning ocean views meet gourmet cuisine.",
        href: "#",
      },
      {
        id: "2",
        title: "Seen Rooftop",
        imageUrl:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=660&h=440&fit=crop",
        subtitle: "avani+ riverside",
        description:
          "Signature cocktails, vibrant flavours and panoramic views above the Andaman Sea.",
        href: "#",
      },
      {
        id: "3",
        title: "Azure Beach",
        imageUrl:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=660&h=440&fit=crop",
        subtitle: "Anantara resorts",
        description:
          "Dine with your toes in the sand at our beachfront restaurant featuring fresh seafood and tropical flavors.",
        href: "#",
      },
      {
        id: "4",
        title: "Sky Bar",
        imageUrl:
          "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=660&h=440&fit=crop",
        subtitle: "NH Collection",
        description:
          "Elevated cocktails and breathtaking panoramas at the highest rooftop bar in the city.",
        href: "#",
      },
      {
        id: "5",
        title: "Garden Terrace",
        imageUrl:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=660&h=440&fit=crop",
        subtitle: "Anantara resorts",
        description:
          "Al fresco dining surrounded by lush tropical gardens and the soothing sounds of nature.",
        href: "#",
      },
    ],

    eyebrow: "Dining",
    sectionTitle: "Unforgettable Feasts Await",
    sectionLink: { label: "View all restaurants", href: "#" },
    exploreMoreLabel: "Explore More",
  },
};

export const SecondaryNoHeader: Story = {
  name: "Secondary Without Header",
  args: {
    layout: "secondary",
    items: spotlightItems,
    exploreMoreLabel: "Explore More",
    viewAllOffersLabel: "VIEW ALL OFFERS",
    viewAllOffersHref: "#",
  },
};

export const EmptyState: Story = {
  name: "Empty",
  args: {
    layout: "primary",
    items: [],
  },
};

export const PrimaryWithViewAllOffers: Story = {
  name: "Primary — With View All Offers",
  args: {
    layout: "primary",
    items: splitItemsWithSubtitle,
    viewAllOffersLabel: "View All Offers",
    viewAllOffersHref: "#offers",
  },
};
