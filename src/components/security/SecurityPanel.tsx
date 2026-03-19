import { useHAEntities } from '@/hooks/useHAEntities';
import { LockCard } from './LockCard';
import { SensorCard } from './SensorCard';
import { Shield } from 'lucide-react';

const securityDeviceClasses = new Set(['motion', 'door', 'window']);

export function SecurityPanel() {
  const locks = useHAEntities('lock');
  const binarySensors = useHAEntities('binary_sensor').filter((e) =>
    securityDeviceClasses.has(e.attributes.device_class as string),
  );

  if (locks.length === 0 && binarySensors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
        <Shield className="h-12 w-12" />
        <p>No security devices found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {locks.map((e) => (
        <LockCard key={e.entity_id} entity={e} />
      ))}
      {binarySensors.map((e) => (
        <SensorCard key={e.entity_id} entity={e} />
      ))}
    </div>
  );
}
