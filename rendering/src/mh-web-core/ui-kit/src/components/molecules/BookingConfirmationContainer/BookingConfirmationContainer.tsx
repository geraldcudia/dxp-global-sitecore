import React from "react";
import { cn } from "../../../lib/utils";
import { BookingConfirmationBanner } from "../../atoms/BookingConfirmationBanner/BookingConfirmationBanner";
import { BookingConfirmationSummary } from "../../atoms/BookingConfirmationSummary/BookingConfirmationSummary";
import { BookingConfirmationPaymentSummary } from "../../atoms/BookingConfirmationPaymentSummary/BookingConfirmationPaymentSummary";
import { BookingConfirmationLoyaltySummary } from "../../atoms/BookingConfirmationLoyaltySummary/BookingConfirmationLoyaltySummary";
import type { BookingConfirmationContainerProps } from "./BookingConfirmationContainer.types";

export function BookingConfirmationContainer({
  banner,
  summary,
  paymentSummary,
  loyaltySummary,
  className,
}: BookingConfirmationContainerProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col bg-base-surface overflow-hidden",
        className,
      )}
    >
      {banner && <BookingConfirmationBanner {...banner} />}

      {/* Details section: full-width white background, 40px vertical padding, centered 666px frame */}
      <div className="w-full bg-base-surface py-[40px] flex justify-center">
        {/* Inner Frame: max 666px, no gap between cards */}
        <div className="w-full max-w-[666px] flex flex-col">
          {summary && <BookingConfirmationSummary {...summary} />}

          {paymentSummary && (
            <BookingConfirmationPaymentSummary {...paymentSummary} />
          )}

          {loyaltySummary && (
            <BookingConfirmationLoyaltySummary {...loyaltySummary} />
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmationContainer;
