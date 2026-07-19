export type FieldLike<T = string> = T | { value?: T };

export type PaymentMethodItem = {
  icon: string;
  label: string;
};

export type BookingConfirmationPaymentSummaryFields = {
  title?: FieldLike<string>;
  paidTodayLabel?: FieldLike<string>;
  infoLabel?: FieldLike<string>;
  payAtHotelLabel?: FieldLike<string>;
  cityTaxLabel?: FieldLike<string>;
  downloadInvoiceLabel?: FieldLike<string>;
};

export type BookingConfirmationPaymentSummaryData = {
  paidTodayAmount: string;
  paidTodayCurrency: string;
  cityTaxAmount: string;
  cityTaxCurrency: string;
  paymentMethod?: PaymentMethodItem;
  invoiceUrl?: string;
};

export type BookingConfirmationPaymentSummaryProps = {
  fields?: BookingConfirmationPaymentSummaryFields;
  data?: BookingConfirmationPaymentSummaryData;
  onDownloadInvoice?: (url: string) => void;
  className?: string;
};
