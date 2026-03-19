import type { HassEntity } from 'home-assistant-js-websocket';
import { Thermometer } from 'lucide-react';
import { EntityCard } from '@/components/shared/EntityCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useHAStore } from '@/lib/ha-store';

interface ThermostatCardProps {
  entity: HassEntity;
}

export function ThermostatCard({ entity }: ThermostatCardProps) {
  const callService = useHAStore((s) => s.callService);
  const currentTemp = entity.attributes.current_temperature as number | undefined;
  const setpoint = entity.attributes.temperature as number | undefined;
  const mode = entity.state;

  const adjustTemp = (delta: number) => {
    if (setpoint == null) return;
    callService(
      'climate',
      'set_temperature',
      { temperature: setpoint + delta },
      { entity_id: entity.entity_id },
    );
  };

  return (
    <EntityCard>
      <div className="flex items-center gap-3">
        <Thermometer className="h-5 w-5 text-orange-400" />
        <div className="flex-1">
          <p className="font-medium">{entity.attributes.friendly_name}</p>
          <StatusBadge state={mode} />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Current: {currentTemp != null ? `${currentTemp}°` : '—'}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => adjustTemp(-0.5)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-lg font-bold"
          >
            −
          </button>
          <span className="min-w-[3rem] text-center text-lg font-semibold">
            {setpoint != null ? `${setpoint}°` : '—'}
          </span>
          <button
            onClick={() => adjustTemp(0.5)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-lg font-bold"
          >
            +
          </button>
        </div>
      </div>
    </EntityCard>
  );
}
