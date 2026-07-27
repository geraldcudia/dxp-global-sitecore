import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { PropertyListingContainer } from "./property-listing-container";

// Premium pixel-perfect visual mockups of Minor Hotel Brand Logos for testing custom options
const AnantaraLogo = () => (
  <div className="flex flex-col items-center justify-center text-text-on-light-strong font-serif select-none">
    <svg className="size-6 text-text-on-light-strong" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L1 21H23L12 2ZM12 6L19.5 19H4.5L12 6Z" />
    </svg>
    <span className="text-[10px] uppercase tracking-[2px] font-bold mt-1">ANANTARA</span>
  </div>
);

const AvaniLogo = () => (
  <div className="text-text-on-light-strong font-sans text-base font-bold tracking-[4px] text-center uppercase select-none">
    AVANI
  </div>
);

const TivoliLogo = () => (
  <div className="text-text-on-light-strong font-serif text-xl font-bold tracking-[2px] text-center uppercase select-none">
    TIVOLI
    <div className="text-[6px] tracking-[1px] font-sans font-normal -mt-1.5">HOTELS & RESORTS</div>
  </div>
);

const NhCollectionLogo = () => (
  <div className="text-text-on-light-strong font-sans text-[10px] font-bold tracking-[1.5px] text-center uppercase select-none">
    nH COLLECTION
    <div className="text-[6px] tracking-[1px] font-normal -mt-0.5">HOTELS & RESORTS</div>
  </div>
);

const OaksLogo = () => (
  <div className="text-text-on-light-strong font-sans text-base font-medium tracking-[4px] text-center uppercase select-none">
    OAKS
  </div>
);

const meta = {
  title: "Molecules/PropertyListingContainer",
  component: PropertyListingContainer,
  parameters: {
    layout: "padded",
    nextjs: {
      appDirectory: true,
    },
    docs: {
      description: {
        component:
          "Composited layout molecule component designed from the Property Listing / Desktop / List View calibration specs. It coordinates state between the PropertyListingFilter atom and a dynamically filtered stack of premium PropertyCards, managing views, double sliders, and empty results seamlessly. Now fully customizable with labels and options for localized or brand-specific setups.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    defaultViewMode: {
      control: "select",
      options: ["list", "map"],
      description: "Starting layout mode for property displays.",
    },
  },
} satisfies Meta<typeof PropertyListingContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultViewMode: "list",
  },
};

export const MapLayout: Story = {
  args: {
    defaultViewMode: "map",
  },
};

export const CustomLabelsAndOptions: Story = {
  args: {
    defaultViewMode: "list",
    priceRangeLimit: {
      min: 2000,
      max: 15000,
      currency: "USD",
    },
    // Custom filter labels
    filtersLabel: "Adjust Settings",
    listLabel: "Show Grid List",
    mapLabel: "Show Interactive Map",
    modalTitleLabel: "Preferences & Filters",
    priceRangeLabel: "Nightly Budget",
    minPriceLabel: "Minimum USD",
    maxPriceLabel: "Maximum USD",
    starRatingSectionLabel: "Hotel Classification",
    brandSectionLabel: "Our Luxury Brands",
    showMoreBrandsLabel: "expand brands",
    showLessBrandsLabel: "collapse brands",
    amenitiesSectionLabel: "Room Amenities",
    propertyTypeSectionLabel: "Type of Property",
    clearAllLabel: "Reset Criteria",
    applyLabel: "Apply Filters",

    // Custom child options
    brandOptions: [
      { id: "anantara", name: "Anantara Luxury", logoComponent: <AnantaraLogo /> },
      { id: "avani", name: "Avani Lifestyle", logoComponent: <AvaniLogo /> },
      { id: "tivoli", name: "Tivoli Resorts", logoComponent: <TivoliLogo /> },
      { id: "nh-collection", name: "NH Collection Premium", logoComponent: <NhCollectionLogo /> },
      { id: "oaks", name: "Oaks Suites", logoComponent: <OaksLogo /> },
    ],
    starRatingOptions: [
      { value: 5, label: "5 Stars Deluxe" },
      { value: 4, label: "4 Stars Premium" },
    ],
    amenityOptions: [
      { id: "pool", label: "Swimming Pool", iconName: "pool" },
      { id: "wifi", label: "Ultra High-Speed Wifi", iconName: "wifi" },
      { id: "spa", label: "Elegance Spa & Wellness", iconName: "spa" },
    ],
    propertyTypeOptions: [
      { id: "hotel", label: "Luxury Hotel" },
      { id: "resort", label: "Exotic Resort" },
    ],
  },
};

export const EmptyFilteredResults: Story = {
  args: {
    defaultViewMode: "list",
    // Force empty results by setting a price range outside of any properties
    priceRangeLimit: {
      min: 120000,
      max: 150000,
      currency: "THB",
    },
    noPropertiesMatchedLabel: "No Stays Meet Your Criteria",
    noPropertiesMatchedDescription: "We couldn't find any premium suites within this pricing. Try expanding your search options.",
    resetAllFiltersLabel: "Start Over",
  },
};

export const EmptyFilteredMapResults: Story = {
  args: {
    defaultViewMode: "map",
    // Force empty results
    priceRangeLimit: {
      min: 120000,
      max: 150000,
      currency: "THB",
    },
    noMatchingPropertiesLabel: "Zero Map Matches",
    noMatchingPropertiesDescription: "No hotels found on the map in this price tier. Try resetting filters on the left panel.",
    interactiveMapLabel: "Dynamic GIS Interface",
    interactiveMapDescription: "Region overview coordinates offline because zero properties matched the active filters.",
    propertiesTrackedTemplate: "{count} active pins on map",
  },
};
