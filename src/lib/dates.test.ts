import { describe, it, expect, afterEach } from 'vitest';
import { formatPostDate } from './dates';

const originalTz = process.env.TZ;
afterEach(() => { process.env.TZ = originalTz; });

describe('formatPostDate', () => {
  it.each(['America/Chicago', 'America/Los_Angeles', 'Pacific/Honolulu', 'UTC', 'Asia/Tokyo'])(
    'shows a date-only string as the calendar date given in %s',
    (tz) => {
      process.env.TZ = tz;
      expect(formatPostDate('2026-12-17')).toBe('December 17, 2026');
      expect(formatPostDate('2026-06-01')).toBe('June 1, 2026');
    },
  );
});
