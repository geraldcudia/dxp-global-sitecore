import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import { RoomRate, type RateCardData } from "./room-rate";

const sampleRates: RateCardData[] = [
  {
    rateName: "Rate name A",
    description: "Description",
    cancellationLabel: "Non-refundable",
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
    cancellationLabel: "Free cancellation",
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
    cancellationLabel: "Free cancellation",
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

const meta = {
  title: "Atoms/RoomRate",
  component: RoomRate,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Room Rate overlay component for displaying rate plan options within a property detail room listing. Anchored below the triggering Room Card, this overlay shows rate cards with cancellation policies, breakfast add-ons, member earn benefits, pricing, and a Select CTA. All labels are translatable via props for Sitecore dictionary/i18n support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: { control: "boolean", description: "Controls overlay visibility" },
    rates: { control: "object", description: "Array of rate card data" },
    memberTierName: { control: "text", description: "Member tier name (e.g. \"Silver Tier\")" },
    memberTierPrefix: { control: "text", description: "Text before tier name" },
    memberTierSuffix: { control: "text", description: "Text after tier name" },
    benefit1Label: { control: "text", description: "Footer benefit text 1" },
    benefit2Label: { control: "text", description: "Footer benefit text 2" },
    closeAriaLabel: { control: "text", description: "Close button aria label" },
  },
} satisfies Meta<typeof RoomRate>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isOpen: true,
    rates: sampleRates,
    memberTierName: "Silver Tier",
    memberTierPrefix: "You are enjoying ",
    memberTierSuffix: " rate",
    benefit1Label: "Direct booking earn up to 200 credits",
    benefit2Label: "Best flexible rate guarantee",
    closeAriaLabel: "Close rate details",
  },
};

export const SingleRate: Story = {
  args: {
    ...Default.args,
    rates: [sampleRates[0]],
  },
};

export const TwoRates: Story = {
  args: {
    ...Default.args,
    rates: sampleRates.slice(0, 2),
  },
};

export const NoOriginalPrice: Story = {
  args: {
    ...Default.args,
    rates: sampleRates.map((rate) => ({ ...rate, originalPrice: undefined })),
  },
};

export const NoBreakfastAddon: Story = {
  args: {
    ...Default.args,
    rates: sampleRates.map((rate) => ({
      ...rate,
      breakfastAddonPrice: undefined,
      breakfastAddonLabel: undefined,
    })),
  },
};

export const NoEarnPoints: Story = {
  args: {
    ...Default.args,
    rates: sampleRates.map((rate) => ({ ...rate, earnPointsLabel: undefined })),
  },
};

export const NoCancellation: Story = {
  args: {
    ...Default.args,
    rates: sampleRates.map((rate) => ({ ...rate, cancellationLabel: undefined })),
  },
};

export const Closed: Story = {
  args: {
    ...Default.args,
    isOpen: false,
  },
};

export const CustomTier: Story = {
  args: {
    ...Default.args,
    memberTierName: "Gold Tier",
    benefit1Label: "Earn double loyalty points",
    benefit2Label: "Free cancellation up to 48 hours",
  },
};

export const LongLabels: Story = {
  args: {
    ...Default.args,
    rates: sampleRates.map((rate) => ({
      ...rate,
      rateName: "Premium Flexible Non-Refundable Saver Rate",
      description: "Special promotional description with additional benefits and extended stay rewards",
      earnPointsLabel: "Earn D$1,250 bonus loyalty points with this booking",
    })),
    benefit1Label: "Direct booking earn up to 200 bonus reward credits per night",
    benefit2Label: "Best flexible rate guarantee with price match promise",
  },
};

export const IntegrationWithRoomCard: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <div className="flex flex-col max-w-[1343px] mx-auto">
        {/* Room Card mock */}
        <div className="bg-white flex flex-col md:flex-row items-stretch w-full border border-[#e8e8e8] drop-shadow-[0_2px_2px_rgba(0,0,0,0.04)]">
          <div className="relative w-full md:w-[553px] shrink-0 bg-gray-100 aspect-[343/193] md:min-h-[355px] flex items-center justify-center text-gray-400 font-body text-sm">
            Room image
          </div>
          <div className="flex flex-1 flex-col justify-between px-4 md:pl-6 md:pr-0 py-4">
            <div className="flex flex-col gap-4 w-full">
              <h3 className="font-display font-bold text-[#13213c] text-[40px] md:text-[54px] leading-[36px] md:leading-[48px]">
                Deluxe Pool Villa
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex gap-1 items-center">
                  <span className="font-body font-normal text-sm text-[#13213c]">King bed</span>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-body font-normal text-sm text-[#13213c]">Max 2 guests</span>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-body font-normal text-sm text-[#13213c]">85 m²</span>
                </div>
              </div>
            </div>
            <div className="flex items-end justify-between w-full mt-4 pt-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-body font-medium text-sm text-[#5c5c5c]">From</span>
                <div className="flex gap-1 items-baseline">
                  <span className="font-body font-bold text-[24px] md:text-[30px] text-[#998b68]">36,120</span>
                  <span className="font-body font-medium text-sm text-[#5c5c5c]">THB</span>
                  <span className="font-body font-medium text-sm text-[#5c5c5c]">for 3 nights</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="h-12 px-5 border border-[#13213c] bg-transparent text-[#13213c] font-body font-medium text-[14px] md:text-base tracking-[1.6px] uppercase cursor-pointer transition-colors duration-200 hover:bg-[#13213c] hover:text-white flex items-center justify-center outline-none"
              >
                {isOpen ? "Hide rates" : "Show all rates"}
              </button>
            </div>
          </div>
        </div>

        {/* Room Rate overlay anchored below */}
        <RoomRate
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          rates={sampleRates}
          memberTierName="Silver Tier"
        />
      </div>
    );
  },
};
