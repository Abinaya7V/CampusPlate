import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  Leaf,
  ShieldAlert,
  ShieldCheck,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import { useAuth } from '../../shared/auth/AuthContext';
import { getTodayMeals, HOSTEL } from '../../shared/mockData';
import { ALLERGEN_LABELS } from '../../shared/types';
import { Badge, Button, Card, Modal, StatCard, useToast } from '../../shared/ui';
import {
  formatCountdown,
  getDemoRemainingSeconds,
  useStudent,
} from './StudentContext';

export const StudentHome: React.FC = () => {
  const { user } = useAuth();
  const { state, confirmSkip, undoSkip } = useStudent();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    getDemoRemainingSeconds(),
  );
  const [skipModalOpen, setSkipModalOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds(getDemoRemainingSeconds());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const meals = getTodayMeals();
  const cutoffPassed = remainingSeconds <= 0;
  const limitReached = state.skipsThisMonth >= HOSTEL.maxSkipsPerMonth;
  const isSkipped = state.skipStatus === 'confirmed' || state.skipStatus === 'ordered';

  const handleConfirmSkip = () => {
    confirmSkip();
    setSkipModalOpen(false);
    showToast('Dinner skipped! Order outside before 5:00 PM to earn 40 credits.', 'success');
  };

  const handleUndoSkip = () => {
    undoSkip();
    showToast('Dinner skip cancelled.', 'info');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
          Good afternoon, {user?.name ?? 'Priya'}
        </h1>
        <p className="text-sm sm:text-base text-slate">
          {HOSTEL.name} • Friday, 18 Dec 2026
        </p>
      </div>

      {/* Three StatCards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Skips this month"
          value={`${state.skipsThisMonth} / ${HOSTEL.maxSkipsPerMonth}`}
          hint="Max 8 skips per month"
          icon={<CalendarCheck className="h-5 w-5" aria-hidden="true" />}
        />
        <StatCard
          label="Credits in wallet"
          value={`${state.walletCredits}`}
          hint="Usable only on hostel services"
          icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
        />
        <StatCard
          label="Food saved by your hostel"
          value="48 kg"
          hint="This month across 50 students"
          icon={<Leaf className="h-5 w-5" aria-hidden="true" />}
        />
      </div>

      {/* Compact allergies card */}
      <Card padding="sm" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-5 w-5 text-brand-orange-d shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold text-ink">
            {state.allergies.length > 0
              ? `Your allergies: ${state.allergies.map((a) => ALLERGEN_LABELS[a]).join(', ')}`
              : 'No allergies set'}
          </span>
        </div>
        <Link
          to="/student/profile"
          className="text-sm font-semibold text-brand-orange-d hover:underline shrink-0"
        >
          {state.allergies.length > 0 ? 'Edit' : 'Add'}
        </Link>
      </Card>

      {/* Dinner skip hero card */}
      <Card padding="lg" className="border-brand-orange/30">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {cutoffPassed ? (
                <Badge variant="warning">Skip closed at 5:00 PM</Badge>
              ) : isSkipped ? (
                <Badge variant="success">Dinner skipped</Badge>
              ) : (
                <Badge variant="orange">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatCountdown(remainingSeconds)}
                </Badge>
              )}
              <span className="text-xs font-semibold text-slate">
                Dinner cutoff: {HOSTEL.cutoffs.dinner}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-extrabold font-display text-ink">
              {isSkipped
                ? 'You are skipping tonight’s mess dinner'
                : 'Skipping dinner tonight?'}
            </h2>

            <p className="text-sm text-slate max-w-xl">
              {cutoffPassed
                ? 'The 5:00 PM cutoff has passed. Skips are locked for tonight.'
                : isSkipped
                  ? 'Order from Swiggy before 5:00 PM to join the 7:00 PM group batch and earn 40 hostel credits.'
                  : 'Let your hostel know before 5:00 PM, order from Swiggy in the 7:00 PM group batch, and earn 40 credits.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {isSkipped ? (
              <>
                <Button
                  variant="primary"
                  onClick={() => navigate('/student/restaurants')}
                >
                  Pick your outside meal
                </Button>
                {!cutoffPassed && state.skipStatus === 'confirmed' && (
                  <Button variant="ghost" onClick={handleUndoSkip}>
                    Undo skip
                  </Button>
                )}
              </>
            ) : (
              <Button
                variant="primary"
                disabled={cutoffPassed || limitReached}
                onClick={() => setSkipModalOpen(true)}
              >
                {cutoffPassed
                  ? 'Skip closed at 5:00 PM'
                  : limitReached
                    ? 'Monthly skip limit reached'
                    : 'Skip dinner tonight'}
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Today's mess meals */}
      <Card padding="md" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-ink">Today&apos;s mess meals</h2>
          <UtensilsCrossed className="h-5 w-5 text-slate" aria-hidden="true" />
        </div>

        <div className="divide-y divide-border">
          {meals.map((meal) => {
            const isDinner = meal.type === 'dinner';
            return (
              <div
                key={meal.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-ink">{meal.label}</span>
                    <span className="text-xs font-semibold text-slate">{meal.time}</span>
                  </div>
                  <span className="text-sm text-slate">{meal.menu.join(', ')}</span>
                </div>

                <div className="shrink-0">
                  {meal.status === 'eaten' ? (
                    <Badge variant="success">Eaten</Badge>
                  ) : isDinner && isSkipped ? (
                    <Badge variant="success">Skipped</Badge>
                  ) : (
                    <Badge variant="neutral">Cutoff {meal.cutoff}</Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* How it works + Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card padding="md" className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="text-lg font-bold text-ink">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-control bg-canvas border border-border flex flex-col gap-1">
              <span className="text-xs font-bold text-brand-orange-d">Step 1</span>
              <span className="text-sm font-bold text-ink">Skip before 5 PM</span>
              <span className="text-xs text-slate">
                Confirm your skip so the mess cooks for fewer students.
              </span>
            </div>
            <div className="p-3.5 rounded-control bg-canvas border border-border flex flex-col gap-1">
              <span className="text-xs font-bold text-brand-orange-d">Step 2</span>
              <span className="text-sm font-bold text-ink">Order from Swiggy</span>
              <span className="text-xs text-slate">
                Join the free 7:00 PM group delivery to the main gate.
              </span>
            </div>
            <div className="p-3.5 rounded-control bg-canvas border border-border flex flex-col gap-1">
              <span className="text-xs font-bold text-brand-orange-d">Step 3</span>
              <span className="text-sm font-bold text-ink">Earn 40 credits</span>
              <span className="text-xs text-slate">
                Spend credits on washing machine, parlour, or vending.
              </span>
            </div>
          </div>
        </Card>

        <Card padding="md" className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-orange-d" aria-hidden="true" />
            <h2 className="text-lg font-bold text-ink">Program rules</h2>
          </div>
          <ul className="text-sm text-slate flex flex-col gap-2 list-disc pl-4">
            <li>Skips lock after the 5:00 PM dinner cutoff.</li>
            <li>Maximum {HOSTEL.maxSkipsPerMonth} skips allowed per month.</li>
            <li>Credits are earned only when a skip and an order both exist.</li>
            <li>Credits expire in {HOSTEL.creditExpiryDays} days and are not cash.</li>
          </ul>
        </Card>
      </div>

      {/* Skip confirmation modal */}
      <Modal
        open={skipModalOpen}
        onClose={() => setSkipModalOpen(false)}
        title="Skip dinner tonight?"
      >
        <p className="text-sm text-slate mb-6">
          Tell your hostel and Swiggy you are skipping. Order outside before 5:00 PM and earn 40
          credits for hostel services.
        </p>
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <Button variant="ghost" onClick={() => setSkipModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirmSkip}>
            Confirm skip
          </Button>
        </div>
      </Modal>
    </div>
  );
};
