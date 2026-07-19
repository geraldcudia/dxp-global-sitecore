import type {
  BookingConfirmationLoyaltySummaryFields,
  BookingConfirmationLoyaltySummaryData,
} from "./BookingConfirmationLoyaltySummary.types";

export const defaultFields: BookingConfirmationLoyaltySummaryFields = {
  savedLabel: { value: "You saved" },
  earnedLabel: { value: "You earned" },
  ctaLabel: { value: "800 D$ to Gold" },
};

export const defaultData: BookingConfirmationLoyaltySummaryData = {
  logo: {
    src: "https://via.placeholder.com/201x30?text=Minor+Discovery",
    alt: "Minor Discovery Logo",
  },
  currentPoints: 891,
  savedAmount: "4,500",
  savedCurrency: "THB",
  earnedAmount: "D$68",
  tiers: [
    { name: "Silver", minPoints: 0 },
    { name: "Gold", minPoints: 1000 },
    { name: "Platinum", minPoints: 5000 },
    { name: "Titanium", minPoints: 15000 },
  ],
  membershipCardsImage: {
    src: "https://via.placeholder.com/31x20?text=Cards",
    alt: "Membership Cards",
  },
};
