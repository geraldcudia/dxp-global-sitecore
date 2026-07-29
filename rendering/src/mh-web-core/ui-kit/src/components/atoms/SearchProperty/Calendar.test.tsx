import React from "react";
import { render, screen } from "@testing-library/react";
import dayjs from "dayjs";
import { Calendar } from "./Calendar";
import { DEFAULT_LABELS } from "./types";

jest.mock("@mhadm/ui-kit/assets/icons", () => ({
  DynamicIcon: ({ name }: { name: string }) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

describe("Calendar shouldShowPrice logic", () => {
  const onChangeMock = jest.fn();

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-07-15T00:00:00Z"));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it("should show prices on active dates but exclude checkout and past dates", () => {
    // Generate dates dynamically relative to today
    const tomorrowStr = dayjs().add(1, "day").format("YYYY-MM-DD");
    const dayAfterTomorrowStr = dayjs().add(2, "day").format("YYYY-MM-DD");
    const yesterdayStr = dayjs().subtract(1, "day").format("YYYY-MM-DD");

    // We render the calendar with:
    // checkIn = tomorrowStr
    // checkOut = dayAfterTomorrowStr
    render(
      <Calendar
        checkIn={tomorrowStr}
        checkOut={dayAfterTomorrowStr}
        onChange={onChangeMock}
        labels={DEFAULT_LABELS}
      />
    );

    // 1. Tomorrow (check-in/active date) - should show price
    const tomorrowCell = screen.getByTestId(`day-cell-${tomorrowStr}`);
    expect(tomorrowCell).toBeInTheDocument();
    // Since mock fare is either "12.5K" or "10.3K", it should have price text
    expect(tomorrowCell.textContent).toMatch(/(12\.5K|10\.3K)/);

    // 2. Day After Tomorrow (checkout date) - should NOT show price
    const checkoutCell = screen.getByTestId(`day-cell-${dayAfterTomorrowStr}`);
    expect(checkoutCell).toBeInTheDocument();
    expect(checkoutCell.textContent).not.toMatch(/(12\.5K|10\.3K)/);

    // 3. Yesterday (past date) - should NOT show price
    const yesterdayCell = screen.queryByTestId(`day-cell-${yesterdayStr}`);
    if (yesterdayCell) {
      expect(yesterdayCell.textContent).not.toMatch(/(12\.5K|10\.3K)/);
    }

    // 4. Any other active future date, e.g. 3 days from now - should show price
    const futureDateStr = dayjs().add(3, "day").format("YYYY-MM-DD");
    const futureCell = screen.getByTestId(`day-cell-${futureDateStr}`);
    expect(futureCell).toBeInTheDocument();
    expect(futureCell.textContent).toMatch(/(12\.5K|10\.3K)/);
  });
});
