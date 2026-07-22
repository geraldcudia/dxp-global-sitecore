import React from "react";
import { render, screen } from "@testing-library/react";
import { BookingConfirmationPaymentSummary } from "./BookingConfirmationPaymentSummary";

describe("BookingConfirmationPaymentSummary", () => {
  it("renders paid today and pay at hotel labels", () => {
    render(
      <BookingConfirmationPaymentSummary
        fields={{
          paidTodayLabel: "Paid Today",
          payAtHotelLabel: "Pay at Hotel",
        }}
      />
    );
    expect(screen.getByText("Paid Today")).toBeInTheDocument();
    expect(screen.getByText("Pay at Hotel")).toBeInTheDocument();
  });

  it("renders amounts and currencies", () => {
    render(
      <BookingConfirmationPaymentSummary
        fields={{
          paidTodayLabel: "Paid Today",
          payAtHotelLabel: "Pay at Hotel",
        }}
        data={{
          paidTodayAmount: "15,000",
          paidTodayCurrency: "THB",
          cityTaxAmount: "500",
          cityTaxCurrency: "THB",
        }}
      />
    );
    expect(screen.getByText("15,000")).toBeInTheDocument();
    expect(screen.getByText("THB")).toBeInTheDocument();
  });

  it("renders title", () => {
    render(
      <BookingConfirmationPaymentSummary
        fields={{
          title: "Payment Summary",
          paidTodayLabel: "Paid Today",
        }}
      />
    );
    expect(screen.getByText("Payment Summary")).toBeInTheDocument();
  });

  it("renders download invoice link", () => {
    render(
      <BookingConfirmationPaymentSummary
        fields={{
          paidTodayLabel: "Paid Today",
          downloadInvoiceLabel: "Get Invoice",
        }}
        data={{ invoiceUrl: "/invoice.pdf" }}
      />
    );
    expect(screen.getByText("Get Invoice")).toBeInTheDocument();
  });

  it("returns null when no labels provided", () => {
    const { container } = render(
      <BookingConfirmationPaymentSummary fields={{}} />
    );
    expect(container.innerHTML).toBe("");
  });
});
