"use client";

import React from "react";
import { ComponentProps } from "lib/component-props";
import {
  AppPlaceholder,
  type NextjsContentSdkComponent,
} from "@sitecore-content-sdk/nextjs";

interface MHContainerProps extends ComponentProps {
  componentMap: Map<string, NextjsContentSdkComponent>;
  params: ComponentProps["params"] & {
    BackgroundImage?: string;
    DynamicPlaceholderId: string;
    "Background Color"?: string;
    "Border Type"?: string;
    "Layout Type"?: string;
    Margin?: string;
    "Margin-Value"?: string;
    Padding?: string;
    "Padding-Value"?: string;
    "Content-Alignment"?: string;
  };
}

const MHContainer = ({
  params,
  rendering,
  page,
  componentMap,
}: MHContainerProps): React.ReactElement => {
  const {
    styles,
    RenderingIdentifier: id,
    BackgroundImage: backgroundImage,
    DynamicPlaceholderId,
    "Background Color": backgroundColor,
    "Border Type": borderType,
    "Layout Type": layoutType,
    Margin: marginDirection,
    "Margin-Value": marginValue,
    Padding: paddingDirection,
    "Padding-Value": paddingValue,
    "Content-Alignment": contentAlignment,
  } = params;
  // --- Spacing resolution ---
  // All class names must be complete string literals so Tailwind JIT can detect them at build time.
  // Template literals with dynamic segments (e.g. `${dir}-[10%]`) are NOT picked up by the scanner.
  const SPACING_CLASSES: Record<
    string,
    Record<string, Record<string, string>>
  > = {
    margin: {
      "Left Right": {
        "10px": "mx-[10px]",
        "20px": "mx-[20px]",
        "30px": "mx-[30px]",
        "5 Percent": "mx-[5%]",
        "10 Percent": "mx-[10%]",
        "15 Percent": "mx-[15%]",
        "20 Percent": "mx-[20%]",
        "25 Percent": "mx-[25%]",
        "30 Percent": "mx-[30%]",
      },
      "Top Bottom": {
        "10px": "my-[10px]",
        "20px": "my-[20px]",
        "30px": "my-[30px]",
        "5 Percent": "my-[5%]",
        "10 Percent": "my-[10%]",
        "15 Percent": "my-[15%]",
        "20 Percent": "my-[20%]",
        "25 Percent": "my-[25%]",
        "30 Percent": "my-[30%]",
      },
      "Top Right Bottom Left": {
        "10px": "m-[10px]",
        "20px": "m-[20px]",
        "30px": "m-[30px]",
        "5 Percent": "m-[5%]",
        "10 Percent": "m-[10%]",
        "15 Percent": "m-[15%]",
        "20 Percent": "m-[20%]",
        "25 Percent": "m-[25%]",
        "30 Percent": "m-[30%]",
      },
    },
    padding: {
      "Left Right": {
        "10px": "px-[10px]",
        "20px": "px-[20px]",
        "30px": "px-[30px]",
        "5 Percent": "px-[5%]",
        "10 Percent": "px-[10%]",
        "15 Percent": "px-[15%]",
        "20 Percent": "px-[20%]",
        "25 Percent": "px-[25%]",
        "30 Percent": "px-[30%]",
      },
      "Top Bottom": {
        "10px": "py-[10px]",
        "20px": "py-[20px]",
        "30px": "py-[30px]",
        "5 Percent": "py-[5%]",
        "10 Percent": "py-[10%]",
        "15 Percent": "py-[15%]",
        "20 Percent": "py-[20%]",
        "25 Percent": "py-[25%]",
        "30 Percent": "py-[30%]",
      },
      "Top Right Bottom Left": {
        "10px": "p-[10px]",
        "20px": "p-[20px]",
        "30px": "p-[30px]",
        "5 Percent": "p-[5%]",
        "10 Percent": "p-[10%]",
        "15 Percent": "p-[15%]",
        "20 Percent": "p-[20%]",
        "25 Percent": "p-[25%]",
        "30 Percent": "p-[30%]",
      },
    },
  };

  const resolveSpacingClass = (
    direction: string | undefined,
    value: string | undefined,
    type: "margin" | "padding",
  ): string => SPACING_CLASSES[type]?.[direction ?? ""]?.[value ?? ""] ?? "";

  const marginClass = resolveSpacingClass(
    marginDirection,
    marginValue,
    "margin",
  );
  const paddingClass = resolveSpacingClass(
    paddingDirection,
    paddingValue,
    "padding",
  );

  const alignmentClass =
    contentAlignment === "Center"
      ? "flex flex-col items-center text-center"
      : contentAlignment === "Right"
        ? "flex flex-col items-end text-right"
        : "";

  const resolvedPlaceholderId = DynamicPlaceholderId;
  const phKey = `container-${resolvedPlaceholderId}`;

  // Background Image parsing
  const mediaUrlPattern = new RegExp(/mediaurl=\"([^"]*)\"/, "i");
  let backgroundStyle: { [key: string]: string } = {};

  if (backgroundImage && backgroundImage.match(mediaUrlPattern)) {
    const mediaUrl = backgroundImage.match(mediaUrlPattern)?.[1] || "";
    backgroundStyle = {
      backgroundImage: `url('${mediaUrl}')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }

  const isWaved = borderType === "Waved";

  // Map the selected string to specific Tailwind classes.
  const getThemeColors = (colorName?: string) => {
    switch (colorName) {
      case "Dusty Beige":
        return { bgClass: "bg-[#F3EFED]", svgFillClass: "text-[#F3EFED]" };
      case "Footer Black":
        return { bgClass: "bg-[#333333]", svgFillClass: "text-[#333333]" };
      case "Green": // Example for your passport component
        return { bgClass: "bg-[#5D7048]", svgFillClass: "text-[#5D7048]" };
      default:
        return { bgClass: "", svgFillClass: "" };
    }
  };

  const { bgClass, svgFillClass } = getThemeColors(backgroundColor);

  return (
    <div
      className={`component relative w-full ${bgClass} ${styles ?? ""} ${marginClass}`}
      id={id}
      style={backgroundStyle}
    >
      {/* --- TOP WAVE DIVIDER (Using your exact SVG curve) --- */}
      {isWaved && bgClass && (
        <div
          className={`absolute bottom-full left-0 w-full overflow-hidden leading-[0] z-10 ${svgFillClass}`}
        >
          {/* The viewBox matches your provided SVG height. preserveAspectRatio="none" lets it stretch across ultra-wide monitors */}
          <svg
            viewBox="0 0 1440 44"
            preserveAspectRatio="none"
            className="w-full h-[20px] md:h-[44px] block"
          >
            <path
              d="M-77.9372 7.7591C-40.5192 18.6135 -66.0725 2.33516 -27 0.339664C23.8137 -2.25494 147.828 10.969 199 7.76333C330.593 -0.479928 457.666 9.24409 589.321 15.8627C645.184 18.6705 702.275 11.2081 758 15.8627C780.214 17.7186 810.727 20.4359 832.5 15.8669C854.209 11.3098 893.172 21.8248 914.5 15.8669C968.5 15.8627 1036.91 10.553 1084 15.8669C1168.52 25.4044 1197.07 13.2126 1281.74 7.83418C1323.22 5.19904 1365.27 0.275604 1406.85 0.340168C1418.33 0.358186 1528.21 2.19603 1529.44 9.16301 V44 H-77.9372 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      )}

      {/* --- INNER CONTENT CONTAINER --- */}
      <div
        className={`container-default mx-auto w-full ${layoutType === "Full Width" ? "" : "max-w-[1200px]"} relative z-20 ${paddingClass}`}
      >
        <div className={`component-content ${alignmentClass}`}>
          <div className="row w-full">
            <AppPlaceholder
              name={phKey}
              rendering={rendering}
              page={page}
              componentMap={componentMap}
            />
          </div>
        </div>
      </div>

      {/* Bottom wave completely removed to keep the border flush/straight with the component below it */}
    </div>
  );
};

export const Default = ({
  params,
  rendering,
  page,
  componentMap,
}: MHContainerProps): React.ReactElement => {
  const styles = params?.styles?.split(" ");
  return styles?.includes("container") ? (
    <div className="container-wrapper">
      <MHContainer
        params={params}
        rendering={rendering}
        page={page}
        componentMap={componentMap}
      />
    </div>
  ) : (
    <MHContainer
      params={params}
      rendering={rendering}
      page={page}
      componentMap={componentMap}
    />
  );
};
