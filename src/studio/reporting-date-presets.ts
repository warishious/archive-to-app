import { addMonths, addWeeks, endOfMonth, endOfWeek, endOfYear, startOfMonth, startOfQuarter, startOfWeek, startOfYear, subMonths, subWeeks, subYears } from "date-fns";

export function datePreset(name: string, today: Date) {
  const week = { weekStartsOn: 1 as const };
  switch (name) {
    case "Last week": return { from: startOfWeek(subWeeks(today, 1), week), to: endOfWeek(subWeeks(today, 1), week) };
    case "Last month": return { from: startOfMonth(subMonths(today, 1)), to: endOfMonth(subMonths(today, 1)) };
    case "Last 3 months": return { from: startOfMonth(subMonths(today, 3)), to: endOfMonth(subMonths(today, 1)) };
    case "Last year": return { from: startOfYear(subYears(today, 1)), to: endOfYear(subYears(today, 1)) };
    case "Next week": return { from: startOfWeek(addWeeks(today, 1), week), to: endOfWeek(addWeeks(today, 1), week) };
    case "Next month": return { from: startOfMonth(addMonths(today, 1)), to: endOfMonth(addMonths(today, 1)) };
    case "Next 3 months": return { from: startOfMonth(addMonths(today, 1)), to: endOfMonth(addMonths(today, 3)) };
    case "Month to date (MTD)": return { from: startOfMonth(today), to: today };
    case "Quarter to date (QTD)": return { from: startOfQuarter(today), to: today };
    case "Year to date (YTD)": return { from: startOfYear(today), to: today };
    default: return { from: new Date(2026, 8, 8), to: new Date(2026, 10, 24) };
  }
}
