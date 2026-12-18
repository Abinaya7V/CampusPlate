import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bike, Check, MapPin, ShieldCheck, Wallet } from 'lucide-react';
import { TONIGHT_BATCH } from '../../shared/mockData';
import type { Order } from '../../shared/types';
import { Badge, Button, Card, EmptyState, useToast } from '../../shared/ui';
import { useStudent } from './StudentContext';

const STEPS: Array<{ key: Order['status']; label: string }> = [
  { key: 'placed', label: 'Placed' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'out_for_delivery', label: 'Out for delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export const StudentOrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useStudent();
  const { showToast } = useToast();

  const order = state.orders.find((o) => o.id === id);

  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        description="We couldn't find this order in your history."
        action={
          <Button variant="secondary" onClick={() => navigate('/student/orders')}>
            Back to orders
          </Button>
        }
      />
    );
  }

  const currentIdx = STEPS.findIndex((s) => s.key === order.status);
  const isDelivered = order.status === 'delivered';

  const handleAdvance = () => {
    dispatch({ type: 'ADVANCE_ORDER_STATUS', orderId: order.id });
    const nextStep = STEPS[Math.min(currentIdx + 1, STEPS.length - 1)];
    showToast(`Order status: ${nextStep.label}`, 'success');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/student/orders')}
          aria-label="Back to orders"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to orders
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
            {order.restaurantName}
          </h1>
          <p className="text-sm text-slate">
            {order.deliveryMode === 'group'
              ? 'Group batch delivered to hostel gate at 7:00 PM'
              : 'Express delivery before 7:00 PM'}
          </p>
        </div>
        <Badge variant={isDelivered ? 'success' : 'orange'}>
          {STEPS[currentIdx]?.label}
        </Badge>
      </div>

      {/* Status stepper */}
      <Card padding="md" className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">Order status</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STEPS.map((step, idx) => {
            const completed = idx < currentIdx || (isDelivered && idx === currentIdx);
            const active = idx === currentIdx && !isDelivered;
            return (
              <div
                key={step.key}
                className={`p-3 rounded-control border transition-all duration-300 flex items-center gap-2.5 ${
                  completed
                    ? 'bg-success/10 border-success/30 text-success'
                    : active
                      ? 'bg-brand-tint border-brand-orange text-ink'
                      : 'bg-canvas border-border text-slate'
                }`}
              >
                <span
                  className={`h-6 w-6 rounded-pill flex items-center justify-center text-xs font-bold shrink-0 ${
                    completed
                      ? 'bg-success text-surface'
                      : active
                        ? 'bg-brand-orange text-ink'
                        : 'bg-border text-slate'
                  }`}
                >
                  {completed ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : idx + 1}
                </span>
                <span className="text-sm font-semibold">{step.label}</span>
              </div>
            );
          })}
        </div>
        {isDelivered && (
          <p className="text-sm font-semibold text-success">
            Delivered to Kaveri Hostel main gate. Enjoy your meal!
          </p>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Batch info card */}
        <Card padding="md" className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Bike className="h-5 w-5 text-brand-orange-d" aria-hidden="true" />
            <h2 className="text-lg font-bold text-ink">Batch delivery details</h2>
          </div>
          <div className="text-sm text-ink flex flex-col gap-1.5">
            <span>9 hostel mates in this batch • {TONIGHT_BATCH.restaurantCount} restaurants • 1 rider</span>
            <span className="font-semibold">Rider: Ravi K.</span>
            <span className="inline-flex items-center gap-1.5 text-slate">
              <MapPin className="h-4 w-4 text-brand-orange-d shrink-0" aria-hidden="true" />
              Pickup point: Kaveri Hostel main gate
            </span>
          </div>
          <div className="p-3 rounded-control bg-canvas border border-border text-xs text-slate flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-orange-d shrink-0 mt-0.5" aria-hidden="true" />
            <span>Gate pickup keeps hostel security simple and avoids rider entry delays.</span>
          </div>
        </Card>

        {/* Order summary */}
        <Card padding="md" className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-ink">Order summary</h2>
          <div className="flex flex-col gap-2 text-sm">
            {order.items.map((item) => (
              <div key={item.menuItemId} className="flex justify-between text-ink">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span className="font-semibold">₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 flex justify-between text-slate">
              <span>Item total</span>
              <span>₹{order.itemTotal}</span>
            </div>
            <div className="flex justify-between text-success font-semibold">
              <span>Student discount</span>
              <span>-₹{order.studentDiscount}</span>
            </div>
            <div className="flex justify-between text-slate">
              <span>Delivery fee</span>
              <span>{order.deliveryFee === 0 ? 'Free' : `₹${order.deliveryFee}`}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-base font-extrabold text-ink">
              <span>Total paid</span>
              <span>₹{order.toPay}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Allergy note card */}
      {order.allergyNote && (
        <Card padding="sm" className="bg-warning/10 border-warning/20">
          <span className="text-sm font-semibold text-ink">
            Allergy note sent to the restaurant: {order.allergyNote}
          </span>
        </Card>
      )}

      {/* Credits card (shown when order had a confirmed skip) */}
      {state.skipStatus === 'ordered' && (
        <Card padding="md" className="bg-brand-tint border-brand-orange/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <Wallet className="h-5 w-5 text-brand-orange-d shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold text-ink">
              40 credits added to your wallet
            </span>
          </div>
          <Link
            to="/student/wallet"
            className="text-sm font-semibold text-brand-orange-d hover:underline"
          >
            View wallet
          </Link>
        </Card>
      )}

      {/* Demo controls */}
      <details className="bg-surface border border-border rounded-card p-4">
        <summary className="text-sm font-semibold text-slate cursor-pointer select-none">
          Demo controls
        </summary>
        <div className="mt-3 flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            disabled={isDelivered}
            onClick={handleAdvance}
          >
            {isDelivered ? 'Order delivered' : 'Demo: advance status'}
          </Button>
        </div>
      </details>
    </div>
  );
};
