import { useState } from 'react';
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

  const committedBrightness = entity.attributes.brightness
    ? Math.round((entity.attributes.brightness / 255) * 100)
    : 0;

  // Local state drives the slider visually while dragging so it feels
  // instant. callService is only fired once on pointerUp (finger lift).
  const [localBrightness, setLocalBrightness] = useState(committedBrightness);
  const [dragging, setDragging] = useState(false);

  const displayBrightness = dragging ? localBrightness : committedBrightness;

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
            Brightness: {displayBrightness}%
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={displayBrightness}
            onChange={(e) => {
              setDragging(true);
              setLocalBrightness(Number(e.target.value));
            }}
            onPointerUp={(e) => {
              setDragging(false);
              setBrightness(Number((e.target as HTMLInputElement).value));
            }}
            className="w-full accent-yellow-400"
          />
        </div>
      )}
    </EntityCard>
  );
}
