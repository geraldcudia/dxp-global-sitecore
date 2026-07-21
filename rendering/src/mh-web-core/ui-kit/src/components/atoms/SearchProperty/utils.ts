import dayjs from "dayjs";

export const formatDateRange = (checkIn?: string, checkOut?: string): string => {
  if (!checkIn || !checkOut) return "Select dates";
  const start = dayjs(checkIn);
  const end = dayjs(checkOut);
  if (!start.isValid() || !end.isValid()) return "Select dates";

  const startStr = start.format("D MMM");
  const endStr = end.format("D MMM");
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

export const formatGuests = (rooms: number, adults: number, children: number): string => {
  const totalGuests = adults + children;
  const roomText = rooms === 1 ? "1 Room" : `${rooms} Rooms`;
  const guestText = totalGuests === 1 ? "1 Guest" : `${totalGuests} Guests`;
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
