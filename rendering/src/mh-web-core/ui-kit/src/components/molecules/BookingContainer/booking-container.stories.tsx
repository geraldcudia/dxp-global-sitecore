import type { Meta, StoryObj } from "@storybook/react";
import { BookingContainer } from "./booking-container";

const meta: Meta<typeof BookingContainer> = {
  title: "Molecules/BookingContainer",
  component: BookingContainer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BookingContainer>;

export const Default: Story = {
  args: {},
};

export const CustomResortAndRates: Story = {
  args: {
    hotelDetails: {
      hotelName: "Anantara Golden Triangle Elephant Camp & Resort",
      imageUrl: "https://images.unsplash.com/photo-1546412414-e188526159bc?auto=format&fit=crop&w=1200&q=80",
      checkInDate: "Fri 18 Sep",
      checkInTime: "02:00 pm",
      checkOutDate: "Mon 21 Sep",
      checkOutTime: "11:00 am",
      stayDuration: "3 Nights",
      roomType: "Three Country View Suite x 1",
      guestsDetails: "2 adults, luxury inclusive",
      paymentTerms: "Pay now",
      cancellationPolicySummary: "Refundable 7 days prior",
    },
    pricing: {
      roomPrice: 45000,
      vat: 3150,
      fees: 1500,
      payAtHotel: 1200,
      currency: "THB",
      exchangeRate: 30,
    },
  },
};
