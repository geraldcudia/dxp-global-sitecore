import type { Meta, StoryObj } from "@storybook/react";

import { PropertyDetailSummary } from "./property-detail-summary";
import { mockPropertyDetailSummaryFields } from "./property-detail-summary.mock";

const PropertyDetailSummaryStoryFrame = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <div className="w-full max-w-[1440px] border border-gray-100 bg-white shadow-sm">
    {children}
  </div>
);

const renderInFrame = (args: Record<string, unknown>) => (
  <PropertyDetailSummaryStoryFrame>
    <PropertyDetailSummary {...(args as React.ComponentProps<typeof PropertyDetailSummary>)} />
  </PropertyDetailSummaryStoryFrame>
);

const meta = {
  title: "Atoms/PropertyDetailSummary",
  component: PropertyDetailSummary,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Displays a property hero image slider with hotel name/stars overlay, followed by a two-column summary: location + rating on the left, amenities + description + expandable Features/Policies on the right. " +
          "Includes an All Amenities modal. Stateless, Sitecore-driven, uses DynamicIcon for all icons.\n\n" +
          "**Hero Slider:** Multi-image Embla Carousel at the top (reuses Hero's slider pattern). Overlay shows hotel logo, name (H1), and star rating. Bottom-left has photo-library and 360-view triggers; bottom-right has share trigger. " +
          "Single image shows no slider controls.\n\n" +
          "**Expand/Collapse:** Default collapsed. 'READ MORE' reveals Features + Policies. 'READ LESS' hides them. Internal UI state.\n\n" +
          "**All Amenities Modal:** Triggered by 'ALL AMENITIES' button. Shows top 4 amenities, separator, then more amenities in a 4-column grid.\n\n" +
          "**Sitecore Integration:** Expects FieldLike<string> props. A Sitecore rendering wrapper should resolve Field values to strings before passing them in.\n\n" +
          "**Accessibility:** Hero slider is keyboard navigable. Hotel name renders as <h1>. Icon-only buttons have aria-labels. READ MORE/LESS has aria-expanded.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["horizontal", "vertical"],
      description:
        "Layout variant: horizontal (stacked hero + content) or vertical (side-by-side)",
    },
    onLocationClick: { action: "locationClicked" },
    onPhotoLibraryClick: { action: "photoLibraryClicked" },
    onView360Click: { action: "view360Clicked" },
    onShareClick: { action: "shareClicked" },
  },
} satisfies Meta<typeof PropertyDetailSummary>;

export default meta;
type Story = StoryObj<typeof PropertyDetailSummary>;

export const HorizontalDefault: Story = {
  name: "Horizontal — Default",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "horizontal",

    heroImages: [{
      "src": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",

      "alt": {
        "value": "Hotel exterior at sunset"
      }
    }, {
      "src": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",

      "alt": {
        "value": "Pool overlooking the ocean"
      }
    }, {
      "src": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",

      "alt": {
        "value": "Deluxe room interior"
      }
    }]
  },
};

export const HorizontalExpanded: Story = {
  name: "Horizontal — Expanded",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "horizontal",
  },
  play: async ({ canvasElement }) => {
    const readMore = canvasElement.querySelector("button");
    if (readMore) readMore.click();
  },
};

export const SingleHeroImage: Story = {
  name: "Single Hero Image",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    heroImages: [{
      "src": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",

      "alt": {
        "value": "Hotel exterior at sunset"
      }
    }],
  },
};

export const NoHeroImages: Story = {
  name: "No Hero Images",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    heroImages: [],
  },
};

export const LongHotelName: Story = {
  name: "Long Hotel Name",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    fields: {
      ...mockPropertyDetailSummaryFields.fields,
      hero: {
        ...mockPropertyDetailSummaryFields.fields.hero,
        hotelName: {
          value:
            "The Extraordinarily Long and Magnificent Resort & Spa International Hotel",
        },
      },
    },
  },
};

export const NoRating: Story = {
  name: "No Rating",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    fields: {
      ...mockPropertyDetailSummaryFields.fields,
      rating: undefined,
    },
  },
};

export const NoAmenities: Story = {
  name: "No Amenities",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    amenities: [],
  },
};

export const MoreThanFourAmenities: Story = {
  name: "More Than 4 Amenities",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    amenities: [{
      "icon": "beach",

      "label": {
        "value": "Beachfront"
      }
    }, {
      "icon": "wifi",

      "label": {
        "value": "Free WiFi"
      }
    }, {
      "icon": "parking",

      "label": {
        "value": "Free Parking"
      }
    }, {
      "icon": "restaurant",

      "label": {
        "value": "On-site Restaurant"
      }
    }, {
      "icon": "pool",
      "label": "Swimming Pool"
    }, {
      "icon": "gym",
      "label": "Fitness Center"
    }, {
      "icon": "spa-lotus",
      "label": "Spa"
    }],
  },
};

export const AllAmenitiesModal: Story = {
  name: "All Amenities Modal",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
  },
};

export const AllAmenitiesModalTopOnly: Story = {
  name: "All Amenities Modal (Top Only)",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    moreAmenities: [],
  },
};

export const AllAmenitiesModalManyMore: Story = {
  name: "All Amenities Modal (Many More)",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    moreAmenities: [
      { icon: "pool", label: "Pool" },
      { icon: "gym", label: "Gym" },
      { icon: "spa", label: "Spa" },
      { icon: "concierge", label: "Concierge" },
      { icon: "laundry", label: "Laundry" },
      { icon: "valet-service", label: "Valet Service" },
      { icon: "meeting-room", label: "Meeting Room" },
      { icon: "room-service", label: "Room Service" },
      { icon: "bar", label: "Bar" },
      { icon: "airport-transfer", label: "Airport Transfer" },
    ],
  },
};

export const LongDescription: Story = {
  name: "Long Description",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    fields: {
      ...mockPropertyDetailSummaryFields.fields,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(30),
    },
  },
};

export const PartialExpandedData: Story = {
  name: "Partial Expanded (no features)",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    features: [],
  },
};

export const NoDescriptionNoExpandable: Story = {
  name: "No Description, Nothing to Expand",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    fields: {
      ...mockPropertyDetailSummaryFields.fields,
      description: "",
    },
    features: [],
    policies: {
      checkInTime: "",
      checkOutTime: "",
    },
  },
};

export const NoStarRating: Story = {
  name: "No Star Rating",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    hotelStarRating: undefined,
  },
};

/* ── Vertical layout variants ────────────────────────────── */

export const VerticalDefault: Story = {
  name: "Vertical — Default",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "vertical",
    heroImages: [
      {
        src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
        alt: { value: "Hotel exterior at sunset" },
      },
      {
        src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
        alt: { value: "Pool overlooking the ocean" },
      },
    ],
  },
};

export const VerticalSingleHeroImage: Story = {
  name: "Vertical — Single Hero Image",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "vertical",
    heroImages: [
      {
        src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
        alt: { value: "Hotel exterior at sunset" },
      },
    ],
  },
};

export const VerticalNoRating: Story = {
  name: "Vertical — No Rating",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "vertical",
    fields: {
      ...mockPropertyDetailSummaryFields.fields,
      rating: undefined,
    },
  },
};

export const VerticalLongDescription: Story = {
  name: "Vertical — Long Description",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "vertical",
    heroImages: [
      {
        src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
        alt: { value: "Hotel exterior at sunset" },
      },
    ],
    fields: {
      ...mockPropertyDetailSummaryFields.fields,
      description:
        "Perched on the pristine shores of Koh Yao Yai, one of Thailand's last unspoiled islands, this all-villa sanctuary offers an intimate escape into nature. Surrounded by emerald limestone cliffs, turquoise waters, and lush jungle. " +
        "Experience world-class dining, rejuvenating spa treatments, and unforgettable sunsets from your private villa terrace.",
    },
  },
};
