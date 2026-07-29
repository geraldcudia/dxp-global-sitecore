import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Maps } from "./maps";
import { MapMarker } from "./MapMarker";
import { CompactMarker } from "./CompactMarker";
import { ExpandedMarker } from "./ExpandedMarker";
import { MarkerImageCarousel } from "./MarkerImageCarousel";
import { ZoomControls } from "./ZoomControls";
import { sampleMarkers } from "./mock-data";

const mockSetZoom = jest.fn();
const mockGetZoom = jest.fn(() => 10);

jest.mock("@vis.gl/react-google-maps", () => {
  return {
    APIProvider: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="api-provider">{children}</div>
    ),
    Map: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="google-map">{children}</div>
    ),
    MapControl: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="map-control">{children}</div>
    ),
    AdvancedMarker: ({
      children,
      onClick,
    }: {
      children: React.ReactNode;
      onClick?: () => void;
    }) => (
      <div data-testid="advanced-marker" onClick={onClick}>
        {children}
      </div>
    ),
    useMap: () => ({
      setZoom: mockSetZoom,
      getZoom: mockGetZoom,
    }),
    ControlPosition: {
      RIGHT_BOTTOM: 1,
    },
  };
});

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("Maps Component Suite", () => {
  const defaultLabels = {
    perNightLabel: "/ night",
    viewRoomRateLabel: "View room rate",
    mapApiKeyRequiredLabel: "Google Maps API key is required.",
    mapInvalidCoordinatesLabel: "Map center coordinates are invalid.",
    newLabel: "New",
    noImageAvailableLabel: "No image available",
    previousImageLabel: "Previous image",
    nextImageLabel: "Next image",
    mapZoomControlsLabel: "Map zoom controls",
    zoomInLabel: "Zoom in",
    zoomOutLabel: "Zoom out",
  };

  const defaultProps = {
    apiKey: "MOCK_API_KEY",
    center: { lat: 13.7563, lng: 100.5018 },
    zoom: 12,
    markers: [
      {
        id: "1",
        latitude: 13.7563,
        longitude: 100.5018,
        variant: "compact" as const,
        hotelName: "Anantara Siam",
        rate: "5,000",
        currencyCode: "THB",
        isNew: true,
        images: [
          { id: "img-1", url: "/hotel1.jpg", alt: "Room view 1" },
          { id: "img-2", url: "/hotel2.jpg", alt: "Room view 2" },
        ],
        bookingUrl: "/book/1",
        rating: "4.8",
      },
      {
        id: "2",
        latitude: 13.765,
        longitude: 100.512,
        variant: "compact" as const,
        hotelName: "Avani Bangkok",
        rate: "3,000",
        currencyCode: "THB",
        isNew: false,
        images: [],
      },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Main Maps Component", () => {
    it("renders Google Map with APIProvider when valid props are provided", () => {
      render(<Maps {...defaultProps} />);
      expect(screen.getByTestId("api-provider")).toBeInTheDocument();
      expect(screen.getByTestId("google-map")).toBeInTheDocument();
    });

    it("displays error fallback when API key is missing", () => {
      render(<Maps {...defaultProps} apiKey="" fallback="No API Key" />);
      expect(screen.getByText("No API Key")).toBeInTheDocument();
    });

    it("displays error when center coordinates are invalid", () => {
      render(<Maps {...defaultProps} center={{ lat: NaN, lng: NaN }} {...defaultLabels} />);
      expect(screen.getByText("Map center coordinates are invalid.")).toBeInTheDocument();
    });

    it("shows ExpandedMarker details overlay directly above the compact marker when clicked", async () => {
      const user = userEvent.setup();
      render(<Maps {...defaultProps} />);

      const markerBtn = screen.getByRole("button", { name: /Anantara Siam/i });
      await user.click(markerBtn);

      expect(screen.getAllByText("Anantara Siam").length).toBe(2);
      expect(screen.getAllByText("5,000").length).toBe(3);
      expect(screen.getAllByText("THB").length).toBe(4);
      expect(screen.getAllByText("4.8/5").length).toBe(2);
    });
  });

  describe("ZoomControls Component", () => {
    it("zooms in and zoom out when clicked", async () => {
      const user = userEvent.setup();
      render(<ZoomControls />);

      const zoomInBtn = screen.getByTestId("icon-plus").closest("button");
      const zoomOutBtn = screen.getByTestId("icon-minus").closest("button");

      await user.click(zoomInBtn!);
      expect(mockSetZoom).toHaveBeenCalledWith(11);

      await user.click(zoomOutBtn!);
      expect(mockSetZoom).toHaveBeenCalledWith(9);
    });
  });

  describe("CompactMarker Component", () => {
    it("renders with rate and currency and labels as isNew", () => {
      render(
        <CompactMarker
          rate="4,500"
          currencyCode="THB"
          isNew={true}
          hotelName="Anantara"
          newLabel={defaultLabels.newLabel}
        />
      );
      expect(screen.getByText("4,500")).toBeInTheDocument();
      expect(screen.getByText("THB")).toBeInTheDocument();
      expect(screen.getByText("New")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Anantara/i })).toBeInTheDocument();
    });
  });

  describe("MapMarker & ExpandedMarker Components", () => {
    it("renders CompactMarker by default, clicks to trigger onClick", async () => {
      const user = userEvent.setup();
      const onClick = jest.fn();
      render(<MapMarker marker={defaultProps.markers[0]} isActive={false} onClick={onClick} />);

      const markerWrapper = screen.getByTestId("advanced-marker");
      await user.click(markerWrapper);
      expect(onClick).toHaveBeenCalledWith("1");
    });

    it("renders CompactMarker inside MapMarker as selected when isActive is true", () => {
      render(<MapMarker marker={defaultProps.markers[0]} isActive={true} />);
      expect(screen.getByRole("button", { name: /Anantara Siam/i }).querySelector(".bg-base-marker-active")).toBeInTheDocument();
      expect(screen.getAllByText("5,000").length).toBe(2);
      expect(screen.getAllByText("THB").length).toBe(2);
    });

    it("renders ExpandedMarker component directly with details", () => {
      render(<ExpandedMarker marker={defaultProps.markers[0]} />);
      expect(screen.getByText("Anantara Siam")).toBeInTheDocument();
      expect(screen.getByText("5,000")).toBeInTheDocument();
      expect(screen.getByText("THB")).toBeInTheDocument();
      expect(screen.getByText("4.8/5")).toBeInTheDocument();
    });

    it("renders ExpandedMarker empty state when no images are provided", () => {
      render(<ExpandedMarker marker={defaultProps.markers[1]} {...defaultLabels} />);
      expect(screen.getByText("No image available")).toBeInTheDocument();
    });

    it("handles click outside on ExpandedMarker to trigger onOutsideClick", () => {
      const onOutsideClick = jest.fn();
      render(
        <div>
          <div data-testid="outside-element">Outside</div>
          <ExpandedMarker marker={defaultProps.markers[0]} onOutsideClick={onOutsideClick} />
        </div>
      );

      fireEvent.mouseDown(screen.getByTestId("outside-element"));
      expect(onOutsideClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("MarkerImageCarousel Component", () => {
    it("shows next and previous images on button click", async () => {
      const user = userEvent.setup();
      const images = defaultProps.markers[0].images;
      render(<MarkerImageCarousel images={images} hotelName="Anantara" previousImageLabel={defaultLabels.previousImageLabel} nextImageLabel={defaultLabels.nextImageLabel} />);

      const img = screen.getByRole("img");
      expect(img).toHaveAttribute("src", "/hotel1.jpg");

      // Trigger hover to show navigation buttons
      const container = img.closest(".relative");
      fireEvent.mouseEnter(container!);

      const nextBtn = screen.getByLabelText("Next image");
      const prevBtn = screen.getByLabelText("Previous image");

      // Click next image
      await user.click(nextBtn);
      expect(img).toHaveAttribute("src", "/hotel2.jpg");

      // Click next again (should loop to 0)
      await user.click(nextBtn);
      expect(img).toHaveAttribute("src", "/hotel1.jpg");

      // Click previous (should loop to 1)
      await user.click(prevBtn);
      expect(img).toHaveAttribute("src", "/hotel2.jpg");

      // Leave hover
      fireEvent.mouseLeave(container!);
    });
  });

  describe("Mock Data File", () => {
    it("validates mock-data structure", () => {
      expect(sampleMarkers.length).toBeGreaterThan(0);
      expect(sampleMarkers[0].latitude).toBeDefined();
    });
  });
});
