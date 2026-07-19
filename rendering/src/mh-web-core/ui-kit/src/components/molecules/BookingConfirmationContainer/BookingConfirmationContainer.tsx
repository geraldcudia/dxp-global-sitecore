import React from "react";
import { cn } from "../../../lib/utils";
import { BookingConfirmationSummary } from "../../atoms/BookingConfirmationSummary/BookingConfirmationSummary";
import { BookingConfirmationPaymentSummary } from "../../atoms/BookingConfirmationPaymentSummary/BookingConfirmationPaymentSummary";
import { BookingConfirmationLoyaltySummary } from "../../atoms/BookingConfirmationLoyaltySummary/BookingConfirmationLoyaltySummary";
import type { BookingConfirmationContainerProps } from "./BookingConfirmationContainer.types";
import mockData from "./mock-data.json";

const defaults = mockData as BookingConfirmationContainerProps;

export function BookingConfirmationContainer({
  summary = defaults.summary,
  paymentSummary = defaults.paymentSummary,
  loyaltySummary = defaults.loyaltySummary,
  className,
}: BookingConfirmationContainerProps) {
  return (
    <div className={cn("flex w-full flex-col bg-white", className)}>
      <div className="mx-auto flex w-full max-w-[666px] flex-col gap-0 px-0">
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
