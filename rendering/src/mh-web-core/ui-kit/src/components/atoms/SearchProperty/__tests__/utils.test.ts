import assert from "node:assert/strict";
import test from "node:test";
import { formatDateRange, getNightsCount, formatGuests } from "../utils";

test("formatDateRange formats date ranges beautifully", () => {
  assert.equal(formatDateRange("2026-06-24", "2026-06-25"), "24 Jun - 25 Jun");
  assert.equal(formatDateRange("2026-12-31", "2027-01-02"), "31 Dec - 2 Jan");
  assert.equal(formatDateRange("", ""), "Select dates");
});

test("getNightsCount calculates correct nights for range", () => {
  assert.equal(getNightsCount("2026-06-24", "2026-06-25"), 1);
  assert.equal(getNightsCount("2026-06-24", "2026-06-28"), 4);
  assert.equal(getNightsCount("2026-06-24", "2026-06-24"), 0);
  assert.equal(getNightsCount("", ""), 0);
});

test("formatGuests creates human-readable singular and plural summaries", () => {
  assert.equal(formatGuests(1, 2, 0), "1 Room, 2 Guests");
  assert.equal(formatGuests(2, 4, 2), "2 Rooms, 6 Guests");
  assert.equal(formatGuests(1, 1, 0), "1 Room, 1 Guest");
});
