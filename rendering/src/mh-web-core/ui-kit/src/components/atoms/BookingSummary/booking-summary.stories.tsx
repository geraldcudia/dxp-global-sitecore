import type { Meta, StoryObj } from "@storybook/react";
import { BookingSummary } from "./booking-summary";

const meta: Meta<typeof BookingSummary> = {
  title: "Atoms/BookingSummary",
  component: BookingSummary,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BookingSummary>;

export const Default: Story = {
  args: {
    hotelName: "Anantara Koh Yao Yai Resort & Villas",
    imageUrl: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=800&q=80",
    checkInDate: "Thu 14 Jun",
    checkInTime: "03:00 pm",
    checkOutDate: "Sun 17 Jun",
    checkOutTime: "12:00 pm",
    stayDuration: "3 Nights",
    roomType: "Deluxe Pool Villa x 1",
    guestsDetails: "2 adults, with breakfast",
    paymentTerms: "Pay now",
    cancellationPolicySummary: "Free cancellation",
    onEdit: () => alert("Edit clicked!"),
  },
};

export const MobileStackedView: Story = {
  args: {
    hotelName: "Anantara Koh Yao Yai Resort & Villas",
    imageUrl: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=800&q=80",
    checkInDate: "Wed 1 Jul",
    checkInTime: "03:00 pm",
    checkOutDate: "Sat 4 Jul",
    checkOutTime: "12:00 pm",
    stayDuration: "3 Nights",
    roomType: "Deluxe Pool Villa x 1",
    guestsDetails: "2 adults, with breakfast",
    paymentTerms: "Pay now",
    cancellationPolicySummary: "Free cancellation",
    onEdit: () => alert("Edit clicked!"),
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
