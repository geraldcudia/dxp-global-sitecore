import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ModalHeader } from "./ModalHeader";
import { DEFAULT_LABELS } from "./types";

jest.mock("@mhadm/ui-kit/assets/icons", () => ({
  DynamicIcon: ({ name }: { name: string }) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

describe("ModalHeader component", () => {
  const onBackMock = jest.fn();
  const onCloseMock = jest.fn();

  beforeEach(() => {
    onBackMock.mockClear();
    onCloseMock.mockClear();
  });

  it("renders correctly with step titles and triggers callback clicks", () => {
    const { rerender } = render(
      <ModalHeader
        step="dates"
        onBack={onBackMock}
        onClose={onCloseMock}
        showBack={true}
        labels={DEFAULT_LABELS}
      />
    );

    // Verify Title
    expect(screen.getByRole("heading", { level: 2, name: DEFAULT_LABELS.headerDatesTitle })).toBeInTheDocument();

    // Verify Back Button is shown and clickable
    const backButton = screen.getByRole("button", { name: "Go back" });
    expect(backButton).toBeInTheDocument();
    fireEvent.click(backButton);
    expect(onBackMock).toHaveBeenCalledTimes(1);

    // Verify Close Button is shown and clickable
    const closeButton = screen.getByRole("button", { name: "Close modal" });
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton);
    expect(onCloseMock).toHaveBeenCalledTimes(1);

    // Rerender with showBack = false and step = destination
    rerender(
      <ModalHeader
        step="destination"
        onBack={onBackMock}
        onClose={onCloseMock}
        showBack={false}
        labels={DEFAULT_LABELS}
      />
    );

    expect(screen.getByRole("heading", { level: 2, name: DEFAULT_LABELS.headerSearchTitle })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Go back" })).not.toBeInTheDocument();
  });
});
