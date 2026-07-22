import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PriceSummaryModal } from "./price-summary-modal";

describe("PriceSummaryModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    roomPrice: 12000,
    taxesAndFees: 3000,
    payToday: 15000,
    payAtHotel: 5000,
    totalCost: 20000,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(
      <PriceSummaryModal {...defaultProps} isOpen={false} />
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders title and price summary when open", async () => {
    render(<PriceSummaryModal {...defaultProps} />);
    await screen.findByText("Price Summary");
    expect(screen.getByText("Price Summary")).toBeInTheDocument();
  });

  it("renders room price", async () => {
    render(<PriceSummaryModal {...defaultProps} />);
    await screen.findByText("Price Summary");
    expect(screen.getByText("12,000")).toBeInTheDocument();
  });

  it("renders tax breakdown", async () => {
    render(<PriceSummaryModal {...defaultProps} />);
    await screen.findByText("Price Summary");
    expect(screen.getByText("VAT")).toBeInTheDocument();
    expect(screen.getByText("Fees")).toBeInTheDocument();
  });

  it("renders pay today and pay at hotel sections", async () => {
    render(<PriceSummaryModal {...defaultProps} />);
    await screen.findByText("Price Summary");
    expect(screen.getByText("Pay Today")).toBeInTheDocument();
    expect(screen.getByText("Pay at Hotel")).toBeInTheDocument();
  });

  it("renders total cost", async () => {
    render(<PriceSummaryModal {...defaultProps} />);
    await screen.findByText("Price Summary");
    expect(screen.getByText("Total cost of stay")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(<PriceSummaryModal {...defaultProps} onClose={onClose} />);
    await screen.findByText("Price Summary");
    await user.click(screen.getByLabelText("Close modal"));
    expect(onClose).toHaveBeenCalled();
  });

  it("renders discount when discountAmount > 0", async () => {
    render(<PriceSummaryModal {...defaultProps} discountAmount={2000} />);
    await screen.findByText("Price Summary");
    expect(screen.getByText("D$ Discounts Applied")).toBeInTheDocument();
    expect(screen.getByText(/-2,000/)).toBeInTheDocument();
  });
});
