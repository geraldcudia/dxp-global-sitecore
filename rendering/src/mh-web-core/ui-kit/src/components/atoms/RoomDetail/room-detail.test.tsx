import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RoomDetail } from "./room-detail";

describe("RoomDetail", () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    roomName: "Deluxe Pool Villa",
    description: "Spacious villa with private pool",
    images: ["/room.jpg"],
    highlights: [{ icon: "king-bed", label: "King Bed" }],
    amenityGroups: [
      {
        label: "Bathroom",
        items: [{ icon: "shower", label: "Rain Shower" }],
      },
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(<RoomDetail {...defaultProps} isOpen={false} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders room name when open", async () => {
    render(<RoomDetail {...defaultProps} />);
    await screen.findByText("Deluxe Pool Villa");
    expect(screen.getByText("Deluxe Pool Villa")).toBeInTheDocument();
  });

  it("renders description", async () => {
    render(<RoomDetail {...defaultProps} />);
    await screen.findByText("Deluxe Pool Villa");
    expect(screen.getByText("Spacious villa with private pool")).toBeInTheDocument();
  });

  it("renders highlights", async () => {
    render(<RoomDetail {...defaultProps} />);
    await screen.findByText("Deluxe Pool Villa");
    expect(screen.getByText("King Bed")).toBeInTheDocument();
  });

  it("renders amenity groups", async () => {
    render(<RoomDetail {...defaultProps} />);
    await screen.findByText("Deluxe Pool Villa");
    expect(screen.getByText("Bathroom")).toBeInTheDocument();
    expect(screen.getByText("Rain Shower")).toBeInTheDocument();
  });

  it("renders modal title", async () => {
    render(<RoomDetail {...defaultProps} modalTitle="Room Info" />);
    await screen.findByText("Room Info");
    expect(screen.getByText("Room Info")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(<RoomDetail {...defaultProps} onClose={onClose} />);
    await screen.findByText("Deluxe Pool Villa");
    await user.click(screen.getByLabelText("Close room details"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders image", async () => {
    render(<RoomDetail {...defaultProps} />);
    await screen.findByText("Deluxe Pool Villa");
    expect(screen.getByAltText("Deluxe Pool Villa")).toHaveAttribute("src", "/room.jpg");
  });
});
