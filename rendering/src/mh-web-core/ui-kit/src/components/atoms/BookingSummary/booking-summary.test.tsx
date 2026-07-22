import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingSummary } from "./booking-summary";

const defaultProps = {
  hotelName: "Anantara Resort",
  imageUrl: "/hotel.jpg",
  checkInDate: "Thu 14 Jun",
  checkOutDate: "Sun 17 Jun",
  stayDuration: "3 Nights",
  roomType: "Deluxe Pool Villa x 1",
  guestsDetails: "2 adults, with breakfast",
  paymentTerms: "Pay now",
  cancellationPolicySummary: "Free cancellation until 11 June",
};

describe("BookingSummary", () => {
  it("renders hotel name", () => {
    render(<BookingSummary {...defaultProps} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
  });

  it("renders check-in and check-out dates", () => {
    render(<BookingSummary {...defaultProps} />);
    expect(screen.getByText("Thu 14 Jun")).toBeInTheDocument();
    expect(screen.getByText("Sun 17 Jun")).toBeInTheDocument();
  });

  it("renders room type and guest details", () => {
    render(<BookingSummary {...defaultProps} />);
    expect(screen.getByText("Deluxe Pool Villa x 1")).toBeInTheDocument();
    expect(screen.getByText("2 adults, with breakfast")).toBeInTheDocument();
  });

  it("renders payment terms and cancellation policy", () => {
    render(<BookingSummary {...defaultProps} />);
    expect(screen.getByText("Pay now")).toBeInTheDocument();
    expect(screen.getByText("Free cancellation until 11 June")).toBeInTheDocument();
  });

  it("renders hotel image", () => {
    render(<BookingSummary {...defaultProps} />);
    const img = screen.getByAltText("Anantara Resort");
    expect(img).toHaveAttribute("src", "/hotel.jpg");
  });

  it("renders default check-in and check-out times", () => {
    render(<BookingSummary {...defaultProps} />);
    expect(screen.getByText("03:00 pm")).toBeInTheDocument();
    expect(screen.getByText(/12:00 pm/)).toBeInTheDocument();
  });

  it("renders custom check-in and check-out times", () => {
    render(
      <BookingSummary
        {...defaultProps}
        checkInTime="02:00 pm"
        checkOutTime="11:00 am"
      />
    );
    expect(screen.getByText("02:00 pm")).toBeInTheDocument();
    expect(screen.getByText("11:00 am, 3 Nights")).toBeInTheDocument();
  });

  it("shows edit button when onEdit is provided", async () => {
    const user = userEvent.setup();
    const onEdit = jest.fn();
    render(<BookingSummary {...defaultProps} onEdit={onEdit} />);
    const editButton = screen.getByRole("button", { name: "Edit" });
    expect(editButton).toBeInTheDocument();
    await user.click(editButton);
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("hides edit button when onEdit is not provided", () => {
    render(<BookingSummary {...defaultProps} />);
    expect(screen.queryByRole("button", { name: "Edit" })).not.toBeInTheDocument();
  });

  it("renders custom labels", () => {
    const onEdit = jest.fn();
    render(
      <BookingSummary
        {...defaultProps}
        onEdit={onEdit}
        checkInLabel="Arrival"
        checkOutLabel="Departure"
        roomsLabel="Accommodation"
        editButtonLabel="Modify"
      />
    );
    expect(screen.getByText("Arrival")).toBeInTheDocument();
    expect(screen.getByText("Departure")).toBeInTheDocument();
    expect(screen.getByText("Accommodation")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Modify" })).toBeInTheDocument();
  });
});
