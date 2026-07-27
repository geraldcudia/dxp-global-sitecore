import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { SearchInput } from "./SearchInput";
import { DEFAULT_LABELS } from "./types";

jest.mock("@mhadm/ui-kit/assets/icons", () => ({
  DynamicIcon: ({ name }: { name: string }) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

describe("SearchInput component", () => {
  const onClickMock = jest.fn();

  beforeEach(() => {
    onClickMock.mockClear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders with placeholders and animates when isEdit=false and destination is empty", () => {
    const labels = {
      ...DEFAULT_LABELS,
      searchInputPlaceholders: ["place 1", "place 2"],
    };

    render(
      <SearchInput
        isEdit={false}
        onClick={onClickMock}
        labels={labels}
      />
    );

    // Initial placeholder should be rendered
    expect(screen.getByText("place 1")).toBeInTheDocument();

    // Trigger timer to animate and swap placeholder index
    act(() => {
      jest.advanceTimersByTime(4000); // Trigger interval
    });
    act(() => {
      jest.advanceTimersByTime(300); // Trigger inner fade timeout
    });

    expect(screen.getByText("place 2")).toBeInTheDocument();
  });

  it("renders selected destination when isEdit=false and destination is provided", () => {
    render(
      <SearchInput
        isEdit={false}
        destination="London"
        onClick={onClickMock}
        labels={DEFAULT_LABELS}
      />
    );

    expect(screen.getByText("London")).toBeInTheDocument();
    expect(screen.queryByText("where can we take you?")).not.toBeInTheDocument();
  });

  it("renders summary panel and edit CTA when isEdit=true", () => {
    render(
      <SearchInput
        isEdit={true}
        destination="Bali"
        checkIn="2026-06-24"
        checkOut="2026-06-25"
        rooms={1}
        adults={2}
        childrenCount={0}
        onClick={onClickMock}
        labels={DEFAULT_LABELS}
      />
    );

    // Desktop destinations / labels
    expect(screen.getAllByText("Bali")[0]).toBeInTheDocument();
    expect(screen.getAllByText("24 Jun - 25 Jun")[0]).toBeInTheDocument();
    expect(screen.getAllByText("1 Room, 2 Guests")[0]).toBeInTheDocument();

    // Edit button text and icon
    expect(screen.getByText(DEFAULT_LABELS.editLabel)).toBeInTheDocument();
    expect(screen.getByTestId("icon-edit")).toBeInTheDocument();
  });

  it("triggers onClick callback in both states", () => {
    const { rerender } = render(
      <SearchInput
        isEdit={false}
        onClick={onClickMock}
        labels={DEFAULT_LABELS}
      />
    );

    fireEvent.click(screen.getByRole("button"));
    expect(onClickMock).toHaveBeenCalledTimes(1);

    rerender(
      <SearchInput
        isEdit={true}
        onClick={onClickMock}
        labels={DEFAULT_LABELS}
      />
    );

    fireEvent.click(screen.getByText(DEFAULT_LABELS.editLabel));
    expect(onClickMock).toHaveBeenCalledTimes(2);
  });
});
