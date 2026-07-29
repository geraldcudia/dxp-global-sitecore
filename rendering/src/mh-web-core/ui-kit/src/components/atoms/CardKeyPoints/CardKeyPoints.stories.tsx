import type { Meta, StoryObj } from "@storybook/react";
import { CardKeyPoints } from "./CardKeyPoints";

const meta: Meta<typeof CardKeyPoints> = {
  title: "Atoms/CardKeyPoints",
  component: CardKeyPoints,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    columns: {
      control: "object",
      description: "Array of exactly 3 high-fidelity column models. Supported column types are 'text' (campaign header column), 'keypoints' (numbered list), and 'image' (portrait frame).",
      table: {
        type: { summary: "CardKeyPointColumn[]" },
        category: "Content",
      },
    },
    theme: {
      control: { type: "select" },
      options: ["dark", "light"],
      description: "Theme variant: 'dark' (navy blue background with white/light text and white button) or 'light' (white background with navy text and navy button).",
      table: {
        type: { summary: "'dark' | 'light'" },
        defaultValue: { summary: "'dark'" },
        category: "Layout",
      },
    },
    className: {
      control: "text",
      description: "Optional custom CSS styles to append to the outer layout container.",
      table: {
        type: { summary: "string" },
        category: "Layout",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardKeyPoints>;

export const DefaultDark: Story = {
  args: {
    theme: "dark",
    columns: [
      {
        id: "col-1",
        type: "text",
        eyebrow: "minor discovery",
        title: "More Ways To \nBe Rewarded",
        description: "Join Minor DISCOVERY for exclusive member rates, upgrades and rewarding stays worldwide.",
      },
      {
        id: "col-2",
        type: "keypoints",
        keypoints: [
          {
            number: "01",
            title: "EXTRA 10% OFF",
            description: "Instant savings on each booking worldwide.",
          },
          {
            number: "02",
            title: "room upgrades",
            description: "Subject to availability for Elite Tier members.",
          },
          {
            number: "03",
            title: "LATE CHECK-OUT (4:00 PM)",
            description: "Stay a little longer and leave at your own pace.",
          },
        ],
        buttonLabel: "Join now",
        buttonHref: "#join",
      },
      {
        id: "col-3",
        type: "image",
        imageSrc: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=600&auto=format&fit=crop",
        imageAlt: "Luxury Resort Portrait",
      },
    ],
  },
};

export const DefaultLight: Story = {
  args: {
    theme: "light",
    columns: [
      {
        id: "col-1",
        type: "text",
        eyebrow: "minor discovery",
        title: "More Ways To \nBe Rewarded",
        description: "Join Minor DISCOVERY for exclusive member rates, upgrades and rewarding stays worldwide.",
      },
      {
        id: "col-2",
        type: "keypoints",
        keypoints: [
          {
            number: "01",
            title: "EXTRA 10% OFF",
            description: "Instant savings on each booking worldwide.",
          },
          {
            number: "02",
            title: "room upgrades",
            description: "Subject to availability for Elite Tier members.",
          },
          {
            number: "03",
            title: "LATE CHECK-OUT (4:00 PM)",
            description: "Stay a little longer and leave at your own pace.",
          },
        ],
        buttonLabel: "Join now",
        buttonHref: "#join",
      },
      {
        id: "col-3",
        type: "image",
        imageSrc: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=600&auto=format&fit=crop",
        imageAlt: "Luxury Resort Portrait",
      },
    ],
  },
};

export const AllTextLight: Story = {
  args: {
    theme: "light",
    columns: [
      {
        id: "text-col-1",
        type: "text",
        eyebrow: "Edition 1",
        title: "Coastal Hideaways",
        description: "Enchanting coastal hideaways that combine local architectural accents with unparalleled design-first modern luxury.",
      },
      {
        id: "text-col-2",
        type: "text",
        eyebrow: "Edition 2",
        title: "Cosmopolitan Retreats",
        description: "Bustling cosmopolitan retreats nestled deep within primary international luxury and business corridors.",
      },
      {
        id: "text-col-3",
        type: "text",
        eyebrow: "Edition 3",
        title: "Heritage Sanctuaries",
        description: "Historical heritage sanctuaries where timeless design aesthetics meet modern, shape-aware service elements.",
      },
    ],
  },
};

export const EmptyImageColumnDark: Story = {
  args: {
    theme: "dark",
    columns: [
      {
        id: "col-1",
        type: "text",
        eyebrow: "minimal layout",
        title: "No Image Column",
        description: "The rightmost column in this story is of type 'image' but has an empty imageSrc parameter. It will render as a clean space on desktop and remain hidden on mobile.",
      },
      {
        id: "col-2",
        type: "text",
        eyebrow: "design drops",
        title: "Perfect Balance",
        description: "This layout demonstrates how the component behaves without any images, retaining exact layout bounds.",
      },
      {
        id: "col-3",
        type: "image",
        imageSrc: "", // Intentionally empty
        imageAlt: "Should render nothing",
      },
    ],
  },
};
