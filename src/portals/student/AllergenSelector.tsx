import React from 'react';
import { Check } from 'lucide-react';
import { ALLERGEN_LABELS, type Allergen } from '../../shared/types';

const ALLERGEN_LIST: Allergen[] = [
  'peanut',
  'nuts',
  'dairy',
  'gluten',
  'egg',
  'soy',
  'seafood',
];

export interface AllergenSelectorProps {
  selected: Allergen[];
  noAllergies: boolean;
  onToggleAllergen: (allergen: Allergen) => void;
  onToggleNoAllergies: () => void;
}

export const AllergenSelector: React.FC<AllergenSelectorProps> = ({
  selected,
  noAllergies,
  onToggleAllergen,
  onToggleNoAllergies,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Food allergens">
        {ALLERGEN_LIST.map((allergen) => {
          const isSelected = !noAllergies && selected.includes(allergen);
          return (
            <button
              key={allergen}
              type="button"
              disabled={noAllergies}
              aria-pressed={isSelected}
              onClick={() => onToggleAllergen(allergen)}
              className={`min-h-[44px] px-4 py-2 rounded-pill border text-sm font-semibold inline-flex items-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange disabled:opacity-40 disabled:cursor-not-allowed ${
                isSelected
                  ? 'bg-brand-tint border-brand-orange text-ink'
                  : 'bg-surface border-border text-slate hover:bg-canvas hover:text-ink'
              }`}
            >
              {isSelected && (
                <Check className="h-4 w-4 text-brand-orange-d shrink-0" aria-hidden="true" />
              )}
              <span>{ALLERGEN_LABELS[allergen]}</span>
            </button>
          );
        })}
      </div>

      <div>
        <button
          type="button"
          aria-pressed={noAllergies}
          onClick={onToggleNoAllergies}
          className={`min-h-[44px] px-4 py-2 rounded-pill border text-sm font-semibold inline-flex items-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
            noAllergies
              ? 'bg-brand-tint border-brand-orange text-ink'
              : 'bg-surface border-border text-slate hover:bg-canvas hover:text-ink'
          }`}
        >
          {noAllergies && (
            <Check className="h-4 w-4 text-brand-orange-d shrink-0" aria-hidden="true" />
          )}
          <span>I have no allergies</span>
        </button>
      </div>
    </div>
  );
};
