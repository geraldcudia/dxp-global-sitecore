import type { Meta, StoryObj } from "@storybook/react";
import { BookingConfirmationPaymentSummary } from "./BookingConfirmationPaymentSummary";
import {
  defaultFields,
  defaultData,
} from "./BookingConfirmationPaymentSummary.mock";

const meta: Meta<typeof BookingConfirmationPaymentSummary> = {
  title: "Atoms/BookingConfirmationPaymentSummary",
  component: BookingConfirmationPaymentSummary,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="bg-white p-8">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    fields: {
      description:
        "Sitecore-authored fields: title, paidTodayLabel, infoLabel, payAtHotelLabel, cityTaxLabel, downloadInvoiceLabel",
      control: { type: "object" },
    },
    data: {
      description:
        "Backend-sourced data: paidTodayAmount, paidTodayCurrency, cityTaxAmount, cityTaxCurrency, paymentMethod, invoiceUrl",
      control: { type: "object" },
    },
    onDownloadInvoice: {
      description:
        "Callback for Download Invoice link click (receives invoice URL)",
      action: "Download Invoice clicked",
    },
    className: {
      description: "Additional CSS classes",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof BookingConfirmationPaymentSummary>;

export const Default: Story = {
  args: {
    fields: defaultFields,
    data: defaultData,
  },
};

export const WithoutInvoiceUrl: Story = {
  args: {
    fields: defaultFields,
    data: {
      ...defaultData,
      invoiceUrl: undefined,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Download Invoice link is hidden when invoiceUrl is not provided.",
      },
    },
  },
};

export const WithoutPaymentMethod: Story = {
  args: {
    fields: defaultFields,
    data: {
      ...defaultData,
      paymentMethod: undefined,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Payment method pill is hidden when paymentMethod is not provided.",
      },
    },
  },
};
