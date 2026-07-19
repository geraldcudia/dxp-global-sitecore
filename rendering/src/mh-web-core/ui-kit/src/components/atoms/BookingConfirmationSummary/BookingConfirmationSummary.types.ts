export type FieldLike<T = string> =
  | T
  | {
      value?: T;
    };

export type SummaryItem = {
  label?: FieldLike<string>;
  value?: FieldLike<string>;
  subtitle?: FieldLike<string>;
};

export type BookingConfirmationSummaryFields = {
  sectionLabel?: FieldLike<string>;
  hotelName?: FieldLike<string>;
  locationLabel?: FieldLike<string>;
  modifyBookingLabel?: FieldLike<string>;
};

export type BookingConfirmationSummaryData = {
  location?: string;
  checkIn?: SummaryItem;
  checkOut?: SummaryItem;
  rooms?: SummaryItem;
};

export type BookingConfirmationSummaryProps = {
  fields?: BookingConfirmationSummaryFields;
  data?: BookingConfirmationSummaryData;
  onModifyBooking?: () => void;
  className?: string;
};
