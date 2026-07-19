import type { Meta, StoryObj } from "@storybook/react";
import { BookingConfirmationLoyaltySummary } from "./BookingConfirmationLoyaltySummary";
import {
  defaultFields,
  defaultData,
} from "./BookingConfirmationLoyaltySummary.mock";

const meta: Meta<typeof BookingConfirmationLoyaltySummary> = {
  title: "Atoms/BookingConfirmationLoyaltySummary",
  component: BookingConfirmationLoyaltySummary,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    fields: {
      description:
        "Sitecore-authored fields: savedLabel, earnedLabel, ctaLabel",
      control: { type: "object" },
    },
    data: {
      description:
        "Backend-sourced data: logo, savedAmount, savedCurrency, earnedAmount, tiers, membershipCardsImage",
      control: { type: "object" },
    },
    className: {
      description: "Additional CSS classes",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof BookingConfirmationLoyaltySummary>;

export const Default: Story = {
  args: {
    fields: defaultFields,
    data: defaultData,
  },
};

export const WithoutMembershipCards: Story = {
  args: {
    fields: defaultFields,
    data: {
      ...defaultData,
      membershipCardsImage: undefined,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Membership cards image is hidden when membershipCardsImage is not provided.",
      },
    },
  },
};
