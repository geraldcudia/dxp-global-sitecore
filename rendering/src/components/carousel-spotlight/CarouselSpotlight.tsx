"use client";

import {
  Text,
  RichText,
  Image,
  Link,
  useSitecore,
} from "@sitecore-content-sdk/nextjs";
import React, { JSX } from "react";
import {
  CarouselSpotlight,
  CarouselSpotlightItem,
  CarouselSpotlightLayout,
} from "@mhadm/core";
import { NoDataFallback } from "../../utils/NoDataFallback";
import type { CarouselSpotlightSitecoreProps } from "./CarouselSpotlight.types";

const CarouselSpotlightBase = (
  props: CarouselSpotlightSitecoreProps & { layout: CarouselSpotlightLayout },
): JSX.Element => {
  const [isEditorExpanded, setIsEditorExpanded] = React.useState(false);
  const { page } = useSitecore();
  const datasource = props.fields?.data?.datasource;

  if (!datasource) {
    return <NoDataFallback componentName="CarouselSpotlight" />;
  }

  const isEditing = page?.mode?.isEditing;
  const { layout } = props;

  /**
   * 🚀 LIVE VIEW
   */
  const slides = datasource.children?.results || [];
  const carouselItems: CarouselSpotlightItem[] = slides.map((slide, index) => ({
    id: `slide-${index}`,
    title: slide.title?.jsonValue?.value || "",
    imageUrl: slide.image?.jsonValue?.value?.src || "",
    href: slide.CTALink?.jsonValue?.value?.href || "",
    descriptionHeading: slide.title?.jsonValue?.value || "",
    descriptionSubtext: slide.description?.jsonValue?.value || "",
    subtitle: slide.subTitle?.jsonValue?.value || "",
    description: slide.description?.jsonValue?.value || "",
  }));

  const sectionLink = datasource.CTALink?.jsonValue?.value?.href
    ? {
        label: datasource.CTALink?.jsonValue?.value?.text || "discover more",
        href: datasource.CTALink?.jsonValue?.value?.href,
      }
    : undefined;

  const leftRatio = props.params?.leftRatio
    ? parseInt(props.params.leftRatio, 10)
    : 50;

  // Parse isDynamic flag from Sitecore checkbox/toggle field (placeholder for future BFF integration)
  const isDynamic = datasource?.IsDynamic?.jsonValue?.value === "1";

  // Resolve Sitecore label fields with fallbacks
  const primaryAriaLabel = datasource.SplitAriaLabel?.jsonValue?.value || "Property showcase";
  const secondaryAriaLabel = datasource.SpotlightAriaLabel?.jsonValue?.value;
  const emptyStateText = datasource.EmptyStateText?.jsonValue?.value || "No items to display.";
  const previousLabel = datasource.PreviousLabel?.jsonValue?.value || "Previous item";
  const nextLabel = datasource.NextLabel?.jsonValue?.value || "Next item";
  const defaultCtaLabel = datasource.DefaultCtaLabel?.jsonValue?.value || "discover more";
  const exploreMoreLabel = datasource.ExploreMoreLabel?.jsonValue?.value || "Explore more";
  const viewAllOffersLabel = datasource.ViewAllOffersLabel?.jsonValue?.value;
  const viewAllOffersHref =
    datasource.ViewAllOffersLink?.jsonValue?.value?.href;

  // Parse showCounter flag (default true)
  const showCounter = props.params?.showCounter !== "false";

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
              <span className="font-bold">Carousel Spotlight Editor</span>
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
              {/* Section 1: Header Details */}
              <div className="border-b border-slate-100 pb-5">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  📝 Section 1: Header & Background Details (Editable)
                </h3>
                <div className="flex flex-col gap-4 pl-4 border-l-2 border-slate-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        Eyebrow (Sub Title)
                      </label>
                      <div className="border border-slate-200 p-2 rounded bg-slate-50 text-xs">
                        <Text field={datasource.subTitle?.jsonValue} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        Section Title
                      </label>
                      <div className="border border-slate-200 p-2 rounded bg-slate-50 text-xs font-semibold">
                        <Text field={datasource.title?.jsonValue} />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        Background Image
                      </label>
                      <div className="border border-slate-200 p-2 rounded bg-slate-50 flex items-center justify-center min-h-[50px]">
                        <Image
                          field={datasource.backgroundImage?.jsonValue}
                          className="max-h-8 object-contain"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                        CTA Link (Section-level)
                      </label>
                      <div className="border border-slate-200 p-2.5 rounded bg-slate-50 text-xs">
                        <Link
                          field={
                            datasource.CTALink?.jsonValue || {
                              value: { href: "#" },
                            }
                          }
                          className="text-blue-500 underline"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Carousel Slide Items */}
              <div>
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  🎠 Section 2: Carousel Slide Items ({slides.length} slides
                  configured)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pl-4 border-l-2 border-slate-200">
                  {slides.length === 0 ? (
                    <div className="col-span-full py-8 text-center border-2 border-dashed border-slate-200 rounded-lg bg-slate-50 text-sm text-slate-400">
                      No slides added yet. Add slide items as child elements
                      under this datasource.
                    </div>
                  ) : (
                    slides.map((slide, index) => (
                      <div
                        key={`edit-slide-${index}`}
                        className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-4 relative"
                      >
                        <span className="absolute top-2 right-2 text-[10px] font-bold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded font-sans">
                          Slide #{index + 1}
                        </span>

                        {/* Slide Title */}
                        <div className="flex flex-col gap-1 mt-2">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">
                            Slide Title:
                          </span>
                          <div className="font-semibold text-sm border border-slate-200 p-2 rounded bg-white">
                            <Text field={slide.title?.jsonValue} />
                          </div>
                        </div>

                        {/* Slide Subtitle */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-500 uppercase font-bold font-sans">
                            Slide Subtitle:
                          </span>
                          <div className="text-xs border border-slate-200 p-2 rounded bg-white">
                            <Text field={slide.subTitle?.jsonValue} />
                          </div>
                        </div>

                        {/* Slide Description */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-500 uppercase font-bold font-sans">
                            Slide Description (Rich Text):
                          </span>
                          <div className="text-xs border border-slate-200 p-2 rounded bg-white min-h-[40px] prose prose-sm max-w-none">
                            <RichText field={slide.description?.jsonValue} />
                          </div>
                        </div>

                        {/* Slide Image */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-500 uppercase font-bold font-sans">
                            Slide Image:
                          </span>
                          <div className="border border-slate-200 p-2 rounded bg-white flex items-center justify-center min-h-[100px]">
                            <Image
                              field={slide.image?.jsonValue}
                              className="max-h-20 object-contain"
                            />
                          </div>
                        </div>

                        {/* Slide Link */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-slate-500 uppercase font-bold font-sans">
                            Slide CTA Link:
                          </span>
                          <div className="text-xs border border-slate-200 p-2 rounded bg-white">
                            <Link
                              field={
                                slide.CTALink?.jsonValue || {
                                  value: { href: "#" },
                                }
                              }
                              className="text-blue-500 underline"
                            />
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
        <CarouselSpotlight
          layout={layout}
          sectionTitle={datasource.title?.jsonValue?.value || ""}
          eyebrow={datasource.subTitle?.jsonValue?.value || ""}
          sectionLink={sectionLink}
          items={carouselItems}
          backgroundImage={
            datasource.backgroundImage?.jsonValue?.value?.src || ""
          }
          leftRatio={leftRatio}
          primaryAriaLabel={primaryAriaLabel}
          secondaryAriaLabel={secondaryAriaLabel}
          emptyStateText={emptyStateText}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          defaultCtaLabel={defaultCtaLabel}
          exploreMoreLabel={exploreMoreLabel}
          showCounter={showCounter}
          viewAllOffersLabel={viewAllOffersLabel}
          viewAllOffersHref={viewAllOffersHref}
          isDynamic={isDynamic}
        />
      </div>
    );
  }

  return (
    <CarouselSpotlight
      layout={layout}
      sectionTitle={datasource.title?.jsonValue?.value || ""}
      eyebrow={datasource.subTitle?.jsonValue?.value || ""}
      sectionLink={sectionLink}
      items={carouselItems}
      backgroundImage={datasource.backgroundImage?.jsonValue?.value?.src || ""}
      leftRatio={leftRatio}
      primaryAriaLabel={primaryAriaLabel}
      secondaryAriaLabel={secondaryAriaLabel}
      emptyStateText={emptyStateText}
      previousLabel={previousLabel}
      nextLabel={nextLabel}
      defaultCtaLabel={defaultCtaLabel}
      exploreMoreLabel={exploreMoreLabel}
      showCounter={showCounter}
      viewAllOffersLabel={viewAllOffersLabel}
      viewAllOffersHref={viewAllOffersHref}
      isDynamic={isDynamic}
    />
  );
};

export const Default = (props: CarouselSpotlightSitecoreProps): JSX.Element => {
  return <CarouselSpotlightBase {...props} layout="primary" />;
};

export const Spotlight = (
  props: CarouselSpotlightSitecoreProps,
): JSX.Element => {
  return <CarouselSpotlightBase {...props} layout="secondary" />;
};
