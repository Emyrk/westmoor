import type { HassEntity } from 'home-assistant-js-websocket';
import { Lightbulb } from 'lucide-react';
import { EntityCard } from '@/components/shared/EntityCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useHAStore } from '@/lib/ha-store';

interface LightCardProps {
  entity: HassEntity;
}

export function LightCard({ entity }: LightCardProps) {
  const callService = useHAStore((s) => s.callService);
  const isOn = entity.state === 'on';
  const brightness = entity.attributes.brightness
    ? Math.round((entity.attributes.brightness / 255) * 100)
    : 0;

  const toggle = () => {
    const service = isOn ? 'turn_off' : 'turn_on';
    callService('light', service, undefined, { entity_id: entity.entity_id });
  };

  const setBrightness = (value: number) => {
    callService('light', 'turn_on', { brightness_pct: value }, { entity_id: entity.entity_id });
  };

  return (
    <EntityCard>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Lightbulb className={`h-5 w-5 ${isOn ? 'text-yellow-400' : 'text-muted-foreground'}`} />
          <div>
            <p className="font-medium">{entity.attributes.friendly_name}</p>
            <StatusBadge state={entity.state} />
          </div>
        </div>
        <button
          onClick={toggle}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            isOn
              ? 'bg-yellow-400/20 text-yellow-400'
              : 'bg-secondary text-secondary-foreground'
          }`}
        >
          {isOn ? 'ON' : 'OFF'}
        </button>
      </div>
      {isOn && (
        <div className="mt-3">
          <label className="mb-1 block text-xs text-muted-foreground">
            Brightness: {brightness}%
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
            className="w-full accent-yellow-400"
          />
        </div>
      )}
    </EntityCard>
  );
}
