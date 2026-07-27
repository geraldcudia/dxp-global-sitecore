"use client";

import React, { useState } from "react";
import { DiscoveryModal } from "../DiscoveryModal/discovery-modal";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { isValidEmailAddress } from "../../../lib/email-validation";

export interface GuestInfo {
  firstName: string;
  lastName: string;
  emailAddress: string;
  nationality: string;
}

export interface BookingFormProps {
  // Array of guest details
  guests: GuestInfo[];
  onGuestChange: (index: number, field: keyof GuestInfo, val: string) => void;
  onAddMoreGuests: () => void;
  onRemoveGuest: (index: number) => void;

  // Contact info (Primary booking holder)
  countryCode: string;
  phoneNumber: string;
  onCountryCodeChange: (val: string) => void;
  onPhoneNumberChange: (val: string) => void;

  // Promo Code fields
  promoCode: string;
  isPromoCodeApplied: boolean;
  promoCodeError?: string;
  onPromoCodeChange: (val: string) => void;
  onApplyPromoCode: () => void;

  // Use Discovery Dollars fields
  discoveryDollarsBalance: number;
  redeemedDiscoveryDollars: number;
  useDiscoveryDollars: boolean;
  onToggleDiscoveryDollars: (enabled: boolean) => void;

  // Discovery Modal state hosted in parent
  isDiscoveryModalOpen: boolean;
  onOpenDiscoveryModal: () => void;
  onCloseDiscoveryModal: () => void;
  onApplyDiscoveryDollars: (amount: number) => void;

  // Payment Options fields
  selectedPaymentMethod: string; // e.g., "visa" | "credit-card" | "apple-pay" | "google-pay"
  onSelectPaymentMethod: (method: string) => void;

  // Dynamic Options lists
  nationalities?: { code: string; name: string }[] | null;
  countryCodes?: { code: string; name: string; countryCode: string }[] | null;

  // Custom Sitecore optional labels
  freeCancellationNotice?: React.ReactNode;
  cancellationPolicyLink?: React.ReactNode;
  guestDetailsHeading?: React.ReactNode;
  firstNameLabel?: React.ReactNode;
  lastNameLabel?: React.ReactNode;
  emailLabel?: React.ReactNode;
  nationalityLabel?: React.ReactNode;
  countryCodeLabel?: React.ReactNode;
  phoneNumberLabel?: React.ReactNode;
  addGuestsLabel?: React.ReactNode;
  promoCodeHeading?: React.ReactNode;
  promoCodeDesc?: React.ReactNode;
  promoCodeLabel?: React.ReactNode;
  promoCodeApplyLabel?: React.ReactNode;
  useDiscoveryDollarsHeading?: React.ReactNode;
  selectAmountLabel?: React.ReactNode;
  paymentOptionsHeading?: React.ReactNode;
  paymentRedirectNotice?: React.ReactNode;

  // Custom DiscoveryModal labels passed through
  discoveryTitleLabel?: React.ReactNode;
  discoverySelectAmountLabel?: React.ReactNode;
  discoveryCustomAmountLabel?: React.ReactNode;
  discoveryApplyButtonLabel?: React.ReactNode;

  // Validation props
  showAllErrors?: boolean;
}

/**
 * Validates the guest details form, returning a dictionary of errors.
 * Keys are:
 * - `guest-${idx}-firstName`
 * - `guest-${idx}-lastName`
 * - `guest-${idx}-emailAddress`
 * - `guest-${idx}-nationality`
 * - `phoneNumber`
 */
export function validateBookingFields(
  guests: GuestInfo[],
  phoneNumber: string,
): Record<string, string> {
  const errors: Record<string, string> = {};

  guests.forEach((guest, idx) => {
    // First Name
    if (!guest.firstName || guest.firstName.trim() === "") {
      errors[`guest-${idx}-firstName`] = "First Name is required";
    } else if (
      !/^[a-zA-ZÀ-ÿ\u0e00-\u0e7f\s'-]{2,}$/.test(guest.firstName.trim())
    ) {
      errors[`guest-${idx}-firstName`] =
        "First Name must contain only letters and be at least 2 characters";
    }

    // Last Name
    if (!guest.lastName || guest.lastName.trim() === "") {
      errors[`guest-${idx}-lastName`] = "Last Name is required";
    } else if (
      !/^[a-zA-ZÀ-ÿ\u0e00-\u0e7f\s'-]{2,}$/.test(guest.lastName.trim())
    ) {
      errors[`guest-${idx}-lastName`] =
        "Last Name must contain only letters and be at least 2 characters";
    }

    // Email Address
    if (!guest.emailAddress || guest.emailAddress.trim() === "") {
      errors[`guest-${idx}-emailAddress`] = "Email Address is required";
    } else if (!isValidEmailAddress(guest.emailAddress.trim())) {
      errors[`guest-${idx}-emailAddress`] =
        "Please enter a valid email address";
    }

    // Nationality
    if (!guest.nationality || guest.nationality.trim() === "") {
      errors[`guest-${idx}-nationality`] = "Nationality is required";
    }
  });

  // Phone Number
  if (!phoneNumber || phoneNumber.trim() === "") {
    errors["phoneNumber"] = "Phone Number is required";
  } else {
    const cleanedPhone = phoneNumber.replace(/\D/g, "");
    if (
      !/^[0-9+\s()-]{7,20}$/.test(phoneNumber) ||
      cleanedPhone.length < 7 ||
      cleanedPhone.length > 15
    ) {
      errors["phoneNumber"] = "Please enter a valid phone number (7-15 digits)";
    }
  }

  return errors;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  guests,
  onGuestChange,
  onAddMoreGuests,
  onRemoveGuest,
  countryCode,
  phoneNumber,
  onCountryCodeChange,
  onPhoneNumberChange,
  promoCode,
  isPromoCodeApplied,
  promoCodeError,
  onPromoCodeChange,
  onApplyPromoCode,
  discoveryDollarsBalance,
  redeemedDiscoveryDollars,
  useDiscoveryDollars,
  onToggleDiscoveryDollars,
  isDiscoveryModalOpen,
  onOpenDiscoveryModal,
  onCloseDiscoveryModal,
  onApplyDiscoveryDollars,
  selectedPaymentMethod,
  onSelectPaymentMethod,
  nationalities,
  countryCodes,
  freeCancellationNotice = "Free cancellation until 11 June 2026 at 11:59 PM local time.",
  cancellationPolicyLink,
  guestDetailsHeading = "Guest Details",
  firstNameLabel = "First Name*",
  lastNameLabel = "Last Name*",
  emailLabel = "Email Address*",
  nationalityLabel = "Nationality*",
  countryCodeLabel = "Country/Region code",
  phoneNumberLabel = "Phone Number",
  addGuestsLabel = "ADD MORE GUESTS",
  promoCodeHeading = "Promo code",
  promoCodeDesc = "Enter your special offer code to update pricing.",
  promoCodeLabel = "Promo Code",
  promoCodeApplyLabel = "Apply",
  useDiscoveryDollarsHeading = "Use discovery dollars",
  selectAmountLabel = "Select amount",
  paymentOptionsHeading = "Payment options",
  paymentRedirectNotice = "To complete your reservation, you'll be redirected to a secure payment page.",
  discoveryTitleLabel,
  discoverySelectAmountLabel,
  discoveryCustomAmountLabel,
  discoveryApplyButtonLabel,
  showAllErrors = false,
}) => {
  // Local accordion open/close states
  const [isGuestOpen, setIsGuestOpen] = useState(true);
  const [isPromoOpen, setIsPromoOpen] = useState(true);
  const [isPaymentOpen, setIsPaymentOpen] = useState(true);

  // Local state for touched fields
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleBlur = (fieldKey: string) => {
    setTouched((prev) => ({ ...prev, [fieldKey]: true }));
  };

  // Compute active errors dynamically
  const activeErrors = validateBookingFields(guests, phoneNumber);

  return (
    <div className="flex flex-col gap-[12px] py-[24px] w-full font-sans text-text-on-light-strong select-none">
      {/* Cancellation Notice Alert Box */}
      <div className="bg-base-information border border-solid border-base-information flex gap-[8px] items-center p-[12px] w-full">
        <DynamicIcon
          name="info"
          className="w-6 h-6 text-base-information shrink-0"
        />
        <div className="flex-1 flex flex-col items-start justify-center leading-[20px]">
          <p className="font-normal text-base-information text-[14px]">
            {freeCancellationNotice}
          </p>
          {cancellationPolicyLink || (
            <button
              type="button"
              className="font-bold text-base-information text-[14px] underline cursor-pointer border-0 bg-transparent p-0 hover:opacity-85"
            >
              Cancellation Policy
            </button>
          )}
        </div>
      </div>

      {/* 1. ACCORDION: Guest Details */}
      <div className="bg-white px-[16px] w-full flex flex-col items-start relative">
        <button
          type="button"
          onClick={() => setIsGuestOpen(!isGuestOpen)}
          className="flex gap-[16px] items-center py-[20px] w-full justify-between cursor-pointer border-0 bg-transparent p-0 text-left"
        >
          <span className="font-bold text-text-on-light-strong text-[16px] tracking-[1.6px] uppercase">
            {guestDetailsHeading}
          </span>
          <DynamicIcon
            name="chevron-down-small"
            className={`w-6 h-6 text-text-on-light-strong shrink-0 transition-transform duration-300 ${isGuestOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isGuestOpen && (
          <div className="flex flex-col gap-[16px] pb-[16px] w-full items-start">
            {/* Map over dynamic array of guests */}
            {guests.map((guest, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-[16px] w-full ${
                  idx > 0
                    ? "border-t border-solid border-outline-ghost pt-[16px]"
                    : ""
                }`}
              >
                {/* Guest Block Header */}
                <div className="flex justify-between items-center w-full">
                  <h4 className="text-[14px] font-bold uppercase tracking-[1.6px] text-text-on-light-strong">
                    {idx === 0
                      ? "Primary Guest (Contact Booker)"
                      : `Additional Guest ${idx + 1}`}
                  </h4>
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => onRemoveGuest(idx)}
                      className="text-red-600 font-bold uppercase text-[12px] tracking-wider cursor-pointer border-0 bg-transparent p-0 hover:opacity-85"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {/* First Name */}
                <div className="flex flex-col gap-[4px] w-full items-start">
                  <label
                    className={`text-[14px] font-normal leading-[20px] ${
                      activeErrors[`guest-${idx}-firstName`] &&
                      (touched[`guest-${idx}-firstName`] || showAllErrors)
                        ? "text-red-600 font-semibold"
                        : "text-text-on-light-strong"
                    }`}
                  >
                    {firstNameLabel}
                  </label>
                  <input
                    type="text"
                    value={guest.firstName}
                    onChange={(e) =>
                      onGuestChange(idx, "firstName", e.target.value)
                    }
                    onBlur={() => handleBlur(`guest-${idx}-firstName`)}
                    className={`w-full h-[44px] border border-solid px-[12px] outline-none text-text-on-light-strong text-[14px] font-sans font-medium bg-white focus:border-base-brand transition-colors ${
                      activeErrors[`guest-${idx}-firstName`] &&
                      (touched[`guest-${idx}-firstName`] || showAllErrors)
                        ? "border-red-600 focus:border-red-600 bg-red-50/10"
                        : "border-outline-subtle"
                    }`}
                    placeholder="First Name"
                    required
                  />
                  {activeErrors[`guest-${idx}-firstName`] &&
                    (touched[`guest-${idx}-firstName`] || showAllErrors) && (
                      <span className="text-xs text-red-600 font-medium">
                        {activeErrors[`guest-${idx}-firstName`]}
                      </span>
                    )}
                </div>

                {/* Last Name */}
                <div className="flex flex-col gap-[4px] w-full items-start">
                  <label
                    className={`text-[14px] font-normal leading-[20px] ${
                      activeErrors[`guest-${idx}-lastName`] &&
                      (touched[`guest-${idx}-lastName`] || showAllErrors)
                        ? "text-red-600 font-semibold"
                        : "text-text-on-light-strong"
                    }`}
                  >
                    {lastNameLabel}
                  </label>
                  <input
                    type="text"
                    value={guest.lastName}
                    onChange={(e) =>
                      onGuestChange(idx, "lastName", e.target.value)
                    }
                    onBlur={() => handleBlur(`guest-${idx}-lastName`)}
                    className={`w-full h-[44px] border border-solid px-[12px] outline-none text-text-on-light-strong text-[14px] font-sans font-medium bg-white focus:border-base-brand transition-colors ${
                      activeErrors[`guest-${idx}-lastName`] &&
                      (touched[`guest-${idx}-lastName`] || showAllErrors)
                        ? "border-red-600 focus:border-red-600 bg-red-50/10"
                        : "border-outline-subtle"
                    }`}
                    placeholder="Last Name"
                    required
                  />
                  {activeErrors[`guest-${idx}-lastName`] &&
                    (touched[`guest-${idx}-lastName`] || showAllErrors) && (
                      <span className="text-xs text-red-600 font-medium">
                        {activeErrors[`guest-${idx}-lastName`]}
                      </span>
                    )}
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-[4px] w-full items-start">
                  <label
                    className={`text-[14px] font-normal leading-[20px] ${
                      activeErrors[`guest-${idx}-emailAddress`] &&
                      (touched[`guest-${idx}-emailAddress`] || showAllErrors)
                        ? "text-red-600 font-semibold"
                        : "text-text-on-light-strong"
                    }`}
                  >
                    {emailLabel}
                  </label>
                  <input
                    type="email"
                    value={guest.emailAddress}
                    onChange={(e) =>
                      onGuestChange(idx, "emailAddress", e.target.value)
                    }
                    onBlur={() => handleBlur(`guest-${idx}-emailAddress`)}
                    className={`w-full h-[44px] border border-solid px-[12px] outline-none text-text-on-light-strong text-[14px] font-sans font-medium bg-white focus:border-base-brand transition-colors ${
                      activeErrors[`guest-${idx}-emailAddress`] &&
                      (touched[`guest-${idx}-emailAddress`] || showAllErrors)
                        ? "border-red-600 focus:border-red-600 bg-red-50/10"
                        : "border-outline-subtle"
                    }`}
                    placeholder="Email Address"
                    required
                  />
                  {activeErrors[`guest-${idx}-emailAddress`] &&
                    (touched[`guest-${idx}-emailAddress`] || showAllErrors) && (
                      <span className="text-xs text-red-600 font-medium">
                        {activeErrors[`guest-${idx}-emailAddress`]}
                      </span>
                    )}
                </div>

                {/* Nationality Dropdown */}
                <div className="flex flex-col gap-[4px] w-full items-start">
                  <label
                    className={`text-[14px] font-normal leading-[20px] ${
                      activeErrors[`guest-${idx}-nationality`] &&
                      (touched[`guest-${idx}-nationality`] || showAllErrors)
                        ? "text-red-600 font-semibold"
                        : "text-text-on-light-strong"
                    }`}
                  >
                    {nationalityLabel}
                  </label>
                  <div className="relative w-full">
                    <select
                      value={guest.nationality}
                      onChange={(e) =>
                        onGuestChange(idx, "nationality", e.target.value)
                      }
                      onBlur={() => handleBlur(`guest-${idx}-nationality`)}
                      className={`w-full h-[44px] border border-solid px-[12px] bg-white outline-none text-text-on-light-strong text-[14px] font-sans font-medium focus:border-base-brand transition-colors cursor-pointer appearance-none ${
                        activeErrors[`guest-${idx}-nationality`] &&
                        (touched[`guest-${idx}-nationality`] || showAllErrors)
                          ? "border-red-600 focus:border-red-600 bg-red-50/10"
                          : "border-outline-subtle"
                      }`}
                    >
                      {nationalities && nationalities.length > 0 ? (
                        nationalities.map((n) => (
                          <option key={n.code} value={n.code}>
                            {n.name}
                          </option>
                        ))
                      ) : (
                        <>
                          <option value="Thai">Thai</option>
                          <option value="British">British</option>
                          <option value="American">American</option>
                          <option value="Australian">Australian</option>
                        </>
                      )}
                    </select>
                    <DynamicIcon
                      name="chevron-down-small"
                      className="w-5 h-5 text-text-on-light-strong shrink-0 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                    />
                  </div>
                  {activeErrors[`guest-${idx}-nationality`] &&
                    (touched[`guest-${idx}-nationality`] || showAllErrors) && (
                      <span className="text-xs text-red-600 font-medium mt-1">
                        {activeErrors[`guest-${idx}-nationality`]}
                      </span>
                    )}
                </div>

                {/* Contact Phone (Only for primary contact/Guest 1) */}
                {idx === 0 && (
                  <div className="flex gap-[16px] w-full items-start">
                    <div className="flex-1 flex flex-col gap-[4px] items-start">
                      <label className="text-[14px] font-normal text-text-on-light-strong leading-[20px] truncate w-full">
                        {countryCodeLabel}
                      </label>
                      <div className="relative w-full">
                        <select
                          value={countryCode}
                          onChange={(e) => onCountryCodeChange(e.target.value)}
                          className="w-full h-[44px] border border-solid border-outline-subtle px-[12px] bg-white outline-none text-text-on-light-strong text-[14px] font-sans font-medium focus:border-base-brand transition-colors cursor-pointer appearance-none"
                        >
                          {countryCodes && countryCodes.length > 0 ? (
                            countryCodes.map((cc) => (
                              <option key={cc.code} value={cc.countryCode}>
                                {cc.countryCode} ({cc.code})
                              </option>
                            ))
                          ) : (
                            <>
                              <option value="+66">+66 (TH)</option>
                              <option value="+1">+1 (US)</option>
                              <option value="+44">+44 (UK)</option>
                              <option value="+61">+61 (AU)</option>
                            </>
                          )}
                        </select>
                        <DynamicIcon
                          name="chevron-down-small"
                          className="w-5 h-5 text-text-on-light-strong shrink-0 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    </div>
                    <div className="flex-1 flex flex-col gap-[4px] items-start">
                      <label
                        className={`text-[14px] font-normal leading-[20px] ${
                          activeErrors["phoneNumber"] &&
                          (touched["phoneNumber"] || showAllErrors)
                            ? "text-red-600 font-semibold"
                            : "text-text-on-light-strong"
                        }`}
                      >
                        {phoneNumberLabel}
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => onPhoneNumberChange(e.target.value)}
                        onBlur={() => handleBlur("phoneNumber")}
                        className={`w-full h-[44px] border border-solid px-[12px] outline-none text-text-on-light-strong text-[14px] font-sans font-medium bg-white focus:border-base-brand transition-colors ${
                          activeErrors["phoneNumber"] &&
                          (touched["phoneNumber"] || showAllErrors)
                            ? "border-red-600 focus:border-red-600 bg-red-50/10"
                            : "border-outline-subtle"
                        }`}
                        placeholder="06-666-6666"
                      />
                      {activeErrors["phoneNumber"] &&
                        (touched["phoneNumber"] || showAllErrors) && (
                          <span className="text-xs text-red-600 font-medium">
                            {activeErrors["phoneNumber"]}
                          </span>
                        )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* ADD MORE GUESTS Button */}
            <button
              type="button"
              onClick={onAddMoreGuests}
              className="flex h-[40px] items-center justify-center cursor-pointer border-0 bg-transparent p-0 hover:opacity-85 focus:outline-none"
            >
              <span className="font-semibold text-text-on-light-strong text-[14px] tracking-[1.4px] uppercase underline">
                {addGuestsLabel}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* 3. ACCORDION: Promo Code */}
      <div className="bg-white px-[16px] w-full flex flex-col items-start relative">
        <button
          type="button"
          onClick={() => setIsPromoOpen(!isPromoOpen)}
          className="flex gap-[16px] items-center py-[20px] w-full justify-between cursor-pointer border-0 bg-transparent p-0 text-left"
        >
          <span className="font-bold text-text-on-light-strong text-[16px] tracking-[1.6px] uppercase">
            {promoCodeHeading}
          </span>
          <DynamicIcon
            name="chevron-down-small"
            className={`w-6 h-6 text-text-on-light-strong shrink-0 transition-transform duration-300 ${isPromoOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isPromoOpen && (
          <div className="flex flex-col gap-[16px] pb-[16px] w-full items-start">
            <p className="font-sans font-normal text-text-on-light-strong text-[16px] leading-[24px]">
              {promoCodeDesc}
            </p>
            <div className="flex flex-col gap-[4px] w-full items-start">
              <label className="text-[14px] font-normal text-text-on-light-strong leading-[20px]">
                {promoCodeLabel}
              </label>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => onPromoCodeChange(e.target.value)}
                className="w-full h-[44px] border border-solid border-outline-subtle px-[12px] outline-none text-text-on-light-strong text-[14px] font-sans font-medium uppercase bg-white focus:border-base-brand transition-colors"
                placeholder="Promo Code"
                disabled={isPromoCodeApplied}
              />
            </div>
            {promoCodeError && (
              <p className="text-xs text-red-600 font-medium">
                {promoCodeError}
              </p>
            )}
            {isPromoCodeApplied && (
              <p className="text-xs text-green-700 font-semibold">
                Promo code successfully applied!
              </p>
            )}
            <button
              type="button"
              onClick={onApplyPromoCode}
              className="bg-base-brand hover:opacity-90 font-medium font-sans text-white text-[16px] leading-[24px] tracking-[1.6px] uppercase py-[12px] px-[20px] border-0 transition-all cursor-pointer focus:outline-none"
            >
              {isPromoCodeApplied ? "Remove" : promoCodeApplyLabel}
            </button>
          </div>
        )}
      </div>

      {/* 4. SECTION: Use Discovery Dollars */}
      <div className="bg-white px-[16px] py-[16px] w-full flex flex-col gap-[16px] items-start relative">
        <span className="font-bold text-text-on-light-strong text-[16px] tracking-[1.6px] uppercase">
          {useDiscoveryDollarsHeading}
        </span>
        <div className="flex justify-between items-center w-full gap-[16px]">
          <div className="flex flex-col justify-center">
            <p className="font-bold text-brand-minor-gold-700 text-[30px] leading-[42px]">
              D${" "}
              {useDiscoveryDollars
                ? redeemedDiscoveryDollars
                : discoveryDollarsBalance}
            </p>
            <p className="font-medium text-gray-neutral-600 text-[14px] leading-[20px]">
              (
              {(
                (useDiscoveryDollars
                  ? redeemedDiscoveryDollars
                  : discoveryDollarsBalance) * 30
              ).toLocaleString()}{" "}
              THB off)
            </p>
          </div>
          {/* Custom Toggle Switch */}
          <button
            type="button"
            onClick={() => onToggleDiscoveryDollars(!useDiscoveryDollars)}
            className={`w-[56px] h-[24px] rounded-full p-[2px] transition-colors duration-300 focus:outline-none cursor-pointer relative border-0 ${
              useDiscoveryDollars
                ? "bg-brand-minor-gold-700"
                : "bg-ui-brand-primary-x-light"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-all duration-300 absolute top-[2px] ${
                useDiscoveryDollars ? "translate-x-8" : "translate-x-0"
              }`}
            />
          </button>
        </div>
        {useDiscoveryDollars && (
          <button
            type="button"
            onClick={onOpenDiscoveryModal}
            className="flex flex-col gap-[2px] items-start cursor-pointer border-0 bg-transparent p-0 focus:outline-none hover:opacity-85"
          >
            <span className="font-medium text-text-on-light-strong text-[14px] tracking-[1.4px] uppercase underline">
              {selectAmountLabel}
            </span>
          </button>
        )}
      </div>

      {/* 5. ACCORDION: Payment Options */}
      <div className="bg-white px-[16px] w-full flex flex-col items-start relative">
        <button
          type="button"
          onClick={() => setIsPaymentOpen(!isPaymentOpen)}
          className="flex gap-[16px] items-center py-[20px] w-full justify-between cursor-pointer border-0 bg-transparent p-0 text-left"
        >
          <span className="font-bold text-text-on-light-strong text-[16px] tracking-[1.6px] uppercase">
            {paymentOptionsHeading}
          </span>
          <DynamicIcon
            name="chevron-down-small"
            className={`w-6 h-6 text-text-on-light-strong shrink-0 transition-transform duration-300 ${isPaymentOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isPaymentOpen && (
          <div className="flex flex-col gap-[16px] pb-[16px] w-full items-start">
            <p className="font-sans font-normal text-text-on-light-strong text-[16px] leading-[24px]">
              {paymentRedirectNotice}
            </p>
            <div className="flex flex-col gap-[8px] items-start w-full">
              {/* Option 1: Visa */}
              <div
                onClick={() => onSelectPaymentMethod("visa")}
                className="flex items-center justify-between py-[12px] w-full cursor-pointer hover:opacity-90 select-none border-b border-solid border-outline-ghost"
              >
                <div className="flex items-center gap-[12px]">
                  <DynamicIcon
                    name="visa"
                    className="w-6 h-6 select-none shrink-0 text-[#1A1F71]"
                  />
                  <div className="flex flex-col">
                    <span className="font-sans font-semibold text-text-on-light-strong text-[16px] leading-[24px]">
                      Visa
                    </span>
                    <span className="font-sans font-normal text-ui-medium text-[14px] leading-[20px]">
                      **** **** **** 4444
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border border-solid transition-all flex items-center justify-center shrink-0 bg-white ${
                    selectedPaymentMethod === "visa"
                      ? "border-base-brand"
                      : "border-outline-subtle"
                  }`}
                >
                  {selectedPaymentMethod === "visa" && (
                    <div className="w-3 h-3 rounded-full bg-base-brand" />
                  )}
                </div>
              </div>

              {/* Option 2: Credit card */}
              <div
                onClick={() => onSelectPaymentMethod("credit-card")}
                className="flex items-center justify-between py-[12px] w-full cursor-pointer hover:opacity-90 select-none"
              >
                <div className="flex items-center gap-[12px]">
                  <DynamicIcon
                    name="credit-card"
                    className="w-6 h-6 text-text-on-light-strong select-none shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-sans font-semibold text-text-on-light-strong text-[16px] leading-[24px]">
                      Credit card
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border border-solid transition-all flex items-center justify-center shrink-0 bg-white ${
                    selectedPaymentMethod === "credit-card"
                      ? "border-base-brand"
                      : "border-outline-subtle"
                  }`}
                >
                  {selectedPaymentMethod === "credit-card" && (
                    <div className="w-3 h-3 rounded-full bg-base-brand" />
                  )}
                </div>
              </div>

              {/* Option 3: Apple Pay */}
              <div
                onClick={() => onSelectPaymentMethod("apple-pay")}
                className="flex items-center justify-between py-[12px] w-full cursor-pointer hover:opacity-90 select-none"
              >
                <div className="flex items-center gap-[12px]">
                  <DynamicIcon
                    name="apple-pay"
                    className="w-6 h-6 text-black select-none shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-sans font-semibold text-text-on-light-strong text-[16px] leading-[24px]">
                      Apple Pay
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border border-solid transition-all flex items-center justify-center shrink-0 bg-white ${
                    selectedPaymentMethod === "apple-pay"
                      ? "border-base-brand"
                      : "border-outline-subtle"
                  }`}
                >
                  {selectedPaymentMethod === "apple-pay" && (
                    <div className="w-3 h-3 rounded-full bg-base-brand" />
                  )}
                </div>
              </div>

              {/* Option 4: Google Pay */}
              <div
                onClick={() => onSelectPaymentMethod("google-pay")}
                className="flex items-center justify-between py-[12px] w-full cursor-pointer hover:opacity-90 select-none"
              >
                <div className="flex items-center gap-[12px]">
                  <DynamicIcon
                    name="google-pay"
                    className="w-6 h-6 select-none shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-sans font-semibold text-text-on-light-strong text-[16px] leading-[24px]">
                      Google Pay
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border border-solid transition-all flex items-center justify-center shrink-0 bg-white ${
                    selectedPaymentMethod === "google-pay"
                      ? "border-base-brand"
                      : "border-outline-subtle"
                  }`}
                >
                  {selectedPaymentMethod === "google-pay" && (
                    <div className="w-3 h-3 rounded-full bg-base-brand" />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Embedded DiscoveryModal called inside BookingForm */}
      <DiscoveryModal
        isOpen={isDiscoveryModalOpen}
        onClose={onCloseDiscoveryModal}
        maxAmount={discoveryDollarsBalance}
        currentAmount={redeemedDiscoveryDollars}
        onApply={onApplyDiscoveryDollars}
        titleLabel={discoveryTitleLabel}
        selectAmountLabel={discoverySelectAmountLabel}
        customAmountLabel={discoveryCustomAmountLabel}
        applyButtonLabel={discoveryApplyButtonLabel}
      />
    </div>
  );
};

export default BookingForm;
