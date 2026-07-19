import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import { RoomListingFilter, RoomListingFilterProps, RoomListingFilterValues } from "./room-listing-filter";

const meta = {
  title: "Atoms/RoomListingFilter",
  component: RoomListingFilter,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Pixel-perfect RoomListingFilter component designed directly from Figma specs. When clicking on the filter trigger button, it opens a responsive modal pop-up featuring range sliders for price, checkbox groups for room types, and chips select for room amenities.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    filtersLabel: {
      control: "text",
      description: "Label for the primary filter bar button.",
    },
    onApply: {
      action: "applied",
      description: "Callback triggered with selected room filter values when 'Apply' is clicked.",
    },
    onClearAll: {
      action: "cleared",
      description: "Callback triggered when 'Clear all' is clicked inside the popup.",
    },
  },
} satisfies Meta<typeof RoomListingFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

// Live wrapper state node for real-time visualization in Storybook
const RoomListingFilterWithState: React.FC<Partial<RoomListingFilterProps>> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<RoomListingFilterValues>({
    priceRange: [1500, 38000],
    roomTypes: ["deluxe", "suite"],
    roomAmenities: ["desk", "speaker"],
  });
  const [currency, setCurrency] = useState("THB");

  return (
    <div className="w-full max-w-[800px] p-6 bg-white border border-gray-100 shadow-sm rounded-md">
      <RoomListingFilter
        {...props}
        isModalOpen={isOpen}
        onModalOpenChange={setIsOpen}
        selectedValues={filters}
        onSelectedValuesChange={setFilters}
        selectedCurrency={currency}
        onCurrencyChange={setCurrency}
        priceRangeLimit={{ min: 1500, max: 38000, currency: "THB" }}
        onApply={(appliedValues) => {
          console.log("Applied Room Filters:", appliedValues);
          if (props.onApply) {
            props.onApply(appliedValues);
          }
        }}
      />
      <div className="mt-8 p-4 bg-gray-50 border border-gray-100 rounded text-xs font-mono text-gray-600">
        <h4 className="font-bold text-gray-800 mb-2 uppercase tracking-wide">Applied Room Filter State</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <strong>Price Range:</strong> {filters.priceRange[0].toLocaleString()} - {filters.priceRange[1].toLocaleString()} {currency}
          </div>
          <div>
            <strong>Currency:</strong> {currency}
          </div>
          <div>
            <strong>Room Types:</strong> {filters.roomTypes.length > 0 ? filters.roomTypes.join(", ") : "None Selected"}
          </div>
          <div className="col-span-2">
            <strong>Room Amenities:</strong> {filters.roomAmenities.length > 0 ? filters.roomAmenities.join(", ") : "None Selected"}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Default: Story = {
  render: (args) => <RoomListingFilterWithState {...args} />,
  args: {
    filtersLabel: "Filters",
  },
};

export const CustomLabels: Story = {
  render: (args) => <RoomListingFilterWithState {...args} />,
  args: {
    filtersLabel: "Rechercher",
    modalTitleLabel: "Filtres de chambre",
    priceRangeLabel: "Gamme de prix",
    minPriceLabel: "Min",
    maxPriceLabel: "Max",
    roomTypeSectionLabel: "Catégorie de chambre",
    roomAmenitiesSectionLabel: "Équipements",
    clearAllLabel: "Effacer tout",
    applyLabel: "Appliquer",
  },
};
