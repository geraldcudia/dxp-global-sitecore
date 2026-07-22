import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
      <CarouselSpotlight {...defaultProps} items={[]} emptyStateText="No items" />,
    );
    expect(screen.getByText("No items")).toBeInTheDocument();
    expect(container.querySelector('[role="region"]')).not.toBeInTheDocument();
  });

  it("renders section title and eyebrow", () => {
    render(
      <CarouselSpotlight
        {...defaultProps}
        sectionTitle="Featured Destinations"
        eyebrow="Discover"
      />,
    );
    expect(screen.getByText("Featured Destinations")).toBeInTheDocument();
    expect(screen.getByText("Discover")).toBeInTheDocument();
  });

  it("renders section link", () => {
    render(
      <CarouselSpotlight
        {...defaultProps}
        sectionLink={{ label: "View All", href: "/destinations" }}
      />,
    );
    const link = screen.getByText("View All");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/destinations");
  });

  it("triggers onSlideChange and next/prev navigation click actions", async () => {
    const user = userEvent.setup();
    const onSlideChange = jest.fn();
    render(
      <CarouselSpotlight
        {...defaultProps}
        onSlideChange={onSlideChange}
        previousLabel="Prev"
        nextLabel="Next"
      />,
    );

    const nextBtn = screen.getByLabelText("Next");
    const prevBtn = screen.getByLabelText("Prev");

    // Click next
    await user.click(nextBtn);
    expect(onSlideChange).toHaveBeenCalledWith(1);

    // Click prev
    await user.click(prevBtn);
    expect(onSlideChange).toHaveBeenCalledWith(0);
  });

  it("handles left and right arrow key presses", () => {
    const { container } = render(<CarouselSpotlight {...defaultProps} />);
    const region = container.querySelector('[role="region"]');
    expect(region).toBeInTheDocument();

    fireEvent.keyDown(region!, { key: "ArrowRight" });
    fireEvent.keyDown(region!, { key: "ArrowLeft" });
  });

  it("supports clicking items and triggers onItemClick", async () => {
    const user = userEvent.setup();
    const onItemClick = jest.fn();
    render(<CarouselSpotlight {...defaultProps} onItemClick={onItemClick} />);

    // Click card (rendered with role group and name Phuket (current))
    const card = screen.getByRole("group", { name: /Phuket/i });
    await user.click(card);
    expect(onItemClick).toHaveBeenCalled();
  });

  it("renders alternative layouts: split and primary", () => {
    // Render split layout
    const { rerender } = render(
      <CarouselSpotlight
        layout="split"
        items={defaultProps.items}
        splitAriaLabel="Split showcase"
      />,
    );
    expect(screen.getByText("Thailand")).toBeInTheDocument();

    // Render primary layout
    rerender(
      <CarouselSpotlight
        layout="primary"
        items={defaultProps.items}
        backgroundImage={{ src: "/bg.jpg", alt: { value: "Background" } }}
      />,
    );
    // Phuket is rendered as the image alt text in PrimaryLayout
    expect(screen.getAllByAltText("Phuket")[0]).toBeInTheDocument();
  });
});
