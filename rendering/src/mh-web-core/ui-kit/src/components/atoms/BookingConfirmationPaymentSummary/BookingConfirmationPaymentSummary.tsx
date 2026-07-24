"use client";

import React from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import type {
  BookingConfirmationPaymentSummaryProps,
  FieldLike,
} from "./BookingConfirmationPaymentSummary.types";

function resolveValue(value: FieldLike<string> | undefined): string {
  const raw = typeof value === "string" ? value : value?.value;
  return typeof raw === "string" ? raw.trim() : "";
}

function PaymentPill({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex w-full items-center gap-3 bg-white p-3">
      <DynamicIcon name={icon} className="size-6 shrink-0" aria-hidden />
      <p className="font-body text-sm text-primary leading-5">{label}</p>
    </div>
  );
}

export function BookingConfirmationPaymentSummary({
  fields,
  data,
  onDownloadInvoice,
  className,
}: BookingConfirmationPaymentSummaryProps) {
  const title = resolveValue(fields?.title);
  const paidTodayLabel = resolveValue(fields?.paidTodayLabel);
  const infoLabel = resolveValue(fields?.infoLabel);
  const payAtHotelLabel = resolveValue(fields?.payAtHotelLabel);
  const cityTaxLabel = resolveValue(fields?.cityTaxLabel);
  const downloadInvoiceLabel = resolveValue(fields?.downloadInvoiceLabel);

  if (!paidTodayLabel && !payAtHotelLabel) {
    return null;
  }

  return (
    <div className={cn("flex w-full flex-col gap-4 py-6 md:py-10", className)}>
      {title && (
        <h2 className="font-display text-display-md font-bold text-primary leading-[64px]">
          {title}
        </h2>
      )}

      <div className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-3">
        {paidTodayLabel && (
          <div className="flex min-w-0 w-full md:flex-1 flex-col gap-3 rounded border border-base-highlight-lower bg-base-primary-lower p-4">
            <p className="font-body text-[22px] font-medium uppercase leading-[30px] tracking-[2.2px] text-primary">
              {paidTodayLabel}
            </p>

            {data?.paidTodayAmount && (
              <div className="flex items-baseline gap-1">
                <p className="font-body text-[30px] font-bold leading-[42px] text-brand-700">
                  {data.paidTodayAmount}
                </p>
                {data.paidTodayCurrency && (
                  <p className="font-body text-[30px] font-bold leading-[42px] text-brand-700">
                    {data.paidTodayCurrency}
                  </p>
                )}
              </div>
            )}

            {infoLabel && (
              <div className="flex items-start gap-2">
                <DynamicIcon
                  name="info"
                  className="size-4 shrink-0 pt-0.5 text-primary"
                  aria-hidden
                />
                <p
                  className="min-w-0 flex-1 font-body text-sm leading-5 text-primary"
                  dangerouslySetInnerHTML={{ __html: infoLabel }}
                />
              </div>
            )}

            {data?.paymentMethod && (
              <PaymentPill
                icon={data.paymentMethod.icon}
                label={data.paymentMethod.label}
              />
            )}
          </div>
        )}

        {payAtHotelLabel && (
          <div className="flex min-w-0 w-full md:flex-1 flex-col gap-3 self-stretch rounded border border-gray-light-300 bg-gray-light-100 p-4">
            <p className="font-body text-[22px] font-medium uppercase leading-[30px] tracking-[2.2px] text-primary">
              {payAtHotelLabel}
            </p>

            {cityTaxLabel && (
              <div className="flex h-6 items-center justify-between">
                <p className="font-body text-sm font-bold uppercase leading-6 tracking-[1.6px] text-primary">
                  {cityTaxLabel}
                </p>
                {data?.cityTaxAmount && (
                  <div className="flex items-center gap-1">
                    <p className="font-body text-sm font-semibold leading-5 text-brand-700">
                      {data.cityTaxAmount}
                    </p>
                    {data.cityTaxCurrency && (
                      <p className="font-body text-sm font-semibold leading-5 text-brand-700">
                        {data.cityTaxCurrency}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {data?.invoiceUrl && (
        <>
          {/* Mobile — full-width button */}
          <a
            href={data.invoiceUrl}
            onClick={
              onDownloadInvoice
                ? (e) => {
                    e.preventDefault();
                    onDownloadInvoice(data.invoiceUrl!);
                  }
                : undefined
            }
            className="flex md:hidden w-full items-center justify-center bg-transparent border border-primary text-primary font-body text-sm font-medium uppercase tracking-[0.1em] text-center cursor-pointer px-6 py-3 outline-none transition-colors duration-200 hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {downloadInvoiceLabel}
          </a>

          {/* Desktop — link with underline */}
          <div className="hidden md:flex flex-col items-center gap-0 py-4 w-fit">
            <a
              href={data.invoiceUrl}
              onClick={
                onDownloadInvoice
                  ? (e) => {
                      e.preventDefault();
                      onDownloadInvoice(data.invoiceUrl!);
                    }
                  : undefined
              }
              className="font-body text-sm font-medium uppercase tracking-[1.4px] text-primary text-center cursor-pointer border-0 bg-transparent p-0 w-fit"
              target="_blank"
              rel="noopener noreferrer"
            >
              {downloadInvoiceLabel}
            </a>
            <div className="h-px w-full bg-primary" />
          </div>
        </>
      )}
    </div>
  );
}
