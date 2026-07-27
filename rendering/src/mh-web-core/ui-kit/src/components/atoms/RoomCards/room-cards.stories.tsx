import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { useState } from "react";

import { RoomCards } from "./room-cards";
import { RoomDetail } from "../RoomDetail/room-detail";
import { RoomRate, type RateCardData } from "../RoomRate/room-rate";

const primaryImages = [
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
];

const meta = {
  title: "Atoms/RoomCards",
  component: RoomCards,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Room Cards component for displaying room options on property detail pages. Features an image gallery with navigation, room highlights with icons, facility tags, pricing, and CTA links for viewing details and all rates.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    roomName: { control: "text", description: "Room title/name" },
    images: { control: "object", description: "Gallery image URLs" },
    highlights: {
      control: "object",
      description: "Highlight icon + label pairs",
    },
    facilities: {
      control: "object",
      description: "Amenity/facility tag labels",
    },
    badge: {
      control: "text",
      description: 'Badge label (e.g. "Only 3 rooms left")',
    },
    price: { control: "number", description: "Room price amount" },
    currency: { control: "text", description: "Currency code" },
    duration: { control: "text", description: "Duration description" },
    fromLabel: { control: "text", description: '"From" label text' },
    viewDetailsLabel: {
      control: "text",
      description: '"View room details" link text',
    },
    showAllRatesLabel: {
      control: "text",
      description: '"Show all rates" button text',
    },
    brandId: {
      control: "select",
      options: [
        "anantara",
        "elewana",
        "tivoli",
        "nh-collection",
        "avani",
        "oaks",
        "minor-reserve",
      ],
      description: "Brand identifier for logo overlay",
    },
  },
} satisfies Meta<typeof RoomCards>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    roomName: "Deluxe Pool Villa",
    images: primaryImages,
    highlights: [
      { icon: "king-bed", label: "King bed" },
      { icon: "guests", label: "Max 2 guests" },
      { icon: "room-size", label: "85 m²" },
    ],
    facilities: [
      "Kitchenette",
      "Walk-in wardrobe",
      "Indoor and outdoor showers",
    ],
    badge: "Only 3 rooms left",
    price: 36120,
    currency: "THB",
    duration: "for 3 nights",
    fromLabel: "From",
    viewDetailsLabel: "View room details",
    showAllRatesLabel: "Show all rates",
    brandId: "anantara",
  },
};

const sampleAmenityGroups = [
  {
    label: "Highlights",
    items: [
      { icon: "kitchenette", label: "Kitchenette" },
      { icon: "wifi", label: "Complimentary WiFi" },
      { icon: "wardrobe", label: "Walk-in wardrobe" },
      { icon: "private-pool", label: "Private pool" },
      { icon: "shower", label: "Indoor & outdoor showers" },
    ],
  },
  {
    label: "Amenities & Services",
    items: [
      { icon: "sofa", label: "Sofa & Chair" },
      { icon: "safe-box", label: "Safe, in room" },
      { icon: "desk", label: "Desk, writing/work" },
    ],
  },
];

export const WithModalDetail: Story = {
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <RoomCards {...args} onViewDetails={() => setIsOpen(true)} />
        <RoomDetail
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          roomName={args.roomName}
          description="Wake up to beautiful river views in this spacious room designed for comfort and relaxation."
          images={args.images}
          highlights={args.highlights?.map((h) => ({
            icon: h.icon,
            label: h.label,
          }))}
          amenityGroups={sampleAmenityGroups}
          modalTitle="Room Details"
        />
      </>
    );
  },
  args: {
    ...Default.args,
  },
};

const sampleRates: RateCardData[] = [
  {
    rateName: "Rate name A",
    description: "Description",
    badges: ["NON_REFUNDABLE"],
    breakfastAddonPrice: 500,
    breakfastAddonCurrency: "THB",
    breakfastAddonLabel: "Add breakfast",
    earnPointsLabel: "Earn D$375",
    originalPrice: 39500,
    currentPrice: 37500,
    currency: "THB",
    duration: "for 3 nights",
    selectLabel: "Select",
  },
  {
    rateName: "Rate name B",
    description: "Description",
    badges: ["FREE_CANCELLATION"],
    breakfastAddonPrice: 500,
    breakfastAddonCurrency: "THB",
    breakfastAddonLabel: "Add breakfast",
    earnPointsLabel: "Earn D$375",
    originalPrice: 39500,
    currentPrice: 37500,
    currency: "THB",
    duration: "for 3 nights",
    selectLabel: "Select",
  },
  {
    rateName: "Rate name C",
    description: "Description",
    badges: ["FREE_CANCELLATION"],
    breakfastAddonPrice: 500,
    breakfastAddonCurrency: "THB",
    breakfastAddonLabel: "Add breakfast",
    earnPointsLabel: "Earn D$375",
    originalPrice: 39500,
    currentPrice: 37500,
    currency: "THB",
    duration: "for 3 nights",
    selectLabel: "Select",
  },
];

export const WithRoomRate: Story = {
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div className="flex flex-col max-w-[1343px]">
        <RoomCards {...args} onShowAllRates={() => setIsOpen(true)} />
        <RoomRate
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          rates={sampleRates}
          memberTierName="Silver Tier"
          memberTierPrefix="You are enjoying "
          memberTierSuffix=" rate"
        />
      </div>
    );
  },
  args: {
    ...Default.args,
  },
};

export const GridView: Story = {
  name: "Grid View",
  render: (args) => (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <h3 className="text-2xl font-display font-semibold uppercase text-text-on-light-strong tracking-wider border-b border-gray-100 pb-2">
        Room Cards Grid
      </h3>
      <div className="flex flex-col gap-4">
        <RoomCards
          {...args}
          roomName="Deluxe Pool Villa"
          images={primaryImages}
          highlights={[
            { icon: "king-bed", label: "King bed" },
            { icon: "guests", label: "Max 2 guests" },
            { icon: "room-size", label: "85 m²" },
          ]}
          facilities={[
            "Kitchenette",
            "Walk-in wardrobe",
            "Indoor and outdoor showers",
          ]}
          badge="Only 3 rooms left"
          price={36120}
          currency="THB"
          duration="for 3 nights"
          brandId="anantara"
        />
        <RoomCards
          {...args}
          roomName="Avani Skyline Suite"
          images={primaryImages}
          highlights={[
            { icon: "king-bed", label: "King bed" },
            { icon: "guests", label: "Max 3 guests" },
            { icon: "room-size", label: "65 m²" },
          ]}
          facilities={["City view", "Rain shower", "Mini bar"]}
          badge="Best value"
          price={8500}
          currency="THB"
          duration="for 2 nights"
          brandId="avani"
        />
        <RoomCards
          {...args}
          roomName="Garden View Room"
          images={[primaryImages[0]]}
          highlights={[
            { icon: "king-bed", label: "Queen bed" },
            { icon: "guests", label: "Max 2 guests" },
          ]}
          price={4200}
          currency="THB"
          duration="for 1 night"
          brandId="anantara"
        />
      </div>
    </div>
  ),
  args: {
    ...Default.args,
  },
};
