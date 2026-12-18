import React, { useId } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  id,
  className = '',
  ...props
}) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        className={`min-h-[44px] px-3.5 py-2.5 bg-surface border rounded-control text-base text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
          error ? 'border-danger' : 'border-border'
        } ${className}`}
        {...props}
      />
      {error && (
        <span role="alert" className="text-xs font-semibold text-danger">
          {error}
        </span>
      )}
    </div>
  );
};
