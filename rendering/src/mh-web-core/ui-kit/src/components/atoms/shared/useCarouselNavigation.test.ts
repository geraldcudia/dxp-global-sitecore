import { renderHook, act } from "@testing-library/react";
import { useCarouselNavigation } from "./useCarouselNavigation";

describe("useCarouselNavigation", () => {
  it("initializes with default options", () => {
    const { result } = renderHook(() =>
      useCarouselNavigation({ totalItems: 3 })
    );

    expect(result.current.currentIndex).toBe(0);
    expect(result.current.isFirst).toBe(true);
    expect(result.current.isLast).toBe(false);
    expect(result.current.total).toBe(3);
  });

  it("navigates forward and backward without loop", () => {
    const { result } = renderHook(() =>
      useCarouselNavigation({ totalItems: 3 })
    );

    // Go to index 1
    act(() => {
      result.current.goToNext();
    });
    expect(result.current.currentIndex).toBe(1);
    expect(result.current.isFirst).toBe(false);
    expect(result.current.isLast).toBe(false);

    // Go to index 2 (last)
    act(() => {
      result.current.goToNext();
    });
    expect(result.current.currentIndex).toBe(2);
    expect(result.current.isFirst).toBe(false);
    expect(result.current.isLast).toBe(true);

    // Try going beyond last index
    act(() => {
      result.current.goToNext();
    });
    expect(result.current.currentIndex).toBe(2); // stays at 2

    // Go backward
    act(() => {
      result.current.goToPrev();
    });
    expect(result.current.currentIndex).toBe(1);

    // Go backward to first
    act(() => {
      result.current.goToPrev();
    });
    expect(result.current.currentIndex).toBe(0);

    // Try going below first index
    act(() => {
      result.current.goToPrev();
    });
    expect(result.current.currentIndex).toBe(0); // stays at 0
  });

  it("loops navigation when loop option is true", () => {
    const { result } = renderHook(() =>
      useCarouselNavigation({ totalItems: 3, loop: true })
    );

    // From 0, go backward with loop (should go to 2)
    act(() => {
      result.current.goToPrev();
    });
    expect(result.current.currentIndex).toBe(2);

    // From 2, go forward with loop (should go to 0)
    act(() => {
      result.current.goToNext();
    });
    expect(result.current.currentIndex).toBe(0);
  });
});
