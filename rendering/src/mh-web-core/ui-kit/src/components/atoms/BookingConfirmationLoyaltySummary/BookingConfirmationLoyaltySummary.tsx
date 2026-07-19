/* eslint-disable @next/next/no-img-element */
import React from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { ProgressBar } from "../ProgressBar";
import type {
  BookingConfirmationLoyaltySummaryProps,
  FieldLike,
  TierItem,
  ImageSource,
} from "./BookingConfirmationLoyaltySummary.types";

function resolveValue(value: FieldLike<string> | undefined): string {
  const raw = typeof value === "string" ? value : value?.value;
  return typeof raw === "string" ? raw.trim() : "";
}

function resolveAlt(value: FieldLike<string> | undefined): string {
  const resolved = resolveValue(value);
  return resolved || "";
}

function formatThreshold(points: number): string {
  return `D$${points.toLocaleString()}`;
}

function findCurrentTierIndex(
  tiers: TierItem[],
  currentPoints: number,
): number {
  for (let i = tiers.length - 1; i >= 0; i--) {
    if (currentPoints >= tiers[i].minPoints) {
      return i;
    }
  }
  return 0;
}

function TierProgressItem({
  tier,
  isCurrent,
}: {
  tier: TierItem;
  isCurrent: boolean;
}) {
  return (
    <div className="flex w-20 flex-col items-center gap-2">
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          isCurrent ? "bg-white" : "border border-white/50 bg-[#13213c]",
        )}
      >
        {isCurrent && (
          <DynamicIcon name="check" className="size-6 text-[#13213c]" />
        )}
      </div>
      <div className="flex flex-col items-center gap-0.5 text-center">
        <p className="w-full text-sm font-semibold text-white">
          {tier.name}
        </p>
        <p className="w-full text-xs uppercase tracking-normal text-white/50">
          {tier.thresholdLabel ?? formatThreshold(tier.minPoints)}
        </p>
      </div>
    </div>
  );
}

function StatColumn({
  label,
  amount,
  currency,
}: {
  label: string;
  amount: string;
  currency?: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-0.5">
      <p className="w-full text-center text-sm font-medium text-white/60">
        {label}
      </p>
      <div className="flex items-baseline justify-center gap-1">
        <p className="text-[30px] font-bold leading-[42px] text-white">
          {amount}
        </p>
        {currency && (
          <p className="text-xs leading-4 text-[#7b889a]">{currency}</p>
        )}
      </div>
    </div>
  );
}

function LogoImage({ logo }: { logo: ImageSource }) {
  const alt = resolveAlt(logo.alt);
  return (
    <img
      src={logo.src}
      alt={alt}
      className="h-[30px] w-auto object-contain"
    />
  );
}

export function BookingConfirmationLoyaltySummary({
  fields,
  data,
  className,
}: BookingConfirmationLoyaltySummaryProps) {
  const savedLabel = resolveValue(fields?.savedLabel) || "You saved";
  const earnedLabel = resolveValue(fields?.earnedLabel) || "You earned";
  const ctaLabel = resolveValue(fields?.ctaLabel);

  if (!data) {
    return null;
  }

  const currentTierIndex = findCurrentTierIndex(
    data.tiers,
    data.currentPoints,
  );
  const currentTier = data.tiers[currentTierIndex];
  const nextTier = data.tiers[currentTierIndex + 1];

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center gap-6 border border-[rgba(255,220,195,0.3)] bg-[#13213c] px-[17px] py-[49px]",
        className,
      )}
    >
      {data.logo && <LogoImage logo={data.logo} />}

      <div className="flex w-full justify-center gap-8">
        <StatColumn
          label={savedLabel}
          amount={data.savedAmount}
          currency={data.savedCurrency}
        />
        <StatColumn label={earnedLabel} amount={data.earnedAmount} />
      </div>

      {data.tiers.length > 0 && (
        <div className="relative w-full">
          <ProgressBar
            currentValue={data.currentPoints}
            minValue={currentTier.minPoints}
            maxValue={nextTier?.minPoints ?? currentTier.minPoints}
            className="absolute left-10 right-6 top-[15px]"
          />
          <div className="relative z-10 flex justify-between">
            {data.tiers.map((tier, index) => (
              <TierProgressItem
                key={tier.name}
                tier={tier}
                isCurrent={index === currentTierIndex}
              />
            ))}
          </div>
        </div>
      )}

      {(ctaLabel || data.membershipCardsImage) && (
        <div className="flex h-12 items-center justify-center gap-2">
          {ctaLabel && (
            <p className="text-base font-medium text-white">{ctaLabel}</p>
          )}
          {data.membershipCardsImage && (
            <img
              src={data.membershipCardsImage.src}
              alt={resolveAlt(data.membershipCardsImage.alt)}
              className="h-5 w-auto rounded"
            />
          )}
        </div>
      )}
    </div>
  );
}
