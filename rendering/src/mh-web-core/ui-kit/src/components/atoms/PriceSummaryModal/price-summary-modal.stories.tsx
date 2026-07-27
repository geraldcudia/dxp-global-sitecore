import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import {
  PriceSummaryModal,
  PriceSummaryModalProps,
} from "./price-summary-modal";
import { Button } from "../Button/button";

const meta: Meta<typeof PriceSummaryModal> = {
  title: "Atoms/PriceSummaryModal",
  component: PriceSummaryModal,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PriceSummaryModal>;

const PriceSummaryModalWithState: React.FC<
  Omit<PriceSummaryModalProps, "isOpen" | "onClose">
> = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[400px] font-body">
      <div className="text-center flex flex-col gap-1 mb-4">
        <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Simulated Total
        </span>
        <span className="text-3xl font-bold text-base-brand">
          {props.totalCost.toLocaleString()} {props.currency}
        </span>
      </div>
      <Button type="primary" onClick={() => setIsOpen(true)}>
        View Price Summary
      </Button>
      <PriceSummaryModal
        {...props}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <PriceSummaryModalWithState {...args} />,
  args: {
    roomPrice: 33750,
    roomName: "Deluxe Pool Villa x 1",
    stayDetails: "3 nights, 2 adults",
    breakfastIncluded: true,
    taxesAndFees: 1650,
    vat: 1000,
    fees: 650,
    payToday: 35400,
    payAtHotel: 720,
    totalCost: 36120,
    currency: "THB",
  },
};

export const WithDiscountApplied: Story = {
  render: (args) => <PriceSummaryModalWithState {...args} />,
  args: {
    roomPrice: 33750,
    roomName: "Deluxe Pool Villa x 1",
    stayDetails: "3 nights, 2 adults",
    breakfastIncluded: true,
    taxesAndFees: 1650,
    vat: 1000,
    fees: 650,
    discountAmount: 9000, // D$ 300 applied
    payToday: 26400, // Reduced from 35400
    payAtHotel: 720,
    totalCost: 27120, // Reduced from 36120
    currency: "THB",
  },
};
