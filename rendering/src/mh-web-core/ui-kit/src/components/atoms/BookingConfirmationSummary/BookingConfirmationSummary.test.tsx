import React from "react";
import { render, screen } from "@testing-library/react";
import { BookingConfirmationSummary } from "./BookingConfirmationSummary";

describe("BookingConfirmationSummary", () => {
  it("renders section label and hotel name", () => {
    render(
      <BookingConfirmationSummary
        fields={{
          sectionLabel: "Booking Details",
          hotelName: "Anantara Resort",
        }}
      />
    );
    expect(screen.getByText("Booking Details")).toBeInTheDocument();
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
  });

  it("renders location", () => {
    render(
      <BookingConfirmationSummary
        fields={{
          sectionLabel: "Details",
          hotelName: "Resort",
          locationLabel: { value: "Phuket, Thailand" },
        }}
      />
    );
    expect(screen.getByText("Phuket, Thailand")).toBeInTheDocument();
  });

  it("renders check-in and check-out data", () => {
    render(
      <BookingConfirmationSummary
        fields={{ sectionLabel: "Details", hotelName: "Resort" }}
        data={{
          checkIn: {
            label: "Check-in",
            value: "14 Jun 2026",
            subtitle: "3:00 PM",
          },
          checkOut: {
            label: "Check-out",
            value: "17 Jun 2026",
            subtitle: "12:00 PM",
          },
        }}
      />
    );
    expect(screen.getByText("Check-in")).toBeInTheDocument();
    expect(screen.getByText("14 Jun 2026")).toBeInTheDocument();
    expect(screen.getByText("3:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Check-out")).toBeInTheDocument();
    expect(screen.getByText("17 Jun 2026")).toBeInTheDocument();
  });

  it("renders modify booking button", () => {
    const onModify = jest.fn();
    render(
      <BookingConfirmationSummary
        fields={{
          sectionLabel: "Details",
          hotelName: "Resort",
          modifyBookingLabel: "Modify Booking",
        }}
        onModifyBooking={onModify}
      />
    );
    expect(screen.getByText("Modify Booking")).toBeInTheDocument();
  });

  it("returns null when no section label and no hotel name", () => {
    const { container } = render(
      <BookingConfirmationSummary fields={{}} />
    );
    expect(container.innerHTML).toBe("");
  });
});
