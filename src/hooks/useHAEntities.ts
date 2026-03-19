import { useHAStore } from '@/lib/ha-store';

export function useHAEntities(domain: string) {
  return useHAStore((s) =>
    Object.values(s.entities).filter((e) =>
      e.entity_id.startsWith(domain + '.'),
    ),
  );
}
