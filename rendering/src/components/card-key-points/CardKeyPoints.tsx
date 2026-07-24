"use client";

import React, { JSX } from "react";
import { Text, RichText, Image, Link } from "@sitecore-content-sdk/nextjs";
import { CardKeyPointsProps, KeypointItem } from "./CardKeyPoints.types";

/**
 * INTEGRATED GRAPHQL QUERY FOR SITECORE XM CLOUD
 *
 * Copy and configure this query on the Sitecore rendering item.
 *
 * query CardKeyPointsQuery($datasource: String!, $language: String!) {
 *   datasource: item(path: $datasource, language: $language) {
 *     id
 *     name
 *     eyebrow: field(name: "Eyebrow") {
 *       jsonValue
 *     }
 *     title: field(name: "Title") {
 *       jsonValue
 *     }
 *     description: field(name: "Description") {
 *       jsonValue
 *     }
 *     cta: field(name: "CTA") {
 *       jsonValue
 *     }
 *     image: field(name: "Image") {
 *       jsonValue
 *     }
 *     # Children represents the list of Keypoint child items under the datasource
 *     keypoints: children {
 *       results {
 *         id
 *         name
 *         number: field(name: "Number") {
 *           jsonValue
 *         }
 *         heading: field(name: "Heading") {
 *           jsonValue
 *         }
 *         description: field(name: "Description") {
 *           jsonValue
 *         }
 *       }
 *     }
 *   }
 * }
 */

// Unified static fallback data representing design system requirements
const FALLBACKS = {
  eyebrow: "MINOR DISCOVERY",
  title: "More Ways To Be Rewarded",
  description:
    "Join Minor DISCOVERY for exclusive member rates, upgrades and rewarding stays worldwide.",
  ctaText: "Join now",
  ctaUrl: "#",
  imageSrc:
    "https://www.figma.com/api/mcp/asset/f8383ba3-aefd-40fd-8f9d-4aa6c50127bd",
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
      Heading: { jsonValue: { value: "ROOM UPGRADES" } },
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
  const datasourceFields = fields?.data?.datasource || {};
  const isEditing = page?.mode?.isEditing;

  // Extract CSSStyles and Theme from params
  const cssStyles = params?.CSSStyles || "";
  const theme = params?.Theme || "dark"; // Defaults to dark as per calibration design

  // Theme-based style maps
  const isDark = theme === "dark";
  const containerClasses = isDark
    ? "bg-base-brand text-white"
    : "bg-sand text-base-brand";

  const textMutedClasses = isDark ? "text-white/80" : "text-base-brand/80";
  const textMutedSubClasses = isDark ? "text-white/60" : "text-base-brand/60";

  const buttonBorderClasses = isDark
    ? "border-white text-white hover:bg-white hover:text-base-brand"
    : "border-base-brand text-base-brand hover:bg-base-brand hover:text-white";

  const keypointHeadingClasses = isDark ? "text-white" : "text-base-brand";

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

  return (
    <section
      className={`w-full py-16 md:py-24 px-6 md:px-12 lg:px-20 font-sans transition-colors duration-300 ${containerClasses} ${cssStyles}`}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-stretch justify-between">
        {/* Left Column: Eyebrow, Title, Description */}
        <div className="flex-1 flex flex-col justify-center min-w-[280px] lg:max-w-[440px]">
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Eyebrow */}
            <div className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1">
                  <span className="text-[10px] text-gray-400 block mb-0.5">
                    Eyebrow:
                  </span>
                  <Text field={datasourceFields?.Eyebrow?.jsonValue} />
                </div>
              ) : (
                <Text field={eyebrowField} />
              )}
            </div>

            {/* Main Title Heading (Uses font-display / Manuka Bold) */}
            <h2 className="font-display font-bold text-4xl md:text-[64px] lg:text-[80px] leading-tight md:leading-[1.1] uppercase tracking-normal">
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1">
                  <span className="text-[10px] text-gray-400 block mb-0.5">
                    Title:
                  </span>
                  <Text field={datasourceFields?.Title?.jsonValue} />
                </div>
              ) : (
                <Text field={titleField} />
              )}
            </h2>

            {/* Body Description Text */}
            <div
              className={`text-sm md:text-base leading-relaxed ${textMutedClasses}`}
            >
              {isEditing ? (
                <div className="border border-dashed border-gray-500/40 p-1">
                  <span className="text-[10px] text-gray-400 block mb-0.5">
                    Description:
                  </span>
                  <RichText field={datasourceFields?.Description?.jsonValue} />
                </div>
              ) : (
                <RichText field={descriptionField} />
              )}
            </div>
          </div>
        </div>

        {/* Middle Column: Keypoints List & CTA Button */}
        <div className="flex-1 flex flex-col justify-center gap-10 md:gap-12 min-w-[280px]">
          {/* Keypoints List */}
          <div className="flex flex-col gap-10">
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
                <div
                  key={item?.id || index}
                  className="flex flex-col gap-3 group relative"
                >
                  {/* Keypoint Number (Uses display / Manuka Bold) */}
                  <div className="font-display font-bold text-3xl md:text-[48px] leading-none text-brand-300">
                    {isEditing ? (
                      <div className="border border-dashed border-gray-500/30 p-0.5 inline-block">
                        <Text field={item?.Number?.jsonValue} />
                      </div>
                    ) : (
                      <Text field={kpNumber} />
                    )}
                  </div>

                  {/* Keypoint Header & Body Wrapper */}
                  <div className="flex flex-col gap-1">
                    {/* Keypoint Heading */}
                    <h4
                      className={`text-base md:text-lg font-semibold tracking-[0.1em] uppercase ${keypointHeadingClasses}`}
                    >
                      {isEditing ? (
                        <div className="border border-dashed border-gray-500/30 p-0.5">
                          <Text field={item?.Heading?.jsonValue} />
                        </div>
                      ) : (
                        <Text field={kpHeading} />
                      )}
                    </h4>

                    {/* Keypoint Description */}
                    <div
                      className={`text-sm md:text-base leading-relaxed ${textMutedSubClasses}`}
                    >
                      {isEditing ? (
                        <div className="border border-dashed border-gray-500/30 p-0.5">
                          <RichText field={item?.Description?.jsonValue} />
                        </div>
                      ) : (
                        <RichText field={kpDescription} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button Link */}
          <div className="pt-2">
            {isEditing ? (
              <div className="border border-dashed border-gray-500/40 p-2 inline-block rounded bg-gray-900/10">
                <p className="text-[10px] text-gray-400 mb-1">
                  CTA Link (Editable Link):
                </p>
                <Link
                  field={ctaField}
                  className={`inline-flex items-center justify-center border border-solid h-[48px] px-6 py-2 text-xs md:text-sm font-medium tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-200 ${buttonBorderClasses}`}
                />
              </div>
            ) : (
              <Link
                field={ctaField}
                className={`inline-flex items-center justify-center border border-solid h-[48px] px-8 py-3 text-xs md:text-sm font-medium tracking-[0.15em] uppercase whitespace-nowrap transition-all duration-300 ${buttonBorderClasses}`}
              />
            )}
          </div>
        </div>

        {/* Right Column: Hero Image (Styled 440px size limit) */}
        <div className="w-full lg:w-[440px] flex items-center justify-center">
          <div className="relative w-full aspect-[3/4] max-w-[440px] lg:h-[587px] overflow-hidden group">
            {isEditing ? (
              <div className="border border-dashed border-gray-500/40 p-2 w-full h-full flex flex-col justify-center items-center bg-gray-900/10">
                <span className="text-[10px] text-gray-400 mb-1 block">
                  Hero Image (Editable):
                </span>
                <Image
                  field={datasourceFields?.Image?.jsonValue}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <Image
                field={imageField}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
