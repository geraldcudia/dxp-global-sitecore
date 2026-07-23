"use client";

import React, { type JSX, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookingConfirmationContainer } from "@mhadm/ui-kit/components/molecules";
import type { BookingConfirmationContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer/BookingConfirmationContainer.types";
import { ConfirmationCardProps } from "./ConfirmationCard.types";

const FALLBACKS = {
  confirmationLabel: "BOOKING CONFIRMED",
  mainLabelBefore: "Your Phuket Countdown",
  mainLabelAfter: "Starts Now.",
  bookingRefLabel: "Booking Ref: ",
  confirmationSentToLabel: "Confirmation sent to ",
  backgroundImage:
    "https://www.figma.com/api/mcp/asset/20546558-b46d-4059-9e82-ad7715dd79d7",
  defaultDestination: "Phuket",
  defaultBookingId: "MH8823412",
  defaultEmail: "j.titanium@member.com",
};

const ConfirmationCardInner = (props: ConfirmationCardProps): JSX.Element => {
  const { fields, params } = props;
  const cssStyles = params?.CSSStyles || "";

  const searchParams = useSearchParams();
  const rawBookingId =
    searchParams?.get("bookingId") ||
    searchParams?.get("id") ||
    searchParams?.get("ref");
  const rawEmail =
    searchParams?.get("email") ||
    searchParams?.get("confirmationSentTo");
  const rawDestination =
    searchParams?.get("destination") || searchParams?.get("location");

  const bookingId = rawBookingId || FALLBACKS.defaultBookingId;
  const email = rawEmail || FALLBACKS.defaultEmail;
  const destination = rawDestination || FALLBACKS.defaultDestination;

  const confirmationLabel =
    fields?.ConfirmationLabel?.value ?? FALLBACKS.confirmationLabel;
  const mainLabelBefore =
    fields?.MainLabelBefore?.value ?? FALLBACKS.mainLabelBefore;
  const mainLabelAfter =
    fields?.MainLabelAfter?.value ?? FALLBACKS.mainLabelAfter;
  const bookingRefLabel =
    fields?.BookingRefLabel?.value ?? FALLBACKS.bookingRefLabel;
  const confirmationSentToLabel =
    fields?.ConfirmationSentToLabel?.value ??
    FALLBACKS.confirmationSentToLabel;
  const bgImageSrc =
    fields?.BackgroundImage?.value?.src ?? FALLBACKS.backgroundImage;

  const containerProps: BookingConfirmationContainerProps = {
    banner: {
      fields: {
        backgroundImage: { src: bgImageSrc },
        eyebrow: { value: confirmationLabel },
        title: {
          value: `${mainLabelBefore} ${destination} ${mainLabelAfter}`,
        },
        bookingRefLabel: { value: bookingRefLabel },
        confirmationEmailLabel: { value: confirmationSentToLabel },
      },
      data: {
        bookingRefNo: bookingId,
        memberEmail: email,
      },
    },
  };

  return (
    <section className={cssStyles}>
      <BookingConfirmationContainer {...containerProps} />
    </section>
  );
};

export const Default = (props: ConfirmationCardProps): JSX.Element => {
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs font-sans">
        ConfirmationCard properties are missing.
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-[428px] w-full animate-pulse bg-brand-1000" />
      }
    >
      <ConfirmationCardInner {...props} />
    </Suspense>
  );
};
