import React from "react";
import { render, screen } from "@testing-library/react";
import { Carousel } from "./Carousel";
import type { CarouselProps } from "./Carousel.types";
import "./mockData";

jest.mock("embla-carousel-react", () => {
  return jest.fn(() => [
    jest.fn(),
    {
      scrollPrev: jest.fn(),
      scrollNext: jest.fn(),
      canScrollPrev: jest.fn(() => false),
      canScrollNext: jest.fn(() => true),
      on: jest.fn(),
      off: jest.fn(),
      containerNode: jest.fn(() => null),
      selectedScrollSnap: jest.fn(() => 0),
      scrollTo: jest.fn(),
    },
  ]);
});

const defaultProps: CarouselProps = {
  variant: "destination-showcase",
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
  it("renders title", () => {
    render(<Carousel {...defaultProps} />);
    expect(screen.getByText("Discover Destinations")).toBeInTheDocument();
  });

  it("renders items", () => {
    render(<Carousel {...defaultProps} />);
    expect(screen.getByText("Phuket")).toBeInTheDocument();
    expect(screen.getByText("Bali")).toBeInTheDocument();
  });

  it("renders empty state when no items", () => {
    render(<Carousel {...defaultProps} items={[]} />);
    expect(screen.getByText("No items to display.")).toBeInTheDocument();
  });

  it("renders custom empty state text", () => {
    render(
      <Carousel {...defaultProps} items={[]} emptyStateText="Nothing here" />
    );
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });

  it("renders eyebrow when provided", () => {
    render(<Carousel {...defaultProps} eyebrow="Explore" />);
    expect(screen.getByText("Explore")).toBeInTheDocument();
  });

  it("renders navigation arrows in arrows mode", () => {
    render(<Carousel {...defaultProps} sliderMode="arrows" />);
    expect(screen.getByLabelText("Previous items")).toBeInTheDocument();
    expect(screen.getByLabelText("Next items")).toBeInTheDocument();
  });

  it("renders item images", () => {
    render(<Carousel {...defaultProps} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(2);
  });
});
