import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button component", () => {
  it("renders with default props", () => {
    render(<Button>Click Me</Button>);
    const button = screen.getByRole("button", { name: "Click Me" });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("bg-action-on-light-primary-bg-enabled");
  });

  it("applies correct class names for primary, secondary, and tertiary variants", () => {
    const { rerender } = render(<Button type="primary">Primary</Button>);
    expect(screen.getByRole("button", { name: "Primary" })).toHaveClass(
      "bg-action-on-light-primary-bg-enabled"
    );

    rerender(<Button type="secondary">Secondary</Button>);
    expect(screen.getByRole("button", { name: "Secondary" })).toHaveClass(
      "border-action-on-light-secondary-ol-enabled"
    );

    rerender(<Button type="tertiary">Tertiary</Button>);
    expect(screen.getByRole("button", { name: "Tertiary" })).toHaveClass(
      "text-action-on-light-tertiary-fg-enabled"
    );
  });

  it("applies correct class names for L, M, and S sizes", () => {
    const { rerender } = render(<Button size="L">Large</Button>);
    expect(screen.getByRole("button", { name: "Large" })).toHaveClass(
      "typography-button-wide-lg"
    );

    rerender(<Button size="M">Medium</Button>);
    expect(screen.getByRole("button", { name: "Medium" })).toHaveClass(
      "typography-button-wide-md"
    );

    rerender(<Button size="S">Small</Button>);
    expect(screen.getByRole("button", { name: "Small" })).toHaveClass(
      "typography-button-wide-sm"
    );
  });

  it("applies correct class names for on-dark surface context", () => {
    render(<Button type="primary" surface="on-dark">On Dark</Button>);
    expect(screen.getByRole("button", { name: "On Dark" })).toHaveClass(
      "bg-action-on-dark-primary-bg-enabled"
    );
  });

  it("supports fullWidth / block prop", () => {
    render(<Button fullWidth>Full Width</Button>);
    expect(screen.getByRole("button", { name: "Full Width" })).toHaveClass("w-full");
  });

  it("renders a loading spinner when loading is true and disables the button", () => {
    render(<Button loading>Loading Text</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button.querySelector("svg.animate-spin")).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Clickable</Button>);
    await user.click(screen.getByRole("button", { name: "Clickable" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(<Button onClick={onClick} disabled>Disabled</Button>);
    await user.click(screen.getByRole("button", { name: "Disabled" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders leading and trailing icons correctly", () => {
    const leftIcon = <span data-testid="left-icon">Left</span>;
    const rightIcon = <span data-testid="right-icon">Right</span>;
    render(
      <Button prefix={leftIcon} suffix={rightIcon}>
        With Icons
      </Button>
    );
    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });
});
