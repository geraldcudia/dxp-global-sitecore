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
    <div className="flex flex-col isolate items-start shrink-0 w-full max-w-[440px] rounded-md overflow-hidden border border-outline-ghost">
      {/* Rate header — skyblue bg */}
      <div className="bg-base-highlight-medium flex flex-col gap-stack-xs items-center justify-center px-padding-2xl py-padding-md w-full z-[2] select-none">
        <span className="typography-subheading-lg font-bold uppercase text-text-on-light-strong w-full tracking-wide">
          {rateName}
        </span>
        <span className="typography-body-sm text-text-on-light-strong w-full">
          {description}
        </span>
      </div>

      {/* Card body — base surface bg */}
      <div className="bg-base-surface flex flex-col gap-stack-lg items-start justify-center p-padding-xl w-full z-[1]">
        {/* Badge chips */}
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap gap-inline-md items-start select-none">
            {badges.map((badge) => (
              <div
                key={badge}
                className="bg-ui-brand-primary-2x-light px-padding-xs py-padding-3xs rounded-xs"
              >
                <span className="typography-body-xs font-medium text-text-on-light-strong whitespace-nowrap">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Breakfast add-on row */}
        {breakfastAddonPrice !== undefined && (
          <div className="flex gap-inline-xl items-start w-full select-none">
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
            <div className="flex-1 flex flex-col items-end min-w-px">
              <div className="flex flex-col gap-stack-xxs items-end justify-center text-text-on-light-strong">
                <div className="flex gap-inline-xs items-baseline">
                  <span className="typography-subheading-md font-bold leading-none">
                    +{breakfastAddonPrice.toLocaleString()}
                  </span>
                  <span className="typography-body-xs font-medium text-text-on-light-subtle ml-inline-xs">
                    {breakfastAddonCurrency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="w-full select-none">
          <div className="h-border-width-sm bg-outline-muted w-full" />
        </div>

        {/* Member benefits — earn points */}
        {earnPointsLabel && (
          <div className="flex flex-col gap-stack-xs items-start w-full select-none">
            <div className="flex gap-inline-md items-center text-text-on-light-medium">
              <div className="size-6 flex items-center justify-center">
                <span className="typography-subheading-md font-bold">
                  $
                </span>
              </div>
              <span className="typography-body-sm text-text-on-light-medium leading-none">
                {earnPointsLabel}
              </span>
            </div>
          </div>
        )}

        {/* Price + CTA row */}
        <div className="flex flex-wrap items-end justify-between gap-y-stack-md w-full">
          {/* Price stack */}
          <div className="flex flex-col gap-stack-xxs items-start justify-center select-none">
            {/* Original price */}
            {originalPrice !== undefined && (
              <div className="flex gap-inline-xs items-start">
                <span className="typography-body-xs font-medium text-text-on-light-muted line-through">
                  {originalPrice.toLocaleString()}
                </span>
              </div>
            )}
            {/* Current price */}
            <div className="flex gap-inline-xs items-baseline text-text-on-light-strong">
              <span className="typography-subheading-xl font-bold text-text-on-light-accent leading-none">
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
            className="bg-action-on-light-primary-bg-enabled hover:bg-action-on-light-primary-bg-hover text-text-on-dark-strong font-subheading font-medium typography-button-wide-md px-padding-xl py-padding-md cursor-pointer border-0 outline-none transition-colors duration-200 rounded-md h-12 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-ol-focus uppercase"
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
  return (
    <>
      {/* Header: member tier + close */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col items-start">
          <div className="flex gap-inline-md items-start select-none">
            <span className="typography-body-md text-text-on-dark-strong leading-none">
              {memberTierPrefix}
              <strong className="font-subheading font-bold text-text-on-dark-strong">{memberTierName}</strong>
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
        <div className="flex gap-inline-lg items-start w-full overflow-x-auto pb-padding-xs">
          {rates.map((rate, idx) => (
            <RateCard key={idx} {...rate} />
          ))}
        </div>
      )}

      {/* Footer benefits bar */}
      <div className="flex gap-inline-3xl items-center w-full select-none text-text-on-dark-strong">
        <div className="flex-1 flex flex-col gap-stack-lg items-start justify-center min-w-px">
          <div className="flex flex-col items-start w-full">
            <div className="flex gap-inline-3xl items-start w-full flex-wrap gap-y-stack-md">
              {/* Benefit 1 */}
              <div className="flex gap-inline-md items-center justify-center">
                <div className="size-6 flex items-center justify-center">
                  <DynamicIcon
                    name="gift"
                    className="size-6 text-text-on-dark-strong"
                    aria-hidden
                  />
                </div>
                <span className="typography-body-sm md:typography-body-md text-text-on-dark-strong whitespace-normal md:whitespace-nowrap">
                  {benefit1Label}
                </span>
              </div>
              {/* Benefit 2 */}
              <div className="flex gap-inline-md items-center justify-center">
                <div className="size-6 flex items-center justify-center">
                  <DynamicIcon
                    name="verified"
                    className="size-6 text-text-on-dark-strong"
                    aria-hidden
                  />
                </div>
                <span className="typography-body-sm md:typography-body-md text-text-on-dark-strong whitespace-normal md:whitespace-nowrap">
                  {benefit2Label}
                </span>
              </div>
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
      {/* Mobile — full-screen modal (like All Amenities) */}
      {isMobile && (
        <Modal isOpen={isOpen} onClose={onClose} showCloseButton={false}>
          <div className="h-full w-full bg-base-brand flex flex-col gap-stack-xl p-padding-lg overflow-y-auto">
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

      {/* Desktop — inline navy overlay (current behavior) */}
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

        {/* Main overlay — navy background */}
        <div className="bg-base-brand flex flex-col gap-stack-xl px-padding-2xl md:px-padding-6xl py-padding-3xl w-full">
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
