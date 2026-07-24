import type { PropertyDetailSummaryProps } from "./property-detail-summary.types";

export const mockPropertyDetailSummaryFields: PropertyDetailSummaryProps = {
  fields: {
    hero: {
      hotelName: { value: "Anantara Koh Yao Yai Resort & Villas" },
      photoLibraryLabel: { value: "View photo gallery" },
      view360Label: { value: "360 degree view" },
      shareLabel: { value: "Share this hotel" },
    },
    location: {
      addressLabel: {
        value:
          "88, 8, Koh Yao Yai, Ko Yao District, Phang Nga 82160, Thailand",
      },
    },
    rating: {
      value: { value: "4.8/5" },
      reviewsCount: { value: "248" },
      reviewsLabel: { value: "reviews" },
    },
    description: {
      value:
        "Perched on the pristine shores of Koh Yao Yai, one of Thailand's last unspoiled islands, this all-villa sanctuary offers an intimate escape into nature. Surrounded by emerald limestone cliffs, turquoise waters, and lush jungle.",
    },
    readMoreLabel: { value: "READ MORE" },
    readLessLabel: { value: "READ LESS" },
    allAmenitiesLabel: { value: "ALL AMENITIES" },
    modalTitle: { value: "All Amenities" },
    amenitiesYoullEnjoyTitleLabel: { value: "AMENITIES YOU'LL ENJOY" },
    moreAmenitiesTitleLabel: { value: "MORE AMENITIES" },
    closeLabel: { value: "Close" },
    featuresTitleLabel: { value: "FEATURES" },
    policiesTitleLabel: { value: "POLICIES" },
    checkInLabel: { value: "Check-in" },
    checkOutLabel: { value: "Check-out" },
  },
  heroImages: [
    {
      src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
      alt: { value: "Hotel exterior at sunset" },
    },
    {
      src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1920&auto=format&fit=crop",
      alt: { value: "Pool overlooking the ocean" },
    },
    {
      src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1920&auto=format&fit=crop",
      alt: { value: "Deluxe room interior" },
    },
  ],
  hotelStarRating: 5,
  layout: "horizontal",
  amenities: [
    { icon: "beach", label: { value: "Beachfront" } },
    { icon: "wifi", label: { value: "Free WiFi" } },
    { icon: "parking", label: { value: "Free Parking" } },
    { icon: "restaurant", label: { value: "On-site Restaurant" } },
  ],
  moreAmenities: [
    { icon: "pool", label: { value: "Pool" } },
    { icon: "gym", label: { value: "Gym" } },
    { icon: "spa", label: { value: "Spa" } },
    { icon: "concierge", label: { value: "Concierge" } },
    { icon: "laundry", label: { value: "Laundry" } },
    { icon: "valet-service", label: { value: "Valet Service" } },
    { icon: "meeting-room", label: { value: "Meeting Room" } },
    { icon: "room-service", label: { value: "Room Service" } },
  ],
  features: [
    { label: { value: "Free cancellation available" } },
    { label: { value: "Pet friendly" } },
    { label: { value: "Non-smoking rooms" } },
    { label: { value: "24-hour front desk" } },
  ],
  policies: {
    checkInTime: { value: "03:00 PM" },
    checkOutTime: { value: "12:00 PM" },
  },
};
