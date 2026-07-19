export type FieldLike<T = string> =
  | T
  | {
      value?: T;
    };

export type ImageSource = {
  src: string;
  alt?: FieldLike<string>;
};

export type BookingConfirmationBannerFields = {
  backgroundImage?: ImageSource;
  eyebrow?: FieldLike<string>;
  title?: FieldLike<string>;
  bookingRefLabel?: FieldLike<string>;
  confirmationEmailLabel?: FieldLike<string>;
};

export type BookingConfirmationBannerData = {
  bookingRefNo?: string;
  memberEmail?: string;
};

export type BookingConfirmationBannerProps = {
  fields?: BookingConfirmationBannerFields;
  data?: BookingConfirmationBannerData;
  className?: string;
};
