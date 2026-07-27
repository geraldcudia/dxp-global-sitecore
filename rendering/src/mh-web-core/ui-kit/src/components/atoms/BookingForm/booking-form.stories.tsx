import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { BookingForm, BookingFormProps, GuestInfo } from "./booking-form";

const meta: Meta<typeof BookingForm> = {
  title: "Atoms/BookingForm",
  component: BookingForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BookingForm>;

const BookingFormWithState: React.FC<Partial<BookingFormProps>> = (props) => {
  // Dynamic Array of Guests State
  const [guests, setGuests] = useState<GuestInfo[]>(
    props.guests || [
      { firstName: "James", lastName: "Sriploy", emailAddress: "j.titanium@gmail.com", nationality: "Thai" },
    ]
  );

  // Booker contact details
  const [countryCode, setCountryCode] = useState(props.countryCode || "+66");
  const [phoneNumber, setPhoneNumber] = useState(props.phoneNumber || "06-666-6666");

  // Promo Code State
  const [promoCode, setPromoCode] = useState(props.promoCode || "");
  const [isPromoApplied, setIsPromoApplied] = useState(props.isPromoCodeApplied || false);
  const [promoError, setPromoCodeError] = useState(props.promoCodeError || "");

  // Discovery Dollars State
  const [useD$, setUseDiscoveryDollars] = useState(props.useDiscoveryDollars || false);
  const [redeemedD$, setRedeemedDiscoveryDollars] = useState(props.redeemedDiscoveryDollars || 300);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState(props.selectedPaymentMethod || "visa");

  const handleGuestChange = (idx: number, field: keyof GuestInfo, val: string) => {
    setGuests((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const handleAddMoreGuests = () => {
    setGuests((prev) => [...prev, { firstName: "", lastName: "", emailAddress: "", nationality: "Thai" }]);
  };

  const handleRemoveGuest = (index: number) => {
    setGuests((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleApplyPromo = () => {
    if (isPromoApplied) {
      setIsPromoApplied(false);
      setPromoCodeError("");
    } else {
      if (promoCode.trim().toLowerCase() === "invalid") {
        setPromoCodeError("This promo code is invalid or expired.");
      } else {
        setIsPromoApplied(true);
        setPromoCodeError("");
      }
    }
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50/50 w-full max-w-[666px] mx-auto">
      <BookingForm
        guests={guests}
        onGuestChange={handleGuestChange}
        onAddMoreGuests={handleAddMoreGuests}
        onRemoveGuest={handleRemoveGuest}
        
        countryCode={countryCode}
        phoneNumber={phoneNumber}
        onCountryCodeChange={setCountryCode}
        onPhoneNumberChange={setPhoneNumber}
        
        promoCode={promoCode}
        isPromoCodeApplied={isPromoApplied}
        promoCodeError={promoError}
        onPromoCodeChange={setPromoCode}
        onApplyPromoCode={handleApplyPromo}
        
        discoveryDollarsBalance={props.discoveryDollarsBalance || 300}
        redeemedDiscoveryDollars={redeemedD$}
        useDiscoveryDollars={useD$}
        onToggleDiscoveryDollars={setUseDiscoveryDollars}
        
        isDiscoveryModalOpen={isModalOpen}
        onOpenDiscoveryModal={() => setIsModalOpen(true)}
        onCloseDiscoveryModal={() => setIsModalOpen(false)}
        onApplyDiscoveryDollars={(amt) => setRedeemedDiscoveryDollars(amt)}
        
        selectedPaymentMethod={paymentMethod}
        onSelectPaymentMethod={setPaymentMethod}
        
        freeCancellationNotice={props.freeCancellationNotice}
        cancellationPolicyLink={props.cancellationPolicyLink}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <BookingFormWithState {...args} />,
  args: {
    discoveryDollarsBalance: 300,
    freeCancellationNotice: "Free cancellation until 11 June 2026 at 11:59 PM local time.",
    cancellationPolicyLink: (
      <button 
        type="button"
        className="font-bold text-base-information text-[14px] underline cursor-pointer border-0 bg-transparent p-0 hover:opacity-85"
      >
        Cancellation Policy
      </button>
    ),
  },
};
