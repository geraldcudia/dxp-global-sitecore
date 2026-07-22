import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PropertyCard } from "./property-card";

const defaultProps = {
  title: "Anantara Resort",
  rating: 4.8,
  reviewCount: 342,
  stars: 5,
  location: "Phuket, Thailand",
  images: ["/hotel1.jpg", "/hotel2.jpg"],
  currency: "THB",
  pricePerNight: 5000,
};

describe("PropertyCard", () => {
  it("renders property title", () => {
    render(<PropertyCard {...defaultProps} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
  });

  it("renders location", () => {
    render(<PropertyCard {...defaultProps} />);
    expect(screen.getByText("Phuket, Thailand")).toBeInTheDocument();
  });

  it("renders rating", () => {
    render(<PropertyCard {...defaultProps} />);
    expect(screen.getAllByText("4.8/5").length).toBeGreaterThanOrEqual(1);
  });

  it("renders price", () => {
    render(<PropertyCard {...defaultProps} />);
    expect(screen.getByText("5,000")).toBeInTheDocument();
  });

  it("renders default labels", () => {
    render(<PropertyCard {...defaultProps} />);
    expect(screen.getByText("From")).toBeInTheDocument();
    expect(screen.getByText(/night/)).toBeInTheDocument();
  });

  it("renders custom labels", () => {
    render(
      <PropertyCard
        {...defaultProps}
        ratesFromLabel="Starting at"
        perNightLabel="/ day"
        bookingLabel="Book Now"
      />
    );
    expect(screen.getByText("Starting at")).toBeInTheDocument();
    expect(screen.getByText(/day/)).toBeInTheDocument();
  });

  it("renders first image", () => {
    render(<PropertyCard {...defaultProps} />);
    const img = screen.getByAltText("Anantara Resort view");
    expect(img).toHaveAttribute("src", "/hotel1.jpg");
  });

  it("renders recommended tag by default", () => {
    render(<PropertyCard {...defaultProps} />);
    expect(screen.getByText("Recommended for you")).toBeInTheDocument();
  });

  it("hides recommended tag when isRecommended is false", () => {
    render(<PropertyCard {...defaultProps} isRecommended={false} />);
    expect(screen.queryByText("Recommended for you")).not.toBeInTheDocument();
  });

  it("renders tags", () => {
    render(<PropertyCard {...defaultProps} tags={["Beachfront", "Pool"]} />);
    expect(screen.getByText("Beachfront")).toBeInTheDocument();
    expect(screen.getByText("Pool")).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(<PropertyCard {...defaultProps} onClick={onClick} />);
    await user.click(screen.getByText("Anantara Resort"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
