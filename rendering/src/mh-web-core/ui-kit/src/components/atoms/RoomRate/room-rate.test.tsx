import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RoomRate } from "./room-rate";

const defaultProps = {
  isOpen: true,
  onClose: jest.fn(),
  rates: [
    {
      rateName: "Best Flexible Rate",
      description: "Flexible cancellation",
      currentPrice: 15000,
      currency: "THB",
      badges: ["FREE_CANCELLATION"],
      selectLabel: "Select",
    },
  ],
  memberTierName: "Gold",
  closeAriaLabel: "Close rate details",
};

describe("RoomRate", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(<RoomRate {...defaultProps} isOpen={false} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders rate name when open", () => {
    render(<RoomRate {...defaultProps} />);
    expect(screen.getAllByText("Best Flexible Rate")[0]).toBeInTheDocument();
  });

  it("renders rate description", () => {
    render(<RoomRate {...defaultProps} />);
    expect(screen.getAllByText("Flexible cancellation")[0]).toBeInTheDocument();
  });

  it("renders member tier", () => {
    render(<RoomRate {...defaultProps} />);
    expect(screen.getAllByText("Gold")[0]).toBeInTheDocument();
  });

  it("renders price", () => {
    render(<RoomRate {...defaultProps} />);
    expect(screen.getAllByText("15,000")[0]).toBeInTheDocument();
  });

  it("renders badges", () => {
    render(<RoomRate {...defaultProps} />);
    expect(screen.getAllByText("FREE_CANCELLATION")[0]).toBeInTheDocument();
  });

  it("renders select button", () => {
    render(<RoomRate {...defaultProps} />);
    expect(screen.getAllByText("Select")[0]).toBeInTheDocument();
  });

  it("calls onSelect when select is clicked", async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();
    const rates = [{ ...defaultProps.rates[0], onSelect }];
    render(<RoomRate {...defaultProps} rates={rates} />);
    await user.click(screen.getAllByText("Select")[0]);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(<RoomRate {...defaultProps} onClose={onClose} />);
    await user.click(screen.getAllByLabelText("Close rate details")[0]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders original price when provided", () => {
    const rates = [{ ...defaultProps.rates[0], originalPrice: 20000 }];
    render(<RoomRate {...defaultProps} rates={rates} />);
    expect(screen.getAllByText("20,000")[0]).toBeInTheDocument();
  });

  it("renders breakfast addon when provided", () => {
    const rates = [
      { ...defaultProps.rates[0], breakfastAddonPrice: 500, breakfastAddonLabel: "Add breakfast" },
    ];
    render(<RoomRate {...defaultProps} rates={rates} />);
    expect(screen.getAllByText("Add breakfast")[0]).toBeInTheDocument();
    expect(screen.getAllByText("+500")[0]).toBeInTheDocument();
  });

  it("calls onBreakfastToggle when breakfast checkbox is toggled", async () => {
    const user = userEvent.setup();
    const onBreakfastToggle = jest.fn();
    const rates = [
      {
        ...defaultProps.rates[0],
        breakfastAddonPrice: 500,
        breakfastAddonLabel: "Add breakfast",
        onBreakfastToggle,
      },
    ];
    render(<RoomRate {...defaultProps} rates={rates} />);
    const checkbox = screen.getAllByRole("checkbox")[0];
    await user.click(checkbox);
    expect(onBreakfastToggle).toHaveBeenCalledWith(true);
    await user.click(checkbox);
    expect(onBreakfastToggle).toHaveBeenCalledWith(false);
  });
});
