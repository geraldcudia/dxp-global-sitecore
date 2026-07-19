import type { BookingConfirmationBannerProps } from "../../atoms/BookingConfirmationBanner/BookingConfirmationBanner.types";
import type { BookingConfirmationSummaryProps } from "../../atoms/BookingConfirmationSummary/BookingConfirmationSummary.types";
import type { BookingConfirmationPaymentSummaryProps } from "../../atoms/BookingConfirmationPaymentSummary/BookingConfirmationPaymentSummary.types";
import type { BookingConfirmationLoyaltySummaryProps } from "../../atoms/BookingConfirmationLoyaltySummary/BookingConfirmationLoyaltySummary.types";
import type { CarouselItem } from "../../atoms/Carousel/Carousel.types";

export type ThingsToDoSection = {
  eyebrow?: string;
  title: string;
  items: CarouselItem[];
};

export type BookingConfirmationContainerProps = {
  banner?: BookingConfirmationBannerProps;
  summary?: BookingConfirmationSummaryProps;
  paymentSummary?: BookingConfirmationPaymentSummaryProps;
  loyaltySummary?: BookingConfirmationLoyaltySummaryProps;
  thingsToDo?: ThingsToDoSection;
  className?: string;
};
