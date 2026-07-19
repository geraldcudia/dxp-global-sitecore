import React from "react";
import { cn } from "../../../lib/utils";
import type { ProgressBarProps } from "./ProgressBar.types";

export function ProgressBar({
  currentValue,
  minValue,
  maxValue,
  trackClassName,
  fillClassName,
  markerClassName,
  showMarker,
  markers,
  className,
}: ProgressBarProps) {
  const range = maxValue - minValue;
  const percent =
    range > 0
      ? Math.min(Math.max(((currentValue - minValue) / range) * 100, 0), 100)
      : 100;

  return (
    <div
      className={cn(
        "relative h-1 w-full bg-white/40",
        trackClassName,
        className,
      )}
    >
      <div
        className={cn("absolute inset-y-0 left-0 bg-white", fillClassName)}
        style={{ width: `${percent}%` }}
      />

      {showMarker && (
        <div
          className={cn(
            "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full border border-white bg-white",
            markerClassName,
          )}
          style={{ left: `${percent}%` }}
        />
      )}

      {markers?.map((marker) => {
        const markerPercent =
          range > 0
            ? Math.min(
                Math.max(((marker - minValue) / range) * 100, 0),
                100,
              )
            : 0;
        const isFilled = currentValue >= marker;

        return (
          <div
            key={marker}
            className={cn(
              "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full border border-white",
              isFilled ? "bg-white" : "bg-transparent",
              markerClassName,
            )}
            style={{ left: `${markerPercent}%` }}
          />
        );
      })}
    </div>
  );
}
