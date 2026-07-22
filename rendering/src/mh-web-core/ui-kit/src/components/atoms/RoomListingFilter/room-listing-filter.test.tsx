import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RoomListingFilter } from "./room-listing-filter";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("RoomListingFilter", () => {
  const defaultProps = {
    isModalOpen: true,
    onApply: jest.fn(),
    onClearAll: jest.fn(),
    onCurrencyChange: jest.fn(),
    selectedValues: {
      priceRange: [0, 50000] as [number, number],
      roomTypes: [] as string[],
      roomAmenities: [] as string[],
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
    currencies: ["THB", "USD", "GBP"],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("always renders filter bar and handles currency dropdown selection", async () => {
    const user = userEvent.setup();
    const onCurrencyChange = jest.fn();
    render(
      <RoomListingFilter
        {...defaultProps}
        isModalOpen={false}
        onCurrencyChange={onCurrencyChange}
      />
    );

    expect(screen.getByText("Filters")).toBeInTheDocument();

    // Toggle currency dropdown (the button has aria-label "Select currency")
    const currencyBtn = screen.getByLabelText("Select currency");
    await user.click(currencyBtn);

    // Click "USD" option inside open listbox
    const usdOption = screen.getByRole("option", { name: "USD" }).querySelector("button");
    expect(usdOption).toBeInTheDocument();
    await user.click(usdOption!);

    expect(onCurrencyChange).toHaveBeenCalledWith("USD");
  });

  it("renders filter options when open and allows toggling checkboxes", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(<RoomListingFilter {...defaultProps} onApply={onApply} />);

    expect(screen.getByText("Deluxe Room")).toBeInTheDocument();
    expect(screen.getByText("Private Pool")).toBeInTheDocument();

    // Click on Deluxe Room checkbox button
    const deluxeCheckbox = screen.getByRole("button", { name: /Deluxe Room/i });
    await user.click(deluxeCheckbox);

    // Click on Private Pool checkbox button
    const poolCheckbox = screen.getByRole("button", { name: /Private Pool/i });
    await user.click(poolCheckbox);

    // Click Apply
    const applyBtn = screen.getByRole("button", { name: "Apply" });
    await user.click(applyBtn);

    expect(onApply).toHaveBeenCalledWith({
      priceRange: [0, 50000],
      roomTypes: ["deluxe"],
      roomAmenities: ["pool"],
    });
  });

  it("allows clearing all selections and closing modal", async () => {
    const user = userEvent.setup();
    const onClearAll = jest.fn();
    render(
      <RoomListingFilter
        {...defaultProps}
        selectedValues={{
          priceRange: [0, 50000],
          roomTypes: ["deluxe"],
          roomAmenities: ["pool"],
        }}
        onClearAll={onClearAll}
      />
    );

    // Checkbox should be checked, test Clear All
    const clearBtn = screen.getByRole("button", { name: "Clear all" });
    await user.click(clearBtn);
    expect(onClearAll).toHaveBeenCalledTimes(1);

    // Close button click
    const closeBtn = screen.getByTestId("icon-close").closest("button");
    expect(closeBtn).toBeInTheDocument();
    await user.click(closeBtn!);
  });

  it("handles opening the filter modal from the filters bar button", async () => {
    const user = userEvent.setup();
    const onModalOpenChange = jest.fn();
    render(
      <RoomListingFilter
        {...defaultProps}
        isModalOpen={false}
        onModalOpenChange={onModalOpenChange}
      />
    );

    const filtersBtn = screen.getByRole("button", { name: /Filters/i });
    await user.click(filtersBtn);
  });
});
