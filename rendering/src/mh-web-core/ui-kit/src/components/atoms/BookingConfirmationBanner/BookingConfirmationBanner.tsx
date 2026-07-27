/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */

import React from "react";
import { cn } from "../../../lib/utils";
import type {
  BookingConfirmationBannerProps,
  FieldLike,
  ImageSource,
} from "./BookingConfirmationBanner.types";

function resolveValue(value: FieldLike<string> | undefined): string {
  const raw = typeof value === "string" ? value : value?.value;
  return typeof raw === "string" ? raw.trim() : "";
}

function resolveImageAlt(image: ImageSource | undefined): string {
  if (!image?.alt) return "";
  return resolveValue(image.alt);
}

export function BookingConfirmationBanner({
  fields,
  data,
  className,
}: BookingConfirmationBannerProps) {
  const eyebrow = resolveValue(fields?.eyebrow);
  const title = resolveValue(fields?.title);
  const bookingRefLabel = resolveValue(fields?.bookingRefLabel);
  const confirmationEmailLabel = resolveValue(fields?.confirmationEmailLabel);
  const backgroundImageSrc = fields?.backgroundImage?.src;
  const backgroundImageAlt = resolveImageAlt(fields?.backgroundImage);

  const hasBookingRef = Boolean(data?.bookingRefNo);
  const hasMemberEmail = Boolean(data?.memberEmail);

  if (!backgroundImageSrc && !eyebrow && !title) {
    return null;
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center gap-[20px] overflow-hidden bg-sand px-[32px] py-[40px] min-h-[428px] md:h-[400px] md:min-h-0 md:px-[48px] md:gap-[24px]",
        className,
      )}
    >
      {backgroundImageSrc && (
        <div className="absolute inset-0 overflow-clip">
          <img
            alt={backgroundImageAlt}
            className="absolute inset-0 size-full object-cover"
            src={backgroundImageSrc}
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
      )}

      <div className="relative z-10 text-center">
        {eyebrow && (
          <p className="font-body text-[16px] font-medium uppercase tracking-[1.6px] text-center text-white leading-[24px] md:text-[22px] md:tracking-[2.2px] md:leading-[30px]">
            {eyebrow}
          </p>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-[24px] max-w-full">
        <div className="flex flex-col items-center gap-[16px]">
          {title && (
            <h2 className="typography-h2 font-bold text-white text-center">
              {title}
            </h2>
          )}

          {hasBookingRef && (
            <div className="flex max-w-full shrink-0 items-center justify-center rounded-xs border border-gray-neutral-300 bg-white/10 px-1 py-1">
              <p className="font-subheading text-md font-semibold text-center text-white leading-6">
                {`${bookingRefLabel}${data?.bookingRefNo}`}
              </p>
            </div>
          )}

          {hasMemberEmail && (
            <p className="font-body text-md text-center font-normal text-white leading-6 whitespace-pre-wrap">
              {`${confirmationEmailLabel}${data?.memberEmail}`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
