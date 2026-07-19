import type {
  BookingConfirmationBannerFields,
  BookingConfirmationBannerData,
} from "./BookingConfirmationBanner.types";

export const defaultFields: BookingConfirmationBannerFields = {
  backgroundImage: {
    src: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=1600&q=80",
    alt: "Tropical resort pool at sunset",
  },
  eyebrow: { value: "BOOKING CONFIRMED" },
  title: { value: "Your Phuket Countdown Starts Now." },
  bookingRefLabel: { value: "Booking Ref: " },
  confirmationEmailLabel: { value: "Confirmation sent to " },
};

export const defaultData: BookingConfirmationBannerData = {
  bookingRefNo: "MH8823412",
  memberEmail: "j.titanium@member.com",
};

export const withoutImageData: BookingConfirmationBannerData = {
  bookingRefNo: "MH8823412",
  memberEmail: "j.titanium@member.com",
};
