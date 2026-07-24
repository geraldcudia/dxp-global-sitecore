import React from "react";
import { render, screen } from "@testing-library/react";
import { PropertyDetailContainer } from "./property-detail-container";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

describe("PropertyDetailContainer", () => {
  it("renders with default mock data", () => {
    render(<PropertyDetailContainer />);
    expect(screen.getAllByText(/rooms/i).length).toBeGreaterThanOrEqual(1);
  });

  it("renders rooms from default data", () => {
    render(<PropertyDetailContainer />);
    expect(screen.getByText("One Bedroom Luxury Oceanview Pool Villa")).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    const { container } = render(
      <PropertyDetailContainer className="custom-class" />
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
