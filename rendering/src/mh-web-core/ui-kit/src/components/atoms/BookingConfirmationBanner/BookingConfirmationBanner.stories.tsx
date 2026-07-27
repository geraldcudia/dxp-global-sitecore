import type { Meta, StoryObj } from "@storybook/react";
import { BookingConfirmationBanner } from "./BookingConfirmationBanner";
import {
  defaultFields,
  defaultData,
} from "./BookingConfirmationBanner.mock";

const meta: Meta<typeof BookingConfirmationBanner> = {
  title: "Atoms/BookingConfirmationBanner",
  component: BookingConfirmationBanner,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    fields: {
      description:
        "Sitecore-authored fields: backgroundImage, eyebrow, title, bookingRefLabel, confirmationEmailLabel",
      control: { type: "object" },
    },
    data: {
      description:
        "Backend-sourced data: bookingRefNo and memberEmail (not from Sitecore)",
      control: { type: "object" },
    },
    className: {
      description: "Additional CSS classes",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof BookingConfirmationBanner>;

export const Default: Story = {
  args: {
    fields: defaultFields,
    data: defaultData,
  },
};

export const WithoutBackgroundImage: Story = {
  args: {
    fields: {
      ...defaultFields,
      backgroundImage: undefined,
    },
    data: defaultData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Banner rendered without a background image. The sand-colored background remains visible.",
      },
    },
  },
};

export const WithoutBookingRef: Story = {
  args: {
    fields: defaultFields,
    data: {
      bookingRefNo: undefined,
      memberEmail: defaultData.memberEmail,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Booking reference field row is hidden when bookingRefNo is missing from the backend response.",
      },
    },
  },
};

export const WithoutMemberEmail: Story = {
  args: {
    fields: defaultFields,
    data: {
      bookingRefNo: defaultData.bookingRefNo,
      memberEmail: undefined,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Confirmation email field row is hidden when memberEmail is missing from the backend response.",
      },
    },
  },
};

export const WithoutBookingData: Story = {
  args: {
    fields: defaultFields,
    data: {
      bookingRefNo: undefined,
      memberEmail: undefined,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Both dynamic data fields hidden. Only the eyebrow, title, and background are visible from Sitecore-authored content.",
      },
    },
  },
};

export const CustomLabels: Story = {
  args: {
    fields: {
      ...defaultFields,
      bookingRefLabel: { value: "Reference No: " },
      confirmationEmailLabel: { value: "Email sent to " },
    },
    data: defaultData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Labels can be customized via Sitecore fields for localization/translation.",
      },
    },
  },
};

export const MobileViewport: Story = {
  args: {
    fields: defaultFields,
    data: defaultData,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story:
          "Mobile viewport (375px). Title uses smaller font size, content fits without horizontal scroll.",
      },
    },
  },
};
