import React from "react";
import { render, screen } from "@testing-library/react";
import { Typography } from "./typography";

describe("Typography", () => {
  it("renders children text", () => {
    render(<Typography>Hello</Typography>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("renders as p by default for body variants", () => {
    render(<Typography variant="body-m">Text</Typography>);
    expect(screen.getByText("Text").tagName).toBe("P");
  });

  it("renders as h1 for hero and h1 variants", () => {
    const { rerender } = render(<Typography variant="hero">Hero</Typography>);
    expect(screen.getByText("Hero").tagName).toBe("H1");
    rerender(<Typography variant="h1">H1</Typography>);
    expect(screen.getByText("H1").tagName).toBe("H1");
  });

  it("renders as h2 for h2 variant", () => {
    render(<Typography variant="h2">Heading</Typography>);
    expect(screen.getByText("Heading").tagName).toBe("H2");
  });

  it("renders as h3 for h3 variant", () => {
    render(<Typography variant="h3">Heading</Typography>);
    expect(screen.getByText("Heading").tagName).toBe("H3");
  });

  it("renders as h4 for h4 variant", () => {
    render(<Typography variant="h4">Heading</Typography>);
    expect(screen.getByText("Heading").tagName).toBe("H4");
  });

  it("renders as h5 for h5 variant", () => {
    render(<Typography variant="h5">Heading</Typography>);
    expect(screen.getByText("Heading").tagName).toBe("H5");
  });

  it("renders as h6 for subheading variants", () => {
    const { rerender } = render(<Typography variant="sh4">SH1</Typography>);
    expect(screen.getByText("SH1").tagName).toBe("H6");
    rerender(<Typography variant="sh4">SH4</Typography>);
    expect(screen.getByText("SH4").tagName).toBe("H6");
  });

  it("renders as span for caption variant", () => {
    render(<Typography variant="caption">Caption</Typography>);
    expect(screen.getByText("Caption").tagName).toBe("SPAN");
  });

  it("respects custom 'as' prop", () => {
    render(<Typography as="div" variant="body-m">Div text</Typography>);
    expect(screen.getByText("Div text").tagName).toBe("DIV");
  });

  it("applies italic class when italic is true", () => {
    render(<Typography italic>Italic text</Typography>);
    const el = screen.getByText("Italic text");
    expect(el.className).toContain("italic");
  });

  it("accepts custom className", () => {
    render(<Typography className="custom-class">Text</Typography>);
    expect(screen.getByText("Text").className).toContain("custom-class");
  });

  it("spreads additional props", () => {
    render(<Typography data-testid="typo" id="test-id">Text</Typography>);
    const el = screen.getByTestId("typo");
    expect(el).toHaveAttribute("id", "test-id");
  });
});
