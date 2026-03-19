import { useHAEntities } from '@/hooks/useHAEntities';
import { WeatherCard } from './WeatherCard';
import { Cloud } from 'lucide-react';

export function WeatherPanel() {
  const weathers = useHAEntities('weather');

  if (weathers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
        <Cloud className="h-12 w-12" />
        <p>No weather entities found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {weathers.map((e) => (
        <WeatherCard key={e.entity_id} entity={e} />
      ))}
    </div>
  );
}
