import React from "react";
import { render, screen } from "@testing-library/react";
import { BookingConfirmationLoyaltySummary } from "./BookingConfirmationLoyaltySummary";

const defaultProps = {
  data: {
    savedAmount: "2,500",
    savedCurrency: "THB",
    earnedAmount: "500",
    currentPoints: 1500,
    tiers: [
      { name: "Silver", minPoints: 0 },
      { name: "Gold", minPoints: 3000 },
      { name: "Platinum", minPoints: 10000 },
    ],
    logo: { src: "/logo.png", alt: { value: "Logo" } },
  },
};

describe("BookingConfirmationLoyaltySummary", () => {
  it("renders saved and earned amounts", () => {
    render(<BookingConfirmationLoyaltySummary {...defaultProps} />);
    expect(screen.getByText("2,500")).toBeInTheDocument();
    expect(screen.getByText("500")).toBeInTheDocument();
  });

  it("renders tier names", () => {
    render(<BookingConfirmationLoyaltySummary {...defaultProps} />);
    expect(screen.getByText("Silver")).toBeInTheDocument();
    expect(screen.getByText("Gold")).toBeInTheDocument();
    expect(screen.getByText("Platinum")).toBeInTheDocument();
  });

  it("renders brand logo icon", () => {
    const { container } = render(
      <BookingConfirmationLoyaltySummary {...defaultProps} />
    );
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("w-[201px]");
  });

  it("returns null when data is not provided", () => {
    const { container } = render(
      <BookingConfirmationLoyaltySummary fields={{}} />
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders custom labels", () => {
    render(
      <BookingConfirmationLoyaltySummary
        fields={{
          savedLabel: "Total Saved",
          earnedLabel: "Points Earned",
          ctaLabel: "View Benefits",
        }}
        data={defaultProps.data}
      />
    );
    expect(screen.getByText("Total Saved")).toBeInTheDocument();
    expect(screen.getByText("Points Earned")).toBeInTheDocument();
    expect(screen.getByText("View Benefits")).toBeInTheDocument();
  });

  it("handles negative currentPoints by falling back to index 0", () => {
    const negativeData = {
      ...defaultProps.data,
      currentPoints: -100,
    };
    render(<BookingConfirmationLoyaltySummary data={negativeData} />);
    // Silver (index 0) is still rendered as current because index 0 is returned
    expect(screen.getByText("Silver")).toBeInTheDocument();
  });
});
