import { useReminders } from '@/hooks/useReminders';
import { ReminderCard } from './ReminderCard';

export function RemindersPanel() {
  const reminders = useReminders();

  return (
    <div className="flex flex-col gap-3">
      {reminders.map((r) => (
        <ReminderCard key={r.id} reminder={r} />
      ))}
    </div>
  );
}
