import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  CupSoda,
  Scissors,
  Shirt,
  Sparkles,
  WashingMachine,
} from 'lucide-react';
import { useAuth } from '../../shared/auth/AuthContext';
import { getHostelServices } from '../../shared/mockData';
import type { HostelService, ServiceBooking, WalletTxn } from '../../shared/types';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Modal,
  WalletChip,
  useToast,
} from '../../shared/ui';
import { useStudent } from './StudentContext';

const SLOTS: Array<{ label: string; taken: boolean }> = [
  { label: 'Today, 6:00 PM', taken: false },
  { label: 'Today, 7:00 PM', taken: true },
  { label: 'Today, 8:00 PM', taken: false },
  { label: 'Tomorrow, 8:00 AM', taken: false },
  { label: 'Tomorrow, 9:00 AM', taken: true },
];

function getServiceIcon(id: string) {
  switch (id) {
    case 'svc-washing':
      return <WashingMachine className="h-5 w-5" aria-hidden="true" />;
    case 'svc-parlour':
      return <Scissors className="h-5 w-5" aria-hidden="true" />;
    case 'svc-vending':
      return <CupSoda className="h-5 w-5" aria-hidden="true" />;
    case 'svc-iron':
      return <Shirt className="h-5 w-5" aria-hidden="true" />;
    case 'svc-study':
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
  }
}

export const StudentServices: React.FC = () => {
  const { user } = useAuth();
  const { state, dispatch } = useStudent();
  const { showToast } = useToast();

  const [selectedService, setSelectedService] = useState<HostelService | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('Today, 6:00 PM');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const services = getHostelServices();

  const openBooking = (svc: HostelService) => {
    setSelectedService(svc);
    setSelectedSlot('Today, 6:00 PM');
    setConfirmedCode(null);
  };

  const closeBooking = () => {
    setSelectedService(null);
    setConfirmedCode(null);
  };

  const handleConfirmBooking = () => {
    if (!selectedService) return;
    const studentId = user?.id ?? 'stu-priya';
    const booking: ServiceBooking = {
      id: `book-${Date.now()}`,
      studentId,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      creditsSpent: selectedService.credits,
      bookedAt: selectedSlot,
      status: 'confirmed',
    };
    const txn: WalletTxn = {
      id: `txn-${Date.now()}`,
      studentId,
      type: 'debit',
      amount: selectedService.credits,
      description: `${selectedService.name} booking`,
      date: '18 Dec 2026',
    };

    dispatch({ type: 'BOOK_SERVICE', booking, txn });
    setConfirmedCode(`MM-${Date.now().toString().slice(-4)}`);
    showToast(`${selectedService.name} booked for ${selectedSlot}`, 'success');
  };

  const handleCancelBooking = (booking: ServiceBooking) => {
    dispatch({ type: 'CANCEL_BOOKING', bookingId: booking.id });
    showToast(`Booking cancelled. +${booking.creditsSpent} credits refunded.`, 'info');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
            Hostel services
          </h1>
          <p className="text-sm sm:text-base text-slate">
            Redeem your earned credits on campus amenities.
          </p>
        </div>
        <WalletChip credits={state.walletCredits} />
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((svc) => {
          const canAfford = state.walletCredits >= svc.credits;
          const shortfall = svc.credits - state.walletCredits;

          return (
            <Card key={svc.id} padding="md" className="flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-11 w-11 rounded-control bg-brand-tint text-brand-orange-d flex items-center justify-center">
                    {getServiceIcon(svc.id)}
                  </div>
                  <Badge variant="orange">{svc.credits} credits</Badge>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink">{svc.name}</h2>
                  <p className="text-sm text-slate mt-1">{svc.description}</p>
                </div>
              </div>

              <Button
                variant="primary"
                disabled={!canAfford}
                onClick={() => openBooking(svc)}
                className="w-full"
              >
                {canAfford ? 'Book' : `Need ${shortfall} more credits`}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Your bookings */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">Your bookings</h2>

        {state.serviceBookings.length === 0 ? (
          <EmptyState
            title="No bookings yet"
            description="Book a washing machine slot, parlour service, or vending item using your credits."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {state.serviceBookings.map((booking) => {
              const isUpcoming = booking.status === 'confirmed';
              return (
                <Card
                  key={booking.id}
                  padding="md"
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-ink">
                        {booking.serviceName}
                      </span>
                      <Badge variant={isUpcoming ? 'orange' : 'success'}>
                        {isUpcoming ? 'Upcoming' : 'Done'}
                      </Badge>
                    </div>
                    <span className="text-sm text-slate">
                      {booking.bookedAt} • {booking.creditsSpent} credits
                    </span>
                  </div>

                  {isUpcoming && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleCancelBooking(booking)}
                      className="shrink-0"
                    >
                      Cancel
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Booking modal */}
      <Modal
        open={Boolean(selectedService)}
        onClose={closeBooking}
        title={confirmedCode ? 'Booking confirmed' : `Book ${selectedService?.name ?? ''}`}
      >
        {confirmedCode ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 p-3 rounded-control bg-success/10 border border-success/20 text-success">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="text-sm font-bold">
                Code: {confirmedCode} • {selectedSlot}
              </span>
            </div>
            <p className="text-sm text-slate">
              Show this booking code at the {selectedService?.name.toLowerCase()} counter.
            </p>
            <div className="flex justify-between items-center pt-2">
              <Link
                to="/student/wallet"
                onClick={closeBooking}
                className="text-sm font-semibold text-brand-orange-d hover:underline"
              >
                View wallet
              </Link>
              <Button variant="primary" onClick={closeBooking}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate">
                Select a slot
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SLOTS.map((slot) => (
                  <button
                    key={slot.label}
                    type="button"
                    disabled={slot.taken}
                    onClick={() => setSelectedSlot(slot.label)}
                    className={`min-h-[44px] px-3 py-2 rounded-control border text-sm font-semibold text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                      slot.taken
                        ? 'bg-canvas border-border text-slate/50 cursor-not-allowed'
                        : selectedSlot === slot.label
                          ? 'bg-brand-tint border-brand-orange text-ink'
                          : 'bg-surface border-border text-ink hover:bg-canvas'
                    }`}
                  >
                    {slot.label} {slot.taken ? '(Taken)' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-control bg-canvas border border-border text-sm flex flex-col gap-1">
              <div className="flex justify-between">
                <span className="text-slate">Cost</span>
                <span className="font-bold text-ink">
                  {selectedService?.credits} credits will be used
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate">Remaining balance</span>
                <span className="font-bold text-ink">
                  {state.walletCredits - (selectedService?.credits ?? 0)} credits
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={closeBooking}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleConfirmBooking}>
                Confirm booking
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
