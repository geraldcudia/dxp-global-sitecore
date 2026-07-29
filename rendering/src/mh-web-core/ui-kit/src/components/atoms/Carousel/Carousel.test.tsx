import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Carousel } from "./Carousel";
import type { CarouselProps } from "./Carousel.types";
import "./mockData";

let emblaCallbacks: Record<string, ((...args: unknown[]) => void)[]> = {};
let mockContainerElement = document.createElement("div");

const mockEmblaApi = {
  scrollPrev: jest.fn(),
  scrollNext: jest.fn(),
  canScrollPrev: jest.fn(() => true),
  canScrollNext: jest.fn(() => true),
  on: jest.fn((event, cb) => {
    if (!emblaCallbacks[event]) {
      emblaCallbacks[event] = [];
    }
    emblaCallbacks[event].push(cb);
  }),
  off: jest.fn((event, cb) => {
    if (emblaCallbacks[event]) {
      emblaCallbacks[event] = emblaCallbacks[event].filter((f) => f !== cb);
    }
  }),
  containerNode: jest.fn(() => mockContainerElement),
  selectedScrollSnap: jest.fn(() => 0),
  scrollTo: jest.fn(),
};

jest.mock("embla-carousel-react", () => {
  return jest.fn(() => [jest.fn(), mockEmblaApi]);
});

const triggerEmblaEvent = (event: string) => {
  if (emblaCallbacks[event]) {
    emblaCallbacks[event].forEach((cb) => cb(mockEmblaApi));
  }
};

const defaultProps: CarouselProps = {
  variant: "primary",
  title: "Discover Destinations",
  items: [
    {
      id: "1",
      title: "Phuket",
      imageUrl: "/phuket.jpg",
    },
    {
      id: "2",
      title: "Bali",
      imageUrl: "/bali.jpg",
    },
  ],
};

describe("Carousel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    emblaCallbacks = {};
    mockContainerElement = document.createElement("div");
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders title, eyebrow and items", () => {
    render(<Carousel {...defaultProps} eyebrow="Explore" />);
    expect(screen.getByText("Discover Destinations")).toBeInTheDocument();
    expect(screen.getByText("Explore")).toBeInTheDocument();
    expect(screen.getByText("Phuket")).toBeInTheDocument();
    expect(screen.getByText("Bali")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    render(<Carousel {...defaultProps} items={[]} emptyStateText="Nothing" />);
    expect(screen.getByText("Nothing")).toBeInTheDocument();
  });

  it("triggers onSlideChange when Embla emits select event", () => {
    const onSlideChange = jest.fn();
    mockEmblaApi.selectedScrollSnap.mockReturnValue(1);
    
    render(<Carousel {...defaultProps} onSlideChange={onSlideChange} />);
    
    act(() => {
      triggerEmblaEvent("select");
    });
    
    expect(onSlideChange).toHaveBeenCalledWith(1);
  });

  it("handles left and right arrow key presses", () => {
    const { container } = render(<Carousel {...defaultProps} sliderMode="arrows" />);
    
    const wrapper = container.querySelector(".scrollbar-hide");
    expect(wrapper).toBeInTheDocument();

    fireEvent.keyDown(wrapper!, { key: "ArrowRight" });
    expect(mockEmblaApi.scrollNext).toHaveBeenCalled();

    fireEvent.keyDown(wrapper!, { key: "ArrowLeft" });
    expect(mockEmblaApi.scrollPrev).toHaveBeenCalled();
  });

  it("supports clicking items and pressing Enter/Space key on items", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    const onItemClick = jest.fn();
    render(<Carousel {...defaultProps} onItemClick={onItemClick} />);

    // Click item 1
    const phuketItem = screen.getByText("Phuket").closest("[role='button']");
    expect(phuketItem).toBeInTheDocument();
    await user.click(phuketItem!);
    expect(onItemClick).toHaveBeenLastCalledWith(defaultProps.items[0], 0);

    // KeyDown Enter
    fireEvent.keyDown(phuketItem!, { key: "Enter" });
    expect(onItemClick).toHaveBeenLastCalledWith(defaultProps.items[0], 0);

    // KeyDown Space
    fireEvent.keyDown(phuketItem!, { key: " " });
    expect(onItemClick).toHaveBeenLastCalledWith(defaultProps.items[0], 0);
  });

  it("handles autoplay logic and visibility observation", () => {
    let observerCallback: (entries: { isIntersecting: boolean }[]) => void = () => {};
    global.IntersectionObserver = jest.fn().mockImplementation((cb) => {
      observerCallback = cb;
      return {
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
        takeRecords: jest.fn(),
      };
    }) as unknown as typeof global.IntersectionObserver;

    render(
      <Carousel
        {...defaultProps}
        variant="secondary"
        sliderMode="autoplay"
        autoplayInterval={1000}
      />
    );

    // Make visible via IntersectionObserver
    act(() => {
      observerCallback([{ isIntersecting: true }]);
    });

    // Advance timer to trigger scrollNext
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(mockEmblaApi.scrollNext).toHaveBeenCalled();
  });

  it("handles autoplay pause/resume on pointer and focus events", () => {
    render(
      <Carousel
        {...defaultProps}
        sliderMode="autoplay"
        autoplayInterval={1000}
      />
    );

    // Dispatch pointerenter event on container element to pause autoplay
    fireEvent.pointerEnter(mockContainerElement);
    
    // Dispatch pointerleave event to resume autoplay
    fireEvent.pointerLeave(mockContainerElement);

    // Dispatch focusin event
    fireEvent.focusIn(mockContainerElement);

    // Dispatch focusout event
    fireEvent.focusOut(mockContainerElement);
  });

  it("renders alternative variants", () => {
    render(<Carousel {...defaultProps} variant="tertiary" />);
    expect(screen.getByText("Phuket")).toBeInTheDocument();
  });
});
