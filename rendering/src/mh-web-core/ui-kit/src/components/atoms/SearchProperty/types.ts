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
  cityCode?: string;
  countryCode?: string;
  destinationType?: string;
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

export interface SearchPropertyLabels {
  // Global / General labels
  editLabel?: string;
  continueLabel?: string;
  chooseDatesLabel?: string;
  selectDatesLabel?: string;
  roomSingleLabel?: string;
  roomPluralLabel?: string;
  guestSingleLabel?: string;
  guestPluralLabel?: string;
  nightSingleLabel?: string;
  nightPluralLabel?: string;
  searchPropertiesLabel?: string;
  ageBasedRatesLabel?: string;
  orLabel?: string;
  customLabel?: string;
  customSubtitle?: string;
  removeLabel?: string;

  // Header Titles
  headerSearchTitle?: string;
  headerDatesTitle?: string;
  headerRoomGuestTitle?: string;
  headerReviewDetailsTitle?: string;

  // Placeholders
  searchInputPlaceholders?: string[];
  phuketFallbackLabel?: string;
  bangkokFallbackLabel?: string;
  nearLabel?: string;
  whereCanWeTakeYouLabel?: string;
  findWhatMovesYouLabel?: string;

  // Destination Step Tabs & Titles
  byDestinationLabel?: string;
  byExperienceLabel?: string;
  destinationsSectionTitle?: string;
  propertiesSectionTitle?: string;
  pointsOfInterestSectionTitle?: string;
  noMatchingDestinationsLabel?: string;
  useCurrentLocationLabel?: string;
  turnOnLocationAccessLabel?: string;
  recentSearchesSectionTitle?: string;
  exploreTheWorldSectionTitle?: string;
  curatedExperiencesSectionTitle?: string;

  // Date Step
  exactDateTabLabel?: string;
  flexibleTabLabel?: string;
  whenAreYouStayingHeading?: string; // e.g. "When are you staying in "
  checkInLabel?: string;
  checkOutLabel?: string;

  // Guest Step
  whosStayingHeading?: string;
  roomHeaderPrefix?: string; // e.g. "Room"
  adultsLabel?: string;
  childrenLabel?: string;
  addAnotherRoomLabel?: string;
  presetLastBookingName?: string;
  presetLastBookingSubtitle?: string;
  presetJustMeName?: string;
  presetJustMeSubtitle?: string;
  presetTwoOfUsName?: string;
  presetTwoOfUsSubtitle?: string;
  presetGroupFriendsName?: string;
  presetGroupFriendsSubtitle?: string;

  // Summary Step
  destinationLabel?: string;
  datesLabel?: string;
  roomsLabel?: string;
  addPromoCodeLabel?: string;
  enterPromoCodePlaceholder?: string;
  includeTaxesLabel?: string;

  // Calendar
  weekdayLabels?: string[];
  monthLabels?: string[];
}

export const DEFAULT_LABELS: Required<SearchPropertyLabels> = {
  editLabel: "EDIT",
  continueLabel: "Continue",
  chooseDatesLabel: "Choose dates",
  selectDatesLabel: "Select dates",
  roomSingleLabel: "1 Room",
  roomPluralLabel: "Rooms",
  guestSingleLabel: "1 Guest",
  guestPluralLabel: "Guests",
  nightSingleLabel: "night",
  nightPluralLabel: "nights",
  searchPropertiesLabel: "Search properties",
  ageBasedRatesLabel: "Age-based rates may be available",
  orLabel: "Or",
  customLabel: "Custom",
  customSubtitle: "Set rooms, adults and children",
  removeLabel: "Remove",

  headerSearchTitle: "Search",
  headerDatesTitle: "Dates",
  headerRoomGuestTitle: "Room & Guest",
  headerReviewDetailsTitle: "Review details",

  monthLabels: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],

  searchInputPlaceholders: [
    "WHERE CAN WE TAKE YOU?",
    "WEEKEND GETAWAY IN BALI",
    "SNORKELLING IN THAILAND",
    "A STYLISH STAY IN MILAN",
  ],
  phuketFallbackLabel: "Phuket",
  bangkokFallbackLabel: "Bangkok, Thailand",
  nearLabel: "Near",
  whereCanWeTakeYouLabel: "WHERE CAN WE TAKE YOU?",
  findWhatMovesYouLabel: "Find what moves you",

  byDestinationLabel: "By Destination",
  byExperienceLabel: "By Experience",
  destinationsSectionTitle: "DESTINATIONS",
  propertiesSectionTitle: "PROPERTIES",
  pointsOfInterestSectionTitle: "POINTS OF INTEREST",
  noMatchingDestinationsLabel: "No matching destinations found.",
  useCurrentLocationLabel: "Use my current location",
  turnOnLocationAccessLabel: "Turn on location access",
  recentSearchesSectionTitle: "recent searches",
  exploreTheWorldSectionTitle: "EXPLORE THE WORLD",
  curatedExperiencesSectionTitle: "CURATED Experiences",

  exactDateTabLabel: "Exact Date",
  flexibleTabLabel: "I'm Flexible",
  whenAreYouStayingHeading: "When are you staying in ",
  checkInLabel: "Check-in",
  checkOutLabel: "Check-out",

  whosStayingHeading: "Who’s staying?",
  roomHeaderPrefix: "Room",
  adultsLabel: "Adults",
  childrenLabel: "Children",
  addAnotherRoomLabel: "add another room",
  presetLastBookingName: "From your last booking",
  presetLastBookingSubtitle: "3 Rooms, 6 Adults",
  presetJustMeName: "Just me",
  presetJustMeSubtitle: "1 Room, 1 Adult",
  presetTwoOfUsName: "Two of us",
  presetTwoOfUsSubtitle: "1 Room, 2 Adults",
  presetGroupFriendsName: "Group of friends",
  presetGroupFriendsSubtitle: "2 Rooms, 4 Adults",

  destinationLabel: "DESTINATION",
  datesLabel: "DATES",
  roomsLabel: "ROOMS",
  addPromoCodeLabel: "Add promo code",
  enterPromoCodePlaceholder: "ENTER PROMO CODE",
  includeTaxesLabel: "Include taxes and fees",

  weekdayLabels: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
};
