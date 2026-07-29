"use client";

import * as React from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { Modal } from "../Modal/modal";
import { cn } from "../../../lib/utils";

export type RateCardCodeForReservation = {
  propertyCode: string;
  roomCode: string;
  ratePlanCode: string;
  rateGroupCode: string;
};

export type RateCardData = {
  /** Rate plan name (e.g. "Rate name A") */
  rateName: string;
  /** Short description of the rate */
  description: string;
  /** Badge labels from BFF (e.g. ["FREE_CANCELLATION", "BREAKFAST_INCLUDED"]) */
  badges?: string[];
  /** Optional breakfast add-on price */
  breakfastAddonPrice?: number;
  /** Breakfast add-on currency code */
  breakfastAddonCurrency?: string;
  /** Breakfast add-on label (e.g. "Add breakfast") */
  breakfastAddonLabel?: string;
  /** Member earn points text (e.g. "Earn D$375") */
  earnPointsLabel?: string;
  /** Original price before discount */
  originalPrice?: number;
  /** Current discounted price */
  currentPrice: number;
  /** Price currency code (e.g. "THB") */
  currency: string;
  /** Duration text (e.g. "for 3 nights") */
  duration?: string;
  /** Select button label (e.g. "Select") */
  selectLabel?: string;
  /** Callback when Select is clicked */
  onSelect?: () => void;
  /** Callback when breakfast add-on is toggled */
  onBreakfastToggle?: (checked: boolean) => void;
  /** Reservation codes from content-service for createReservation API */
  codeForReservation?: RateCardCodeForReservation;
  /** Dynamic direct booking benefits from BFF */
  directBookingBenefits?: Array<{ label: string; icon?: string }>;
};

export type RoomRateProps = {
  /** Whether the rate overlay is open */
  isOpen: boolean;
  /** Callback when close is requested */
  onClose: () => void;
  /** Array of rate card data */
  rates: RateCardData[];
  /** Member tier name (e.g. "Silver Tier") */
  memberTierName: string;
  /** Text before tier name (e.g. "You are enjoying ") */
  memberTierPrefix?: string;
  /** Text after tier name (e.g. " rate") */
  memberTierSuffix?: string;
  /** Footer benefit label 1 (e.g. "Direct booking earn up to 200 credits") */
  benefit1Label?: string;
  /** Footer benefit label 2 (e.g. "Best flexible rate guarantee") */
  benefit2Label?: string;
  /** Close button aria label */
  closeAriaLabel?: string;
  /** Custom class name */
  className?: string;
};

function RateCard({
  rateName,
  description,
  badges,
  breakfastAddonPrice,
  breakfastAddonCurrency = "THB",
  breakfastAddonLabel = "Add breakfast",
  earnPointsLabel,
  originalPrice,
  currentPrice,
  currency,
  duration,
  selectLabel = "Select",
  onSelect,
  onBreakfastToggle,
}: RateCardData) {
  const [breakfastChecked, setBreakfastChecked] = React.useState(false);

  const handleBreakfastChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setBreakfastChecked(checked);
    onBreakfastToggle?.(checked);
  };

  return (
    <div className="flex flex-col isolate items-start shrink-0 w-[320px] sm:w-[440px] rounded-md overflow-hidden border border-outline-ghost">
      {/* Rate header — skyblue bg */}
      <div className="bg-base-highlight-medium flex flex-col gap-stack-xs items-center justify-center px-padding-2xl py-padding-md w-full z-[2] select-none text-left">
        <span className="typography-subheading-md font-semibold uppercase text-text-on-light-strong w-full tracking-[2.2px] leading-normal text-left">
          {rateName}
        </span>
        <span className="typography-body-sm text-text-on-light-strong w-full text-left leading-normal">
          {description}
        </span>
      </div>

      {/* Card body — base surface bg */}
      <div className="bg-base-surface flex flex-col gap-stack-xl items-start justify-center p-padding-2xl w-full z-[1]">
        {/* Badge chips */}
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap gap-inline-md items-start select-none">
            {badges.map((badge) => (
              <div
                key={badge}
                className="bg-ui-brand-primary-2x-light px-2 py-1 rounded-xs flex items-center justify-center shrink-0"
              >
                <span className="typography-body-sm font-semibold text-text-on-light-tag-fg whitespace-nowrap leading-none select-none">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Breakfast add-on row */}
        {breakfastAddonPrice !== undefined && (
          <div className="flex gap-inline-xl items-start w-full select-none justify-between">
            <label className="flex gap-inline-md items-center cursor-pointer min-w-0">
              <input
                type="checkbox"
                checked={breakfastChecked}
                onChange={handleBreakfastChange}
                className="size-6 accent-base-brand rounded-none cursor-pointer"
              />
              <span className="typography-body-sm text-text-on-light-strong whitespace-normal md:whitespace-nowrap">
                {breakfastAddonLabel}
              </span>
            </label>
            <div className="flex-1 flex flex-col items-end min-w-px text-right justify-center">
              <div className="flex flex-col gap-stack-xxs items-end justify-center text-text-on-light-strong text-right">
                <div className="flex gap-inline-xs items-baseline justify-end text-right">
                  <span className="font-subheading font-bold text-base leading-none text-text-on-light-strong">
                    +{breakfastAddonPrice.toLocaleString()}
                  </span>
                  <span className="typography-body-xs font-medium text-text-on-light-subtle ml-inline-xs leading-none">
                    {breakfastAddonCurrency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="w-full select-none">
          <div className="h-px bg-[#B8B8B8] w-full" />
        </div>

        {/* Member benefits — earn points */}
        {earnPointsLabel && (
          <div className="flex flex-col gap-stack-xs items-start w-full select-none">
            <div className="flex gap-inline-md items-center text-text-on-light-tag-fg">
              <div className="size-[20px] flex items-center justify-center shrink-0">
                <DynamicIcon
                  name="gift"
                  className="size-[20px] text-text-on-light-tag-fg"
                  aria-hidden
                />
              </div>
              <span className="typography-body-sm text-text-on-light-tag-fg leading-none font-medium">
                {earnPointsLabel}
              </span>
            </div>
          </div>
        )}

        {/* Price + CTA row */}
        <div className="flex flex-col gap-y-stack-md sm:flex-row sm:items-end sm:justify-between w-full">
          {/* Price stack */}
          <div className="flex flex-col gap-stack-xxs items-start justify-center select-none text-left w-full sm:w-auto">
            {/* Original price */}
            {originalPrice !== undefined && (
              <div className="flex gap-inline-xs items-start">
                <span className="typography-body-xs font-bold text-text-on-light-subtle line-through">
                  {originalPrice.toLocaleString()}
                </span>
              </div>
            )}
            {/* Current price */}
            <div className="flex gap-inline-xs items-baseline text-text-on-light-strong text-left">
              <span className="font-subheading font-bold text-[28px] leading-none text-text-on-light-accent">
                {currentPrice.toLocaleString()}
              </span>
              <span className="typography-body-xs font-medium text-text-on-light-subtle leading-none ml-inline-xs">
                {currency}
              </span>
              {duration && (
                <span className="typography-body-xs font-medium text-text-on-light-subtle leading-none whitespace-nowrap ml-inline-xs">
                  {duration}
                </span>
              )}
            </div>
          </div>

          {/* Select CTA */}
          <button
            onClick={onSelect}
            className="bg-action-on-light-primary-bg-enabled hover:bg-action-on-light-primary-bg-hover text-text-on-dark-strong font-subheading font-medium typography-button-wide-sm px-padding-2xl py-padding-md cursor-pointer border-0 outline-none transition-colors duration-200 rounded-md h-12 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-ol-focus uppercase tracking-[1.4px] select-none w-full sm:w-auto mt-stack-md sm:mt-0"
          >
            {selectLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function RoomRateContent({
  rates,
  memberTierName,
  memberTierPrefix,
  memberTierSuffix,
  benefit1Label,
  benefit2Label,
  closeAriaLabel,
  onClose,
}: Omit<RoomRateProps, "isOpen" | "className">) {
  const effectiveBenefits =
    rates[0]?.directBookingBenefits && rates[0].directBookingBenefits.length > 0
      ? rates[0].directBookingBenefits
      : [
          ...(benefit1Label ? [{ label: benefit1Label, icon: "gift" }] : []),
          ...(benefit2Label
            ? [{ label: benefit2Label, icon: "verified" }]
            : []),
        ];

  return (
    <>
      {/* Header: member tier + close */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col items-start">
          <div className="flex gap-inline-md items-center select-none text-text-on-dark-strong">
            {/* Silver/Gold membership card image mockup could go here if needed */}
            <span className="typography-body-md text-text-on-dark-strong leading-none font-medium">
              {memberTierPrefix}
              <strong className="font-subheading font-bold text-text-on-dark-strong ml-1">
                {memberTierName}
              </strong>
              {memberTierSuffix}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="bg-base-surface flex items-center justify-center size-10 p-padding-xs cursor-pointer border-0 outline-none shrink-0 rounded-md shadow-sm hover:shadow-md transition-shadow"
          aria-label={closeAriaLabel}
        >
          <DynamicIcon
            name="close"
            className="size-6 text-text-on-light-strong"
            aria-hidden
          />
        </button>
      </div>

      {/* Rate cards grid */}
      {rates.length > 0 && (
        <div className="flex gap-inline-lg items-center w-full overflow-x-auto pb-padding-xs scrollbar-none select-none">
          {rates.map((rate, idx) => (
            <RateCard key={idx} {...rate} />
          ))}
        </div>
      )}

      {/* Footer benefits bar */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full self-stretch gap-stack-lg md:gap-inline-3xl">
        <div className="flex-1 flex flex-col gap-stack-lg items-start justify-center min-w-px w-full">
          <div className="flex flex-col items-start w-full">
            <div className="flex flex-row items-start justify-start self-stretch gap-[10px] w-full text-text-on-dark-strong select-none flex-wrap md:flex-nowrap">
              {effectiveBenefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center gap-y-1 text-center flex-1 min-w-0 md:flex-initial"
                >
                  <div className="size-6 flex items-center justify-center shrink-0">
                    <DynamicIcon
                      name={benefit.icon || "info"}
                      className="size-6 text-text-on-dark-strong"
                      fallback={
                        <DynamicIcon
                          name="info"
                          className="size-6 text-text-on-dark-strong"
                          aria-hidden
                        />
                      }
                      aria-hidden
                    />
                  </div>
                  <span className="font-body font-normal text-[16px] leading-[24px] text-text-on-dark-strong whitespace-normal break-words text-center line-clamp-3 overflow-hidden">
                    {benefit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export const RoomRate = React.memo(function RoomRate({
  isOpen,
  onClose,
  rates,
  memberTierName,
  memberTierPrefix = "You are enjoying ",
  memberTierSuffix = " rate",
  benefit1Label = "Direct booking earn up to 200 credits",
  benefit2Label = "Best flexible rate guarantee",
  closeAriaLabel = "Close rate details",
  className,
}: RoomRateProps) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile — full-screen modal */}
      {isMobile && (
        <Modal isOpen={isOpen} onClose={onClose}>
          <div className="h-full w-full bg-base-brand flex flex-col gap-stack-3xl p-padding-lg overflow-y-auto">
            <RoomRateContent
              rates={rates}
              memberTierName={memberTierName}
              memberTierPrefix={memberTierPrefix}
              memberTierSuffix={memberTierSuffix}
              benefit1Label={benefit1Label}
              benefit2Label={benefit2Label}
              closeAriaLabel={closeAriaLabel}
              onClose={onClose}
            />
          </div>
        </Modal>
      )}

      {/* Desktop — inline navy overlay */}
      <div
        className={cn("hidden md:flex flex-col items-center w-full", className)}
      >
        {/* Up arrow indicator */}
        <div className="flex items-center justify-center mb-[-4px] size-6 relative z-10 select-none">
          <div className="-rotate-90">
            <DynamicIcon
              name="arrow-left"
              className="size-5 text-text-on-light-strong"
              aria-hidden
            />
          </div>
        </div>

        {/* Main overlay — navy background, 32px vertical, 48px horizontal, gap 24px */}
        <div className="bg-base-brand flex flex-col gap-stack-3xl px-padding-lg sm:px-padding-5xl py-padding-4xl w-full">
          <RoomRateContent
            rates={rates}
            memberTierName={memberTierName}
            memberTierPrefix={memberTierPrefix}
            memberTierSuffix={memberTierSuffix}
            benefit1Label={benefit1Label}
            benefit2Label={benefit2Label}
            closeAriaLabel={closeAriaLabel}
            onClose={onClose}
          />
        </div>
      </div>
    </>
  );
});

export default RoomRate;
