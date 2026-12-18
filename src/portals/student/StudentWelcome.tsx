import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import type { Allergen } from '../../shared/types';
import { BrandLogo, Button, Card, useToast } from '../../shared/ui';
import { AllergenSelector } from './AllergenSelector';
import { useStudent } from './StudentContext';

export const StudentWelcome: React.FC = () => {
  const { state, completeOnboarding } = useStudent();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [selected, setSelected] = useState<Allergen[]>(state.allergies);
  const [noAllergies, setNoAllergies] = useState<boolean>(state.allergies.length === 0);

  const handleToggleAllergen = (allergen: Allergen) => {
    setNoAllergies(false);
    setSelected((prev) =>
      prev.includes(allergen) ? prev.filter((a) => a !== allergen) : [...prev, allergen],
    );
  };

  const handleToggleNoAllergies = () => {
    setNoAllergies((prev) => {
      const next = !prev;
      if (next) setSelected([]);
      return next;
    });
  };

  const handleSave = () => {
    const finalAllergies = noAllergies ? [] : selected;
    completeOnboarding(finalAllergies);
    showToast('Allergy preferences saved.', 'success');
    navigate('/student', { replace: true });
  };

  const handleSkip = () => {
    completeOnboarding([]);
    navigate('/student', { replace: true });
  };

  return (
    <div className="max-w-xl mx-auto py-4">
      <Card padding="lg" className="flex flex-col gap-6">
        <BrandLogo size="sm" />
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-control bg-brand-tint text-brand-orange-d flex items-center justify-center shrink-0">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
              Any food allergies?
            </h1>
            <p className="text-sm text-slate">
              We will flag dishes that contain them. Used only for this, never shared.
            </p>
          </div>
        </div>

        <AllergenSelector
          selected={selected}
          noAllergies={noAllergies}
          onToggleAllergen={handleToggleAllergen}
          onToggleNoAllergies={handleToggleNoAllergies}
        />

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={handleSkip}>
            Skip for now
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save and continue
          </Button>
        </div>
      </Card>
    </div>
  );
};
