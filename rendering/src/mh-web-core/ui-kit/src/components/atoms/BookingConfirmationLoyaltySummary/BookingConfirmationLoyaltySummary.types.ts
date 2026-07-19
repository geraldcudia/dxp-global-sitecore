export type FieldLike<T = string> = T | { value?: T };

export type ImageSource = {
  src: string;
  alt?: FieldLike<string>;
};

export type TierItem = {
  name: string;
  minPoints: number;
  maxPoints?: number;
  thresholdLabel?: string;
};

export type BookingConfirmationLoyaltySummaryFields = {
  savedLabel?: FieldLike<string>;
  earnedLabel?: FieldLike<string>;
  ctaLabel?: FieldLike<string>;
};

export type BookingConfirmationLoyaltySummaryData = {
  logo?: ImageSource;
  currentPoints: number;
  savedAmount: string;
  savedCurrency?: string;
  earnedAmount: string;
  tiers: TierItem[];
  membershipCardsImage?: ImageSource;
};

export type BookingConfirmationLoyaltySummaryProps = {
  fields?: BookingConfirmationLoyaltySummaryFields;
  data?: BookingConfirmationLoyaltySummaryData;
  className?: string;
};
