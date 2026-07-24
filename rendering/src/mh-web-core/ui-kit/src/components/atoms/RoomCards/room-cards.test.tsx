import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RoomCards } from "./room-cards";

const defaultProps = {
  roomName: "Deluxe Pool Villa",
  images: ["/room1.jpg", "/room2.jpg"],
  price: 15000,
  highlights: [{ icon: "king-bed", label: "King bed" }],
  facilities: ["Kitchenette", "Balcony"],
};

describe("RoomCards", () => {
  it("renders room name", () => {
    render(<RoomCards {...defaultProps} />);
    expect(screen.getByText("Deluxe Pool Villa")).toBeInTheDocument();
  });

  it("renders price", () => {
    render(<RoomCards {...defaultProps} />);
    expect(screen.getByText("15,000")).toBeInTheDocument();
  });

  it("renders highlights", () => {
    render(<RoomCards {...defaultProps} />);
    expect(screen.getByText("King bed")).toBeInTheDocument();
  });

  it("renders facilities", () => {
    render(<RoomCards {...defaultProps} />);
    expect(screen.getByText("Kitchenette")).toBeInTheDocument();
    expect(screen.getByText("Balcony")).toBeInTheDocument();
  });

  it("renders badge when provided", () => {
    render(<RoomCards {...defaultProps} badge="Only 3 left" />);
    expect(screen.getAllByText("Only 3 left")[0]).toBeInTheDocument();
  });

  it("renders default labels", () => {
    render(<RoomCards {...defaultProps} />);
    expect(screen.getByText("From")).toBeInTheDocument();
    expect(screen.getByText("View room details")).toBeInTheDocument();
    expect(screen.getByText("Show all rates")).toBeInTheDocument();
  });

  it("renders image", () => {
    render(<RoomCards {...defaultProps} />);
    const img = screen.getByAltText("Deluxe Pool Villa view");
    expect(img).toHaveAttribute("src", "/room1.jpg");
  });

  it("calls onViewDetails when clicked", async () => {
    const user = userEvent.setup();
    const onViewDetails = jest.fn();
    render(<RoomCards {...defaultProps} onViewDetails={onViewDetails} />);
    await user.click(screen.getByText("View room details"));
    expect(onViewDetails).toHaveBeenCalledTimes(1);
  });

  it("calls onShowAllRates when clicked", async () => {
    const user = userEvent.setup();
    const onShowAllRates = jest.fn();
    render(<RoomCards {...defaultProps} onShowAllRates={onShowAllRates} />);
    await user.click(screen.getByText("Show all rates"));
    expect(onShowAllRates).toHaveBeenCalledTimes(1);
  });

  it("shows empty state when no images", () => {
    render(<RoomCards {...defaultProps} images={[]} />);
    expect(screen.getByText("No image available")).toBeInTheDocument();
  });

  it("handles next and previous image clicks in gallery", async () => {
    const user = userEvent.setup();
    render(<RoomCards {...defaultProps} />);

    const nextBtn = screen.getByLabelText("Next image");
    const prevBtn = screen.getByLabelText("Previous image");

    // Click next image
    await user.click(nextBtn);
    // Click prev image
    await user.click(prevBtn);
  });

  it("triggers hover enter and leave events on card", () => {
    const { container } = render(<RoomCards {...defaultProps} />);
    const outerCard = container.firstChild;
    expect(outerCard).toBeInTheDocument();

    fireEvent.mouseEnter(outerCard!);
    fireEvent.mouseLeave(outerCard!);
  });
});
