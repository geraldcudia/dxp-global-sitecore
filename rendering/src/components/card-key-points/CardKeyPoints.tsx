"use client";

import React, { JSX, useMemo } from "react";
import { Text, RichText, Image, Link } from "@sitecore-content-sdk/nextjs";
import { cn } from "../../lib/utils";
import {
  CardKeyPointsProps,
  KeypointItem,
} from "./CardKeyPoints.types";

// Unified static fallback data representing design system requirements
const FALLBACKS = {
  eyebrow: "minor discovery",
  title: "More Ways To \nBe Rewarded",
  description:
    "Join Minor DISCOVERY for exclusive member rates, upgrades and rewarding stays worldwide.",
  ctaText: "Join now",
  ctaUrl: "#",
  discoverMoreText: "discover more",
  discoverMoreUrl: "#",
  imageSrc: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=600&auto=format&fit=crop",
  keypoints: [
    {
      id: "fallback-kp-1",
      name: "keypoint-1",
      Number: { jsonValue: { value: "01" } },
      Heading: { jsonValue: { value: "EXTRA 10% OFF" } },
      Description: {
        jsonValue: { value: "Instant savings on each booking worldwide." },
      },
    },
    {
      id: "fallback-kp-2",
      name: "keypoint-2",
      Number: { jsonValue: { value: "02" } },
      Heading: { jsonValue: { value: "room upgrade" } },
      Description: {
        jsonValue: { value: "Subject to availability for Elite Tier members." },
      },
    },
    {
      id: "fallback-kp-3",
      name: "keypoint-3",
      Number: { jsonValue: { value: "03" } },
      Heading: { jsonValue: { value: "LATE CHECK-OUT (4:00 PM)" } },
      Description: {
        jsonValue: {
          value: "Stay a little longer and leave at your own pace.",
        },
      },
    },
  ] as KeypointItem[],
};

export const Default = (props: CardKeyPointsProps): JSX.Element => {
  // Defensive check against missing props object
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs font-sans">
        CardKeyPoints properties missing.
      </div>
    );
  }

  const { fields, params, page } = props;
  const { isEditing } = page?.mode || {};
  const datasourceFields = fields?.data?.datasource || {};

  // Extract CSSStyles and Theme from params
  const cssStyles = params?.CSSStyles || "";
  const isDark = params?.Theme?.toLowerCase() !== "light"; // Default to dark unless explicit light

  // Fallback bindings with defensive structure guards
  const eyebrowField = datasourceFields?.Eyebrow?.jsonValue || {
    value: FALLBACKS.eyebrow,
  };
  const titleField = datasourceFields?.Title?.jsonValue || {
    value: FALLBACKS.title,
  };
  const descriptionField = datasourceFields?.Description?.jsonValue || {
    value: FALLBACKS.description,
  };
  const ctaField = datasourceFields?.CTA?.jsonValue || {
    value: {
      href: FALLBACKS.ctaUrl,
      text: FALLBACKS.ctaText,
      title: FALLBACKS.ctaText,
    },
  };
  const imageField = datasourceFields?.Image?.jsonValue || {
    value: {
      src: FALLBACKS.imageSrc,
      alt: "Card Key Points",
    },
  };

  // Resolve keypoints with fallback list
  const rawKeypoints = datasourceFields?.Keypoints?.results || [];
  const keypointsList =
    rawKeypoints.length > 0 ? rawKeypoints : FALLBACKS.keypoints;

  const hasImage = typeof imageField?.value?.src === "string" && imageField.value.src.trim().length > 0;

  // Theme-based class maps for JSS component
  const bgClass = isDark ? "bg-[#13213c]" : "bg-white";
  const textPrimaryClass = isDark ? "text-white" : "text-[#13213c]";
  const textMutedClass = isDark ? "text-white/80" : "text-[#13213c]";
  
  // High-contrast Outlined Button theme classes
  const outlineButtonThemeClass = isDark
    ? "border-white text-white hover:bg-white hover:text-[#13213c]"
    : "border-[#13213c] text-[#13213c] hover:bg-[#13213c] hover:text-white";

  // Sized Outlined Button Layout Classes (1-to-1 match with Figma Design Tokens!)
  const outlineButtonLayoutClass = "h-[48px] min-w-[150px] py-[12px] px-[20px] rounded-[8px] flex flex-col justify-center items-center gap-[8px] border border-solid font-sans text-[16px] font-medium tracking-[1.6px] uppercase transition-colors duration-200 shrink-0";

  return (
    <section className={cn("w-full transition-colors duration-200", bgClass, cssStyles)}>
      <div className="w-full max-w-[1440px] h-auto lg:h-[715px] mx-auto px-[16px] md:px-[48px] py-[40px] md:py-[64px] flex flex-col md:flex-row items-stretch md:items-center justify-center gap-[12px]">
        
        {/* Card Body Wrapper (Wraps Column 1 and Column 2 on desktop) */}
        <div className="w-full max-w-[892px] h-auto md:h-[554px] flex flex-col md:flex-row items-stretch gap-[12px]">
          
          {/* Column 1: Header / Campaign Details (width: 440px, items-start, gap: 32px) */}
          <div className="w-full max-w-[440px] flex flex-col items-start justify-center text-left py-4 md:py-6 gap-[24px] md:gap-[32px] self-stretch">
            <div className="flex flex-col items-start justify-center gap-[8px] w-full">
              {/* Eyebrow */}
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1 w-full text-left">
                  <span className="text-[10px] text-gray-400 block mb-0.5">Eyebrow:</span>
                  <Text field={datasourceFields?.Eyebrow?.jsonValue} className={cn("font-sans text-[16px] leading-[24px] md:text-[22px] md:leading-[30px] font-medium tracking-[1.6px] md:tracking-[2.2px] lowercase text-left w-full", textPrimaryClass)} />
                </div>
              ) : (
                eyebrowField?.value && (
                  <span className={cn("font-sans text-[16px] leading-[24px] md:text-[22px] md:leading-[30px] font-medium tracking-[1.6px] md:tracking-[2.2px] lowercase text-left", textPrimaryClass)}>
                    <Text field={eyebrowField} />
                  </span>
                )
              )}

              {/* Main Title (font-display Manuka Bold) */}
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1 w-full text-left">
                  <span className="text-[10px] text-gray-400 block mb-0.5">Title:</span>
                  <Text field={datasourceFields?.Title?.jsonValue} className={cn("font-display text-[54px] leading-[48px] md:text-[96px] md:leading-[86px] font-semibold uppercase break-words whitespace-pre-line text-left w-full", textPrimaryClass)} />
                </div>
              ) : (
                titleField?.value && (
                  <h3 className={cn("font-display text-[54px] leading-[48px] md:text-[96px] md:leading-[86px] font-semibold uppercase break-words whitespace-pre-line text-left w-full", textPrimaryClass)}>
                    <Text field={titleField} />
                  </h3>
                )
              )}
            </div>

            {/* Description */}
            {isEditing ? (
              <div className="border border-dashed border-gray-500/40 p-1 w-full text-left">
                <span className="text-[10px] text-gray-400 block mb-0.5">Description:</span>
                <RichText field={datasourceFields?.Description?.jsonValue} className={cn("font-sans text-[16px] leading-[24px] font-medium text-left w-full max-w-full", textMutedClass)} />
              </div>
            ) : (
              descriptionField?.value && (
                <div className={cn("font-sans text-[16px] leading-[24px] font-medium text-left w-full max-w-full", textMutedClass)}>
                  <RichText field={descriptionField} />
                </div>
              )
            )}

            {/* Column 1 Underline CTA Link */}
            <div className="h-[22px] py-1 flex items-center justify-start shrink-0">
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1 rounded bg-gray-900/10 text-left">
                  <Link field={datasourceFields?.CTA?.jsonValue} className={cn("font-sans text-[14px] leading-[20px] font-medium tracking-[1.4px] uppercase underline decoration-1 underline-offset-4 hover:opacity-80 transition-opacity", textPrimaryClass)} />
                </div>
              ) : (
                <a
                  href={ctaField?.value?.href || FALLBACKS.discoverMoreUrl}
                  className={cn("font-sans text-[14px] leading-[20px] font-medium tracking-[1.4px] uppercase underline decoration-1 underline-offset-4 hover:opacity-80 transition-opacity", textPrimaryClass)}
                >
                  {ctaField?.value?.text || FALLBACKS.discoverMoreText}
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Keypoints Column (width: 440px, padding: 24px, gap: 40px) */}
          <div className="w-full max-w-[440px] flex flex-col items-start justify-center p-6 md:p-[24px] gap-[24px] md:gap-[40px] self-stretch">
            <div className="flex flex-col w-full gap-[24px] md:gap-[32px]">
              {keypointsList.map((item, index) => {
                const kpNumber = item?.Number?.jsonValue || {
                  value: `0${index + 1}`,
                };
                const kpHeading = item?.Heading?.jsonValue || {
                  value: "Keypoint Title",
                };
                const kpDescription = item?.Description?.jsonValue || {
                  value: "Keypoint details go here.",
                };

                return (
                  <div key={item?.id || index} className="flex flex-col gap-2 md:gap-3 w-full text-left">
                    {/* Number Label (font-display Manuka Bold) */}
                    <span className={cn("font-display text-[30px] leading-[27px] md:text-[54px] md:leading-[48px] font-semibold", textPrimaryClass)}>
                      {isEditing ? <Text field={item?.Number?.jsonValue} /> : <Text field={kpNumber} />}
                    </span>

                    <div className="flex flex-col gap-1 w-full">
                      {/* Heading */}
                      <h4 className={cn("font-sans text-[16px] leading-[24px] md:text-[22px] md:leading-[30px] font-semibold tracking-[1.6px] md:tracking-[2.2px] uppercase text-left w-full", textPrimaryClass)}>
                        {isEditing ? <Text field={item?.Heading?.jsonValue} /> : <Text field={kpHeading} />}
                      </h4>

                      {/* Description */}
                      <div className={cn("font-sans text-[16px] leading-[24px] font-normal text-left w-full", textMutedClass)}>
                        {isEditing ? <RichText field={item?.Description?.jsonValue} /> : <RichText field={kpDescription} />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Column 2 Solid CTA Button ("Join now") */}
            <div className="w-full flex items-center justify-start shrink-0">
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1 rounded bg-gray-900/10 text-left">
                  <Link field={datasourceFields?.CTA?.jsonValue} className={cn(outlineButtonLayoutClass, outlineButtonThemeClass)} />
                </div>
              ) : (
                <a
                  href={ctaField?.value?.href || FALLBACKS.ctaUrl}
                  className={cn(outlineButtonLayoutClass, outlineButtonThemeClass)}
                >
                  {ctaField?.value?.text || FALLBACKS.ctaText}
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Column 3: Image Column (outside Card Body, width: 440px, height: 587px/458px, fallback bg: #e2daca) */}
        {hasImage || isEditing ? (
          <div className="w-full max-w-[440px] h-[458px] md:h-[587px] bg-[#e2daca] relative overflow-hidden shrink-0 flex flex-col justify-center items-center">
            {isEditing ? (
              <div className="border border-dashed border-gray-500/40 p-2 w-full h-full flex flex-col justify-center items-center bg-gray-900/10">
                <span className="text-[10px] text-gray-400 mb-1 block">Hero Image (Editable):</span>
                <Image field={datasourceFields?.Image?.jsonValue} className="w-full h-full object-cover" />
              </div>
            ) : (
              <Image
                field={imageField}
                className="absolute inset-0 size-full object-cover rounded-none transition-transform duration-500 hover:scale-[1.02]"
              />
            )}
          </div>
        ) : (
          // Empty column placeholder to maintain gaps in 3-column layout on desktop
          <div className="hidden md:block w-full max-w-[440px] h-[587px]" />
        )}

      </div>
    </section>
  );
};
