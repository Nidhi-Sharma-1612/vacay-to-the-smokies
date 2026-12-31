import { addDays, differenceInCalendarDays, format, isValid, parse } from "date-fns";

export const ISO = "yyyy-MM-dd";

export const toISO = (date: Date) => format(date, ISO);

export function fromISO(value: string | undefined | null): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = parse(value, ISO, new Date());
  return isValid(date) ? date : undefined;
}

/** The cabins' time zone: "today" and the same-day cutoff follow Gatlinburg, not the server or the visitor. */
export const RESORT_TIME_ZONE = "America/New_York";
/** Same-day check-in can be booked until this hour (24h, resort time): 22 = 10 PM. */
export const SAME_DAY_CUTOFF_HOUR = 22;

function resortClock(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: RESORT_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

/** Today's date in Gatlinburg. */
export const todayISO = () => resortClock().date;

/** The earliest check-in a guest can book: today until 10 PM Gatlinburg time, then tomorrow. */
export function firstCheckinISO(now = new Date()) {
  const { date, hour } = resortClock(now);
  return hour < SAME_DAY_CUTOFF_HOUR ? date : toISO(addDays(fromISO(date)!, 1));
}

export function nightsBetween(checkin: string, checkout: string) {
  const a = fromISO(checkin);
  const b = fromISO(checkout);
  return a && b ? differenceInCalendarDays(b, a) : 0;
}

/** Every night of a stay: checkin inclusive, checkout exclusive. */
export function eachNight(checkin: string, checkout: string): string[] {
  const start = fromISO(checkin);
  const n = nightsBetween(checkin, checkout);
  if (!start || n <= 0) return [];
  return Array.from({ length: n }, (_, i) => toISO(addDays(start, i)));
}

export function formatStayRange(checkin?: string, checkout?: string) {
  const a = fromISO(checkin);
  const b = fromISO(checkout);
  if (!a) return "Add dates";
  if (!b) return `${format(a, "MMM d")} – Add checkout`;
  const sameMonth = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
  return sameMonth ? `${format(a, "MMM d")} – ${format(b, "d, yyyy")}` : `${format(a, "MMM d")} – ${format(b, "MMM d, yyyy")}`;
}

/**
 * "16:00" -> "4:00 PM". Check-in/out times are admin-editable text (see
 * lib/cabin-cms.ts), so a malformed value here is reachable, not just a
 * theoretical bad input — fail soft instead of throwing and 500ing the page.
 */
export function formatTime(value: string | null) {
  if (!value) return null;
  const [h, m] = value.split(":").map(Number);
  if (!Number.isInteger(h) || !Number.isInteger(m) || h < 0 || h > 23 || m < 0 || m > 59) return value;
  return format(new Date(2000, 0, 1, h, m), "h:mm a");
}

export const usd = (amount: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
