import React from "react";
import { render, screen } from "@testing-library/react";
import { ConditionalLayout } from "./ConditionalLayout";

describe("ConditionalLayout", () => {
  it("renders children, header and footer by default", () => {
    render(
      <ConditionalLayout
        header={<div data-testid="header">Header</div>}
        footer={<div data-testid="footer">Footer</div>}
      >
        <div data-testid="content">Content</div>
      </ConditionalLayout>,
    );

    expect(screen.getByTestId("content")).toBeInTheDocument();
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("footer")).toBeInTheDocument();
  });

  it("hides header and footer when shouldHide is true", () => {
    render(
      <ConditionalLayout
        header={<div data-testid="header">Header</div>}
        footer={<div data-testid="footer">Footer</div>}
        shouldHide={true}
      >
        <div data-testid="content">Content</div>
      </ConditionalLayout>,
    );

    expect(screen.getByTestId("content")).toBeInTheDocument();
    expect(screen.queryByTestId("header")).not.toBeInTheDocument();
    expect(screen.queryByTestId("footer")).not.toBeInTheDocument();
  });
});
