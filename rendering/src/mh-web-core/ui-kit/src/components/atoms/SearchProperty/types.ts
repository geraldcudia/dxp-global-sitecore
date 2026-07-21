export interface RoomSelection {
  adults: number;
  children: number;
}

export interface SearchData {
  destination: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  rooms: number;
  adults: number;
  children: number;
  roomList: RoomSelection[];
  selectedExperience?: string;
  promoCode?: string;
}

export type SearchStep = "destination" | "dates" | "guests" | "summary";

export interface DestinationOption {
  id: string;
  name: string;
  type: "destination" | "hotel" | "experience";
  subtitle?: string;
}

export interface ExperienceOption {
  id: string;
  name: string;
  image?: string;
}
