import { useHAStore } from '@/lib/ha-store';

export function useHAEntity(entityId: string) {
  const entity = useHAStore((s) => s.entities[entityId]);
  const callService = useHAStore((s) => s.callService);
  return { entity, callService };
}
