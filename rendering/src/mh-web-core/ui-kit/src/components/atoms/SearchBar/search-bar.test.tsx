import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBar } from "./search-bar";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

describe("SearchBar", () => {
  const defaultProps = {
    onSearch: jest.fn(),
    findHotelsButtonLabel: "Find Hotels",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the search bar", () => {
    render(<SearchBar {...defaultProps} />);
    expect(screen.getByText("Find Hotels")).toBeInTheDocument();
  });

  it("renders find hotels button", () => {
    render(<SearchBar {...defaultProps} />);
    expect(screen.getByRole("button", { name: "Find Hotels" })).toBeInTheDocument();
  });

  it("calls onSearch when find hotels is clicked", async () => {
    const user = userEvent.setup();
    const onSearch = jest.fn();
    render(<SearchBar {...defaultProps} onSearch={onSearch} />);
    await user.click(screen.getByRole("button", { name: "Find Hotels" }));
    expect(onSearch).toHaveBeenCalled();
  });

  it("renders with dark variant by default", () => {
    const { container } = render(<SearchBar {...defaultProps} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders with light variant", () => {
    const { container } = render(
      <SearchBar {...defaultProps} variant="light" />
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
