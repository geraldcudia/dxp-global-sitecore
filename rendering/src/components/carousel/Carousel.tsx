"use client";

import React, { JSX } from "react";
import { Text, Image, Link, useSitecore } from "@sitecore-content-sdk/nextjs";
import { Carousel, CarouselVariant, CarouselItem } from "@mhadm/ui-kit";
import { CarouselSitecoreProps } from "./Carousel.types";

// Unified fallback data reflecting UI Kit mock designs
const FALLBACKS = {
  title: "Beach Escapes",
  autoplayInterval: 4000,
  visibleCards: 3,
  "primary": [
    {
      id: "fallback-ao-1",
      title: "Beach Escapes",
      imageUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=440&h=587&fit=crop",
      eyebrow: "140 properties",
      href: "#",
    },
    {
      id: "fallback-ao-2",
      title: "Wellness Retreats",
      imageUrl:
        "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=440&h=587&fit=crop",
      eyebrow: "210 properties",
      href: "#",
    },
    {
      id: "fallback-ao-3",
      title: "Active Adventures",
      imageUrl:
        "https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=440&h=587&fit=crop",
      eyebrow: "80 properties",
      href: "#",
    },
    {
      id: "fallback-ao-4",
      title: "Cultural Gems",
      imageUrl:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=440&h=587&fit=crop",
      eyebrow: "95 properties",
      href: "#",
    },
    {
      id: "fallback-ao-5",
      title: "Luxury Stays",
      imageUrl:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=440&h=587&fit=crop",
      eyebrow: "320 properties",
      href: "#",
    },
  ] as CarouselItem[],
  "tertiary": [
    {
      id: "fallback-bp-1",
      title: "Anantara Kihavah",
      imageUrl:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=440&h=587&fit=crop",
      badgeLabel: "Most Popular",
      price: 12500,
      currency: "THB",
      href: "#",
    },
    {
      id: "fallback-bp-2",
      title: "Avani Riverside",
      imageUrl:
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=440&h=587&fit=crop",
      badgeLabel: "Best Value",
      price: 4500,
      currency: "THB",
      href: "#",
    },
    {
      id: "fallback-bp-3",
      title: "NH Collection",
      imageUrl:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=440&h=587&fit=crop",
      badgeLabel: "Top Rated",
      price: 7800,
      currency: "THB",
      href: "#",
    },
    {
      id: "fallback-bp-4",
      title: "Tivoli Marina",
      imageUrl:
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=440&h=587&fit=crop",
      badgeLabel: "New Opening",
      price: 6200,
      currency: "THB",
      priceLabelPrefix: "From",
      priceLabelSuffix: "/ night",
      href: "#",
    },
  ] as CarouselItem[],
  "secondary": [
    {
      id: "fallback-vw-1",
      title: "Anantara Koh Yao Yai Resort & Villas",
      imageUrl:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=892&h=587&fit=crop",
      href: "#",
    },
    {
      id: "fallback-vw-2",
      title: "Anantara Golden Triangle",
      imageUrl:
        "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=440&h=587&fit=crop",
      href: "#",
    },
    {
      id: "fallback-vw-3",
      title: "Tivoli Kopke Porto Gaia Hotel",
      imageUrl:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=440&h=587&fit=crop",
      href: "#",
    },
    {
      id: "fallback-vw-4",
      title: "Anantara Kihavah Villas",
      imageUrl:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=892&h=587&fit=crop",
      href: "#",
    },
  ] as CarouselItem[],
  "quaternary": [
    {
      id: "fallback-td-1",
      title: "Phang Nga Bay",
      description: "Famous limestone cliffs",
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
      tag: "Nature",
      rating: "4.9/5",
      href: "#",
    },
    {
      id: "fallback-td-2",
      title: "Phi Phi Islands",
      description: "Crystal clear waters and white sand beaches",
      imageUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      tag: "Island",
      rating: "4.8/5",
      href: "#",
    },
    {
      id: "fallback-td-3",
      title: "Old Phuket Town",
      description: "Historic Sino-Portuguese architecture",
      imageUrl:
        "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
      tag: "Culture",
      rating: "4.7/5",
      href: "#",
    },
    {
      id: "fallback-td-4",
      title: "Big Buddha",
      description: "Iconic 45-metre marble statue",
      imageUrl:
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
      tag: "Landmark",
      rating: "4.6/5",
      href: "#",
    },
  ] as CarouselItem[],
};

export const Default = (props: CarouselSitecoreProps): JSX.Element => {
  const { page: sitecorePage } = useSitecore();

  const fields = props?.fields;
  const params = props?.params;
  const propsPage = props?.page;

  const datasourceFields = fields?.data?.datasource || {};
  const page = sitecorePage || propsPage;
  const isEditing = page?.mode?.isEditing || params?.isPageEditing === "1" || params?.isPageEditing === "true";

  // Default the editor accordion to expanded (true) when in edit mode so Sitecore JSS/EE can render inline-editing frames cleanly
  const [isEditorExpanded, setIsEditorExpanded] = React.useState(!!isEditing);

  // Defensive check against missing props object (evaluated safely after hook declarations)
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs font-sans">
        Carousel properties missing.
      </div>
    );
  }

  // Extract Rendering Parameters with defensive defaults
  const rawVariant = params?.Variant;
  const variant: CarouselVariant =
    rawVariant === "primary" ||
    rawVariant === "secondary" ||
    rawVariant === "tertiary" ||
    rawVariant === "quaternary"
      ? rawVariant
      : "primary";

  const cssStyles = params?.CSSStyles || "";
  const intervalParam = params?.AutoplayInterval;
  const autoplayInterval = intervalParam
    ? parseInt(intervalParam, 10)
    : FALLBACKS.autoplayInterval;
  const visibleCardsParam = params?.VisibleCards;
  const visibleCards = visibleCardsParam
    ? parseInt(visibleCardsParam, 10)
    : FALLBACKS.visibleCards;
  const background = params?.Background || "";
  const titleColor = params?.TitleColor || "";

  // Parse ShowCounter flag from Sitecore checkbox/toggle parameter
  const showCounter = params?.ShowCounter === "1";

  // Parse isDynamic flag from Sitecore checkbox/toggle field (placeholder for future BFF integration)
  const isDynamic = datasourceFields?.IsDynamic?.jsonValue?.value === "1";

  // Resolve Sitecore label fields with fallbacks
  const ariaLabel = datasourceFields?.AriaLabel?.jsonValue?.value;
  const emptyStateText = datasourceFields?.EmptyStateText?.jsonValue?.value;
  const previousLabel = datasourceFields?.PreviousLabel?.jsonValue?.value;
  const nextLabel = datasourceFields?.NextLabel?.jsonValue?.value;

  // Resolve Title and Eyebrow with fallbacks
  const title = datasourceFields?.Title?.jsonValue?.value || FALLBACKS.title;
  const eyebrow = datasourceFields?.Eyebrow?.jsonValue?.value;

  // Resolve and format Carousel items
  const resultsList = datasourceFields?.Items?.results || [];

  const formattedItems: CarouselItem[] = resultsList.map((item) => {
    // Pricing parsing logic
    const priceRaw = item.Price?.jsonValue?.value;
    const priceNum = priceRaw
      ? parseFloat(String(priceRaw).replace(/[^0-9.]/g, ""))
      : undefined;

    return {
      id: item.id,
      title: item.Title?.jsonValue?.value || "Slide Title",
      imageUrl:
        item.Image?.jsonValue?.value?.src ||
        "https://placehold.co/440x587/c9bfb4/7a6e65?text=Image",
      imageWidth: item.Image?.jsonValue?.value?.width ? parseInt(String(item.Image.jsonValue.value.width), 10) : undefined,
      imageHeight: item.Image?.jsonValue?.value?.height ? parseInt(String(item.Image.jsonValue.value.height), 10) : undefined,
      href: item.Link?.jsonValue?.value?.href || "#",
      eyebrow: item.Eyebrow?.jsonValue?.value || undefined,
      badgeLabel: item.BadgeLabel?.jsonValue?.value || undefined,
      price: priceNum != null && !isNaN(priceNum) ? priceNum : undefined,
      currency: item.Currency?.jsonValue?.value || undefined,
      priceLabelPrefix: item.PriceLabelPrefix?.jsonValue?.value || undefined,
      priceLabelSuffix: item.PriceLabelSuffix?.jsonValue?.value || undefined,
      // Map tag, description, and rating to existing fields for "things-to-do" variant
      tag: item.Tag?.jsonValue?.value || undefined,
      description: item.Description?.jsonValue?.value || undefined,
      rating:
        item.Rating?.jsonValue?.value != null
          ? String(item.Rating.jsonValue.value)
          : undefined,
    };
  });

  // If no content items exist, fallback to preset design system mockup slides for visual completeness
  const carouselItems =
    formattedItems.length > 0 ? formattedItems : FALLBACKS[variant];

  // Flawless Sitecore Experience Editor view for Content Authors
  if (isEditing) {
    return (
      <div className="w-full font-sans my-8">
        <div className="max-w-[1344px] mx-auto px-4 mb-6">
          {/* Accordion Trigger Header */}
          <div
            className="bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-300 rounded-t-xl px-4 py-3 flex items-center justify-between cursor-pointer select-none font-semibold text-slate-800 text-sm"
            onClick={() => setIsEditorExpanded(!isEditorExpanded)}
          >
            <div className="flex items-center gap-2">
              <span>🛠️</span>
              <span className="font-bold">Carousel Component Editor</span>
              <span className="text-xs bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Edit Mode Active
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 font-normal">
                {isEditorExpanded
                  ? "Click to collapse editor"
                  : "Click to expand to edit fields"}
              </span>
              <span
                className="text-lg transition-transform duration-200"
                style={{
                  transform: isEditorExpanded
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                }}
              >
                ▶
              </span>
            </div>
          </div>

          {/* Collapsible Edit Panels */}
          <div className={isEditorExpanded ? "block" : "hidden"}>
            <div className="p-5 bg-white border-x border-b border-slate-300 rounded-b-xl flex flex-col gap-6 font-sans text-slate-800">
              {/* Section 1: Carousel Header & Eyebrow */}
              <div className="border-b border-slate-100 pb-5">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  📝 Section 1: Carousel Header & Eyebrow (Datasource level)
                </h3>
                <div className="flex flex-col gap-4 pl-4 border-l-2 border-slate-200">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Carousel Eyebrow (Editable)
                    </label>
                    <div className="border border-slate-200 p-2 rounded bg-slate-50 text-sm font-medium text-slate-600">
                      <Text field={datasourceFields?.Eyebrow?.jsonValue} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Carousel Title (Editable)
                    </label>
                    <div className="border border-slate-200 p-2.5 rounded bg-slate-50 text-slate-900 text-xl font-bold">
                      <Text field={datasourceFields?.Title?.jsonValue} />
                    </div>
                  </div>

                  <div>
                    <span className="inline-block text-xs bg-slate-100 border border-slate-200 text-slate-700 font-mono px-2.5 py-1 rounded">
                      Selected Layout Variant (Rendering Parameter):{" "}
                      <strong>{variant}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Section 2: Carousel Slides */}
              <div>
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  🎠 Section 2: Carousel Slides ({resultsList.length} items
                  configured)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pl-4 border-l-2 border-slate-200">
                  {resultsList.length === 0 ? (
                    <div className="col-span-full py-8 text-center border-2 border-dashed border-slate-200 rounded-lg bg-slate-50 text-sm text-slate-400">
                      No slide items added yet. Add child items under this
                      Carousel datasource to configure slides.
                    </div>
                  ) : (
                    resultsList.map((item, index) => (
                      <div
                        key={item.id || index}
                        className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-4 relative"
                      >
                        <span className="absolute top-2 right-2 text-[10px] font-bold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded">
                          Slide #{index + 1}
                        </span>

                        {/* Title */}
                        <div className="flex flex-col gap-1 mt-2">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">
                            Title:
                          </span>
                          <div className="font-semibold text-sm border border-slate-200 p-1.5 rounded bg-white">
                            <Text field={item.Title?.jsonValue} />
                          </div>
                        </div>

                        {/* Description */}
                        <div className="flex flex-col gap-1 mt-2">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">
                            Description:
                          </span>
                          <div className="font-medium text-sm border border-slate-200 p-1.5 rounded bg-white">
                            <Text field={item.Description?.jsonValue} />
                          </div>
                        </div>

                        {/* Image */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">
                            Image:
                          </span>
                          <div className="border border-slate-200 p-1.5 rounded bg-white flex items-center justify-center min-h-[100px]">
                            <Image
                              field={item.Image?.jsonValue}
                              className="max-h-20 object-contain"
                            />
                          </div>
                        </div>

                        {/* Link */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">
                            Link (CTA):
                          </span>
                          <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                            <Link
                              field={
                                item.Link?.jsonValue || { value: { href: "#" } }
                              }
                              className="text-blue-500 underline"
                            />
                          </div>
                        </div>

                        {/* Eyebrow */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">
                            Eyebrow:
                          </span>
                          <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                            <Text field={item.Eyebrow?.jsonValue} />
                          </div>
                        </div>

                        {/* BadgeLabel & Pricing */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Badge Label:
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.BadgeLabel?.jsonValue} />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Price (Numeric):
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.Price?.jsonValue} />
                            </div>
                          </div>
                        </div>

                        {/* Rating & Tag */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Rating:
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.Rating?.jsonValue} />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Tag:
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.Tag?.jsonValue} />
                            </div>
                          </div>
                        </div>

                        {/* Currency, Prefix & Suffix */}
                        <div className="grid grid-cols-3 gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Currency:
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.Currency?.jsonValue} />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Prefix:
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.PriceLabelPrefix?.jsonValue} />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Suffix:
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <Text field={item.PriceLabelSuffix?.jsonValue} />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Component Preview Section */}
        <div className={cssStyles}>
          <Carousel
            variant={variant}
            title={title}
            eyebrow={eyebrow}
            items={carouselItems}
            autoplayInterval={autoplayInterval}
            visibleCards={visibleCards}
            background={background}
            titleColor={titleColor}
            ariaLabel={ariaLabel}
            emptyStateText={emptyStateText}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            isDynamic={isDynamic}
            showCounter={showCounter}
          />
        </div>
      </div>
    );
  }

  // Active production view: Renders the beautiful responsive interactive carousel with client Embla state
  return (
    <div className={cssStyles}>
      <Carousel
        variant={variant}
        title={title}
        eyebrow={eyebrow}
        items={carouselItems}
        autoplayInterval={autoplayInterval}
        visibleCards={visibleCards}
        background={background}
        titleColor={titleColor}
        ariaLabel={ariaLabel}
        emptyStateText={emptyStateText}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
        isDynamic={isDynamic}
        showCounter={showCounter}
      />
    </div>
  );
};
