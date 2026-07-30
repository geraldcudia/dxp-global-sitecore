import React from "react";
import { render, screen, act } from "@testing-library/react";
import dayjs from "dayjs";
import { Calendar } from "./Calendar";
import { DEFAULT_LABELS } from "./types";
import { getPriceCalendar } from "../../../../../sdk-api/src";

jest.mock("@mhadm/ui-kit/assets/icons", () => ({
  DynamicIcon: ({ name }: { name: string }) => (
    <span data-testid={`icon-${name}`}>{name}</span>
  ),
}));

// Mock the getPriceCalendar function from sdk-api
jest.mock("../../../../../sdk-api/src", () => ({
  getPriceCalendar: jest.fn().mockResolvedValue({
    status: 200,
    data: {
      data: {
        items: [],
      },
    },
  }),
}));

beforeAll(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-07-15"));
});

afterAll(() => {
  jest.useRealTimers();
});

describe("Calendar shouldShowPrice logic", () => {
  const onChangeMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should show prices on active dates but exclude checkout and past dates", async () => {
    // Generate dates dynamically relative to today
    const tomorrowStr = dayjs().add(1, "day").format("YYYY-MM-DD");
    const dayAfterTomorrowStr = dayjs().add(2, "day").format("YYYY-MM-DD");
    const yesterdayStr = dayjs().subtract(1, "day").format("YYYY-MM-DD");

    // Mock API to return a price for tomorrow, the checkout date, and yesterday
    (getPriceCalendar as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          items: [
            { amount: 12500, currency: "THB", date: tomorrowStr },
            { amount: 12500, currency: "THB", date: dayAfterTomorrowStr },
            { amount: 12500, currency: "THB", date: yesterdayStr },
          ],
        },
      },
    });

    // We render the calendar with:
    // checkIn = tomorrowStr
    // checkOut = dayAfterTomorrowStr
    await act(async () => {
      render(
        <Calendar
          checkIn={tomorrowStr}
          checkOut={dayAfterTomorrowStr}
          onChange={onChangeMock}
          labels={DEFAULT_LABELS}
        />,
      );
    });

    // 1. Tomorrow (check-in/active date) - should show price
    const tomorrowCell = screen.getByTestId(`day-cell-${tomorrowStr}`);
    expect(tomorrowCell).toBeInTheDocument();
    expect(tomorrowCell.textContent).toContain("12.5K");

    // 2. Day After Tomorrow (checkout date) - should NOT show price
    const checkoutCell = screen.getByTestId(`day-cell-${dayAfterTomorrowStr}`);
    expect(checkoutCell).toBeInTheDocument();
    expect(checkoutCell.textContent).not.toContain("12.5K");

    // 3. Yesterday (past date) - should NOT show price
    const yesterdayCell = screen.queryByTestId(`day-cell-${yesterdayStr}`);
    if (yesterdayCell) {
      expect(yesterdayCell.textContent).not.toContain("12.5K");
    }
  });
});

describe("Calendar price-calendar API integration", () => {
  const onChangeMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should display fetched pricing data from API and highlight the lowest price in gold", async () => {
    const tomorrowStr = dayjs().add(1, "day").format("YYYY-MM-DD");
    const dayAfterStr = dayjs().add(2, "day").format("YYYY-MM-DD");

    // Mock API response with 2 rates: one tomorrow (15.5K) and one the day after (8.2K - lowest)
    const mockPrices = [
      {
        amount: 15500,
        currency: "THB",
        date: tomorrowStr,
      },
      {
        amount: 8200,
        currency: "THB",
        date: dayAfterStr,
      },
    ];

    (getPriceCalendar as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          items: mockPrices,
        },
      },
    });

    await act(async () => {
      render(
        <Calendar
          checkIn=""
          checkOut=""
          onChange={onChangeMock}
          labels={DEFAULT_LABELS}
          cityCode="BKK"
          countryCode="TH"
        />,
      );
    });

    // Check that getPriceCalendar was called with correct parameters
    expect(getPriceCalendar).toHaveBeenCalledWith(
      expect.objectContaining({
        cityCode: "BKK",
        countryCode: "TH",
        from: expect.any(String),
        to: expect.any(String),
      }),
    );

    // Verify tomorrow shows 15.5K (from API data)
    const tomorrowCell = screen.getByTestId(`day-cell-${tomorrowStr}`);
    expect(tomorrowCell).toBeInTheDocument();
    expect(tomorrowCell.textContent).toContain("15.5K");

    // Verify day after shows 8.2K (from API data)
    const dayAfterCell = screen.getByTestId(`day-cell-${dayAfterStr}`);
    expect(dayAfterCell).toBeInTheDocument();
    expect(dayAfterCell.textContent).toContain("8.2K");

    // Check that day after is flagged as the lowest price (isLowest is true)
    const rateTextContainer = dayAfterCell.querySelector(
      ".bg-gold-secondary-300",
    );
    expect(rateTextContainer).toBeInTheDocument();
  });

  it("should not show prices when API returns no data or fails", async () => {
    const tomorrowStr = dayjs().add(1, "day").format("YYYY-MM-DD");

    (getPriceCalendar as jest.Mock).mockRejectedValue(new Error("API Error"));

    await act(async () => {
      render(
        <Calendar
          checkIn=""
          checkOut=""
          onChange={onChangeMock}
          labels={DEFAULT_LABELS}
        />,
      );
    });

    // Verify we do NOT show any price in tomorrow's cell
    const tomorrowCell = screen.getByTestId(`day-cell-${tomorrowStr}`);
    expect(tomorrowCell).toBeInTheDocument();
    expect(tomorrowCell.textContent).not.toMatch(/(12\.5K|10\.3K|K)/);
  });
});
