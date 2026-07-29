/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */
"use client";

import * as React from "react";
import { cn } from "../../../lib/utils";

export type KeypointItem = {
  /** The large display number label, e.g. "01" */
  number: string;
  /** The bold, uppercase title of the keypoint, e.g. "EXTRA 10% OFF" */
  title: string;
  /** The standard body description explaining the point */
  description: string;
};

export type CardKeyPointColumn = {
  /** Unique key for React rendering loop, e.g. "col-1" */
  id: string;
  /** The functional layout type of the column: 'text' (default campaign header), 'keypoints' (numbered list), or 'image' (media box) */
  type: "text" | "keypoints" | "image";

  // ─── Text Column Fields ───────────────────────────────────────────────────
  /** Small uppercase eyebrow tag rendered above the main heading (Only for 'text' column) */
  eyebrow?: string;
  /** High-impact display title rendered in large condensed Manuka (Only for 'text' column) */
  title?: string;
  /** Medium body description text block (Only for 'text' column) */
  description?: string;

  // ─── Keypoints Column Fields ──────────────────────────────────────────────
  /** Array of up to 3 numbered benefits items (Only for 'keypoints' column) */
  keypoints?: KeypointItem[];
  /** Optional solid button label (Only for 'keypoints' column) */
  buttonLabel?: string;
  /** Optional target URL or href for solid button (Only for 'keypoints' column) */
  buttonHref?: string;

  // ─── Image Column Fields ──────────────────────────────────────────────────
  /** Source URL of the portrait campaign image (Only for 'image' column). If empty or omitted, no image tag is rendered */
  imageSrc?: string;
  /** Alternative descriptive text for image accessibility */
  imageAlt?: string;
};

export type CardKeyPointsProps = {
  columns: CardKeyPointColumn[];
  /** Theme variant: 'dark' (navy blue background with white text) or 'light' (white background with navy text). Defaults to 'dark' */
  theme?: "dark" | "light";
  className?: string;
};

export const CardKeyPoints = React.memo(function CardKeyPoints({
  columns = [],
  theme = "dark",
  className,
}: CardKeyPointsProps) {
  if (!columns || columns.length === 0) {
    return null;
  }

  // Find the text column (Col 1), keypoints column (Col 2), and image column (Col 3) dynamically
  const textCol = columns.find((c) => colType(c) === "text");
  const keypointsCol = columns.find((c) => colType(c) === "keypoints");
  const imageCol = columns.find((c) => colType(c) === "image");

  function colType(col: CardKeyPointColumn) {
    return col.type;
  }

  const isDark = theme === "dark";

  // Theme-based class maps
  const bgClass = isDark ? "bg-[#13213c]" : "bg-white";
  const textPrimaryClass = isDark ? "text-white" : "text-[#13213c]";
  const textMutedClass = isDark ? "text-white/80" : "text-[#13213c]";

  // High-contrast Outlined Button theme classes
  const outlineButtonThemeClass = isDark
    ? "border-white text-white hover:bg-white hover:text-[#13213c]"
    : "border-[#13213c] text-[#13213c] hover:bg-[#13213c] hover:text-white";

  // Sized Outlined Button Layout Classes (1-to-1 match with Figma Design Tokens!)
  const outlineButtonLayoutClass =
    "h-[48px] min-w-[150px] py-[12px] px-[20px] rounded-[8px] flex flex-col justify-center items-center gap-[8px] border border-solid font-sans text-[16px] font-medium tracking-[1.6px] uppercase transition-colors duration-200 shrink-0";

  return (
    <div
      className={cn(
        "w-full transition-colors duration-200",
        bgClass,
        className,
      )}
    >
      <div className="w-full max-w-[1440px] h-auto lg:h-[715px] mx-auto px-[16px] md:px-[48px] py-[40px] md:py-[64px] flex flex-col md:flex-row items-stretch md:items-center justify-center gap-[12px]">
        {/* Card Body Wrapper (Wraps Column 1 and Column 2 on desktop) */}
        <div className="w-full max-w-[892px] h-auto md:h-[554px] flex flex-col md:flex-row items-stretch gap-[12px]">
          {/* Column 1: Text Block (Header) (width: 440px, items-start, gap: 32px) */}
          {textCol &&
            (() => {
              const hasEyebrow =
                typeof textCol.eyebrow === "string" &&
                textCol.eyebrow.trim().length > 0;
              const hasTitle =
                typeof textCol.title === "string" &&
                textCol.title.trim().length > 0;
              const hasDescription =
                typeof textCol.description === "string" &&
                textCol.description.trim().length > 0;

              return (
                <div
                  key={textCol.id}
                  className="w-full md:w-[440px] flex flex-col items-start justify-start text-left p-6 md:p-[24px] gap-[24px] md:gap-[32px] shrink-0 self-stretch"
                >
                  <div className="flex flex-col items-start justify-center gap-[8px] w-full">
                    {hasEyebrow && (
                      <span
                        className={cn(
                          "font-sans text-[16px] leading-[24px] md:text-[22px] md:leading-[30px] font-medium tracking-[1.6px] md:tracking-[2.2px] uppercase text-left",
                          textPrimaryClass,
                        )}
                      >
                        {textCol.eyebrow}
                      </span>
                    )}
                    {hasTitle && (
                      <h3
                        className={cn(
                          "font-display text-[54px] leading-[48px] md:text-[96px] md:leading-[86px] font-semibold uppercase break-words whitespace-pre-line text-left w-full",
                          textPrimaryClass,
                        )}
                      >
                        {textCol.title}
                      </h3>
                    )}
                  </div>

                  {hasDescription && (
                    <p
                      className={cn(
                        "font-sans text-[16px] leading-[24px] font-medium w-full max-w-full text-left",
                        textMutedClass,
                      )}
                    >
                      {textCol.description}
                    </p>
                  )}
                </div>
              );
            })()}

          {/* Column 2: Keypoints (width: 440px, items-start, gap: 40px) */}
          {keypointsCol &&
            (() => {
              const hasList =
                keypointsCol.keypoints && keypointsCol.keypoints.length > 0;
              const hasButton =
                typeof keypointsCol.buttonLabel === "string" &&
                keypointsCol.buttonLabel.trim().length > 0 &&
                typeof keypointsCol.buttonHref === "string" &&
                keypointsCol.buttonHref.trim().length > 0;

              return (
                <div
                  key={keypointsCol.id}
                  className="w-full max-w-[440px] flex flex-col items-start justify-start p-6 md:p-[24px] gap-[24px] md:gap-[40px] self-stretch"
                >
                  {hasList && (
                    <div className="flex flex-col w-full gap-[24px] md:gap-[32px]">
                      {keypointsCol.keypoints?.map((kp, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col gap-2 md:gap-3 w-full text-left"
                        >
                          <span
                            className={cn(
                              "font-display text-[30px] leading-[27px] md:text-[54px] md:leading-[48px] font-semibold",
                              textPrimaryClass,
                            )}
                          >
                            {kp.number}
                          </span>
                          <div className="flex flex-col gap-1 w-full">
                            <h4
                              className={cn(
                                "font-sans text-[16px] leading-[24px] md:text-[22px] md:leading-[30px] font-semibold tracking-[1.6px] md:tracking-[2.2px] uppercase",
                                textPrimaryClass,
                              )}
                            >
                              {kp.title}
                            </h4>
                            <p
                              className={cn(
                                "font-sans text-[16px] leading-[24px] font-normal w-full",
                                textMutedClass,
                              )}
                            >
                              {kp.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {hasButton && (
                    <a
                      href={keypointsCol.buttonHref}
                      className={cn(
                        outlineButtonLayoutClass,
                        outlineButtonThemeClass,
                      )}
                    >
                      {keypointsCol.buttonLabel}
                    </a>
                  )}
                </div>
              );
            })()}
        </div>

        {/* Column 3: Image Column (outside Card Body, width: 440px, height: 587px/458px, flex-shrink: 0, overflow: hidden layout) */}
        {imageCol &&
          (() => {
            const hasImage =
              typeof imageCol.imageSrc === "string" &&
              imageCol.imageSrc.trim().length > 0;
            if (!hasImage) {
              return (
                <div
                  key={imageCol.id}
                  className="hidden md:block w-full max-w-[440px] h-[587px]"
                />
              );
            }

            return (
              <div
                key={imageCol.id}
                className="w-full max-w-[440px] h-[458px] md:h-[587px] bg-[#e2daca] relative overflow-hidden rounded-[8px] shrink-0 flex flex-col justify-center items-center"
              >
                <img
                  src={imageCol.imageSrc}
                  alt={imageCol.imageAlt || ""}
                  className="absolute inset-0 size-full object-cover rounded-none transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            );
          })()}
      </div>
    </div>
  );
});

CardKeyPoints.displayName = "CardKeyPoints";
export default CardKeyPoints;
