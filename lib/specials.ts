/**
 * Helpers for the owner-managed card lists on /specials (seasonal specials and room enhancements).
 * Each card has a "show" switch and optional start/end dates, so the owner can prepare a
 * seasonal card ahead of time and let it disappear on its own when it ends.
 */

/** Today's date in the cabins' time zone, as YYYY-MM-DD (comparable as a string). */
export function todayInSmokies(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Whether a card should appear: "show" isn't switched off ("no", "hide", "false" or "off"),
 * and today falls within its optional start/end dates (inclusive). Dates that aren't
 * YYYY-MM-DD are ignored rather than hiding the card.
 */
export function isLive(card: { show?: string; startDate?: string; endDate?: string }, today = todayInSmokies()): boolean {
  if (/^(no|hide|hidden|false|off)$/i.test(card.show?.trim() ?? "")) return false;
  const start = card.startDate?.trim() ?? "";
  const end = card.endDate?.trim() ?? "";
  if (DATE.test(start) && today < start) return false;
  if (DATE.test(end) && today > end) return false;
  return true;
}

/** A safe href for an owner-entered link: site paths, web links, phone, text and email only. */
export function safeHref(link: string | undefined, fallback: string): string {
  const value = link?.trim() ?? "";
  return /^(\/|#|https?:\/\/|tel:|sms:|mailto:)/i.test(value) ? value : fallback;
}

/** An image path next/image can load: a site path or an allowed remote host's URL. */
export function safeImage(src: string | undefined): string | null {
  const value = src?.trim() ?? "";
  return value.startsWith("/") || /^https:\/\/(admin\.weblaucher\.com\/api\/media|uc\.orez\.io\/i)\//.test(value) ? value : null;
}
