import React from "react";
import { render, screen } from "@testing-library/react";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar", () => {
  it("renders the track element", () => {
    const { container } = render(
      <ProgressBar currentValue={50} minValue={0} maxValue={100} />
    );
    expect(container.firstChild).toBeInTheDocument();
  });

  it("calculates fill width correctly", () => {
    const { container } = render(
      <ProgressBar currentValue={50} minValue={0} maxValue={100} />
    );
    const fill = container.querySelector("[style*='width']");
    expect(fill).toHaveAttribute("style", "width: 50%;");
  });

  it("clamps fill to 0% when value is at minimum", () => {
    const { container } = render(
      <ProgressBar currentValue={0} minValue={0} maxValue={100} />
    );
    const fill = container.querySelector("[style*='width']");
    expect(fill).toHaveAttribute("style", "width: 0%;");
  });

  it("clamps fill to 100% when value exceeds max", () => {
    const { container } = render(
      <ProgressBar currentValue={150} minValue={0} maxValue={100} />
    );
    const fill = container.querySelector("[style*='width']");
    expect(fill).toHaveAttribute("style", "width: 100%;");
  });

  it("shows marker when showMarker is true", () => {
    const { container } = render(
      <ProgressBar
        currentValue={50}
        minValue={0}
        maxValue={100}
        showMarker
      />
    );
    const markers = container.querySelectorAll("[style*='left']");
    expect(markers.length).toBeGreaterThanOrEqual(1);
  });

  it("renders custom markers", () => {
    const { container } = render(
      <ProgressBar
        currentValue={50}
        minValue={0}
        maxValue={100}
        markers={[25, 75]}
      />
    );
    const markers = container.querySelectorAll("[style*='left']");
    expect(markers.length).toBe(2);
  });

  it("handles zero range (min === max)", () => {
    const { container } = render(
      <ProgressBar currentValue={50} minValue={50} maxValue={50} />
    );
    const fill = container.querySelector("[style*='width']");
    expect(fill).toHaveAttribute("style", "width: 100%;");
  });
});
