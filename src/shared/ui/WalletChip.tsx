import React from 'react';
import { Wallet } from 'lucide-react';

export interface WalletChipProps {
  credits: number;
  onClick?: () => void;
}

export const WalletChip: React.FC<WalletChipProps> = ({ credits, onClick }) => {
  const content = (
    <>
      <Wallet className="h-4 w-4 text-brand-orange-d" aria-hidden="true" />
      <span>{credits} credits</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-pill bg-brand-tint border border-brand-orange/20 text-xs font-semibold text-brand-orange-d hover:bg-brand-orange hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
      >
        {content}
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-brand-tint border border-brand-orange/20 text-xs font-semibold text-brand-orange-d">
      {content}
    </span>
  );
};
