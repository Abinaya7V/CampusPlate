import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useAuth } from '../../shared/auth/AuthContext';
import { EXPRESS_DELIVERY_FEE, MENU_ITEMS, TONIGHT_BATCH } from '../../shared/mockData';
import { ALLERGEN_LABELS, type Order } from '../../shared/types';
import { Badge, Button, Card, EmptyState, Modal, useToast } from '../../shared/ui';
import { useStudent } from './StudentContext';

export interface CartPanelProps {
  onOrderPlaced?: () => void;
}

export const CartPanel: React.FC<CartPanelProps> = ({ onOrderPlaced }) => {
  const { user } = useAuth();
  const { state, dispatch } = useStudent();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [deliveryMode, setDeliveryMode] = useState<'group' | 'express'>('group');
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [payMethod, setPayMethod] = useState<'upi' | 'card'>('upi');
  const [paying, setPaying] = useState(false);

  if (state.cart.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add items from the menu to join tonight's 7:00 PM group batch."
        icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
      />
    );
  }

  const restaurantId = state.cart[0].restaurantId;
  const restaurantName = state.cart[0].restaurantName;
  const itemTotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const studentDiscount = Math.round(itemTotal * 0.15);
  const deliveryFee = deliveryMode === 'express' ? EXPRESS_DELIVERY_FEE : 0;
  const toPay = itemTotal - studentDiscount + deliveryFee;

  const allergySummary =
    state.allergies.length > 0
      ? state.allergies.map((a) => ALLERGEN_LABELS[a].toLowerCase()).join(', ')
      : '';

  const handlePay = () => {
    setPaying(true);
    window.setTimeout(() => {
      const order: Order = {
        id: `ord-${Date.now().toString().slice(-4)}`,
        studentId: user?.id ?? 'stu-priya',
        restaurantId,
        restaurantName,
        items: state.cart.map((c) => ({
          menuItemId: c.menuItemId,
          name: c.name,
          quantity: c.quantity,
          price: c.price,
        })),
        itemTotal,
        studentDiscount,
        deliveryMode,
        deliveryFee,
        toPay,
        status: 'placed',
        batchId: deliveryMode === 'group' ? TONIGHT_BATCH.id : undefined,
        allergyNote: allergySummary
          ? `${user?.name ?? 'Priya'}: allergic to ${allergySummary}`
          : undefined,
      };

      const earnedCredits = state.skipStatus === 'confirmed';
      dispatch({ type: 'PLACE_ORDER', order });
      setPaying(false);
      setPayModalOpen(false);
      showToast(
        earnedCredits
          ? 'Order placed! +40 credits added to your wallet.'
          : 'Order placed!',
        'success',
      );
      onOrderPlaced?.();
      navigate('/student/orders');
    }, 1500);
  };

  return (
    <Card padding="md" className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <h2 className="text-lg font-bold text-ink">Your cart</h2>
          <p className="text-xs font-semibold text-slate">{restaurantName}</p>
        </div>
        <Badge variant="orange">{state.cart.reduce((s, i) => s + i.quantity, 0)} items</Badge>
      </div>

      {/* Cart items */}
      <div className="flex flex-col gap-3">
        {state.cart.map((item) => {
          const menuItem = MENU_ITEMS.find((m) => m.id === item.menuItemId);
          const flagged = menuItem?.allergens.some((a) => state.allergies.includes(a));
          return (
            <div
              key={item.menuItemId}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex flex-col min-w-0 gap-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-ink truncate">{item.name}</span>
                  {flagged && (
                    <Badge variant="warning">
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      Allergen
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-slate">₹{item.price * item.quantity}</span>
              </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center border border-border rounded-control bg-canvas">
                <button
                  type="button"
                  aria-label={`Decrease ${item.name} quantity`}
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_CART_QTY',
                      menuItemId: item.menuItemId,
                      quantity: item.quantity - 1,
                    })
                  }
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center text-ink hover:bg-brand-tint rounded-l-control focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-bold text-ink">{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`Increase ${item.name} quantity`}
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_CART_QTY',
                      menuItemId: item.menuItemId,
                      quantity: item.quantity + 1,
                    })
                  }
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center text-ink hover:bg-brand-tint rounded-r-control focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.name}`}
                onClick={() =>
                  dispatch({ type: 'REMOVE_FROM_CART', menuItemId: item.menuItemId })
                }
                className="min-h-[36px] min-w-[36px] flex items-center justify-center text-slate hover:text-danger rounded-control focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          );
        })}
      </div>

      {/* Delivery option cards */}
      <div className="flex flex-col gap-2" role="radiogroup" aria-label="Delivery option">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate">
          Delivery option
        </span>
        <label
          className={`flex items-start gap-3 p-3 rounded-control border cursor-pointer transition-colors ${
            deliveryMode === 'group'
              ? 'bg-brand-tint border-brand-orange'
              : 'bg-surface border-border hover:bg-canvas'
          }`}
        >
          <input
            type="radio"
            name="deliveryMode"
            value="group"
            checked={deliveryMode === 'group'}
            onChange={() => setDeliveryMode('group')}
            className="mt-1 accent-brand-orange"
          />
          <div className="flex-1 flex items-center justify-between gap-2">
            <div>
              <span className="block text-sm font-bold text-ink">
                Group delivery {TONIGHT_BATCH.deliveryTime}
              </span>
              <span className="block text-xs text-slate">
                9 hostel mates in this batch
              </span>
            </div>
            <Badge variant="success">Free</Badge>
          </div>
        </label>

        <label
          className={`flex items-start gap-3 p-3 rounded-control border cursor-pointer transition-colors ${
            deliveryMode === 'express'
              ? 'bg-brand-tint border-brand-orange'
              : 'bg-surface border-border hover:bg-canvas'
          }`}
        >
          <input
            type="radio"
            name="deliveryMode"
            value="express"
            checked={deliveryMode === 'express'}
            onChange={() => setDeliveryMode('express')}
            className="mt-1 accent-brand-orange"
          />
          <div className="flex-1 flex items-center justify-between gap-2">
            <div>
              <span className="block text-sm font-bold text-ink">
                Express before {TONIGHT_BATCH.deliveryTime}
              </span>
              <span className="block text-xs text-slate">Individual rider</span>
            </div>
            <span className="text-sm font-bold text-ink">+₹{EXPRESS_DELIVERY_FEE}</span>
          </div>
        </label>
      </div>

      {/* Bill details */}
      <div className="border-t border-border pt-3 flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-slate">
          <span>Item total</span>
          <span>₹{itemTotal}</span>
        </div>
        <div className="flex justify-between text-success font-semibold">
          <span>Student discount (15%)</span>
          <span>-₹{studentDiscount}</span>
        </div>
        <div className="flex justify-between text-slate">
          <span>Delivery fee</span>
          <span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
        </div>
        <div className="flex justify-between text-base font-extrabold text-ink border-t border-border pt-2">
          <span>To pay</span>
          <span>₹{toPay}</span>
        </div>
      </div>

      {allergySummary && (
        <div className="p-3 rounded-control bg-warning/10 border border-warning/20 text-xs font-semibold text-ink">
          Allergy note for the restaurant: {allergySummary}
        </div>
      )}

      {/* Credits banner */}
      <div className="p-3 rounded-control bg-brand-tint border border-brand-orange/20 text-xs font-semibold text-ink">
        {state.skipStatus === 'confirmed'
          ? 'You earn 40 credits for skipping dinner.'
          : 'Skip dinner to earn credits.'}
      </div>

      <Button variant="primary" className="w-full" onClick={() => setPayModalOpen(true)}>
        Place order
      </Button>

      {/* Mock payment modal */}
      <Modal
        open={payModalOpen}
        onClose={() => !paying && setPayModalOpen(false)}
        title="Mock payment"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate">
            Select a payment method to complete your {restaurantName} order.
          </p>

          <div className="flex flex-col gap-2" role="radiogroup" aria-label="Payment method">
            <label className="flex items-center gap-3 p-3 rounded-control border border-border cursor-pointer">
              <input
                type="radio"
                name="payMethod"
                checked={payMethod === 'upi'}
                onChange={() => setPayMethod('upi')}
              />
              <span className="text-sm font-semibold text-ink">UPI (GPay / PhonePe)</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-control border border-border cursor-pointer">
              <input
                type="radio"
                name="payMethod"
                checked={payMethod === 'card'}
                onChange={() => setPayMethod('card')}
              />
              <span className="text-sm font-semibold text-ink">Debit / Credit Card</span>
            </label>
          </div>

          <Button variant="primary" loading={paying} onClick={handlePay} className="w-full">
            Pay ₹{toPay}
          </Button>
        </div>
      </Modal>
    </Card>
  );
};
