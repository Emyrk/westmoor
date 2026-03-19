import { useHAEntities } from '@/hooks/useHAEntities';
import { ThermostatCard } from './ThermostatCard';
import { Thermometer } from 'lucide-react';

export function ClimatePanel() {
  const climates = useHAEntities('climate');

  if (climates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
        <Thermometer className="h-12 w-12" />
        <p>No climate devices found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {climates.map((e) => (
        <ThermostatCard key={e.entity_id} entity={e} />
      ))}
    </div>
  );
}
