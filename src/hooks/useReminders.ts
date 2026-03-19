import { useMemo } from 'react';
import { nextDay, isToday, differenceInCalendarDays, startOfToday, addWeeks } from 'date-fns';
import { reminders } from '@/config/reminders';

type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface ReminderInfo {
  id: string;
  label: string;
  icon: string;
  daysUntil: number;
  isToday: boolean;
}

function getNextOccurrence(weekday: DayOfWeek, biweekly?: boolean, startDate?: string): Date {
  const today = startOfToday();
  const todayDay = today.getDay() as DayOfWeek;

  let next: Date;
  if (todayDay === weekday) {
    next = today;
  } else {
    next = nextDay(today, weekday);
  }

  if (biweekly && startDate) {
    const start = new Date(startDate);
    const weeksSinceStart = Math.floor(
      differenceInCalendarDays(next, start) / 7,
    );
    if (weeksSinceStart % 2 !== 0) {
      next = addWeeks(next, 1);
    }
  }

  return next;
}

export function useReminders(): ReminderInfo[] {
  return useMemo(() => {
    const today = startOfToday();
    return reminders.map((r) => {
      const next = getNextOccurrence(r.weekday as DayOfWeek, r.biweekly, r.startDate);
      const daysUntil = differenceInCalendarDays(next, today);
      return {
        id: r.id,
        label: r.label,
        icon: r.icon,
        daysUntil,
        isToday: isToday(next),
      };
    });
  }, []);
}
