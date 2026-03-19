import { Lightbulb, Thermometer, Cloud, Shield, Bell } from 'lucide-react';

export type TabId = 'lights' | 'climate' | 'weather' | 'security' | 'reminders';

const tabs: { id: TabId; label: string; icon: typeof Lightbulb }[] = [
  { id: 'lights', label: 'Lights', icon: Lightbulb },
  { id: 'climate', label: 'Climate', icon: Thermometer },
  { id: 'weather', label: 'Weather', icon: Cloud },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'reminders', label: 'Reminders', icon: Bell },
];

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors ${
              active === id
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
