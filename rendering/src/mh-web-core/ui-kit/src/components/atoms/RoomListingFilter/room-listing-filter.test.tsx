import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RoomListingFilter } from "./room-listing-filter";

describe("RoomListingFilter", () => {
  const defaultProps = {
    isModalOpen: true,
    onApply: jest.fn(),
    onClearAll: jest.fn(),
    selectedValues: {
      priceRange: [0, 50000] as [number, number],
      roomTypes: [],
      roomAmenities: [],
    },
    priceRangeLimit: { min: 0, max: 50000, currency: "THB" },
    roomTypeOptions: [
      { id: "deluxe", label: "Deluxe Room" },
      { id: "suite", label: "Suite" },
    ],
    roomAmenityOptions: [
      { id: "pool", label: "Private Pool", iconName: "pool" },
      { id: "view", label: "Ocean View", iconName: "view" },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("always renders filter bar", () => {
    render(
      <RoomListingFilter {...defaultProps} isModalOpen={false} />
    );
    expect(screen.getByText("Filters")).toBeInTheDocument();
  });

  it("renders filter options when open", async () => {
    render(<RoomListingFilter {...defaultProps} />);
    await screen.findByText("Deluxe Room");
    expect(screen.getByText("Deluxe Room")).toBeInTheDocument();
    expect(screen.getByText("Suite")).toBeInTheDocument();
    expect(screen.getByText("Private Pool")).toBeInTheDocument();
    expect(screen.getByText("Ocean View")).toBeInTheDocument();
  });

  it("renders apply and clear all buttons", async () => {
    render(<RoomListingFilter {...defaultProps} />);
    await screen.findByText("Deluxe Room");
    expect(screen.getByText("Apply")).toBeInTheDocument();
    expect(screen.getByText("Clear all")).toBeInTheDocument();
  });

  it("calls onApply when Apply is clicked", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(<RoomListingFilter {...defaultProps} onApply={onApply} />);
    await screen.findByText("Deluxe Room");
    await user.click(screen.getByText("Apply"));
    expect(onApply).toHaveBeenCalled();
  });
});
