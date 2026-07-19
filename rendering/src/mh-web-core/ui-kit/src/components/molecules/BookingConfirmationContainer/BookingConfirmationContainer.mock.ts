import type { BookingConfirmationContainerProps } from "./BookingConfirmationContainer.types";
import {
  defaultFields as bannerFields,
  defaultData as bannerData,
} from "../../atoms/BookingConfirmationBanner/BookingConfirmationBanner.mock";
import {
  defaultFields as summaryFields,
  defaultData as summaryData,
} from "../../atoms/BookingConfirmationSummary/BookingConfirmationSummary.mock";
import {
  defaultFields as paymentFields,
  defaultData as paymentData,
} from "../../atoms/BookingConfirmationPaymentSummary/BookingConfirmationPaymentSummary.mock";
import {
  defaultFields as loyaltyFields,
  defaultData as loyaltyData,
} from "../../atoms/BookingConfirmationLoyaltySummary/BookingConfirmationLoyaltySummary.mock";

export const defaultProps: BookingConfirmationContainerProps = {
  banner: {
    fields: bannerFields,
    data: bannerData,
  },
  summary: {
    fields: summaryFields,
    data: summaryData,
  },
  paymentSummary: {
    fields: paymentFields,
    data: paymentData,
  },
  loyaltySummary: {
    fields: loyaltyFields,
    data: loyaltyData,
  },
};

export const withoutLoyaltyProps: BookingConfirmationContainerProps = {
  banner: {
    fields: bannerFields,
    data: bannerData,
  },
  summary: {
    fields: summaryFields,
    data: summaryData,
  },
  paymentSummary: {
    fields: paymentFields,
    data: paymentData,
  },
};

export const withoutPaymentMethodProps: BookingConfirmationContainerProps = {
  banner: {
    fields: bannerFields,
    data: bannerData,
  },
  summary: {
    fields: summaryFields,
    data: summaryData,
  },
  paymentSummary: {
    fields: paymentFields,
    data: {
      ...paymentData,
      paymentMethod: undefined,
      invoiceUrl: undefined,
    },
  },
  loyaltySummary: {
    fields: loyaltyFields,
    data: loyaltyData,
  },
};

export const withoutBannerImageProps: BookingConfirmationContainerProps = {
  banner: {
    fields: {
      ...bannerFields,
      backgroundImage: undefined,
    },
    data: bannerData,
  },
  summary: {
    fields: summaryFields,
    data: summaryData,
  },
  paymentSummary: {
    fields: paymentFields,
    data: paymentData,
  },
  loyaltySummary: {
    fields: loyaltyFields,
    data: loyaltyData,
  },
};
