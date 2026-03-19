import { Trash2, RefreshCw, Bell } from 'lucide-react';
import { EntityCard } from '@/components/shared/EntityCard';
import type { ReminderInfo } from '@/hooks/useReminders';

const iconMap: Record<string, typeof Bell> = {
  Trash2,
  RefreshCw,
  Bell,
};

interface ReminderCardProps {
  reminder: ReminderInfo;
}

function countdownText(daysUntil: number): string {
  if (daysUntil === 0) return 'Today!';
  if (daysUntil === 1) return 'Tomorrow';
  return `in ${daysUntil} days`;
}

export function ReminderCard({ reminder }: ReminderCardProps) {
  const Icon = iconMap[reminder.icon] ?? Bell;

  return (
    <EntityCard className={reminder.isToday ? 'ring-2 ring-primary' : ''}>
      <div className="flex items-center gap-3">
        <Icon className={`h-5 w-5 ${reminder.isToday ? 'text-primary' : 'text-muted-foreground'}`} />
        <div className="flex-1">
          <p className="font-medium">{reminder.label}</p>
          <p className={`text-sm ${reminder.isToday ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
            {countdownText(reminder.daysUntil)}
          </p>
        </div>
      </div>
    </EntityCard>
  );
}
