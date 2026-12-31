import { addDays } from "date-fns";
import { eachNight, firstCheckinISO, fromISO, nightsBetween, todayISO, toISO } from "./dates";
import type { AvailabilityCalendar, CabinDetails, Guests, Stay } from "./types";

/** Guest-count rules that don't depend on dates. Returns an error message or null. */
export function checkGuests(details: CabinDetails, guests: Guests): string | null {
  if (guests.adults < 1) return "At least one adult is required.";
  if (guests.adults + guests.children > details.maxGuests)
    return `This cabin sleeps up to ${details.maxGuests} ${details.maxGuests === 1 ? "guest" : "guests"}.`;
  if (guests.children > 0 && !details.childrenAllowed) return "This cabin is designed for adults and isn't suitable for children.";
  if (guests.pets > 0 && !details.petsAllowed) return "Pets aren't allowed at this cabin.";
  return null;
}

/** Validate a stay against the cabin's calendar. Returns an error message or null. */
export function checkStay(calendar: AvailabilityCalendar, stay: Stay): string | null {
  if (!fromISO(stay.checkin) || !fromISO(stay.checkout)) return "Choose your check-in and checkout dates.";
  if (stay.checkin < todayISO()) return "Check-in can't be in the past.";
  if (stay.checkin < firstCheckinISO()) return "Same-day check-in can be booked until 10 PM. Please choose tomorrow or later.";
  const nights = nightsBetween(stay.checkin, stay.checkout);
  if (nights < 1) return "Checkout must be after check-in.";

  const blocked = new Set(calendar.blocked);
  if (eachNight(stay.checkin, stay.checkout).some((night) => blocked.has(night)))
    return "Some of those nights are already booked.";
  if (calendar.noArrival.includes(stay.checkin)) return "Check-in isn't available on that date.";
  if (calendar.noDeparture.includes(stay.checkout)) return "Checkout isn't available on that date.";

  const minStay = calendar.minStay[stay.checkin] ?? calendar.defaultMinStay;
  if (nights < minStay) return `Stays starting on that date require at least ${minStay} nights.`;
  return null;
}

/** A nearby stay the guest could book instead, with a short description of the change. */
export type AlternativeStay = { checkin: string; checkout: string; change: string };

/** The "A minimum of 3 nights is required." rule from an OwnerRez quote error, if that's what it is. */
export function minNightsFrom(error: string | undefined): number | null {
  const m = error?.match(/minimum of (\d+) nights?/i);
  return m ? Number(m[1]) : null;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * Stays close to the one searched for that the calendar allows, best first:
 * - too short for the minimum stay: add the missing nights, or arrive that much earlier;
 * - nights booked: the same length of stay, moved up to a week earlier or later (closest first).
 * The caller still confirms each one with a live quote, which applies OwnerRez's own stay rules.
 */
export function alternativeStays(calendar: AvailabilityCalendar, stay: Stay, minNights: number | null): AlternativeStay[] {
  const start = fromISO(stay.checkin);
  const end = fromISO(stay.checkout);
  if (!start || !end) return [];
  const nights = nightsBetween(stay.checkin, stay.checkout);
  const out: AlternativeStay[] = [];
  if (minNights && minNights > nights) {
    const extra = minNights - nights;
    out.push({ checkin: stay.checkin, checkout: toISO(addDays(end, extra)), change: `Add ${plural(extra, "night")}` });
    out.push({ checkin: toISO(addDays(start, -extra)), checkout: stay.checkout, change: `Arrive ${plural(extra, "day")} earlier` });
  } else {
    for (let d = 1; d <= 7; d++) {
      for (const shift of [d, -d]) {
        out.push({
          checkin: toISO(addDays(start, shift)),
          checkout: toISO(addDays(end, shift)),
          change: `Arrive ${plural(d, "day")} ${shift > 0 ? "later" : "earlier"}`,
        });
      }
    }
  }
  return out.filter((alt) => checkStay(calendar, { ...stay, checkin: alt.checkin, checkout: alt.checkout }) === null);
}
