import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookingConfirmationContainer } from "./BookingConfirmationContainer";
import {
  defaultProps,
  withoutLoyaltyProps,
  withoutPaymentMethodProps,
  withoutBannerImageProps,
} from "./BookingConfirmationContainer.mock";

const meta = {
  title: "Molecules/BookingConfirmationContainer",
  component: BookingConfirmationContainer,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Composed container for the booking confirmation page. Orchestrates four child sections in order: Banner, Summary, Payment Summary, and Loyalty Summary.\n\n" +
          "**Architecture:** Reuses existing atoms — BookingConfirmationBanner, BookingConfirmationSummary, BookingConfirmationPaymentSummary, BookingConfirmationLoyaltySummary — without rebuilding any logic.\n\n" +
          "**Error Handling:** Each section renders independently. If a section's data is missing, that section is omitted gracefully with no leftover spacing. The Loyalty Summary is optional and collapses when absent.\n\n" +
          "**Sitecore Integration:** All labels and structured fields map to Sitecore JSS field types (Text, Image). Dynamic data (booking reference, payment amounts, loyalty points) comes from BFF/API calls via the `data` prop on each section.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    banner: {
      control: { type: "object" },
      description:
        "Props passed to BookingConfirmationBanner (Sitecore-authored fields + dynamic booking data)",
    },
    summary: {
      control: { type: "object" },
      description:
        "Props passed to BookingConfirmationSummary (hotel name, dates, room details)",
    },
    paymentSummary: {
      control: { type: "object" },
      description:
        "Props passed to BookingConfirmationPaymentSummary (price breakdown, payment method)",
    },
    loyaltySummary: {
      control: { type: "object" },
      description:
        "Props passed to BookingConfirmationLoyaltySummary (optional — omitted when guest is not enrolled)",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes on the root container",
    },
  },
} satisfies Meta<typeof BookingConfirmationContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: defaultProps,
};

export const WithoutLoyaltySummary: Story = {
  args: withoutLoyaltyProps,
  parameters: {
    docs: {
      description: {
        story:
          "Loyalty summary section is omitted when the guest is not enrolled in a loyalty program. The container collapses the gap gracefully.",
      },
    },
  },
};

export const WithoutPaymentMethod: Story = {
  args: withoutPaymentMethodProps,
  parameters: {
    docs: {
      description: {
        story:
          "Payment method and invoice download link are hidden when not available from the backend response.",
      },
    },
  },
};

export const WithoutBannerImage: Story = {
  args: withoutBannerImageProps,
  parameters: {
    docs: {
      description: {
        story:
          "Banner renders without a background image. The sand-colored fallback background remains visible.",
      },
    },
  },
};
