import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'neutral' | 'orange';
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  className = '',
  children,
  ...props
}) => {
  const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    neutral: 'bg-canvas text-slate border-border',
    orange: 'bg-brand-tint text-brand-orange-d border-brand-orange/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-pill border ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
