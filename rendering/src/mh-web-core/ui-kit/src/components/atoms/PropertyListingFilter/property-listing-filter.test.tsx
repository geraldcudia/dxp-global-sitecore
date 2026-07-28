import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PropertyListingFilter } from "./property-listing-filter";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("PropertyListingFilter", () => {
  const defaultProps = {
    isModalOpen: true,
    onModalOpenChange: jest.fn(),
    onApply: jest.fn(),
    onClearAll: jest.fn(),
    selectedValues: {
      priceRange: [0, 10000] as [number, number],
      starRatings: [] as number[],
      brands: [] as string[],
      amenities: [] as string[],
      propertyTypes: [] as string[],
    },
    priceRangeLimit: { min: 0, max: 10000, currency: "THB" },
    starRatingOptions: [
      { value: 5, label: "5 Stars" },
      { value: 4, label: "4 Stars" },
    ],
    brandOptions: [
      { id: "anantara", name: "Anantara" },
      { id: "avani", name: "Avani" },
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

  it("always renders filter bar and toggles modal open state", async () => {
    const user = userEvent.setup();
    const onModalOpenChange = jest.fn();
    render(
      <PropertyListingFilter
        {...defaultProps}
        isModalOpen={false}
        onModalOpenChange={onModalOpenChange}
      />
    );

    const filtersBtn = screen.getByRole("button", { name: /Filters/i });
    await user.click(filtersBtn);
    expect(onModalOpenChange).toHaveBeenCalledWith(true);
  });

  it("renders filter options when open and handles custom toggles", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(<PropertyListingFilter {...defaultProps} onApply={onApply} />);

    expect(screen.getByText("5 Stars")).toBeInTheDocument();
    expect(screen.getByText("Anantara")).toBeInTheDocument();
    expect(screen.getByText("Pool")).toBeInTheDocument();

    // Toggle star rating 5 stars (button role with appended text)
    const starBtn = screen.getByRole("button", { name: /5 Stars/i });
    await user.click(starBtn);

    // Toggle brand Anantara (standard button)
    const brandBtn = screen.getByRole("button", { name: "Anantara" });
    await user.click(brandBtn);

    // Toggle amenity Pool (standard button with icon prepended)
    const poolBtn = screen.getByRole("button", { name: /Pool/i });
    await user.click(poolBtn);

    // Toggle property type Hotel (checkbox role)
    const hotelBtn = screen.getByRole("checkbox", { name: "Hotel" });
    await user.click(hotelBtn);

    // Click Apply
    const applyBtn = screen.getByRole("button", { name: "Apply" });
    await user.click(applyBtn);

    expect(onApply).toHaveBeenCalledWith({
      priceRange: [0, 10000],
      starRatings: [5],
      brands: ["anantara"],
      amenities: ["pool"],
      propertyTypes: ["hotel"],
      sort: "recommended",
    });
  });

  it("handles changing sort option in dropdown", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(
      <PropertyListingFilter
        {...defaultProps}
        onApply={onApply}
        sortOptions={[
          { id: "recommended", label: "Recommended" },
          { id: "price-low-to-high", label: "Price: Low to High" },
        ]}
      />
    );

    // Open sort dropdown trigger button
    const sortBtn = screen.getByRole("button", { name: /Recommended/i });
    await user.click(sortBtn);

    // Click on alternative sort option in listbox
    const lowToHighOption = screen.getByRole("option", { name: "Price: Low to High" });
    await user.click(lowToHighOption);

    // Click Apply
    const applyBtn = screen.getByRole("button", { name: "Apply" });
    await user.click(applyBtn);

    expect(onApply).toHaveBeenCalledWith({
      priceRange: [0, 10000],
      starRatings: [],
      brands: [],
      amenities: [],
      propertyTypes: [],
      sort: "price-low-to-high",
    });
  });

  it("manages showing all and less brands when list is long", async () => {
    const user = userEvent.setup();
    const brandOptions = [
      { id: "b1", name: "Brand 1" },
      { id: "b2", name: "Brand 2" },
      { id: "b3", name: "Brand 3" },
      { id: "b4", name: "Brand 4" },
      { id: "b5", name: "Brand 5" },
      { id: "b6", name: "Brand 6" },
      { id: "b7", name: "Brand 7" },
      { id: "b8", name: "Brand 8" },
    ];

    render(
      <PropertyListingFilter
        {...defaultProps}
        brandOptions={brandOptions}
        showMoreBrandsLabel="Show more"
        showLessBrandsLabel="Show less"
      />
    );

    // Clicking "Show more"
    const showMoreBtn = screen.getByRole("button", { name: /Show more/i });
    await user.click(showMoreBtn);

    // Now clicking "Show less"
    const showLessBtn = screen.getByRole("button", { name: /Show less/i });
    await user.click(showLessBtn);
  });

  it("handles clearing all filters successfully", async () => {
    const user = userEvent.setup();
    const onClearAll = jest.fn();
    render(
      <PropertyListingFilter
        {...defaultProps}
        onClearAll={onClearAll}
      />
    );

    const clearBtn = screen.getByRole("button", { name: "Clear all" });
    await user.click(clearBtn);
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });
});
