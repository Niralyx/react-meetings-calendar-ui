export const DEFAULT_TODAY_STR = "2026-10-27";
export const CURRENT_TIME_MINUTES = 11 * 60; // 11:00 AM

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const SHORT_DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function parseDateStr(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDateStr(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(dateStr: string, offset: number): string {
  const d = parseDateStr(dateStr);
  d.setDate(d.getDate() + offset);
  return formatDateStr(d);
}

export function addMonths(year: number, monthIndex: number, offset: number): { year: number; month: number } {
  const d = new Date(year, monthIndex + offset, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

/**
 * Returns the Monday (YYYY-MM-DD) of the week containing `dateStr`.
 */
export function getWeekStart(dateStr: string): string {
  const d = parseDateStr(dateStr);
  const day = d.getDay(); // 0=Sun, 1=Mon, ...
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return formatDateStr(d);
}

export function getWeekDays(weekStartStr: string): Array<{
  dateStr: string;
  dayName: string;
  dayNumber: number;
  isToday: boolean;
}> {
  return Array.from({ length: 7 }, (_, index) => {
    const dateStr = addDays(weekStartStr, index);
    const d = parseDateStr(dateStr);
    return {
      dateStr,
      dayName: SHORT_DAY_NAMES[d.getDay()],
      dayNumber: d.getDate(),
      isToday: dateStr === DEFAULT_TODAY_STR,
    };
  });
}

export function formatWeekRangeTitle(weekStartStr: string): string {
  const start = parseDateStr(weekStartStr);
  const end = parseDateStr(addDays(weekStartStr, 6));

  const startMonth = MONTH_NAMES[start.getMonth()];
  const endMonth = MONTH_NAMES[end.getMonth()];
  const startDay = start.getDate();
  const endDay = end.getDate();
  const startYear = start.getFullYear();
  const endYear = end.getFullYear();

  if (startYear !== endYear) {
    return `${startMonth} ${startDay}, ${startYear} – ${endMonth} ${endDay}, ${endYear}`;
  }
  if (start.getMonth() === end.getMonth()) {
    return `${startMonth} ${startDay} – ${endDay}, ${endYear}`;
  }
  return `${startMonth} ${startDay} – ${endMonth} ${endDay}, ${endYear}`;
}

export function formatMonthTitle(year: number, monthIndex: number): string {
  return `${MONTH_NAMES[monthIndex]} ${year}`;
}

export function formatMinutesToTime(minutes: number): string {
  const total = Math.max(0, Math.min(24 * 60 - 1, minutes));
  const hour24 = Math.floor(total / 60);
  const mins = total % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minStr = String(mins).padStart(2, "0");
  return `${hour12}:${minStr} ${period}`;
}

export function formatHourLabel(hour24: number): string {
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12} ${period}`;
}

export function formatTimeRange(startMinutes: number, endMinutes: number): string {
  return `${formatMinutesToTime(startMinutes)} – ${formatMinutesToTime(endMinutes)}`;
}

export function formatUpNextDate(dateStr: string, startMinutes: number): string {
  const timeStr = formatMinutesToTime(startMinutes);
  if (dateStr === DEFAULT_TODAY_STR) {
    return `Today · ${timeStr}`;
  }
  const d = parseDateStr(dateStr);
  const dayName = SHORT_DAY_NAMES[d.getDay()];
  const monthName = SHORT_MONTH_NAMES[d.getMonth()];
  return `${dayName}, ${monthName} ${d.getDate()} · ${timeStr}`;
}

export function formatFullDate(dateStr: string): string {
  const d = parseDateStr(dateStr);
  const dayName = SHORT_DAY_NAMES[d.getDay()];
  const monthName = MONTH_NAMES[d.getMonth()];
  return `${dayName}, ${monthName} ${d.getDate()}, ${d.getFullYear()}`;
}

export function getMonthCalendarCells(year: number, monthIndex: number): Array<{
  dateStr: string;
  dayNumber: number;
  inCurrentMonth: boolean;
  isToday: boolean;
}> {
  const firstDayOfMonth = new Date(year, monthIndex, 1);
  const startOffset = firstDayOfMonth.getDay() === 0 ? 6 : firstDayOfMonth.getDay() - 1;
  const firstCellDate = new Date(year, monthIndex, 1 - startOffset);

  return Array.from({ length: 42 }, (_, idx) => {
    const d = new Date(firstCellDate);
    d.setDate(firstCellDate.getDate() + idx);
    const dateStr = formatDateStr(d);
    return {
      dateStr,
      dayNumber: d.getDate(),
      inCurrentMonth: d.getMonth() === monthIndex,
      isToday: dateStr === DEFAULT_TODAY_STR,
    };
  });
}
