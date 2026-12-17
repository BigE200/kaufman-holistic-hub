const LONG_DATE: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };

/**
 * Formats a post date for display. A date-only string ("2026-12-17") is shown as that
 * calendar date for every visitor, whatever their time zone.
 */
export function formatPostDate(date: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (m) {
    const utc = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return utc.toLocaleDateString('en-US', { ...LONG_DATE, timeZone: 'UTC' });
  }
  return new Date(date).toLocaleDateString('en-US', LONG_DATE);
}
