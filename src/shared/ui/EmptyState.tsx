import React from 'react';
import { Inbox } from 'lucide-react';
import { Card } from './Card';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
}) => {
  return (
    <Card padding="lg" className="flex flex-col items-center text-center gap-3">
      <div className="h-12 w-12 rounded-pill bg-brand-tint text-brand-orange-d flex items-center justify-center">
        {icon ?? <Inbox className="h-6 w-6" aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="text-sm text-slate max-w-md">{description}</p>
      {action && <div className="mt-2">{action}</div>}
    </Card>
  );
};
