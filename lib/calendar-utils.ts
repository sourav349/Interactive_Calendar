import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  getDay,
  startOfWeek,
  addDays,
} from 'date-fns';

export interface CalendarDay {
  date: Date;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  dayName: string;
  weekday: number;
  isHoliday?: boolean;
  holidayName?: string;
}

export interface CalendarWeek {
  days: CalendarDay[];
}

/**
 * Hardcoded Holidays for 2026/General
 */
const HOLIDAYS: Record<string, string> = {
  '01-01': 'New Year\'s Day',
  '02-14': 'Valentine\'s Day',
  '03-17': 'St. Patrick\'s Day',
  '04-04': 'Easter Sunday',
  '05-01': 'Labor Day',
  '07-04': 'Independence Day',
  '10-31': 'Halloween',
  '11-26': 'Thanksgiving',
  '12-25': 'Christmas Day',
};

/**
 * Get all days to display in a calendar view (includes padding from previous/next month)
 */
export function getCalendarDays(date: Date): CalendarDay[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const calendarEnd = addDays(startOfWeek(addDays(monthEnd, 1), { weekStartsOn: 1 }), -1);

  const days = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  return days.map((day) => {
    const holidayKey = format(day, 'MM-dd');
    return {
      date: day,
      dayOfMonth: day.getDate(),
      isCurrentMonth: isSameMonth(day, date),
      isToday: isToday(day),
      dayName: format(day, 'EEEE'),
      weekday: getDay(day),
      isHoliday: !!HOLIDAYS[holidayKey],
      holidayName: HOLIDAYS[holidayKey],
    };
  });
}

/**
 * Organize calendar days into weeks
 */
export function groupDaysIntoWeeks(days: CalendarDay[]): CalendarWeek[] {
  const weeks: CalendarWeek[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push({
      days: days.slice(i, i + 7),
    });
  }
  return weeks;
}

/**
 * Check if a date falls within a date range (inclusive)
 */
export function isDateInRange(date: Date, startDate: Date | null, endDate: Date | null): boolean {
  if (!startDate || !endDate) return false;
  
  // Normalize dates to remove time for comparison
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime();
  const end = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime();
  
  return d >= Math.min(start, end) && d <= Math.max(start, end);
}

/**
 * Check if a date is the start or end of a range
 */
export function isRangeEnd(date: Date, startDate: Date | null, endDate: Date | null): boolean {
  if (!startDate || !endDate) return false;
  return isSameDay(date, startDate) || isSameDay(date, endDate);
}

/**
 * Get month and year label for display
 */
export function getMonthYearLabel(date: Date): string {
  return format(date, 'MMMM yyyy');
}

/**
 * Get short month label
 */
export function getShortMonthLabel(date: Date): string {
  return format(date, 'MMM');
}

/**
 * Get day initials (Mo, Tu, We, etc.)
 */
export function getDayInitials(date: Date): string {
  return format(date, 'EEEEEE');
}

/**
 * Format date for display
 */
export function formatDate(date: Date, formatStr: string = 'dd MMM yyyy'): string {
  return format(date, formatStr);
}

/**
 * Get all weekday headers for the month view
 */
export function getWeekdayHeaders(): string[] {
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
}

/**
 * Get a seasonal descriptor based on the month
 */
export function getSeasonalQuote(date: Date): string {
  const month = date.getMonth();
  const quotes = [
    "New beginnings and snowy trails.",
    "Love is in the crisp winter air.",
    "Spring awakens with golden light.",
    "Blossoms dancing in the breeze.",
    "Eternal bloom and vibrant life.",
    "Midsummer dreams and endless days.",
    "Golden sun and azure waters.",
    "Warm evenings and summer harvest.",
    "Amber leaves and autumn whispers.",
    "Spangled nights and misty mornings.",
    "Harvest moon and crimson skies.",
    "Starlight glow and winter peace."
  ];
  return quotes[month];
}
