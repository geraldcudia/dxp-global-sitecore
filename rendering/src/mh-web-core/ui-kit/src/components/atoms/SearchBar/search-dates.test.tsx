import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import dayjs from "dayjs";
import { SearchDates } from "./search-dates";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("SearchDates", () => {
  const startDate = dayjs().add(1, "day").startOf("day");
  const endDate = dayjs().add(3, "day").startOf("day");

  const defaultProps = {
    startDate,
    endDate,
    onChange: jest.fn(),
    variant: "light" as const,
    activeDropdown: null as string | null,
    setActiveDropdown: jest.fn(),
    dropdownRef: React.createRef<HTMLDivElement>(),
    label: "Dates",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders correctly with formatted initial dates", () => {
    render(<SearchDates {...defaultProps} />);
    expect(screen.getByText("Dates")).toBeInTheDocument();
    
    const formattedRange = `${startDate.format("D MMM")} - ${endDate.format("D MMM")}`;
    expect(screen.getByText(formattedRange)).toBeInTheDocument();
  });

  it("opens the dropdown when the open button is clicked", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchDates
        {...defaultProps}
        setActiveDropdown={setActiveDropdown}
      />
    );

    const toggleBtn = screen.getByText("Dates").closest("button");
    await user.click(toggleBtn!);
    expect(setActiveDropdown).toHaveBeenCalledWith("dates");
  });

  it("renders the calendars and allows navigation across months when active", async () => {
    const user = userEvent.setup();
    render(
      <SearchDates
        {...defaultProps}
        activeDropdown="dates"
      />
    );

    // Should display the current month name
    const currentMonthLabel = startDate.format("MMMM YYYY");
    expect(screen.getByText(currentMonthLabel)).toBeInTheDocument();

    const nextMonthBtn = screen.getByTestId("icon-arrow-right").closest("button");
    expect(nextMonthBtn).toBeInTheDocument();

    // Click next month
    await user.click(nextMonthBtn!);
    const nextMonthLabel = startDate.add(1, "month").format("MMMM YYYY");
    expect(screen.getByText(nextMonthLabel)).toBeInTheDocument();

    const prevMonthBtn = screen.getByTestId("icon-arrow-left").closest("button");
    // Enable button by clicking or changing state if required, but in test we can click the enabled button
    // Click prev month
    await user.click(prevMonthBtn!);
    expect(screen.getByText(currentMonthLabel)).toBeInTheDocument();
  });

  it("allows selecting new check-in and check-out dates", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(
      <SearchDates
        {...defaultProps}
        activeDropdown="dates"
        onChange={onChange}
      />
    );

    // Click day 27 (future day)
    const day1Btn = screen.getAllByText("27")[0].closest("button");
    expect(day1Btn).toBeInTheDocument();
    await user.click(day1Btn!);

    // Click day 29 (future day)
    const day2Btn = screen.getAllByText("29")[0].closest("button");
    expect(day2Btn).toBeInTheDocument();
    await user.click(day2Btn!);

    // Click Apply button (e.g., "Select 2 Nights")
    const applyBtn = screen.getByRole("button", { name: /Nights/i });
    await user.click(applyBtn);

    expect(onChange).toHaveBeenCalled();
  });

  it("handles Cancel button click to close dropdown without changes", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchDates
        {...defaultProps}
        activeDropdown="dates"
        setActiveDropdown={setActiveDropdown}
      />
    );

    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    await user.click(cancelBtn);
    expect(setActiveDropdown).toHaveBeenCalledWith(null);
  });
});
