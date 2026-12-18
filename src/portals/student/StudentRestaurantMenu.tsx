import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Star, X } from 'lucide-react';
import { getMenuByRestaurant, getRestaurants } from '../../shared/mockData';
import type { MenuItem } from '../../shared/types';
import { Badge, Button, Card, EmptyState, Modal } from '../../shared/ui';
import { CartPanel } from './CartPanel';
import { useStudent } from './StudentContext';

export const StudentRestaurantMenu: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useStudent();

  const [pendingItem, setPendingItem] = useState<MenuItem | null>(null);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const restaurant = getRestaurants().find((r) => r.id === id);
  const menuItems = restaurant ? getMenuByRestaurant(restaurant.id) : [];

  if (!restaurant) {
    return (
      <EmptyState
        title="Restaurant not found"
        description="This kitchen is not part of tonight's 7:00 PM group batch."
        action={
          <Button variant="secondary" onClick={() => navigate('/student/restaurants')}>
            Back to restaurants
          </Button>
        }
      />
    );
  }

  const cartRestaurantId = state.cart[0]?.restaurantId;
  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleAdd = (item: MenuItem) => {
    if (cartRestaurantId && cartRestaurantId !== restaurant.id) {
      setPendingItem(item);
      return;
    }
    dispatch({
      type: 'ADD_TO_CART',
      item: {
        menuItemId: item.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        name: item.name,
        price: item.price,
        quantity: 1,
      },
    });
  };

  const handleReplaceCart = () => {
    if (!pendingItem) return;
    dispatch({
      type: 'REPLACE_CART',
      item: {
        menuItemId: pendingItem.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        name: pendingItem.name,
        price: pendingItem.price,
        quantity: 1,
      },
    });
    setPendingItem(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/student/restaurants')}
          aria-label="Back to restaurants"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </div>

      {/* Restaurant header */}
      <Card padding="md" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold font-display text-ink">
            {restaurant.name}
          </h1>
          <p className="text-sm text-slate">{restaurant.cuisine}</p>
        </div>
        <Badge variant="neutral">
          <Star className="h-3.5 w-3.5 text-brand-orange-d" aria-hidden="true" />
          {restaurant.rating}
        </Badge>
      </Card>

      {/* Menu + Desktop Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="text-lg font-bold text-ink">Recommended</h2>
          {menuItems.map((item) => {
            const inCart = state.cart.find((c) => c.menuItemId === item.id);
            return (
              <Card
                key={item.id}
                padding="md"
                className="flex items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    {/* Veg / Non-veg shape indicator */}
                    <span
                      aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                      className={`h-4 w-4 rounded-[4px] border-2 flex items-center justify-center shrink-0 ${
                        item.isVeg ? 'border-success' : 'border-danger'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-pill ${
                          item.isVeg ? 'bg-success' : 'bg-danger'
                        }`}
                      />
                    </span>
                    <span className="text-base font-bold text-ink">{item.name}</span>
                    {item.price <= 80 && <Badge variant="orange">Student pick</Badge>}
                  </div>
                  <span className="text-sm font-semibold text-slate">{item.price}</span>
                </div>

                {inCart ? (
                  <div className="inline-flex items-center border border-brand-orange rounded-control bg-brand-tint shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_CART_QTY',
                          menuItemId: item.id,
                          quantity: inCart.quantity - 1,
                        })
                      }
                      className="min-h-[44px] min-w-[40px] flex items-center justify-center text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="px-2.5 text-sm font-bold text-ink">{inCart.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_CART_QTY',
                          menuItemId: item.id,
                          quantity: inCart.quantity + 1,
                        })
                      }
                      className="min-h-[44px] min-w-[40px] flex items-center justify-center text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <Button variant="secondary" size="sm" onClick={() => handleAdd(item)}>
                    Add
                  </Button>
                )}
              </Card>
            );
          })}
        </div>

        <div className="hidden lg:block sticky top-20">
          <CartPanel />
        </div>
      </div>

      {/* Mobile sticky cart bar */}
      {cartCount > 0 && (
        <div className="lg:hidden fixed bottom-16 inset-x-0 z-20 p-3 bg-surface border-t border-border flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-slate">{cartCount} items</span>
            <span className="text-base font-extrabold text-ink">{cartTotal}</span>
          </div>
          <Button variant="primary" size="sm" onClick={() => setMobileCartOpen(true)}>
            View cart
          </Button>
        </div>
      )}

      {/* Mobile slide-up cart sheet */}
      {mobileCartOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-ink/50 flex items-end"
          onClick={() => setMobileCartOpen(false)}
        >
          <div
            className="w-full max-h-[85vh] overflow-y-auto bg-canvas rounded-t-card p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-2">
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setMobileCartOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-control text-slate hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <CartPanel onOrderPlaced={() => setMobileCartOpen(false)} />
          </div>
        </div>
      )}

      {/* Replace cart modal */}
      <Modal
        open={Boolean(pendingItem)}
        onClose={() => setPendingItem(null)}
        title="Replace cart?"
      >
        <p className="text-sm text-slate mb-6">
          Your cart has items from another restaurant. Replace it with {pendingItem?.name}?
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setPendingItem(null)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleReplaceCart}>
            Replace cart
          </Button>
        </div>
      </Modal>
    </div>
  );
};
