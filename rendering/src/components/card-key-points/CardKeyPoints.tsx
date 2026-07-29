"use client";

import React, { JSX } from "react";
import {
  CardKeyPoints as UICardKeyPoints,
  type CardKeyPointColumn,
} from "@mhadm/core";
import { CardKeyPointsProps, KeypointItem } from "./CardKeyPoints.types";

const FALLBACKS = {
  eyebrow: "minor discovery",
  title: "More Ways To \nBe Rewarded",
  description:
    "Join Minor DISCOVERY for exclusive member rates, upgrades and rewarding stays worldwide.",
  ctaText: "Join now",
  ctaUrl: "#",
  imageSrc:
    "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=600&auto=format&fit=crop",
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
        jsonValue: {
          value: "Subject to availability for Elite Tier members.",
        },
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

const stripHtml = (html: string): string => {
  if (!html) return html;
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
};

export const Default = (props: CardKeyPointsProps): JSX.Element => {
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs font-sans">
        CardKeyPoints properties missing.
      </div>
    );
  }

  const { fields, params } = props;
  const datasourceFields = fields?.data?.datasource || {};

  const cssStyles = params?.CSSStyles || "";
  const isDark = params?.Theme?.toLowerCase() !== "light";

  const eyebrow =
    datasourceFields?.Eyebrow?.jsonValue?.value || FALLBACKS.eyebrow;
  const title = datasourceFields?.Title?.jsonValue?.value || FALLBACKS.title;
  const description =
    stripHtml(datasourceFields?.Description?.jsonValue?.value || "") ||
    FALLBACKS.description;
  const ctaLabel =
    datasourceFields?.CTA?.jsonValue?.value?.text || FALLBACKS.ctaText;
  const ctaHref =
    datasourceFields?.CTA?.jsonValue?.value?.href || FALLBACKS.ctaUrl;
  const imageSrc =
    datasourceFields?.Image?.jsonValue?.value?.src || FALLBACKS.imageSrc;
  const imageAlt =
    (datasourceFields?.Image?.jsonValue?.value?.alt as string) ||
    "Card Key Points";

  // Resolve keypoints with fallback list
  const rawKeypoints = datasourceFields?.Keypoints?.results || [];
  const keypointsList =
    rawKeypoints.length > 0 ? rawKeypoints : FALLBACKS.keypoints;

  const mappedKeypoints = keypointsList.map((item, index) => ({
    number: item?.Number?.jsonValue?.value || `0${index + 1}`,
    title: item?.Heading?.jsonValue?.value || "Keypoint Title",
    description: stripHtml(
      item?.Description?.jsonValue?.value || "Keypoint details go here.",
    ),
  }));

  const mappedColumns: CardKeyPointColumn[] = [
    {
      id: "col-1",
      type: "text",
      eyebrow,
      title,
      description,
    },
    {
      id: "col-2",
      type: "keypoints",
      keypoints: mappedKeypoints,
      buttonLabel: ctaLabel,
      buttonHref: ctaHref,
    },
    {
      id: "col-3",
      type: "image",
      imageSrc,
      imageAlt,
    },
  ];

  return (
    <UICardKeyPoints
      columns={mappedColumns}
      theme={isDark ? "dark" : "light"}
      className={cssStyles}
    />
  );
};
