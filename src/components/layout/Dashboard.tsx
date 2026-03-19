import { useState } from 'react';
import { BottomNav, type TabId } from './BottomNav';
import { LightsPanel } from '@/components/lights/LightsPanel';
import { ClimatePanel } from '@/components/climate/ClimatePanel';
import { WeatherPanel } from '@/components/weather/WeatherPanel';
import { SecurityPanel } from '@/components/security/SecurityPanel';
import { RemindersPanel } from '@/components/reminders/RemindersPanel';

import type { ReactElement } from 'react';

const panels: Record<TabId, () => ReactElement> = {
  lights: LightsPanel,
  climate: ClimatePanel,
  weather: WeatherPanel,
  security: SecurityPanel,
  reminders: RemindersPanel,
};

const titles: Record<TabId, string> = {
  lights: 'Lights',
  climate: 'Climate',
  weather: 'Weather',
  security: 'Security',
  reminders: 'Reminders',
};

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabId>('lights');
  const Panel = panels[activeTab];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 px-4 py-3 backdrop-blur">
        <h1 className="text-lg font-semibold">{titles[activeTab]}</h1>
      </header>
      <main className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        <Panel />
      </main>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  );
}
