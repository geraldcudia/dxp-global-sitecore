import React from "react";
import { render, screen } from "@testing-library/react";
import { BookingConfirmationContainer } from "./BookingConfirmationContainer";
import { defaultProps } from "./BookingConfirmationContainer.mock";

describe("BookingConfirmationContainer", () => {
  it("renders banner section", () => {
    render(<BookingConfirmationContainer {...defaultProps} />);
    expect(screen.getByText(/Your Phuket Countdown Starts Now./)).toBeInTheDocument();
  });

  it("renders summary section", () => {
    render(<BookingConfirmationContainer {...defaultProps} />);
    expect(screen.getByText(/Your Stay/)).toBeInTheDocument();
  });

  it("renders payment summary section", () => {
    render(<BookingConfirmationContainer {...defaultProps} />);
    expect(screen.getByText(/Price Summary/)).toBeInTheDocument();
    expect(screen.getByText(/You've paid today/)).toBeInTheDocument();
  });

  it("renders loyalty summary section", () => {
    render(<BookingConfirmationContainer {...defaultProps} />);
    expect(screen.getByText(/You saved/)).toBeInTheDocument();
    expect(screen.getByText(/You earned/)).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    const { container } = render(
      <BookingConfirmationContainer {...defaultProps} className="custom-class" />
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("can hide sections by passing undefined", () => {
    render(
      <BookingConfirmationContainer
        {...defaultProps}
        summary={undefined}
        paymentSummary={undefined}
        loyaltySummary={undefined}
      />
    );
    expect(screen.queryByText(/Your Stay/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Price Summary/)).not.toBeInTheDocument();
    expect(screen.queryByText(/You saved/)).not.toBeInTheDocument();
  });
});
