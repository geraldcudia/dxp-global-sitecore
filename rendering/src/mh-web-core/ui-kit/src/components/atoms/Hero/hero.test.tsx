import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Hero } from "./hero";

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
      scrollSnaps: jest.fn(() => [0, 1]),
      scrollProgress: jest.fn(() => 0),
      slideNodes: jest.fn(() => []),
      internalEngine: jest.fn(() => ({
        slideRegistry: [[0], [1]],
        scrollBody: { targetLocation: () => 0, location: () => 0, direction: () => 0 },
      })),
    },
  ]);
});

describe("Hero", () => {
  const singleItem = [
    {
      image: { src: "/hero.jpg", alt: "Hero Image" },
      title: "Welcome to Paradise",
      subtitle: "Experience luxury",
    },
  ];

  it("renders nothing when items is empty", () => {
    const { container } = render(<Hero items={[]} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders nothing when items is undefined", () => {
    const { container } = render(<Hero />);
    expect(container.innerHTML).toBe("");
  });

  it("renders single hero item with image", () => {
    render(<Hero items={singleItem} />);
    expect(screen.getByText("Welcome to Paradise")).toBeInTheDocument();
    expect(screen.getByText("Experience luxury")).toBeInTheDocument();
    expect(screen.getByAltText("Hero Image")).toHaveAttribute("src", "/hero.jpg");
  });

  it("renders title and subtitle", () => {
    render(<Hero items={singleItem} />);
    expect(screen.getByText("Welcome to Paradise")).toBeInTheDocument();
    expect(screen.getByText("Experience luxury")).toBeInTheDocument();
  });

  it("renders primary and secondary CTA", () => {
    const items = [
      {
        ...singleItem[0],
        primaryCTA: <button>Book Now</button>,
        secondaryCTA: <button>Learn More</button>,
      },
    ];
    render(<Hero items={items} />);
    expect(screen.getByRole("button", { name: "Book Now" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Learn More" })).toBeInTheDocument();
  });

  it("renders video when mediaType is video", () => {
    const items = [
      {
        mediaType: "video",
        video: { src: "/video.mp4" },
        title: "Video Hero",
      },
    ];
    render(<Hero items={items} />);
    const video = document.querySelector("video");
    expect(video).toHaveAttribute("src", "/video.mp4");
  });

  it("renders children when provided", () => {
    render(
      <Hero items={singleItem}>
        <div data-testid="custom-child">Custom Content</div>
      </Hero>
    );
    expect(screen.getByTestId("custom-child")).toBeInTheDocument();
  });

  it("renders navigation arrows for multiple items", () => {
    const items = [
      { image: { src: "/1.jpg", alt: "1" }, title: "Slide 1" },
      { image: { src: "/2.jpg", alt: "2" }, title: "Slide 2" },
    ];
    render(<Hero items={items} />);
    expect(screen.getByLabelText("Previous slide")).toBeInTheDocument();
    expect(screen.getByLabelText("Next slide")).toBeInTheDocument();
  });
});
