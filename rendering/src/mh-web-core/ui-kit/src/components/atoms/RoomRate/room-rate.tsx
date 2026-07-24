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
    <div className="flex flex-col isolate items-start shrink-0 w-full max-w-[440px]">
      {/* Rate header — skyblue bg */}
      <div className="bg-[#90cef1] flex flex-col gap-2 items-center justify-center px-6 py-4 w-full z-[2]">
        <span className="font-sans font-semibold text-[18px] md:text-[22px] tracking-[2.2px] uppercase text-[#13213c] w-full leading-[24px] md:leading-[30px] break-words">
          {rateName}
        </span>
        <span className="font-body font-normal text-sm text-[#13213c] w-full leading-[20px]">
          {description}
        </span>
      </div>

      {/* Card body — white bg */}
      <div className="bg-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.04)] flex flex-col gap-4 items-start justify-center p-6 w-full z-[1]">
        {/* Badge chips */}
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap gap-2 items-start">
            {badges.map((badge) => (
              <div key={badge} className="bg-[#e5e8f0] px-2 py-1 rounded-[4px]">
                <span className="font-sans font-medium text-sm text-[#475377] whitespace-nowrap leading-[20px]">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Breakfast add-on row */}
        {breakfastAddonPrice !== undefined && (
          <div className="flex gap-4 items-start w-full">
            <label className="flex gap-2 items-center cursor-pointer min-w-0">
              <input
                type="checkbox"
                checked={breakfastChecked}
                onChange={handleBreakfastChange}
                className="size-[24px] accent-[#13213c] rounded-none cursor-pointer"
              />
              <span className="font-body font-normal text-sm text-[#13213c] leading-[20px] whitespace-normal md:whitespace-nowrap">
                {breakfastAddonLabel}
              </span>
            </label>
            <div className="flex-1 flex flex-col items-end min-w-px">
              <div className="flex flex-col gap-1 items-end justify-center">
                <div className="flex gap-1 items-baseline">
                  <span className="font-sans font-bold text-base text-[#13213c] leading-[24px]">
                    +{breakfastAddonPrice.toLocaleString()}
                  </span>
                  <span className="font-body font-medium text-sm text-[#5c5c5c] leading-[20px]">
                    {breakfastAddonCurrency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="w-full">
          <div className="h-px bg-[#d4d4d4] w-full" />
        </div>

        {/* Member benefits — earn points */}
        {earnPointsLabel && (
          <div className="flex flex-col gap-2 items-start w-full">
            <div className="flex gap-1 items-center">
              {/* TODO: Replace with DynamicIcon "earn-ds" once added to icon pipeline */}
              <div className="size-6 flex items-center justify-center">
                <span className="font-sans font-bold text-sm text-[#323d5e]">
                  $
                </span>
              </div>
              <span className="font-body font-normal text-sm text-[#323d5e] leading-[20px] whitespace-normal md:whitespace-nowrap">
                {earnPointsLabel}
              </span>
            </div>
          </div>
        )}

        {/* Price + CTA row */}
        <div className="flex flex-wrap items-end justify-between gap-y-4 w-full">
          {/* Price stack */}
          <div className="flex flex-col gap-1 items-start justify-center">
            {/* Original price */}
            {originalPrice !== undefined && (
              <div className="flex gap-1 items-start">
                <span className="font-sans font-bold text-sm text-[#5c5c5c] leading-[20px] line-through">
                  {originalPrice.toLocaleString()}
                </span>
              </div>
            )}
            {/* Current price */}
            <div className="flex gap-1 items-end">
              <span className="font-sans font-bold text-[22px] md:text-[28px] leading-[22px] md:leading-[28px] text-[#998b68] shrink-0">
                {currentPrice.toLocaleString()}
              </span>
              <span className="font-body font-medium text-sm text-[#5c5c5c] leading-[20px]">
                {currency}
              </span>
              {duration && (
                <span className="font-body font-medium text-sm text-[#5c5c5c] leading-[20px] whitespace-nowrap">
                  {duration}
                </span>
              )}
            </div>
          </div>

          {/* Select CTA */}
          <button
            onClick={onSelect}
            className="bg-[#13213c] cursor-pointer text-white font-sans font-medium text-sm tracking-[1.4px] uppercase px-6 py-4 cursor-pointer border-0 outline-none transition-colors duration-200 hover:bg-[#202b47] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#13213c] leading-[20px]"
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
          <div className="flex gap-2 items-start">
            <span className="font-body font-normal text-base text-white leading-[24px]">
              {memberTierPrefix}
              <strong className="font-sans font-bold">
                {memberTierName}
              </strong>
              {memberTierSuffix}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="bg-white flex items-center justify-center size-10 p-2 cursor-pointer border-0 outline-none shrink-0"
          aria-label={closeAriaLabel}
        >
          <DynamicIcon
            name="close"
            className="size-6 text-[#13213c]"
            aria-hidden
          />
        </button>
      </div>

      {/* Rate cards grid */}
      {rates.length > 0 && (
        <div className="flex gap-3 items-start w-full overflow-x-auto pb-2">
          {rates.map((rate, idx) => (
            <RateCard key={idx} {...rate} />
          ))}
        </div>
      )}

      {/* Footer benefits bar */}
      <div className="flex gap-6 items-center w-full">
        <div className="flex-1 flex flex-col gap-6 items-start justify-center min-w-px">
          <div className="flex flex-col items-start w-full">
            <div className="flex gap-4 items-start w-full">
              {/* Benefit 1 */}
              <div className="flex gap-1 items-center justify-center">
                <div className="size-6 flex items-center justify-center">
                  <DynamicIcon
                    name="gift"
                    className="size-6 text-[#ffffff]"
                    aria-hidden
                  />
                </div>
                <span className="font-body font-normal text-sm md:text-base text-white leading-[20px] md:leading-[24px] whitespace-normal md:whitespace-nowrap min-w-0 break-words">
                  {benefit1Label}
                </span>
              </div>
              {/* Benefit 2 */}
              <div className="flex gap-1 items-center justify-center">
                <div className="size-6 flex items-center justify-center">
                  <DynamicIcon
                    name="verified"
                    className="size-6 text-[#ffffff]"
                    aria-hidden
                  />
                </div>
                <span className="font-body font-normal text-sm md:text-base text-white leading-[20px] md:leading-[24px] whitespace-normal md:whitespace-pre min-w-0 break-words">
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
          <div className="h-full w-full bg-[#13213c] flex flex-col gap-6 items-start p-4 overflow-y-auto">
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
      <div className={cn("hidden md:flex flex-col items-center w-full", className)}>
        {/* Up arrow indicator */}
        <div className="flex items-center justify-center mb-[-4px] size-6 relative z-10">
          <div className="-rotate-90">
            <DynamicIcon
              name="arrow-left"
              className="size-5 text-[#13213c]"
              aria-hidden
            />
          </div>
        </div>

        {/* Main overlay — navy background */}
        <div className="bg-[#13213c] flex flex-col gap-6 items-start px-6 md:px-12 py-8 w-full">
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
