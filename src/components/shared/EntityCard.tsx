import type { ReactNode } from 'react';

interface EntityCardProps {
  children: ReactNode;
  className?: string;
}

export function EntityCard({ children, className = '' }: EntityCardProps) {
  return (
    <div
      className={`rounded-xl bg-card p-4 text-card-foreground ${className}`}
    >
      {children}
    </div>
  );
}
