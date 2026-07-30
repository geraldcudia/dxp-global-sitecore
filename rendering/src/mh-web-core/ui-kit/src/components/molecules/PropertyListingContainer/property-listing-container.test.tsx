import React from "react";
import { render, screen } from "@testing-library/react";
import { PropertyListingContainer } from "./property-listing-container";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

jest.mock("../../atoms/Maps/maps", () => ({
  Maps: ({ center }: { center: { lat: number; lng: number } }) => (
    <div
      data-testid="maps-mock"
      data-center-lat={center.lat}
      data-center-lng={center.lng}
    >
      Maps
    </div>
  ),
}));

describe("PropertyListingContainer", () => {
  const defaultProperties = [
    {
      id: "1",
      searchId: "search-1",
      title: "Anantara Resort",
      rating: 4.8,
      reviewCount: 342,
      location: {
        address: { fullAddress: "Phuket" },
        coordinates: { latitude: 7.8804, longitude: 98.3922 },
      },
      images: ["/hotel1.jpg"],
      currency: "THB",
      pricePerNight: 5000,
    },
    {
      id: "2",
      searchId: "search-2",
      title: "Avani Hotel",
      rating: 4.5,
      reviewCount: 200,
      location: {
        address: { fullAddress: "Bangkok" },
        coordinates: { latitude: 13.7563, longitude: 100.5018 },
      },
      images: ["/hotel2.jpg"],
      currency: "THB",
      pricePerNight: 3000,
    },
  ];

  it("renders property cards", () => {
    render(<PropertyListingContainer properties={defaultProperties} />);
    expect(screen.getByText("Anantara Resort")).toBeInTheDocument();
    expect(screen.getByText("Avani Hotel")).toBeInTheDocument();
  });

  it("renders empty state when no properties", () => {
    render(<PropertyListingContainer properties={[]} />);
    expect(screen.getByText(/no properties/i)).toBeInTheDocument();
  });

  it("renders view mode toggle", () => {
    render(<PropertyListingContainer properties={defaultProperties} />);
    const listElements = screen.getAllByText("list");
    const mapElements = screen.getAllByText("map");
    expect(listElements.length).toBeGreaterThanOrEqual(1);
    expect(mapElements.length).toBeGreaterThanOrEqual(1);
  });

  it("renders filter button", () => {
    render(<PropertyListingContainer properties={defaultProperties} />);
    expect(screen.getByText("Filters")).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    const { container } = render(
      <PropertyListingContainer
        properties={defaultProperties}
        className="custom-class"
      />
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("uses the first property with coordinates as the map center", () => {
    render(
      <PropertyListingContainer
        properties={defaultProperties}
        defaultViewMode="map"
    />
    );
    const mapsElement = screen.getByTestId("maps-mock");
    expect(mapsElement).toHaveAttribute("data-center-lat", "7.8804");
    expect(mapsElement).toHaveAttribute("data-center-lng", "98.3922");
  });

  it("falls back to mapCenter prop when no properties have coordinates", () => {
    const customCenter = { lat: 1.234, lng: 5.678 };
    render(
      <PropertyListingContainer
        properties={[]}
        defaultViewMode="map"
        mapCenter={customCenter}
      />
    );
    const mapsElement = screen.getByTestId("maps-mock");
    expect(mapsElement).toHaveAttribute("data-center-lat", "1.234");
    expect(mapsElement).toHaveAttribute("data-center-lng", "5.678");
  });

  it("filters properties by propertyBrand name if available", () => {
    const brandOptions = [{ id: "anantara", name: "Anantara" }];
    const filters = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: ["anantara"],
      amenities: [] as string[],
      propertyTypes: [] as string[],
    };
    const properties = [
      {
        id: "1",
        searchId: "search-1",
        title: "Some Hotel",
        propertyBrand: {
          name: "Anantara Hotels & Resorts"
        },
        currency: "THB",
        pricePerNight: 5000,
      },
      {
        id: "2",
        searchId: "search-2",
        title: "Other Hotel",
        propertyBrand: {
          name: "Other Brand"
        },
        currency: "THB",
        pricePerNight: 5000,
      },
    ];

    render(
      <PropertyListingContainer
        properties={properties}
        brandOptions={brandOptions}
        filters={filters}
      />
    );

    expect(screen.getByText("Some Hotel")).toBeInTheDocument();
    expect(screen.queryByText("Other Hotel")).not.toBeInTheDocument();
  });

  it("filters properties by brand name in title if brand ID does not exist", () => {
    const brandOptions = [{ id: "anantara", name: "Anantara" }];
    const filters = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: ["anantara"],
      amenities: [] as string[],
      propertyTypes: [] as string[],
    };
    const properties = [
      {
        id: "1",
        searchId: "search-1",
        title: "Beautiful Anantara Resort",
        currency: "THB",
        pricePerNight: 5000,
      },
      {
        id: "2",
        searchId: "search-2",
        title: "Luxury Beach Resort",
        currency: "THB",
        pricePerNight: 5000,
      },
    ];

    render(
      <PropertyListingContainer
        properties={properties}
        brandOptions={brandOptions}
        filters={filters}
      />
    );

    expect(screen.getByText("Beautiful Anantara Resort")).toBeInTheDocument();
    expect(screen.queryByText("Luxury Beach Resort")).not.toBeInTheDocument();
  });

  it("sorts properties by top guest rating descending", () => {
    const filters = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: [] as string[],
      amenities: [] as string[],
      propertyTypes: [] as string[],
      sort: "top-guest-rating",
    };
    const properties = [
      {
        searchId: "search-1",
        title: "Lower Rating Hotel",
        tripadvisorReviewScore: 3.5,
        currency: "THB",
        pricePerNight: 5000,
      },
      {
        searchId: "search-2",
        title: "Higher Rating Hotel",
        tripadvisorReviewScore: 4.9,
        currency: "THB",
        pricePerNight: 5000,
      },
    ];

    render(<PropertyListingContainer properties={properties} filters={filters} />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings[0]).toHaveTextContent("Higher Rating Hotel");
    expect(headings[1]).toHaveTextContent("Lower Rating Hotel");
  });

  it("sorts properties by price ascending and descending", () => {
    const filtersLowToHigh = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: [] as string[],
      amenities: [] as string[],
      propertyTypes: [] as string[],
      sort: "price-low-to-high",
    };
    const filtersHighToLow = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: [] as string[],
      amenities: [] as string[],
      propertyTypes: [] as string[],
      sort: "price-high-to-low",
    };
    const properties = [
      {
        searchId: "search-1",
        title: "Expensive Hotel",
        currency: "THB",
        pricePerNight: 8000,
      },
      {
        searchId: "search-2",
        title: "Cheap Hotel",
        currency: "THB",
        pricePerNight: 2000,
      },
    ];

    const { unmount } = render(
      <PropertyListingContainer properties={properties} filters={filtersLowToHigh} />
    );
    let headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings[0]).toHaveTextContent("Cheap Hotel");
    expect(headings[1]).toHaveTextContent("Expensive Hotel");

    unmount();

    render(
      <PropertyListingContainer properties={properties} filters={filtersHighToLow} />
    );
    headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings[0]).toHaveTextContent("Expensive Hotel");
    expect(headings[1]).toHaveTextContent("Cheap Hotel");
  });

  it("sorts properties by recommendation descending", () => {
    const filters = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: [] as string[],
      amenities: [] as string[],
      propertyTypes: [] as string[],
      sort: "recommendation",
    };
    const properties = [
      {
        searchId: "search-1",
        title: "Not Recommended Hotel",
        isRecommended: false,
        currency: "THB",
        pricePerNight: 5000,
      },
      {
        searchId: "search-2",
        title: "Recommended Hotel",
        isRecommended: true,
        currency: "THB",
        pricePerNight: 5000,
      },
    ];

    render(<PropertyListingContainer properties={properties} filters={filters} />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings[0]).toHaveTextContent("Recommended Hotel");
    expect(headings[1]).toHaveTextContent("Not Recommended Hotel");
  });

  it("falls back to original order when sort is best-match", () => {
    const filters = {
      priceRange: [1000, 10000] as [number, number],
      starRatings: [] as number[],
      brands: [] as string[],
      amenities: [] as string[],
      propertyTypes: [] as string[],
      sort: "best-match",
    };
    const properties = [
      {
        searchId: "search-1",
        title: "First Hotel",
        currency: "THB",
        pricePerNight: 5000,
      },
      {
        searchId: "search-2",
        title: "Second Hotel",
        currency: "THB",
        pricePerNight: 5000,
      },
    ];

    render(<PropertyListingContainer properties={properties} filters={filters} />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings[0]).toHaveTextContent("First Hotel");
    expect(headings[1]).toHaveTextContent("Second Hotel");
  });
});
