interface StatusBadgeProps {
  state: string | undefined;
}

const greenStates = new Set(['on', 'locked', 'home', 'heat', 'cool']);
const redStates = new Set(['off', 'unlocked', 'away']);

export function StatusBadge({ state }: StatusBadgeProps) {
  const s = state?.toLowerCase() ?? 'unavailable';
  let color = 'bg-gray-500';
  if (greenStates.has(s)) color = 'bg-green-500';
  else if (redStates.has(s)) color = 'bg-red-500';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium text-white ${color}`}
    >
      {state ?? 'unavailable'}
    </span>
  );
}
