export type DateRange = {
  from?: Date;
  to?: Date;
};

const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const LONG_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const WEEKDAY_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
});

export function normalizeDate(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
}

export function parseInputDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return null;
  }

  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day), 12);
}

export function formatInputDate(date: Date) {
  const normalized = normalizeDate(date);
  const year = normalized.getFullYear();
  const month = String(normalized.getMonth() + 1).padStart(2, "0");
  const day = String(normalized.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatMonthLabel(date: Date) {
  return MONTH_FORMATTER.format(normalizeDate(date));
}

export function formatShortDate(date: Date) {
  return SHORT_DATE_FORMATTER.format(normalizeDate(date));
}

export function formatLongDate(date: Date) {
  return LONG_DATE_FORMATTER.format(normalizeDate(date));
}

export function formatRangeLabel(range: DateRange) {
  if (!range.from && !range.to) {
    return "Select range";
  }

  if (range.from && !range.to) {
    return `${formatLongDate(range.from)} - ...`;
  }

  if (!range.from && range.to) {
    return formatLongDate(range.to);
  }

  return `${formatLongDate(range.from!)} - ${formatLongDate(range.to!)}`;
}

export function startOfMonth(date: Date) {
  const normalized = normalizeDate(date);
  return new Date(normalized.getFullYear(), normalized.getMonth(), 1, 12);
}

export function addMonths(date: Date, amount: number) {
  const normalized = normalizeDate(date);
  return new Date(
    normalized.getFullYear(),
    normalized.getMonth() + amount,
    1,
    12,
  );
}

export function addDays(date: Date, amount: number) {
  const normalized = normalizeDate(date);
  const next = new Date(normalized);
  next.setDate(next.getDate() + amount);
  return next;
}

export function differenceInCalendarDays(start: Date, end: Date) {
  const startTime = normalizeDate(start).getTime();
  const endTime = normalizeDate(end).getTime();
  return Math.round((endTime - startTime) / 86_400_000);
}

export function isSameDay(a?: Date, b?: Date) {
  if (!a || !b) {
    return false;
  }

  return normalizeDate(a).getTime() === normalizeDate(b).getTime();
}

export function isSameMonth(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
  );
}

export function isWithinRange(date: Date, range: DateRange) {
  if (!range.from && !range.to) {
    return false;
  }

  const time = normalizeDate(date).getTime();
  const from = range.from ? normalizeDate(range.from).getTime() : time;
  const to = range.to ? normalizeDate(range.to).getTime() : time;
  const [min, max] = from <= to ? [from, to] : [to, from];

  return time >= min && time <= max;
}

export function getRangeLength(range: DateRange) {
  if (!range.from || !range.to) {
    return 1;
  }

  return differenceInCalendarDays(range.from, range.to) + 1;
}

export function getPresetRange(days: 7 | 30, anchorDate = new Date()): DateRange {
  const end = normalizeDate(anchorDate);
  const start = addDays(end, -(days - 1));

  return {
    from: start,
    to: end,
  };
}

export function getMonthWeeks(month: Date) {
  const firstDay = startOfMonth(month);
  const gridStart = addDays(firstDay, -firstDay.getDay());
  const weeks: Date[][] = [];

  for (let weekIndex = 0; weekIndex < 6; weekIndex += 1) {
    const week: Date[] = [];

    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      week.push(addDays(gridStart, weekIndex * 7 + dayIndex));
    }

    weeks.push(week);
  }

  return weeks;
}

export function getWeekdayLabels() {
  return Array.from({ length: 7 }, (_, index) =>
    WEEKDAY_FORMATTER.format(new Date(2026, 0, index + 4)),
  );
}

