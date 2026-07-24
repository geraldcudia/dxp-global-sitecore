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
    <div className={cn("flex w-full flex-col bg-white", className)}>
      {banner && <BookingConfirmationBanner {...banner} />}
      <div className="mx-auto flex w-full max-w-[666px] flex-col gap-0 px-6 md:px-0">
        {summary && <BookingConfirmationSummary {...summary} />}

        {paymentSummary && (
          <BookingConfirmationPaymentSummary {...paymentSummary} />
        )}

        {loyaltySummary && (
          <BookingConfirmationLoyaltySummary {...loyaltySummary} />
        )}
      </div>
    </div>
  );
}
