import type { Meta, StoryObj } from "@storybook/react-vite";
import SearchProperty from "./SearchProperty";

const meta = {
  title: "Atoms/SearchProperty",
  component: SearchProperty,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "MH SearchProperty component utilizing a modular multi-step modal (Destination -> Dates -> Rooms & Guests -> Summary). Supports edit summary panel (`isEdit: true`), placeholder-animating search input (`isEdit: false`), and range restriction (`maxMonth`). Figma: https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2151-53816",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isEdit: {
      control: "boolean",
      description: "Whether to render as a pre-populated Edit Summary bar or an empty search input trigger.",
    },
    initialSearchData: {
      control: "object",
      description: "Initial seed values for the search state.",
    },
    onSearch: {
      action: "searched",
      description: "Callback triggered when the multi-step search form is submitted with completed details.",
    },
    maxMonth: {
      control: { type: "number", min: 1, max: 36 },
      description: "Maximum number of months in the future allowed for date selection.",
      defaultValue: 18,
    },
  },
} satisfies Meta<typeof SearchProperty>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultInput: Story = {
  args: {
    isEdit: false,
    initialSearchData: {
      destination: "",
      rooms: 1,
      adults: 2,
      children: 0,
      roomList: [{ adults: 2, children: 0 }],
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Default search input trigger view displaying cycling upper-case search ideas and suggestions.",
      },
    },
  },
};

export const EditSummaryBar: Story = {
  args: {
    isEdit: true,
    initialSearchData: {
      destination: "Phuket, Thailand",
      checkIn: "2026-08-24",
      checkOut: "2026-08-25",
      rooms: 1,
      adults: 2,
      children: 0,
      roomList: [{ adults: 2, children: 0 }],
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Pre-populated slate summary bar display, ideal for result page hero and navigation overlays.",
      },
    },
  },
};

export const PreFilledMultiRoom: Story = {
  args: {
    isEdit: true,
    initialSearchData: {
      destination: "Koh Samui, Thailand",
      checkIn: "2026-10-15",
      checkOut: "2026-10-22",
      rooms: 2,
      adults: 3,
      children: 2,
      roomList: [
        { adults: 2, children: 1 },
        { adults: 1, children: 1 },
      ],
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Prefilled multi-room search configuration summarizing multiple adults and children across multiple rooms.",
      },
    },
  },
};

export const RestrictedMonthsBooking: Story = {
  args: {
    isEdit: true,
    maxMonth: 3,
    initialSearchData: {
      destination: "Bangkok, Thailand",
      checkIn: "2026-08-01",
      checkOut: "2026-08-05",
      rooms: 1,
      adults: 2,
      children: 0,
      roomList: [{ adults: 2, children: 0 }],
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Restricted booking window demonstrating maxMonth prop (set to 3 months) which disables dates and month navigation beyond the allowed duration.",
      },
    },
  },
};

