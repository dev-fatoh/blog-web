type DateInput = string | Date | null | undefined;

function toDate(value: DateInput): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(
  value: DateInput,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
  locale = "en-US",
): string {
  const date = toDate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(date);
}

const UNITS: { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
  { unit: "year", seconds: 60 * 60 * 24 * 365 },
  { unit: "month", seconds: 60 * 60 * 24 * 30 },
  { unit: "week", seconds: 60 * 60 * 24 * 7 },
  { unit: "day", seconds: 60 * 60 * 24 },
  { unit: "hour", seconds: 60 * 60 },
  { unit: "minute", seconds: 60 },
];

/**
 * "3 hours ago", "yesterday", "in 2 days".
 * Dates older than `absoluteAfterDays` fall back to a normal date ("Nov 28, 2026"),
 * since "5 months ago" is less useful than the real date. Pass Infinity to disable.
 */
export function formatRelativeTime(
  value: DateInput,
  { locale = "en-US", now = new Date(), absoluteAfterDays = 7 } = {},
): string {
  const date = toDate(value);
  if (!date) return "";

  const diffSeconds = Math.round((date.getTime() - now.getTime()) / 1000); // negative = past

  if (Math.abs(diffSeconds) > absoluteAfterDays * 86400) {
    return formatDate(date, { dateStyle: "medium" }, locale);
  }

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const { unit, seconds } of UNITS) {
    if (Math.abs(diffSeconds) >= seconds) {
      return rtf.format(Math.trunc(diffSeconds / seconds), unit);
    }
  }
  return rtf.format(0, "second"); // "now"
}

export function excerpt(content: string, max: number = 140): string {
  const text = content.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut) + "...";
}
