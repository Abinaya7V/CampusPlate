import React, { useState } from 'react';
import { ShieldAlert, User } from 'lucide-react';
import { useAuth } from '../../shared/auth/AuthContext';
import { HOSTEL } from '../../shared/mockData';
import type { Allergen } from '../../shared/types';
import { Button, Card, Skeleton, useToast } from '../../shared/ui';
import { AllergenSelector } from './AllergenSelector';
import { useStudent } from './StudentContext';
import { useInitialLoading } from './useInitialLoading';

export const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  const { state, setAllergies } = useStudent();
  const { showToast } = useToast();
  const loading = useInitialLoading(300);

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
    setAllergies(finalAllergies);
    showToast('Allergy profile updated.', 'success');
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
          Student profile
        </h1>
        <p className="text-sm sm:text-base text-slate">
          Manage your hostel details and food allergy preferences.
        </p>
      </div>

      <Card padding="md" className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-pill bg-ink text-surface flex items-center justify-center shrink-0">
          <User className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold text-ink">{user?.name ?? 'Priya'}</span>
          <span className="text-sm text-slate">
            {HOSTEL.name} • Room {user?.roomNumber ?? '214'}
          </span>
        </div>
      </Card>

      <Card padding="md" className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-brand-orange-d" aria-hidden="true" />
          <h2 className="text-lg font-bold text-ink">Allergies</h2>
        </div>

        <AllergenSelector
          selected={selected}
          noAllergies={noAllergies}
          onToggleAllergen={handleToggleAllergen}
          onToggleNoAllergies={handleToggleNoAllergies}
        />

        <p className="text-xs text-slate">
          Allergen info is indicative. Please confirm with the restaurant for serious allergies.
        </p>

        <div className="flex justify-end">
          <Button variant="primary" onClick={handleSave}>
            Save allergies
          </Button>
        </div>
      </Card>
    </div>
  );
};
