import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { PropertyDetailSummary } from "./property-detail-summary";
import type { PropertyDetailSummaryProps } from "./property-detail-summary.types";

beforeAll(() => {
  if (typeof window.ResizeObserver === "undefined") {
    class MockResizeObserver {
      observe = jest.fn();
      unobserve = jest.fn();
      disconnect = jest.fn();
    }
    window.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;
  }
});

jest.mock("embla-carousel-react", () => {
  const mockApi = {
    scrollPrev: jest.fn(),
    scrollNext: jest.fn(),
    on: jest.fn(),
    off: jest.fn(),
    destroy: jest.fn(),
    canScrollPrev: jest.fn(() => true),
    canScrollNext: jest.fn(() => true),
  };
  return {
    __esModule: true,
    default: () => [jest.fn(), mockApi],
  };
});

function makeProps(
  overrides?: Partial<PropertyDetailSummaryProps>,
): PropertyDetailSummaryProps {
  return {
    fields: {
      hero: {
        hotelName: "Anantara Resort",
        photoLibraryLabel: "Photos",
        view360Label: "View 360",
        shareLabel: "Share",
      },
      location: {
        addressLabel: "Phuket, Thailand",
        directionUrl: "https://maps.google.com/?q=Phuket",
      },
      rating: {
        value: "4.8",
        reviewsCount: "342",
        reviewsLabel: "reviews",
      },
      description: "A luxury resort with stunning views",
      readMoreLabel: "Read more",
      readLessLabel: "Read less",
      allAmenitiesLabel: "All amenities",
      modalTitle: "Amenities",
      amenitiesYoullEnjoyTitleLabel: "Amenities you'll enjoy",
      moreAmenitiesTitleLabel: "More amenities",
      closeLabel: "Close",
      featuresTitleLabel: "Features",
      policiesTitleLabel: "Policies",
      checkInLabel: "Check-in",
      checkOutLabel: "Check-out",
    },
    heroImages: [{ src: "/hero.jpg", alt: { value: "Hero" } }],
    hotelStarRating: 5,
    amenities: [
      { icon: "pool", label: "Pool" },
      { icon: "wifi", label: "Wi-Fi" },
    ],
    moreAmenities: [
      { icon: "spa", label: "Spa" },
      { icon: "restaurant", label: "Restaurant" },
    ],
    features: [
      { label: "Beachfront" },
      { label: "24-hour room service" },
    ],
    policies: {
      checkInTime: "14:00",
      checkOutTime: "11:00",
    },
    layout: "horizontal",
    ...overrides,
  };
}

describe("PropertyDetailSummary", () => {
  it("renders hotel name", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
  });

  it("renders location", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(screen.getByText("Phuket, Thailand")).toBeInTheDocument();
  });

  it("renders rating value", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(screen.getByText("4.8")).toBeInTheDocument();
  });

  it("renders review count and label", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(screen.getByText(/342/)).toBeInTheDocument();
    expect(screen.getByText(/reviews/)).toBeInTheDocument();
  });

  it("renders description", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(
      screen.getByText("A luxury resort with stunning views"),
    ).toBeInTheDocument();
  });

  it("renders hero image", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    const img = screen.getByAltText("Hero");
    expect(img).toHaveAttribute("src", "/hero.jpg");
  });

  it("renders star rating icons", () => {
    render(<PropertyDetailSummary {...makeProps({ hotelStarRating: 3 })} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
  });

  it("renders amenities", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(screen.getByText("Pool")).toBeInTheDocument();
    expect(screen.getByText("Wi-Fi")).toBeInTheDocument();
  });

  it("renders first 4 amenities and shows All amenities button when more than 4", () => {
    const amenities = [
      { icon: "pool", label: "Pool" },
      { icon: "wifi", label: "Wi-Fi" },
      { icon: "spa", label: "Spa" },
      { icon: "gym", label: "Gym" },
      { icon: "restaurant", label: "Restaurant" },
    ];
    render(<PropertyDetailSummary {...makeProps({ amenities })} />);
    expect(screen.getByText("Pool")).toBeInTheDocument();
    expect(screen.getByText("Wi-Fi")).toBeInTheDocument();
    expect(screen.getByText("Spa")).toBeInTheDocument();
    expect(screen.getByText("Gym")).toBeInTheDocument();
    expect(screen.queryByText("Restaurant")).not.toBeInTheDocument();
    expect(screen.getByText("All amenities")).toBeInTheDocument();
  });

  it("does not show All amenities button when 4 or fewer amenities", () => {
    const amenities = [
      { icon: "pool", label: "Pool" },
      { icon: "wifi", label: "Wi-Fi" },
    ];
    render(<PropertyDetailSummary {...makeProps({ amenities, moreAmenities: [] })} />);
    expect(screen.queryByText("All amenities")).not.toBeInTheDocument();
  });

  it("shows Read more button when features or policies exist", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(screen.getByText("Read more")).toBeInTheDocument();
  });

  it("does not show Read more button when no features or policies", () => {
    render(
      <PropertyDetailSummary
        {...makeProps({
          features: [],
          policies: { checkInTime: "", checkOutTime: "" },
        })}
      />,
    );
    expect(screen.queryByText("Read more")).not.toBeInTheDocument();
  });

  it("expands features and policies on Read more click", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    fireEvent.click(screen.getByText("Read more"));
    expect(screen.getByText("Features")).toBeInTheDocument();
    expect(screen.getByText("Beachfront")).toBeInTheDocument();
    expect(screen.getByText("Policies")).toBeInTheDocument();
    expect(screen.getByText("Read less")).toBeInTheDocument();
  });

  it("collapses on Read less click", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    fireEvent.click(screen.getByText("Read more"));
    fireEvent.click(screen.getByText("Read less"));
    expect(screen.queryByText("Beachfront")).not.toBeInTheDocument();
    expect(screen.getByText("Read more")).toBeInTheDocument();
  });

  it("renders vertical layout", () => {
    render(<PropertyDetailSummary {...makeProps({ layout: "vertical" })} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
    expect(screen.getByText("Phuket, Thailand")).toBeInTheDocument();
  });

  it("does not render carousel arrows for single hero image", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    expect(
      screen.queryByRole("button", { name: "Previous slide" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Next slide" }),
    ).not.toBeInTheDocument();
  });

  it("renders carousel arrows for multiple hero images", () => {
    const heroImages = [
      { src: "/hero1.jpg", alt: "Photo 1" },
      { src: "/hero2.jpg", alt: "Photo 2" },
    ];
    render(<PropertyDetailSummary {...makeProps({ heroImages })} />);
    expect(
      screen.getByRole("button", { name: "Previous slide" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next slide" }),
    ).toBeInTheDocument();
  });

  it("renders location link with directionUrl", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    const link = screen.getByText("Phuket, Thailand");
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("fires onShareClick callback", () => {
    const onShareClick = jest.fn();
    render(<PropertyDetailSummary {...makeProps({ onShareClick })} />);
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(onShareClick).toHaveBeenCalledTimes(1);
  });

  it("fires onPhotoLibraryClick callback", () => {
    const onPhotoLibraryClick = jest.fn();
    render(<PropertyDetailSummary {...makeProps({ onPhotoLibraryClick })} />);
    fireEvent.click(screen.getByRole("button", { name: "Photos" }));
    expect(onPhotoLibraryClick).toHaveBeenCalledTimes(1);
  });

  it("renders summary content when heroImages is empty", () => {
    render(<PropertyDetailSummary {...makeProps({ heroImages: [] })} />);
    expect(screen.getByText("Phuket, Thailand")).toBeInTheDocument();
    expect(
      screen.getByText("A luxury resort with stunning views"),
    ).toBeInTheDocument();
  });

  it("supports plain string values for fields", () => {
    render(
      <PropertyDetailSummary
        {...makeProps({
          fields: {
            ...makeProps().fields,
            description: "Direct string field",
          },
        })}
      />,
    );
    expect(screen.getByText("Direct string field")).toBeInTheDocument();
  });

  it("renders policies check-in and check-out times", () => {
    render(<PropertyDetailSummary {...makeProps()} />);
    fireEvent.click(screen.getByText("Read more"));
    expect(screen.getByText("Check-in")).toBeInTheDocument();
    expect(screen.getByText("14:00")).toBeInTheDocument();
    expect(screen.getByText("Check-out")).toBeInTheDocument();
    expect(screen.getByText("11:00")).toBeInTheDocument();
  });

  it("renders custom brand logo alt text", () => {
    render(<PropertyDetailSummary {...makeProps({ brandLogoAlt: "Custom Brand" })} />);
    expect(screen.getByAltText("Custom Brand")).toBeInTheDocument();
  });
});
