import React from "react";
import { render, screen } from "@testing-library/react";
import { CarouselSpotlight } from "./CarouselSpotlight";
import type { CarouselSpotlightProps } from "./CarouselSpotlight.types";
import "./mockData";

const defaultProps: CarouselSpotlightProps = {
  layout: "spotlight",
  items: [
    {
      id: "1",
      title: "Phuket",
      imageUrl: "/phuket.jpg",
      subtitle: "Thailand",
      description: "Beautiful beaches",
    },
    {
      id: "2",
      title: "Bali",
      imageUrl: "/bali.jpg",
      subtitle: "Indonesia",
      description: "Cultural paradise",
    },
  ],
};

describe("CarouselSpotlight", () => {
  it("renders items", () => {
    render(<CarouselSpotlight {...defaultProps} />);
    expect(screen.getAllByText("Phuket").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Bali").length).toBeGreaterThanOrEqual(1);
  });

  it("renders empty state when no items", () => {
    const { container } = render(
      <CarouselSpotlight {...defaultProps} items={[]} />,
    );
    expect(container.querySelector('[role="region"]')).not.toBeInTheDocument();
  });

  it("renders section title", () => {
    render(
      <CarouselSpotlight
        {...defaultProps}
        sectionTitle="Featured Destinations"
      />,
    );
    expect(screen.getByText("Featured Destinations")).toBeInTheDocument();
  });

  it("renders eyebrow", () => {
    render(<CarouselSpotlight {...defaultProps} eyebrow="Discover" />);
    expect(screen.getByText("Discover")).toBeInTheDocument();
  });

  it("renders navigation buttons", () => {
    render(
      <CarouselSpotlight
        {...defaultProps}
        previousLabel="Previous item"
        nextLabel="Next item"
      />,
    );
    expect(screen.getByLabelText("Previous item")).toBeInTheDocument();
    expect(screen.getByLabelText("Next item")).toBeInTheDocument();
  });

  it("renders split layout", () => {
    render(
      <CarouselSpotlight
        layout="split"
        items={defaultProps.items}
        splitAriaLabel="Showcase"
      />,
    );
    expect(screen.getByText("Thailand")).toBeInTheDocument();
  });

  it("renders custom empty state text", () => {
    render(
      <CarouselSpotlight
        {...defaultProps}
        items={[]}
        emptyStateText="Nothing to show"
      />,
    );
    expect(screen.getByText("Nothing to show")).toBeInTheDocument();
  });
});
