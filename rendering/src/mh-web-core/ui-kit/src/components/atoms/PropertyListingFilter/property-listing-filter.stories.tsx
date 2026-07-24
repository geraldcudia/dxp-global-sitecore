import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import { PropertyListingFilter, PropertyListingFilterProps, PropertyListingFilterValues } from "./property-listing-filter";

// Pixel-perfect visual mockups of Minor Hotel Brand Logos matching Figma
const AnantaraLogo = () => (
  <div className="flex flex-col items-center justify-center text-text-on-light-strong font-serif">
    <svg className="size-6 text-text-on-light-strong" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L1 21H23L12 2ZM12 6L19.5 19H4.5L12 6Z" />
    </svg>
    <span className="text-[10px] uppercase tracking-[2px] font-bold mt-1">ANANTARA</span>
  </div>
);

const ElewanaLogo = () => (
  <div className="text-text-on-light-strong italic font-serif text-lg font-semibold tracking-wider text-center">
    elewana
    <div className="text-[7px] uppercase tracking-[1px] font-sans font-bold -mt-1">collection</div>
  </div>
);

const WolseleyLogo = () => (
  <div className="text-text-on-light-strong font-serif text-sm font-bold tracking-[3px] text-center uppercase">
    THE WOLSELEY
    <div className="text-[8px] tracking-[2px] font-normal -mt-0.5">HOTELS</div>
  </div>
);

const TivoliLogo = () => (
  <div className="text-text-on-light-strong font-serif text-xl font-bold tracking-[2px] text-center uppercase">
    TIVOLI
    <div className="text-[6px] tracking-[1px] font-sans font-normal -mt-1.5">HOTELS & RESORTS</div>
  </div>
);

const MinorReserveLogo = () => (
  <div className="text-text-on-light-strong font-serif text-[8px] font-bold tracking-[3px] text-center uppercase leading-tight">
    MINOR
    <br />
    RESERVE
    <br />
    <span className="text-[6px] font-normal tracking-[2px]">COLLECTION</span>
  </div>
);

const NhCollectionLogo = () => (
  <div className="text-text-on-light-strong font-sans text-[10px] font-bold tracking-[1.5px] text-center uppercase">
    nH COLLECTION
    <div className="text-[6px] tracking-[1px] font-normal -mt-0.5">HOTELS & RESORTS</div>
  </div>
);

const NhowLogo = () => (
  <div className="text-text-on-light-strong font-sans text-lg font-black tracking-normal text-center lowercase italic">
    nhow
  </div>
);

const AvaniLogo = () => (
  <div className="text-text-on-light-strong font-sans text-base font-bold tracking-[4px] text-center uppercase">
    AVANI
  </div>
);

const ColbertLogo = () => (
  <div className="text-text-on-light-strong font-serif text-base font-bold tracking-[3px] text-center uppercase">
    COLBERT
  </div>
);

const NhLogo = () => (
  <div className="text-white bg-base-brand px-3 py-1 font-sans text-xs font-black tracking-tight text-center uppercase rounded-sm">
    nH
  </div>
);

const OaksLogo = () => (
  <div className="text-text-on-light-strong font-sans text-base font-medium tracking-[4px] text-center uppercase">
    OAKS
  </div>
);

const IstayLogo = () => (
  <div className="text-text-on-light-strong font-sans text-base font-normal tracking-tight text-center">
    i<span className="font-bold uppercase tracking-wider">Stay</span>
  </div>
);

// Customized Brand Options mapping custom SVG layouts
const BRAND_OPTIONS_WITH_LOGOS = [
  { id: "anantara", name: "Anantara", logoComponent: <AnantaraLogo /> },
  { id: "elewana", name: "Elewana", logoComponent: <ElewanaLogo /> },
  { id: "the-wolseley", name: "The Wolseley", logoComponent: <WolseleyLogo /> },
  { id: "tivoli", name: "Tivoli", logoComponent: <TivoliLogo /> },
  { id: "minor-reserve", name: "Minor Reserve", logoComponent: <MinorReserveLogo /> },
  { id: "nh-collection", name: "NH Collection", logoComponent: <NhCollectionLogo /> },
  { id: "nhow", name: "nhow", logoComponent: <NhowLogo /> },
  { id: "avani", name: "Avani", logoComponent: <AvaniLogo /> },
  { id: "colbert", name: "Colbert", logoComponent: <ColbertLogo /> },
  { id: "nh", name: "NH", logoComponent: <NhLogo /> },
  { id: "oaks", name: "Oaks", logoComponent: <OaksLogo /> },
  { id: "istay", name: "iStay", logoComponent: <IstayLogo /> },
];

const meta = {
  title: "Atoms/PropertyListingFilter",
  component: PropertyListingFilter,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Stateless, pixel-perfect PropertyListingFilter and View Toggle component designed from Figma specs. When clicking on the filter trigger button, it opens a fully loaded and responsive modal featuring price range sliders, star ratings, brand select expander, amenities checkboxes, and property type selects.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    filtersLabel: {
      control: "text",
      description: "Label for the primary filter bar button.",
    },
    viewMode: {
      control: "select",
      options: ["list", "map"],
      description: "Active view mode toggle between List and Map layouts.",
    },
    onViewModeChange: {
      action: "viewModeChanged",
      description: "Callback triggered when list or map view toggle is clicked.",
    },
    onApply: {
      action: "applied",
      description: "Callback triggered with selected filter values when 'Apply' is clicked.",
    },
    onClearAll: {
      action: "cleared",
      description: "Callback triggered when 'Clear all' is clicked inside the popup.",
    },
  },
} satisfies Meta<typeof PropertyListingFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper to manage state live in Storybook
const PropertyListingFilterWithState: React.FC<Partial<PropertyListingFilterProps>> = (props) => {
  const [view, setView] = useState<"list" | "map">("list");
  const [isOpen, setIsOpen] = useState(false);
  
  const [filters, setFilters] = useState<PropertyListingFilterValues>({
    priceRange: [1500, 38000],
    starRatings: [5, 4],
    brands: ["anantara", "elewana"],
    amenities: ["pool", "wifi"],
    propertyTypes: ["hotel", "resort"],
  });

  return (
    <div className="w-full max-w-[800px] p-6 bg-white border border-gray-100 shadow-sm rounded-md">
      <PropertyListingFilter
        {...props}
        viewMode={view}
        onViewModeChange={setView}
        isModalOpen={isOpen}
        onModalOpenChange={setIsOpen}
        selectedValues={filters}
        onSelectedValuesChange={setFilters}
        brandOptions={BRAND_OPTIONS_WITH_LOGOS}
        priceRangeLimit={{ min: 1500, max: 38000, currency: "THB" }}
        onApply={(appliedValues) => {
          console.log("Applied Filters:", appliedValues);
          if (props.onApply) {
            props.onApply(appliedValues);
          }
        }}
      />
      <div className="mt-8 p-4 bg-gray-50 border border-gray-100 rounded text-xs font-mono text-gray-600">
        <h4 className="font-bold text-gray-800 mb-2 uppercase tracking-wide">Applied State (BFF Sync Node)</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <strong>View Mode:</strong> {view}
          </div>
          <div>
            <strong>Price Range:</strong> {filters.priceRange[0].toLocaleString()} - {filters.priceRange[1].toLocaleString()} THB
          </div>
          <div>
            <strong>Star Ratings:</strong> {filters.starRatings.length > 0 ? filters.starRatings.join(", ") : "None"}
          </div>
          <div>
            <strong>Selected Brands:</strong> {filters.brands.length > 0 ? filters.brands.join(", ") : "None"}
          </div>
          <div className="col-span-2">
            <strong>Amenities:</strong> {filters.amenities.length > 0 ? filters.amenities.join(", ") : "None"}
          </div>
          <div className="col-span-2">
            <strong>Property Types:</strong> {filters.propertyTypes.length > 0 ? filters.propertyTypes.join(", ") : "None"}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Default: Story = {
  render: (args) => <PropertyListingFilterWithState {...args} />,
  args: {
    filtersLabel: "Filters",
  },
};

export const CustomLabels: Story = {
  render: (args) => <PropertyListingFilterWithState {...args} />,
  args: {
    filtersLabel: "Filter Options",
    listLabel: "List view",
    mapLabel: "Map view",
    modalTitleLabel: "Preferences",
  },
};

export const CustomizedTranslationLabels: Story = {
  render: (args) => <PropertyListingFilterWithState {...args} />,
  args: {
    filtersLabel: "Rechercher",
    listLabel: "liste",
    mapLabel: "carte",
    modalTitleLabel: "Filtres de recherche",
    priceRangeLabel: "Gamme de prix",
    minPriceLabel: "Minimum",
    maxPriceLabel: "Maximum",
    starRatingSectionLabel: "Classification étoiles",
    brandSectionLabel: "Marques d'hôtels",
    showMoreBrandsLabel: "Afficher tout",
    showLessBrandsLabel: "Réduire",
    amenitiesSectionLabel: "Services",
    propertyTypeSectionLabel: "Type d'hébergement",
    clearAllLabel: "Effacer tout",
    applyLabel: "Appliquer",
  },
};
