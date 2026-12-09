// Formats the owner's local time for the "Bacolod · 14:18" label beside the contact details.

export interface LocalTime {
  /** 24-hour clock, e.g. "14:18". */
  time: string;
  /** UTC offset label, e.g. "GMT+8". */
  offset: string;
}

export function formatLocalTime(date: Date, timeZone: string): LocalTime {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);

  const offset =
    new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
      .formatToParts(date)
      .find((part) => part.type === 'timeZoneName')?.value ?? 'GMT';

  return { time, offset };
}
