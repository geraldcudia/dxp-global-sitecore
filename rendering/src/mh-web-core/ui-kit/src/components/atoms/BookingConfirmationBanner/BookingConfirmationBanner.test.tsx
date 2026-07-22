import React from "react";
import { render, screen } from "@testing-library/react";
import { BookingConfirmationBanner } from "./BookingConfirmationBanner";

describe("BookingConfirmationBanner", () => {
  it("renders title and eyebrow", () => {
    render(
      <BookingConfirmationBanner
        fields={{
          eyebrow: "Thank you",
          title: "Booking Confirmed",
        }}
      />
    );
    expect(screen.getByText("Thank you")).toBeInTheDocument();
    expect(screen.getByText("Booking Confirmed")).toBeInTheDocument();
  });

  it("renders booking reference", () => {
    render(
      <BookingConfirmationBanner
        fields={{ title: "Confirmed" }}
        data={{ bookingRefNo: "BK-12345" }}
      />
    );
    expect(screen.getByText(/BK-12345/)).toBeInTheDocument();
  });

  it("renders confirmation email", () => {
    render(
      <BookingConfirmationBanner
        fields={{ title: "Confirmed" }}
        data={{ memberEmail: "user@example.com" }}
      />
    );
    expect(screen.getByText(/user@example.com/)).toBeInTheDocument();
  });

  it("renders background image", () => {
    render(
      <BookingConfirmationBanner
        fields={{
          title: "Confirmed",
          backgroundImage: { src: "/bg.jpg", alt: { value: "Background" } },
        }}
      />
    );
    expect(screen.getByAltText("Background")).toHaveAttribute("src", "/bg.jpg");
  });

  it("returns null when no content provided", () => {
    const { container } = render(
      <BookingConfirmationBanner fields={{}} />
    );
    expect(container.innerHTML).toBe("");
  });
});
