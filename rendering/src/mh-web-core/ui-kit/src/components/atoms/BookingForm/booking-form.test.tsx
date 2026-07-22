import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingForm, validateBookingFields } from "./booking-form";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("BookingForm", () => {
  const defaultProps = {
    guests: [
      {
        firstName: "John",
        lastName: "Doe",
        emailAddress: "john@example.com",
        nationality: "US",
      },
    ],
    onGuestChange: jest.fn(),
    onAddMoreGuests: jest.fn(),
    onRemoveGuest: jest.fn(),
    countryCode: "US",
    phoneNumber: "1234567890",
    onCountryCodeChange: jest.fn(),
    onPhoneNumberChange: jest.fn(),
    promoCode: "",
    isPromoCodeApplied: false,
    onPromoCodeChange: jest.fn(),
    onApplyPromoCode: jest.fn(),
    discoveryDollarsBalance: 50,
    redeemedDiscoveryDollars: 0,
    useDiscoveryDollars: false,
    onToggleDiscoveryDollars: jest.fn(),
    isDiscoveryModalOpen: false,
    onOpenDiscoveryModal: jest.fn(),
    onCloseDiscoveryModal: jest.fn(),
    onApplyDiscoveryDollars: jest.fn(),
    selectedPaymentMethod: "credit-card",
    onSelectPaymentMethod: jest.fn(),
    nationalities: [
      { code: "US", name: "United States" },
      { code: "TH", name: "Thailand" },
    ],
    countryCodes: [
      { code: "US", name: "United States", countryCode: "+1" },
      { code: "TH", name: "Thailand", countryCode: "+66" },
    ],
    firstNameLabel: "First Name",
    lastNameLabel: "Last Name",
    emailLabel: "Email",
    nationalityLabel: "Nationality",
    phoneNumberLabel: "Phone Number",
    addGuestsLabel: "Add Guest",
    promoCodeLabel: "Promo Code",
    promoCodeApplyLabel: "Apply",
    guestDetailsHeading: "Guest Details",
    promoCodeHeading: "Promo Code Heading",
    useDiscoveryDollarsHeading: "Use Discovery Dollars",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the booking form with initial guest details", () => {
    render(<BookingForm {...defaultProps} />);
    
    expect(screen.getByText("Guest Details")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("First Name")).toHaveValue("John");
    expect(screen.getByPlaceholderText("Last Name")).toHaveValue("Doe");
    expect(screen.getByPlaceholderText("Email Address")).toHaveValue("john@example.com");
  });

  it("triggers onGuestChange when fields are modified", () => {
    const onGuestChange = jest.fn();
    render(<BookingForm {...defaultProps} onGuestChange={onGuestChange} />);

    const firstNameInput = screen.getByPlaceholderText("First Name");
    fireEvent.change(firstNameInput, { target: { value: "Alice" } });
    
    expect(onGuestChange).toHaveBeenCalledWith(0, "firstName", "Alice");
  });

  it("allows selecting a nationality from select dropdown", async () => {
    const user = userEvent.setup();
    const onGuestChange = jest.fn();
    render(<BookingForm {...defaultProps} onGuestChange={onGuestChange} />);

    const selects = screen.getAllByRole("combobox");
    // The first dropdown is Nationality
    await user.selectOptions(selects[0], "TH");
    expect(onGuestChange).toHaveBeenCalledWith(0, "nationality", "TH");
  });

  it("triggers onPhoneNumberChange on phone number input modification", () => {
    const onPhoneNumberChange = jest.fn();
    render(<BookingForm {...defaultProps} onPhoneNumberChange={onPhoneNumberChange} />);

    const phoneInput = screen.getByPlaceholderText("06-666-6666");
    fireEvent.change(phoneInput, { target: { value: "0987654321" } });
    expect(onPhoneNumberChange).toHaveBeenCalledWith("0987654321");
  });

  it("triggers onAddMoreGuests when add guests button is clicked", async () => {
    const user = userEvent.setup();
    const onAddMoreGuests = jest.fn();
    render(<BookingForm {...defaultProps} onAddMoreGuests={onAddMoreGuests} />);

    const addBtn = screen.getByText("Add Guest");
    await user.click(addBtn);
    expect(onAddMoreGuests).toHaveBeenCalledTimes(1);
  });

  it("renders additional guest and remove button when multiple guests are provided", async () => {
    const user = userEvent.setup();
    const onRemoveGuest = jest.fn();
    const guests = [
      { firstName: "John", lastName: "Doe", emailAddress: "john@example.com", nationality: "US" },
      { firstName: "Jane", lastName: "Smith", emailAddress: "jane@example.com", nationality: "US" },
    ];
    render(<BookingForm {...defaultProps} guests={guests} onRemoveGuest={onRemoveGuest} />);

    expect(screen.getByText("Additional Guest 2")).toBeInTheDocument();
    const removeBtns = screen.getAllByRole("button", { name: "Remove" });
    expect(removeBtns).toHaveLength(1);
    await user.click(removeBtns[0]);
    expect(onRemoveGuest).toHaveBeenCalledWith(1);
  });

  it("renders promo code and applies when apply clicked", async () => {
    const user = userEvent.setup();
    const onPromoCodeChange = jest.fn();
    const onApplyPromoCode = jest.fn();
    render(
      <BookingForm
        {...defaultProps}
        promoCode="PROMO100"
        onPromoCodeChange={onPromoCodeChange}
        onApplyPromoCode={onApplyPromoCode}
      />
    );

    const promoInput = screen.getByPlaceholderText("Promo Code");
    expect(promoInput).toHaveValue("PROMO100");
    fireEvent.change(promoInput, { target: { value: "PROMO100X" } });
    expect(onPromoCodeChange).toHaveBeenCalledWith("PROMO100X");

    const applyBtn = screen.getByRole("button", { name: "Apply" });
    await user.click(applyBtn);
    expect(onApplyPromoCode).toHaveBeenCalledTimes(1);
  });

  it("handles discovery dollars interactions and modal opening", async () => {
    const user = userEvent.setup();
    const onToggleDiscoveryDollars = jest.fn();
    const onOpenDiscoveryModal = jest.fn();
    render(
      <BookingForm
        {...defaultProps}
        useDiscoveryDollars={true}
        onToggleDiscoveryDollars={onToggleDiscoveryDollars}
        onOpenDiscoveryModal={onOpenDiscoveryModal}
      />
    );

    const buttons = screen.getAllByRole("button");
    const toggleButton = buttons.find((btn) => btn.className.includes("rounded-full"));
    expect(toggleButton).toBeDefined();
    await user.click(toggleButton!);
    expect(onToggleDiscoveryDollars).toHaveBeenCalledWith(false);

    const openModalBtn = screen.getByText("Select amount");
    await user.click(openModalBtn);
    expect(onOpenDiscoveryModal).toHaveBeenCalledTimes(1);
  });

  it("allows selecting all payment methods", async () => {
    const user = userEvent.setup();
    const onSelectPaymentMethod = jest.fn();
    render(<BookingForm {...defaultProps} onSelectPaymentMethod={onSelectPaymentMethod} />);

    // Select Visa
    await user.click(screen.getByText("Visa"));
    expect(onSelectPaymentMethod).toHaveBeenLastCalledWith("visa");

    // Select Credit Card
    await user.click(screen.getByText("Credit card"));
    expect(onSelectPaymentMethod).toHaveBeenLastCalledWith("credit-card");

    // Select Apple Pay
    await user.click(screen.getByText("Apple Pay"));
    expect(onSelectPaymentMethod).toHaveBeenLastCalledWith("apple-pay");

    // Select Google Pay
    await user.click(screen.getByText("Google Pay"));
    expect(onSelectPaymentMethod).toHaveBeenLastCalledWith("google-pay");
  });

  it("toggles all accordion sections on click", async () => {
    const user = userEvent.setup();
    render(<BookingForm {...defaultProps} />);

    const guestDetailsHeader = screen.getByRole("button", { name: /Guest Details/ });
    const promoCodeHeader = screen.getByRole("button", { name: /Promo Code Heading/ });
    const paymentHeader = screen.getByRole("button", { name: /Payment options/ });

    // Toggle them closed/open
    await user.click(guestDetailsHeader);
    await user.click(promoCodeHeader);
    await user.click(paymentHeader);
  });

  it("triggers onCountryCodeChange on country code dropdown selection", async () => {
    const user = userEvent.setup();
    const onCountryCodeChange = jest.fn();
    render(<BookingForm {...defaultProps} onCountryCodeChange={onCountryCodeChange} />);

    const selects = screen.getAllByRole("combobox");
    // The second dropdown is Country/Region Code
    await user.selectOptions(selects[1], "+66");
    expect(onCountryCodeChange).toHaveBeenCalledWith("+66");
  });

  it("triggers input blur and validation states", () => {
    render(<BookingForm {...defaultProps} showAllErrors={true} />);
    const firstNameInput = screen.getByPlaceholderText("First Name");
    fireEvent.blur(firstNameInput);

    const phoneInput = screen.getByPlaceholderText("06-666-6666");
    fireEvent.blur(phoneInput);
  });

  it("runs validateBookingFields correctly", () => {
    const incompleteGuests = [
      { firstName: "", lastName: "", emailAddress: "invalid-email", nationality: "" },
    ];
    const errors = validateBookingFields(incompleteGuests, "");
    expect(errors["guest-0-firstName"]).toBeDefined();
    expect(errors["guest-0-lastName"]).toBeDefined();
    expect(errors["guest-0-emailAddress"]).toBeDefined();
    expect(errors["guest-0-nationality"]).toBeDefined();
    expect(errors["phoneNumber"]).toBeDefined();
  });
});
