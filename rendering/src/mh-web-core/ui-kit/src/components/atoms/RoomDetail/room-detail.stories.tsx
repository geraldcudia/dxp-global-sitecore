import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { RoomDetail, RoomDetailProps } from "./room-detail";
import { Button } from "../Button/button";

const meta: Meta<typeof RoomDetail> = {
  title: "Atoms/RoomDetail",
  component: RoomDetail,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Room Detail modal displaying room information, images, highlights, and amenity groups. Built on top of the existing Modal component. Triggered from the Room Cards component.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof RoomDetail>;

const sampleAmenityGroups = [
  {
    label: "Highlights",
    items: [
      { icon: "kitchenette", label: "Kitchenette" },
      { icon: "wifi", label: "Complimentary WiFi" },
      { icon: "wardrobe", label: "Walk-in wardrobe" },
      { icon: "laundry", label: "Washer and dryer" },
      { icon: "private-pool", label: "Private pool" },
      { icon: "shower", label: "Indoor & outdoor showers" },
      { icon: "living", label: "Indoor-outdoor living" },
    ],
  },
  {
    label: "Amenities & Services",
    items: [
      { icon: "sofa", label: "Sofa & Chair" },
      { icon: "alarm", label: "Alarm clock (Sony)" },
      { icon: "safe-box", label: "Safe, in room" },
      { icon: "desk", label: "Desk, writing/work" },
      { icon: "iron", label: "Iron and ironing board" },
    ],
  },
  {
    label: "Bath & Bathroom",
    items: [
      // TODO: missing icon "bathroom" — replace with DynamicIcon name="bathroom" once added
      { icon: "shower", label: "2 Bathrooms" },
      { icon: "shower", label: "Separate bathtub and shower" },
      // TODO: missing icon "bath-tub" — replace with DynamicIcon name="bath-tub" once added
      { icon: "shower", label: "Bathtub, oversized" },
      // TODO: missing icon "vanities" — replace with DynamicIcon name="vanities" once added
      { icon: "shower", label: "Double vanities" },
      // TODO: missing icon "mirror" — replace with DynamicIcon name="mirror" once added
      { icon: "shower", label: "Lighted makeup mirror" },
      // TODO: missing icon "hair-dryer" — replace with DynamicIcon name="hair-dryer" once added
      { icon: "shower", label: "Hair dryer" },
      // TODO: missing icon "robes" — replace with DynamicIcon name="robes" once added
      { icon: "shower", label: "4 Robes" },
      // TODO: missing icon "slippers" — replace with DynamicIcon name="slippers" once added
      { icon: "shower", label: "Slippers" },
    ],
  },
];

const sampleHighlights = [
  { icon: "king-bed", label: "King Bed" },
  { icon: "guests", label: "Max 3 adults\n+ 1 child" },
  { icon: "room-size", label: "195 sqm" },
];

type StoryWrapperProps = Omit<
  RoomDetailProps,
  "isOpen" | "onClose"
>;

function RoomDetailWithState(props: StoryWrapperProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[400px]">
      <Button type="primary" onClick={() => setIsOpen(true)}>
        Open Room Detail
      </Button>
      <RoomDetail
        {...props}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <RoomDetailWithState {...args} />,
  args: {
    roomName: "Deluxe Pool Villa",
    description:
      "Wake up to beautiful river views in this spacious room designed for comfort and relaxation.",
    images: [
      "https://placehold.co/500x334/e8e8e8/999?text=Room+Photo",
    ],
    highlights: sampleHighlights,
    amenityGroups: sampleAmenityGroups,
    modalTitle: "Room Details",
  },
};

export const WithoutDescription: Story = {
  render: (args) => <RoomDetailWithState {...args} />,
  args: {
    roomName: "Deluxe Pool Villa",
    images: [
      "https://placehold.co/500x334/e8e8e8/999?text=Room+Photo",
    ],
    highlights: sampleHighlights,
    amenityGroups: sampleAmenityGroups,
    modalTitle: "Room Details",
  },
};

export const WithoutImages: Story = {
  render: (args) => <RoomDetailWithState {...args} />,
  args: {
    roomName: "Deluxe Pool Villa",
    description:
      "Wake up to beautiful river views in this spacious room designed for comfort and relaxation.",
    highlights: sampleHighlights,
    amenityGroups: sampleAmenityGroups,
    modalTitle: "Room Details",
  },
};

export const Minimal: Story = {
  render: (args) => <RoomDetailWithState {...args} />,
  args: {
    roomName: "Standard Room",
    modalTitle: "Room Details",
  },
};

export const ClosedState: Story = {
  render: () => (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[400px]">
      <p className="font-body text-gray-500">
        The modal is not rendered when isOpen is false (nothing to show here).
      </p>
      <RoomDetail
        isOpen={false}
        onClose={() => {}}
        roomName="Deluxe Pool Villa"
      />
    </div>
  ),
};
