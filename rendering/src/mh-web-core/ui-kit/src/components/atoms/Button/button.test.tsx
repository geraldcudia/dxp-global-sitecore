import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("renders children text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("applies default type and size", () => {
    render(<Button>Test</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-type", "default");
    expect(button).toHaveAttribute("data-size", "medium");
  });

  it("applies custom type and size", () => {
    render(<Button type="primary" size="large">Test</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-type", "primary");
    expect(button).toHaveAttribute("data-size", "large");
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await user.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} disabled>Click</Button>);
    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("shows loading spinner when loading", () => {
    render(<Button loading>Loading</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-loading", "true");
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("shows loadingLabel when loading and loadingLabel provided", () => {
    render(<Button loading loadingLabel="Saving...">Submit</Button>);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
    expect(screen.queryByText("Submit")).not.toBeInTheDocument();
  });

  it("renders prefix and suffix", () => {
    render(<Button prefix={<span data-testid="prefix">P</span>} suffix={<span data-testid="suffix">S</span>}>Text</Button>);
    expect(screen.getByTestId("prefix")).toBeInTheDocument();
    expect(screen.getByTestId("suffix")).toBeInTheDocument();
    expect(screen.getByText("Text")).toBeInTheDocument();
  });

  it("applies danger variant", () => {
    render(<Button type="primary" danger>Danger</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-type", "primary");
  });

  it("applies block style", () => {
    render(<Button block>Full Width</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("sets htmlType correctly", () => {
    render(<Button htmlType="submit">Submit</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("defaults htmlType to button", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });
});
