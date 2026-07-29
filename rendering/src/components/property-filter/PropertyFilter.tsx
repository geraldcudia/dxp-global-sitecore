"use client";

import React, { useState, useEffect, JSX } from "react";
import { Field, Text, useSitecore } from "@sitecore-content-sdk/nextjs";
import { ComponentProps } from "lib/component-props";
import { NoDataFallback } from "../../utils/NoDataFallback";

interface Fields {
  AllFiltersButtonLabel?: Field<string>;
  ListLabel?: Field<string>;
  MapLabel?: Field<string>;
  FiltersTitle?: Field<string>;
  FiltersSubtitle?: Field<string>;
  PriceRangeLabel?: Field<string>;
  MemberLabel?: Field<string>;
  BedTypeLabel?: Field<string>;
  RefundLabel?: Field<string>;
  PaymentTermLabel?: Field<string>;
  RateTypeLabel?: Field<string>;
  RoomCategoriesLabel?: Field<string>;
  CancelButtonLabel?: Field<string>;
  ApplyButtonLabel?: Field<string>;

  Brand: FilterItems[];
  ShowBrand: Field<boolean>;
  MinorDiscoveryMember: FilterItems[];
  ShowMinorDiscoveryMember: Field<boolean>;
  BedType: FilterItems[];
  ShowBedType: Field<boolean>;
  Refund: FilterItems[];
  ShowRefund: Field<boolean>;
  PaymentTerm: FilterItems[];
  ShowPaymentTerm: Field<boolean>;
  RateType: FilterItems[];
  ShowRateType: Field<boolean>;
  RoomCategories: FilterItems[];
  ShowRoomCategories: Field<boolean>;
}

export interface FilterItems {
  name: string;
  displayName: string;
  fields: {
    Value: Field<string>;
  };
}

type PropertyFilterProps = ComponentProps & {
  fields?: Fields;
};

interface FilterState {
  priceMin: number;
  priceMax: number;
  brands: string[];
  members: string[];
  bedTypes: string[];
  refunds: string[];
  paymentTerms: string[];
  rateTypes: string[];
  roomCategories: string[];
}

const INITIAL_FILTER_STATE: FilterState = {
  priceMin: 0,
  priceMax: 1080,
  brands: [],
  members: [],
  bedTypes: [],
  refunds: [],
  paymentTerms: [],
  rateTypes: [],
  roomCategories: [],
};

const getFilterItemValue = (item: FilterItems): string => {
  return item.fields?.Value?.value || item.displayName || item.name || "";
};

const getFilterItemLabel = (item: FilterItems): string => {
  return item.displayName || item.fields?.Value?.value || item.name || "";
};

export const Default = (props: PropertyFilterProps): JSX.Element => {
  const { page: sitecorePage } = useSitecore();
  const isEditing = sitecorePage?.mode?.isEditing ?? false;
  const id = props.params?.RenderingIdentifier;

  // Active applied filters
  const [appliedFilters, setAppliedFilters] =
    useState<FilterState>(INITIAL_FILTER_STATE);
  // Draft filters (for in-drawer editing)
  const [draftFilters, setDraftFilters] =
    useState<FilterState>(INITIAL_FILTER_STATE);

  // Drawer Visibility State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // Map View State
  const [activeView, setActiveView] = useState<"list" | "map">("list");

  // Keep body scroll locked when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  if (!props.fields) {
    return <NoDataFallback componentName="PropertyFilter" />;
  }

  // Open drawer and initialize draft values
  const handleOpenDrawer = () => {
    setDraftFilters({ ...appliedFilters });
    setIsDrawerOpen(true);
  };

  // Close drawer
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  // Apply draft filters
  const handleApplyFilters = () => {
    setAppliedFilters({ ...draftFilters });
    setIsDrawerOpen(false);
  };

  // Cancel draft filters
  const handleCancelFilters = () => {
    setIsDrawerOpen(false);
  };

  // Experience Editor helper to safely render field with fallback
  const renderTextField = (
    field: Field<string> | undefined,
    fallback: string,
  ) => {
    if (
      field &&
      (isEditing ||
        (typeof field.value === "string" && field.value.trim().length > 0))
    ) {
      return <Text field={field} editable={isEditing} />;
    }
    return fallback;
  };

  // Toggle specific string in array
  const toggleFilterItem = (category: keyof FilterState, value: string) => {
    setDraftFilters((prev) => {
      const currentArray = prev[category] as string[];
      const exists = currentArray.includes(value);
      const updatedArray = exists
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value];
      return {
        ...prev,
        [category]: updatedArray,
      };
    });
  };

  // Remove applied filter tag from main bar
  const removeFilterTag = (category: keyof FilterState, value: string) => {
    setAppliedFilters((prev) => {
      const currentArray = prev[category] as string[];
      return {
        ...prev,
        [category]: currentArray.filter((item) => item !== value),
      };
    });
  };

  // Count active filters (excluding price if at default)
  const getActiveFilterCount = () => {
    let count = 0;
    count += appliedFilters.brands.length;
    count += appliedFilters.members.length;
    count += appliedFilters.bedTypes.length;
    count += appliedFilters.refunds.length;
    count += appliedFilters.paymentTerms.length;
    count += appliedFilters.rateTypes.length;
    count += appliedFilters.roomCategories.length;
    if (appliedFilters.priceMin > 46 || appliedFilters.priceMax < 1080) {
      count += 1;
    }
    return count;
  };

  const getLabelForValue = (
    category: keyof FilterState,
    value: string,
  ): string => {
    let items: FilterItems[] = [];
    if (category === "brands") items = props.fields?.Brand || [];
    else if (category === "members")
      items = props.fields?.MinorDiscoveryMember || [];
    else if (category === "bedTypes") items = props.fields?.BedType || [];
    else if (category === "refunds") items = props.fields?.Refund || [];
    else if (category === "paymentTerms")
      items = props.fields?.PaymentTerm || [];
    else if (category === "rateTypes") items = props.fields?.RateType || [];
    else if (category === "roomCategories")
      items = props.fields?.RoomCategories || [];

    const matched = items.find((item) => getFilterItemValue(item) === value);
    return matched ? getFilterItemLabel(matched) : value;
  };

  // Gather all string-based selected filters for rendering pills
  const getActiveFilterPills = () => {
    const pills: {
      category: keyof FilterState;
      value: string;
      label: string;
    }[] = [];
    appliedFilters.brands.forEach((v) =>
      pills.push({
        category: "brands",
        value: v,
        label: getLabelForValue("brands", v),
      }),
    );
    appliedFilters.members.forEach((v) =>
      pills.push({
        category: "members",
        value: v,
        label: getLabelForValue("members", v),
      }),
    );
    appliedFilters.bedTypes.forEach((v) =>
      pills.push({
        category: "bedTypes",
        value: v,
        label: getLabelForValue("bedTypes", v),
      }),
    );
    appliedFilters.refunds.forEach((v) =>
      pills.push({
        category: "refunds",
        value: v,
        label: getLabelForValue("refunds", v),
      }),
    );
    appliedFilters.paymentTerms.forEach((v) =>
      pills.push({
        category: "paymentTerms",
        value: v,
        label: getLabelForValue("paymentTerms", v),
      }),
    );
    appliedFilters.rateTypes.forEach((v) =>
      pills.push({
        category: "rateTypes",
        value: v,
        label: getLabelForValue("rateTypes", v),
      }),
    );
    appliedFilters.roomCategories.forEach((v) =>
      pills.push({
        category: "roomCategories",
        value: v,
        label: getLabelForValue("roomCategories", v),
      }),
    );
    return pills;
  };

  const activePills = getActiveFilterPills();

  // Helper to determine if item is checked in draft state
  const isDraftChecked = (category: keyof FilterState, value: string) => {
    return (draftFilters[category] as string[]).includes(value);
  };

  return (
    <div
      id={id || undefined}
      className={`component property-filter w-full max-w-[1240px] mx-auto py-6 px-4 md:px-6 transition-all duration-300 ${props.params?.CSSStyles || ""}`}
    >
      {/* 1. MAIN FILTER BAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 select-none">
        {/* Left: All Filters button and current pills */}
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
          {/* "All Filters" Button */}
          <button
            type="button"
            onClick={handleOpenDrawer}
            className="flex items-center gap-2 px-4 py-2 bg-base-brand hover:bg-base-brand/90 text-white font-medium text-sm rounded shadow transition-colors shrink-0"
          >
            {/* Filter icon */}
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            <span className="capitalize">
              {renderTextField(
                props.fields?.AllFiltersButtonLabel,
                "All Filters",
              )}
            </span>
            {getActiveFilterCount() > 0 && (
              <span className="ml-1 bg-white text-text-on-light-strong rounded-full text-xs font-bold w-5 h-5 flex items-center justify-center animate-scaleIn">
                {getActiveFilterCount()}
              </span>
            )}
          </button>

          {/* List of Applied Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            {activePills.map((pill) => (
              <div
                key={`${pill.category}-${pill.value}`}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-ui-brand-primary-x-light/40 border border-base-brand/15 rounded-full text-sm font-medium text-text-on-light-strong shrink-0 animate-fadeIn"
              >
                {/* Specific Icons for selected categories */}
                {pill.category === "brands" && (
                  <svg
                    className="w-4 h-4 opacity-75 text-text-on-light-strong"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                )}
                {pill.category === "members" && (
                  <svg
                    className="w-4 h-4 opacity-75 text-text-on-light-strong"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                )}
                {pill.category === "bedTypes" && (
                  <svg
                    className="w-4 h-4 opacity-75 text-text-on-light-strong"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                )}
                {pill.category === "refunds" && (
                  <svg
                    className="w-4 h-4 opacity-75 text-text-on-light-strong"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )}
                <span className="capitalize">{pill.label}</span>
                <button
                  type="button"
                  onClick={() => removeFilterTag(pill.category, pill.value)}
                  className="p-0.5 hover:bg-base-brand/10 rounded-full transition-colors"
                  aria-label={`Remove ${pill.label} filter`}
                >
                  <svg
                    className="w-3.5 h-3.5 opacity-65 hover:opacity-100"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}

            {/* Price Pill if modified */}
            {(appliedFilters.priceMin > 46 ||
              appliedFilters.priceMax < 1080) && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-ui-brand-primary-x-light/40 border border-base-brand/15 rounded-full text-sm font-medium text-text-on-light-strong shrink-0 animate-fadeIn">
                <svg
                  className="w-4 h-4 opacity-75 text-text-on-light-strong"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{`$${appliedFilters.priceMin} - $${appliedFilters.priceMax}`}</span>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedFilters((prev) => ({
                      ...prev,
                      priceMin: 46,
                      priceMax: 1080,
                    }));
                  }}
                  className="p-0.5 hover:bg-base-brand/10 rounded-full transition-colors"
                  aria-label="Reset price filter"
                >
                  <svg
                    className="w-3.5 h-3.5 opacity-65 hover:opacity-100"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Map Toggle Switches */}
        <div className="bg-ui-ghost border border-ui-ghost flex items-center p-[4px] rounded-full shrink-0 shadow-sm">
          {/* List Button */}
          <button
            type="button"
            onClick={() => setActiveView("list")}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeView === "list"
                ? "bg-base-brand text-white shadow-md"
                : "text-text-on-light-strong hover:bg-base-brand/5"
            }`}
          >
            {/* List Icon */}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <span>{renderTextField(props.fields?.ListLabel, "List")}</span>
          </button>

          {/* Map Button (Interactive but doesn't change content layout yet) */}
          <button
            type="button"
            onClick={() => setActiveView("map")}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeView === "map"
                ? "bg-base-brand text-white shadow-md"
                : "text-text-on-light-strong hover:bg-base-brand/5"
            }`}
          >
            {/* Map Icon */}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0022 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
            <span>{renderTextField(props.fields?.MapLabel, "Map")}</span>
          </button>
        </div>
      </div>

      {/* 2. ALL FILTERS DRAWER (SLIDE-OUT OVERLAY) */}
      <div
        className={`fixed inset-0 z-[100] flex justify-end transition-opacity duration-300 select-none ${
          isDrawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Drawer Backdrop */}
        <div
          className="absolute inset-0 bg-base-brand/40 backdrop-blur-[2px] transition-opacity duration-300"
          onClick={handleCloseDrawer}
        />

        {/* Drawer Panel content container */}
        <div
          className={`relative w-full max-w-[464px] h-full bg-white flex flex-col shadow-2xl z-10 transition-transform duration-300 transform ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="bg-base-brand text-white px-8 py-6 flex items-center justify-between shrink-0">
            <div className="flex flex-col">
              <h2 className="text-3xl font-[family-name:var(--font\/family\/header,'Manuka:Bold')] tracking-wide uppercase leading-none">
                {renderTextField(props.fields?.FiltersTitle, "Filters")}
              </h2>
              <p className="text-sm font-[family-name:var(--font\/family\/body,'Plus_Jakarta_Sans:Regular')] opacity-75 mt-1 leading-none">
                {renderTextField(
                  props.fields?.FiltersSubtitle,
                  "Refine your stay",
                )}
              </p>
            </div>
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-all cursor-pointer"
              aria-label="Close filters panel"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Drawer Scrollable Body */}
          <div className="flex-1 overflow-y-auto bg-base-secondary-lower px-8 py-10 space-y-8 scrollbar-thin">
            {/* 2.1 PRICE RANGE SECTION */}
            <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-text-on-light-strong opacity-80"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                  {renderTextField(
                    props.fields?.PriceRangeLabel,
                    "Price Range",
                  )}
                </h3>
              </div>

              {/* Slider Component Simulation */}
              <div className="relative py-4 px-2">
                <div className="h-1 bg-ui-brand-primary-x-light rounded-full w-full relative">
                  {/* Selected Range Highlight track */}
                  <div
                    className="absolute h-1 bg-base-brand rounded-full"
                    style={{
                      left: `${((draftFilters.priceMin - 46) / (1080 - 46)) * 100}%`,
                      right: `${100 - ((draftFilters.priceMax - 46) / (1080 - 46)) * 100}%`,
                    }}
                  />
                  {/* Left Thumbtack / Handle */}
                  <div
                    className="absolute w-4 h-4 bg-base-brand border-2 border-white rounded-full -top-1.5 cursor-pointer -ml-2"
                    style={{
                      left: `${((draftFilters.priceMin - 46) / (1080 - 46)) * 100}%`,
                    }}
                  />
                  {/* Right Thumbtack / Handle */}
                  <div
                    className="absolute w-4 h-4 bg-base-brand border-2 border-white rounded-full -top-1.5 cursor-pointer -ml-2"
                    style={{
                      left: `${((draftFilters.priceMax - 46) / (1080 - 46)) * 100}%`,
                    }}
                  />
                </div>
                {/* Real HTML inputs layered on top for interaction */}
                <input
                  type="range"
                  min="46"
                  max="1080"
                  value={draftFilters.priceMin}
                  onChange={(e) => {
                    const val = Math.min(
                      Number(e.target.value),
                      draftFilters.priceMax - 10,
                    );
                    setDraftFilters((prev) => ({ ...prev, priceMin: val }));
                  }}
                  className="absolute inset-0 w-full opacity-0 pointer-events-auto cursor-pointer"
                />
                <input
                  type="range"
                  min="46"
                  max="1080"
                  value={draftFilters.priceMax}
                  onChange={(e) => {
                    const val = Math.max(
                      Number(e.target.value),
                      draftFilters.priceMin + 10,
                    );
                    setDraftFilters((prev) => ({ ...prev, priceMax: val }));
                  }}
                  className="absolute inset-0 w-full opacity-0 pointer-events-auto cursor-pointer"
                />
              </div>

              {/* Min & Max Inputs boxes */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-text-on-light-strong/70">
                    Min
                  </span>
                  <div className="border border-base-brand bg-white px-4 py-2 flex items-center justify-between font-semibold text-text-on-light-strong">
                    <span>$</span>
                    <input
                      type="number"
                      min="46"
                      max={draftFilters.priceMax}
                      value={draftFilters.priceMin}
                      onChange={(e) => {
                        const val = Math.max(
                          46,
                          Math.min(
                            Number(e.target.value),
                            draftFilters.priceMax - 1,
                          ),
                        );
                        setDraftFilters((prev) => ({ ...prev, priceMin: val }));
                      }}
                      className="bg-transparent w-full text-right font-medium text-base text-text-on-light-strong focus:outline-none focus:ring-0 p-0 border-0"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-text-on-light-strong/70">
                    Max
                  </span>
                  <div className="border border-base-brand bg-white px-4 py-2 flex items-center justify-between font-semibold text-text-on-light-strong">
                    <span>$</span>
                    <input
                      type="number"
                      min={draftFilters.priceMin}
                      max="1080"
                      value={draftFilters.priceMax}
                      onChange={(e) => {
                        const val = Math.min(
                          1080,
                          Math.max(
                            Number(e.target.value),
                            draftFilters.priceMin + 1,
                          ),
                        );
                        setDraftFilters((prev) => ({ ...prev, priceMax: val }));
                      }}
                      className="bg-transparent w-full text-right font-medium text-base text-text-on-light-strong focus:outline-none focus:ring-0 p-0 border-0"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2.1b BRAND SECTION */}
            {props.fields?.ShowBrand?.value && (
              <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    Brand
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.Brand || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("brands", value)}
                          onChange={() => toggleFilterItem("brands", value)}
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2.2 MINOR DISCOVERY MEMBER SECTION */}
            {props.fields?.ShowMinorDiscoveryMember?.value && (
              <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    {renderTextField(
                      props.fields?.MemberLabel,
                      "Minor Discovery Member",
                    )}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.MinorDiscoveryMember || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("members", value)}
                          onChange={() => toggleFilterItem("members", value)}
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2.3 BED TYPE SECTION */}
            {props.fields?.ShowBedType?.value && (
              <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    {renderTextField(props.fields?.BedTypeLabel, "Bed Type")}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.BedType || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("bedTypes", value)}
                          onChange={() => toggleFilterItem("bedTypes", value)}
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2.4 REFUND SECTION */}
            {props.fields?.ShowRefund?.value && (
              <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    {renderTextField(props.fields?.RefundLabel, "Refund")}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.Refund || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("refunds", value)}
                          onChange={() => toggleFilterItem("refunds", value)}
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2.5 PAYMENT TERM SECTION */}
            {props.fields?.ShowPaymentTerm?.value && (
              <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    {renderTextField(
                      props.fields?.PaymentTermLabel,
                      "Payment Term",
                    )}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.PaymentTerm || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("paymentTerms", value)}
                          onChange={() =>
                            toggleFilterItem("paymentTerms", value)
                          }
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2.6 RATE TYPE SECTION */}
            {props.fields?.ShowRateType?.value && (
              <div className="flex flex-col gap-4 border-b border-ui-brand-primary-x-light/40 pb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 7h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    {renderTextField(props.fields?.RateTypeLabel, "Rate Type")}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.RateType || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("rateTypes", value)}
                          onChange={() => toggleFilterItem("rateTypes", value)}
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2.7 ROOM CATEGORIES SECTION */}
            {props.fields?.ShowRoomCategories?.value && (
              <div className="flex flex-col gap-4 pb-4">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-text-on-light-strong opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <h3 className="text-sm font-bold tracking-widest text-text-on-light-strong uppercase">
                    {renderTextField(
                      props.fields?.RoomCategoriesLabel,
                      "Room Categories",
                    )}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {(props.fields?.RoomCategories || []).map((item) => {
                    const value = getFilterItemValue(item);
                    const label = getFilterItemLabel(item);
                    if (!value) return null;
                    return (
                      <label
                        key={value}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isDraftChecked("roomCategories", value)}
                          onChange={() =>
                            toggleFilterItem("roomCategories", value)
                          }
                          className="rounded text-text-on-light-strong border-base-brand/30 focus:ring-base-brand w-5 h-5 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-text-on-light-strong">
                          {label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Sticky Footer */}
          <div className="bg-white border-t border-ui-brand-primary-x-light px-8 py-6 flex gap-4 shrink-0">
            <button
              type="button"
              onClick={handleCancelFilters}
              className="flex-1 h-12 flex items-center justify-center border border-black hover:bg-black/5 font-bold text-sm tracking-widest text-text-on-light-strong transition-colors uppercase"
            >
              {renderTextField(props.fields?.CancelButtonLabel, "Cancel")}
            </button>
            <button
              type="button"
              onClick={handleApplyFilters}
              className="flex-1 h-12 flex items-center justify-center bg-base-brand hover:bg-base-brand/90 font-bold text-sm tracking-widest text-white transition-all uppercase"
            >
              {renderTextField(props.fields?.ApplyButtonLabel, "Apply")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
