"use client";

import { useState, useCallback, useMemo } from "react";

type UseCarouselNavigationOptions = {
  totalItems: number;
  initialIndex?: number;
  loop?: boolean;
};

export function useCarouselNavigation({
  totalItems,
  initialIndex = 0,
  loop = false,
}: UseCarouselNavigationOptions) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev >= totalItems - 1) {
        return loop ? 0 : prev;
      }
      return prev + 1;
    });
  }, [totalItems, loop]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return loop ? totalItems - 1 : prev;
      }
      return prev - 1;
    });
  }, [totalItems, loop]);

  const isFirst = currentIndex <= 0;
  const isLast = currentIndex >= totalItems - 1;

  const total = totalItems;

  return useMemo(
    () => ({
      currentIndex,
      setCurrentIndex,
      goToNext,
      goToPrev,
      isFirst,
      isLast,
      total,
    }),
    [currentIndex, setCurrentIndex, goToNext, goToPrev, isFirst, isLast, total],
  );
}
