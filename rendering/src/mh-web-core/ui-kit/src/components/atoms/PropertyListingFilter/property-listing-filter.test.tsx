import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PropertyListingFilter } from "./property-listing-filter";

describe("PropertyListingFilter", () => {
  const defaultProps = {
    isModalOpen: true,
    onModalOpenChange: jest.fn(),
    onApply: jest.fn(),
    onClearAll: jest.fn(),
    selectedValues: {
      priceRange: [0, 10000] as [number, number],
      starRatings: [],
      brands: [],
      amenities: [],
      propertyTypes: [],
    },
    priceRangeLimit: { min: 0, max: 10000, currency: "THB" },
    starRatingOptions: [
      { value: 5, label: "5 Stars" },
      { value: 4, label: "4 Stars" },
    ],
    brandOptions: [
      { id: "anantara", name: "Anantara" },
    ],
    amenityOptions: [
      { id: "pool", label: "Pool", iconName: "pool" },
      { id: "wifi", label: "WiFi", iconName: "wifi" },
    ],
    propertyTypeOptions: [
      { id: "hotel", label: "Hotel" },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("always renders filter bar", () => {
    const { container } = render(
      <PropertyListingFilter {...defaultProps} isModalOpen={false} />
    );
    expect(screen.getByText("Filters")).toBeInTheDocument();
  });

  it("renders filter options when open", async () => {
    render(<PropertyListingFilter {...defaultProps} />);
    await screen.findByText("5 Stars");
    expect(screen.getByText("5 Stars")).toBeInTheDocument();
    expect(screen.getByText("4 Stars")).toBeInTheDocument();
    expect(screen.getByText("Anantara")).toBeInTheDocument();
    expect(screen.getByText("Pool")).toBeInTheDocument();
    expect(screen.getByText("WiFi")).toBeInTheDocument();
  });

  it("renders apply button", async () => {
    render(<PropertyListingFilter {...defaultProps} />);
    await screen.findByText("5 Stars");
    expect(screen.getByText("Apply")).toBeInTheDocument();
  });

  it("calls onApply when Apply is clicked", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(<PropertyListingFilter {...defaultProps} onApply={onApply} />);
    await screen.findByText("5 Stars");
    await user.click(screen.getByText("Apply"));
    expect(onApply).toHaveBeenCalled();
  });

  it("calls onModalOpenChange when close button is clicked", async () => {
    const user = userEvent.setup();
    const onModalOpenChange = jest.fn();
    render(
      <PropertyListingFilter
        {...defaultProps}
        onModalOpenChange={onModalOpenChange}
      />
    );
    await screen.findByText("5 Stars");
    const closeButton = screen.getByRole("button", { name: "Close Filters" });
    await user.click(closeButton);
    expect(onModalOpenChange).toHaveBeenCalledWith(false);
  });
});
