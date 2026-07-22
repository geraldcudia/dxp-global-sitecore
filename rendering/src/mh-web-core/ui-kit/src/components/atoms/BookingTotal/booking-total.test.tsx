import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingTotal } from "./booking-total";

const defaultProps = {
  payToday: 15000,
  onPayNow: jest.fn(),
  isPriceSummaryModalOpen: false,
  onOpenPriceSummary: jest.fn(),
  onClosePriceSummary: jest.fn(),
  priceSummaryProps: {
    roomPrice: 12000,
    roomName: "Deluxe Villa",
    stayDetails: "3 nights",
    breakfastIncluded: true,
    taxesAndFees: 3000,
    vat: 2000,
    fees: 1000,
    payAtHotel: 5000,
    totalCost: 20000,
  },
};

describe("BookingTotal", () => {
  it("renders pay today amount", () => {
    render(<BookingTotal {...defaultProps} />);
    expect(screen.getAllByText("15,000").length).toBeGreaterThanOrEqual(1);
  });

  it("renders default currency", () => {
    render(<BookingTotal {...defaultProps} />);
    expect(screen.getAllByText("THB").length).toBeGreaterThanOrEqual(1);
  });

  it("renders custom currency", () => {
    render(<BookingTotal {...defaultProps} currency="USD" />);
    expect(screen.getAllByText("USD").length).toBeGreaterThanOrEqual(1);
  });

  it("renders Pay Now button", () => {
    render(<BookingTotal {...defaultProps} />);
    expect(screen.getAllByRole("button", { name: "Pay Now" }).length).toBeGreaterThanOrEqual(1);
  });

  it("calls onPayNow when Pay Now is clicked", async () => {
    const user = userEvent.setup();
    const onPayNow = jest.fn();
    render(<BookingTotal {...defaultProps} onPayNow={onPayNow} />);
    await user.click(screen.getAllByRole("button", { name: "Pay Now" })[0]);
    expect(onPayNow).toHaveBeenCalledTimes(1);
  });

  it("renders price breakdown link", () => {
    render(<BookingTotal {...defaultProps} />);
    expect(screen.getAllByText("Price Breakdown").length).toBeGreaterThanOrEqual(1);
  });

  it("renders custom labels", () => {
    render(
      <BookingTotal
        {...defaultProps}
        payTodayLabel="Amount Due"
        payNowLabel="Confirm Payment"
        priceBreakdownLinkLabel="View Details"
      />
    );
    expect(screen.getAllByText("Amount Due").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole("button", { name: "Confirm Payment" }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("View Details").length).toBeGreaterThanOrEqual(1);
  });
});
