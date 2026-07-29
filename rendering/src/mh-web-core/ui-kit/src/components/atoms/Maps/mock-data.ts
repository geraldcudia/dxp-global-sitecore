import type { MarkerData } from "./maps.types";

export const BANGKOK_CENTER = { lat: 13.7563, lng: 100.5018 };

export const sampleMarkers: MarkerData[] = [
  {
    id: "1",
    latitude: 13.7563,
    longitude: 100.5018,
    variant: "compact",
    rate: "5,000",
    price: "5,000",
    currencyCode: "THB",
    isNew: true,
    rating: "4.8",
    tripadvisorReviewScore: 4.8,
    hotelName: "Anantara Siam Bangkok Hotel",
    images: [
      { id: "img-1", url: "https://picsum.photos/seed/bangkok1/400/240", alt: "Hotel lobby" },
      { id: "img-2", url: "https://picsum.photos/seed/bangkok2/400/240", alt: "Swimming pool" },
      { id: "img-3", url: "https://picsum.photos/seed/bangkok3/400/240", alt: "Restaurant" },
    ],
  },
  {
    id: "2",
    latitude: 13.764,
    longitude: 100.495,
    variant: "compact",
    rate: "6,800",
    price: "6,800",
    currencyCode: "THB",
    tripadvisorReviewScore: 4.5,
    hotelName: "Avani Riverside Bangkok Hotel",
    images: [
      { id: "img-4", url: "https://picsum.photos/seed/riverside1/400/240", alt: "Hotel exterior" },
    ],
  },
  {
    id: "3",
    latitude: 13.748,
    longitude: 100.51,
    variant: "compact",
    rate: "12,500",
    price: "12,500",
    currencyCode: "THB",
    isNew: true,
    rating: "4.5",
    tripadvisorReviewScore: 4.5,
    hotelName: "Tivoli Bangkok Hotel",
    images: [
      { id: "img-5", url: "https://picsum.photos/seed/tivoli1/400/240", alt: "Room view" },
      { id: "img-6", url: "https://picsum.photos/seed/tivoli2/400/240", alt: "Pool area" },
    ],
  },
];

export const singleMarker: MarkerData[] = [
  {
    id: "1",
    latitude: 13.7563,
    longitude: 100.5018,
    variant: "compact",
    rate: "12,500",
    price: "12,500",
    currencyCode: "THB",
    isNew: true,
    rating: "4.8",
    tripadvisorReviewScore: 4.8,
    hotelName: "Anantara Siam Bangkok Hotel",
    images: [
      { id: "img-1", url: "https://picsum.photos/seed/single1/400/240", alt: "Hotel lobby" },
      { id: "img-2", url: "https://picsum.photos/seed/single2/400/240", alt: "Swimming pool" },
    ],
  },
];
