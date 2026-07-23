import dayjs from "dayjs";
import { DEFAULT_LABELS } from "./types";

export const formatDateRange = (
  checkIn?: string,
  checkOut?: string,
  selectDatesLabel: string = DEFAULT_LABELS.selectDatesLabel,
  monthLabels?: string[]
): string => {
  if (!checkIn || !checkOut) return selectDatesLabel;
  const start = dayjs(checkIn);
  const end = dayjs(checkOut);
  if (!start.isValid() || !end.isValid()) return selectDatesLabel;

  const startMonth = monthLabels && monthLabels[start.month()] ? monthLabels[start.month()] : start.format("MMM");
  const endMonth = monthLabels && monthLabels[end.month()] ? monthLabels[end.month()] : end.format("MMM");

  const startStr = `${start.date()} ${startMonth}`;
  const endStr = `${end.date()} ${endMonth}`;
  return `${startStr} - ${endStr}`;
};

export const getNightsCount = (checkIn?: string, checkOut?: string): number => {
  if (!checkIn || !checkOut) return 0;
  const start = dayjs(checkIn);
  const end = dayjs(checkOut);
  if (!start.isValid() || !end.isValid()) return 0;
  const diff = end.diff(start, "day");
  return diff > 0 ? diff : 0;
};

export const formatGuests = (
  rooms: number,
  adults: number,
  children: number,
  roomSingle: string = DEFAULT_LABELS.roomSingleLabel,
  roomsPlural: string = DEFAULT_LABELS.roomPluralLabel,
  guestSingle: string = DEFAULT_LABELS.guestSingleLabel,
  guestsPlural: string = DEFAULT_LABELS.guestPluralLabel
): string => {
  const totalGuests = adults + children;
  const roomText = rooms === 1 ? roomSingle : `${rooms} ${roomsPlural}`;
  const guestText = totalGuests === 1 ? guestSingle : `${totalGuests} ${guestsPlural}`;
  return `${roomText}, ${guestText}`;
};

export const isOutOfRange = (dateStr: string, maxMonth: number = 18): boolean => {
  const d = dayjs(dateStr);
  return d.isBefore(dayjs().startOf("day")) || d.isAfter(dayjs().add(maxMonth, "month").endOf("day"));
};

export const getDaysInMonth = (year: number, month: number) => {
  const date = dayjs().year(year).month(month);
  const startDay = date.startOf("month").day();
  const daysInMonth = date.daysInMonth();
  
  const days = [];
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(date.date(d).format("YYYY-MM-DD"));
  }
  return days;
};
