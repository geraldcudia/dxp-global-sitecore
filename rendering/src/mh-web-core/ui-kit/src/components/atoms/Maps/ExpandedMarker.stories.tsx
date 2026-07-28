import type { Meta, StoryObj } from "@storybook/react";

import { ExpandedMarker } from "./ExpandedMarker";

const meta = {
  title: "Atoms/Maps/ExpandedMarker",
  component: ExpandedMarker,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Expanded map marker tooltip card showing hotel images, name, rate, rating badge, and a 'View Room Rate' action link.\n\n" +
          "Appears anchored above the marker coordinate when a compact marker is clicked. " +
          "Dismissed by clicking outside the card. No close button.\n\n" +
          "**Sitecore Integration:** Receives marker data and `onViewRoomRate` callback via props. " +
          "Does not perform routing itself.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    onViewRoomRate: { action: "viewRoomRate" },
    onOutsideClick: { action: "outsideClick" },
  },
} satisfies Meta<typeof ExpandedMarker>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultLabels = {
  perNightLabel: "/ night",
  viewRoomRateLabel: "View room rate",
  noImageAvailableLabel: "No image available",
  previousImageLabel: "Previous image",
  nextImageLabel: "Next image",
};

const baseMarker = {
  id: "1",
  latitude: 13.7563,
  longitude: 100.5018,
  variant: "compact" as const,
  rate: "12,500",
  price: "12,500",
  currencyCode: "THB",
};

export const Default: Story = {
  name: "Default (1 image, no badge)",
  args: {
    marker: {
      ...baseMarker,
      hotelName: "Anantara Siam Bangkok Hotel",
      images: [
        {
          id: "img-1",
          url: "https://picsum.photos/seed/anantara1/400/240",
          alt: "Hotel lobby",
        },
      ],
    },
    ...defaultLabels,
  },
};

export const MultipleImages: Story = {
  name: "Multiple images (carousel)",
  args: {
    marker: {
      ...baseMarker,
      hotelName: "Anantara Siam Bangkok Hotel",
      images: [
        {
          id: "img-1",
          url: "https://picsum.photos/seed/anantara1/400/240",
          alt: "Hotel lobby",
        },
        {
          id: "img-2",
          url: "https://picsum.photos/seed/anantara2/400/240",
          alt: "Swimming pool",
        },
        {
          id: "img-3",
          url: "https://picsum.photos/seed/anantara3/400/240",
          alt: "Restaurant",
        },
      ],
    },
    ...defaultLabels,
  },
};

export const WithRatingBadge: Story = {
  name: "With rating badge",
  args: {
    marker: {
      ...baseMarker,
      rate: "6,800",
      price: "6,800",
      hotelName: "Avani Riverside Bangkok Hotel",
      rating: "4.8",
      tripadvisorReviewScore: 4.8,
      images: [
        {
          id: "img-1",
          url: "https://picsum.photos/seed/avani1/400/240",
          alt: "Hotel exterior",
        },
        {
          id: "img-2",
          url: "https://picsum.photos/seed/avani2/400/240",
          alt: "Hotel room",
        },
      ],
    },
    ...defaultLabels,
  },
};

export const LongHotelName: Story = {
  name: "Long hotel name (truncation)",
  args: {
    marker: {
      ...baseMarker,
      hotelName:
        "The Most Luxurious Anantara Siam Bangkok Hotel & Resort, Thailand",
      rating: "4.8",
      tripadvisorReviewScore: 4.8,
      images: [
        {
          id: "img-1",
          url: "https://picsum.photos/seed/long/400/240",
          alt: "Hotel view",
        },
      ],
    },
    ...defaultLabels,
  },
};

export const MissingImages: Story = {
  name: "Missing images (fallback)",
  args: {
    marker: {
      ...baseMarker,
      hotelName: "Tivoli Bangkok Hotel",
      images: [],
    },
    ...defaultLabels,
  },
};

export const MissingHotelName: Story = {
  name: "Missing hotel name (fallback)",
  args: {
    marker: {
      ...baseMarker,
      images: [
        {
          id: "img-1",
          url: "https://picsum.photos/seed/nameless/400/240",
          alt: "Hotel view",
        },
      ],
    },
    ...defaultLabels,
  },
};
