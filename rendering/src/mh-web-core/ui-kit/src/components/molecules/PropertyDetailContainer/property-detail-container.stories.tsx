import type { Meta, StoryObj } from "@storybook/react-vite";
import { PropertyDetailContainer } from "./property-detail-container";

const meta = {
  title: "Molecules/PropertyDetailContainer",
  component: PropertyDetailContainer,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
    },
    docs: {
      description: {
        component:
          "Composited layout molecule for the Property Detail page. Combines SearchBar, PropertyDetailSummary (with hero image carousel), RoomListingFilter, and a list of RoomCards with integrated RoomDetail modal and RoomRate overlay.\n\n" +
          "**Architecture:** Reuses existing atoms — SearchBar, PropertyDetailSummary, RoomListingFilter, RoomCards, RoomDetail, RoomRate — without rebuilding any logic. PropertyDetailSummary renders the hero image carousel, hotel name, star rating, and property info in horizontal layout.\n\n" +
          "**State Management:** One RoomDetail modal and one RoomRate overlay can be open at a time. Filter state is managed locally within the container.\n\n" +
          "**Sitecore Integration:** Accepts all labels as optional props with defaults, making it fully localizable from Sitecore datasource fields. Property data and room listings would come from BFF/API calls in production.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    emptyStateLabel: {
      control: "text",
      description: "Label shown when no rooms match filters",
    },
  },
} satisfies Meta<typeof PropertyDetailContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const MultipleRooms: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story:
          "Shows multiple room cards with consistent spacing between each card. Verifies that the room card list maintains proper gap values.",
      },
    },
  },
};

export const EmptyRooms: Story = {
  args: {
    rooms: [],
    emptyStateLabel: "No rooms available",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Empty state when no rooms are provided or all rooms are filtered out. Displays a centered message so users understand there are no results.",
      },
    },
  },
};

export const WithSearchBarCustomization: Story = {
  args: {
    searchBarProps: {
      destinationLabel: "Destination",
      destinationPlaceholder: "Search destinations...",
      checkInCheckOutLabel: "Check-in / Check-out",
      roomsGuestsLabel: "Rooms & Guests",
    },
  },
};

export const CustomLabels: Story = {
  args: {
    viewDetailsLabel: "VIEW DETAILS",
    showAllRatesLabel: "SHOW RATES",
    fromLabel: "Starting from",
    filtersLabel: "Filter Rooms",
    memberTierName: "Gold Tier",
    memberTierPrefix: "Enjoying ",
    memberTierSuffix: " pricing",
  },
};
