import type { HassEntity } from 'home-assistant-js-websocket';
import { Lock, Unlock } from 'lucide-react';
import { EntityCard } from '@/components/shared/EntityCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useHAStore } from '@/lib/ha-store';

interface LockCardProps {
  entity: HassEntity;
}

export function LockCard({ entity }: LockCardProps) {
  const callService = useHAStore((s) => s.callService);
  const isLocked = entity.state === 'locked';

  const toggle = () => {
    const service = isLocked ? 'unlock' : 'lock';
    callService('lock', service, undefined, { entity_id: entity.entity_id });
  };

  return (
    <EntityCard>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isLocked ? (
            <Lock className="h-5 w-5 text-green-400" />
          ) : (
            <Unlock className="h-5 w-5 text-red-400" />
          )}
          <div>
            <p className="font-medium">{entity.attributes.friendly_name}</p>
            <StatusBadge state={entity.state} />
          </div>
        </div>
        <button
          onClick={toggle}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            isLocked
              ? 'bg-green-400/20 text-green-400'
              : 'bg-red-400/20 text-red-400'
          }`}
        >
          {isLocked ? 'Unlock' : 'Lock'}
        </button>
      </div>
    </EntityCard>
  );
}
