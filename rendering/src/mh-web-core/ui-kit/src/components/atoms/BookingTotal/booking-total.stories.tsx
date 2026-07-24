import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { BookingTotal, BookingTotalProps } from "./booking-total";

const meta: Meta<typeof BookingTotal> = {
  title: "Atoms/BookingTotal",
  component: BookingTotal,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BookingTotal>;

const BookingTotalWithState: React.FC<
  Omit<
    BookingTotalProps,
    | "isPriceSummaryModalOpen"
    | "onOpenPriceSummary"
    | "onClosePriceSummary"
    | "onPayNow"
  >
> = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-12 bg-gray-150 min-h-[500px]">
      <div className="text-center font-body text-gray-500 max-w-md mx-auto mt-12 bg-white rounded p-6 shadow border border-gray-100">
        <p className="font-semibold text-lg text-base-brand mb-2">
          Simulated Viewport Container
        </p>
        <p className="text-sm text-gray-neutral-600 leading-relaxed">
          The booking bar is attached fixed to the bottom of the window
          viewport. Scroll or resize to preview responsiveness. Click
          &quot;Price breakdown&quot; (Desktop) or &quot;view price
          summary&quot; (Mobile) to open the nested price breakdown modal sheet.
        </p>
      </div>

      <BookingTotal
        {...props}
        isPriceSummaryModalOpen={isOpen}
        onOpenPriceSummary={() => setIsOpen(true)}
        onClosePriceSummary={() => setIsOpen(false)}
        onPayNow={() => alert("Redirecting to secured payment gateway...")}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <BookingTotalWithState {...args} />,
  args: {
    payToday: 35400,
    currency: "THB",
    priceSummaryProps: {
      roomPrice: 33750,
      roomName: "Deluxe Pool Villa x 1",
      stayDetails: "3 nights, 2 adults",
      breakfastIncluded: true,
      taxesAndFees: 1650,
      vat: 1000,
      fees: 650,
      payAtHotel: 720,
      totalCost: 36120,
    },
  },
};

export const MobileView: Story = {
  render: (args) => <BookingTotalWithState {...args} />,
  args: {
    payToday: 35400,
    currency: "THB",
    priceSummaryProps: {
      roomPrice: 33750,
      roomName: "Deluxe Pool Villa x 1",
      stayDetails: "3 nights, 2 adults",
      breakfastIncluded: true,
      taxesAndFees: 1650,
      vat: 1000,
      fees: 650,
      payAtHotel: 720,
      totalCost: 36120,
    },
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
