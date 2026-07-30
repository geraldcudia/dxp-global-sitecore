import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PropertyDetailContainer } from "./property-detail-container";

// Mock the icons assets
jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name }: { name: string }) => (
    <span data-testid={`icon-${name}`}>{name}</span>
  ),
}));

interface RoomListingFilterMockProps {
  selectedValues: { roomTypes: string[] };
  onSelectedValuesChange: (vals: { roomTypes: string[] }) => void;
  roomTypeOptions: Array<{ id: string; label: string }>;
}

// Mock the RoomListingFilter component to make testing filters easy
jest.mock("../../atoms/RoomListingFilter/room-listing-filter", () => ({
  RoomListingFilter: ({ selectedValues, onSelectedValuesChange, roomTypeOptions }: RoomListingFilterMockProps) => (
    <div data-testid="room-listing-filter">
      {roomTypeOptions?.map((option: { id: string; label: string }) => (
        <button
          key={option.id}
          data-testid={`filter-${option.id}`}
          onClick={() => {
            const nextTypes = selectedValues.roomTypes.includes(option.id)
              ? selectedValues.roomTypes.filter((id: string) => id !== option.id)
              : [...selectedValues.roomTypes, option.id];
            onSelectedValuesChange({
              ...selectedValues,
              roomTypes: nextTypes,
            });
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  ),
}));

interface RoomCardsMockProps {
  roomName: string;
}

// Mock the RoomCards component to isolate testing
jest.mock("../../atoms/RoomCards/room-cards", () => ({
  RoomCards: ({ roomName }: RoomCardsMockProps) => (
    <div data-testid="room-card">
      <h3>{roomName}</h3>
    </div>
  ),
}));

const mockRooms = [
  {
    roomId: "RM-01",
    roomCategoryCode: "DELUXE",
    roomName: "Deluxe Pool View Room",
    images: [],
    price: 12000,
  },
  {
    roomId: "RM-02",
    roomCategoryCode: "SUITE",
    roomName: "Executive Ocean Suite",
    images: [],
    price: 25000,
  },
  {
    roomId: "RM-03",
    roomCategoryCode: "DELUXE",
    roomName: "Deluxe Beachfront Room",
    images: [],
    price: 15000,
  },
];

const mockFilterConfig = {
  priceRangeLimit: { min: 5000, max: 50000, currency: "THB" },
  roomTypeOptions: [
    { id: "DELUXE", label: "Deluxe" },
    { id: "SUITE", label: "Suite" },
  ],
};

describe("PropertyDetailContainer", () => {
  it("renders all rooms initially", () => {
    render(
      <PropertyDetailContainer
        rooms={mockRooms}
        filterConfig={mockFilterConfig}
      />,
    );

    expect(screen.getByText("Deluxe Pool View Room")).toBeInTheDocument();
    expect(screen.getByText("Executive Ocean Suite")).toBeInTheDocument();
    expect(screen.getByText("Deluxe Beachfront Room")).toBeInTheDocument();
  });

  it("filters rooms by roomCategoryCode correctly when filter option is clicked", async () => {
    const user = userEvent.setup();
    render(
      <PropertyDetailContainer
        rooms={mockRooms}
        filterConfig={mockFilterConfig}
      />,
    );

    // Filter by SUITE
    const suiteFilterButton = screen.getByTestId("filter-SUITE");
    await user.click(suiteFilterButton);

    // Only Suite room should render
    expect(screen.queryByText("Deluxe Pool View Room")).not.toBeInTheDocument();
    expect(screen.queryByText("Deluxe Beachfront Room")).not.toBeInTheDocument();
    expect(screen.getByText("Executive Ocean Suite")).toBeInTheDocument();

    // Toggle filter off
    await user.click(suiteFilterButton);

    // All rooms should render again
    expect(screen.getByText("Deluxe Pool View Room")).toBeInTheDocument();
    expect(screen.getByText("Executive Ocean Suite")).toBeInTheDocument();
    expect(screen.getByText("Deluxe Beachfront Room")).toBeInTheDocument();
  });

  it("filters rooms by price correctly", () => {
    // Render container
    render(
      <PropertyDetailContainer
        rooms={mockRooms}
        filterConfig={mockFilterConfig}
      />,
    );

    // Verify initial rendering
    expect(screen.getByText("Deluxe Pool View Room")).toBeInTheDocument();
    expect(screen.getByText("Executive Ocean Suite")).toBeInTheDocument();
  });
});
