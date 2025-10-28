type DayOfWeek = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

const dayMap: Record<DayOfWeek, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
};

function parseDuration(duration: string): number {
  const match = duration.match(/^(\d+)(min|h|hour|hours)$/);
  if (!match) {
    throw new Error(`Invalid duration format: ${duration}. Use format like "60min" or "2h"`);
  }

  const value = parseInt(match[1], 10);
  const unit = match[2];

  if (unit === 'min') {
    return value;
  } else {
    return value * 60;
  }
}

function parseTime(time: string): { hours: number; minutes: number } {
  const match = time.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) {
    throw new Error(`Invalid time format: ${time}. Use format like "12:30" or "9:00"`);
  }

  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error(`Invalid time values: ${time}`);
  }

  return { hours, minutes };
}

export function nextWeek(
  day: DayOfWeek,
  time: string,
  duration: string
): { start: Date; end: Date } {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // Calculate next Monday
  const currentDay = today.getDay();
  const daysUntilMonday = currentDay === 0 ? 1 : (8 - currentDay) % 7;
  const nextMonday = new Date(today.getTime() + daysUntilMonday * 24 * 60 * 60 * 1000);

  // Calculate target day in next week
  const targetDayOfWeek = dayMap[day];
  const mondayDayOfWeek = 1;
  let daysFromMonday = targetDayOfWeek - mondayDayOfWeek;
  if (daysFromMonday < 0) {
    daysFromMonday += 7;
  }

  const { hours, minutes } = parseTime(time);
  const durationMinutes = parseDuration(duration);

  const start = new Date(
    nextMonday.getTime() +
    daysFromMonday * 24 * 60 * 60 * 1000 +
    hours * 60 * 60 * 1000 +
    minutes * 60 * 1000
  );

  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);

  return { start, end };
}
