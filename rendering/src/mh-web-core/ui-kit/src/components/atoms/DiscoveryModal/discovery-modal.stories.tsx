import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { DiscoveryModal, DiscoveryModalProps } from "./discovery-modal";
import { Button } from "../Button/button";

const meta: Meta<typeof DiscoveryModal> = {
  title: "Atoms/DiscoveryModal",
  component: DiscoveryModal,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DiscoveryModal>;

const DiscoveryModalWithState: React.FC<
  Omit<DiscoveryModalProps, "isOpen" | "onClose" | "onApply">
> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState(props.currentAmount || 150);

  return (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[400px] font-body">
      <div className="text-center flex flex-col gap-2">
        <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Applied Dollars
        </span>
        <span className="text-3xl font-bold text-base-brand">D$ {amount}</span>
      </div>
      <Button type="primary" onClick={() => setIsOpen(true)}>
        Redeem Discovery Dollars
      </Button>
      <DiscoveryModal
        {...props}
        isOpen={isOpen}
        currentAmount={amount}
        onClose={() => setIsOpen(false)}
        onApply={(amt) => setAmount(amt)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <DiscoveryModalWithState {...args} />,
  args: {
    maxAmount: 300,
    currentAmount: 300,
    exchangeRate: 30,
    currency: "THB",
  },
};

export const CustomMaxAmount: Story = {
  render: (args) => <DiscoveryModalWithState {...args} />,
  args: {
    maxAmount: 500,
    currentAmount: 100,
    exchangeRate: 35,
    currency: "USD",
  },
};
