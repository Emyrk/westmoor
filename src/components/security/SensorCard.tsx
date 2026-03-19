import type { HassEntity } from 'home-assistant-js-websocket';
import { Eye, DoorOpen, SquareArrowOutUpRight } from 'lucide-react';
import { EntityCard } from '@/components/shared/EntityCard';
import { StatusBadge } from '@/components/shared/StatusBadge';

interface SensorCardProps {
  entity: HassEntity;
}

const iconMap: Record<string, typeof Eye> = {
  motion: Eye,
  door: DoorOpen,
  window: SquareArrowOutUpRight,
};

export function SensorCard({ entity }: SensorCardProps) {
  const deviceClass = (entity.attributes.device_class as string) ?? 'motion';
  const Icon = iconMap[deviceClass] ?? Eye;

  return (
    <EntityCard>
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-blue-400" />
        <div>
          <p className="font-medium">{entity.attributes.friendly_name}</p>
          <StatusBadge state={entity.state} />
        </div>
      </div>
    </EntityCard>
  );
}
