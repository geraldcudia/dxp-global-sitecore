import type {
  BookingConfirmationSummaryFields,
  BookingConfirmationSummaryData,
} from "./BookingConfirmationSummary.types";

export const defaultFields: BookingConfirmationSummaryFields = {
  sectionLabel: { value: "Your Stay" },
  hotelName: { value: "Anantara Koh Yao Yai Resort & Villas" },
  locationLabel: {
    value: "88, 8, Koh Yao Yai, Ko Yao District, Phang Nga 82160, Thailand",
  },
  modifyBookingLabel: { value: "Modify Booking" },
};

export const defaultData: BookingConfirmationSummaryData = {
  location: "88, 8, Koh Yao Yai, Ko Yao District, Phang Nga 82160, Thailand",
  checkIn: {
    label: { value: "Check-in" },
    value: { value: "Wed 1 Jul" },
    subtitle: { value: "03:00 pm" },
  },
  checkOut: {
    label: { value: "Check-out" },
    value: { value: "Sat 4 Jul" },
    subtitle: { value: "12:00 pm, 3 Nights" },
  },
  rooms: {
    label: { value: "Rooms" },
    value: { value: "Deluxe Pool Villa x 1" },
    subtitle: { value: "2 adults, with breakfast" },
  },
};
