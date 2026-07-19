import type {
  BookingConfirmationPaymentSummaryFields,
  BookingConfirmationPaymentSummaryData,
} from "./BookingConfirmationPaymentSummary.types";

export const defaultFields: BookingConfirmationPaymentSummaryFields = {
  title: { value: "Price Summary" },
  paidTodayLabel: { value: "You've paid today" },
  infoLabel: {
    value:
      "Price shown is approximate. You'll be charged in the hotel's local currency based on today's exchange rate.",
  },
  payAtHotelLabel: { value: "Pay at Hotel" },
  cityTaxLabel: { value: "City tax" },
  downloadInvoiceLabel: { value: "Download Invoice" },
};

export const defaultData: BookingConfirmationPaymentSummaryData = {
  paidTodayAmount: "32,400",
  paidTodayCurrency: "THB",
  cityTaxAmount: "720",
  cityTaxCurrency: "THB",
  paymentMethod: {
    icon: "visa",
    label: "Paid via VISA ending in 4412",
  },
  invoiceUrl: "#",
};
