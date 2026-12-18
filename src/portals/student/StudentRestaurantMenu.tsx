import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { getMenuByRestaurant, getRestaurants } from '../../shared/mockData';
import { ALLERGEN_LABELS, type MenuItem } from '../../shared/types';
import { Badge, Button, Card, EmptyState, Modal } from '../../shared/ui';
import { CartPanel } from './CartPanel';
import { useStudent } from './StudentContext';

type MenuFilter = 'all' | 'veg' | 'budget';

export const StudentRestaurantMenu: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useStudent();

  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');
  const [hideMyAllergens, setHideMyAllergens] = useState(false);
  const [pendingReplaceItem, setPendingReplaceItem] = useState<MenuItem | null>(null);
  const [flaggedConfirmItem, setFlaggedConfirmItem] = useState<MenuItem | null>(null);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const restaurant = getRestaurants().find((r) => r.id === id);
  const menuItems = useMemo(
    () => (restaurant ? getMenuByRestaurant(restaurant.id) : []),
    [restaurant],
  );

  const getMatchingAllergens = (item: MenuItem) =>
    item.allergens.filter((a) => state.allergies.includes(a));

  const { visibleItems, hiddenByAllergyCount } = useMemo(() => {
    const base = menuItems.filter((item) => {
      if (menuFilter === 'veg') return item.isVeg;
      if (menuFilter === 'budget') return item.price <= 80;
      return true;
    });
    if (!hideMyAllergens) {
      return { visibleItems: base, hiddenByAllergyCount: 0 };
    }
    const filtered = base.filter(
      (item) => !item.allergens.some((a) => state.allergies.includes(a)),
    );
    return {
      visibleItems: filtered,
      hiddenByAllergyCount: base.length - filtered.length,
    };
  }, [menuItems, menuFilter, hideMyAllergens, state.allergies]);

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

  const addItemToCart = (item: MenuItem) => {
    if (cartRestaurantId && cartRestaurantId !== restaurant.id) {
      setPendingReplaceItem(item);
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

  const handleAddClick = (item: MenuItem) => {
    const matches = getMatchingAllergens(item);
    if (matches.length > 0) {
      setFlaggedConfirmItem(item);
      return;
    }
    addItemToCart(item);
  };

  const handleReplaceCart = () => {
    if (!pendingReplaceItem) return;
    dispatch({
      type: 'REPLACE_CART',
      item: {
        menuItemId: pendingReplaceItem.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        name: pendingReplaceItem.name,
        price: pendingReplaceItem.price,
        quantity: 1,
      },
    });
    setPendingReplaceItem(null);
  };

  const flaggedMatches = flaggedConfirmItem
    ? getMatchingAllergens(flaggedConfirmItem)
        .map((a) => ALLERGEN_LABELS[a].toLowerCase())
        .join(', ')
    : '';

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
      <Card
        padding="md"
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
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

      {/* Filter chips */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Menu filters">
        {(
          [
            { key: 'all', label: 'All' },
            { key: 'veg', label: 'Veg' },
            { key: 'budget', label: 'Student picks' },
          ] as const
        ).map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setMenuFilter(f.key)}
            className={`min-h-[44px] px-4 py-2 rounded-pill text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
              menuFilter === f.key
                ? 'bg-brand-orange text-ink border-brand-orange'
                : 'bg-surface text-slate border-border hover:bg-brand-tint hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}

        {state.allergies.length > 0 && (
          <button
            type="button"
            aria-pressed={hideMyAllergens}
            onClick={() => setHideMyAllergens((prev) => !prev)}
            className={`min-h-[44px] px-4 py-2 rounded-pill text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
              hideMyAllergens
                ? 'bg-brand-tint text-ink border-brand-orange'
                : 'bg-surface text-slate border-border hover:bg-brand-tint hover:text-ink'
            }`}
          >
            Hide my allergens
            {hideMyAllergens && hiddenByAllergyCount > 0
              ? ` (${hiddenByAllergyCount} ${hiddenByAllergyCount === 1 ? 'dish' : 'dishes'} hidden)`
              : ''}
          </button>
        )}
      </div>

      {/* Menu + Desktop Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="text-lg font-bold text-ink">Recommended</h2>

          {visibleItems.length === 0 ? (
            <EmptyState
              title="No matching dishes"
              description="Try turning off filters or 'Hide my allergens' to see more dishes."
            />
          ) : (
            visibleItems.map((item) => {
              const inCart = state.cart.find((c) => c.menuItemId === item.id);
              const matchingAllergens = getMatchingAllergens(item);
              const isFlagged = matchingAllergens.length > 0;

              return (
                <Card
                  key={item.id}
                  padding="md"
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                    isFlagged ? 'border-l-4 border-l-warning' : ''
                  }`}
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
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

                    <span className="text-sm font-semibold text-ink">₹{item.price}</span>
                    <p className="text-sm text-slate">{item.description}</p>

                    {/* Allergen chips */}
                    {item.allergens.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {item.allergens.map((allergen) => {
                          const isMatch = state.allergies.includes(allergen);
                          return (
                            <Badge
                              key={allergen}
                              variant={isMatch ? 'warning' : 'neutral'}
                            >
                              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              {ALLERGEN_LABELS[allergen]}
                            </Badge>
                          );
                        })}
                      </div>
                    )}

                    {/* Prominent flag or subtle non-flagged note */}
                    {isFlagged ? (
                      <div className="pt-1">
                        <Badge variant="warning">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          Contains{' '}
                          {matchingAllergens
                            .map((a) => ALLERGEN_LABELS[a].toLowerCase())
                            .join(', ')}
                          : on your allergy list
                        </Badge>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-success pt-1">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>No flagged allergens for you</span>
                      </div>
                    )}
                  </div>

                  {inCart ? (
                    <div className="inline-flex items-center border border-brand-orange rounded-control bg-brand-tint shrink-0 self-start sm:self-center">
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
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleAddClick(item)}
                      className="shrink-0 self-start sm:self-center"
                    >
                      Add
                    </Button>
                  )}
                </Card>
              );
            })
          )}

          <p className="text-xs text-slate pt-2">
            Allergen info is indicative. Please confirm with the restaurant for serious allergies.
          </p>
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
            <span className="text-base font-extrabold text-ink">₹{cartTotal}</span>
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

      {/* Flagged allergen confirmation modal */}
      <Modal
        open={Boolean(flaggedConfirmItem)}
        onClose={() => setFlaggedConfirmItem(null)}
        title="Allergen warning"
      >
        <p className="text-sm text-slate mb-6">
          This dish contains {flaggedMatches}, which is on your allergy list. Add anyway?
        </p>
        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            autoFocus
            onClick={() => setFlaggedConfirmItem(null)}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              if (flaggedConfirmItem) addItemToCart(flaggedConfirmItem);
              setFlaggedConfirmItem(null);
            }}
          >
            Add anyway
          </Button>
        </div>
      </Modal>

      {/* Replace cart modal */}
      <Modal
        open={Boolean(pendingReplaceItem)}
        onClose={() => setPendingReplaceItem(null)}
        title="Replace cart?"
      >
        <p className="text-sm text-slate mb-6">
          Your cart has items from another restaurant. Replace it with {pendingReplaceItem?.name}?
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setPendingReplaceItem(null)}>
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
