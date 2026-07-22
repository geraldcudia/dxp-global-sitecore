import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchRoomsGuests } from "./search-rooms-guests";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("SearchRoomsGuests", () => {
  const defaultProps = {
    rooms: 1,
    roomDetail: [{ adult: 2, child: 1, infant: 0 }],
    onChange: jest.fn(),
    variant: "light" as const,
    activeDropdown: null as string | null,
    setActiveDropdown: jest.fn(),
    dropdownRef: React.createRef<HTMLDivElement>(),
    label: "Rooms & Guests",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the toggle button with guest strings correctly", () => {
    render(<SearchRoomsGuests {...defaultProps} />);
    expect(screen.getByText("Rooms & Guests")).toBeInTheDocument();
    expect(screen.getByText("1 Room, 3 Guests")).toBeInTheDocument();
  });

  it("opens the dropdown when the toggle button is clicked", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchRoomsGuests
        {...defaultProps}
        setActiveDropdown={setActiveDropdown}
      />
    );

    const toggleBtn = screen.getByText("Rooms & Guests").closest("button");
    await user.click(toggleBtn!);
    expect(setActiveDropdown).toHaveBeenCalledWith("guests");
  });

  it("renders dropdown contents and allows room addition/subtraction when open", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    const setActiveDropdown = jest.fn();
    render(
      <SearchRoomsGuests
        {...defaultProps}
        activeDropdown="guests"
        onChange={onChange}
        setActiveDropdown={setActiveDropdown}
      />
    );

    expect(screen.getByText("Rooms")).toBeInTheDocument();

    // Query all plus and minus buttons inside the open dropdown
    const minusBtns = screen.getAllByTestId("icon-minus");
    const plusBtns = screen.getAllByTestId("icon-plus");

    // Click plus for Rooms (the first plus button)
    await user.click(plusBtns[0].closest("button")!);
    
    // Clicking Apply to save changes and triggers onChange
    const applyBtn = screen.getByRole("button", { name: "Apply" });
    await user.click(applyBtn);
    
    expect(onChange).toHaveBeenCalledWith(2, [
      { adult: 2, child: 1, infant: 0 },
      { adult: 1, child: 0, infant: 0 },
    ]);
  });

  it("allows changing adults, children, and infants inside room details", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(
      <SearchRoomsGuests
        {...defaultProps}
        activeDropdown="guests"
        onChange={onChange}
      />
    );

    const plusBtns = screen.getAllByTestId("icon-plus");
    const minusBtns = screen.getAllByTestId("icon-minus");

    // Rooms Plus: plusBtns[0]
    // Room 1 Adults Plus: plusBtns[1]
    // Room 1 Children Plus: plusBtns[2]
    // Room 1 Infants Plus: plusBtns[3]

    // Add children and infants
    await user.click(plusBtns[2].closest("button")!); // add child (should be 2)
    await user.click(plusBtns[3].closest("button")!); // add infant (should be 1)

    // Remove an adult
    await user.click(minusBtns[1].closest("button")!); // remove adult (should be 1)

    const applyBtn = screen.getByRole("button", { name: "Apply" });
    await user.click(applyBtn);

    expect(onChange).toHaveBeenCalledWith(1, [
      { adult: 1, child: 2, infant: 1 },
    ]);
  });

  it("disables Apply button when any room has 0 adults", async () => {
    const user = userEvent.setup();
    render(
      <SearchRoomsGuests
        {...defaultProps}
        activeDropdown="guests"
      />
    );

    const minusBtns = screen.getAllByTestId("icon-minus");
    
    // Decrement adults to 0 (Room 1 adults is second minus button index 1)
    await user.click(minusBtns[1].closest("button")!);
    await user.click(minusBtns[1].closest("button")!); // now 0 adults

    const applyBtn = screen.getByRole("button", { name: "Apply" });
    expect(applyBtn).toBeDisabled();
  });

  it("handles Cancel button click to close dropdown without changes", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchRoomsGuests
        {...defaultProps}
        activeDropdown="guests"
        setActiveDropdown={setActiveDropdown}
      />
    );

    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    await user.click(cancelBtn);
    expect(setActiveDropdown).toHaveBeenCalledWith(null);
  });
});
