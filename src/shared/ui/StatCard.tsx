import React from 'react';
import { Card } from './Card';

export interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, hint, icon }) => {
  return (
    <Card padding="md" className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-slate">{label}</span>
        <span className="text-xl font-extrabold font-display text-ink">{value}</span>
        {hint && <span className="text-xs text-slate">{hint}</span>}
      </div>
      {icon && (
        <div className="h-10 w-10 rounded-control bg-brand-tint text-brand-orange-d flex items-center justify-center shrink-0">
          {icon}
        </div>
      )}
    </Card>
  );
};
