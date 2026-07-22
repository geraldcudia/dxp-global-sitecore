import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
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

  const defaultProps = {
    hotelDetails: defaultHotelDetails,
    pricing: defaultPricing,
    onPayNow: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the booking container layout and items", () => {
    render(<BookingContainer {...defaultProps} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
    expect(screen.getByText("Thu 14 Jun")).toBeInTheDocument();
    expect(screen.getByText("Guest Details")).toBeInTheDocument();
  });

  it("handles guest additions and removals within state", async () => {
    const user = userEvent.setup();
    render(<BookingContainer {...defaultProps} />);

    // Click "ADD MORE GUESTS"
    const addGuestBtn = screen.getByRole("button", { name: "ADD MORE GUESTS" });
    await user.click(addGuestBtn);

    // Verify supplementary guest form block is rendered
    expect(screen.getByText("Additional Guest 2")).toBeInTheDocument();

    // Click "Remove" guest (triggers handleRemoveGuest)
    const removeBtn = screen.getByRole("button", { name: "Remove" });
    await user.click(removeBtn);

    expect(screen.queryByText("Additional Guest 2")).not.toBeInTheDocument();
  });

  it("triggers form validation and shows errors when Pay Now is clicked with invalid inputs", async () => {
    const user = userEvent.setup();
    const onPayNow = jest.fn();
    render(<BookingContainer {...defaultProps} onPayNow={onPayNow} />);

    // Clear and input invalid inputs (FirstName/LastName starts empty inside container, triggering validation)
    const payNowBtn = screen.getAllByRole("button", { name: "Pay Now" })[0];
    await user.click(payNowBtn);

    // Should stay on page and trigger showAllErrors (onPayNow not called)
    expect(onPayNow).not.toHaveBeenCalled();
  });

  it("triggers handlePayNow successfully when fields are filled and valid", async () => {
    const user = userEvent.setup();
    const onPayNow = jest.fn();
    render(<BookingContainer {...defaultProps} onPayNow={onPayNow} />);

    // Fill in valid details
    const firstNameInput = screen.getByPlaceholderText("First Name");
    const lastNameInput = screen.getByPlaceholderText("Last Name");
    const emailInput = screen.getByPlaceholderText("Email Address");
    const phoneInput = screen.getByPlaceholderText("06-666-6666");

    fireEvent.change(firstNameInput, { target: { value: "John" } });
    fireEvent.change(lastNameInput, { target: { value: "Doe" } });
    fireEvent.change(emailInput, { target: { value: "john@example.com" } });
    fireEvent.change(phoneInput, { target: { value: "1234567890" } });

    // Click Pay Now
    const payNowBtn = screen.getAllByRole("button", { name: "Pay Now" })[0];
    await user.click(payNowBtn);

    expect(onPayNow).toHaveBeenCalledTimes(1);
  });

  it("manages applying and toggling promo codes successfully", async () => {
    const user = userEvent.setup();
    render(<BookingContainer {...defaultProps} />);

    const promoInput = screen.getByPlaceholderText("Promo Code");
    const applyBtn = screen.getByRole("button", { name: "Apply" });

    // Test empty code validation error
    await user.click(applyBtn);
    expect(screen.getByText("Please enter a valid promotional code.")).toBeInTheDocument();

    // Test entering and applying invalid code
    fireEvent.change(promoInput, { target: { value: "invalid" } });
    await user.click(applyBtn);
    expect(screen.getByText("This promotional code has expired or is invalid.")).toBeInTheDocument();

    // Test entering and applying valid code
    fireEvent.change(promoInput, { target: { value: "WELCOME100" } });
    await user.click(applyBtn);

    // Verify it is applied (button text shifts to "Remove")
    const removePromoBtn = screen.getByRole("button", { name: "Remove" });
    expect(removePromoBtn).toBeInTheDocument();

    // Click remove
    await user.click(removePromoBtn);
    expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
  });

  it("handles discovery dollars applying logic", async () => {
    const user = userEvent.setup();
    render(<BookingContainer {...defaultProps} />);

    // Toggle discovery dollars checkbox/switch
    const toggleButtons = screen.getAllByRole("button");
    const toggleButton = toggleButtons.find((btn) => btn.className.includes("rounded-full"));
    expect(toggleButton).toBeDefined();

    // Toggle ON
    await user.click(toggleButton!);

    // Open discovery modal
    const selectAmountBtn = screen.getByText("Select amount");
    await user.click(selectAmountBtn);

    // Apply amount (DiscoveryModal is open, click Apply inside modal)
    const applyAmountBtn = screen.getAllByRole("button", { name: "Apply" })[1];
    await user.click(applyAmountBtn);

    // Toggle OFF
    await user.click(toggleButton!);
  });
});
