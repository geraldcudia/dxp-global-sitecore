import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchStayType } from "./search-stay-type";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("SearchStayType", () => {
  const defaultProps = {
    selectedStayTypes: [] as string[],
    onChange: jest.fn(),
    label: "Select Stay Types",
    variant: "light" as const,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the label and options correctly", () => {
    render(<SearchStayType {...defaultProps} />);
    expect(screen.getByText("Select Stay Types")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Beach/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Wellness/i })).toBeInTheDocument();
  });

  it("triggers onChange with item added when unselected option is clicked", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<SearchStayType {...defaultProps} selectedStayTypes={["beach"]} onChange={onChange} />);

    // Click Wellness (add to selected)
    const wellnessBtn = screen.getByRole("button", { name: /Wellness/i });
    await user.click(wellnessBtn);
    expect(onChange).toHaveBeenCalledWith(["beach", "wellness"]);
  });

  it("triggers onChange with item removed when already selected option is clicked", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<SearchStayType {...defaultProps} selectedStayTypes={["beach", "wellness"]} onChange={onChange} />);

    // Click Beach (remove from selected)
    const beachBtn = screen.getByRole("button", { name: /Beach/i });
    await user.click(beachBtn);
    expect(onChange).toHaveBeenCalledWith(["wellness"]);
  });

  it("renders only selected options when showSelectedOnly is true", () => {
    render(<SearchStayType {...defaultProps} selectedStayTypes={["beach"]} showSelectedOnly={true} />);
    expect(screen.getByRole("button", { name: /Beach/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Wellness/i })).not.toBeInTheDocument();
  });

  it("returns null when showSelectedOnly is true and no options are selected", () => {
    const { container } = render(<SearchStayType {...defaultProps} selectedStayTypes={[]} showSelectedOnly={true} />);
    expect(container.firstChild).toBeNull();
  });
});
