import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar } from "./search-bar";
import dayjs from "dayjs";

const meta = {
  title: "Atoms/SearchBar",
  component: SearchBar,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
    },
    docs: {
      description: {
        component:
          "MH Booking / Search Bar component featuring interactive segments for Destination search, Date range selection (full-width calendar), Rooms & Guests selection (responsive dropdown), and Promo Code application. Supports Dark and Light variants.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["dark", "light"],
      description:
        "Theme variant. Use `dark` for transparent dark hero banners, and `light` for standard light sections.",
    },
    onSearch: {
      action: "searched",
      description: "Triggered when 'Find Hotels' button is clicked.",
    },
    className: {
      control: "text",
      description: "Optional custom class names for the container wrapper.",
    },
    initialData: {
      control: "object",
      description: "Pre-populated state for the search bar.",
    },
    adultLabel: { control: "text", description: "Label for adults counter." },
    adultHelpText: {
      control: "text",
      description: "Subtext/Help text below adults label.",
    },
    childLabel: { control: "text", description: "Label for children counter." },
    childHelpText: {
      control: "text",
      description: "Subtext/Help text below children label.",
    },
    infantLabel: { control: "text", description: "Label for infants counter." },
    infantHelpText: {
      control: "text",
      description: "Subtext/Help text below infants label.",
    },
    maxGuests: {
      control: "number",
      description:
        "Maximum total guests (adults+children+infants) allowed per room.",
    },
    maxRooms: {
      control: "number",
      description: "Maximum number of rooms allowed.",
    },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DarkPlayground: Story = {
  args: {
    variant: "dark",
  },
  render: (args) => (
    <div className="w-full min-h-[400px] p-8 md:p-16 bg-[#0c1324] flex flex-col justify-start gap-12">
      <div className="max-w-[1344px] w-full mx-auto">
        <h3 className="text-white font-sans text-xl mb-4 font-semibold">
          Dark Variant (Hero / Dark Banner)
        </h3>
        <p className="text-white font-sans text-sm mb-8">
          Designed with a semi-transparent white border and backdrop-blur. Fits
          elegantly over high-contrast dark photography.
        </p>
        <SearchBar {...args} />
      </div>
    </div>
  ),
};

export const LightPlayground: Story = {
  args: {
    variant: "light",
  },
  render: (args) => (
    <div className="w-full min-h-[400px] p-8 md:p-16 bg-gray-50 flex flex-col justify-start gap-12">
      <div className="max-w-[1344px] w-full mx-auto">
        <h3 className="text-[#13213c] font-sans text-xl mb-4 font-semibold">
          Light Variant (Standard Content Page)
        </h3>
        <p className="text-gray-500 font-sans text-sm mb-8">
          Designed with clean borders and subtle box shadows. Ideal for white or
          off-white content pages and sticky headers.
        </p>
        <SearchBar {...args} />
      </div>
    </div>
  ),
};

export const PrepopulatedData: Story = {
  args: {
    variant: "light",
    initialData: {
      destination: "Phuket, Thailand",
      checkIn: dayjs().add(7, "day").format("YYYY-MM-DD"),
      checkOut: dayjs().add(10, "day").format("YYYY-MM-DD"),
      rooms: 2,
      roomDetail: [
        { adult: 2, child: 1, infant: 0 },
        { adult: 1, child: 0, infant: 0 },
      ],
      promoCode: "SUMMER26",
      selectedStayTypes: ["beach", "romantic"],
    },
  },
  render: (args) => (
    <div className="w-full min-h-[400px] p-8 md:p-16 bg-gray-50 flex flex-col justify-start gap-12">
      <div className="max-w-[1344px] w-full mx-auto">
        <h3 className="text-[#13213c] font-sans text-xl mb-4 font-semibold">
          Pre-populated State
        </h3>
        <p className="text-gray-500 font-sans text-sm mb-8">
          Demonstrates the search bar initialized with destination, date range,
          multiple rooms, guests configuration, and a promo code.
        </p>
        <SearchBar {...args} />
      </div>
    </div>
  ),
};

export const InsideStickyContainer: Story = {
  args: {
    variant: "light",
  },
  render: (args) => (
    <div className="w-full min-h-[800px] bg-gray-100 flex flex-col">
      <div className="w-full bg-[#13213c] text-white p-8 text-center font-sans">
        <h2 className="text-2xl font-bold">
          Scroll Down to Test Sticky Search Bar
        </h2>
        <p className="opacity-70 mt-2">
          The search bar will lock to the viewport top precisely as you scroll
          past it.
        </p>
      </div>

      <div className="h-[200px] flex items-center justify-center text-gray-400 font-sans italic border-b border-gray-200">
        Spacing above the search bar...
      </div>

      <div className="p-4 md:p-8 max-w-[1344px] w-full mx-auto">
        <SearchBar {...args} />
      </div>

      <div className="h-[800px] p-8 flex items-center justify-center text-gray-400 font-sans italic">
        Scroll more to test sticky behavior fully...
      </div>
    </div>
  ),
};

export const CustomizedRoomsAndGuests: Story = {
  args: {
    variant: "light",
    adultLabel: "Adult Guest",
    adultHelpText: "Ages 13+",
    childLabel: "Youngster",
    childHelpText: "Ages 4-12",
    infantLabel: "Baby/Toddler",
    infantHelpText: "Ages 0-3",
    maxGuests: 4,
    maxRooms: 3,
  },
  render: (args) => (
    <div className="w-full min-h-[400px] p-8 md:p-16 bg-gray-50 flex flex-col justify-start gap-12">
      <div className="max-w-[1344px] w-full mx-auto">
        <h3 className="text-[#13213c] font-sans text-xl mb-4 font-semibold">
          Custom Rooms & Guests Labels and Limits
        </h3>
        <p className="text-gray-500 font-sans text-sm mb-8">
          Demonstrates customized labels (e.g. &apos;Adult Guest&apos;,
          &apos;Youngster&apos;, &apos;Baby/Toddler&apos; with custom subtexts),
          limited to a maximum of 4 guests per room and 3 rooms max.
        </p>
        <SearchBar {...args} />
      </div>
    </div>
  ),
};

export const FullyLocalized: Story = {
  args: {
    variant: "light",
    destinationLabel: "Destination",
    destinationPlaceholder: "Où allez-vous ?",
    checkInCheckOutLabel: "Dates de séjour",
    roomsGuestsLabel: "Chambres & Voyageurs",
    promoCodeLabel: "Code promotionnel",
    findHotelsButtonLabel: "Rechercher",
    adultLabel: "Adultes",
    adultHelpText: "Plus de 12 ans",
    childLabel: "Enfants",
    childHelpText: "De 4 à 12 ans",
    infantLabel: "Bébés",
    infantHelpText: "De 0 à 3 ans",
    
    // Custom Destination Subcomponent Labels
    useCurrentLocationLabel: "Utiliser ma position actuelle",
    nearLocationLabel: "Près de Paris, France",
    recentSearchesLabel: "Recherches récentes",
    trendingDestinationLabel: "Destinations tendances",
    trendingPropertiesLabel: "Hôtels populaires",
    destinationsLabel: "Destinations",
    propertiesLabel: "Établissements",
    propertiesCountLabel: "hôtels",
    noMatchesLabel: "Aucune destination ou hôtel trouvé.",

    // Custom Dates Subcomponent Labels
    selectDatesLabel: "Sélectionner les dates",
    selectCheckoutLabel: "Sélectionner le départ",
    cancelLabel: "Annuler",
    selectNightsLabelTemplate: (nights) => `Sélectionner ${nights} nuit${nights > 1 ? "s" : ""}`,
    selectNightsLabel: "Sélectionner les nuits",
    weekdays: ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"],
    soldOutLabel: "Complet",

    // Custom Rooms & Guests Subcomponent Labels
    roomLabel: "Chambre",
    roomsLabel: "Chambres",
    guestLabel: "Voyageur",
    guestsLabel: "Voyageurs",
    applyLabel: "Appliquer",
    removeLabel: "Retirer",

    // Custom Promo Code Subcomponent Labels
    promoPlaceholder: "Saisir le code",
    applyButtonLabel: "Appliquer",
    appliedPromoLabelPrefix: "Promo : ",
  },
  render: (args) => (
    <div className="w-full min-h-[400px] p-8 md:p-16 bg-gray-50 flex flex-col justify-start gap-12">
      <div className="max-w-[1344px] w-full mx-auto">
        <h3 className="text-[#13213c] font-sans text-xl mb-4 font-semibold">
          Fully Localized Search Bar (French Example)
        </h3>
        <p className="text-gray-500 font-sans text-sm mb-8">
          Demonstrates complete translation and configuration of all internal strings, placeholders, cancel/apply buttons,
          and calendars, supporting multilingual localized UI setups effortlessly.
        </p>
        <SearchBar {...args} />
      </div>
    </div>
  ),
};
