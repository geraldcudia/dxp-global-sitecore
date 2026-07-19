import type { Meta, StoryObj } from "@storybook/react";
import { action } from "storybook/actions";
import { BookingConfirmationSummary } from "./BookingConfirmationSummary";
import {
  defaultFields,
  defaultData,
} from "./BookingConfirmationSummary.mock";

const meta: Meta<typeof BookingConfirmationSummary> = {
  title: "Atoms/BookingConfirmationSummary",
  component: BookingConfirmationSummary,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="bg-gray-light-100 p-8">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    fields: {
      description:
        "Sitecore-authored fields: sectionLabel, hotelName, locationLabel, modifyBookingLabel",
      control: { type: "object" },
    },
    data: {
      description:
        "Backend-sourced data: location, checkIn, checkOut, rooms",
      control: { type: "object" },
    },
    onModifyBooking: {
      description:
        "Callback for Modify Booking button click (stub for future integration)",
      action: "Modify Booking clicked",
    },
    className: {
      description: "Additional CSS classes",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof BookingConfirmationSummary>;

export const Default: Story = {
  args: {
    fields: defaultFields,
    data: defaultData,
    onModifyBooking: action("Modify Booking clicked"),
  },
};

export const WithoutLocation: Story = {
  args: {
    fields: {
      ...defaultFields,
      locationLabel: undefined,
    },
    data: {
      ...defaultData,
      location: undefined,
    },
    onModifyBooking: action("Modify Booking clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Location field and icon are hidden when location data is not provided.",
      },
    },
  },
};

export const WithoutModifyBooking: Story = {
  args: {
    fields: defaultFields,
    data: defaultData,
    onModifyBooking: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Modify Booking button is still rendered but has no click handler when onModifyBooking is not passed.",
      },
    },
  },
};

export const CustomLabels: Story = {
  args: {
    fields: {
      sectionLabel: { value: "Reservation Details" },
      hotelName: { value: "Anantara Mai Khao Phuket Villas" },
      locationLabel: {
        value: "88 Mai Khao, Thalang District, Phuket 83110, Thailand",
      },
      modifyBookingLabel: { value: "Edit Reservation" },
    },
    data: defaultData,
    onModifyBooking: action("Edit Reservation clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "All labels can be customized via Sitecore fields for localization.",
      },
    },
  },
};
