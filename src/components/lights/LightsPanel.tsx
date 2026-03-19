import { useHAEntities } from '@/hooks/useHAEntities';
import { LightCard } from './LightCard';
import { Lightbulb } from 'lucide-react';

export function LightsPanel() {
  const lights = useHAEntities('light');

  if (lights.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
        <Lightbulb className="h-12 w-12" />
        <p>No lights found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {lights.map((e) => (
        <LightCard key={e.entity_id} entity={e} />
      ))}
    </div>
  );
}
