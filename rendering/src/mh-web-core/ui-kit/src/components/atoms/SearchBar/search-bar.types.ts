import { Dayjs } from "dayjs";

export interface SuggestionDestination {
  id: string;
  title: string;
  destinationType: string;
  propertyCount: number;
  countryName: string;
  regionName: string;
}

export interface SuggestionProperty {
  id: string;
  title: string;
  cityName: string;
  countryName: string;
  regionName: string;
  iconDomain?: string;
  iconPath?: string;
}

export interface SuggestionData {
  destinations: SuggestionDestination[];
  properties: SuggestionProperty[];
}

export interface RoomDetail {
  adult: number;
  child: number;
  infant: number;
}

export interface SearchData {
  destination: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  roomDetail?: RoomDetail[];
  adults: number;
  child: number;
  promoCode: string;
  selectedStayTypes?: string[];
}

export type SearchBarVariant = "dark" | "light";

export const SEARCH_BAR_THEME = {
  dark: {
    text: "text-white",
    border: "border-white/10",
    bgActive: "bg-white/10",
    bgHover: "hover:bg-white/5",
    placeholder: "placeholder:text-white",
  },
  light: {
    text: "text-[#13213c]",
    border: "border-gray-200",
    bgActive: "bg-[#f5f5f5]",
    bgHover: "hover:bg-[#f5f5f5]/60",
    placeholder: "placeholder:text-[#13213c]",
  },
} as const;

export interface SearchBarProps {
  onSearch?: (searchData: SearchData) => void;
  listingPageUrl?: string;
  variant?: SearchBarVariant;
  className?: string;
  initialData?: Partial<SearchData>;
  destinationLabel?: string;
  destinationPlaceholder?: string;
  checkInCheckOutLabel?: string;
  roomsGuestsLabel?: string;
  promoCodeLabel?: string;
  findHotelsButtonLabel?: string;
  adultLabel?: string;
  adultHelpText?: string;
  childLabel?: string;
  childHelpText?: string;
  infantLabel?: string;
  infantHelpText?: string;
  maxGuests?: number;
  maxRooms?: number;
  suggestionData?: SuggestionData;

  // Destination labels
  useCurrentLocationLabel?: string;
  nearLocationLabel?: string;
  recentSearchesLabel?: string;
  trendingDestinationLabel?: string;
  trendingPropertiesLabel?: string;
  destinationsLabel?: string;
  propertiesLabel?: string;
  propertiesCountLabel?: string;
  noMatchesLabel?: string;

  // Dates labels
  selectDatesLabel?: string;
  selectCheckoutLabel?: string;
  cancelLabel?: string;
  selectNightsLabelTemplate?: (nights: number) => string;
  selectNightsLabel?: string;
  weekdays?: string[];
  soldOutLabel?: string;

  // Rooms & Guests labels
  roomLabel?: string;
  roomsLabel?: string;
  guestLabel?: string;
  guestsLabel?: string;
  applyLabel?: string;
  removeLabel?: string;

  // Promo Code labels
  promoPlaceholder?: string;
  applyButtonLabel?: string;
  appliedPromoLabelPrefix?: string;
}

export interface DestinationProps {
  value: string;
  onChange: (value: string) => void;
  variant: SearchBarVariant;
  activeDropdown: string | null;
  setActiveDropdown: (dropdown: "destination" | "dates" | "guests" | "promo" | null) => void;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  isSticky?: boolean;
  autoFocus?: boolean;
  label?: string;
  placeholder?: string;
  suggestionData?: SuggestionData;
  useCurrentLocationLabel?: string;
  nearLocationLabel?: string;
  recentSearchesLabel?: string;
  trendingDestinationLabel?: string;
  trendingPropertiesLabel?: string;
  destinationsLabel?: string;
  propertiesLabel?: string;
  propertiesCountLabel?: string;
  noMatchesLabel?: string;
}

export interface DatesProps {
  startDate: Dayjs | null;
  endDate: Dayjs | null;
  onChange: (start: Dayjs | null, end: Dayjs | null) => void;
  variant: SearchBarVariant;
  activeDropdown: string | null;
  setActiveDropdown: (dropdown: "destination" | "dates" | "guests" | "promo" | null) => void;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  isSticky?: boolean;
  label?: string;
  selectDatesLabel?: string;
  selectCheckoutLabel?: string;
  cancelLabel?: string;
  selectNightsLabelTemplate?: (nights: number) => string;
  selectNightsLabel?: string;
  weekdays?: string[];
  soldOutLabel?: string;
}

export interface RoomsGuestsProps {
  rooms: number;
  roomDetail: RoomDetail[];
  onChange: (rooms: number, roomDetail: RoomDetail[]) => void;
  variant: SearchBarVariant;
  activeDropdown: string | null;
  setActiveDropdown: (dropdown: "destination" | "dates" | "guests" | "promo" | null) => void;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  isSticky?: boolean;
  label?: string;
  adultLabel?: string;
  adultHelpText?: string;
  childLabel?: string;
  childHelpText?: string;
  infantLabel?: string;
  infantHelpText?: string;
  maxGuests?: number;
  maxRooms?: number;
  roomLabel?: string;
  roomsLabel?: string;
  guestLabel?: string;
  guestsLabel?: string;
  cancelLabel?: string;
  applyLabel?: string;
  removeLabel?: string;
}

export interface PromoCodeProps {
  promoCode: string;
  appliedPromo: string;
  onPromoChange: (value: string) => void;
  onApplyPromo: (value: string) => void;
  onSearch?: () => void;
  variant: SearchBarVariant;
  activeDropdown: string | null;
  setActiveDropdown: (dropdown: "destination" | "dates" | "guests" | "promo" | null) => void;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  isSticky?: boolean;
  label?: string;
  placeholder?: string;
  applyButtonLabel?: string;
  appliedPromoLabelPrefix?: string;
}
