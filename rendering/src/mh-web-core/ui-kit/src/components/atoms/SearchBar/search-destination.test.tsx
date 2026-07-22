import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchDestination } from "./search-destination";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("SearchDestination", () => {
  const mockSuggestionData = {
    destinations: [
      { id: "1", title: "Phuket", countryName: "Thailand", regionName: "Asia" },
      { id: "2", title: "Bali", countryName: "Indonesia", regionName: "Asia" },
    ],
    properties: [
      { id: "p1", title: "Anantara Siam", cityName: "Bangkok", countryName: "Thailand", regionName: "Asia" },
      { id: "p2", title: "Avani Resort", cityName: "Samui", countryName: "Thailand", regionName: "Asia" },
    ],
  };

  const defaultProps = {
    value: "",
    onChange: jest.fn(),
    variant: "light" as const,
    activeDropdown: null as string | null,
    setActiveDropdown: jest.fn(),
    dropdownRef: React.createRef<HTMLDivElement>(),
    label: "Destination",
    placeholder: "Where to?",
    suggestionData: mockSuggestionData,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("renders correctly with placeholder", () => {
    render(<SearchDestination {...defaultProps} />);
    expect(screen.getByPlaceholderText("Where to?")).toBeInTheDocument();
  });

  it("opens the dropdown on input focus", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchDestination
        {...defaultProps}
        setActiveDropdown={setActiveDropdown}
      />
    );

    const input = screen.getByPlaceholderText("Where to?");
    await user.click(input);
    expect(setActiveDropdown).toHaveBeenCalledWith("destination");
  });

  it("renders current location and trending options when active but query is empty", () => {
    render(
      <SearchDestination
        {...defaultProps}
        activeDropdown="destination"
      />
    );

    expect(screen.getByText("Use my current location")).toBeInTheDocument();
    expect(screen.getByText("Trending Destination")).toBeInTheDocument();
    expect(screen.getByText("Trending Properties")).toBeInTheDocument();
    expect(screen.getByText(/Phuket/i)).toBeInTheDocument();
    expect(screen.getByText(/Anantara Siam/i)).toBeInTheDocument();
  });

  it("calls onChange with current location when clicked", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(
      <SearchDestination
        {...defaultProps}
        activeDropdown="destination"
        onChange={onChange}
      />
    );

    const currentLocationBtn = screen.getByText("Use my current location");
    await user.click(currentLocationBtn);
    expect(onChange).toHaveBeenCalledWith("Bangkok, Thailand");
  });

  it("filters destinations and properties based on input query", () => {
    render(
      <SearchDestination
        {...defaultProps}
        activeDropdown="destination"
        value="Phuket"
      />
    );

    expect(screen.getByText(/Phuket/i)).toBeInTheDocument();
    expect(screen.queryByText(/Bali/i)).not.toBeInTheDocument();
  });

  it("saves selection to recent searches in localStorage", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(
      <SearchDestination
        {...defaultProps}
        activeDropdown="destination"
        value="Phu"
        onChange={onChange}
      />
    );

    const phuketOption = screen.getByText(/Phuket/i);
    await user.click(phuketOption);
    expect(onChange).toHaveBeenCalledWith("Phuket");

    // Verify localStorage save
    const stored = localStorage.getItem("recent_searches");
    expect(stored).toContain("Phuket");
  });
});
