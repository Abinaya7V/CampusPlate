import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ShoppingBag } from 'lucide-react';
import type { Order } from '../../shared/types';
import { Badge, Button, Card, EmptyState } from '../../shared/ui';
import { useStudent } from './StudentContext';

const STATUS_LABEL: Record<Order['status'], string> = {
  placed: 'Placed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
};

const STATUS_VARIANT: Record<Order['status'], 'orange' | 'warning' | 'success'> = {
  placed: 'orange',
  preparing: 'warning',
  out_for_delivery: 'orange',
  delivered: 'success',
};

export const StudentOrders: React.FC = () => {
  const { state } = useStudent();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
          Your orders
        </h1>
        <p className="text-sm sm:text-base text-slate">
          Track tonight&apos;s 7:00 PM group delivery and past Swiggy orders.
        </p>
      </div>

      {state.orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="Browse partner kitchens to order dinner for tonight's 7:00 PM group batch."
          icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
          action={
            <Button variant="primary" onClick={() => navigate('/student/restaurants')}>
              Browse restaurants
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          {state.orders.map((order) => {
            const itemsSummary = order.items
              .map((i) => `${i.name} x${i.quantity}`)
              .join(', ');

            return (
              <Card
                key={order.id}
                padding="md"
                className="hover:border-brand-orange transition-colors"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/student/orders/${order.id}`)}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-control"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg font-bold text-ink">
                        {order.restaurantName}
                      </span>
                      <Badge variant={order.deliveryMode === 'group' ? 'orange' : 'neutral'}>
                        {order.deliveryMode === 'group' ? 'Group 7:00 PM' : 'Express'}
                      </Badge>
                      <Badge variant={STATUS_VARIANT[order.status]}>
                        {STATUS_LABEL[order.status]}
                      </Badge>
                    </div>
                    <span className="text-sm text-slate">{itemsSummary}</span>
                    <span className="text-xs text-slate">Placed today • 4:10 PM</span>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="text-base font-extrabold text-ink">
                      Paid ₹{order.toPay}
                    </span>
                    <ChevronRight className="h-5 w-5 text-slate" aria-hidden="true" />
                  </div>
                </button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
