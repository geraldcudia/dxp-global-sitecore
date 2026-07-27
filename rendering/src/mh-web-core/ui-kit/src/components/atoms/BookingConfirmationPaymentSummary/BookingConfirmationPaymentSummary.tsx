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
    <div className="flex w-full items-center gap-[12px] bg-white p-3">
      <DynamicIcon name={icon} className="size-6 shrink-0" aria-hidden />
      <p className="font-body text-sm text-text-on-light-strong leading-5">{label}</p>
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
    <div className={cn("bg-base-surface rounded-md py-[40px] flex w-full flex-col gap-[16px]", className)}>
      {title && (
        <h2 className="typography-h3 font-bold text-text-on-light-strong select-none">
          {title}
        </h2>
      )}

      <div className="flex flex-col gap-stack-md md:flex-row md:items-stretch md:gap-inline-md w-full">
        {paidTodayLabel && (
          <div className="flex min-w-0 w-full md:flex-1 flex-col rounded-md border border-outline-ghost bg-base-primary-lower overflow-clip">
            <div className="flex flex-col gap-[12px] p-padding-lg">
              <p className="typography-subheading-md font-semibold uppercase tracking-[2.2px] text-text-on-light-strong select-none leading-none">
                {paidTodayLabel}
              </p>

              {data?.paidTodayAmount && (
                <div className="flex items-baseline gap-inline-xs text-text-on-light-strong select-none leading-none">
                  <p className="font-subheading font-bold text-[30px] leading-[42px] text-text-on-light-strong">
                    {data.paidTodayAmount}
                  </p>
                  {data.paidTodayCurrency && (
                    <p className="typography-body-sm font-semibold text-text-on-light-subtle ml-inline-xs leading-none">
                      {data.paidTodayCurrency}
                    </p>
                  )}
                </div>
              )}

              {infoLabel && (
                <div className="flex items-start gap-inline-md">
                  <DynamicIcon
                    name="info"
                    className="size-4 shrink-0 pt-0.5 text-text-on-light-strong"
                    aria-hidden
                  />
                  <p
                    className="min-w-0 flex-1 typography-body-sm leading-normal text-text-on-light-strong"
                    dangerouslySetInnerHTML={{ __html: infoLabel }}
                  />
                </div>
              )}
            </div>

            {data?.paymentMethod && (
              <PaymentPill
                icon={data.paymentMethod.icon}
                label={data.paymentMethod.label}
              />
            )}
          </div>
        )}

        {payAtHotelLabel && (
          <div className="flex min-w-0 w-full md:flex-1 flex-col gap-[12px] self-stretch rounded-md border border-outline-ghost bg-base-secondary-lower p-padding-lg">
            <p className="typography-subheading-md font-semibold uppercase tracking-[2.2px] text-text-on-light-strong select-none leading-none">
              {payAtHotelLabel}
            </p>

            {cityTaxLabel && (
              <div className="flex h-6 items-center justify-between select-none">
                <p className="typography-body-sm font-bold uppercase leading-none tracking-[1.6px] text-text-on-light-strong">
                  {cityTaxLabel}
                </p>
                {data?.cityTaxAmount && (
                  <div className="flex items-center gap-inline-xs text-text-on-light-strong">
                    <p className="typography-body-sm font-semibold leading-none text-text-on-light-strong">
                      {data.cityTaxAmount}
                    </p>
                    {data.cityTaxCurrency && (
                      <p className="typography-body-sm font-semibold leading-none text-text-on-light-strong ml-inline-xs">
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
            className="flex md:hidden w-full items-center justify-center bg-action-on-light-primary-bg-enabled hover:bg-action-on-light-primary-bg-hover text-text-on-dark-strong font-subheading font-semibold text-sm uppercase tracking-[1.4px] px-padding-xl py-padding-md cursor-pointer border-0 outline-none rounded-md h-12 transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-ol-focus select-none mt-spacing-stack-md"
            target="_blank"
            rel="noopener noreferrer"
          >
            {downloadInvoiceLabel}
          </a>

          {/* Desktop — link with underline */}
          <div className="hidden md:flex flex-col items-start gap-y-0.5 mt-spacing-stack-md cursor-pointer select-none group w-fit">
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
              className="font-subheading text-sm font-semibold uppercase tracking-[1.4px] text-text-on-light-strong text-center cursor-pointer border-0 bg-transparent p-0 w-fit"
              target="_blank"
              rel="noopener noreferrer"
            >
              {downloadInvoiceLabel}
            </a>
            <div className="h-px w-full bg-base-brand" />
          </div>
        </>
      )}
    </div>
  );
}
