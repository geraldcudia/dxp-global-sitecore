"use client";

import React, { JSX, Suspense } from "react";
import { Text, Image, Field, ImageField } from "@sitecore-content-sdk/nextjs";
import { useSearchParams } from "next/navigation";
import { ConfirmationCardProps } from "./ConfirmationCard.types";

/**
 * INTEGRATED GRAPHQL QUERY FOR SITECORE XM CLOUD
 *
 * Copy and configure this query on the Sitecore rendering item.
 *
 * query ConfirmationCardQuery($datasource: String!, $language: String!) {
 *   datasource: item(path: $datasource, language: $language) {
 *     id
 *     name
 *     confirmationLabel: field(name: "ConfirmationLabel") {
 *       jsonValue
 *     }
 *     mainLabelBefore: field(name: "MainLabelBefore") {
 *       jsonValue
 *     }
 *     mainLabelAfter: field(name: "MainLabelAfter") {
 *       jsonValue
 *     }
 *     bookingRefLabel: field(name: "BookingRefLabel") {
 *       jsonValue
 *     }
 *     confirmationSentToLabel: field(name: "ConfirmationSentToLabel") {
 *       jsonValue
 *     }
 *     backgroundImage: field(name: "BackgroundImage") {
 *       jsonValue
 *     }
 *   }
 * }
 */

// Unified static fallback data matching the Figma layout and design token rules
const FALLBACKS = {
  confirmationLabel: "booking confirmed",
  mainLabelBefore: "Your Phuket Countdown",
  mainLabelAfter: "Starts Now.",
  bookingRefLabel: "Booking ref:",
  confirmationSentToLabel: "Confirmation sent to",
  backgroundImage: "https://www.figma.com/api/mcp/asset/20546558-b46d-4059-9e82-ad7715dd79d7",
  defaultDestination: "Phuket",
  defaultBookingId: "MH8823412",
  defaultEmail: "j.titanium@member.com",
};

/**
 * Presentational Skeleton shown during Server-Side Rendering (SSR) and Client Hydration.
 * Prevents Cumulative Layout Shift (CLS) by matching the final card's container size, positioning,
 * and background structure perfectly.
 */
export const ConfirmationCardSkeleton = ({ props }: { props: ConfirmationCardProps }): JSX.Element => {
  const cssStyles = props.params?.CSSStyles || "";
  const bgField = props.fields?.BackgroundImage?.value?.src
    ? props.fields.BackgroundImage
    : { value: { src: FALLBACKS.backgroundImage } };

  return (
    <section
      className={`relative flex flex-col gap-6 items-center px-6 md:px-12 py-10 md:py-16 text-center justify-center min-h-[420px] md:min-h-[480px] rounded-lg overflow-hidden shadow-2xl bg-brand-1000 ${cssStyles}`}
    >
      {/* Absolute Background Image Container matching Figma's "image/container" */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <Image
          field={bgField}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none scale-105"
          editable={false}
        />
        {/* Dark overlay: rgba(0, 0, 0, 0.7) as specified in Figma design token */}
        <div className="absolute inset-0 bg-black/70 z-10" />
      </div>

      {/* Main content placeholders with layout bounds matching final layout */}
      <div className="relative z-20 flex flex-col items-center gap-6 w-full max-w-2xl animate-pulse">
        {/* Confirmation text line */}
        <div className="h-6 w-48 bg-white/25 rounded-md" />

        {/* Display headline placeholder */}
        <div className="flex flex-col gap-2 w-full items-center py-4">
          <div className="h-10 md:h-14 w-3/4 bg-white/20 rounded-lg" />
          <div className="h-10 md:h-14 w-1/2 bg-white/20 rounded-lg" />
        </div>

        {/* Booking Reference Ref Pill Placeholder */}
        <div className="h-10 w-52 bg-white/10 border border-white/15 rounded-md" />

        {/* Confirmation email sent placeholder */}
        <div className="h-5 w-64 bg-white/15 rounded-md mt-2" />
      </div>
    </section>
  );
};

/**
 * Inner Client-Side component that resolves next/navigation SearchParams.
 * Utilizes standard Sitecore field rendering wrappers and fallbacks.
 */
const ConfirmationCardInner = (props: ConfirmationCardProps): JSX.Element => {
  const { fields, params, page } = props;
  const isEditing = page?.mode?.isEditing;
  const cssStyles = params?.CSSStyles || "";

  // Next.js search parameter extraction with fallback defaults
  const searchParams = useSearchParams();
  const rawBookingId = searchParams?.get("bookingId") || searchParams?.get("id") || searchParams?.get("ref");
  const rawEmail = searchParams?.get("email") || searchParams?.get("confirmationSentTo");
  const rawDestination = searchParams?.get("destination") || searchParams?.get("location");

  const bookingId = rawBookingId || FALLBACKS.defaultBookingId;
  const email = rawEmail || FALLBACKS.defaultEmail;
  const destination = rawDestination || FALLBACKS.defaultDestination;

  // Locally scoped variables that fallback to the custom static values or FALLBACKS
  const confirmationLabel = fields?.ConfirmationLabel?.value ?? FALLBACKS.confirmationLabel;
  const mainLabelBefore = fields?.MainLabelBefore?.value ?? FALLBACKS.mainLabelBefore;
  const mainLabelAfter = fields?.MainLabelAfter?.value ?? FALLBACKS.mainLabelAfter;
  const bookingRefLabel = fields?.BookingRefLabel?.value ?? FALLBACKS.bookingRefLabel;
  const confirmationSentToLabel = fields?.ConfirmationSentToLabel?.value ?? FALLBACKS.confirmationSentToLabel;

  // Background Image mapping with design token fallback
  const bgField: ImageField = fields?.BackgroundImage?.value?.src
    ? fields.BackgroundImage
    : { value: { src: FALLBACKS.backgroundImage } };

  // Helper function to render editable fields inside the Sitecore Experience Editor / Pages
  const renderEditableField = (
    fieldName: string,
    field: Field<string> | undefined,
    fallbackValue: string
  ) => {
    if (isEditing) {
      return (
        <div className="border border-dashed border-white/30 px-2 py-0.5 rounded inline-block bg-white/5 my-0.5 max-w-full text-left">
          <span className="text-[9px] text-white/50 block mb-0.5 select-none font-mono tracking-normal leading-none uppercase">
            {fieldName}
          </span>
          <Text field={field} />
        </div>
      );
    }
    return <span>{field?.value || fallbackValue}</span>;
  };

  return (
    <section
      className={`relative flex flex-col gap-6 items-center px-6 md:px-12 py-10 md:py-16 text-center justify-center min-h-[420px] md:min-h-[480px] rounded-lg overflow-hidden shadow-2xl bg-brand-1000 ${cssStyles}`}
    >
      {/* Absolute Background Image Container matching Figma's "image/container" */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
        <Image
          field={bgField}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none scale-105 transition-transform duration-700 ease-out"
          editable={false}
        />
        {/* Dark overlay: rgba(0, 0, 0, 0.7) as specified in Figma design token */}
        <div className="absolute inset-0 bg-black/70 z-10" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 flex flex-col items-center gap-6 w-full max-w-2xl select-none text-white">
        
        {/* UPPER LINE: Confirmation Label */}
        <div className="font-body font-medium text-[20px] md:text-[22px] tracking-[2.2px] uppercase leading-none text-white/95">
          {renderEditableField("ConfirmationLabel", fields?.ConfirmationLabel, confirmationLabel)}
        </div>

        {/* MIDDLE LINE: Display Headline */}
        <div className="font-display font-bold text-4xl sm:text-5xl md:text-[84px] lg:text-[96px] leading-[1.1] md:leading-[86px] tracking-tight text-white max-w-4xl py-2">
          {isEditing ? (
            <div className="flex flex-col gap-2 items-center bg-white/5 border border-dashed border-white/20 p-3 rounded-lg w-full">
              <div className="text-[10px] text-white/40 font-mono uppercase tracking-widest leading-none mb-1 self-start select-none">
                Main Headline & Background Editors (Sitecore Pages Only)
              </div>
              <div className="flex flex-col gap-2 w-full">
                {renderEditableField("MainLabelBefore", fields?.MainLabelBefore, mainLabelBefore)}
                <div className="text-[11px] text-brand-300 font-semibold uppercase tracking-wider italic py-1">
                  [ Dynamic Location (e.g. &quot;{destination}&quot;) ]
                </div>
                {renderEditableField("MainLabelAfter", fields?.MainLabelAfter, mainLabelAfter)}
                
                {/* Background Image Editor (Authoring-friendly inline frame) */}
                <div className="border border-dashed border-white/30 p-2 rounded bg-white/5 w-full flex flex-col items-start gap-1.5 mt-2">
                  <span className="text-[9px] text-white/50 block select-none font-mono tracking-normal leading-none uppercase">
                    BackgroundImage (Card Background Image):
                  </span>
                  <div className="max-h-20 max-w-full overflow-hidden rounded bg-black/20 p-1 flex items-center justify-center">
                    <Image field={fields?.BackgroundImage} className="max-h-16 w-auto object-contain" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <h2>
              {mainLabelBefore}{" "}
              <span>
                {destination}
              </span>{" "}
              {mainLabelAfter}
            </h2>
          )}
        </div>

        {/* LOWER LINE 1: Booking Reference Pill Box */}
        <div className="bg-white/10 border border-white/20 px-6 py-2 rounded-md flex items-center justify-center shadow-md backdrop-blur-sm max-w-full transition-colors duration-300 hover:bg-white/15">
          <div className="font-body font-semibold text-sm sm:text-base tracking-wide flex items-center gap-1.5 flex-wrap justify-center">
            {renderEditableField("BookingRefLabel", fields?.BookingRefLabel, bookingRefLabel)}
            <span className="font-black text-white ml-0.5 tracking-wider uppercase">
              {bookingId}
            </span>
          </div>
        </div>

        {/* LOWER LINE 2: Email confirmation dispatch info */}
        <div className="font-body font-normal text-sm sm:text-base text-white/90 leading-relaxed tracking-wide mt-2">
          {isEditing ? (
            <div className="flex flex-col gap-1 items-center">
              {renderEditableField("ConfirmationSentToLabel", fields?.ConfirmationSentToLabel, confirmationSentToLabel)}
              <span className="text-xs text-brand-200 font-medium font-mono">
                [ Dynamic Email (e.g. &quot;{email}&quot;) ]
              </span>
            </div>
          ) : (
            <p>
              {confirmationSentToLabel}{" "}
              <span className="font-semibold text-white">
                {email}
              </span>.
            </p>
          )}
        </div>

      </div>
    </section>
  );
};

/**
 * DEFAULT EXPORT: ConfirmationCard component.
 * Features full Content Author compatibility (inline edit, fallback guards, prevention of layout shift)
 * and seamless dynamic Next.js parameter hydration wrapped in a clean React.Suspense boundary.
 */
export const Default = (props: ConfirmationCardProps): JSX.Element => {
  // Defensive guard against missing props object
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs font-sans">
        ConfirmationCard properties are missing.
      </div>
    );
  }

  return (
    <Suspense fallback={<ConfirmationCardSkeleton props={props} />}>
      <ConfirmationCardInner {...props} />
    </Suspense>
  );
};
