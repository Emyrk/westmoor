export interface ReminderConfig {
  id: string;
  label: string;
  weekday: number; // 0=Sun, 1=Mon, ...
  icon: string;
  biweekly?: boolean;
  startDate?: string;
}

export const reminders: ReminderConfig[] = [
  { id: 'trash', label: 'Trash Day', weekday: 1, icon: 'Trash2' },
  {
    id: 'recycling',
    label: 'Recycling',
    weekday: 1,
    biweekly: true,
    startDate: '2024-01-01',
    icon: 'RefreshCw',
  },
];
