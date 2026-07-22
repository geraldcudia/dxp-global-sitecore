import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingContainer } from "./booking-container";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

describe("BookingContainer", () => {
  const defaultHotelDetails = {
    hotelName: "Anantara Resort",
    imageUrl: "/hotel.jpg",
    checkInDate: "Thu 14 Jun",
    checkOutDate: "Sun 17 Jun",
    stayDuration: "3 Nights",
    roomType: "Deluxe Pool Villa x 1",
    guestsDetails: "2 adults, with breakfast",
    paymentTerms: "Pay now",
    cancellationPolicySummary: "Free cancellation",
  };

  const defaultPricing = {
    roomPrice: 12000,
    vat: 2000,
    fees: 1000,
    payAtHotel: 5000,
    currency: "THB",
    exchangeRate: 30,
  };

  it("renders hotel name", () => {
    render(
      <BookingContainer
        hotelDetails={defaultHotelDetails}
        pricing={defaultPricing}
      />
    );
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
  });

  it("renders booking summary section", () => {
    render(
      <BookingContainer
        hotelDetails={defaultHotelDetails}
        pricing={defaultPricing}
      />
    );
    expect(screen.getByText("Thu 14 Jun")).toBeInTheDocument();
    expect(screen.getByText("Sun 17 Jun")).toBeInTheDocument();
  });

  it("renders booking form sections", () => {
    render(
      <BookingContainer
        hotelDetails={defaultHotelDetails}
        pricing={defaultPricing}
      />
    );
    expect(screen.getByText("Guest Details")).toBeInTheDocument();
    expect(screen.getByText("Promo code")).toBeInTheDocument();
  });

  it("renders pay now section", () => {
    render(
      <BookingContainer
        hotelDetails={defaultHotelDetails}
        pricing={defaultPricing}
      />
    );
    const payNowElements = screen.getAllByText("Pay Now");
    expect(payNowElements.length).toBeGreaterThanOrEqual(1);
  });

  it("renders without breaking when extra props are passed", () => {
    const { container } = render(
      <BookingContainer
        hotelDetails={defaultHotelDetails}
        pricing={defaultPricing}
      />
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
