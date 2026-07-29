/**
 * API facade for Price Calendar endpoints.
 * Separates client components from the raw generated API directory structure.
 */

export { getPriceCalendar } from "./generated/content/price-calendar/price-calendar";

export type { PriceCalendarResponse } from "./generated/content/models/priceCalendarResponse";
export type { PriceCalendarItem } from "./generated/content/models/priceCalendarItem";
export type { GetPriceCalendarParams } from "./generated/content/models/getPriceCalendarParams";
